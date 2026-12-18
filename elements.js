/* Motion for the design-language elements: adds .go to rulers, counting squares, case photos and timelines
   when they scroll into view, and staggers the squares and the timeline dots. The page reads fine without it. */
(function(){
  var root=document.documentElement;root.classList.add('js');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=[].slice.call(document.querySelectorAll('.rule,.hbar,.stat div,.case,.tl'));
  function go(el){el.classList.add('go')}
  if(reduce||!('IntersectionObserver' in window)){els.forEach(go);return}
  document.querySelectorAll('.units').forEach(function(u){
    [].slice.call(u.querySelectorAll('i.f')).forEach(function(q,i){q.style.transitionDelay=(250+i*14)+'ms'})});
  document.querySelectorAll('.tl').forEach(function(t){
    [].slice.call(t.children).forEach(function(li,i){li.style.setProperty('--d',(300+i*220)+'ms')})});
  var st=document.createElement('style');st.textContent='.tl li::before{transition-delay:var(--d,0ms)}';document.head.appendChild(st);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){go(e.target);io.unobserve(e.target)}})},{threshold:.2});
  els.forEach(function(el){io.observe(el)});
  setTimeout(function(){document.querySelectorAll('.hbar').forEach(go)},100);
})();
