import { events } from './events.mjs';
import { getTidalState } from '../events/attendance.mjs';
import { getSavedEventIds, setEventSaved } from './saved-events.mjs';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIDAL_ID = 'tidal-flats';
const TIDAL_FALLBACK_DATE = '2026-09-19';

const monthHeading = document.getElementById('monthHeading');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const todayBtn = document.getElementById('todayBtn');
const calendarGrid = document.getElementById('calendarGrid');
const dayDetailHeading = document.getElementById('dayDetailHeading');
const dayDetailBody = document.getElementById('dayDetailBody');
const upcomingList = document.getElementById('upcomingList');
const savedList = document.getElementById('savedList');
const archiveIndex = document.getElementById('archiveIndex');

function pad2(n) {
  return String(n).padStart(2, '0');
}

function toIso(year, month, day) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

function parseIso(str) {
  if (typeof str !== 'string') return null;
  const m = ISO_RE.exec(str.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() + 1 !== month ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day, weekday: dt.getUTCDay() };
}

function shiftIsoDate(iso, deltaDays) {
  const p = parseIso(iso);
  if (!p) return iso;
  const dt = new Date(Date.UTC(p.year, p.month - 1, p.day + deltaDays));
  return toIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

function currentSeoulToday(now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    }).formatToParts(now);
    const year = Number(parts.find(p => p.type === 'year')?.value);
    const month = Number(parts.find(p => p.type === 'month')?.value);
    const day = Number(parts.find(p => p.type === 'day')?.value);
    if (Number.isFinite(year) && Number.isFinite(month) && Number.isFinite(day)) {
      return toIso(year, month, day);
    }
  } catch {}
  return toIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

function displayStatus(ev, today = todayIso) {
  return ev.status === '예정' && ev.end < today ? '예정 공지 · 개최 미확인' : ev.status;
}

function formatKoreanDate(iso) {
  const p = parseIso(iso);
  if (!p) return iso;
  return `${p.year}년 ${p.month}월 ${p.day}일 (${WEEKDAYS[p.weekday]})`;
}

