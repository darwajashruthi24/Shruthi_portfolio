/* Shruthi Darwaja — cinematic portfolio (DevSpace UI spec, her details) */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* ---------- data ---------- */
var IMGS={
 ppe:"https://a0.pickpik.com/images/213/973/construction-worker-in-safety-vest-and-helmet-at-sunset.jpg",
 cti:"https://images.stockcake.com/public/4/8/5/48525666-bbf2-48d7-bf8d-6ebcc7fec4dd_large/cybersecurity-command-center-stockcake.jpg",
 rag:"https://www.acsom.edu.dm/wp-content/uploads/blog-exloring-career-opportunities-microscope.jpg",
 real:"https://cdn.mos.cms.futurecdn.net/Y6Yt5J9qUer5w34MkiKDMg-1540-80.jpg.webp",
 adm:"https://experteducation.com/_next/image/?url=%2Fapi%2Fmedia%2Ffile%2F1784196583095-116621-students-going-to-classes-and-chatting-back-view-NYFEDUA.jpg%3Fprefix%3Dmedia&w=828&q=75"
};
var FILMS=[
 {kind:"Computer Vision · Python",title:"SH17-Guard",line:"Message-passing PPE compliance detection for safer worksites.",img:IMGS.ppe},
 {kind:"RAG System · Streamlit",title:"Multimodal CTI-RAG",line:"Hybrid retrieval over 2,710 threat-intel PDFs — text, tables and images.",img:IMGS.cti},
 {kind:"ML Evaluation · FAISS",title:"RAG Hallucination Detection",line:"Catching unsupported answers before they reach the user.",img:IMGS.rag},
 {kind:"Full-Stack · Spring Boot",title:"Real Estate Management System",line:"Property workflows on React, Spring Boot and MySQL, deployed on AWS.",img:IMGS.real},
 {kind:"Full-Stack · MySQL",title:"Admission System",line:"Secure admissions workflows with automated data handling.",img:IMGS.adm}
];
function mockCards(rows){return '<div class="mock-row">'+rows.map(function(r){return '<div class="mock-card"><div class="mv">'+r[0]+'</div><div class="mk">'+r[1]+'</div></div>'}).join("")+'</div>'}
function mockLines(w){return w.map(function(x){return '<div class="mock-line'+(x[1]?' b':'')+'" style="width:'+x[0]+'%"></div>'}).join("")}
var CORE=[
 {kind:"Computer Vision · Distributed Systems",name:"SH17-Guard",hook:"A second pair of eyes on every camera feed.",
  beats:[["The problem","PPE violations on worksites are caught by manual walk-throughs — slow, inconsistent, and easy to miss."],
         ["What I built","A distributed message-passing pipeline: object detection spots helmets and vests, tracking follows each worker across frames, and an evaluation pipeline scores every pass."],
         ["The result","An end-to-end prototype that flags non-compliance automatically — documented openly on GitHub."]],
  stack:"Python · Message Passing · Object Detection · Tracking · Evaluation Pipelines",
  repo:"https://github.com/darwajashruthi24/Message-Passing-PPE-Compliance",
  mock:['<h4>Live feed — scanning</h4>'+mockCards([["98%","Helmet · W-114"],["96%","Vest · W-114"],["Live","Camera 07"]])+'<div class="mock-line b" style="width:82%"></div><div class="mock-line" style="width:64%"></div><div class="mock-line" style="width:71%"></div>',
        '<h4>Zone heatmap</h4>'+mockLines([[92,1],[76,0],[88,1],[58,0],[95,1],[67,0]])+'<div class="mock-card" style="margin-top:14px"><div class="mv" style="color:#b3402e">High-risk zone</div><div class="mk">Bay 3 · 4 flags in the last hour</div></div>',
        '<h4>Compliance report</h4>'+mockCards([["1,240","Frames evaluated"],["37","Flags raised"],["Auto","Report filed"]])+'<div class="mock-line" style="width:78%"></div><div class="mock-line b" style="width:55%"></div>']},
 {kind:"RAG System · Threat Intelligence",name:"Multimodal CTI-RAG",hook:"Threat intel that answers back — with receipts.",
  beats:[["The problem","Analysts lose hours searching 2,710 APT threat-intelligence PDFs by hand."],
         ["What I built","Hybrid retrieval — BM25, BGE embeddings and CLIP over document images — with Corrective RAG that re-checks its own evidence before answering."],
         ["The result","Grounded, cited answers across the whole corpus, in one Streamlit app."]],
  stack:"Streamlit · CLIP · BM25 · BGE Embeddings · Corrective RAG · OCR",
  repo:"https://github.com/darwajashruthi24/multimodal-cti-rag",
  mock:['<h4>Question</h4><div class="mock-card"><div class="mk" style="margin-bottom:6px">Analyst asks</div><div style="font-family:var(--serif);font-size:18px">“Which groups use this loader, and how does it persist?”</div></div>'+mockLines([[88,0],[70,0]]),
        '<h4>Retrieving evidence</h4>'+mockLines([[95,1],[84,1],[77,0],[90,1],[62,0]])+'<div class="mock-card" style="margin-top:12px"><div class="mv">2,710</div><div class="mk">PDFs indexed · text + images + OCR</div></div>',
        '<h4>Answer — with sources</h4>'+mockCards([["APT-29","Group match"],["T1071","Technique"],["p.14","Citation"]])+'<div class="mock-line b" style="width:80%"></div><div class="mock-line" style="width:66%"></div>']},
 {kind:"ML Evaluation · LLM Safety",name:"RAG Hallucination Detection",hook:"Trust, but verify — automatically.",
  beats:[["The problem","RAG chatbots answer confidently even when the retrieved evidence is weak or missing."],
         ["What I built","A detection pipeline using FAISS retrieval, sentence-transformer similarity and RAGAS metrics — benchmarking Llama-3, Mistral and Phi-3."],
         ["The result","Unsupported answers get flagged before they reach the user."]],
  stack:"Python · FAISS · RAGAS · Sentence Transformers · Llama-3 · Mistral · Phi-3",
  repo:"https://github.com/darwajashruthi24/rag-hallucination-detection",
  mock:['<h4>Answer under review</h4><div class="mock-card"><div class="mk" style="margin-bottom:6px">Claim</div><div style="font-family:var(--serif);font-size:18px">“The policy renews automatically after 12 months.”</div></div>'+mockLines([[72,0],[58,0]]),
        '<h4>Checking the evidence</h4>'+mockLines([[90,1],[64,0],[81,1],[47,0]])+'<div class="mock-card" style="margin-top:12px"><div class="mv">0.41</div><div class="mk">Context similarity · below threshold</div></div>',
        '<h4>Verdict</h4><div class="mock-ring"><span>Flag</span></div><div class="mk" style="text-align:center">Unsupported claim · held for review</div>']}
];
var MILES=[
 {y:"2018",yd:"2018",p:"Aug 2018 – May 2022",t:"B.Tech, Computer Science",pl:"Vidya Jyothi Institute of Technology",d:"Where the data story starts: algorithms, databases, and a GPA of 8.11 / 10."},
 {y:"2022",yd:"2022",p:"Feb 2022 – Jan 2023",t:"Trainee Intern",pl:"Cognizant",d:"First production code: Spring Boot REST APIs, and MySQL tuned 25% faster."},
 {y:"2023",yd:"2023",p:"Jan 2023 – Jun 2024",t:"Programmer Analyst Trainee",pl:"Cognizant",d:"Data validation and UAT on Walmart's TRIRIGA facilities platform — the Mexico FM project."},
 {y:"2024",yd:"2024",p:"Jun 2024 – Jan 2025",t:"Programming Analyst",pl:"Cognizant",d:"Advanced SQL and dashboards at enterprise scale: 50+ data quality issues resolved, resolution time down 30%."},
 {y:"2025",yd:"2025",p:"Jan 2025 – Dec 2026",t:"M.S. Data Science",pl:"University of New Haven",d:"Graduate study in machine learning and analytics, GPA 3.76 — alongside student work at Sodexo."},
 {y:"2026",yd:"2026",p:"Jan – Apr 2026",t:"Healthcare Data Analytics Extern",pl:"TruBridge",d:"Power BI dashboards, KPI benchmarking and reporting automation for operations stakeholders."},
 {y:"Next",yd:"Next",p:"What's next",t:"Data Analyst / Data Scientist",pl:"Open to work — US-wide",d:"On-site, hybrid or remote. Maybe this is where your team comes in."}
];
var ACHS=[
 {n:87,suf:"%+",cap:"ML model accuracy",sub:"Predictive modelling · project work"},
 {n:50,suf:"+",cap:"Data quality issues resolved",sub:"Cognizant · Walmart TRIRIGA platform"},
 {n:30,suf:"%",cap:"Faster issue resolution",sub:"Validation & root-cause workflow"},
 {n:25,suf:"%",cap:"MySQL performance improvement",sub:"Query optimisation · Cognizant"},
 {n:3.76,suf:"",dec:2,cap:"M.S. GPA",sub:"Data Science · University of New Haven"},
 {n:3,suf:"+",cap:"Years of professional experience",sub:"Healthcare & enterprise analytics"}
];
var CERTS=[
 ["01","Python for Data Science & ML","Coursera"],
 ["02","Qlik Data Analysis","Qlik"],
 ["03","Cisco Networking","Cisco"],
 ["04","Google Data Analyst Certificate","Google"]
];
var SKILLS=[
 ["Advanced SQL","t-black",104],["Power BI","t-black",92],["Tableau","t-black",84],["MySQL","t-black",76],
 ["PostgreSQL","t-black",96],["DB2","t-black",62],["SQL Server","t-black",94],["ETL Pipelines","t-black",104],
 ["Python","t-blue",80],["Pandas","t-blue",76],["NumPy","t-blue",72],["FastAPI","t-blue",80],
 ["AWS","t-blue",64],["Docker","t-blue",74],["GitHub Actions","t-blue",106],["Streamlit","t-blue",88],
 ["Scikit-learn","t-white",98],["XGBoost","t-white",84],["Random Forest","t-white",108],["LSTM","t-white",62],
 ["NLP","t-white",60],["Feature Eng.","t-white",102],["Time-Series","t-white",94],["Predictive Modelling","t-white",122]
];

