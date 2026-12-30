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