function formatDotRange(start, end) {
  const s = parseIso(start);
  const e = parseIso(end);
  if (!s) return start;
  if (!e || start === end) {
    return `${s.year}.${pad2(s.month)}.${pad2(s.day)}`;
  }
  if (s.year === e.year && s.month === e.month) {
    return `${s.year}.${pad2(s.month)}.${pad2(s.day)}–${pad2(e.day)}`;
  }
  if (s.year === e.year) {
    return `${s.year}.${pad2(s.month)}.${pad2(s.day)}–${pad2(e.month)}.${pad2(e.day)}`;
  }
  return `${s.year}.${pad2(s.month)}.${pad2(s.day)}–${e.year}.${pad2(e.month)}.${pad2(e.day)}`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function anchor(href, label, className = 'textlink') {
  const a = el('a', className, label);
  a.setAttribute('href', href);
  return a;
}

function addFactRow(dl, term, detail) {
  const row = document.createElement('div');
  row.append(el('dt', '', term), el('dd', '', detail));
  dl.append(row);
}

function hasTidalSaved(tidal) {
  return tidal.answer !== null || tidal.reminder !== null;
}

function getTidalEvent() {
  return events.find(ev => ev.id === TIDAL_ID) || null;
}

function getTidalDate() {
  return getTidalEvent()?.start || TIDAL_FALLBACK_DATE;
}

function eventsOnDate(iso) {
  return events.filter(ev => ev.start <= iso && iso <= ev.end);
}

function isPersonalDate(iso, tidal, savedIds) {
  if (hasTidalSaved(tidal)) {
    const tidalEv = getTidalEvent();
    if (tidalEv ? tidalEv.start <= iso && iso <= tidalEv.end : iso === TIDAL_FALLBACK_DATE) {
      return true;
    }
  }
  return events.some(ev => savedIds.has(ev.id) && ev.start <= iso && iso <= ev.end);
}

function reminderLabel(minutes) {
  if (minutes === 60) return '1시간 전 (이 기기 캘린더 설정)';
  if (minutes === 1440) return '하루 전 (이 기기 캘린더 설정)';
  return null;
}

function tidalSummaryLabel(tidal) {
  if (tidal.answer === 'onsite') {
    return tidal.people ? `현장 참석 · 본인 포함 ${tidal.people}명` : '현장 참석';
  }
  if (tidal.answer === 'online') return '온라인 참석';
  if (tidal.answer === 'decline') return '참석 어려움';
  if (tidal.reminder === 60) return '캘린더 알림 · 1시간 전';
  if (tidal.reminder === 1440) return '캘린더 알림 · 하루 전';
  return '';
}

function dateUrl(iso) {
  const url = new URL(location.href);
  url.searchParams.set('date', iso);
  url.hash = '';
  return `${url.pathname}${url.search}`;
}

let todayIso = currentSeoulToday();
let tidalState = getTidalState();
let savedEventIds = getSavedEventIds();
let bookmarkNotice = null; // { eventId, text, error?, attemptedValue? }

function resolveMineDate() {
  if (hasTidalSaved(tidalState)) return getTidalDate();
  const savedEvents = events
    .filter(ev => savedEventIds.has(ev.id))
    .sort((a, b) => a.start.localeCompare(b.start));
  const futureSaved = savedEvents.find(ev => ev.end >= todayIso);
  if (futureSaved) return futureSaved.start;
  if (savedEvents.length) return savedEvents[0].start;
  return todayIso;
}

function resolveInitialDate() {
  const params = new URLSearchParams(location.search);
  const queryDate = params.get('date');
  if (location.hash === '#mine') {
    return resolveMineDate();
  }
  if (parseIso(queryDate)) return queryDate;
  if (parseIso(history.state?.date)) return history.state.date;
  return todayIso;
}

let selectedDate = resolveInitialDate();
const initialParts = parseIso(selectedDate) || parseIso(todayIso);
let viewYear = Number.isInteger(history.state?.year) && !new URLSearchParams(location.search).has('date') && location.hash !== '#mine'
  ? history.state.year
  : initialParts.year;
let viewMonth = Number.isInteger(history.state?.month) && !new URLSearchParams(location.search).has('date') && location.hash !== '#mine'
  ? history.state.month
  : initialParts.month;

function syncHistory(mode = 'replace') {
  const nextState = {
    ...(history.state || {}),
    date: selectedDate,
    year: viewYear,
    month: viewMonth
  };
  const nextUrl = dateUrl(selectedDate);
  if (mode === 'push') {
    history.pushState(nextState, '', nextUrl);
  } else {
    history.replaceState(nextState, '', location.hash === '#mine' ? `${nextUrl}#mine` : nextUrl);
  }
}

function renderGrid() {
  monthHeading.textContent = `${viewYear}년 ${viewMonth}월`;
  calendarGrid.replaceChildren();

  const firstWeekday = new Date(Date.UTC(viewYear, viewMonth - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(viewYear, viewMonth, 0)).getUTCDate();

  for (let i = 0; i < firstWeekday; i += 1) {
    const pad = el('div', 'day-pad');
    pad.setAttribute('aria-hidden', 'true');
    calendarGrid.append(pad);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = toIso(viewYear, viewMonth, day);
    const weekday = (firstWeekday + day - 1) % 7;
    const dayEvents = eventsOnDate(iso);
    const personal = isPersonalDate(iso, tidalState, savedEventIds);
    const isSelected = iso === selectedDate;
    const isToday = iso === todayIso;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'day-cell';
    if (weekday === 0) btn.classList.add('sun');
    if (weekday === 6) btn.classList.add('sat');
    if (dayEvents.length) btn.classList.add('has-event');
    if (personal) btn.classList.add('has-personal');
    btn.dataset.date = iso;
    btn.tabIndex = isSelected ? 0 : -1;
    btn.setAttribute('aria-pressed', String(isSelected));
    if (isSelected) btn.dataset.selected = 'true';
    if (isToday) {
      btn.dataset.today = 'true';
      btn.setAttribute('aria-current', 'date');
    }
    if (personal) btn.dataset.personal = 'true';

    const labelParts = [String(day), formatKoreanDate(iso)];
    if (isToday) labelParts.push('오늘');
    if (dayEvents.length === 1) {
      labelParts.push(`${dayEvents[0].title} (${displayStatus(dayEvents[0])})`);
    } else if (dayEvents.length > 1) {
      labelParts.push(`일정 ${dayEvents.length}건: ${dayEvents.map(ev => ev.title).join(', ')}`);
    } else {
      labelParts.push('일정 없음');
    }
    if (personal) labelParts.push('내 일정 저장됨');
    btn.setAttribute('aria-label', labelParts.join(', '));

    const top = el('span', 'day-top');
    top.append(el('span', 'day-num', String(day)));

    const markers = el('span', 'day-markers');
    markers.setAttribute('aria-hidden', 'true');
    if (dayEvents.length) {
      markers.append(el('i', 'dot dot-public'));
    }
    if (personal) {
      markers.append(el('i', 'dot dot-personal'));
    }
    if (dayEvents.length || personal) top.append(markers);
    btn.append(top);

    if (dayEvents.length) {
      const preview = el('span', 'day-preview');
      preview.setAttribute('aria-hidden', 'true');
      preview.textContent =
        dayEvents.length > 1 ? `${dayEvents[0].title} +${dayEvents.length - 1}` : dayEvents[0].title;
      btn.append(preview);
    }

    if (personal) {
      const tag = el('span', 'day-personal-tag', '내 일정');
      tag.setAttribute('aria-hidden', 'true');
      btn.append(tag);
    }

    btn.addEventListener('click', () => {
      selectDate(iso, { push: iso !== selectedDate, focusDetail: true });
    });

    btn.addEventListener('keydown', e => {
      let delta = 0;
      if (e.key === 'ArrowRight') delta = 1;
      else if (e.key === 'ArrowLeft') delta = -1;
      else if (e.key === 'ArrowDown') delta = 7;
      else if (e.key === 'ArrowUp') delta = -7;
      else if (e.key === 'Home') {
        e.preventDefault();
        selectDate(toIso(viewYear, viewMonth, 1), { push: true, focusDate: true });
        return;
      } else if (e.key === 'End') {
        e.preventDefault();
        selectDate(toIso(viewYear, viewMonth, daysInMonth), { push: true, focusDate: true });
        return;
      }
      if (delta !== 0) {
        e.preventDefault();
        selectDate(shiftIsoDate(iso, delta), { focusDate: true });
      }
    });

    calendarGrid.append(btn);
  }

  const totalCells = firstWeekday + daysInMonth;
  const trailing = (7 - (totalCells % 7)) % 7;
  for (let i = 0; i < trailing; i += 1) {
    const pad = el('div', 'day-pad');
    pad.setAttribute('aria-hidden', 'true');
    calendarGrid.append(pad);
  }
}

function buildTidalPersonalBox() {
  const box = el('div', 'personal-box');
  const badges = el('div', 'badge-row');
  badges.append(
    el('span', 'badge badge-past', '지난 행사 · 2026.09.19'),
    el('span', 'badge badge-personal', '이 기기 저장 응답·알림')
  );
  box.append(badges, el('h4', '', '내 응답과 알림 설정'));

  const dl = el('dl', 'detail-rows');
  if (tidalState.answer === 'onsite') {
    const countText = tidalState.people ? ` (본인 포함 ${tidalState.people}명)` : '';
    addFactRow(dl, '저장된 응답', `현장 참석${countText}`);
    addFactRow(dl, '현장 안내', '11:00 시작 · 안성 부림 흰집');
  } else if (tidalState.answer === 'online') {
    addFactRow(dl, '저장된 응답', '온라인 참석 (비대면)');
    addFactRow(
      dl,
      '당시 접속 안내',
      '당일 공지에서 온라인 접속 가능 시각을 11:20으로 안내했습니다. 비공개 접속 링크는 이 페이지에 제공하지 않습니다.'
    );
  } else if (tidalState.answer === 'decline') {
    addFactRow(dl, '저장된 응답', '참석 어려움 (불참)');
    addFactRow(
      dl,
      '기록 안내',
      '불참으로 저장된 기록입니다. 응답을 바꾸려면 초대장 화면에서 변경할 수 있습니다.'
    );
  } else {
    addFactRow(dl, '저장된 응답', '미선택 (캘린더 알림 설정만 저장됨)');
  }

  const remText = reminderLabel(tidalState.reminder);
  if (remText) {
    addFactRow(dl, '캘린더 알림 설정', remText);
  }
  box.append(dl);

  box.append(
    el(
      'p',
      'personal-note',
      '이 내용은 실제 참가 신청이나 자동 푸시 알림이 아니라, 이 브라우저에 보관된 지난 강좌 응답·캘린더 설정입니다.'
    )
  );

  const links = el('div', 'detail-links');
  links.append(
    anchor('../events/tidal-flats/#rsvp-section', '초대장에서 응답 수정하기')
  );
  box.append(links);
  return box;
}

function handleBookmarkToggle(eventId, nextSaved, triggerBtn) {
  try {
    setEventSaved(eventId, nextSaved);
    savedEventIds = getSavedEventIds();
    bookmarkNotice = {
      eventId,
      text: nextSaved
        ? '내 일정에 담았습니다. 이 기기에 저장되는 개인 북마크이며 참가 신청 접수가 아닙니다.'
        : '내 일정에서 뺐습니다.',
      error: false
    };
  } catch {
    bookmarkNotice = {
      eventId,
      text: '이 브라우저 저장소에 변경 내용을 저장하지 못했습니다.',
      error: true,
      attemptedValue: nextSaved
    };
  }
  renderGrid();
  renderQuickBand();
  renderDayDetail();
  const selectorBtn = dayDetailBody.querySelector(`[data-bookmark-id="${eventId}"]`);
  if (bookmarkNotice?.error) {
    dayDetailBody.querySelector(`[data-bookmark-retry="${eventId}"]`)?.focus({ preventScroll: true });
  } else {
    (selectorBtn || triggerBtn)?.focus({ preventScroll: true });
  }
}

function buildBookmarkBox(ev) {
  const isSaved = savedEventIds.has(ev.id);
  const box = el('div', 'bookmark-box');

  const top = el('div', 'bookmark-top');
  top.append(
    el('span', 'badge badge-personal', isSaved ? '내 일정에 담김 (북마크)' : '내 일정 북마크'),
    el('span', 'bookmark-kind', '참가 신청·RSVP가 아닌 이 기기 저장 기능')
  );
  box.append(top);

  const btn = el('button', 'bookmark-btn', isSaved ? '내 일정에서 빼기' : '내 일정에 담기');
  btn.type = 'button';
  btn.dataset.bookmarkId = ev.id;
  btn.setAttribute('aria-pressed', String(isSaved));
  btn.addEventListener('click', () => handleBookmarkToggle(ev.id, !isSaved, btn));
  box.append(btn);

  const feedback = el('p', 'bookmark-feedback');
  feedback.setAttribute('role', 'status');
  if (bookmarkNotice && bookmarkNotice.eventId === ev.id) {
    feedback.textContent = bookmarkNotice.text;
    if (bookmarkNotice.error) feedback.classList.add('is-error');
  }
  box.append(feedback);

  if (bookmarkNotice && bookmarkNotice.eventId === ev.id && bookmarkNotice.error) {
    const retryRow = el('div', 'bookmark-error-actions');
    const retryBtn = el('button', 'month-btn', '다시 시도');
    retryBtn.type = 'button';
    retryBtn.dataset.bookmarkRetry = ev.id;
    retryBtn.addEventListener('click', () =>
      handleBookmarkToggle(ev.id, bookmarkNotice.attemptedValue, btn)
    );

    const cancelBtn = el('button', 'month-btn', '취소');
    cancelBtn.type = 'button';
    cancelBtn.addEventListener('click', () => {
      bookmarkNotice = null;
      renderDayDetail();
      dayDetailBody.querySelector(`[data-bookmark-id="${ev.id}"]`)?.focus({ preventScroll: true });
    });

    retryRow.append(retryBtn, cancelBtn);
    box.append(retryRow);
  }

  return box;
}

function renderDayDetail() {
  dayDetailHeading.textContent = formatKoreanDate(selectedDate);
  dayDetailBody.replaceChildren();

  const matches = eventsOnDate(selectedDate);
  const tidalDate = getTidalDate();
  const hasUnmatchedTidal =
    selectedDate === tidalDate &&
    hasTidalSaved(tidalState) &&
    !matches.some(ev => ev.id === TIDAL_ID);

  if (!matches.length && !hasUnmatchedTidal) {
    const empty = el('div', 'empty-box');
    empty.append(
      el('h3', '', '등록된 공개 일정이 없습니다.'),
      el(
        'p',
        '',
        '달력에서 표식이 있는 날짜를 고르거나, 아래 예정 일정과 날짜별 기록 색인에서 바로 이동할 수 있습니다.'
      )
    );
    const links = el('div', 'detail-links');
    links.append(anchor('#past-archive', '날짜별 기록 색인 보기'));
    empty.append(links);
    dayDetailBody.append(empty);
    return;
  }

  for (const ev of matches) {
    const card = el('article', 'detail-card');
    card.dataset.eventId = ev.id;

    const badges = el('div', 'badge-row');
    const status = displayStatus(ev);
    badges.append(el('span', 'badge badge-status', status));
    if (ev.kind) badges.append(el('span', 'badge badge-kind', ev.kind));
    card.append(badges);

    card.append(el('h3', '', ev.title));
    card.append(el('p', 'detail-date', formatDotRange(ev.start, ev.end)));

    if (ev.image) {
      const fig = el('figure', ev.id === TIDAL_ID ? 'detail-photo poster-thumb' : 'detail-photo');
      const img = document.createElement('img');
      img.src = ev.image;
      img.alt = ev.id === TIDAL_ID ? '9월 갯벌 강좌 포스터' : `${ev.title} 기록 사진`;
      img.loading = 'lazy';
      fig.append(img);
      card.append(fig);
    }

    const dl = el('dl', 'detail-rows');
    if (ev.place) addFactRow(dl, '장소', ev.place);
    
    if (ev.source) addFactRow(dl, '기록 출처', ev.source);
    if (dl.children.length) card.append(dl);

    if (ev.summary) {
      card.append(el('p', 'detail-summary', ev.summary));
    }

    if (Array.isArray(ev.links) && ev.links.length) {
      const links = el('div', 'detail-links');
      for (const item of ev.links) {
        if (item?.href && item?.label) {
          links.append(anchor(item.href, item.label));
        }
      }
      if (links.children.length) card.append(links);
    }

    if (ev.status === '예정' && (ev.end >= todayIso || savedEventIds.has(ev.id))) {
      card.append(buildBookmarkBox(ev));
    }

    if (ev.id === TIDAL_ID && hasTidalSaved(tidalState)) {
      card.append(buildTidalPersonalBox());
    }

    dayDetailBody.append(card);
  }

  if (hasUnmatchedTidal) {
    dayDetailBody.append(buildTidalPersonalBox());
  }
}

function makeDateJumpLink(iso, primaryText, secondaryText, badgeText) {
  const a = anchor(dateUrl(iso), '', 'quick-link');
  a.dataset.jumpDate = iso;
  const dateEl = el('span', 'quick-date', formatDotRange(iso, iso));
  const titleEl = el('strong', 'quick-title', primaryText);
  a.append(dateEl, titleEl);
  if (secondaryText) a.append(el('span', 'quick-sub', secondaryText));
  if (badgeText) a.append(el('span', 'badge badge-personal', badgeText));
  a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    selectDate(iso, { push: true, focusDetail: true });
  });
  return a;
}