/* ---------- build: portraits ---------- */
if(window.PORTRAIT){$("#heroPortrait").src=window.PORTRAIT;$("#aboutPortrait").src=window.PORTRAIT;}

/* ---------- build: hero ring ---------- */
(function(){
 var cyl=$("#cyl"),order=[0,1,2,3,4,1,3,0];
 order.forEach(function(fi,i){
   var s=document.createElement("div");s.className="screen";
   s.innerHTML='<img src="'+FILMS[fi].img+'" alt="">';
   cyl.appendChild(s);
 });
 function place(){
   var tz=Math.round(Math.min(innerWidth*0.42,560));
   $$(".screen",cyl).forEach(function(s,i){s.style.transform="rotateY("+(i*45)+"deg) translateZ("+tz+"px)"});
 }
 place();addEventListener("resize",place);
})();

/* ---------- build: work reel ---------- */
var curFilm=0;
(function(){
 var track=$("#reelTrack");
 FILMS.forEach(function(f){
   var d=document.createElement("div");d.className="film";
   d.innerHTML='<div class="frame"><img src="'+f.img+'" alt="'+f.title+'"></div><div class="reflect"><img src="'+f.img+'" alt=""></div>';
   track.appendChild(d);
 });
 setFilm(0);
})();
function setFilm(i){
 curFilm=i;var f=FILMS[i];
 $("#workIdx").textContent=("0"+(i+1)).slice(-2);
 $("#workKind").textContent=f.kind;$("#workTitle").textContent=f.title;$("#workLine").textContent=f.line;
}

