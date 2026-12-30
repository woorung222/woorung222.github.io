document.querySelectorAll('[data-slide]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-slide]').forEach(b=>b.setAttribute('aria-pressed', b===btn));
 document.querySelectorAll('.excerpt').forEach(p=>p.hidden=p.id!=='slide'+btn.dataset.slide);
}));
const mapButton=document.querySelector('#map');
if(mapButton)mapButton.addEventListener('click',()=>{
 const done=mapButton.dataset.done!=='1';
 const sample=[[1,'1'],[3,'N/A'],[2,'0']];
 document.querySelector('#out').innerHTML=sample.sort((a,b)=>a[0]-b[0]).map(([n,v])=>'항목 0'+n+'　'+(done?v:'—')).join('<br>');
 mapButton.dataset.done=done?'1':'0';
 mapButton.textContent=done?'다시 보기':'자동 배치 →';
});
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>document.querySelectorAll('video').forEach(w=>{if(w!==v)w.pause()})))