function renderQuickBand() {
  upcomingList.replaceChildren();
  const scheduled = events
    .filter(ev => ev.status === '예정' && ev.end >= todayIso)
    .sort((a, b) => a.start.localeCompare(b.start));

  if (!scheduled.length) {
    upcomingList.append(el('p', 'empty-inline', '현재 등록된 예정 일정이 없습니다.'));
  } else {
    const ul = el('ul', 'link-list');
    for (const ev of scheduled) {
      const li = document.createElement('li');
      const savedBadge = savedEventIds.has(ev.id) ? '내 일정 담김' : '';
      const sub = [formatDotRange(ev.start, ev.end), ev.place].filter(Boolean).join(' · ');
      li.append(makeDateJumpLink(ev.start, ev.title, sub, savedBadge));
      ul.append(li);
    }
    upcomingList.append(ul);
  }

  savedList.replaceChildren();
  const savedItems = [];

  if (hasTidalSaved(tidalState)) {
    const tidalEv = getTidalEvent();
    savedItems.push({
      date: getTidalDate(),
      title: tidalEv?.title || '생태계의 보고, 갯벌',
      sub: tidalSummaryLabel(tidalState),
      badge: '지난 강좌 응답·알림'
    });
  }

  const bookmarked = events
    .filter(ev => savedEventIds.has(ev.id))
    .sort((a, b) => a.start.localeCompare(b.start));
  for (const ev of bookmarked) {
    savedItems.push({
      date: ev.start,
      title: ev.title,
      sub: [formatDotRange(ev.start, ev.end), ev.status].filter(Boolean).join(' · '),
      badge: '내 일정 북마크'
    });
  }

  if (!savedItems.length) {
    const empty = el('div', 'empty-inline-box');
    empty.append(
      el(
        'p',
        'empty-inline',
        '이 기기에 저장된 일정이 없습니다. 예정 일정에서 ‘내 일정에 담기’를 누르거나 초대장에서 응답을 남기면 바로가기가 표시됩니다.'
      )
    );
    empty.append(anchor('../events/tidal-flats/', '갯벌 강좌 초대장 열기'));
    savedList.append(empty);
  } else {
    const ul = el('ul', 'link-list');
    for (const item of savedItems) {
      const li = document.createElement('li');
      li.append(makeDateJumpLink(item.date, item.title, item.sub, item.badge));
      ul.append(li);
    }
    savedList.append(ul);
  }
}

