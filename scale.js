/* Scale bar in the menu. Each menu link covers one or more parts of the page; its segment fills in cyan
   as you read those parts, so passed parts are full and the current one is partly filled. */
(function(){
  var links=[].slice.call(document.querySelectorAll('.top nav a'));
  if(!links.length)return;
  /* parts each link stands for: Research also covers the research areas, Activities also covers Background */
  var extra={'#research':['areas'],'#activities':['cv']};
  var groups=links.map(function(a){
    var h=a.getAttribute('href'),ids=[h.slice(1)].concat(extra[h]||[]);
    return ids.map(function(id){return document.getElementById(id)}).filter(Boolean)});
  function span(els){
    var top=Infinity,bottom=-Infinity;
    els.forEach(function(e){var r=e.getBoundingClientRect();top=Math.min(top,r.top);bottom=Math.max(bottom,r.bottom)});
    return {top:top,bottom:bottom}}
  function update(){
    var line=innerHeight*0.45,end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
    links.forEach(function(a,i){
      if(!groups[i].length)return;
      var r=span(groups[i]),p=end?1:(line-r.top)/(r.bottom-r.top);
      p=Math.max(0,Math.min(1,p));
      a.style.setProperty('--p',p.toFixed(3));
      a.classList.toggle('done',p>=1);a.classList.toggle('on',p>0&&p<1);
      if(p>0&&p<1)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);update();
})();
