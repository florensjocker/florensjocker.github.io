/* Scale bar in the menu. The segments under the menu words form one bar that fills in cyan as you read.
   Teaching and Activities sit side by side on the page, so their two segments act as one longer segment:
   it fills from the left across both words over the shared section and Background. */
(function(){
  var nav=document.querySelector('.top nav');if(!nav)return;
  function link(h){return nav.querySelector('a[href="'+h+'"]')}
  function el(id){return document.getElementById(id)}
  function band(id){var e=el(id);return e?(e.closest('section')||e):null}
  var groups=[
    {links:[link('#publications')],parts:[el('publications')]},
    {links:[link('#research')],parts:[el('research'),el('areas')]},
    {links:[link('#teaching'),link('#activities')],parts:[band('teaching'),el('cv')]},
    {links:[link('#contact')],parts:[el('contact')]}
  ].map(function(g){g.links=g.links.filter(Boolean);g.parts=g.parts.filter(Boolean);return g}).filter(function(g){return g.links.length&&g.parts.length});
  function update(){
    var line=innerHeight*0.45,end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
    groups.forEach(function(g){
      var top=Infinity,bottom=-Infinity;
      g.parts.forEach(function(e){var r=e.getBoundingClientRect();top=Math.min(top,r.top);bottom=Math.max(bottom,r.bottom)});
      var p=end?1:Math.max(0,Math.min(1,(line-top)/(bottom-top)));
      /* spread the fill over the group's links in proportion to their widths */
      var widths=g.links.map(function(a){return a.offsetWidth}),total=widths.reduce(function(s,w){return s+w},0),done=p*total,acc=0;
      g.links.forEach(function(a,i){
        var q=Math.max(0,Math.min(1,(done-acc)/widths[i]));acc+=widths[i];
        a.style.setProperty('--p',q.toFixed(3));
        a.classList.toggle('done',p>=1);a.classList.toggle('on',p>0&&p<1);
        if(p>0&&p<1)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
      });
    });
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);update();
})();
