/* 점 하나가 홈을 걷는다: 점 → 창 → 다음 질문의 점 → 방 → 세 꼭짓점 → 점 → 문의
   · 지금 어느 장면인지는 스크롤 값만 보고 정한다. 스크롤을 막거나 붙잡지 않는다
   · 장면이 바뀌면 점은 정해진 시간 안에(열림 480 · 닫힘 420 · 점에서 점 360ms, 모두 ease-out) 다음 모양으로 간다
   · 도중에 되돌아가면 그때의 모양에서 바로 되돌아간다 */
(function(){
  var d=document,R=d.documentElement;if(!R.classList.contains('world'))return;
  /* 사진마다 원래 비율을 쓴다: 히어로 네 장, 사례 네 칸(첫 그림과 이어지는 그림들), 이야기 목록 */
  var ARh=[1,1,1,1],ARc=[1.335,1.5,1.5,1.33],ARs=[[1.335,1.564,1.335],[1.5,1.5,1.778],[1.5,1.325,1.555],[1.33,1.555]],ARt=[1.5,1.333,1,1.333];
  var ENV={},TI=0,LAR=[0,1.335,1.5,1.5,1.33],REFIT=null;
  var $=function(q,r){return [].slice.call((r||d).querySelectorAll(q))},$1=function(q,r){return (r||d).querySelector(q)};
  var path=$1('.path'),stage=$1('.stage'),eye=$1('.eye'),sc=$('.sc'),cs=$('.case'),pr=$('.prob li'),tl=$('.tale li a'),wl=$('.way li'),rd=$1('.rd path'),go=$1('.go'),hdE=$1('.hd'),lapP=$1('.lap .p'),lapT=$1('.lap span'),yrA=$('.yr a'),yr2=$1('.yr2');
  /* 창에 차례로 열리는 그림. 첫 그림의 설명은 문서에 있다 */
  var first=['town_map_sq','tax_box','pet_wall','ball_lid'],more=[[['town_leaf','Leaflet divided into five colours'],['town_gate','Nameplate at the Bonghwangjae gate']],[['tax_play','Board with four tokens and a die'],['tax_58','Square 58: back to the start']],[['pet_dn','Dog guidebook'],['pet_acryl','Acrylic sign on the reception desk']],[['ball_set','12-ball and 3-ball boxes']]];
  /* 첫 화면: 넷이 한 번씩 열리고 마을스테이에서 멈춘다 */
  var H=[['h_pet_sq','Petpermint','Meritz Fire & Marine'],['h_tax_sq','Tax Trip on a Slide','National Tax Service'],['h_ball_sq','BallSight Pro 6000','Mtelli'],['town_map_sq','Maeul Stay','Puzzle Lab']],hi=0;
  var cap=cs.map(function(c,i){return [$1('figcaption',c).textContent].concat(more[i].map(function(m){return m[1]}))}),capE=cs.map(function(c){return $1('figcaption',c)});
  function box(list,size){var b=d.createElement('div');b.className='bx';list.forEach(function(n,k){var i=new Image();i.alt='';i.decoding='async';i.sizes=size;i.n=n;if(k)i.className='pre';b.appendChild(i)});eye.appendChild(b);return b}
  var bx=[box(H.map(function(h){return h[0]}),'(max-width:767px) 110vw, 66vw')].concat(cs.map(function(c,i){return box([first[i]].concat(more[i].map(function(m){return m[0]})),'(max-width:767px) 100vw, 66vw')}),[box(tl.map(function(a){return a.dataset.im}),'42vw')]),blk=eye.appendChild(d.createElement('b'));
  /* 그림은 그 장면이 가까워지면 받는다. 휴대폰에서 처음에 받는 양을 줄인다 */
  function fill(b,m){b&&b.childNodes.forEach(function(i,k){if(i.n&&!(k>m)){var u='/img/'+i.n;i.srcset=u+'-640.webp 640w, '+u+'-1000.webp 1000w, '+u+'-1400.webp 1400w, '+u+'-2000.webp 2000w';i.src=u+'-1000.webp';i.n=''}})}
  fill(bx[0],0);
  function show(b,g){b.childNodes.forEach(function(x,k){x.classList.toggle('pre',k>g)})}
  function name(n){yrA.forEach(function(a,i){if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});yr2.textContent=H[n][1]+' '+H[n][2]}
  name(0);

  /* 장면표. len은 머무는 스크롤 길이(화면 높이의 배수) */
  var S=[{k:0,n:0,len:.55}],sum=0;
  cs.forEach(function(c,i){S.push({k:i+1,n:0,len:.62});bx[i+1].childNodes.forEach(function(x,n){S.push({k:i+1,n:n+1,len:n?.52:.62})})});
  [0,1,2].forEach(function(n){S.push({k:5,n:n,len:n<2?.45:.6})});[0,1,2,3].forEach(function(n){S.push({k:6,n:n,len:n<3?.36:.6})});
  S.push({k:7,n:0,len:.75},{k:8,n:0,len:.8},{k:9,n:0,len:.35});
  S.forEach(function(s){s.at=sum;sum+=s.len});
  var at=function(k,n){for(var i=0;i<S.length;i++)if(S[i].k===k&&S[i].n===n)return S[i]};

  var vw,vh,hd,small,mid,G={},ASC=1950,DSC=494;
  function dot(sp){var f=parseFloat(getComputedStyle(sp).fontSize)/2048,r=sp.getBoundingClientRect(),o=stage.getBoundingClientRect(),base=r.top+(r.height-(ASC+DSC)*f)/2+ASC*f-o.top;return {cx:r.left-o.left+527*f,top:base-355.7*f,w:480*f,base:base,f:f*2048}}
  /* 모양은 늘 여섯 점: 위 셋, 아래 셋. 아래 두 귀가 위에 붙으면 V, 내려오면 네모라서 사이의 모양도 늘 좌우가 같은 V다 */
  function triH(cx,y,w,h){return [cx-w/2,y,cx,y,cx+w/2,y,cx+w/2,y,cx,y+h,cx-w/2,y]}
  function tri(cx,y,w,dy){return triH(cx,y,w,w*.866+(dy||0))}
  /* 히어로 V 창: 지금 보이는 사진의 비율에 맞춰 크기를 다시 잡는다 */
  function heroFit(k){
    var e=ENV,small=e.small,mid=e.mid,vw=e.vw,vh=e.vh,hd=e.hd,m=e.m,o=e.o,sm=small||mid;
    var q=dot($1('.hero .q')),lo=$1('.hero .lo').getBoundingClientRect(),y=sm?q.base+q.f*.24:hd,bot=small?lo.top-o-22:vh-36;
    var ar=ARh[k===undefined?hi:k]||1.333,avail=Math.max(120,bot-y),hw=Math.min(small?vw:mid?vw*.8:vw*.66,avail*ar/1.1548),cx;
    var qr=0;
    if(!sm){var hr0=d.createRange();hr0.selectNodeContents($1('.hero .Q'));[].forEach.call(hr0.getClientRects(),function(r){if(r.width>4){qr=Math.max(qr,r.right);hw=Math.min(hw,vw-r.right-28+Math.max(0,r.top-o-y)*.5774)}})}
    cx=vw-hw/2;var hb=hw*1.1548/ar;
    /* 오른쪽 아래 대표 사례 목록과 겹치지 않게, 좁은 화면에서는 삼각형을 왼쪽으로 조금 물린다 */
    var yr=$1('.yr');
    if(!sm&&yr&&getComputedStyle(yr).display!=='none'){var rr=yr.getBoundingClientRect();if(rr.height){cx=Math.min(cx,rr.left-18-(hw/2)*Math.max(0,1-(rr.top-o-y)/hb))}if(qr)cx=Math.max(cx,qr+24+hw/2)}
    G.home=tri(q.cx,q.top,q.w);G.hero=[cx,y,hw,hb];
    px(bx[0],{left:cx-hw*.5774,top:y,width:hw*1.1548,height:hb});
    if(small)px(yr2,{top:Math.round(y+hb+10),left:m});
  }
  /* 이야기 오른쪽 V 창: 고른 이야기의 사진 비율에 맞춰 크기를 다시 잡는다 */
  function taleFit(k){
    var e=ENV,small=e.small,mid=e.mid,vw=e.vw,vh=e.vh,hd=e.hd,m=e.m,o=e.o;
    var tq=dot($1('.tale .q')),ul=$1('.tale ul');G.tw=!small;if(!small)ul.style.setProperty('--lw',(vw-2*m)+'px');
    if(small){G.tale=[tq.cx,tq.top,tq.w];return}
    var ar=ARt[k===undefined?TI:k]||1.333,hr=$1('.tale .Q').getBoundingClientRect(),rg=d.createRange();rg.selectNodeContents($1('.tale .Q'));
    var tr=rg.getBoundingClientRect().right,ty0=hd+vh*.02,avail=ul.getBoundingClientRect().top-o-28-ty0,tw0=Math.min(vw*.4,avail*ar/1.1548,vw-m-tr-20),th=tw0*1.1548/ar;
    G.tale=[vw-m-tw0/2,ty0,tw0,th];px(bx[5],{left:vw-m-tw0/2-tw0*.5774,top:ty0,width:tw0*1.1548,height:th});
  }
  function rec(x,y,w,h,l){l=l||0;return [x,y,x+w/2,y,x+w,y,x+w,y+h-l,x+w/2,y+h,x,y+h-l]}
  function px(e,o){for(var k in o)e.style[k]=typeof o[k]==='number'?o[k].toFixed(1)+'px':o[k]}
  function lay(){
    vw=stage.clientWidth;vh=stage.clientHeight;small=vw<768;mid=!small&&(vw<1000||vw/vh<1.1);hd=small?64:72;var m=parseFloat(getComputedStyle($1('.hd')).paddingLeft);
    path.style.height=(sum+1)*vh+'px';
    stage.classList.add('ms');
    /* 첫 화면: 물음표의 점이 화면만 한 V가 되어 오른쪽 끝에 붙는다. 좁은 화면은 질문과 답 사이 */
    var o=stage.getBoundingClientRect().top,sm=small||mid;ENV={small:small,mid:mid,vw:vw,vh:vh,hd:hd,m:m,o:o};
    LAR=[0].concat(ARc.slice());heroFit();
    /* 네 사례: 4:3 창이 화면 끝에 붙고, 질문은 줄어들며 창 옆 글 칸 맨 위로 간다 */
    var qa=parseFloat(getComputedStyle($1('.case h3')).fontSize),qb=small?Math.min(vw*.074,36):mid?Math.min(vw*.05,46):Math.min(vw*.0335,56,vh*.058);
    var gp=Math.max(36,vw*.034),wh0=sm?Math.min(vw*.75,vh*(small?.36:.46)):Math.min(vw*.495,vh-hd-66),kb=qb/qa,GC=[],mx=sm?(small?vw:vw-2*m):vw*.76-gp-m;
    /* 줄어든 질문은 네 사례가 같은 크기다. 가장 넓은 사진 옆의 글 칸에도 들어가는 크기로 맞춘다 */
    cs.forEach(function(c,i){
      var W=0;ARs[i].concat(ARc[i]).forEach(function(r){W=Math.max(W,Math.min(wh0*r,mx))});
      kb=Math.min(kb,(sm?vw-2*m:vw-W-gp-m)/$1('.qs h3',c).getBoundingClientRect().width);
      if(sm)$1('.an',c).style.width=(vw-2*m)+'px';
    });
    /* 사진 비율마다 창의 너비·높이를 정한다. 두루마리 너비 limit 안에서 비율대로 */
    cs.forEach(function(c,i){
      var ar=ARc[i],qs=$1('.qs',c),h=$1('h3',c).offsetHeight*kb,ya=hd+(vh-hd-(qs.offsetHeight))*.46,an=$1('.an',c).offsetHeight;
      var maxW=mx,ymin=(small?4:18),room=sm?vh-(hd+ymin)-h-(small?14:22)-(small?42:56)-an-10:wh0;
      var Hm=Math.max(120,Math.min(wh0,room)),W,H;
      if(sm){H=Hm;W=H*ar;if(W>maxW){W=maxW;H=W/ar}}else{H=Hm;W=H*ar;if(W>maxW){W=maxW;H=W/ar}}
      var aw=sm?vw-2*m:vw-W-gp-m;
      GC.push({ar:ar,h:h,ya:ya,aw:aw,maxW:maxW,Hm:Hm,fl:i%2&&!sm});
    });
    /* 좁은 화면은 사진마다 크기가 달라지지 않게 네 사례가 모두 같은 창을 쓴다(원래 비율은 안에서 맞춘다) */
    var FRH=GC.reduce(function(a,g){return Math.min(a,g.Hm)},1e4);
    /* 넓은 화면: 사진마다 크기를 달리하지 않고 화면 높이에 맞는 한 크기 창을 쓴다(남는 쪽은 가운데 맞춰 크롭) */
    var DWu=sm?0:Math.max(300,vw-gp-m-Math.max(300,vw*.24)),DHu=sm?0:Math.max(200,vh-hd-44);
    REFIT=function(i,ar){
      var g=GC[i],Hm=g.Hm,W,H;
      if(sm){H=FRH;W=g.maxW}else{W=DWu;H=DHu}
      var aw=sm?vw-2*m:vw-W-gp-m;g.aw=aw;g.ar=ar;
      var fl=g.fl,yb=sm?hd+(small?4:18):hd+vh*.022,wy=sm?yb+g.h+(small?14:22):hd,wx=fl?vw-W:0,ax=sm||fl?m:W+gp,ay=sm?wy+H+(small?42:56):yb+g.h+vh*.026,c=cs[i];
      c.style.setProperty('--wx',wx+'px');c.style.setProperty('--wy',wy+'px');c.style.setProperty('--ww',W+'px');c.style.setProperty('--wh',H+'px');c.style.setProperty('--ax',ax+'px');c.style.setProperty('--aw',aw+'px');c.style.setProperty('--ay',ay+'px');c.style.setProperty('--xb',(ax-m)+'px');c.style.setProperty('--yb',yb+'px');$1('.an',c).style.width=aw+'px';c.style.setProperty('--ah',sm?'auto':(wy+H-ay)+'px');
      G.b[i]=[wx,wy,W,H];px(bx[i+1],{left:wx,top:wy,width:W,height:H});
    };
    G.a=[];G.b=[];
    GC.forEach(function(g,i){
      var c=cs[i],t=dot($1('.q',c));
      REFIT(i,g.ar);
      c.style.setProperty('--ya',g.ya+'px');c.style.setProperty('--kb',kb);
      G.a.push([t.cx,t.top+g.ya,t.w]);
    });
    /* 한 바퀴: 방이 세 꼭짓점으로 모인다 */
    var tw=small?Math.min(vw*.5,vh*.27):mid?vw*.44:Math.min(vw*.31,(vh-hd)*.54),th=tw*.866,tx=small?vw/2:mid?vw*.5:vw*.6,ty=small?vh*.6-th/2-6:mid?vh*.56-th/2:hd+(vh-hd-th)/2+10,lh=parseFloat(getComputedStyle(wl[0]).lineHeight),lu=Math.max(wl[0].offsetHeight,wl[1].offsetHeight);
    /* 좁은 화면: 글 아래에 남는 높이만큼만 쓴다 */
    if(small||mid){var tb=$1('.way .tx').getBoundingClientRect().bottom-o,up=lu+(small?24:64),rm=vh-14-(small?lh*2+32:70)-(tb+up);if(rm<th){th=rm;tw=th/.866}ty=tb+up+Math.max(0,(rm-th)*.4)}
    G.way=[tx,ty,tw];$1('.way').style.cssText='--ty:'+(ty-lu-22)+'px;--th:'+(th+lu+22)+'px';
    var g=small?12:18;rd.setAttribute('d','M'+(tx-tw/2-g*1.73)+' '+(ty-g)+'H'+(tx+tw/2+g*1.73)+'L'+tx+' '+(ty+th+g*2)+'Z');
    px(wl[0],{left:small?m:tx-tw/2-g*1.73,top:ty-lu-22-(small?0:g)});px(wl[1],{left:small?vw/2+4:tx+tw/2-(mid?60:20),top:ty-lu-22-(small?0:g)});px(wl[2],{left:small?tx-30:tx+70,top:small?ty+th+g*2+8:ty+th-lh*1.5});
    var wq=dot($1('.who .q'));G.who=[wq.cx,wq.top,wq.w];
    /* 이야기: 오른쪽 위 V 창에 고른 글의 그림이 열린다. 좁은 화면은 점으로 남는다 */
    taleFit(TI);
    /* 문의: 마지막 물음표의 점이 단추가 된다 */
    q=dot($1('.ct .q'));lo=$1('.ct .lo').getBoundingClientRect();y=q.base+q.f*.2;bot=small||mid?lo.top-o-24:vh-40;hw=Math.min((bot-y)/.866,small?vw*.8:mid?vw*.6:vw*.44);cx=Math.min(q.cx,vw-m-hw/2);
    G.ct=[cx,y,hw];px(go,{left:cx-hw/2,top:y,width:hw,height:hw*.866});
    stage.classList.remove('ms');
    /* 주소가 가리키는 곳. 사례는 창이 열린 때로 간다 */
    [['work',at(1,1).at,at(5,0).at],['town',at(1,1).at],['tax',at(2,1).at],['pet',at(3,1).at],['ball',at(4,1).at],['approach',at(6,0).at,at(7,0).at],['about',at(7,0).at,at(8,0).at],['stories',at(8,0).at,at(9,0).at],['contact',at(9,0).at,sum+1],['top',0,.4]].forEach(function(t){var e=d.getElementById(t[0]);px(e,{top:(t[1]?t[1]+.06:0)*vh,height:t[2]?(t[2]-t[1]-.06)*vh:1})});
  }
  ['top','work','town','tax','pet','ball','approach','about','stories','contact'].forEach(function(n){var o=d.getElementById(n),m=d.createElement('span');o.removeAttribute('id');m.id=n;m.className='mk';path.appendChild(m)});

  var hov=0,hv=0;
  function target(s,p){
    var i=s.k-1,dy=(.5-p)*vh*.07;
    if(s.k===0)return {p:triH(G.hero[0],G.hero[1],G.hero[2],G.hero[3]),b:0,im:0};
    if(s.k<5)return s.n?{p:rec.apply(0,G.b[i].concat(G.b[i][3]*.1*hv)),b:0,im:s.k}:{p:tri(G.a[i][0],G.a[i][1]+dy,G.a[i][2]),b:1};
    if(s.k===5)return {p:rec(-2,-2,vw+4,vh+4),b:1};
    if(s.k===6)return {p:tri.apply(0,G.way),b:1};
    if(s.k===7)return {p:tri.apply(0,G.who),b:1};
    if(s.k===8){var tp=triH(G.tale[0],G.tale[1],G.tale[2],G.tale[3]||G.tale[2]*.866);return G.tw?{p:tp,b:0,im:5}:{p:tp,b:1}}
    return {p:tri(G.ct[0],G.ct[1],G.ct[2],G.ct[2]*.05*hv),b:1};
  }
  var mix=function(a,b,t){return a+(b-a)*t},cl=function(t){return t<0?0:t>1?1:t},out=function(t){return 1-Math.pow(1-t,2.8)};
  var cur=-1,from,now={p:null,b:1},t0=0,dur=480,im=0,run=0,start=performance.now(),opened=false;
  function lap(s){var a=at(1,0).at,b=at(5,0).at,c=at(6,3).at,e=at(7,0).at;return s<a?s/a:s<b?1+(s-a)/(b-a):s<c?2+(s-b)/(c-b):s<e?3:Math.min(1,(s-e)/(sum-e))}
  function set(i,t){
    var a=S[cur]||{k:-1},b=S[i];cur=i;from={p:now.p&&now.p.slice(),b:now.b};t0=t;
    if(b.k>0&&b.k<5){fill(bx[b.k]);if(REFIT){var ar2=ARs[b.k-1][Math.min(b.n-1,ARs[b.k-1].length-1)];if(ar2!==LAR[b.k]){LAR[b.k]=ar2;REFIT(b.k-1,ar2)}}}if(late)fill(bx[b.k>5?5:b.k<4?b.k+1:0],b.k>6?9:b.k===6?-1:0);
    var A=target(b,.5);dur=a.k<0?1:A.b&&a.k!==5&&b.k!==5?(a.k===b.k||now.b<1?420:360):b.k===5||a.k===5?500:480;
    if(!A.b){im=A.im;bx.forEach(function(x,n){x.classList.toggle('v',n===im)})}
    sc.forEach(function(e,n){e.classList.toggle('pre',n>b.k);e.classList.toggle('on',n===b.k);e.classList.toggle('post',n<b.k)});
    cs.forEach(function(c,n){var op=n+1<b.k||(n+1===b.k&&b.n>0);c.classList.toggle('mv',n+1===b.k&&a.k===b.k);c.classList.toggle('open',op);
      var g=n+1<b.k?bx[n+1].childNodes.length-1:n+1===b.k?Math.max(0,b.n-1):0;show(bx[n+1],g);if(n+1===b.k)capE[n].textContent=cap[n][g]});
    pr.forEach(function(l,n){l.classList.toggle('now',b.k===5&&n===b.n);l.classList.toggle('was',b.k>5||b.k===5&&n<b.n)});
    if(b.k===6||a.k===6){wl.forEach(function(l,n){l.classList.toggle('now',n===(b.k===6?b.n%3:0))});rd.style.strokeDashoffset=b.k===6?3-b.n:b.k<6?3:0}
    var w=b.k===0||b.k===6?'SELF':b.k===5?'EGO':'TO';if(lapT.textContent!==w)lapT.textContent=w;
  }
  function frame(t){
    var s=Math.max(0,Math.min(sum,scrollY/vh)),i=S.length-1;while(i&&S[i].at>s)i--;
    if(i!==cur)set(i,t);
    var b=S[i],p=Math.min(1,(s-b.at)/b.len),T=target(b,p),e=out(cl((t-t0)/dur)),busy=t-t0<dur;
    if(b.k>0&&b.k<5){if(!b.n)cs[b.k-1].style.setProperty('--dy',((.5-p)*vh*.07).toFixed(1)+'px');else{var c0=at(b.k,1),l=bx[b.k].childNodes.length,q=(s-c0.at)/(S[S.indexOf(c0)+l-1].at+S[S.indexOf(c0)+l-1].len-c0.at);bx[b.k].childNodes.forEach(function(x){x.style.transform='translateY('+((.5-q)*2.6).toFixed(2)+'%)'})}}
    /* 처음 한 번: 물음표 아래 있던 점이 내려와 첫 창이 된다 */
    if(!opened){if(i||s>.03){opened=true;if(i)turn();else setTimeout(turn,1020)}else{var u=(t-start-380)/480;if(u>=1){opened=true;fill(bx[0],1);setTimeout(turn,1020)}else{from={p:G.home,b:1};e=u<0?0:out(u)}busy=true}}
    if(from.p){now.p=T.p.map(function(v,n){return mix(from.p[n],v,e)});now.b=from.b===T.b?T.b:T.b?(e<.45?from.b:mix(from.b,1,(e-.45)/.55)):Math.max(0,mix(from.b,0,Math.min(1,e*1.35)))}else now=T;
    /* 무대가 끝나 바닥글이 올라오면 머리말도 같이 올라간다 */
    var up=Math.max(0,scrollY-sum*vh);hdE.style.transform=up?'translateY('+-up.toFixed(1)+'px)':'';
    var g=hov-hv;if(Math.abs(g)>.004){hv+=g*.22;busy=true}else hv=hov;
    var a=now.p;eye.style.clipPath='polygon('+[0,2,4,6,8,10].map(function(n){return a[n].toFixed(1)+'px '+a[n+1].toFixed(1)+'px'}).join(',')+')';blk.style.opacity=now.b.toFixed(3);
    lapP.style.strokeDashoffset=(3-lap(s)).toFixed(3);
    if(busy)requestAnimationFrame(frame);else run=0;
  }
  /* 한 장이 1.5초씩 머문다. 스스로 움직이는 시간은 창이 열릴 때부터 5초 안에 끝난다. 스크롤을 시작하면 바로 마지막 그림으로 둔다
     그림은 앞 그림이 보이는 동안 하나씩 받는다. 이름을 손으로 가리키면 거기서 멈춰 그 작업을 보여 준다 */
  var hold=-1;
  function turn(){var last=H.length-1;if(hi>=last)return;
    if(hold>=0)return setTimeout(turn,180);
    var nx=cur>0?last:hi+1;fill(bx[0],nx);
    if(!bx[0].childNodes[nx].complete&&cur<1)return setTimeout(turn,250);
    hi=nx;show(bx[0],hi);name(hi);heroFit();wake();if(hi<last){fill(bx[0],hi+1);setTimeout(turn,1500)}}
  function wake(){if(!run){run=1;requestAnimationFrame(frame)}}
  var late=0;addEventListener('load',function(){setTimeout(function(){late=1;var b=S[cur]||S[0];if(b.k!==undefined)fill(bx[b.k>5?5:b.k<4?b.k+1:0],b.k>6?9:b.k===6?-1:0)},700)});
  addEventListener('scroll',wake,{passive:true});
  function re(){lay();from={p:null,b:1};now={p:null,b:1};var c=cur;cur=-1;wake()}
  var rw=innerWidth,rh=innerHeight;addEventListener('resize',function(){if(innerWidth!==rw||Math.abs(innerHeight-rh)>120){rw=innerWidth;rh=innerHeight;re()}});
  /* 글꼴이 오고 배치가 끝난 다음에 무대를 연다. 글꼴이 늦으면 1.5초 뒤에 먼저 열고, 온 다음 다시 잰다 */
  var begun=0;function begin(){if(begun)return;begun=1;start=performance.now();re();stage.classList.add('rdy');var n=performance.getEntriesByType('navigation')[0],h=location.hash&&d.getElementById(location.hash.slice(1));if(h&&(!n||n.type==='navigate'))scrollTo(0,h.getBoundingClientRect().top+scrollY)}
  lay();
  var ft=d.fonts&&d.fonts.load?Promise.all(['400 16px VNHead','400 16px VNOpen','400 16px Pre','600 16px Pre','400 16px Mont'].map(function(f){return d.fonts.load(f,'?')})):Promise.resolve();
  ft.then(function(){begun?re():begin()},begin);setTimeout(begin,1500);
  /* 창과 문의 단추: 손을 대면 아래가 V로 열린다 */
  function touch(e,on){e.addEventListener('pointerenter',function(x){if(x.pointerType==='mouse'){hov=1;wake()}});e.addEventListener('pointerleave',function(){hov=0;wake()});e.addEventListener('pointerdown',function(){hov=.35;wake()});e.addEventListener('pointerup',function(){hov=1;wake()});e.addEventListener('focus',function(){if(e.matches(':focus-visible')){hov=1;wake()}});e.addEventListener('blur',function(){hov=0;wake()})}
  cs.forEach(function(c,i){$('a',c).forEach(function(a){touch(a);if(a.hasAttribute('data-win'))a.addEventListener('click',function(){bx[i+1].style.viewTransitionName='win'})})});touch(go);
  tl.forEach(function(a,i){function on(){if(TI!==i){TI=i;taleFit(i)}show(bx[5],i);wake()}a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on()});a.addEventListener('focus',on)});
  yrA.forEach(function(a,i){function on(e){if(e&&e.pointerType&&e.pointerType!=='mouse')return;hold=i;fill(bx[0],i);show(bx[0],i);name(i);heroFit(i);wake()}function off(){if(hold===i){hold=-1;if(hi<H.length)show(bx[0],hi);name(hi);heroFit();wake()}}a.addEventListener('pointerenter',on);a.addEventListener('pointerleave',off);a.addEventListener('focus',function(){if(a.matches(':focus-visible')){hold=i;fill(bx[0],i);show(bx[0],i);name(i)}});a.addEventListener('blur',off)});
  addEventListener('pageshow',function(e){if(e.persisted)bx.forEach(function(b){b.style.viewTransitionName=''})});
  $1('.hero .bt').addEventListener('click',function(e){e.preventDefault();scrollTo({top:(at(1,1).at+.06)*vh,behavior:'smooth'})});
  /* 글쇠로 옮겨 다닐 때 그 장면까지 간다 */
  sc.forEach(function(c,k){c.addEventListener('focusin',function(e){var n=k>0&&k<5?1:k===5?2:k===6?3:0,t=at(k,n),b=S[cur];if(!e.target.matches(':focus-visible')||b.k===k&&(k<1||k>4||b.n))return;scrollTo(0,(t.at+(t.at?.06:0))*vh)})});
})();
