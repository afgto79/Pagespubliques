{
const hd=document.getElementById('hd');
if(hd){const on=()=>hd.classList.toggle('on',scrollY>60||hd.hasAttribute('data-solid'));addEventListener('scroll',on,{passive:true});on();}
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.documentElement.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 rv.forEach(el=>io.observe(el));
}
const f=document.getElementById('devis-form');
if(f)f.addEventListener('submit',e=>{
 const ok=document.getElementById('ok');
 if(!f.checkValidity()){e.preventDefault();f.reportValidity();return}
 if(f.getAttribute('action').includes('{{')){e.preventDefault();ok.hidden=false;ok.textContent=f.dataset.mock}
});
}
