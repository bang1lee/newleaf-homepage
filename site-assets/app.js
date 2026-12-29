const assets={"symbol": "site-assets/symbol.webp", "logo": "site-assets/logo.webp", "coast": "site-assets/coast.webp", "beach": "site-assets/beach.webp", "walk": "site-assets/walk.webp", "people": "site-assets/people.webp", "camp": "site-assets/camp.webp", "canopy": "site-assets/canopy.webp", "conference": "site-assets/conference.webp", "flower": "site-assets/flower.webp", "seed": "site-assets/seed.webp"};
const assetSizes={symbol:[180,240],logo:[650,311],coast:[1920,1080],beach:[1520,855],walk:[1240,827],people:[1200,675],camp:[960,720],canopy:[760,570],conference:[1200,800],flower:[720,960],seed:[840,630]};
const assetSrcset={logo:[['site-assets/logo-188.webp',188],['site-assets/logo-276.webp',276],['site-assets/logo.webp',650]],coast:[['site-assets/coast-480.webp',480],['site-assets/coast-800.webp',800],['site-assets/coast-1280.webp',1280],['site-assets/coast.webp',1920]],walk:[['site-assets/walk-480.webp',480],['site-assets/walk-800.webp',800],['site-assets/walk.webp',1240]],camp:[['site-assets/camp-480.webp',480],['site-assets/camp.webp',960]],seed:[['site-assets/seed-480.webp',480],['site-assets/seed.webp',840]],conference:[['site-assets/conference-640.webp',640],['site-assets/conference.webp',1200]]};
const assetSizesAttr={logo:'(max-width:420px) 94px, (max-width:1000px) 120px, 138px',coast:'100vw',walk:'(max-width:650px) 42vw, 46vw',camp:'(max-width:650px) 92vw, 30vw',seed:'(max-width:650px) 92vw, 30vw',conference:'(max-width:650px) 92vw, 30vw'};
const org={name:'사단법인 뉴리프',phone:'031-763-1990',tel:'0317631990',email:'greenmeet@nate.com',address:'경기도 안성시 금광면 금광모산길 42-98, 1층',idNumber:'220-82-02966',representatives:'김득갑, 손동일',accounts:[['농협','351 1151 0862 93'],['우리은행','816 112329 13 101']],holder:'사단법인 뉴리프',donateNotice:'https://newleaf.or.kr/20/?bmode=view&idx=170236241',memberNotice:'https://newleaf.or.kr/20/?bmode=view&idx=170236265',memberForm:'https://moimai.org/formsign/newleaf/'};
const siteBase=new URL('./',document.baseURI).pathname;
const lensBase=siteBase+'nature-lens/';
const pages={home:'홈',about:'뉴리프 소개',work:'활동',field:'굴업도 현장 답사',camp:'청소년 자연캠프',seed:'씨앗프로젝트',symposium:'출범 기념 심포지엄',join:'참여하기',member:'회원 가입 안내',support:'후원방법',archive:'소식·아카이브',journal:'능선을 걷는 사람들',reports:'투명한 운영',lens:'네이처 렌즈'};
const navPages=['about','work','join','archive','reports'];
const activityPages=['field','camp','seed','symposium'];
const articles={
 field:{type:'섬 보전',title:'굴업도 현장 답사',date:'2026.11.08–09',place:'인천 옹진군 굴업도',img:'beach',summary:'모래 해안에서 풀 덮인 능선까지, 두 발로 걸으며 섬의 모습을 기록했습니다.',sections:[
 ['해안에서 본 섬','11월 8일과 9일, 뉴리프 방문단은 굴업도의 해안을 걷고 해양쓰레기를 수거했습니다. 바닷가에 서면 모래밭이 어디까지 이어지는지 한눈에 보기 어렵습니다. 같은 해안을 공중에서 찍은 사진에는 숲과 바다가 만나는 두 개의 곡선이 나타납니다.','coast','11월 8일 하늘에서 본 굴업도 해안'],
 ['능선을 따라 걸으며','해변을 지나 풀밭길로 올라가자 답사자들이 한 줄로 이어졌습니다. 멀리서 찍은 사진에는 풀의 키와 경사면의 폭, 사람들이 걸어간 방향이 함께 남았습니다. 현장 저널에서 이 길을 조금 더 가까이 볼 수 있습니다.','walk','굴업도 능선을 걷는 답사자들']]},
 camp:{type:'자연 교육',title:'청소년 자연캠프',date:'2026.05.10',place:'경기 안성 오흥리',img:'camp',summary:'초등학교 5·6학년이 오흥리 숲을 걸으며 가까이 있는 나무와 잎을 살폈습니다.',sections:[
 ['눈높이를 바꾸는 숲 수업','5월 10일 참가자들은 숲길에 들어섰습니다. 현장 사진에는 나뭇가지를 가리키는 손, 고개를 들고 나무 사이를 살피는 모습이 남아 있습니다. 같은 길이라도 어디에 눈을 두느냐에 따라 보이는 것이 달라집니다.','canopy','오흥리 자연캠프 현장에서 올려다본 나무'],
 ['집 근처에서 이어가는 관찰','집으로 돌아간 뒤에도 만나는 나무 한 그루를 골라 보세요. 잎이나 줄기가 잘 보이게 사진을 찍고 눈에 띈 특징을 한 줄 남기는 것부터 시작할 수 있습니다.','','']]},
 seed:{type:'청년 활동',title:'씨앗프로젝트',date:'2023년부터 지원',place:'안성·순천 등',img:'seed',summary:'뉴리프는 청년·대학생이 토종씨앗과 땅을 직접 만나는 씨앗프로젝트(D3SC)를 지원합니다.',sections:[
 ['씨앗이 자라는 곳에서','2023년 4월 순천에서 첫 워크숍이 열렸고, 그해 7월 안성에서는 청년·대학생이 토종씨앗을 체험했습니다. 2024년 5월에는 안성 밭에서 활동을 이어갔습니다.','seed','2024년 5월 12일 안성 씨앗프로젝트 활동'],
 ['사람 사이로 이어지는 기록','2025년 2월 안성에서는 씨앗프로젝트 글로벌 미팅이 열렸습니다. 현장에서의 재배 활동과 경험을 나누는 모임을 함께 이어온 프로젝트입니다.','','']]},
 symposium:{type:'강좌·심포지엄',title:'출범 기념 심포지엄',date:'2026.06.21',place:'필그림스센터',img:'conference',summary:'일곱 강연을 통해 기후와 생태계, 농업과 자원순환이 서로 어떤 영향을 주는지 살펴봤습니다.',sections:[
 ['한자리에서 나눈 일곱 주제','6월 21일 필그림스센터에서 뉴리프 출범 기념 심포지엄이 열렸습니다. 발표자들은 생명의 질서, 기후위기, 농업과 토양, 해양과 자원순환을 각자의 연구와 현장 경험으로 풀었습니다.','conference','필그림스센터에서 열린 뉴리프 출범 기념 심포지엄'],
 ['강연 뒤에 남은 질문','토양을 돌보는 일과 기후의 변화는 어떻게 이어질까요? 「기후위기와 뉴리프의 역할」에서는 지구의 여러 권역이 서로 영향을 주는 과정을 살피고, 그 관계를 자연캠프와 토양 보전 같은 활동에 연결했습니다.','','']]}
};
const descriptions={symbol:'뉴리프 심벌',logo:'뉴리프 영문 로고',coast:'굴업도의 숲 양편으로 곡선을 그리는 모래 해안',beach:'굴업도의 모래사장과 바다, 낮은 산 능선',walk:'풀밭 능선을 줄지어 걷는 굴업도 답사자들',people:'굴업도 모래사장의 뉴리프 방문단',camp:'오흥리 숲에서 나뭇가지를 가리키는 참가자의 손',canopy:'오흥리에서 올려다본 나뭇잎과 하늘',seed:'안성 밭에서 땅과 작물을 살피는 씨앗프로젝트 참가자',conference:'필그림스센터 강연장에 모인 심포지엄 참석자',flower:'줄기 끝에 연분홍 꽃이 맺힌 식물'};
const paths={go:'M4 12h15m-6-6 6 6-6 6',diag:'M5 19 19 5M6 5h13v13',prev:'M20 12H5m6-6-6 6 6 6',menu:'M3 7h18M3 16h18',close:'M5 5l14 14M19 5 5 19',lens:'M3 8h4l2-3h6l2 3h4v12H3z M15.5 13.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',plus:'M12 4v16M4 12h16'};
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
function photo(key,options=''){const [w,h]=assetSizes[key]||[];const dims=w&&h?`width="${w}" height="${h}" `:'';const dec=options.includes('decoding=')?'':'decoding="async" ';const set=assetSrcset[key];const src=set?set[0][0]:assets[key];const responsive=set?`srcset="${set.map(([item,width])=>item+' '+width+'w').join(', ')}" sizes="${assetSizesAttr[key]||'100vw'}" `:'';return `<img src="${src}" alt="${descriptions[key]}" ${dims}${responsive}${dec}${options}>`}
function link(id,label,cls='textlink',arrow='go'){return `<a class="${cls}" href="#${id}">${label}${arrow?icon(arrow):''}</a>`}
function cue(text){return `<p class="cue">${text}</p>`}
function lead(group,title,body){return `<div class="pagelead">${group===title?'':cue(group)}<div class="leadgrid"><h1>${title}</h1><p>${body}</p></div></div>`}
function menuLinks(){return navPages.map(k=>link(k,pages[k],'navlink',null)).join('')}
function masthead(){return `<div class="bar"><a href="#home" class="brand" aria-label="사단법인 뉴리프 홈">${photo('logo')}</a><nav class="wideNav" aria-label="주요 메뉴">${menuLinks()}</nav><div class="endnav">${link('lens','네이처 렌즈','observe','lens')}${link('support','후원하기','solid compact',null)}<button class="menuToggle" aria-label="전체 메뉴 열기" aria-haspopup="dialog">${icon('menu')}</button></div></div>`}
function foot(){return `<div class="footinner"><div class="footbrand"><img src="site-assets/symbol-light.png" width="216" height="288" alt=""><div><strong>사단법인 뉴리프</strong><p class="foot-contact">대표 ${org.representatives}<br>고유번호 ${org.idNumber}<br>${org.address}<br><a href="tel:${org.tel}">${org.phone}</a> · <a href="mailto:${org.email}">${org.email}</a></p></div></div><nav aria-label="하단 메뉴">${link('about','단체 소개','',null)}${link('support','후원방법','',null)}${link('reports','투명한 운영','',null)}</nav><label class="motion-option"><input id="motionToggle" type="checkbox"> 동작 줄이기</label></div>`}
function sectionHead(title,dest,label){return `<div class="section-title"><h2>${title}</h2>${dest?link(dest,label):''}</div>`}
function card(key,scope=''){const a=articles[key];const fk=scope?` data-focus-key="${scope}-card-${key}"`:'';return `<a href="#${key}" class="story-card"${fk}><div class="frame">${photo(a.img,'loading="lazy"')}</div><div class="meta">${a.type}<span>${a.date}</span></div><h3>${a.title}</h3><p>${a.summary}</p></a>`}
function journalCard(item = {photoUrl: assets.walk, title: descriptions.walk}){
 const img=document.createElement('img');
 img.src=item.photoUrl===assets.walk?'site-assets/walk-480.webp':item.photoUrl;
 img.alt=item.title;
 img.loading='lazy';
 img.width=1240;img.height=827;
 if(item.photoUrl===assets.walk){img.srcset='site-assets/walk-480.webp 480w, site-assets/walk-800.webp 800w, site-assets/walk.webp 1240w';img.sizes='(max-width:650px) 42vw, 46vw'}
 img.setAttribute('data-cover','');
return `<a href="#journal" class="journal-card"><div class="journal-photo">${img.outerHTML}</div><div>${cue('대표 현장 저널 · 예시')}<h3>능선을 걷는 사람들</h3><p>앞사람이 풀밭 너머로 사라졌다가 다음 굽이에서 다시 보입니다. 굴업도 답사 사진 한 장에서 시작하는 저널입니다.</p><span class="textlink">저널 읽기${icon('go')}</span></div></a>`}
function home(){return `<div class="wrap" id="homeLayout"><section class="home-intro"><div>${cue('사단법인 뉴리프')}<h1>자연을 살피고,<br>함께 지킵니다.</h1></div><div class="home-aside"><p>굴업도의 모래 해안에서 오흥리의 숲까지. 뉴리프는 시민과 함께 걷고 기록하며 우리의 터전을 돌봅니다.</p><div class="intro-links"><a class="textlink" href="calendar/">행사 캘린더${icon('go')}</a>${link('about','뉴리프를 소개합니다')}${link('about/history','한국녹색회의 발자취')}</div></div></section><section class="cover" data-layout="field"><a href="#field">${photo('coast','fetchpriority="high"')}<div class="cover-copy"><p>인천 옹진군　/　2026.11.08–09</p><h2>굴업도 현장 답사</h2></div><span class="cover-icon">${icon('diag')}</span></a></section><section class="block" data-layout="journals">${sectionHead('현장 저널','archive','소식·아카이브')}<div id="communityJournals"></div>${journalCard()}</section><section class="block" data-layout="activities">${sectionHead('뉴리프의 활동','work','활동 전체')}<div class="cards">${['camp','seed','symposium'].map(card).join('')}</div><p><a class="textlink" href="events/tidal-flats/reading/">지난 갯벌 강좌 기록 보기${icon('go')}</a></p></section><section class="invite" data-layout="participation"><h2>뉴리프와 함께하기</h2><div><p>내 주변 식물을 관찰하거나, 현장 활동과 자연교육을 후원할 수 있습니다.</p>${link('join','참여 방법')}${link('support','후원방법')}</div></section></div>`}
function historySection(){
 return `<section class="splittext predecessor" aria-labelledby="historyHeading">
   <div><p class="cue">뉴리프의 전신</p><h2 id="historyHeading" tabindex="-1">한국녹색회의 발자취</h2><a class="textlink" href="https://newleaf.or.kr/22" target="_blank" rel="noopener">기존 홈페이지 원문 ↗</a></div>
   <div class="history-content">
     <p>한국녹색회는 우리 국토의 자연을 조사하고, 그곳에서 살아가는 사람들이 보전에 참여할 길을 찾았습니다. 당시 단체가 소개한 목적과 약속, 상징을 읽어 보세요.</p>
     <details open><summary>설립 목적</summary><div><p>자연환경을 지키는 실천운동과 여론 형성, 생태 학습을 꾸준히 이어가며 시민이 국토를 아끼고 건강한 환경에서 살아가도록 하는 데 목적을 두었습니다.</p><ul><li>야생 동식물과 지역 고유 생태계를 조사하고 보호하기</li><li>자연을 직접 체험하는 학습과 홍보 활동 펼치기</li><li>자연환경 보전을 배우고 알리기</li></ul><a href="https://cdn.imweb.me/thumbnail/20250718/05f17a103e383.jpg" target="_blank" rel="noopener">설립 목적 자료 보기 ↗</a></div></details>
     <details><summary>녹색인의 다짐</summary><div><p>회원은 자연보호를 생활에서 실천하고 시민으로서 책임을 다하겠다는 다섯 가지 뜻을 밝혔습니다.</p><ol><li>자연자원이 생명과 생활을 지탱한다는 점을 기억하고, 지구의 자연환경을 지킨다.</li><li>자연을 가꾸는 일을 시민의 몫으로 받아들이고 친환경적인 국토 관리에 참여한다.</li><li>야외에서는 정화 도구를 챙기고 환경보호를 일상의 습관으로 삼는다.</li><li>자연과 나라, 이웃을 사랑하며 회원의 책임을 다한다.</li><li>녹색운동을 통해 주인의식과 시민정신을 기르고 합리적인 민주사회를 만드는 데 참여한다.</li></ol><a href="https://cdn.imweb.me/thumbnail/20250718/e1f731b0b5234.jpg" target="_blank" rel="noopener">다짐 원문 보기 ↗</a></div></details>
     <details><summary>상징 (Symbol)</summary><div><p>한국녹색회의 표장에는 한반도의 윤곽과 두 개의 기하 도형이 함께 들어 있습니다.</p><dl class="symbol-legend"><dt>녹색 한반도</dt><dd>한반도 전체가 푸른 자연을 되찾기를 바라는 마음</dd><dt>푸른 직사각형</dt><dd>맑은 강과 바다</dd><dt>삼각형</dt><dd>우리 국토의 산</dd></dl><a href="https://cdn.imweb.me/thumbnail/20250718/982625a5be8aa.jpg" target="_blank" rel="noopener">한국녹색회 표장과 원 설명 보기 ↗</a></div></details>
   </div></section>`;
}
function about(){return `<div class="wrap">${lead('단체 소개','뉴리프 소개','사단법인 뉴리프는 한국녹색회의 자연보호 활동을 이어온 시민단체입니다. 생물다양성을 지키는 일을 생활 속 관찰과 현장 교육에서 시작합니다.')}<div class="about-photo">${photo('canopy')}<p>안성 오흥리 자연캠프의 숲</p></div><section class="splittext"><h2>우리가 보는 자연</h2><div><p>뉴리프는 자연생태계와 자원·에너지, 기후를 함께 살핍니다. 에너지를 얻는 방식은 기후에 영향을 주고, 기후의 변화는 다시 생물이 살아가는 터전을 바꾸기 때문입니다.</p><p>한 사람이 주변 생명을 돌보는 일, 이웃과 함께 터전을 지키는 일, 지구환경을 살리는 일이 이어지도록 청소년 자연캠프와 청년 씨앗프로젝트, 섬 현장 답사와 강좌를 엽니다.</p></div></section><section class="splittext"><h2>녹색회에서 뉴리프로</h2><div class="entries"><div><b>1981</b><p>한국녹색회가 민간 자연보호단체로 출범했습니다. 청년·대학생들이 자연탐사와 환경정화에 참여했습니다.</p></div><div><b>2023</b><p>청년·대학생의 씨앗프로젝트 지원을 시작했습니다.</p></div><div><b>2025.10.25</b><p>사단법인 뉴리프로 이름을 바꾸고 자연보호 활동을 이어갑니다.</p></div></div></section>${historySection()}<section class="splittext"><h2>이름과 상징</h2><div class="identity">${photo('logo')}<p>New Leaf는 새 출발과 새로운 생명을 뜻합니다. 심벌에는 이름의 첫 글자 N과 L, 새싹, 책, 방패의 형태를 담았습니다.</p>${link('work','뉴리프의 활동 보기')}</div></section></div>`}
function work(){return `<div class="wrap">${lead('현장과 사람','뉴리프의 활동','섬과 숲을 걸어보고, 씨앗을 심고, 강연에서 배운 것을 나눕니다. 활동을 선택하면 날짜와 장소, 그날의 사진을 함께 볼 수 있습니다.')}<div class="work-grid">${activityPages.map(k=>card(k,'work')).join('')}</div></div>`}
function detail(id){const a=articles[id];return `<article class="wrap article">${link('work','활동 목록','back','prev')}${lead(a.type,a.title,a.summary)}<div class="dateline"><span>${a.date}</span><span>${a.place}</span></div>${id==='field'?fieldGallery():`<figure class="article-hero">${photo(a.img)}</figure>`}${a.sections.map(([title,body,img,caption])=>`<section class="splittext"><h2>${title}</h2><div><p>${body}</p>${img&&img!==a.img?`<figure class="insidephoto">${photo(img,'loading="lazy"')}<figcaption>${caption}</figcaption></figure>`:''}</div></section>`).join('')}<div class="article-next">${id==='field'?link('journal','관련 현장 저널 읽기'):link('work','다른 활동 보기')}${id==='field'?link('lens/'+id,'이 활동에서 관찰 시작','solid','lens'):link('join','뉴리프에 참여하기')}</div></article>`}
function archive(){return `<div class="wrap">${lead('소식·아카이브','소식·아카이브','현장에서 남긴 관찰과 뉴리프의 활동 기록을 모았습니다. 사진이나 제목을 눌러 그날의 이야기를 읽어보세요.')}<section class="block first">${sectionHead('현장 저널')}<div id="communityJournals"></div>${journalCard()}</section><section class="block">${sectionHead('활동 기록')}<div class="cards">${['field','camp','symposium'].map(k=>card(k,'archive')).join('')}</div></section></div>`}
function journal(){return `<article class="wrap article">${link('archive','소식·아카이브','back','prev')}${lead('현장 저널 · 예시','능선을 걷는 사람들','굴업도 답사 사진을 바탕으로 엮은 관찰 이야기입니다.')}<figure class="journal-cover">${photo('walk','data-cover')}<figcaption>2026년 11월 굴업도 현장 답사</figcaption></figure><div class="reading"><p>사진에서 길보다 먼저 보이는 것은 사람들입니다. 앞사람과 뒷사람 사이에 풀밭 한 조각씩이 끼어 있습니다. 그 간격을 따라가면 굽은 비탈길의 모양이 드러납니다.</p><p>화면을 넓혀 보니 사람들이 차지한 자리는 작습니다. 해변에서 올려다보았던 섬이 여기에서는 완만한 풀밭으로 보입니다. 같은 장소에서 어느 방향으로 섰는지도 기록으로 남길 만한 이유입니다.</p>${link('field','굴업도 현장 답사 보기')}</div></article>`}
function join(){return `<div class="wrap">${lead('시민 참여','참여하기','집 근처의 식물 한 장을 기록하는 일부터 청소년 자연교육을 돕는 일까지, 관심에 맞는 참여 방법을 골라보세요.')}<div class="join-rows">${[
 ['네이처 렌즈','내 주변의 식물을 찍고, 발견한 특징을 한 줄 적습니다. 휴대폰에서 곧바로 시작할 수 있습니다.','lens','관찰 시작'],
 ['현장 활동','굴업도에서는 해안을 걷고 해양쓰레기를 수거했습니다. 현장 활동이 궁금하다면 지난 답사의 장소와 사진을 먼저 살펴보세요.','field','굴업도 활동 보기'],
 ['자연캠프와 교육','숲길에서 무엇을 보고 어떻게 남기는지 안성 오흥리에서 열린 초등 5·6학년 자연캠프의 기록을 살펴보세요.','camp','지난 캠프 읽기'],
 ['회원으로 함께하기','공식 회원가입 신청서로 가입 의사를 전하고, 사무국의 안내를 확인할 수 있습니다.','member','회원 가입 안내'],
 ['후원으로 함께하기','공식 안내에 나온 계좌로 후원하거나, 회원가입 신청서의 CMS 자동이체를 이용할 수 있습니다.','support','후원방법 보기']
 ].map(([t,x,id,l])=>`<section><h2>${t}</h2><p>${x}</p>${link(id,l)}</section>`).join('')}</div></div>`}