/* ---------- build: core projects ---------- */
(function(){
 var box=$("#stages"),tabs=$("#projTabs");
 CORE.forEach(function(p,pi){
   var st=document.createElement("div");st.className="stage"+(pi===0?" on":"");
   st.innerHTML='<div class="proj-txt"><div class="proj-kind">'+p.kind+'</div><h3 class="proj-name">'+p.name+'</h3>'+
     '<div class="proj-hook">'+p.hook+'</div><div class="beats">'+
     p.beats.map(function(b,bi){return '<div class="beat'+(bi===0?" on":"")+'"><div class="bk">'+b[0]+'</div><p>'+b[1]+'</p></div>'}).join("")+
     '</div><div class="dots">'+p.beats.map(function(_,bi){return '<i class="'+(bi===0?"on":"")+'"></i>'}).join("")+'</div>'+
     '<div class="proj-stack">'+p.stack+'</div>'+
     '<a class="pill blue" href="'+p.repo+'" target="_blank" rel="noopener" style="margin-top:0">View on GitHub <span class="arr">&#8599;</span></a></div>'+
     '<div class="proj-visual"><div class="browser"><div class="browser-bar"><i style="background:#e0655a"></i><i style="background:#e5b95c"></i><i style="background:#7fb069"></i><span class="url">github.com/darwajashruthi24</span></div>'+
     '<div class="browser-body">'+p.mock.map(function(m,mi){return '<div class="mock-pane'+(mi===0?" on":"")+'">'+m+'</div>'}).join("")+'</div></div><div class="proj-glow"></div></div>';
   box.appendChild(st);
   var tb=document.createElement("button");tb.innerHTML="<b>0"+(pi+1)+"</b> "+p.name;if(pi===0)tb.className="on";
   tb.addEventListener("click",function(){jumpToProject(pi)});tabs.appendChild(tb);
 });
})();
function showProject(pi,beat){
 $$("#stages .stage").forEach(function(s,i){
   s.classList.toggle("on",i===pi);
   if(i===pi){$$(".beat",s).forEach(function(b,bi){b.classList.toggle("on",bi===beat)});
     $$(".dots i",s).forEach(function(d,di){d.classList.toggle("on",di<=beat)});
     $$(".mock-pane",s).forEach(function(m,mi){m.classList.toggle("on",mi===beat)});}
 });
 $$("#projTabs button").forEach(function(t,i){t.classList.toggle("on",i===pi)});
 $("#projCount").textContent="0"+(pi+1)+" / 03";
}

