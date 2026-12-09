// shared by every page: each block runs only where its markup exists

// mobile menu
const mb=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');menu.classList.toggle('open',o)});
menu.addEventListener('click',e=>{if(e.target.closest('a')){mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','메뉴 열기');menu.classList.remove('open')}});

// programs page
const tabs=[...document.querySelectorAll('.tab')];
if(tabs.length){
function openTab(t){
  tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
    const p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('show',false);
    if(on){void p.offsetWidth;p.classList.add('show')}});
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>{openTab(t);history.replaceState(null,'','#'+t.id.slice(2))});
  t.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;
    const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();openTab(n)})});
// programs.html#sasang opens that tab (links from the home cards)
const fromHash=document.getElementById('t-'+location.hash.slice(1));
if(fromHash)openTab(fromHash);

// caption under each picture, with a short fade so a change is noticed
function say(v,html){const el=v.querySelector('.say');el.innerHTML=html;el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}

// enneagram
const ET={1:['개혁자','옳고 바르게 하려는 힘이 큽니다. 원칙과 책임을 중시합니다.'],2:['조력자','남을 돕고 관계를 돌보는 데서 힘을 얻습니다.'],3:['성취자','목표를 세우고 성과로 인정받고자 합니다.'],4:['예술가','자기다움과 깊은 감정을 소중히 여깁니다.'],5:['사색가','먼저 관찰하고 이해한 뒤에 움직입니다.'],6:['충성가','안전과 신뢰, 함께하는 소속을 중시합니다.'],7:['낙천가','새로운 경험과 즐거움을 찾아 나섭니다.'],8:['지도자','힘 있게 이끌고 약한 사람을 지킵니다.'],9:['중재자','평화와 조화를 지키려 합니다.']};
const EC={1:'장(본능)',8:'장(본능)',9:'장(본능)',2:'가슴(감정)',3:'가슴(감정)',4:'가슴(감정)',5:'머리(사고)',6:'머리(사고)',7:'머리(사고)'};
const ev=document.querySelector('[data-viz="ennea"]');
function pickE(t){
  ev.querySelectorAll('.pt').forEach(g=>{g.classList.toggle('on',g.dataset.t===t);g.classList.toggle('dim',g.dataset.t!==t)});
  ev.querySelectorAll('.chip').forEach(c=>{const on=c.dataset.t===t;c.setAttribute('aria-pressed',on);
    if(on){const r=c.parentNode;r.scrollTo({left:c.offsetLeft-r.clientWidth/2+c.offsetWidth/2,behavior:'smooth'})}});
  say(ev,`<b>${t}유형 ${ET[t][0]}</b> · ${EC[t]} 중심<br>${ET[t][1]}`);
}
ev.querySelectorAll('.pt,.chip').forEach(el=>el.addEventListener('click',()=>pickE(el.dataset.t)));

// sasang: Lee Je-ma's big/small organ pairs
const ST={tay:['태양인','폐가 크고 간이 작다','폐','간',['앞으로 나아가는 힘','사람을 모음','아주 드문 체질']],
  soy:['소양인','비위가 크고 신장이 작다','비','신',['날쌔고 활동적','열이 많은 편','일을 빨리 벌임']],
  tae:['태음인','간이 크고 폐가 작다','간','폐',['묵직하고 꾸준함','잘 먹고 잘 견딤','체격이 큰 편']],
  soe:['소음인','신장이 크고 비위가 작다','신','비',['꼼꼼하고 차분함','몸이 찬 편','소화를 살펴야 함']]};
const sv=document.querySelector('[data-viz="sasang"]');
function pickS(k){const [n,sum,big,small,kw]=ST[k];
  sv.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));
  sv.querySelectorAll('.org').forEach(g=>{g.classList.remove('big','mid','small');g.classList.add(g.dataset.o===big?'big':g.dataset.o===small?'small':'mid')});
  say(sv,`<p class="sname">${n}</p><p class="ssum">${sum}</p><div class="kw">${kw.map(w=>`<span>${w}</span>`).join('')}</div>`)}
sv.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>pickS(b.dataset.k)));
pickS('tay');

// ai: one everyday office task asked of an AI, then checked by a person (times are examples)
const AS=[['작년 환경교육 실적 자료로 1쪽짜리 결과 보고서 초안 써 줘',['추진 개요','주요 실적 (횟수 · 인원)','잘된 점과 아쉬운 점','내년 계획'],'혼자 3시간','AI와 40분'],
  ['회의 녹음 내용을 결정 사항과 담당자별 할 일로 정리해 줘',['결정 사항 3건','담당자별 할 일 5건','다음 회의 일정'],'혼자 1시간','AI와 10분'],
  ['이 민원에 규정 근거를 넣어 정중한 답변 초안 써 줘',['인사와 민원 요지','관련 조례 · 규정 근거','처리 방법과 담당 부서'],'혼자 40분','AI와 10분'],
  ['부서별 예산 집행표에서 집행률이 낮은 사업만 골라 줘',['집행률 50% 미만 사업 4건','사업별 남은 예산','부서별 합계'],'혼자 2시간','AI와 15분']];
const av=document.querySelector('[data-viz="ai"]');
function pickA(i){const [q,a,t0,t1]=AS[i],w=av.querySelector('.win');
  av.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===i));
  w.querySelector('.me').textContent=q;
  w.querySelector('.ai').innerHTML='<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
  w.classList.remove('play');void w.offsetWidth;w.classList.add('play');
  say(av,`<span class="t"><s>${t0}</s> → ${t1}</span> · 초안은 AI가, 확인과 판단은 사람이<small>예시 · 업무와 기관에 따라 다릅니다</small>`)}
