/* 글: 차례가 지금 읽는 곳을 짚고, 목록: 짚은 글의 사진을 보여 준다 */
(function(){
  var d=document,$=function(q){return [].slice.call(d.querySelectorAll(q))},tk;
  var h=$('.tx2 h2'),a=$('.toc a'),b=d.querySelector('.tx2'),t=d.querySelector('.toc');
  if(t){var q=matchMedia('(max-width:940px)');function fit(){t.open=!q.matches}q.addEventListener('change',fit);fit();a.forEach(function(x){x.addEventListener('click',function(){if(q.matches)t.open=false})})}
  var li=$('.ix li'),im=$('.ixv img'),hold=-1;
  function show(n){li.forEach(function(l,i){l.classList.toggle('now',i===n)});im.forEach(function(x,i){x.classList.toggle('pre',i>n)})}
  function cur(){tk=0;
    if(b){var n=-1;h.forEach(function(x,i){if(x.getBoundingClientRect().top<innerHeight*.36)n=i});a.forEach(function(x,i){var y=i===Math.max(0,n);x.classList.toggle('now',y);y?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')});}
    if(li.length&&hold<0){var m=0;li.forEach(function(l,i){if(l.getBoundingClientRect().top<innerHeight*.5)m=i});show(m)}
  }
  li.forEach(function(l,i){var k=l.querySelector('a');k.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hold=i;show(i)}});k.addEventListener('pointerleave',function(){hold=-1});k.addEventListener('focus',function(){hold=i;show(i)});k.addEventListener('blur',function(){hold=-1})});
  addEventListener('scroll',function(){tk=tk||requestAnimationFrame(cur)},{passive:true});addEventListener('resize',cur);cur();
})();
