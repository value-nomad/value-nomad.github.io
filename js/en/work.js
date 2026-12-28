/* 함께한 일 거르기: 유형과 분야를 고르면 맞는 줄만 남는다. 자바스크립트가 없으면 거르기 막대를 숨기고 모두 그대로 보여 준다.
   좁은 화면에서는 묶음마다 여덟 줄을 먼저 보이고 '더 보기'로 편다 */
(function(){
  var d=document,$$=function(q,r){return [].slice.call((r||d).querySelectorAll(q))};
  var q=matchMedia('(max-width:767px)'),gs=$$('.g'),flt=d.getElementById('filter'),fcnt=d.getElementById('fcnt');
  var rows=gs.map(function(g){return $$('tbody tr',g).map(function(tr){var f=tr.querySelector('.f');return {tr:tr,g:g.id,f:f?f.textContent.trim():''}})});
  var all=[].concat.apply([],rows);
  /* 좁은 화면 접기 */
  gs.forEach(function(x){var b=x.querySelector('.more');if(b){b.dataset.t=b.firstChild.textContent;b.addEventListener('click',function(){var c=!x.classList.contains('cut');set(x,c);if(c)x.scrollIntoView();else{var n=x.querySelector('tr:nth-child(9) a');if(n)n.focus({preventScroll:true})}})}});
  function set(x,cut){var b=x.querySelector('.more');if(!b)return;x.classList.toggle('cut',cut);b.setAttribute('aria-expanded',String(!cut));b.firstChild.textContent=cut?b.dataset.t:'Show less'}
  var G='all',F='all';
  function press(btns,attr,val){btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset[attr]===val))})}
  var gb=$$('#filter [data-g]'),fb=$$('#filter [data-f]');
  function apply(){
    var shown=0;
    all.forEach(function(r){var ok=(G==='all'||r.g===G)&&(F==='all'||r.f===F);r.tr.hidden=!ok;if(ok)shown++});
    gs.forEach(function(g){
      var my=rows[gs.indexOf(g)],n=my.filter(function(r){return !r.tr.hidden}).length;
      g.hidden=n===0;
      var b=g.querySelector('.more');if(b){var narrow=q.matches&&G==='all'&&F==='all';b.hidden=!narrow;set(g,narrow)}
    });
    var on=function(bs,a,v){return v==='all'?'':bs.filter(function(b){return b.dataset[a]===v})[0].textContent},w=[on(gb,'g',G),on(fb,'f',F)].filter(Boolean).join(', ');
    fcnt.classList.toggle('vh',shown>0);fcnt.textContent=shown?(w?'Showing '+w:''):'Nothing matches both. Try choosing just one.';
  }
  gb.forEach(function(b){b.addEventListener('click',function(){G=b.dataset.g;press(gb,'g',G);apply()})});
  fb.forEach(function(b){b.addEventListener('click',function(){F=b.dataset.f;press(fb,'f',F);apply()})});
  q.addEventListener('change',apply);
  flt.hidden=false;apply();
  if(location.hash){var e=d.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()}
})();
