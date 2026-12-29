// Only the opt-in homepage view is queried; keep beta-feed records out of this catalogue.
const homepageJournals = (() => {
  const idPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const columns='id,title,species,observed_on,notes,photo_path,published_at';
  let configRequest;
  function config(){
    if(!configRequest)configRequest=fetch(new URL('nature-lens/runtime-config.json',document.baseURI)).then(async response=>{
      if(!response.ok)throw Error();
      const data=await response.json();
      const service=new URL(data.NEXT_PUBLIC_SUPABASE_URL);
      if(service.protocol!=='https:'||!data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)throw Error();
      return {origin:service.origin,key:data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY};
    }).catch(error=>{configRequest=undefined;throw error});
    return configRequest;
  }
  async function fetchRecords({id,offset,limit}){
    const {origin,key}=await config();
    const url=new URL('/rest/v1/homepage_journal_feed',origin);
    url.search=new URLSearchParams({select:columns,order:'published_at.desc,id.asc',limit:String(limit),offset:String(offset),...(id?{id:'eq.'+id}:{})});
    const response=await fetch(url,{headers:{apikey:key,Authorization:'Bearer '+key},cache:'no-store',signal:AbortSignal.timeout(12000)});
    if(!response.ok){
      const details=await response.json().catch(()=>({}));
      throw Error(details?.code==='PGRST205'||response.status===404?'journal-setup':'journal-unavailable');
    }
    const rows=await response.json();
    if(!Array.isArray(rows))throw Error();
    return rows.map(row=>{
      if(!idPattern.test(row.id)||row.photo_path!==row.id+'.jpg'||typeof row.title!=='string')throw Error();
      return {...row,photoUrl:new URL('/storage/v1/object/public/nature-lens-beta-public/'+row.photo_path,origin).href};
    });
  }
  function element(tag,text,cls){
    const el=document.createElement(tag);
    if(text!==undefined)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  }
  function photo(record){
    const image=element('img');image.src=record.photoUrl;image.alt=record.title+' 관찰 사진';
    image.loading='lazy';image.decoding='async';return image;
  }
  function journalCard(record){
    const anchor=element('a',undefined,'community-journal-card');
    anchor.href='#journal/'+record.id;
    const text=element('div');
    text.append(element('small',record.observed_on+' · 시민 관찰'),element('h3',record.title));
    if(record.species)text.append(element('small','관찰에 기록한 이름 · '+record.species,'community-species'));
    if(record.notes)text.append(element('p',record.notes));
    anchor.append(photo(record),text);return anchor;
  }
  function article(record){
    const content=element('article',undefined,'community-journal-article');
    const back=element('a','← 소식·아카이브','back');back.href='#archive';
    const heading=element('h1',record.title);
    const info=element('p',record.observed_on+' 관찰 · 네이처 렌즈','dateline');
    content.append(back,heading,info,photo(record));
    if(record.species)content.append(element('p','관찰에 기록한 이름 · '+record.species,'community-species'));
    if(record.notes)content.append(element('p',record.notes,'community-notes'));
    return content;
  }
  function status(message){
    const text=element('p',message,'journal-status');
    text.setAttribute('role','status');return text;
  }
  function mount(page,id){
    const slot=document.getElementById('communityJournals');
    if(!slot)return;
    const detail=page==='journal',pageSize=page==='home'||detail?1:12;
    const fallback=slot.nextElementSibling?.matches('.journal-card')?slot.nextElementSibling:null;
    const grid=element('div',undefined,'community-journal-grid');
    let offset=0;
    slot.replaceChildren(grid);
    async function load(){
      const notice=status('관찰 저널을 불러오고 있습니다.');
      slot.append(notice);
      try{
        const rows=await fetchRecords({id,offset,limit:pageSize+(page==='archive'?1:0)});
        if(!slot.isConnected||!notice.isConnected)return;
        notice.remove();
        if(!rows.length){
          const text=detail?'이 저널은 현재 홈페이지에 공개되어 있지 않습니다.':'홈페이지에 발행된 시민 관찰 저널이 아직 없습니다.';
          if(offset===0)slot.append(status(text));
          if(detail){const back=element('a','아카이브로 돌아가기','textlink');back.href='#archive';slot.append(back)}
          return;
        }
        if(detail){slot.replaceChildren(article(rows[0]));document.title=rows[0].title+' | 사단법인 뉴리프';return}
        if(page==='home'&&fallback)fallback.hidden=true;
        rows.slice(0,pageSize).forEach(row=>grid.append(journalCard(row)));
        offset+=Math.min(pageSize,rows.length);
        if(rows.length>pageSize){const more=element('button','저널 더 보기','outline');more.type='button';more.onclick=()=>{more.remove();void load()};slot.append(more)}
      }catch(error){
        if(!slot.isConnected||!notice.isConnected)return;
        if(error.message==='journal-setup'){
          notice.textContent='시민 관찰 저널은 발행 준비 중입니다.';
          if(fallback)fallback.hidden=false;
          return;
        }
        notice.textContent='시민 관찰 저널을 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 아래 예시 저널을 읽어 보세요.';
        if(fallback)fallback.hidden=false;
        const retry=element('button','다시 불러오기','outline');
        retry.type='button';retry.onclick=()=>{retry.remove();notice.remove();void load()};slot.append(retry);
      }
    }
    void load();
  }
  return {mount,validId:id=>typeof id==='string'&&idPattern.test(id)};
})();