function reports(){return `<div class="wrap">${lead('단체 운영','투명한 운영','뉴리프의 의사결정 구조와 사업별 활동 기록을 살펴보세요.')}<section class="splittext"><h2>운영 구조</h2><div><p>조직도에는 회원 총회와 이사회, 감사가 있으며 뉴리프 자문단과 정책연구·지원실이 함께 표시되어 있습니다.</p><p>활동별 기록에는 사업의 일자와 장소를 함께 남겨, 계획된 행사와 실제 진행한 내용을 구분할 수 있게 합니다.</p></div></section><section class="splittext"><h2>2026년 활동 기록</h2><div class="records">${['field','symposium','camp'].map(k=>`<a href="#${k}"><time>${articles[k].date}</time><strong>${articles[k].title}</strong>${icon('go')}</a>`).join('')}</div></section><section class="splittext"><h2>후원 관련 안내</h2><div><p>공식 기부금 계좌와 CMS 신청 경로는 후원방법에서 확인할 수 있습니다.</p>${link('support','후원방법 보기')}</div></section></div>`}
function support(){return `<div class="wrap">${lead('회원·후원 안내','후원방법','자연교육과 현장 활동을 이어가도록 함께해 주세요. 공식 안내에 나온 계좌로 보내거나, 회원가입 신청서에서 CMS 자동이체를 신청할 수 있습니다.')}<div class="donation-layout"><section class="support-guide"><h2>어떻게 참여하나요?</h2><ol class="steps"><li><h3>계좌 이체</h3><p>기존 홈페이지 공지에 적힌 농협·우리은행 계좌로 후원할 수 있습니다. 예금주는 사단법인 뉴리프입니다.</p></li><li><h3>CMS 자동이체</h3><p>정기 후원은 공식 회원가입 신청서의 CMS 자동이체 항목에서 신청합니다. 이 사이트에서 출금이 진행되지는 않습니다.</p></li><li><h3>사무국 확인</h3><p>영수증이나 이체 확인이 필요하면 대표전화 또는 대표메일로 문의해 주세요.</p></li></ol></section><section class="donation-box"><h2>기부금 계좌</h2><dl class="account-list">${org.accounts.map(([bank,num])=>`<div><dt>${bank}</dt><dd>${num}</dd></div>`).join('')}<div><dt>예금주</dt><dd>${org.holder}</dd></div></dl><p class="fine">계좌 정보는 기존 홈페이지 공지 <a href="${org.donateNotice}" target="_blank" rel="noopener">뉴리프 기부금 계좌 안내</a>에서 확인했습니다.</p><div class="actions"><a class="solid" href="${org.memberForm}" target="_blank" rel="noopener">CMS·회원가입 신청서 열기</a><a class="outline" href="mailto:${org.email}?subject=${encodeURIComponent('뉴리프 후원 문의')}">후원 문의 메일</a></div><p class="fine">이 페이지는 결제나 출금을 처리하지 않습니다. 신청서와 계좌 이체는 공식 안내 경로에서 진행됩니다.</p></section></div><section class="splittext"><h2>자주 묻는 질문</h2><div class="faq"><details><summary>정기 후원은 어떻게 신청하나요?</summary><p>공식 회원가입 신청서에 CMS 자동이체 항목이 있습니다. 월 후원금액과 출금 정보를 적고 동의한 뒤 제출합니다.</p><p><a class="textlink" href="${org.memberForm}" target="_blank" rel="noopener">회원가입 신청서 열기</a></p></details><details><summary>뉴리프의 활동은 어디에서 볼 수 있나요?</summary><p>일자·장소가 담긴 활동 기록과 현장 저널에서 확인할 수 있습니다.</p>${link('reports','활동 기록 보기')}</details></div></section></div>`}
function lens(origin){
 if(location.protocol!=='file:'){
  const from=origin==='field'||origin==='camp'?origin:'home';
  return `<div class="wrap lens-embedded"><div class="lens-crumb">${link(from,from==='home'?'뉴리프 홈으로':articles[from].title+'로','back','prev')}<span>네이처 렌즈</span></div><iframe src="${lensReaderSrc().replaceAll('&','&amp;')}" title="네이처 렌즈 안성 자연탐사" allow="camera; geolocation"></iframe></div>`;
 }
const active=origin==='field'||origin==='camp';return `<div class="wrap">${link(active?origin:'home',active?articles[origin].title+'로':'뉴리프 홈으로','back','prev')}${lead('네이처 렌즈','첫 관찰을 시작하세요.','잎이나 꽃에 초점을 맞추고, 눈에 띈 특징을 적어 보세요. 이름을 몰라도 관찰을 남길 수 있습니다.')}<div class="lens-layout"><section class="lens-form"><p class="context">${active?'연결된 활동 · '+articles[origin].title:'일반 관찰 · 내 주변의 자연'}</p><h2>관찰 사진</h2><div class="actions lens-actions"><button data-input="pick" class="solid">사진 선택</button><button data-input="take" class="outline">사진 촬영${icon('lens')}</button></div><input id="pick" type="file" accept="image/*" hidden><input id="take" type="file" accept="image/*" capture="environment" hidden><div id="selectedPhoto" hidden><img id="photoPreview" alt="선택한 관찰 사진"><button id="removePhoto" class="textlink">사진 지우기</button></div><label class="memo">관찰 메모 <span>(선택)</span><textarea id="note" rows="3" maxlength="1200" placeholder="어디에서 무엇을 발견했나요?"></textarea></label><button id="saveNote" class="solid">이 기기에 저장</button><p class="fine" id="lensStatus" role="status">사진과 메모는 이 브라우저에 비공개로 저장합니다.</p><p id="lensError" class="error" role="alert"></p><div id="myNotes"></div></section><figure class="example">${photo('flower')}<figcaption>촬영 예시 · 가평 자생식물원</figcaption></figure></div></div>`}


