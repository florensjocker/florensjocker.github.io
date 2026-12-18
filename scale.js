/* Corner scale bar in the header: one segment per numbered section, filled up to the section you are reading. */
(function(){
  var segs=[].slice.call(document.querySelectorAll('.sbar i'));
  var heads=[].slice.call(document.querySelectorAll('h2[data-idx]'));
  if(!segs.length||!heads.length)return;
  function update(){
    var line=innerHeight*0.4,n=0;
    heads.forEach(function(h,i){if(h.getBoundingClientRect().top<line)n=i+1});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)n=heads.length;
    segs.forEach(function(s,i){s.classList.toggle('on',i<n)});
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
})();
