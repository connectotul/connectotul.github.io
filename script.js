
document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('ouvert'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.filtres button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.filtres button').forEach(x=>x.classList.remove('actif'));b.classList.add('actif');
 const f=b.dataset.filtre;document.querySelectorAll('[data-cat]').forEach(c=>{c.style.display=(f==='tout'||c.dataset.cat===f)?'':'none'});}));
document.querySelectorAll('.video .mini a').forEach(a=>a.addEventListener('click',e=>{
 const id=a.dataset.yt;if(!id)return;e.preventDefault();
 a.parentElement.innerHTML='<iframe width="100%" height="100%" style="position:absolute;inset:0;border:0" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1" title="YouTube" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>';}));
const form=document.getElementById('form-contact');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
 const txt=form.dataset.intro+'\n'+form.dataset.nom+': '+d.get('nom')+'\n'+form.dataset.sujet+': '+d.get('sujet')+'\n'+d.get('message');
 window.open('https://wa.me/261324264379?text='+encodeURIComponent(txt),'_blank');});
document.querySelectorAll('[data-promo-fin]').forEach(el=>{
 const p=el.dataset.promoFin.split('-').map(Number);
 const fin=new Date(p[0],p[1]-1,p[2],23,59,59,999);
 if(new Date()<=fin)el.hidden=false;else el.remove();});
const haut=document.querySelector('.haut-flottant');
if(haut){const maj=()=>haut.classList.toggle('visible',window.scrollY>400);
 addEventListener('scroll',maj,{passive:true});maj();
 haut.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