function renderArchiveIndex() {
  archiveIndex.replaceChildren();
  if (!events.length) {
    archiveIndex.append(el('p', 'empty-inline', '등록된 일정 기록이 없습니다.'));
    return;
  }

  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start));
  const byYear = new Map();
  for (const ev of sorted) {
    const p = parseIso(ev.start);
    const yr = p ? String(p.year) : '기타';
    if (!byYear.has(yr)) byYear.set(yr, []);
    byYear.get(yr).push(ev);
  }

  for (const [year, yearEvents] of byYear) {
    const group = el('div', 'archive-year');
    group.append(el('h3', 'archive-year-heading', `${year}년`));
    const list = el('ul', 'archive-compact-list');
    for (const ev of yearEvents) {
      const li = document.createElement('li');
      const a = anchor(dateUrl(ev.start), '', 'archive-row-link');
      a.dataset.jumpDate = ev.start;
      a.append(
        el('span', 'archive-row-date', formatDotRange(ev.start, ev.end)),
        el('strong', 'archive-row-title', ev.title),
        el('span', 'badge badge-status', displayStatus(ev))
      );
      a.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        selectDate(ev.start, { push: true, focusDetail: true });
      });
      li.append(a);
      list.append(li);
    }
    group.append(list);
    archiveIndex.append(group);
  }
}

