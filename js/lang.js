/* 해외에서 들어오면 영문판으로: IP가 국내가 아닐 때만 /en/의 같은 쪽으로 보낸다.
   - 검색 로봇과 자동화 브라우저는 건너뛴다(해외에서 오는 Googlebot 색인을 지키기 위해)
   - 손님이 언어를 직접 고른 적이 있으면 그 선택을 따른다. 한국어를 골랐으면 다시 묻지 않는다
   - 응답이 1.2초 안에 없거나, 그 전에 스크롤·입력·손가락질로 화면을 만지면 한글 그대로 둔다
   - 국가 결과는 7일 동안 기기에 기억한다. IP 위치 서비스가 실패하면 아무 일도 하지 않는다 */
(function(){
  var D=document,R=D.documentElement;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  /* 언어를 직접 고르면 그 선택을 기억한다 */
  D.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[hreflang]'):null;
    if(!a)return;var l=a.getAttribute('hreflang');
    if(l==='en'||l==='ko')set('vn_lang',l);
  },true);
  if(R.lang!=='ko')return;
  if(D.body&&D.body.hasAttribute('data-no-redirect'))return;
  var ua=navigator.userAgent||'';
  if(navigator.webdriver||/bot|crawl|spider|slurp|googlebot|bingbot|yandex|baidu|duckduckbot|facebot|twitterbot|linkedinbot|embedly|applebot|petalbot|yeti|gptbot|oai-search|chatgpt|claudebot|perplexity|anthropic|ccbot|archive\.org|preview|headless/i.test(ua))return;
  if(get('vn_lang')==='ko')return;
  var acted=false;
  ['scroll','wheel','touchstart','keydown','pointerdown','input'].forEach(function(ev){addEventListener(ev,function(){acted=true},{once:true,passive:true})});
  function enHref(){
    var p=location.pathname.replace(/\/index\.html?$/i,'/');
    if(p==='')p='/';
    return '/en'+p+(location.search||'')+(location.hash||'');
  }
  function offer(country){
    if(acted)return;
    if(get('vn_lang')==='ko')return;
    if(get('vn_lang')==='en'||(country&&country!=='KR')){
      if(location.pathname.indexOf('/en/')===0)return;
      location.replace(enHref());
    }
  }
  var g=null;try{g=JSON.parse(get('vn_geo')||'null')}catch(e){}
  if(g&&g.c&&(Date.now()-g.t)<7*86400000){offer(g.c);return}
  if(!('fetch' in window)||!('AbortController' in window))return;
  var c=new AbortController(),end=setTimeout(function(){try{c.abort()}catch(e){}},1200);
  fetch('https://api.country.is/',{signal:c.signal,cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
    clearTimeout(end);var co=j&&j.country;if(!co||!/^[A-Z]{2}$/.test(co))return;
    set('vn_geo',JSON.stringify({c:co,t:Date.now()}));offer(co);
  }).catch(function(){clearTimeout(end)});
})();
