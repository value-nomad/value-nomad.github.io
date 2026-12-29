/* 점 하나가 홈을 걷는다: 물음표의 점이 사진으로 열리고, 다음 질문의 점에서 다음 사진이 열린다
   · 지금 어느 장면인지는 스크롤 값만 보고 정한다
   · 한 번 쓸거나 휠을 한 칸 굴리면 한 장면만 넘어간다. 스크롤 막대와 바닥글은 브라우저 그대로다
   · 사례는 두 가지다. 사진이 화면을 채우는 것(.wide)과 질문 옆에 3:2 사진을 통째로 두는 것
   · 화면을 채울 때도 로고와 물건은 잘리지 않는다. 바탕만 조금 가려진다
   · 장면이 바뀌면 점은 정해진 시간 안에(360~500ms, 모두 ease-out) 다음 모양으로 간다. 되돌아가면 거기서 바로 되돌아간다 */
(function(){
  var d=document,R=d.documentElement;if(!R.classList.contains('world'))return;
  var AR=1.5,ENV={};
  var $=function(q,r){return [].slice.call((r||d).querySelectorAll(q))},$1=function(q,r){return (r||d).querySelector(q)};
  var path=$1('.path'),stage=$1('.stage'),eye=$1('.eye'),sc=$('.sc'),cs=$('.case'),K=cs.length,WD=cs.map(function(c){return c.classList.contains('wide')}),ids=cs.map(function(c){return c.id}),wl=$('.way li'),rd=$1('.rd path'),go=$1('.go'),hdE=$1('.hd'),yrA=$('.yr a'),yr2=$1('.yr2');
  /* 첫 화면: 넷이 한 번씩 열리고 마을스테이에서 멈춘다 */
  var H=yrA.map(function(a){return [a.dataset.im,$1('b',a).textContent+' '+$1('span',a).textContent,a.dataset.mo,a.dataset.mt]}),hi=0;
  /* 길쭉한 휴대폰의 첫 화면은 4:5 사진을 크게 쓴다. 높이가 모자란 휴대폰은 3:2 그대로 */
  var TALL='(max-width:767px) and (max-aspect-ratio:1/2)',tall=matchMedia(TALL);
  /* 창에 차례로 열리는 그림과 설명은 문서에 적힌 그대로 옮겨 쓴다 */
  var figs=cs.map(function(c){return $('figure',c)}),cap=figs.map(function(f){return f.map(function(g){return $1('figcaption',g).textContent})}),capE=figs.map(function(f){return $1('figcaption',f[0])});
  function shot(m,size,n,mo){
    var i=new Image(),w=i,o=null,p=m&&m.parentNode.tagName==='PICTURE'&&$1('source',m.parentNode),u='/img/'+n;i.alt='';i.decoding='async';i.sizes=size;
    var x={i:i,u:m?m.getAttribute('src'):u+'-1000.webp',t:m?m.getAttribute('srcset'):[640,1000,1400,2000].map(function(k){return u+'-'+k+'.webp '+k+'w'}).join(', ')};
    if(m)i.style.objectPosition=m.style.objectPosition;
    if(p){w=d.createElement('picture');o=d.createElement('source');o.media=p.media;o.sizes=size;x.s=o;x.st=p.getAttribute('srcset');w.appendChild(o);w.appendChild(i)}
    if(mo){w=d.createElement('picture');o=d.createElement('source');o.media=TALL;o.sizes='100vw';x.s=o;x.st='/img/'+mo+'-640.webp 640w, /img/'+mo+'-1000.webp 1000w, /img/'+mo+'-1400.webp 1240w';w.appendChild(o);w.appendChild(i)}
    x.w=w;return x}
  function box(list){var b=d.createElement('div');b.className='bx';b.L=list;list.forEach(function(x,k){if(k)x.i.className='pre';b.appendChild(x.w)});eye.appendChild(b);return b}
  var bx=[box(H.map(function(h){return shot(0,'(max-width:999px) 100vw, (max-aspect-ratio:11/10) 100vw, 74vw',h[0],h[2])}))].concat(figs.map(function(f,i){return box(f.map(function(g){return shot($1('img',g),WD[i]?'100vw':'(max-width:999px) 100vw, (max-aspect-ratio:11/10) 100vw, 74vw')}))})),blk=eye.appendChild(d.createElement('b'));
  /* 그림은 그 장면이 가까워지면 받는다. 휴대폰에서 처음에 받는 양을 줄인다 */
  function fill(b,m){b&&b.L.forEach(function(x,k){if(x.u&&!(k>m)){if(x.s)x.s.srcset=x.st;x.i.srcset=x.t;x.i.src=x.u;x.u=''}})}
  fill(bx[0],0);
  function show(b,g){b.L.forEach(function(x,k){x.i.classList.toggle('pre',k>g)})}
  function name(n){yrA.forEach(function(a,i){if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});yr2.textContent=tall.matches?H[n][3]:H[n][1]}
  name(0);

  /* 장면표. len은 머무는 스크롤 길이(화면 높이의 배수) */
  var S=[{k:0,n:0,len:.5}],sum=0;
  cs.forEach(function(c,i){bx[i+1].L.forEach(function(x,n){S.push({k:i+1,n:n+1,len:n?.44:.5})})});
  S.push({k:K+1,n:0,len:.7},{k:K+2,n:0,len:.6},{k:K+3,n:0,len:.35});
  /* 손으로 미는 화면은 장면 사이를 두 배로 벌린다. 크게 밀어도 한 장면이다 */
  var far=matchMedia('(hover:none) and (pointer:coarse)').matches?2:1;if(far>1)S[0].len*=.35;S.forEach(function(s){s.len*=far;s.at=sum;sum+=s.len});
  var at=function(k,n){for(var i=0;i<S.length;i++)if(S[i].k===k&&S[i].n===n)return S[i]};
  /* 장면마다 멈추는 곳. 첫 장면은 맨 위, 마지막 장면은 바닥글 바로 앞 */
  var foot=$1('footer'),land=function(i){return Math.round((i<1?0:i>=S.length-1?sum:S[i].at+S[i].len/2)*vh)},sn=S.map(function(){var e=d.createElement('span');e.className='sn';path.appendChild(e);return e});

  var vw,vh,hd,small,mid,G={},ASC=1950,DSC=494;
  function dot(sp){var f=parseFloat(getComputedStyle(sp).fontSize)/2048,r=sp.getBoundingClientRect(),o=stage.getBoundingClientRect(),base=r.top+(r.height-(ASC+DSC)*f)/2+ASC*f-o.top;return {cx:r.left-o.left+527*f,top:base-355.7*f,w:480*f,base:base,f:f*2048}}
  /* 모양은 늘 여섯 점: 위 셋, 아래 셋. 아래 두 귀가 위에 붙으면 V, 내려오면 네모라서 사이의 모양도 늘 좌우가 같은 V다 */
  function triH(cx,y,w,h){return [cx-w/2,y,cx,y,cx+w/2,y,cx+w/2,y,cx,y+h,cx-w/2,y]}
  function tri(cx,y,w,dy){return triH(cx,y,w,w*.866+(dy||0))}
  /* 첫 화면: 질문 옆에 사진 한 장을 통째로, 화면 오른쪽 끝에 붙인다. 이름 줄은 사진 아래 */
  function heroFit(){
    var e=ENV,small=e.small,mid=e.mid,vw=e.vw,vh=e.vh,hd=e.hd,m=e.m,o=e.o,sm=small||mid,yr=$1('.yr');
    var q=dot($1('.hero .q')),lo=$1('.hero .lo').getBoundingClientRect(),h1=$1('.hero .Q').getBoundingClientRect(),W,H,x,y;
    if(sm){y=h1.bottom-o+(small?14:24);var bot=lo.top-o-(small?46:36);if(tall.matches){H=Math.min(vw/.8,bot-y);W=H*.95<vw?Math.min(H*.9,vw-2*m):vw;H=Math.min(H,W/.8);x=W<vw?m:0}else{W=Math.min(small?vw:vw-2*m,Math.max(150,(bot-y)*AR));if(small&&W<vw-2)W=Math.min(W,vw-2*m);H=W/AR;x=small&&W>vw-2?0:m}name(hi);px(yr2,{top:Math.round(y+H+8),left:m})}
    else{
      var r=d.createRange(),qr=0;r.selectNodeContents($1('.hero .Q'));[].forEach.call(r.getClientRects(),function(c){if(c.width>4)qr=Math.max(qr,c.right)});
      y=hd;W=Math.min(vw-qr-Math.max(36,vw*.034),(vh-hd-112)*AR);H=W/AR;x=vw-W;px(yr,{left:x,top:y+H+14});var yw=$1('ol',yr).scrollWidth;if(x+yw>vw-16)px(yr,{left:Math.max(m,vw-m-yw)});
    }
    x=Math.round(x);y=Math.round(y);W=Math.ceil(W);H=Math.ceil(H);
    G.home=tri(q.cx,q.top,q.w);G.hero=[x,y,W,H];px(bx[0],{left:x,top:y,width:W,height:H});
  }
  /* 사진이 화면을 채우는 사례. 이름과 한 줄은 사진 아래 한 줄에 둔다. 좁은 화면은 4:5 사진을 쓴다
     사진 비율은 1.98이다. 창이 2.57배보다 납작하면 로고가 잘리므로 창을 줄여 통째로 보인다 */
  function wideFit(c,i){
    var e=ENV,vw=e.vw,vh=e.vh,hd=e.hd,m=e.m,s=c.style,wh=$1('.wh',c),fc=capE[i],lk=$1('.lks',c),W=vw,H,x=0,h;
    if(e.small||e.mid){
      var now=fc.textContent,ch=0;s.setProperty('--tw',(vw-2*m)+'px');cap[i].forEach(function(t){fc.textContent=t;ch=Math.max(ch,fc.offsetHeight)});fc.textContent=now;
      h=wh.offsetHeight+ch+(lk?lk.offsetHeight:0)+(e.small?22:34);H=Math.min(vw/.8,vh-hd-h);if(W/H>.95){W=Math.min(H*.9,vw-2*m);H=Math.min(H,W/.8);x=m}
      s.setProperty('--fy',(hd+H+(e.small?10:16)+wh.offsetHeight)+'px');s.setProperty('--ly',(hd+H+(e.small?10:16)+wh.offsetHeight+ch)+'px');s.setProperty('--ny',(hd+H+(e.small?10:16))+'px');s.setProperty('--fx',m+'px');
    }else{
      h=vh<700?44:vh<740?52:64;H=vh-hd-h;var r=W/H;if(r>2.57)W=H*2.2;else if(r<1.94)H=W/1.94;
      s.setProperty('--ny',(hd+H)+'px');s.setProperty('--fy',(hd+H)+'px');s.setProperty('--ly',(hd+H)+'px');s.setProperty('--ch',h+'px');s.setProperty('--fs','');
      /* 한 줄이 링크에 닿으면 이름 쪽으로 당기고, 그래도 길면 글자를 한 단계 줄인다 */
      var t0=fc.textContent,fw=0,rt=vw-m-(lk?lk.offsetWidth+24:0),fx=Math.max(vw*.32,m+wh.offsetWidth+32);cap[i].forEach(function(t){fc.textContent=t;fw=Math.max(fw,fc.offsetWidth)});fc.textContent=t0;
      if(fx+fw>rt)fx=m+wh.offsetWidth+24;if(fx+fw>rt)s.setProperty('--fs','var(--t3)');s.setProperty('--fx',fx+'px');
    }
    x=Math.round(x);W=Math.ceil(W);H=Math.ceil(H);
    s.setProperty('--wx',x+'px');s.setProperty('--wy',hd+'px');s.setProperty('--ww',W+'px');s.setProperty('--wh',H+'px');
    G.b[i]=[x,hd,W,H];G.a[i]=[m+9,hd+H-30,18];px(bx[i+1],{left:x,top:hd,width:W,height:H});
  }
  function rec(x,y,w,h,l){l=l||0;return [x,y,x+w/2,y,x+w,y,x+w,y+h-l,x+w/2,y+h,x,y+h-l]}
  function px(e,o){for(var k in o)e.style[k]=typeof o[k]==='number'?o[k].toFixed(1)+'px':o[k]}
  function lay(){
    vw=stage.clientWidth;vh=stage.clientHeight;small=vw<768;mid=!small&&(vw<1000||vw/vh<1.1);hd=small?64:72;var m=parseFloat(getComputedStyle($1('.hd')).paddingLeft);
    path.style.height=(sum+1)*vh+'px';sn.forEach(function(e,i){e.style.top=land(i)+'px'});sn[sn.length-1].style.height=vh+foot.offsetHeight+'px';
    stage.classList.add('ms');
    var o=stage.getBoundingClientRect().top,sm=small||mid;ENV={small:small,mid:mid,vw:vw,vh:vh,hd:hd,m:m,o:o};
    heroFit();
    /* 질문이 있는 사례: 3:2 창이 화면 끝에 붙고 질문은 그 옆 글 칸 맨 위에 선다. 창과 질문의 크기는 모두 같다 */
    var gp=Math.max(36,vw*.034),qb=small?Math.min(vw*.074,36):mid?Math.min(vw*.05,46):Math.min(vw*.0335,56,vh*.058),W,H,aw,fs=qb;
    G.a=[];G.b=[];var sd=cs.filter(function(c,i){return !WD[i]});cs.forEach(function(c,i){if(WD[i])wideFit(c,i)});
    if(!sm){W=Math.min(vw-gp-m-Math.max(300,vw*.24),(vh-hd-64)*AR);H=W/AR;aw=vw-W-gp-m}else aw=vw-2*m;
    var low=small&&vh<=760;stage.style.setProperty('--qf',qb+'px');
    sd.forEach(function(c){fs=Math.min(fs,qb*aw/$1('.qs h3',c).getBoundingClientRect().width)});stage.style.setProperty('--qf',fs.toFixed(2)+'px');
    if(sm){
      var hh=0,ah=0;sd.forEach(function(c){var an=$1('.an',c);an.style.width=aw+'px';hh=Math.max(hh,$1('.qs',c).offsetHeight);ah=Math.max(ah,an.offsetHeight)});
      H=Math.max(110,Math.min((small?vw:vw-2*m)/AR,vh-hd-hh-ah-(low?40:small?72:110)));W=H*AR;if(small&&W<vw-2){W=Math.min(W,vw-2*m);H=W/AR}
    }
    sd.forEach(function(c,j){
      var i=cs.indexOf(c),fl=j%2&&!sm,h=$1('.qs',c).offsetHeight,yb=sm?hd+(small?4:18):hd+vh*.012,wy=sm?yb+h+(small?14:22):hd,wx=sm?(small&&W>vw-2?0:m):fl?vw-W:0,ax=sm||fl?m:W+gp,ay=sm?wy+H+(low?14:46):yb+h+vh*.03,s=c.style;
      c.classList.toggle('fl',!!fl);
      s.setProperty('--wx',wx+'px');s.setProperty('--wy',wy+'px');s.setProperty('--ww',W+'px');s.setProperty('--wh',H+'px');s.setProperty('--ax',ax+'px');s.setProperty('--aw',aw+'px');s.setProperty('--ay',ay+'px');s.setProperty('--xq',ax+'px');s.setProperty('--yb',yb+'px');$1('.an',c).style.width=aw+'px';s.setProperty('--ah',sm?'auto':(wy+H-ay)+'px');
      wx=Math.round(wx);wy=Math.round(wy);G.b[i]=[wx,wy,Math.ceil(W),Math.ceil(H)];px(bx[i+1],{left:wx,top:wy,width:Math.ceil(W),height:Math.ceil(H)});
      var t=dot($1('.q',c));G.a[i]=[t.cx,t.top,t.w];
    });
    /* 한 바퀴: 방이 세 꼭짓점으로 모인다 */
    var tw=small?Math.min(vw*.5,vh*.27):mid?vw*.44:Math.min(vw*.31,(vh-hd)*.54),th=tw*.866,tx=small?vw/2:mid?vw*.5:vw*.6,ty=small?vh*.6-th/2-6:mid?vh*.56-th/2:hd+(vh-hd-th)/2+10,lh=parseFloat(getComputedStyle(wl[0]).lineHeight),lu=Math.max(wl[0].offsetHeight,wl[1].offsetHeight);
    /* 좁은 화면: 글 아래에 남는 높이만큼만 쓴다 */
    if(small||mid){var tb=$1('.way .tx').getBoundingClientRect().bottom-o,up=lu+(small?24:64),rm=vh-14-(small?wl[2].offsetHeight+22:70)-(tb+up);if(rm<th){th=rm;tw=th/.866}ty=tb+up+Math.max(0,(rm-th)*.4)}
    G.way=[tx,ty,tw];$1('.way').style.cssText='--ty:'+(ty-lu-22)+'px;--th:'+(th+lu+22)+'px';
    var g=small?12:18;rd.setAttribute('d','M'+(tx-tw/2-g*1.73)+' '+(ty-g)+'H'+(tx+tw/2+g*1.73)+'L'+tx+' '+(ty+th+g*2)+'Z');
    px(wl[0],{left:small?m:tx-tw/2-g*1.73,top:ty-lu-22-(small?0:g)});px(wl[1],{left:small?vw/2+4:tx+tw/2-(mid?60:20),top:ty-lu-22-(small?0:g)});px(wl[2],{left:small?tx-30:tx+70,top:small?ty+th+g*2+8:ty+th-lh*1.5});
    var wq=$1('.who .q').getBoundingClientRect();G.who=[wq.left+8,wq.bottom-o-8,0];
    /* 문의: 마지막 물음표의 점이 단추가 된다 */
    var q=dot($1('.ct .q')),lo=$1('.ct .lo').getBoundingClientRect(),wide=!small&&!mid,y=wide?$1('.ct .Q').getBoundingClientRect().top-o+q.f*.16:q.base+q.f*.34+(small?22:40),bot=wide?vh-56:lo.top-o-(small?28:48),hw=Math.min((bot-y)/.866,small?vw-2*m:mid?vw*.62:vw*.4);cx=small?vw/2:vw-m-hw/2;
    G.ct=[cx,y,hw];px(go,{left:cx-hw/2,top:y,width:hw,height:hw*.866});
    stage.classList.remove('ms');
    /* 주소가 가리키는 곳. 사례는 창이 열린 때로 간다 */
    [['work',at(1,1).at,at(K+1,0).at],['approach',at(K+1,0).at,at(K+2,0).at],['about',at(K+2,0).at,at(K+3,0).at],['contact',at(K+3,0).at,sum+1],['top',0,.4]].concat(ids.map(function(n,i){return [n,at(i+1,1).at]})).forEach(function(t){var e=d.getElementById(t[0]);px(e,{top:(t[1]?t[1]+.06:0)*vh,height:t[2]?(t[2]-t[1]-.06)*vh:1})});
  }
  ['top','work','approach','about','contact'].concat(ids).forEach(function(n){var o=d.getElementById(n),m=d.createElement('span');o.removeAttribute('id');m.id=n;m.className='mk';path.appendChild(m)});

  var hov=0,hv=0;
  function target(s,p){
    if(s.k===0)return {p:rec.apply(0,G.hero),b:0,im:0};
    if(s.k<=K)return {p:rec.apply(0,G.b[s.k-1]),b:0,im:s.k};
    if(s.k===K+1)return {p:tri.apply(0,G.way),b:1};
    if(s.k===K+2)return {p:tri.apply(0,G.who),b:1};
    return {p:tri(G.ct[0],G.ct[1],G.ct[2],G.ct[2]*.05*hv),b:1};
  }
  var mix=function(a,b,t){return a+(b-a)*t},cl=function(t){return t<0?0:t>1?1:t},out=function(t){return 1-Math.pow(1-t,2.8)};
  var cur=-1,from,now={p:null,b:1},t0=0,dur=480,im=0,run=0,start=performance.now(),opened=false;
  function set(i,t){
    var a=S[cur]||{k:-1},b=S[i];cur=i;from={p:now.p&&now.p.slice(),b:now.b};t0=t;
    /* 다른 사례로 넘어갈 때: 새 질문의 점에서 새 사진이 열린다 */
    if(b.k>0&&b.k<=K&&a.k!==b.k&&a.k>=0)from={p:tri.apply(0,G.a[b.k-1]),b:1};
    if(b.k<=K&&b.k)fill(bx[b.k]);if(late&&b.k<K)fill(bx[b.k+1],0);
    var A=target(b,.5);dur=a.k<0?1:A.b?(now.b<1?420:360):480;
    if(!A.b){im=A.im;bx.forEach(function(x,n){x.classList.toggle('v',n===im)})}
    sc.forEach(function(e,n){e.classList.toggle('pre',n>b.k);e.classList.toggle('on',n===b.k);e.classList.toggle('post',n<b.k)});
    cs.forEach(function(c,n){c.classList.toggle('open',n+1<=b.k);
      var g=n+1<b.k?bx[n+1].L.length-1:n+1===b.k?Math.max(0,b.n-1):0;show(bx[n+1],g);if(n+1===b.k)capE[n].textContent=cap[n][g]});
    rd.style.strokeDashoffset=b.k<=K?3:0;
  }
  function frame(t){
    var s=Math.max(0,Math.min(sum,scrollY/vh)),i=S.length-1;while(i&&S[i].at>s)i--;
    if(i!==cur)set(i,t);
    var b=S[i],p=Math.min(1,(s-b.at)/b.len),T=target(b,p),e=out(cl((t-t0)/dur)),busy=t-t0<dur;
    /* 처음 한 번: 물음표 아래 있던 점이 내려와 첫 창이 된다 */
    if(!opened){if(i||s>.03){opened=true;if(i)turn();else setTimeout(turn,1020)}else{var u=(t-start-380)/480;if(u>=1){opened=true;fill(bx[0],1);setTimeout(turn,1020)}else{from={p:G.home,b:1};e=u<0?0:out(u)}busy=true}}
    if(from.p){now.p=T.p.map(function(v,n){return mix(from.p[n],v,e)});now.b=from.b===T.b?T.b:T.b?(e<.45?from.b:mix(from.b,1,(e-.45)/.55)):Math.max(0,mix(from.b,0,Math.min(1,e*1.35)))}else now=T;
    /* 무대가 끝나 바닥글이 올라오면 머리말도 같이 올라간다 */
    var up=Math.max(0,scrollY-sum*vh);hdE.style.transform=up?'translateY('+-up.toFixed(1)+'px)':'';
    var g=hov-hv;if(Math.abs(g)>.004){hv+=g*.22;busy=true}else hv=hov;
    var a=now.p;eye.style.clipPath='polygon('+[0,2,4,6,8,10].map(function(n){return a[n].toFixed(1)+'px '+a[n+1].toFixed(1)+'px'}).join(',')+')';blk.style.opacity=now.b.toFixed(3);
    if(busy)requestAnimationFrame(frame);else run=0;
  }
  /* 한 장이 1.5초씩 머문다. 스스로 움직이는 시간은 창이 열릴 때부터 5초 안에 끝난다. 스크롤을 시작하면 바로 마지막 그림으로 둔다
     그림은 앞 그림이 보이는 동안 하나씩 받는다. 이름을 손으로 가리키면 거기서 멈춰 그 작업을 보여 준다 */
  var hold=-1;
  function turn(){var last=H.length-1;if(hi>=last)return;
    if(hold>=0)return setTimeout(turn,180);
    var nx=cur>0?last:hi+1;fill(bx[0],nx);
    if(!bx[0].L[nx].i.complete&&cur<1)return setTimeout(turn,250);
    hi=nx;show(bx[0],hi);name(hi);wake();if(hi<last){fill(bx[0],hi+1);setTimeout(turn,1500)}}
  function wake(){if(!run){run=1;requestAnimationFrame(frame)}}
  var late=0;addEventListener('load',function(){setTimeout(function(){late=1;var b=S[cur]||S[0];if(b.k<K)fill(bx[b.k+1],0)},700)});
  addEventListener('scroll',wake,{passive:true});

  /* 한 번에 한 장면. 트랙패드는 손을 뗀 뒤에도 관성으로 값이 계속 들어오므로, 넘긴 다음에는 값이 다시 커질 때(새로 쓸 때)만 또 넘긴다.
     휠을 멈추지 않고 굴리면 .9초에 한 장면씩, 손을 떼지 않고 계속 쓸면 1.7초에 한 장면씩 간다. 가로로 쓸기, 확대, 메뉴가 열린 때는 건드리지 않는다 */
  var go2=function(y){scrollTo({top:y,behavior:'instant'})},g={t:-1e4,s:-1e4,h:0,l:0,b:0,d:0,q:[],acc:0,f:0,low:0,pk:0,used:false,free:false};
  var here=function(){var s=Math.max(0,Math.min(sum,scrollY/vh)),i=S.length-1;while(i&&S[i].at>s)i--;return i};
  function step(dir){var n=here()+dir;if(n<0||n>=S.length)return false;go2(land(n));wake();return true}
  addEventListener('wheel',function(e){
    if(e.ctrlKey||e.metaKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||$1('dialog[open]'))return;
    var dy=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?vh:1),dir=dy>0?1:-1,t=e.timeStamp,gap=t-g.t,end=Math.round(sum*vh),below=scrollY>end+1,past=t-g.s,nu=dir!==g.d||gap>160&&(!g.used||gap>320||Math.abs(dy)===g.l||past>480&&Math.abs(dy)>g.f*gap/12);
    /* 빠르기는 최근 .15초 동안 들어온 값의 평균. 브라우저가 잠깐 멈칫한 뒤 한꺼번에 들어온 값은 새로 쓴 것으로 보지 않는다 */
    if(!nu&&gap>90&&g.f>=4)g.b=1;
    g.t=t;g.l=Math.abs(dy);if(nu)g.q=[];g.q.push([t,Math.abs(dy)*Math.min(1,150/gap)]);if(gap>50)g.h=t+150;while(t-g.q[0][0]>150)g.q.shift();g.f=g.q.reduce(function(a,x){return a+x[1]},0)*16/150;
    if(g.b&&t>g.h){g.b=0;g.low=g.f;g.pk=Math.max(g.pk,g.f)}
    if(!nu&&g.used){nu=past>480&&t>g.h&&g.f>g.low*1.7+6||past>(g.q.length<5?900:1700)&&g.f>g.pk*.72;if(past<=480&&g.f>=g.pk)g.pk=g.low=g.f;else if(t>g.h)g.low=Math.min(g.low,g.f)}
    if(nu){if(gap>500||dir!==g.d||g.used)g.acc=0;g.d=dir;g.used=g.free=false;g.pk=g.low=g.f}
    /* 바닥글: 그대로 굴러가고, 올라올 때는 마지막 장면에서 한 번 멈춘다 */
    if(below){if(dir<0&&scrollY+dy<end){e.preventDefault();go2(end);g.used=true;g.s=t}else g.free=true;return}
    if(g.free||nu&&(dir>0?here()===S.length-1:here()===0)){g.free=true;if(dir>0&&scrollY<end)go2(end);return}
    e.preventDefault();if(g.used)return;
    g.acc+=Math.abs(dy);if(g.acc<8||t-g.s<300)return;
    if(step(dir)){g.used=true;g.s=t;g.pk=g.low=g.f;g.acc=0}
  },{passive:false});
  var ks=0;
  addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||$1('dialog[open]'))return;
    var k=e.key,dir=k==='PageDown'||k==='ArrowDown'||k===' '&&!e.shiftKey?1:k==='PageUp'||k==='ArrowUp'||k===' '&&e.shiftKey?-1:0,end=Math.round(sum*vh);
    if(!dir||k===' '&&e.target.closest('button,input,textarea,select'))return;
    if(scrollY>end+1){if(dir<0&&k!=='ArrowUp'){e.preventDefault();go2(end);ks=e.timeStamp}return}
    if(dir>0&&here()===S.length-1){if(scrollY<end)go2(end);if(e.repeat)e.preventDefault();return}
    if(dir<0&&!here())return;
    e.preventDefault();if(e.timeStamp-ks<(e.repeat?620:120))return;ks=e.timeStamp;step(dir)});
  function re(){var c=cur,keep=c>0&&vh&&scrollY<=sum*vh+1;lay();if(keep)go2(land(c));from={p:null,b:1};now={p:null,b:1};cur=-1;wake()}
  var rw=innerWidth,rh=innerHeight;addEventListener('resize',function(){if(innerWidth!==rw||Math.abs(innerHeight-rh)>120){rw=innerWidth;rh=innerHeight;re()}});
  /* 글꼴이 오고 배치가 끝난 다음에 무대를 연다. 글꼴이 늦으면 1.5초 뒤에 먼저 열고, 온 다음 다시 잰다 */
  var begun=0;function begin(){if(begun)return;begun=1;start=performance.now();re();stage.classList.add('rdy');var n=performance.getEntriesByType('navigation')[0],h=location.hash&&d.getElementById(location.hash.slice(1));if(h&&(!n||n.type==='navigate'))scrollTo(0,h.getBoundingClientRect().top+scrollY)}
  lay();
  var ft=d.fonts&&d.fonts.load?Promise.all(['400 16px VNHead','400 16px VNOpen','400 16px Pre','600 16px Pre','400 16px Mont'].map(function(f){return d.fonts.load(f,'?')})):Promise.resolve();
  ft.then(function(){begun?re():begin()},begin);setTimeout(begin,1500);
  /* 문의 단추: 손을 대면 아래로 조금 내려온다 */
  function touch(e,on){e.addEventListener('pointerenter',function(x){if(x.pointerType==='mouse'){hov=1;wake()}});e.addEventListener('pointerleave',function(){hov=0;wake()});e.addEventListener('pointerdown',function(){hov=.35;wake()});e.addEventListener('pointerup',function(){hov=1;wake()});e.addEventListener('focus',function(){if(e.matches(':focus-visible')){hov=1;wake()}});e.addEventListener('blur',function(){hov=0;wake()})}
  cs.forEach(function(c,i){$('a',c).forEach(function(a){if(a.hasAttribute('data-win'))a.addEventListener('click',function(){bx[i+1].style.viewTransitionName='win'})})});touch(go);
  yrA.forEach(function(a,i){function on(e){if(e&&e.pointerType&&e.pointerType!=='mouse')return;hold=i;fill(bx[0],i);show(bx[0],i);name(i);wake()}function off(){if(hold===i){hold=-1;if(hi<H.length)show(bx[0],hi);name(hi);wake()}}a.addEventListener('pointerenter',on);a.addEventListener('pointerleave',off);a.addEventListener('focus',function(){if(a.matches(':focus-visible')){hold=i;fill(bx[0],i);show(bx[0],i);name(i)}});a.addEventListener('blur',off)});
  addEventListener('pageshow',function(e){if(e.persisted)bx.forEach(function(b){b.style.viewTransitionName=''})});
  $1('.hero .bt').addEventListener('click',function(e){e.preventDefault();go2(land(S.indexOf(at(1,1))))});
  /* 글쇠로 옮겨 다닐 때 그 장면까지 간다 */
  sc.forEach(function(c,k){c.addEventListener('focusin',function(e){var n=k>0&&k<=K?1:0,t=at(k,n),b=S[cur];if(!e.target.matches(':focus-visible')||b.k===k&&(k<1||k>K||b.n))return;go2(land(S.indexOf(t)))})});
})();
