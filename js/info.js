/* 일하는 방식: 삼각형이 읽는 만큼 그려진다. 자주 묻는 것: 처음에는 접혀 있고 누르면 펴진다(자바스크립트가 없으면 모두 펴져 있다) */
(function(){
  var d=document,$=function(q){return [].slice.call(d.querySelectorAll(q))},tk;
  $('.fq button').forEach(function(b){var p=d.getElementById(b.getAttribute('aria-controls'));p.hidden=true;b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));p.hidden=!o})});
  var st=$('.st'),p=d.querySelector('.lt .p'),sp=$('.lt span'),v=d.querySelector('.lt i'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!st.length)return;
  function cur(){tk=0;var n=0,y=innerHeight*.5,f=0;st.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<y){n=i;f=i+Math.max(0,Math.min(1,(y-r.top)/r.height))}});
    p.style.strokeDashoffset=still?0:(3-Math.min(3,f)).toFixed(3);sp.forEach(function(s,i){s.classList.toggle('now',i===n%3)});v.style.transform='scale('+(n===3?1:.34+.16*n)+')'}
  addEventListener('scroll',function(){tk=tk||requestAnimationFrame(cur)},{passive:true});addEventListener('resize',cur);cur();
})();