function selectDate(iso, { push = false, focusDate = false, focusDetail = false } = {}) {
  const p = parseIso(iso);
  if (!p) return;
  selectedDate = iso;
  viewYear = p.year;
  viewMonth = p.month;
  bookmarkNotice = null;
  syncHistory(push ? 'push' : 'replace');
  renderGrid();
  renderDayDetail();

  if (focusDate) {
    calendarGrid.querySelector(`[data-date="${iso}"]`)?.focus();
  } else if (focusDetail) {
    dayDetailHeading.scrollIntoView({ block: 'nearest' });
    dayDetailHeading.focus({ preventScroll: true });
  }
}

function shiftMonth(delta) {
  let m = viewMonth + delta;
  let y = viewYear;
  while (m < 1) {
    m += 12;
    y -= 1;
  }
  while (m > 12) {
    m -= 12;
    y += 1;
  }
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  selectDate(toIso(y, m, Math.min(parseIso(selectedDate).day, lastDay)), {push: true});
}

function refreshSavedState() {
  todayIso = currentSeoulToday();
  tidalState = getTidalState();
  savedEventIds = getSavedEventIds();
  renderGrid();
  renderDayDetail();
  renderQuickBand();
}

function applyMineRoute(focusCell = true) {
  tidalState = getTidalState();
  savedEventIds = getSavedEventIds();
  const targetDate = resolveMineDate();
  const p = parseIso(targetDate);
  if (!p) return;
  selectedDate = targetDate;
  viewYear = p.year;
  viewMonth = p.month;
  history.replaceState({ ...(history.state || {}), date: selectedDate, year: viewYear, month: viewMonth }, '');
  renderGrid();
  renderDayDetail();
  renderQuickBand();
  if (focusCell) {
    calendarGrid.querySelector(`[data-date="${selectedDate}"]`)?.focus();
  }
}