function member(){return `<div class="wrap">${lead('참여하기 / 회원 참여','회원 가입 안내','뉴리프의 자연보호 활동을 함께할 회원을 위한 안내입니다. 공식 회원가입 신청서를 작성해 사무국에 전달할 수 있습니다.')}<div class="donation-layout"><section class="support-guide"><h2>회원으로 참여하는 길</h2><ol class="steps"><li><h3>가입 신청서 작성</h3><p>기존 홈페이지가 연결한 공식 회원가입 신청서에서 개인정보와 관심 분야를 작성합니다.</p></li><li><h3>가입·회비 안내 확인</h3><p>신청 후 사무국의 회원 가입 절차와 회비 납부 안내를 확인합니다. 후원 계좌와 CMS는 후원방법에서 살펴볼 수 있습니다.</p></li><li><h3>활동에 참여</h3><p>현장 답사와 교육 기록을 읽고, 가까운 자연을 관찰하거나 관심 있는 프로그램을 찾아보세요.</p></li></ol>${link('support','후원방법 보기')}</section><section class="donation-box"><h2>가입 신청</h2><p>기존 홈페이지 공지 <a href="${org.memberNotice}" target="_blank" rel="noopener">뉴리프 가입 신청서</a>가 아래 공식 신청서로 연결됩니다.</p><div class="actions"><a class="solid" href="${org.memberForm}" target="_blank" rel="noopener">회원가입 신청서 열기</a><a class="outline" href="mailto:${org.email}?subject=${encodeURIComponent('뉴리프 회원 가입 문의')}">가입 문의 메일</a></div><p class="fine">이 페이지의 입력값은 저장하지 않습니다. 신청은 공식 신청서에서 진행됩니다. 문의 전화 <a href="tel:${org.tel}">${org.phone}</a></p></section></div></div>`}
function setupMember(){}

