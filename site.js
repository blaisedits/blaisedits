const $=id=>document.getElementById(id),hd=$('hd'),up=$('up'),burger=$('burger');
/* header background and scroll-to-top button */
const onScroll=()=>{hd.classList.toggle('on',scrollY>30);up.classList.toggle('show',scrollY>700)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
up.addEventListener('click',()=>scrollTo({top:0}));
/* phone menu */
const menu=o=>{hd.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.addEventListener('click',()=>menu(!hd.classList.contains('open')));
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){menu(false);burger.focus()}});
/* rotating greeting */
const hello=$('hello');
if(hello){
  const s=[...hello.querySelectorAll('span')];let i=0;
  const fit=()=>{hello.style.width=Math.ceil(s[i].getBoundingClientRect().width)+3+'px'};
  (document.fonts?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',fit);
  const next=()=>{
    s.forEach(x=>x.classList.remove('off'));s[i].classList.replace('on','off');i=(i+1)%s.length;s[i].classList.add('on');fit()};
  /* first change comes quickly so visitors see that it rotates, then the normal pace */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(()=>{next();setInterval(next,2600)},700);
}
/* show more / less */
document.querySelectorAll('[data-toggle]').forEach(b=>{const t=$(b.getAttribute('aria-controls')),l=b.querySelector('span'),more=l.textContent;
  b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);l.textContent=o?b.dataset.less:more;
    if(t.classList.contains('more'))t.classList.toggle('show',o);else t.hidden=!o})});
