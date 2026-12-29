import {getTidalState, saveAnswer, saveReminder} from '../attendance.mjs';
const form = document.querySelector('#rsvp');
const party = document.querySelector('#party');
const count = form.elements.namedItem('count');
const status = document.querySelector('#answer-status');
const answers = new Map([
  ['onsite', '현장 참석'],
  ['online', '온라인 참석'],
  ['decline', '참석이 어렵습니다'],
]);
const reminder = document.querySelector('#reminder');

function syncParty() {
  const onsite = form.elements.answer.value === 'onsite';
  party.hidden = !onsite;
  count.disabled = !onsite;
  count.required = onsite;
}

function showAnswer(answer, people) {
  status.textContent = answer === 'onsite'
    ? '이 기기에 저장한 응답 · 현장 참석 ' + people + '명'
    : '이 기기에 저장한 응답 · ' + answers.get(answer);
}

function restoreForm() {
  const saved = getTidalState();
  if (saved.answer) {
    form.elements.answer.value = saved.answer;
    if (saved.answer === 'onsite') count.value = saved.people;
    showAnswer(saved.answer, saved.people);
  } else {
    form.reset();
    status.textContent = '';
  }
  reminder.value = String(saved.reminder ?? 0);
  syncParty();
}
restoreForm();
window.addEventListener('pageshow', event => { if (event.persisted) restoreForm(); });
window.addEventListener('storage', restoreForm);
document.querySelector('#save-reminder').addEventListener('click', () => {
  const minutes = Number(reminder.value);
  const message = document.querySelector('#calendar-status');
  try {
    saveReminder(minutes || null);
    message.textContent = minutes ? '내 일정에 알림 선호를 저장했습니다.' : '알림 선호를 해제했습니다.';
  } catch {
    message.textContent = '이 기기에 설정을 저장할 수 없습니다.';
  }
});
form.addEventListener('change', syncParty);
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const answer = form.elements.answer.value;
  if (!answers.has(answer)) return;
  const people = answer === 'onsite' ? count.valueAsNumber : null;
  try {
    saveAnswer(answer, people);
    showAnswer(answer, people);
  } catch {
    status.textContent = '브라우저 저장소를 사용할 수 없어 응답을 저장하지 못했습니다.';
  }
});

// Fold at UTF-8 byte boundaries for calendar clients that enforce RFC 5545.
function fold(line) {
  const encoder = new TextEncoder();
  let output = '', bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) { output += '\r\n '; bytes = 1; }
    output += char;
    bytes += size;
  }
  return output;
}

document.querySelector('#calendar').addEventListener('click', () => {
  const minutes = reminder.value;
  const online = getTidalState().answer === 'online';
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Newleaf//Lecture Invitation//KO',
    'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:20260919-tidal-flats@newleaf.or.kr',
    'DTSTAMP:20260918T000000Z', 'DTSTART:20260919T020000Z', 'DTEND:20260919T033000Z',
    'SUMMARY:뉴리프 강좌 · 생태계의 보고\\, 갯벌', online ? 'LOCATION:온라인' : 'LOCATION:안성 부림 흰집',
    online ? 'DESCRIPTION:최경민 강사 · 당시 온라인 접속 안내 11:20' : 'DESCRIPTION:최경민 강사 · 전 세계가 한국의 갯벌을 주목하는 이유',
  ];
  if (['60', '1440'].includes(minutes)) {
    lines.push('BEGIN:VALARM', 'TRIGGER:-PT' + minutes + 'M', 'ACTION:DISPLAY',
      'DESCRIPTION:뉴리프 갯벌 강좌 안내', 'END:VALARM');
  }
  lines.push('END:VEVENT', 'END:VCALENDAR');
  const url = URL.createObjectURL(new Blob([lines.map(fold).join('\r\n') + '\r\n'],
    {type: 'text/calendar;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'newleaf-2026-09-19.ics';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  document.querySelector('#calendar-status').textContent = '일정 파일을 준비했습니다. 내려받은 파일을 캘린더에서 열어 주세요.';
});