/* ---------- build: journey ---------- */
(function(){
 var g=$("#dialTicks"),ns="http://www.w3.org/2000/svg";
 for(var y=2018;y<=2026;y++){
   var a=(y-2018)/8*Math.PI*2,t=document.createElementNS(ns,"text");
   var x=100+Math.sin(a)*80,z=100-Math.cos(a)*80;
   t.setAttribute("x",x);t.setAttribute("y",z+3);t.setAttribute("text-anchor","middle");
   t.setAttribute("style","font-family:Space Mono;font-size:8.5px;fill:rgba(10,11,15,.65)");
   t.textContent=y;g.appendChild(t);
   for(var q=0;q<4;q++){var a2=a+q/4*(Math.PI*2/8),l=document.createElementNS(ns,"line");
     l.setAttribute("x1",100+Math.sin(a2)*92);l.setAttribute("y1",100-Math.cos(a2)*92);
     l.setAttribute("x2",100+Math.sin(a2)*96);l.setAttribute("y2",100-Math.cos(a2)*96);
     l.setAttribute("stroke","rgba(10,11,15,.4)");g.appendChild(l);}
 }
 var box=$("#mileBox");
 MILES.forEach(function(m,i){
   var d=document.createElement("div");d.className="mile-item"+(i===0?" on":"");
   d.innerHTML='<div class="mp">'+m.p+'</div><h3>'+m.t+'</h3><div class="mpl">'+m.pl+'</div><p>'+m.d+'</p>';
   box.appendChild(d);
 });
})();
function showMile(i){
 $$("#mileBox .mile-item").forEach(function(m,mi){m.classList.toggle("on",mi===i)});
 $("#dialYear").textContent=MILES[i].yd;
 var ang=i/(MILES.length-1)*360;
 $("#dialHand").setAttribute("transform","rotate("+ang+" 100 100)");
 $("#dialArc").style.strokeDashoffset=(603*(1-i/(MILES.length-1))).toFixed(0);
}

