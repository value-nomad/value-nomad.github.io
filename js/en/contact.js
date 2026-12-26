/* 문의: 무료 접수 서비스 Web3Forms로 바로 보낸다. 받았다고 답한 뒤에만 완료 페이지로 간다.
   받는 곳과 액세스 키는 contact/index.html의 폼에 한 번만 적는다. 받지 못하면 적은 내용을 그대로 두고 메일 앱, 전화를 권한다
   질문 한 줄만 보내도 된다 — 꼭 받는 칸은 하고 싶은 것과 동의 한 칸뿐이고, 이메일은 답장을 원할 때만 적는다 */
(function(){
  var d=document,f=d.querySelector('.fm form');if(!f)return;f.noValidate=true;
  var ok=d.querySelector('.ok'),bt=f.querySelector('.bt'),BT=bt.textContent,busy=false;
  var N=['message','email','agree'],$=function(n){return d.getElementById(n)};
  var M={message:'Please write at least one line about what you want to do.',emailBad:'Please check your email address. Example: name@company.com',agree:'Please agree before sending the form.'};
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
    var L=[];if(gv('name'))L.push('Name: '+gv('name'));if(gv('org'))L.push('Organisation: '+gv('org'));if(gv('email'))L.push('Email: '+gv('email'));if(gv('tel'))L.push('Phone: '+gv('tel'));if(gv('when'))L.push('Preferred dates: '+gv('when'));L.push('',gv('message'));
    var who=gv('name')||gv('email')||'website';
    return 'mailto:'+AD+'?subject='+encodeURIComponent('V.NOMAD enquiry: '+who+(gv('org')?', '+gv('org'):''))+'&body='+encodeURIComponent(L.join('\r\n'))}
  function link(t,h){var a=d.createElement('a');a.className='ln';a.href=h;a.textContent=t;return a}
  function state(on){busy=on;bt.textContent=on?'Sending…':BT;if(on)bt.setAttribute('aria-disabled','true');else bt.removeAttribute('aria-disabled')}
  function fail(t){
    state(false);ok.textContent='';var p=d.createElement('p'),q=d.createElement('p');p.textContent=t;
    q.className='lks';q.appendChild(link('Send by email app',mail()));q.appendChild(link('Call 02-6380-0405','tel:+82263800405'));ok.appendChild(p);ok.appendChild(q);ok.focus()}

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
      if(!(x.r.ok&&(j.success===true||j.success==='true')))return fail('Not received. What you wrote has been kept. Please try again shortly, or contact us by email or phone.');
      f.reset();location.href='thanks/index.html';
    }).catch(function(){
      clearTimeout(t);fail(late?'The reply was late, so we could not confirm receipt. It is fine if we receive it twice — please send once more.':'Could not send. What you wrote has been kept. Please check your connection and try again.')})});
  /* 완료 페이지에서 뒤로 왔을 때 단추가 '보내는 중'에 멈춰 있지 않게 한다 */
  addEventListener('pageshow',function(e){if(e.persisted){state(false);ok.textContent=''}});
})();
