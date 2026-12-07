{
const cases=[
  {city:"Rotterdam",name:"Merwe-Vierhavens",txt:"Former fruit port becoming a mixed urban district.",img:"img/merwe-vierhavens.jpg",url:"https://m4hrotterdam.nl/",pos:"50% 60%"},
  {city:"Amsterdam",name:"Marineterrein",txt:"Former naval site with temporary uses and experiments.",img:"img/marineterrein.jpg",url:"https://www.marineterrein.nl/en",pos:"50% 50%"},
  {city:"Tilburg",name:"Ringpark Zuid",txt:"Post-war housing strip with phased demolition.",img:"img/ringpark-zuid.jpg",url:"https://www.tilburg.nl/gemeente/gebiedsontwikkeling/ringpark-zuid/",pos:"50% 40%"}
];
document.getElementById("cgrid").innerHTML=cases.map(c=>`<article class="case"><img src="${c.img}" alt="${c.name}, ${c.city}. Photo by Florens Jocker." loading="lazy" style="object-position:${c.pos}"><span class="city">${c.city}</span><h3><a href="${c.url}">${c.name}</a></h3><p>${c.txt}</p></article>`).join("");

/* Add publications here, newest first. Fields: year, type, authors, title, venue, url (DOI link), all plain text.
   Example: {year:"2027",type:"Journal article",authors:"Jocker, F.",title:"...",venue:"European Planning Studies",url:"https://doi.org/..."} */
const pubs=[
  {year:"2024",type:"Master's thesis",authors:"Jocker, F. M.",title:"Mindful power: Evaluating energy justice in automated decision-making for urban electric vehicle charging infrastructure in the Netherlands",venue:"TU Delft and Wageningen University and Research",url:"https://resolver.tudelft.nl/uuid:5b372f8e-f0b1-49c7-ba24-f3303ac86280"},
  {year:"2023",type:"Studio report",authors:"Ebbers, R., Jocker, F. M., Rautela, P. and Valcarcel, A.",title:"Return of the industries as new green hubs: Introducing circular hydrogen landscapes for energy systems in Northwest Europe",venue:"Research and design studio, MSc Urbanism, TU Delft",url:"https://resolver.tudelft.nl/uuid:f1ec882b-1652-499d-947f-1b1dd8b3560f"},
  {year:"2023",type:"Policy report",authors:"Young Urban Engineers (co-author)",title:"White papers for the Zaanstad Environmental Vision 2040 Ruimte Maken",venue:"Series of six white papers for the Municipality of Zaanstad",url:""},
  {year:"2022",type:"Bachelor's thesis",authors:"Jocker, F. M.",title:"The role of citizen participation in the implementation of a circular economy in Amsterdam, Melbourne and New York City in response to climate change",venue:"University of Groningen",url:"https://frw.studenttheses.ub.rug.nl/3771/"}
];
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pubEl=document.getElementById("pubs");
pubEl.innerHTML=pubs.length?`<ul class="plist">${pubs.map(p=>{const body=`<span class="t">${esc(p.title)}</span><br><span class="m">${esc(p.authors)}${p.venue?`. ${esc(p.venue)}`:""}</span>`;return `<li><span class="y">${esc(p.year)}</span><div>${p.url?`<a href="${esc(p.url)}">${body}</a>`:body}</div><span class="k">${esc(p.type)}</span></li>`}).join("")}</ul>`:`<div class="empty"><p>My first papers are in preparation. They will be listed here with links once they are published.</p></div>`;

const acts=[
  ["2026 onwards","Council member, Dutch Circular Economy PhD-Postdoc Network","https://ce-network.github.io/","Representing TU Delft in the network. Co-organised its symposium Bridging Circular Society Research Silos in Utrecht, November 2026."],
  ["Mar 2027","Workshop, Nationale Conferentie Circulaire Economie","https://www.nederlandcirculairin2050.nl/actueel/ncce","Co-organiser of an afternoon workshop in Rotterdam that builds on the symposium results."],
  ["2026 onwards","ACT! consortium","https://act.sites.uu.nl/","PhD researcher on the built environment case of Accelerating the Circular Transition, a consortium of six universities and over forty partners. Funded by NWO under NWA-ORC 2023, <a href=\"https://doi.org/10.61686/YKEGF27760\">doi.org/10.61686/YKEGF27760</a>."],
  ["2026 onwards","Circular Built Environment Hub, TU Delft","https://www.tudelft.nl/bk/onderzoek/onderzoeksthemas/circular-built-environment","Member of the faculty hub on circularity in the built environment."]
];
const lk=(t,u)=>u?`<a href="${u}">${t}</a>`:t;
document.getElementById("acts").innerHTML=acts.map(a=>`<li><span class="d">${a[0]}</span><div><b>${lk(a[1],a[2])}</b><p>${a[3]}</p></div></li>`).join("");

const work=[
  ["2026 onwards","PhD researcher, TU Delft","https://act.sites.uu.nl/","Circular Area Development in the Department of Management in the Built Environment, within the NWO-funded ACT! consortium."],
  ["2025","Business consultant, ZICHT Consultants","https://www.zichtconsultants.nl/","Energy and infrastructure advice for clients such as ProRail, TenneT and Schiphol."],
  ["2023 to 2024","Research intern, City of Amsterdam","https://www.energielabzuidoost.nl/living-lab-oud/life-arenapoort/","LIFE (Local Inclusive Future Energy) living lab. Stakeholder and project management in a district energy flexibility project at ArenaPoort, Amsterdam Zuidoost, with TU Delft and Liander, including workshops with residents and entrepreneurs."],
  ["2023 to 2024","Executive director, Young Urban Engineers","https://www.youngurbanengineers.com/","Led the start-up consultancy: recruitment and supervision of team members, client acquisition and project management."],
  ["2023","Research intern, MIT Senseable City Lab","https://madelivinglab.wixsite.com/quay-of-the-future","Quay of the Future living lab in Amsterdam. Aquathermal energy in the city's quay walls, with co-creation sessions and stakeholder interviews on implementation barriers."]
];
const edu=[
  ["2022 to 2024","MSc Metropolitan Analysis, Design and Engineering","","Joint degree of TU Delft and Wageningen University and Research, at AMS Institute, Amsterdam."],
  ["2022","Minor Social Geography and Geoinformatics, Charles University","","Prague, Czech Republic."],
  ["2018 to 2022","BSc Spatial Planning and Design, University of Groningen","",""]
];
const row=a=>`<li><span class="d">${a[0]}</span><div><b>${lk(a[1],a[2])}</b>${a[3]?`<p>${a[3]}</p>`:""}</div></li>`;
document.getElementById("work").innerHTML=work.map(row).join("");
document.getElementById("edu").innerHTML=edu.map(row).join("");


const cb=document.getElementById("copybio");
cb.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("biotext").textContent);cb.textContent="Copied"}catch(e){cb.textContent="Select the text to copy"}setTimeout(()=>cb.textContent="Copy bio",2500)});
const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce&&"IntersectionObserver" in window){
  const nums=[...document.querySelectorAll("[data-count]")];
  const run=el=>{const end=+el.dataset.count,suf=el.dataset.suffix||"",t0=performance.now(),d=1400;
    const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);el.textContent=Math.round(end*e)+suf;if(k<1)requestAnimationFrame(step)};
    el.textContent="0"+suf;requestAnimationFrame(step)};
  const pending=new Set(nums);
  const checkNums=()=>pending.forEach(n=>{const r=n.getBoundingClientRect();if(r.top<innerHeight*0.85&&r.bottom>0){pending.delete(n);setTimeout(()=>run(n),250)}});
  addEventListener("scroll",checkNums,{passive:true});addEventListener("resize",checkNums);addEventListener("load",checkNums);setTimeout(checkNums,600);
  const items=[...document.querySelectorAll(".band h2, .stat div, .case, .plist li, .tl li, .shadow")];
  const revObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");revObs.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  items.forEach((el,i)=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add("rv");el.style.transitionDelay=(el.classList.contains("case")||el.closest(".stat")?(i%3)*90:0)+"ms";revObs.observe(el)});
  const sweep=()=>document.querySelectorAll(".rv:not(.in)").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight){el.classList.add("in");revObs.unobserve(el)}});
  addEventListener("scroll",sweep,{passive:true});addEventListener("hashchange",sweep);
}
}