/* ---------- build: recognition ---------- */
(function(){
 var box=$("#achBox");
 ACHS.forEach(function(a,i){
   var d=document.createElement("div");d.className="ach"+(i===0?" on":"");
   d.innerHTML='<div class="num" data-n="'+a.n+'" data-suf="'+a.suf+'" data-dec="'+(a.dec||0)+'">0'+a.suf+'</div><div class="cap">'+a.cap+'</div><div class="sub">'+a.sub+'</div><div class="bar"><i></i></div>';
   box.appendChild(d);
 });
 var cl=$("#certList");
 CERTS.forEach(function(c,i){
   var r=document.createElement("div");r.className="cert-row"+(i===CERTS.length-1?" newest":"");
   r.innerHTML='<span class="cn">'+c[0]+'</span><span class="ct">'+c[1]+'</span><span class="ci">'+c[2]+'</span>';
   cl.appendChild(r);
 });
})();
function showAch(i){
 $$("#achBox .ach").forEach(function(a,ai){
   a.classList.toggle("on",ai===i);
   if(ai===i){var num=$(".num",a),target=parseFloat(num.dataset.n),dec=parseInt(num.dataset.dec),suf=num.dataset.suf;
     if(window.gsap){var o={v:0};gsap.to(o,{v:target,duration:.7,ease:"power2.out",onUpdate:function(){num.textContent=o.v.toFixed(dec)+suf}})}
     else num.textContent=target.toFixed(dec)+suf;
     $(".bar i",a).style.width=((ai+1)/ACHS.length*100)+"%";}
 });
}

