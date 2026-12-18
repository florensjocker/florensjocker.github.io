{
const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce&&"IntersectionObserver" in window){
  const nums=[...document.querySelectorAll("[data-count]")];
  const run=el=>{const end=+el.dataset.count,suf=el.dataset.suffix||"",t0=performance.now(),d=1400;
    const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);el.textContent=Math.round(end*e)+suf;if(k<1)requestAnimationFrame(step)};
    el.textContent="0"+suf;requestAnimationFrame(step)};
  const pending=new Set(nums);
  const checkNums=()=>pending.forEach(n=>{const r=n.getBoundingClientRect();if(r.top<innerHeight*0.85&&r.bottom>0){pending.delete(n);(n.textContent="0"+(n.dataset.suffix||""),setTimeout(()=>run(n),250+(+n.dataset.delay||0)))}});
  addEventListener("scroll",checkNums,{passive:true});addEventListener("resize",checkNums);addEventListener("load",checkNums);setTimeout(checkNums,600);
  const items=[...document.querySelectorAll(".band h2, .case, .plist li, .tl li, .shadow")];
  const revObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");revObs.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  items.forEach((el,i)=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add("rv");el.style.transitionDelay=(el.classList.contains("case")||el.closest(".stat")?(i%3)*90:0)+"ms";revObs.observe(el)});
  const sweep=()=>document.querySelectorAll(".rv:not(.in)").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight){el.classList.add("in");revObs.unobserve(el)}});
  addEventListener("scroll",sweep,{passive:true});addEventListener("hashchange",sweep);
}
}
