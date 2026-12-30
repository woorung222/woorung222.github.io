const viewer=document.querySelector("dialog");
if(viewer){
 const img=viewer.querySelector('img');
 document.querySelectorAll('.zoom').forEach(a=>a.addEventListener('click',e=>{
   if(!viewer.showModal || e.metaKey || e.ctrlKey || e.shiftKey)return;
   e.preventDefault();
   img.alt=a.dataset.caption;
   img.src=a.href;
   viewer.querySelector('a').href=a.href;
   viewer.querySelector('strong').textContent=img.alt;
   viewer.showModal();
 }));
 viewer.querySelector('button').onclick=()=>viewer.close();
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
}
const map=document.querySelector('#map');
if(map){
 const inputs=[['A','02','0'],['A','01','1'],['A','04','1'],['B','03','N/A'],['B','04','0'],['B','05','']];
 const ids=['01','02','03','04','05'];
 const row=items=>'<tr>'+items.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
 document.querySelector('#inputRows').innerHTML=inputs.map(a=>row(a.map(v=>v||'—'))).join('');
 const fill=run=>{
   let ok=0;
   document.querySelector('#mapped').innerHTML=ids.map(id=>{
     const results=inputs.filter(a=>a[1]===id).map(a=>a[2]);
     const issue=results.length>1?'중복':!results[0]?'미입력':'';
     if(!issue)ok++;
     return row([id,run&&!issue?results[0]:'—',!run?'—':issue?'<b>'+issue+'</b>':'배치']);
   }).join('');
   map.dataset.run=String(run);
   map.textContent=run?'초기화':'자동 배치 실행';
   document.querySelector('#out').textContent=run?'자동 배치 '+ok+'건 · 확인 필요 '+(ids.length-ok)+'건':'실제 시험자료와 평가 산식은 비공개';
 };
 fill(false);
 map.onclick=()=>fill(map.dataset.run!=='true');
}
document.querySelectorAll('video').forEach(v=>{
 const controls=[...v.closest('article').querySelectorAll('[data-time]')];
 v.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(v!==other)other.pause()}));
 const tip=v.closest('figure').querySelector('.trouble');
 let request=0;
 const fallback=link=>{
   tip.querySelector('a').href=link;
   tip.hidden=false;
 };
 v.addEventListener('error',()=>fallback(v.src));
 v.addEventListener('playing',()=>{tip.hidden=true});
 controls.forEach(btn=>btn.addEventListener('click',async e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   const current=++request;
   v.scrollIntoView({block:'center'});
   try{
     v.currentTime=Number(btn.dataset.time);
     await v.play();
   }catch{
     if(current===request)fallback(btn.href);
   }
 }));
 v.addEventListener('timeupdate',()=>{
  const current=controls.filter(b=>v.currentTime>=Number(b.dataset.time) && v.currentTime<Number(b.dataset.time)+8).at(-1);
  controls.forEach(b=>b.classList.toggle('playing',b===current&&!v.paused));
 });
 v.addEventListener('pause',()=>controls.forEach(b=>b.classList.remove('playing')));
});
