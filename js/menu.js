/* 390 전체 화면 메뉴와 지금 있는 곳 표시. 모양은 안마다 따로 정한다 */
(function(){
  var d=document,m=d.getElementById('menu'),b=d.querySelector('.mb');
  b.addEventListener('click',function(){m.showModal();b.setAttribute('aria-expanded','true');m.querySelector('.x').focus()});
  m.querySelector('.x').addEventListener('click',function(){m.close()});
  m.addEventListener('close',function(){b.setAttribute('aria-expanded','false')});
  m.addEventListener('click',function(e){if(e.target.closest('a'))m.close()});
  m.addEventListener('keydown',function(e){
    if(e.key!=='Tab')return;
    var f=m.querySelectorAll('a,button'),a=f[0],z=f[f.length-1];
    if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}
  });
  /* 끝나는 날이 지난 자격은 보여 주지 않는다. 날짜는 data-until에 적혀 있다 */
  var t=new Date(),now=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);
  [].forEach.call(d.querySelectorAll('[data-until]'),function(e){if(e.getAttribute('data-until')<now)e.remove()});
  matchMedia('(min-width:941px)').addEventListener('change',function(q){if(q.matches&&m.open)m.close()});
  var it=[].slice.call(d.querySelectorAll('.hd .it[href^="#"]')),tk;if(!it.length)return;
  function cur(){tk=0;var y=d.documentElement.classList.contains('world')?2:innerHeight*.45,on=-1;
    it.forEach(function(a,i){var s=d.querySelector(a.getAttribute('href')),r=s.getBoundingClientRect();if(scrollY>60&&r.top<=y&&r.bottom>y)on=i});
    it.forEach(function(a,i){i===on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
  addEventListener('scroll',function(){tk=tk||requestAnimationFrame(cur)},{passive:true});cur();
})();
