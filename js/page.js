/* 안쪽 페이지: 그림이 화면 아래 22% 선을 넘으면 V로 열린다. End 키나 검색으로 건너뛰어 지나친 그림도 열린다 */
(function(){
  var d=document,rv=[].slice.call(d.querySelectorAll('.rv')),tk;
  function open(){tk=0;rv=rv.filter(function(e){if(e.getBoundingClientRect().top>innerHeight*.78)return true;e.classList.add('in')})}
  addEventListener('scroll',function(){tk=tk||requestAnimationFrame(open)},{passive:true});addEventListener('resize',open);addEventListener('load',open);open();
  /* 다음 작업으로 갈 때, 누른 창이 다음 페이지의 첫 창으로 이어진다 */
  [].slice.call(d.querySelectorAll('a[data-win]')).forEach(function(a){a.addEventListener('click',function(){var o=d.querySelector('.open .win'),w=a.querySelector('.vw,.nv');if(o)o.style.viewTransitionName='none';if(w)w.style.viewTransitionName='win'})});
  addEventListener('pageshow',function(e){if(e.persisted)[].slice.call(d.querySelectorAll('.open .win,.vw,.nv')).forEach(function(x){x.style.viewTransitionName=''})});
  /* 사례의 장 차례: 지금 읽는 장을 짚는다 */
  var chs=d.querySelector('.chs');
  if(chs){
    var hs=[].slice.call(d.querySelectorAll('main .s>h2, main .room .s>h2')).filter(function(x){return x.id}),
        ls=[].slice.call(chs.querySelectorAll('a')),tk2=0;
    if(!('IntersectionObserver' in window)){
      /* 오래된 브라우저: 스크롤 위치로만 짚는다 */
      var cur=function(){tk2=0;var n=0;hs.forEach(function(x,i){if(x.getBoundingClientRect().top<innerHeight*.4)n=i});ls.forEach(function(x,i){if(i===n)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})};
      addEventListener('scroll',function(){tk2=tk2||requestAnimationFrame(cur)},{passive:true});cur();
    }else{
      var seen={};
      var io=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.target.id]=e.isIntersecting});
        var n=0;hs.forEach(function(x,i){if(seen[x.id])n=i});ls.forEach(function(x,i){if(i===n)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})}, {rootMargin:'-15% 0px -70% 0px'});
      hs.forEach(function(x){io.observe(x)});
    }
  }
  /* 마을스테이: 일을 고르면 로고에서 그 도형이 켜진다 */
  var sy=d.querySelector('.sy'),bt=[].slice.call(d.querySelectorAll('.wd button')),pick='';if(!sy)return;
  function show(k){sy.classList.toggle('dim',!!k);[].slice.call(sy.querySelectorAll('.p')).forEach(function(p){p.classList.toggle('on',!!k&&p.classList.contains(k))})}
  bt.forEach(function(b){var k=b.dataset.k;
    b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(k)});b.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')show(pick)});
    b.addEventListener('focus',function(){if(b.matches(':focus-visible'))show(k)});b.addEventListener('blur',function(){show(pick)});
    b.addEventListener('click',function(){pick=pick===k?'':k;bt.forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.k===pick))});show(pick)})});

})();
