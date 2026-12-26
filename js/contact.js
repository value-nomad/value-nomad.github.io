/* 문의: 무료 접수 서비스 Web3Forms로 바로 보낸다. 받았다고 답한 뒤에만 완료 페이지로 간다.
   받는 곳과 액세스 키는 contact/index.html의 폼에 한 번만 적는다. 받지 못하면 적은 내용을 그대로 두고 메일 앱, 전화를 권한다
   질문 한 줄만 보내도 된다 — 꼭 받는 칸은 하고 싶은 것과 동의 한 칸뿐이고, 이메일은 답장을 원할 때만 적는다 */
(function(){
  var d=document,f=d.querySelector('.fm form');if(!f)return;f.noValidate=true;
  var ok=d.querySelector('.ok'),bt=f.querySelector('.bt'),BT=bt.textContent,busy=false;
  var N=['message','email','agree'],$=function(n){return d.getElementById(n)};
  var M={message:'하고 싶은 일을 한 줄이라도 적어 주세요.',emailBad:'이메일 주소를 다시 확인해 주세요. 예: name@company.com',agree:'동의하셔야 이 폼으로 보낼 수 있습니다.'};
  function er(n,t){var i=$(n);$('e-'+n).textContent=t||'';if(t)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');return !t}
  function chk(n){
    var i=$(n),v=i.type==='checkbox'?i.checked:i.value.trim();
    if(!v)return er(n,n==='email'?'' : M[n]);
    return er(n,n==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?M.emailBad:'')}
  N.forEach(function(n){var i=$(n);i.addEventListener(i.type==='checkbox'?'change':'input',function(){if(i.hasAttribute('aria-invalid'))chk(n)})});

  /* 메일 주소는 문서에 그대로 적지 않고 여기에서 완성한다. 완성된 뒤에는 보통 글자라 읽고, 고르고, 복사할 수 있다 */
  var AD='';[].forEach.call(d.querySelectorAll('.em'),function(e){AD=e.getAttribute('data-m').replace('|','@');e.textContent='';e.appendChild(link(AD,'mailto:'+AD))});
  function gv(n){var e=$(n);return e?e.value.trim():''}
  function mail(){
    var L=[];if(gv('name'))L.push('이름: '+gv('name'));if(gv('org'))L.push('소속: '+gv('org'));if(gv('email'))L.push('이메일: '+gv('email'));if(gv('tel'))L.push('연락처: '+gv('tel'));if(gv('when'))L.push('희망 일정: '+gv('when'));L.push('',gv('message'));
    var who=gv('name')||gv('email')||'홈페이지';
    return 'mailto:'+AD+'?subject='+encodeURIComponent('브이노마드 문의: '+who+(gv('org')?', '+gv('org'):''))+'&body='+encodeURIComponent(L.join('\r\n'))}
  function link(t,h){var a=d.createElement('a');a.className='ln';a.href=h;a.textContent=t;return a}
  function state(on){busy=on;bt.textContent=on?'보내는 중입니다':BT;if(on)bt.setAttribute('aria-disabled','true');else bt.removeAttribute('aria-disabled')}
  function fail(t){
    state(false);ok.textContent='';var p=d.createElement('p'),q=d.createElement('p');p.textContent=t;
    q.className='lks';q.appendChild(link('메일 앱으로 보내기',mail()));q.appendChild(link('02-6380-0405로 전화하기','tel:+82263800405'));ok.appendChild(p);ok.appendChild(q);ok.focus()}

  f.addEventListener('submit',function(e){
    e.preventDefault();if(busy)return;ok.textContent='';
    var bad=N.filter(function(n){return !chk(n)});if(bad.length){$(bad[0]).focus();return}
    state(true);ok.textContent='';
    var c=new AbortController(),late=false,t=setTimeout(function(){late=true;c.abort()},30000),b=new FormData(f);
    b.delete('redirect'); /* 자바스크립트가 없을 때만 쓰는 칸. 여기서는 답을 받고 직접 옮겨 간다 */
    if(gv('email'))b.set('email',gv('email'));
    fetch(f.action,{method:'POST',body:b,headers:{Accept:'application/json'},credentials:'omit',signal:c.signal}).then(function(r){
      return r.json().catch(function(){return null}).then(function(j){return {r:r,j:j}})
    }).then(function(x){
      clearTimeout(t);var j=x.j||{};
      if(!(x.r.ok&&(j.success===true||j.success==='true')))return fail('접수되지 않았습니다. 적으신 내용은 그대로 두었습니다. 잠시 뒤 다시 보내시거나 메일이나 전화로 알려 주세요.');
      f.reset();location.href='thanks/index.html';
    }).catch(function(){
      clearTimeout(t);fail(late?'답이 늦어 접수됐는지 확인하지 못했습니다. 저희가 두 번 받아도 괜찮으니 한 번 더 보내 주세요.':'보내지 못했습니다. 적으신 내용은 그대로 두었습니다. 인터넷 연결을 확인하신 뒤 다시 보내 주세요.')})});
  /* 완료 페이지에서 뒤로 왔을 때 단추가 '보내는 중'에 멈춰 있지 않게 한다 */
  addEventListener('pageshow',function(e){if(e.persisted){state(false);ok.textContent=''}});
})();