/* ---------- lightbox, toast, clock, email ---------- */
var lb=$("#lightbox");
$("#watchBtn").addEventListener("click",function(){
 $("#lbImg").src=FILMS[curFilm].img;$("#lbCap").textContent=FILMS[curFilm].title+" — "+FILMS[curFilm].line;lb.classList.add("open");
});
$("#lbClose").addEventListener("click",function(){lb.classList.remove("open")});
lb.addEventListener("click",function(e){if(e.target===lb)lb.classList.remove("open")});
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2200)}
$("#emailPill").addEventListener("click",function(){
 var em="shruthidarwaja@gmail.com";
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(em).then(function(){toast("Email copied — "+em)},function(){toast(em)})}
 else toast(em);
});
function tick(){try{$("#clock").textContent=new Date().toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit"})}catch(e){$("#clock").textContent=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})}}
tick();setInterval(tick,15000);

/* ---------- skills physics ---------- */
var skillsActive=false,balls=[],ballZone=$("#ballZone"),pointer={x:-999,y:-999,down:false},dragBall=null;
function initBalls(){
 if(balls.length)return;
 var W=ballZone.clientWidth;
 SKILLS.forEach(function(s,i){
   var el=document.createElement("div");el.className="ball "+s[1];el.textContent=s[0];
   var r=s[2]/2;el.style.width=el.style.height=s[2]+"px";el.style.fontSize=Math.max(11,Math.min(15,s[2]/6.4))+"px";
   ballZone.appendChild(el);
   balls.push({el:el,x:60+Math.random()*Math.max(60,W-140),y:-80-i*46,vx:(Math.random()-.5)*40,vy:0,r:r,held:false});
   el.addEventListener("pointerdown",function(e){dragBall=balls[i];dragBall.held=true;dragBall.vx=dragBall.vy=0;el.setPointerCapture(e.pointerId);movePointer(e)});
 });
 ballZone.addEventListener("pointermove",movePointer);
 addEventListener("pointerup",function(){if(dragBall){dragBall.held=false;dragBall=null}});
 function movePointer(e){var rc=ballZone.getBoundingClientRect();pointer.x=e.clientX-rc.left;pointer.y=e.clientY-rc.top;
   if(dragBall){dragBall.x=pointer.x;dragBall.y=pointer.y;dragBall.px=pointer.x;dragBall.py=pointer.y}}
 var last=performance.now(),acc=0;
 (function loop(now){
   requestAnimationFrame(loop);
   var dt=Math.min(50,now-last);last=now;
   if(!skillsActive)return;
   acc+=dt;var step=1000/60;
   while(acc>step){acc-=step;physics(step/1000)}
   balls.forEach(function(b){b.el.style.transform="translate("+(b.x-b.r)+"px,"+(b.y-b.r)+"px)"});
 })(performance.now());
}
function physics(dt){
 var W=ballZone.clientWidth,H=ballZone.clientHeight,G=1500;
 balls.forEach(function(b){
   if(b.held){if(b.px!==undefined){b.vx=(b.px-(b.lx||b.px))*22;b.vy=(b.py-(b.ly||b.py))*22;b.lx=b.px;b.ly=b.py}return}
   b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
   var dx=b.x-pointer.x,dy=b.y-pointer.y,d2=dx*dx+dy*dy;
   if(d2<110*110&&d2>1){var d=Math.sqrt(d2),f=(110-d)*9;b.vx+=dx/d*f;b.vy+=dy/d*f}
   if(b.y+b.r>H){b.y=H-b.r;b.vy*=-.78;b.vx*=.94}
   if(b.y-b.r<0){b.y=b.r;b.vy*=-.78}
   if(b.x-b.r<0){b.x=b.r;b.vx*=-.82}
   if(b.x+b.r>W){b.x=W-b.r;b.vx*=-.82}
 });
 for(var it=0;it<6;it++)for(var i=0;i<balls.length;i++)for(var j=i+1;j<balls.length;j++){
   var a=balls[i],b=balls[j],dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r,d2=dx*dx+dy*dy;
   if(d2>0&&d2<rr*rr){var d=Math.sqrt(d2),ov=(rr-d)/2,nx=dx/d,ny=dy/d;
     if(!a.held){a.x-=nx*ov;a.y-=ny*ov} if(!b.held){b.x+=nx*ov;b.y+=ny*ov}
     var rvx=b.vx-a.vx,rvy=b.vy-a.vy,vn=rvx*nx+rvy*ny;
     if(vn<0){var imp=-vn*.86;if(!a.held){a.vx-=nx*imp;a.vy-=ny*imp} if(!b.held){b.vx+=nx*imp;b.vy+=ny*imp}}}
 }
}

/* ---------- animation ---------- */
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var stMap={},projST=null;
function jumpToProject(pi){
 if(projST){var y=projST.start+(projST.end-projST.start)*(pi/CORE.length)+10;if(window.__lenis)window.__lenis.scrollTo(y);else scrollTo(0,y)}
}
if(reduced||!window.gsap||!window.ScrollTrigger){
 document.body.classList.add("static");
 $$(".counter .num").forEach(function(n){n.textContent=n.dataset.count+(n.dataset.suffix||"")});
 $$(".cert-row").forEach(function(r){r.style.opacity=1});
 $("#certCount").textContent="Certifications — 4 / 4";
 var al=$("#aboutLayer");al.style.position="relative";al.style.opacity=1;al.style.visibility="visible";
 initBalls();skillsActive=true;
}else{
 gsap.registerPlugin(ScrollTrigger);
 var lenis=null;
 if(window.Lenis){lenis=new Lenis({duration:1.15,smoothWheel:true});window.__lenis=lenis;
   lenis.on("scroll",ScrollTrigger.update);
   gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);}
 function reg(id,st){stMap[id]=st}
 /* hero intro */
 gsap.timeline({defaults:{ease:"power3.out"}})
   .from(".hero-title .line span",{yPercent:110,duration:1.1,stagger:.12,delay:.15})
   .from(".hero-kicker",{y:16,autoAlpha:0,duration:.7},"-=.7")
   .from("#seeWork",{y:22,autoAlpha:0,duration:.7},"-=.5")
   .from(".hero-quote,.scroll-hint",{y:18,autoAlpha:0,duration:.7,stagger:.1},"-=.5")
   .from(".hero-portrait",{y:60,autoAlpha:0,duration:1.1},"-=1");
 ScrollTrigger.create({trigger:"#hero",start:"top top",end:"bottom top",
   onLeave:function(){$("#ringWrap").classList.add("paused")},onEnterBack:function(){$("#ringWrap").classList.remove("paused")}});
 /* why / door / about */
 var whyTl=gsap.timeline({scrollTrigger:{trigger:"#why",start:"top top",end:"+=450%",pin:true,scrub:.6}});
 $$(".counter").forEach(function(c,i){
   var num=$(".num",c),target=parseFloat(num.dataset.count),dec=parseInt(num.dataset.dec||0),suf=num.dataset.suffix||"",o={v:0};
   whyTl.from(c,{y:36,autoAlpha:0,duration:.5},i*.18)
        .to(o,{v:target,duration:.8,ease:"power1.out",onUpdate:function(){num.textContent=o.v.toFixed(dec)+suf}},i*.18);
 });
 whyTl.from("#door",{scale:.72,autoAlpha:0,duration:1,ease:"power2.out"},.4)
      .to(".why-big",{autoAlpha:0,duration:.6},"-=0.4")
      .to(".counter",{autoAlpha:0,y:-24,duration:.5,stagger:.05},"<")
      .to(".door-hint",{autoAlpha:0,duration:.3},"<")
      .to(".leaf.l",{rotationY:-104,duration:1.1,ease:"power2.inOut"},"+=0.25")
      .to(".leaf.r",{rotationY:104,duration:1.1,ease:"power2.inOut"},"<")
      .to(".door-inner",{autoAlpha:0,duration:.5},"<")
      .to("#door",{scale:1.5,duration:1,ease:"power2.in"},"-=0.35")
      .to("#whyPanel",{autoAlpha:0,duration:.7},"-=0.45")
      .to("#aboutLayer",{autoAlpha:1,duration:.8},"-=0.3")
      .to({},{duration:1.1})
      .to("#aboutLayer",{autoAlpha:0,duration:.7})
      .to("#whyStage",{autoAlpha:0,duration:.6},"-=0.2");
 reg("why",whyTl.scrollTrigger);
 /* section sink effect */
 [["#work",".why-stage"],["#projects",".work-stage"],["#skills",".proj-stage"],["#journey",".skills-stage"],["#recognition",".journey-stage"],["#contact",".rec-stage"]].forEach(function(pair){
   var prev=$(pair[1]);if(!prev)return;
   gsap.to(prev,{scale:.92,filter:"brightness(.55)",ease:"none",
     scrollTrigger:{trigger:pair[0],start:"top bottom",end:"top 35%",scrub:true}});
 });
 /* work reel */
 var track=$("#reelTrack");
 var workST=ScrollTrigger.create({trigger:"#work",start:"top top",end:"+=300%",pin:true,scrub:.6,
   onUpdate:function(self){
     var max=track.scrollWidth-innerWidth*.66;
     var x=-max*self.progress;track.style.transform="translateX("+x+"px)";
     var zone=$(".reel-zone"),zr=zone.getBoundingClientRect(),cx=zr.left+zr.width/2;
     var best=0,bd=1e9;
     $$(".film",track).forEach(function(f,i){
       var r=f.getBoundingClientRect(),c=r.left+r.width/2,d=Math.abs(c-cx);
       var t=Math.max(-1,Math.min(1,(c-cx)/(zr.width*.6)));
       f.style.transform="rotateY("+(t*38)+"deg)";
       if(d<bd){bd=d;best=i}
     });
     if(best!==curFilm)setFilm(best);
   }});
 reg("work",workST);
 /* core projects */
 var projTl=gsap.timeline({scrollTrigger:{trigger:"#projects",start:"top top",end:"+=480%",pin:true,scrub:.6,
   onStart:function(){projST=this}}});
 CORE.forEach(function(p,pi){
   var seg=pi*3;
   if(pi>0){projTl.call(showProject,[pi,0],null,seg);projTl.fromTo("#stages .stage:nth-child("+(pi+1)+")",{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:.5},seg)}
   for(var b=1;b<3;b++){projTl.call(showProject,[pi,b],null,seg+b*.9)}
   if(pi<CORE.length-1){projTl.to("#stages .stage:nth-child("+(pi+1)+")",{y:-70,autoAlpha:0,duration:.5},seg+2.5)}
 });
 projTl.to({},{duration:.4});
 reg("projects",projTl.scrollTrigger);projST=projTl.scrollTrigger;
 /* skills */
 ScrollTrigger.create({trigger:"#skills",start:"top top",end:"+=70%",pin:true,scrub:.4,
   onToggle:function(self){skillsActive=self.isActive||self.progress>0;if(skillsActive)initBalls()}});
 reg("skills",ScrollTrigger.getAll().slice(-1)[0]);
 /* journey */
 var jST=ScrollTrigger.create({trigger:"#journey",start:"top top",end:"+=320%",pin:true,scrub:.6,
   onUpdate:function(self){
     var i=Math.min(MILES.length-1,Math.round(self.progress*(MILES.length-1)));
     if(i!==jST._cur){jST._cur=i;showMile(i)}
   }});
 jST._cur=0;reg("journey",jST);
 /* recognition */
 var rST=ScrollTrigger.create({trigger:"#recognition",start:"top top",end:"+=320%",pin:true,scrub:.6,
   onUpdate:function(self){
     var p=self.progress;
     var i=Math.min(ACHS.length-1,Math.floor(p*ACHS.length));
     if(i!==rST._cur){rST._cur=i;showAch(i)}
     var rows=$$(".cert-row"),shown=Math.floor(p*rows.length*1.15);
     rows.forEach(function(r,ri){r.style.opacity=ri<shown?1:.14});
     $("#certCount").textContent="Certifications — "+Math.min(4,shown)+" / 4";
   }});
 rST._cur=0;reg("recognition",rST);reg("contact",null);
 /* nav */
 function navTo(id){
   var st=stMap[id];
   if(st&&st.start!==undefined){if(lenis)lenis.scrollTo(st.start+2);else scrollTo(0,st.start+2)}
   else if(id==="contact"){if(lenis)lenis.scrollTo(document.body.scrollHeight);else scrollTo(0,document.body.scrollHeight)}
   else if(id==="hero"){if(lenis)lenis.scrollTo(0);else scrollTo(0,0)}
 }
 $$("[data-nav]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();navTo(a.dataset.nav)})});
 $("#seeWork").addEventListener("click",function(){navTo("work")});
 $("#toTop").addEventListener("click",function(){navTo("hero")});
 addEventListener("load",function(){ScrollTrigger.refresh()});
}
})();