const viewsOfIsland=[
 {photo:'beach',tab:'해변에서',caption:'11월 9일 모래사장 · 수평선과 모래밭이 만나는 해안'},
 {photo:'coast',tab:'하늘에서',caption:'11월 8일 항공 사진 · 숲 양쪽으로 이어진 두 해안'},
 {photo:'walk',tab:'능선에서',caption:'11월 현장 답사 · 풀밭의 경사를 따라 걷는 방문단'}
];
function fieldGallery(){
 return `<section class="vantages" aria-label="굴업도 현장 사진"><figure class="article-hero">${photo(viewsOfIsland[0].photo,'id="islandImage"')}<figcaption id="islandCaption" aria-live="polite">${viewsOfIsland[0].caption}</figcaption></figure><fieldset><legend>굴업도를 보는 세 시점</legend><div>${viewsOfIsland.map((item,i)=>`<label><input type="radio" name="vantage" value="${i}" ${i===0?'checked':''}>${item.tab}</label>`).join('')}</div></fieldset></section>`;
}
function bindGallery(){
 const image=document.getElementById('islandImage'),caption=document.getElementById('islandCaption');
 let sequence=0;
 main.querySelectorAll('input[name="vantage"]').forEach(control=>control.onchange=async()=>{
  const choice=viewsOfIsland[Number(control.value)],token=++sequence;
  const incoming=new Image();incoming.src=assets[choice.photo];
  try{await incoming.decode()}catch{if(token===sequence)caption.textContent='사진을 열 수 없습니다. 다른 시점을 골라 주세요.';return}
  if(token!==sequence||!image.isConnected)return;
  image.src=incoming.src;image.alt=descriptions[choice.photo];caption.textContent=choice.caption;
  if(!quiet())image.animate?.([{opacity:.78},{opacity:1}],{duration:motionMs('--fast'),easing:'ease-out'});
 });
}

