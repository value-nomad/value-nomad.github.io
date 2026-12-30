/* 홈에서 적은 말을 문의 칸에 옮겨 적는다 */
(function(){try{var s=sessionStorage.getItem('vn-value'),m=document.getElementById('message');if(s&&m&&!m.value){m.value=(document.documentElement.lang==='en'?'What we value: ':'저희가 중요하게 여기는 것: ')+s+'\n';m.dispatchEvent(new Event('input',{bubbles:true}))}}catch(e){}})();
