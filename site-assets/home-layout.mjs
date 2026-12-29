export const sections = {journals:'현장 저널', activities:'뉴리프의 활동', participation:'뉴리프와 함께하기'};
export const covers = {
  field: {title:'굴업도 현장 답사', caption:'인천 옹진군　/　2026.11.08–09', image:'coast', href:'#field'},
  symposium: {title:'출범 기념 심포지엄', caption:'강좌·심포지엄　/　2026.06.21', image:'conference', href:'#symposium'},
  camp: {title:'청소년 자연캠프', caption:'자연 교육　/　경기 안성 오흥리', image:'camp', href:'#camp'},
  seed: {title:'씨앗프로젝트', caption:'청년 활동　/　안성·순천 등', image:'seed', href:'#seed'},
  lens: {title:'네이처 렌즈', caption:'사진으로 시작하는 자연관찰', image:'flower', href:'#lens'}
};
export const images = {coast:'굴업도 해안', beach:'굴업도 모래사장', walk:'굴업도 능선', camp:'오흥리 자연캠프', canopy:'오흥리 숲', seed:'씨앗프로젝트', conference:'심포지엄 강연장', flower:'식물 관찰'};
const originalOrder=['field','journals','activities','participation'];
export const defaultLayout=[
  ...originalOrder.map(id=>({id,visible:true})),
  ...Object.keys(covers).filter(id=>!originalOrder.includes(id)).map(id=>({id,visible:false}))
];

export function validLink(href){
  if(typeof href!=='string'||href.length>1000)return false;
  if(/^#(home|about(?:\/history)?|work|field|camp|seed|symposium|join|member|support|archive|journal|reports|lens)$/.test(href))return true;
  try{
    const u=new URL(href);
    return u.protocol==='https:' && !u.username && !u.password && !u.port &&
      ['newleaf.or.kr','www.newleaf.or.kr','newleaf-homepage-review.pages.dev'].includes(u.hostname);
  }catch{return false}
}

export function validLayout(rows){
  if(!Array.isArray(rows)||rows.length>100||new Set(rows.map(r=>r?.id)).size!==rows.length)return false;
  return rows.every(row=>{
    if(!row||typeof row.id!=='string'||typeof row.visible!=='boolean')return false;
    if(Object.hasOwn(sections,row.id)||Object.hasOwn(covers,row.id))return Object.keys(row).length===2;
    return /^custom-[a-z0-9-]{1,50}$/.test(row.id) && typeof row.title==='string' && row.title.trim().length>0 && row.title.length<=100 &&
      typeof row.caption==='string' && row.caption.length<=150 && Object.hasOwn(images,row.image) && validLink(row.href) &&
      Object.keys(row).every(k=>['id','visible','title','caption','href','image'].includes(k));
  });
}