const main=document.getElementById('content');
const dialog=document.getElementById('menu');
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
const motionMs=key=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(key));
const wheelTime=motionMs('--wheel-time');
let reduced=false;
try{reduced=sessionStorage.getItem('newleaf-motion')==='reduced'}catch{}
const quiet=()=>reduced||motionQuery.matches;
let route={page:'',origin:''},kinetic=0,scrollTarget=0,transition=null;
const sectionOf={field:'work',camp:'work',symposium:'work',seed:'work',journal:'archive',member:'join'};
const views={home,about,work,join,member,support,reports,archive,journal};
document.getElementById('mast').innerHTML=masthead();
document.getElementById('footer').innerHTML=foot();
document.getElementById('menuBody').innerHTML=`<div class="dialog-head"><strong>전체 메뉴</strong><button id="closeMenu" aria-label="메뉴 닫기">${icon('close')}</button></div><nav>${menuLinks()}${link('lens','네이처 렌즈','navlink',null)}${link('support','후원방법','navlink',null)}</nav>`;
const menuButton=document.querySelector('.menuToggle');
let restoreMenuFocus=true;
menuButton.onclick=()=>{restoreMenuFocus=true;dialog.showModal();document.getElementById('closeMenu').focus()};
document.getElementById('closeMenu').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{if(restoreMenuFocus)menuButton.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function parseRoute(hash){
 const [requested,context]=hash.replace(/^#/,'').split('/');
 return {page:Object.hasOwn(pages,requested)?requested:'home',origin:requested==='about'&&context==='history'?'history':requested==='journal'&&homepageJournals.validId(context)?context:requested==='lens'&&['camp','field'].includes(context)?context:''};
}
function stopWheel(){cancelAnimationFrame(kinetic);kinetic=0}
function updateMotion(){
 document.documentElement.classList.toggle('still',quiet());
 const toggle=document.getElementById('motionToggle');toggle.checked=quiet();toggle.disabled=motionQuery.matches;
 if(quiet()){stopWheel();transition?.skipTransition()}
}
document.getElementById('motionToggle').onchange=e=>{reduced=e.target.checked;try{sessionStorage.setItem('newleaf-motion',reduced?'reduced':'normal')}catch{}updateMotion()};
motionQuery.addEventListener('change',updateMotion);
updateMotion();
window.addEventListener('wheel',e=>{
 if(route.page!=='home'||quiet()||!finePointer.matches||dialog.open||innerWidth<800||e.ctrlKey||e.metaKey||e.shiftKey||e.deltaX||!e.cancelable||e.target.closest?.('textarea,input,select,[contenteditable]'))return;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
 if(!e.deltaMode&&(!Number.isInteger(e.deltaY)||Math.abs(delta)<40)){stopWheel();return}
 const max=document.documentElement.scrollHeight-innerHeight;
 if((scrollY<=0&&delta<0)||(scrollY>=max-1&&delta>0))return;
 e.preventDefault();scrollTarget=Math.min(max,Math.max(0,(kinetic?scrollTarget:scrollY)+delta));if(kinetic)return;
 let prev=performance.now(),position=scrollY;
 function tick(t){const dt=Math.min(50,t-prev);prev=t;position+=(scrollTarget-position)*(1-Math.exp(-dt/wheelTime));window.scrollTo(0,position);
 if(Math.abs(position-scrollTarget)<.6){window.scrollTo(0,scrollTarget);kinetic=0}else kinetic=requestAnimationFrame(tick)}
 kinetic=requestAnimationFrame(tick);
},{passive:false});
for(const name of ['keydown','touchstart','pointerdown'])addEventListener(name,stopWheel,{passive:true});
const progress=document.querySelector('#progress');
function progressLine(){
 if(progress.hidden)return;
 const end=main.offsetTop+main.offsetHeight-innerHeight;
 const amount=Math.min(1,Math.max(0,scrollY/Math.max(1,end)));
 progress.firstElementChild.style.transform=`scaleX(${amount})`;
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
let rememberTimer=0;
addEventListener('scroll',()=>{
 progressLine();clearTimeout(rememberTimer);
 rememberTimer=setTimeout(()=>{if(location.hash===(history.state?.hash||''))history.replaceState({...history.state,y:scrollY},'')},90);
},{passive:true});
addEventListener('resize',progressLine);
let draftPhoto=null,draftURL='',photoRequest=0,saving=false;
function discardPhoto(){
 ++photoRequest;
 if(draftURL)URL.revokeObjectURL(draftURL);
 draftPhoto=null;draftURL='';
}
function describeFocusOrigin(el){
 if(!el||!main.contains(el))return null;
 if(el.dataset?.focusKey)return {key:el.dataset.focusKey};
 if(el.id)return {id:el.id};
 if(el.matches?.('a[href]')){
  const href=el.getAttribute('href');
  const matches=[...main.querySelectorAll('a[href]')].filter(a=>a.getAttribute('href')===href);
  const index=matches.indexOf(el);
  if(index>=0)return {href,index};
 }
 return null;
}
function isFocusableVisible(el){
 if(!el||!el.isConnected||el.closest('[hidden]'))return false;
 const style=getComputedStyle(el);
 return style.display!=='none'&&style.visibility!=='hidden';
}
function restoreOriginFocus(descriptor){
 if(!descriptor)return false;
 let target=null;
 if(descriptor.key)target=[...main.querySelectorAll('[data-focus-key]')].find(el=>el.dataset.focusKey===descriptor.key)||null;
 else if(descriptor.id){const el=document.getElementById(descriptor.id);if(el&&main.contains(el))target=el}
 else if(descriptor.href){
  const matches=[...main.querySelectorAll('a[href]')].filter(a=>a.getAttribute('href')===descriptor.href);
  target=matches[descriptor.index]||null;
 }
 if(!isFocusableVisible(target))return false;
 target.focus({preventScroll:true});
 return document.activeElement===target;
}
// A browser reload recreates the iframe. Resume the public field guide for this
// homepage history entry while keeping a newly opened Lens at the exploration home.
const readerKey='newleaf-lens-public-reader';
function publicReaderPath(value){
 if(!value)return null;
 const url=new URL(value,location.origin);
 if(url.origin!==location.origin)return null;
 if(url.pathname===lensBase+'species/'){
  const params=new URLSearchParams({from:'embed'}), name=url.searchParams.get('name');
  if(name&&name.length<=140&&!/[\u0000-\u001f\u007f]/.test(name))params.set('name',name);
  const section=/^#species-(story|season|observations|notice)$/.test(url.hash)?url.hash:'';
  return url.pathname+'?'+params+section;
 }
 if(url.pathname===lensBase+'journal-publications/'||(url.pathname===lensBase+'embed/'&&url.searchParams.get('via')==='journal'&&url.searchParams.get('entry')==='guide-publications')){
  const params=new URLSearchParams({from:'embed',via:'journal',entry:'guide-publications'});
  const month=url.searchParams.get('month');
  if(/^\d{4}-(0[1-9]|1[0-2])$/.test(month||''))params.set('month',month);
  return url.pathname+'?'+params;
 }
 if(![lensBase+'archive/',lensBase+'dmz/'].includes(url.pathname))return null;
 const query=new URLSearchParams({from:'embed'});
 for(const key of ['via','entry','month','season','q','area','group','form']){
  const item=url.searchParams.get(key);
  if(item)query.set(key,item.slice(0,120));
 }
 const hash=/^#[a-z0-9-]{1,100}$/.test(url.hash)?url.hash:'';
 return url.pathname+'?'+query+hash;
}
function lensReaderSrc(){
 const visit=history.state?.lensVisit||Array.from(crypto.getRandomValues(new Uint32Array(3))).join('-');
 history.replaceState({...history.state,lensVisit:visit},'');
 let src=lensBase+'embed/';
 try{
  const saved=JSON.parse(sessionStorage.getItem(readerKey)||'null');
  if(saved?.visit===visit)src=publicReaderPath(saved.url)||src;
 }catch{}
 return src;
}
function rememberLensReader(){
 const frame=main.querySelector('.lens-embedded iframe');
 if(!frame||!history.state?.lensVisit)return;
 try{
  const url=publicReaderPath(frame.contentWindow.location.href);
  if(url)sessionStorage.setItem(readerKey,JSON.stringify({visit:history.state.lensVisit,url}));
  else sessionStorage.removeItem(readerKey);
 }catch{}
}
window.addEventListener('pagehide',rememberLensReader);
let renderSequence=0;
function render(next,position=0,focus=true,options={}){
 const seq=++renderSequence;
 if(route.page==='lens'){discardPhoto();releaseNotes()}
 route=next;
 const {page,origin}=route;
 main.innerHTML=activityPages.includes(page)?detail(page):page==='lens'?lens(origin):page==='journal'&&origin?'<div class="wrap" id="communityJournals"></div>':views[page]();
 if(page==='home'){
  const wrap=document.getElementById('homeLayout');
  if(location.protocol!=='file:'){
   wrap.classList.add('layout-pending');
   let settled=false;
   const finishHomeLayout=()=>{
    if(seq!==renderSequence||!wrap.isConnected)return;
    if(!settled){
     settled=true;
     if(options.pop){
      window.scrollTo(0,position);
      if(focus&&(document.activeElement===document.body||document.activeElement===main)){
       restoreOriginFocus(options.state?.focus);
      }
     }
    }
   };
   import('./home-display.mjs').then(module=>module.mountHomeLayout(wrap,finishHomeLayout)).catch(()=>{wrap.classList.remove('layout-pending');finishHomeLayout()});
  }
 }
 document.body.dataset.page=page;
 document.title=(page==='home'?'자연을 살피고, 함께 지킵니다':pages[page])+' | 사단법인 뉴리프';
 document.querySelectorAll('#mast a,#menu a').forEach(a=>{
  if(a.hash==='#'+(sectionOf[page]||page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 progress.hidden=page!=='field'&&page!=='journal';
 if(page==='home'||page==='archive'||(page==='journal'&&origin))homepageJournals.mount(page,origin);
 if(page==='member')setupMember();
 if(page==='lens'&&location.protocol==='file:')setupLens();
 if(page==='field')bindGallery();
 if(page==='about'&&origin==='history'&&position===0&&!options.pop){
  const heading=document.getElementById('historyHeading');
  if(focus)heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
 }else{
  window.scrollTo(0,position);
  if(focus){
   if(!options.pop||!restoreOriginFocus(options.state?.focus))main.focus({preventScroll:true});
  }
 }
 progressLine();
}
let navigationVersion=0;
function navigate(hash,options={}){
 const version=++navigationVersion;
 stopWheel();clearTimeout(rememberTimer);
 const next=parseRoute(hash);
 const shared=(next.page==='journal'&&['home','archive'].includes(route.page))||(route.page==='journal'&&['home','archive'].includes(next.page));
 if(dialog.open){restoreMenuFocus=false;dialog.close()}
 if(!options.pop){
  const originFocus=describeFocusOrigin(options.trigger);
  const outgoing={...history.state,hash:location.hash,y:scrollY};
  if(originFocus)outgoing.focus=originFocus;else delete outgoing.focus;
  history.replaceState(outgoing,'');
  if(location.hash!==hash)history.pushState({hash,y:0},'',hash);
 }
 const paint=()=>{if(version===navigationVersion)render(next,options.y||0,true,options)};
 if(transition)transition.skipTransition();
 if(shared&&!quiet()&&typeof document.startViewTransition==='function'){
  document.documentElement.classList.add('shared');
  const t=document.startViewTransition(paint);transition=t;
  // Skipping an in-flight animation rejects ready, even when the page update succeeds.
  t.ready.catch(()=>{});
  t.finished.catch(()=>{}).finally(()=>{if(transition===t){transition=null;document.documentElement.classList.remove('shared')}});
 }else{
  document.documentElement.classList.remove('shared');paint();
  if(shared&&!quiet())main.querySelector('[data-cover]')?.animate?.([{opacity:.6},{opacity:1}],{duration:motionMs('--cover-time')});
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0)return;
 if(a.hash==='#content'){e.preventDefault();main.focus();return}
 e.preventDefault();navigate(a.hash,{trigger:a});
});
addEventListener('popstate',e=>navigate(location.hash,{pop:true,y:e.state?.y||0,state:e.state}));
history.replaceState({...history.state,hash:location.hash,y:history.state?.y||0},'');
let database=null;
function openDB(){
 if(database)return database;
 database=new Promise((resolve,reject)=>{
  const r=indexedDB.open('NewLeafObservationPreview',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('notes',{keyPath:'key',autoIncrement:true});
  r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>{db.close();database=null};resolve(db)};
 }).catch(e=>{database=null;throw e});return database;
}
async function notesOperation(mode,operation){
 const db=await openDB();
 return new Promise((resolve,reject)=>{
  const transaction=db.transaction('notes',mode),request=operation(transaction.objectStore('notes'));
  transaction.oncomplete=()=>resolve(request.result);transaction.onerror=()=>reject(transaction.error);transaction.onabort=()=>reject(transaction.error);
 });
}
let notePhotos=[];
function releaseNotes(){notePhotos.forEach(url=>URL.revokeObjectURL(url));notePhotos=[]}
async function listNotes(box){
 const db=await openDB();
 const records=await new Promise((resolve,reject)=>{
  const rows=[],tx=db.transaction('notes','readonly');
  const cursor=tx.objectStore('notes').openCursor(null,'prev');
  cursor.onsuccess=()=>{const item=cursor.result;if(item){rows.push(item.value);if(rows.length<6)item.continue()}};
  tx.oncomplete=()=>resolve(rows);tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);
 });
 if(!box.isConnected)return;releaseNotes();box.replaceChildren();if(!records.length)return;
 const h=document.createElement('h3');h.textContent='이 기기의 관찰 기록';box.append(h);
 for(const row of records){
  const item=document.createElement('div');item.className='saved-note';
  const im=document.createElement('img');im.src=URL.createObjectURL(row.photo instanceof Blob?row.photo:new Blob([row.bytes],{type:row.mime}));notePhotos.push(im.src);im.alt='저장한 관찰 사진';
  const words=document.createElement('div'),caption=document.createElement('strong'),note=document.createElement('p');
  caption.textContent=`${new Date(row.date).toLocaleDateString('ko-KR')} · ${articles[row.origin]?.title||'내 주변 관찰'}`;note.textContent=row.text||'사진으로 남긴 관찰';
  words.append(caption,note);item.append(im,words);box.append(item);
 }
}
function setupLens(){
 const box=document.getElementById('myNotes'),error=document.getElementById('lensError'),status=document.getElementById('lensStatus');
 const selected=document.getElementById('selectedPhoto'),preview=document.getElementById('photoPreview'),save=document.getElementById('saveNote'),note=document.getElementById('note');
 listNotes(box).catch(()=>{if(box.isConnected)status.textContent='이 브라우저에서 저장 공간을 열 수 없습니다. 사진 미리보기는 이용할 수 있습니다.'});
 main.querySelectorAll('[data-input]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.input).click());
 for(const input of main.querySelectorAll('input[type=file]'))input.onchange=async()=>{
  const file=input.files[0];input.value='';if(!file)return;
  const token=++photoRequest,uri=URL.createObjectURL(file);let kept=false;error.textContent='';
  try{
   if(file.type&&!file.type.startsWith('image/'))throw Error();
   const img=new Image();img.src=uri;await img.decode();
   if(token!==photoRequest||!box.isConnected)return;
   if(draftURL)URL.revokeObjectURL(draftURL);draftURL=uri;draftPhoto=file;kept=true;
   preview.src=uri;selected.hidden=false;status.textContent='사진을 선택했습니다. 저장하면 이 기기에서 다시 열 수 있습니다.';
  }catch{if(token===photoRequest)error.textContent='사진을 열 수 없습니다. JPG 또는 PNG로 다시 선택해 주세요.'}
  finally{if(!kept)URL.revokeObjectURL(uri)}
 };
 document.getElementById('removePhoto').onclick=()=>{discardPhoto();preview.removeAttribute('src');selected.hidden=true;error.textContent='';status.textContent='선택한 사진을 지웠습니다.'};
 save.onclick=async()=>{
  if(saving)return;
  if(!draftPhoto){error.textContent='먼저 관찰 사진을 한 장 선택해 주세요.';main.querySelector('[data-input=pick]').focus();return}
  saving=true;error.textContent='';status.textContent='이 기기에 저장하고 있습니다.';
  const controls=[...main.querySelectorAll('button,textarea,input')];controls.forEach(el=>el.disabled=true);
  try{
   const photo=draftPhoto,record={text:note.value.trim(),origin:route.origin,date:Date.now(),mime:photo.type};
   record.bytes=await photo.arrayBuffer();
   await notesOperation('readwrite',store=>store.add(record));
   if(!box.isConnected)return;
   discardPhoto();selected.hidden=true;preview.removeAttribute('src');note.value='';status.textContent='이 기기에 비공개로 저장했습니다. 홈페이지에는 공개되지 않습니다.';
   await listNotes(box).catch(()=>{error.textContent='기록을 저장했습니다. 목록은 화면을 다시 열어 확인해 주세요.'});
  }catch{if(box.isConnected){status.textContent='';error.textContent='저장 공간을 사용할 수 없습니다. 사진과 메모는 화면에 남아 있습니다. 다시 시도해 주세요.'}}
  finally{saving=false;controls.forEach(el=>el.disabled=false)}
 };
}
const currentPosition=history.state?.y||0;
render(parseRoute(location.hash),currentPosition,false);
