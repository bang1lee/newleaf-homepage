import {covers,sections,images,validLayout} from '../site-assets/home-layout.mjs';
const byId=id=>document.getElementById(id);
const status=message=>{byId('status').textContent=message};
const staticOnly=location.hostname==='github.io'||location.hostname.endsWith('.github.io')||document.querySelector('meta[name="newleaf-static-host"]')?.content==='1';
if(staticOnly){
  byId('login').querySelector('button').disabled=true;
  byId('key').disabled=true;
  status('GitHub Pages 정적 미리보기에서는 홈 편성을 저장할 수 없습니다. 실시간 편성 관리는 운영 홈페이지 관리자 화면(newleaf-homepage-review.pages.dev/admin/)에서 이용해 주세요.');
}
let rows=[],revision=0,key='',dirty=false,busy=false;
for(const [value,label] of Object.entries(images))byId('add').elements.image.add(new Option(label,value));
function draw(){
  const list=byId('rows');list.replaceChildren();
  rows.forEach((row,index)=>{
    const li=document.createElement('li'),label=document.createElement('label'),check=document.createElement('input');
    const name=covers[row.id]?.title||sections[row.id]||row.title;
    check.type='checkbox';check.checked=row.visible;check.onchange=()=>{row.visible=check.checked;changed()};
    label.append(check,document.createTextNode(name));li.append(label);
    const button=(text,title,disabled,run)=>{
      const el=document.createElement('button');el.textContent=text;el.ariaLabel=name+' '+title;el.disabled=disabled;el.onclick=run;li.append(el);
    };
    for(const [delta,arrow,title] of [[-1,'↑','위로'],[1,'↓','아래로']]){
      const next=index+delta;
      button(arrow,title,next<0||next>=rows.length,()=>{
        [rows[index],rows[next]]=[rows[next],rows[index]];changed();draw();list.children[next].querySelector('input').focus();
      });
    }
    if(row.id.startsWith('custom-'))button('삭제','목록에서 삭제',false,()=>{rows.splice(index,1);changed();draw()});
    list.append(li);
  });
}
function changed(){dirty=true;status('편집 중입니다. ‘홈에 공개’를 눌러 반영하세요.')}
async function api(method,data){
  const response=await fetch(new URL('../api/home-layout?edit',location.href),{method,headers:{Authorization:'Bearer '+key,...(data?{'Content-Type':'application/json'}:{})},body:data&&JSON.stringify(data),cache:'no-store'});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'요청에 실패했습니다.');
  return result;
}
async function load(){
  if(busy)return;
  busy=true;
  try{
    const data=await api('GET');
    rows=data.rows;revision=data.revision;dirty=false;draw();
    byId('editor').hidden=false;byId('login').hidden=true;byId('key').value='';
    status('현재 공개 편성을 읽었습니다.');
  }catch(e){status(e.message)}finally{busy=false}
}
byId('login').onsubmit=e=>{e.preventDefault();key=byId('key').value.trim();load()};
byId('refresh').onclick=()=>{if(!dirty||confirm('편집 중인 내용을 버리고 공개본을 읽을까요?'))load()};
byId('add').onsubmit=e=>{
  e.preventDefault();
  const form=e.target;
  const row={id:'custom-'+crypto.randomUUID(),visible:true,...Object.fromEntries(new FormData(form))};
  row.title=row.title.trim();row.href=row.href.trim();
  if(!validLayout([...rows,row])){status('제목과 뉴리프 공개 주소를 확인해 주세요.');return}
  rows.push(row);form.reset();draw();changed();
};
byId('save').onclick=async()=>{
  if(busy||!dirty)return;
  const editor=byId('editor');busy=true;editor.inert=true;
  try{const result=await api('PUT',{revision,rows});revision=result.revision;dirty=false;status('홈에 공개했습니다. 방문자가 새로 열면 이 순서로 표시됩니다.')}
  catch(e){status(e.message)}finally{busy=false;editor.inert=false}
};
const dialog=byId('previewDialog'),frame=dialog.querySelector('iframe');
byId('preview').onclick=()=>{dialog.showModal();frame.src='../?layout-preview=1#home'};
window.addEventListener('message',e=>{
  if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==='newleaf-layout-ready')frame.contentWindow.postMessage({type:'newleaf-layout',rows},location.origin);
});
byId('closePreview').onclick=()=>dialog.close();
dialog.onclose=()=>frame.removeAttribute('src');