prevMonthBtn.addEventListener('click', () => shiftMonth(-1));
nextMonthBtn.addEventListener('click', () => shiftMonth(1));
todayBtn.addEventListener('click', () => {
  selectDate(todayIso, { push: todayIso !== selectedDate, focusDate: true });
});

window.addEventListener('popstate', e => {
  const params = new URLSearchParams(location.search);
  const queryDate = params.get('date');
  if (location.hash === '#mine') {
    applyMineRoute(true);
    return;
  }
  const nextDate = parseIso(queryDate)
    ? queryDate
    : parseIso(e.state?.date)
      ? e.state.date
      : todayIso;
  const p = parseIso(nextDate);
  selectedDate = nextDate;
  viewYear = Number.isInteger(e.state?.year) && !queryDate ? e.state.year : p.year;
  viewMonth = Number.isInteger(e.state?.month) && !queryDate ? e.state.month : p.month;
  bookmarkNotice = null;
  renderGrid();
  renderDayDetail();
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#mine') {
    applyMineRoute(true);
  }
});

document.addEventListener('click', event => {
  const link = event.target.closest('main a[href]');
  if (!link || link.hasAttribute('data-jump-date') || link.getAttribute('href').startsWith('#')) return;
  const region = link.closest('section[id]');
  if (region) {
    history.replaceState(
      { ...(history.state || {}), originatingLink: { region: region.id, href: link.getAttribute('href') } },
      ''
    );
  }
});

window.addEventListener('pageshow', event => {
  refreshSavedState();
  if (!event.persisted && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return;
  const origin = history.state?.originatingLink;
  if (!origin) return;
  const links = document.getElementById(origin.region)?.querySelectorAll('a[href]') || [];
  [...links].find(a => a.getAttribute('href') === origin.href)?.focus({ preventScroll: true });
});

window.addEventListener('storage', refreshSavedState);
document.addEventListener('visibilitychange', () => { if (!document.hidden && currentSeoulToday() !== todayIso) refreshSavedState(); });

syncHistory('replace');
renderGrid();
renderDayDetail();
renderQuickBand();
renderArchiveIndex();

if (location.hash === '#mine') {
  calendarGrid.querySelector(`[data-date="${selectedDate}"]`)?.focus();
}
