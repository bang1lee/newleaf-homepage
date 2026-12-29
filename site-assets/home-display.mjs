import {covers, sections, images, validLayout} from './home-layout.mjs';

export async function mountHomeLayout(wrap, onUpdate){
  const blocks=new Map([...wrap.querySelectorAll('[data-layout]')].map(el=>[el.dataset.layout,el]));
  const template=blocks.get('field');
  function display(rows){
    if(!wrap.isConnected || !validLayout(rows))return;
    const visible=rows.filter(r=>r.visible);
    const active=new Set(visible.map(r=>r.id));
    for(const [id,node] of blocks)if(!active.has(id))node.remove();
    for(const row of visible){
      let node=blocks.get(row.id);
      if(!Object.hasOwn(sections,row.id)){
        const item=covers[row.id]??row;
        if(!node)node=template.cloneNode(true);
        node.dataset.layout=row.id;
        const a=node.querySelector('a');
        a.setAttribute('href',item.href);
        a.removeAttribute('aria-label');
        node.querySelector('h2').textContent=item.title;
        node.querySelector('p').textContent=item.caption;
        const img=node.querySelector('img');
        const src='site-assets/'+item.image+'.webp';
        if(img.getAttribute('src')!==src){img.src=src;img.alt=images[item.image];img.removeAttribute('width');img.removeAttribute('height')}
        img.fetchPriority=row===visible[0]?'high':'auto';
        blocks.set(row.id,node);
      }
      if(node)wrap.append(node);
    }
  }
  try {
    if(new URLSearchParams(location.search).has('layout-preview') && window.parent!==window){
      const listen=event=>{
        if(!wrap.isConnected){window.removeEventListener('message',listen);return}
        if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=='newleaf-layout')return;
        display(event.data.rows);
        onUpdate?.();
      };
      window.addEventListener('message',listen);
      window.parent.postMessage({type:'newleaf-layout-ready'},location.origin);
      return;
    }
    const staticOnly=location.hostname==='github.io'||location.hostname.endsWith('.github.io')||document.querySelector('meta[name="newleaf-static-host"]')?.content==='1';
    if(staticOnly)return;
    const response=await fetch(new URL('api/home-layout',document.baseURI),{cache:'no-store',signal:AbortSignal.timeout(3500)});
    if(!response.ok)throw Error();
    display((await response.json()).rows);
  }catch{
    // A local static copy still opens with the original mockup.
    if(location.hostname.endsWith('.pages.dev') && wrap.isConnected){
      display([]);
      const note=document.createElement('p'),retry=document.createElement('button');
      note.setAttribute('role','status');note.append('홈 편성을 불러오지 못했습니다. ');
      retry.textContent='다시 읽기';retry.onclick=()=>location.reload();
      note.append(retry);wrap.append(note);
    }
  }finally{
    wrap.classList.remove('layout-pending');
    onUpdate?.();
  }
}