av.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>pickA(b.dataset.k)));
pickA('0');

// esg
const EG={E:['E · 환경','탄소중립, 자원순환, 수질 · 대기 관리. 환경설비를 34년 운영한 경험으로 현장의 언어로 풀어 냅니다.'],S:['S · 사회','안전, 사람 중심의 조직문화, 지역사회와 함께하는 활동을 다룹니다.'],G:['G · 지배구조','투명한 의사결정과 윤리경영, ESG 공시의 기본을 다룹니다.'],Q:['QSS 현장 혁신','포스코의 현장 혁신 방법. 낭비를 찾아 줄이고, 현장 사람이 스스로 개선하게 만듭니다.']};
const gv=document.querySelector('[data-viz="esg"]');
function pickG(e){gv.querySelectorAll('.c').forEach(x=>x.classList.toggle('on',x.dataset.e===e));say(gv,`<b>${EG[e][0]}</b><br>${EG[e][1]}`)}
gv.querySelectorAll('.c').forEach(c=>c.addEventListener('click',()=>pickG(c.dataset.e)));

// auto tour: while a picture is on screen and untouched, step through its items so visitors see it is alive
function tour(v,keys,pick,ms=2800){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let i=0,timer=null,stopped=false;
  const step=()=>{if(!v.closest('.panel').hidden)pick(keys[i++%keys.length])};
  const stop=()=>{stopped=true;clearInterval(timer)};
  v.addEventListener('pointerdown',stop,{once:true});v.addEventListener('keydown',stop,{once:true});
  new IntersectionObserver(es=>{
    if(es[0].isIntersecting&&!stopped&&!timer){step();timer=setInterval(step,ms)}
    else if(!es[0].isIntersecting){clearInterval(timer);timer=null}
  },{threshold:.5}).observe(v);
}
tour(ev,['1','2','3','4','5','6','7','8','9'],pickE);
tour(sv,['tay','soy','tae','soe'],pickS);
tour(av,['0','1','2','3'],pickA,5200);
tour(gv,['E','S','G','Q'],pickG);
// svg groups are not focusable: make them keyboard-reachable
document.querySelectorAll('.pt,.c').forEach(g=>{g.setAttribute('tabindex','0');g.setAttribute('role','button');
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.dispatchEvent(new Event('click'))}})});
}

// photo grids: reveal on scroll
document.querySelectorAll('.gal,.gp').forEach(g=>new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){g.classList.add('in');o.disconnect()}},{threshold:.15}).observe(g));

// gallery page: open large in a dialog
const lb=document.getElementById('lb');
if(lb){
const gis=[...document.querySelectorAll('.gal .gi')];let gi=0;
function showG(i){gi=(i+gis.length)%gis.length;const im=gis[gi].querySelector('img');lb.querySelector('img').src=im.src;lb.querySelector('img').alt=im.alt;lb.querySelector('figcaption').textContent=im.alt}
gis.forEach((b,i)=>b.addEventListener('click',()=>{showG(i);lb.showModal()}));
lb.querySelector('.prev').addEventListener('click',()=>showG(gi-1));lb.querySelector('.next').addEventListener('click',()=>showG(gi+1));
lb.querySelector('.lbx').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showG(gi-1);if(e.key==='ArrowRight')showG(gi+1)});
}

// process: play once when scrolled into view
const steps=document.querySelector('.steps');
if(steps)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){steps.classList.add('go');o.disconnect()}},{threshold:.35}).observe(steps);

// contact: mail with the four items prefilled, copy address
const mt=document.getElementById('mailto');
if(mt)mt.href='mailto:nialjja@naver.com?subject='+encodeURIComponent('[강의 의뢰] ')+'&body='+encodeURIComponent('기관명 / 담당자 연락처:\n교육 대상과 인원:\n원하는 프로그램:\n희망 날짜와 시간:\n문의 내용:\n');
const cp=document.getElementById('copy');
if(cp)cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('nialjja@naver.com');cp.textContent='복사했어요'}catch{cp.textContent='nialjja@naver.com'}setTimeout(()=>cp.textContent='메일 주소 복사',2000)});

// home: hero slideshow, crossfades every 5.5s; dots jump, button pauses
{
const sl=document.querySelector('.hero .slides');
if(sl){
const ims=[...sl.querySelectorAll('img')],dots=[...document.querySelectorAll('.sdot')],cap=document.querySelector('.scap'),pb=document.querySelector('.spause');
let k=0,timer=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=i=>{ims[k].classList.remove('on');dots[k].setAttribute('aria-current','false');k=(i+ims.length)%ims.length;ims[k].classList.add('on');dots[k].setAttribute('aria-current','true');cap.textContent=ims[k].dataset.cap};
const play=()=>{clearInterval(timer);timer=null;if(!paused)timer=setInterval(()=>go(k+1),5500)};
const setPause=v=>{paused=v;pb.setAttribute('aria-pressed',String(v));pb.setAttribute('aria-label',v?'슬라이드 재생':'슬라이드 멈춤');play()};
dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);play()}));
pb.addEventListener('click',()=>setPause(!paused));
ims.slice(1).forEach(im=>{im.loading='eager'});
setPause(paused);
}
}
