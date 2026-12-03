(function(){
const $=(s,r=document)=>r.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]));
const chips=ps=>'<div class="prices">'+ps.map(p=>`<span class="chip${p.v==null?" na":""}">${p.l?`<small>${esc(p.l)}</small>`:""}<b>${p.v==null?"—":p.v}</b></span>`).join("")+'</div>';
const rev=i=>i.review?'<em class="rv"></em>':"";
function card(i){
 const c=el("article","card");
 if(i.sub){c.innerHTML=`<h3>${esc(i.n)}</h3>`+i.sub.map(s=>`<div class="sub">${s.d?`<p>${esc(s.d)}</p>`:""}${chips(s.p)}</div>`).join("")+rev(i)}
 else c.innerHTML=`<h3>${esc(i.n)}</h3>${i.d?`<p>${esc(i.d)}</p>`:""}${chips(i.p)}${rev(i)}`;
 return c}
function build(){
 const nav=$("#tabs"),box=$("#menu");
 if(typeof MENU==="undefined"||!MENU.length){box.innerHTML='<p class="empty">تعذر تحميل المنيو. حدّث الصفحة أو اتصل بنا على 01011404595.</p>';return}
 MENU.forEach(m=>{
  const a=el("a",null,esc(m.t));a.href="#"+m.id;nav.appendChild(a);
  const s=el("section","cat");s.id=m.id;
  s.innerHTML=`<h2>${esc(m.t)}</h2>${m.note?`<p class="note">${esc(m.note)}</p>`:""}`;
  const g=el("div","grid");m.items.forEach(i=>g.appendChild(card(i)));s.appendChild(g);box.appendChild(s)});
 const links=[...nav.children],secs=[...document.querySelectorAll(".cat")];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle("on",l.hash==="#"+e.target.id));
  const on=nav.querySelector(".on");if(on)nav.scrollTo({left:on.offsetLeft-nav.clientWidth/2+on.clientWidth/2,behavior:"smooth"})}}),{rootMargin:"-30% 0px -65% 0px"});
 secs.forEach(s=>io.observe(s))}
build();
const top=$("#top");addEventListener("scroll",()=>top.classList.toggle("show",scrollY>600),{passive:true});
top.onclick=()=>scrollTo({top:0,behavior:"smooth"});
addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("done"),600));
setTimeout(()=>$("#loader").classList.add("done"),3000);
})();
