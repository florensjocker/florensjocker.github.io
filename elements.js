/* Motion for the design-language elements: adds .go to rulers, counting squares, case photos and timelines
   when they scroll into view, and staggers the squares and the timeline dots. The page reads fine without it. */
(function(){
  var root=document.documentElement;root.classList.add('js');/* also set early by js-on.js in the head */
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=[].slice.call(document.querySelectorAll('.rule,.stat,.case,.tl,.lv'));
  function go(el){el.classList.add('go');if(el.classList.contains('stat'))[].slice.call(el.children).forEach(function(c){c.classList.add('go')})}
  /* the figure blocks are clipped while hidden, so their wrapper .stat is watched instead */
  if(reduce||!('IntersectionObserver' in window)){els.forEach(go);return}
  document.querySelectorAll('.units').forEach(function(u,k){
    /* squares appear in a diagonal sweep, then fill in step with the count-up of the figure (site.js, 1.4 s) */
    var base=k*1300+150,filled=u.querySelectorAll('i.f').length||1,step=1350/filled;
    [].slice.call(u.querySelectorAll('i')).forEach(function(q,i){
      var col=i%20,row=Math.floor(i/20),appear=base+(col+row)*10;
      var fill=q.classList.contains('f')?k*1300+350+Math.round(i*step):0;
      q.style.transitionDelay=appear+'ms, '+(fill||appear)+'ms, '+(fill||appear)+'ms'})});
  var sd=document.querySelectorAll('.stat div');if(sd.length>1){sd[0].classList.add('first')}
  document.querySelectorAll('.tl').forEach(function(t){
    [].slice.call(t.children).forEach(function(li,i){li.style.setProperty('--d',(300+i*220)+'ms')})});
  var st=document.createElement('style');st.textContent='.tl li::before{transition-delay:var(--d,0ms)}';document.head.appendChild(st);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){go(e.target);io.unobserve(e.target)}})},{threshold:.2});
  els.forEach(function(el){io.observe(el)});
  /* safety net: anything on screen that the observer missed is shown anyway, so content is never left hidden */
  function sweep(){els.forEach(function(el){if(el.classList.contains('go'))return;var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)go(el)})}
  addEventListener('scroll',sweep,{passive:true});addEventListener('load',sweep);setTimeout(sweep,1500);
  setTimeout(function(){document.querySelectorAll('.hbar').forEach(go)},100);
})();
