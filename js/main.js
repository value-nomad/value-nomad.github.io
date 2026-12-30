(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,body=document.body;
var hero=$('.hero'),stage=$('.stage'),say=$('.say'),who=$('.who'),told=$('#told'),cap=$('#cap'),hold=$('#hold'),names=$$('.names button[data-b]'),yr=$('#yr'),T=[],auto=!still,now='town',cur='';

/* 사진: a 비율, o 온전히 보여야 하는 곳(왼, 위, 오른, 아래), m 로고가 내려앉을 두 점, q 상자 앞면의 네 모서리(왼위부터 시계 방향), bg 사진 바탕의 세로 색(화면 바탕을 이 색으로 이어 칠하고 사진은 오른쪽 끝까지 붙인다), f 가장자리를 바탕색에 녹이는 폭(왼, 위, 오른, 아래) */
var P={
gate:{a:2000/1333,o:[0,0,1,1],edge:1},
wall:{a:1872/1248,o:[0,0,1,1],m:[[.1195,.4388],[.3665,.4388]],edge:1},
box:{a:1872/1248,o:[.105,.17,.955,.86],q:[[.1301,.20479],[.69448,.19731],[.69653,.7938],[.1357,.83396]],
  bg:['#b7b9c0','#bbbdc4','#bebfc6','#c1c3ca','#c3c5cc','#c2c4ca','#c0c2c8','#bdbfc5','#c0c2c9','#c9cad1','#cdced4','#d6d7dd','#d6d7dc']},
line:{a:1792/1152,o:[.24,.03,.67,.995],m:[[.3258,.5314],[.3728,.468]]},
app:{a:2000/1286,o:[.065,.2,.96,.86],m:[[.0698,.4417],[.1855,.4417]]},
set:{a:1872/1248,f:[.09,.06,.03,.045],o:[.105,.09,.885,.965],q:[[.12073,.25685],[.48087,.15736],[.7379,.678],[.24927,.94113]],
  bg:['#cac7c9','#d0cccf','#d5d1d4','#d8d4d7','#d9d6d9','#d9d5d7','#d9d5d8','#d9d6d9','#d9d5d7','#d9d6d8','#d8d4d6','#d7d3d5','#d8d4d5']},
pack:{a:2000/1293,f:[.05,.05,.04,.045],o:[.06,.07,.935,.97],m:[[.3035,.7626],[.4151,.8486]],bg:['#fff','#fff']},
jujube:{a:2000/1055,f:[.035,.08,.03,.11],o:[.035,.09,.965,.88],m:[[.17425,.719],[.17485,.7972]],
  bg:['#dddddc','#dbdbda','#dbdad9','#dcdbd9','#dededc','#e1e1df','#e6e6e4','#eeeeee','#eeeeee','#e4e4e4','#e2e2e2']}};
/* 브랜드: t 들은 말, c 모양과 장면의 한 줄, full 모양이 다 되는 때, land 사진으로 가는 때, gone 로고가 사라지는 때, stay 사진마다 머무는 때(ms) */
var B={
town:{t:'마을 전체가 호텔 하나',c:['여행은 대개 ‘머무르다’에서 끝납니다. 이 마을은 ‘삶이 되다’까지 적어 두었습니다.','호텔이 마을이니, 로고도 숙소 하나의 것일 수는 없었습니다.','봉황재의 문패입니다. 손님은 이 문 안에서 자고, 호텔의 나머지는 문밖에 있습니다.'],full:2900,land:5900,p:['gate'],stay:[3800]},
pet:{t:'반려동물과 오래오래 함께',c:['사람은 스무 살이 되면 집을 떠날 궁리를 합니다. 개와 고양이는 떠날 생각이 없습니다.','동물병원에서 보험 약관을 읽는 사람은 없습니다. 얼굴과 숫자부터 크게 놓았습니다.'],full:2500,land:3900,gone:1000,p:['wall'],stay:[3600],m:[[0,.5],[1,.5]]},
ball:{t:'겉은 같아도 속이 다른 공',c:['골프공은 생김새로 고를 수 없습니다. 하얗고 둥근 것까지는 다들 똑같습니다.','가게에서 공을 갈라 볼 수는 없으니, 상자에 속을 들여다볼 구멍을 그렸습니다.'],full:3250,land:5000,gone:720,p:['box'],stay:[3800]},
tax:{t:'눈에 안 보이는 세금의 쓸모',c:['세금으로 학교를 지으면 로켓을 타고, 쓰레기를 함부로 버리면 미끄럼틀을 탑니다.','세금을 내 보기도 전에 세금으로 놀아 본 아이들이 생겼습니다.'],full:5300,land:5800,gone:900,p:['set'],stay:[3600]},
ieum:{t:'이어 가는 공동체',c:['펜을 한 번도 떼지 않고 쓴 이름입니다. 이어진다는 말은 그렇게 쓰는 편이 정확합니다.','두 사람이 꽃을 주고받는 동안, 그 선은 둘을 지나 포스터 밖까지 이어집니다.'],full:2850,land:4700,gone:620,p:['line'],stay:[3600],m:[[.4059,.64],[.5141,.64]]},
kids:{t:'아이들의 무한한 가능성',c:['가능성은 열어 보기 전까지 모르는 것입니다. 로고를 선물 상자에서 꺼낸 이유입니다.','아이들은 선물만큼이나 포장지를 좋아합니다. 그 포장지까지 K로 만들었습니다.'],full:2700,land:3900,gone:900,p:['pack'],stay:[3600],m:[[.4361,.4978],[.8767,.4978]]},
sloker:{t:'술과 취향을 나누는 사람들',c:['좋은 술을 마신 사람은 말이 많아집니다. 로고에는 그 수다가 들어 있습니다.','라벨을 찍으면 술 이름이 나오고, 그 아래로 먼저 마신 사람들의 이야기가 이어집니다.'],full:1250,land:3100,gone:1000,p:['app'],stay:[3600],m:[[0,.5],[1,.5]]},
dure:{t:'자연과 벗하며 사는 사람들',c:['산과 땅과 물은 농부가 고를 수 없습니다. 두레농장은 그 셋을 벗이라고 부릅니다.','대추를 사는 사람은 산을 볼 일이 없습니다. 그래서 산을 상자에 그려 보냅니다.'],full:3000,land:4300,gone:640,p:['jujube'],stay:[3600],m:[[.505,.015],[.505,.985]]}};
/* 영문판에서 쓰는 말 */
var en=document.documentElement.lang==='en',E={"town": {"t": "The whole village as one hotel", "c": ["Most trips end at “Stay”. This village wrote its list all the way to “Become Life”.", "With the whole village as the hotel, the logo could not belong to one guesthouse.", "Guests sleep behind this gate at Bonghwangjae. The rest of the hotel is outside it."]}, "pet": {"t": "A long, long life with your pet", "c": ["At twenty, people start planning to leave home. Dogs and cats have no such plans.", "Nobody reads policy terms at the vet’s. The faces and the number come first, and they are large."]}, "ball": {"t": "Alike outside, different inside", "c": ["You cannot choose a golf ball by its looks. They are all white, and they are all round.", "A shop will not let you cut one open, so we drew a hole on the box to look through."]}, "tax": {"t": "What taxes do, out of sight", "c": ["Taxes build a school and you ride the rocket. Drop some litter and you take the slide.", "There are now children who have played with taxes before ever paying any."]}, "ieum": {"t": "A community that carries on", "c": ["The name is written without lifting the pen once. For a word that means joining, it seemed the accurate way.", "While two people hand flowers to each other, the line runs past them and off the poster."]}, "kids": {"t": "The boundless potential of children", "c": ["Nobody knows what potential holds until it is opened. That is why the logo came out of a gift box.", "Children like the wrapping nearly as much as the gift. We made a K out of the wrapping too."]}, "sloker": {"t": "People sharing drinks and tastes", "c": ["People who have had a good drink start talking. That chatter went into the logo.", "Photograph a label and its name comes up. Below it is what earlier drinkers had to say."]}, "dure": {"t": "People who call nature a friend", "c": ["A farmer does not get to choose the mountain, the soil or the water. Dure Farm calls all three friends.", "People who buy jujubes have little occasion to see a mountain. So we drew one on the box."]}};
if(en)Object.keys(E).forEach(function(k){B[k].t=E[k].t;B[k].c=E[k].c});
var order=Object.keys(B);
function clear(){T.forEach(clearTimeout);T=[];R++}
/* 0에서 1까지: 장면이 바뀌면 멈춘다 */
var R=0;
function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function run(ms,f){var id=R,t0=0;requestAnimationFrame(function k(n){if(id!==R)return;t0=t0||n;var x=Math.min(1,(n-t0)/ms);f(x);if(x<1)requestAnimationFrame(k)})}
function at(ms,f){T.push(setTimeout(f,ms))}
function wide(){return innerWidth>900}
function load(k){var e=$('.ph[data-k='+k+']');if(!e.src){e.sizes=e.dataset.sizes;e.srcset=e.dataset.srcset;e.src=e.dataset.src}return e}

/* 사진을 놓는다. 글과 겹치지 않는 빈 곳에 물건이 온전히 들어가는 가장 큰 크기를 고른다 */
function place(k){
  var p=P[k],e=load(k),h=hero.getBoundingClientRect(),s=say.getBoundingClientRect(),w=who.getBoundingClientRect(),W=h.width,H=h.height,E=wide()&&(p.edge||p.bg),o=p.bg&&E?[p.o[0],p.o[1],1,p.o[3]]:p.o,ow=o[2]-o[0],oh=(o[3]-o[1])/p.a,r,n;
  {
    var m=wide()?W*.034:12,top=wide()?84:70,end=p.edge||E?W:W-m,best=null;
    var Q=wide()?[[W*.36,s.top-h.top-26],[s.right-h.left+48,w.top-h.top-26]]:[[p.edge?0:12,s.top-h.top-22]];
    Q.forEach(function(q){var bw=end-q[0],bh=q[1]-top,k=Math.min(bw/ow,bh/oh);if(!best||k>best.n)best={n:k,x:q[0],bw:bw,bh:bh}});
    n=best.n;var gx=best.bw-ow*n,gy=best.bh-oh*n;
    r={w:n,l:best.x+(E?gx:gx*.5)-o[0]*n,t:top+gy*.5-o[1]*n/p.a};
  }
  /* 좁은 화면: 사진이 오른쪽 끝에 조금 못 미치면 끝에 붙인다 */
  if(p.f&&!p.bg&&!wide()&&r.l+r.w<W&&(1-o[2])*r.w>8)r.l=W-r.w;
  r.h=r.w/p.a;var g=stage.getBoundingClientRect(),f=p.edge?0:p.f||[.09,.09,.05,.14],q=function(v){return (v*100).toFixed(1)+'%'},c=e.style;
  /* 사진 끝이 화면 안에 들어오는 쪽만 녹인다 */
  c.setProperty('--l',f&&r.l>0?q(f[0]):'0%');c.setProperty('--t',f&&r.t>0?q(f[1]):'0%');c.setProperty('--r',f&&r.l+r.w<W-1?q(1-f[2]):'100%');
  c.setProperty('--b',f&&r.t+r.h<H?q(1-f[3]):'100%');c.setProperty('--e',f&&f[4]&&r.t+r.h<H?q(1-f[4]):'100%');
  if(p.bg)stage.style.setProperty('--bg','linear-gradient('+p.bg.map(function(v,i){return v+' '+(r.t+(i+.5)/p.bg.length*r.h).toFixed(1)+'px'}).join(',')+')');
  r.l-=g.left-h.left;r.t-=g.top-h.top;c.width=r.w+'px';c.height=r.h+'px';c.left=r.l+'px';c.top=r.t+'px';return r;
}
/* 로고를 사진 속 제 위치로 옮긴다: 두 점이 두 점에 겹치도록 */
function land(b,k){
  var mv=$('.mv.'+b),e=mv.firstElementChild,h=stage.getBoundingClientRect(),c=e.getBoundingClientRect(),r=place(k),m=B[b].m,q=P[k].m;
  var a=[c.left-h.left+m[0][0]*c.width,c.top-h.top+m[0][1]*c.height],z=[c.left-h.left+m[1][0]*c.width,c.top-h.top+m[1][1]*c.height];
  var A=[r.l+q[0][0]*r.w,r.t+q[0][1]*r.h],Z=[r.l+q[1][0]*r.w,r.t+q[1][1]*r.h];
  var dx=z[0]-a[0],dy=z[1]-a[1],Dx=Z[0]-A[0],Dy=Z[1]-A[1],d=dx*dx+dy*dy,p=(Dx*dx+Dy*dy)/d,s=(Dy*dx-Dx*dy)/d;
  mv.classList.add('mo');
  mv.style.transform='matrix('+[p,s,-s,p,A[0]-p*a[0]+s*a[1],A[1]-s*a[0]-p*a[1]].map(function(v){return +v.toFixed(5)}).join(',')+')';
}

/* 엠텔리: 상자 윗면 그림을 사진 속 상자와 같은 크기, 같은 곳에 놓고 공만 키워서 시작한다 */
var sb=$('.sy.ball'),iw=innerWidth;
function pull(s){$$('img',s).forEach(function(e){if(!e.src){if(e.dataset.srcset){e.sizes=e.dataset.sizes;e.srcset=e.dataset.srcset}e.src=e.dataset.src}})}
/* x, y에 놓인 w×h 그림의 네 모서리를 사진 속 네 모서리로 보내는 행렬 */
function quad(q,r,x,y,w,h){
  var c=q.map(function(v){return [r.l+v[0]*r.w-x,r.t+v[1]*r.h-y]}),x0=c[0][0],y0=c[0][1],x1=c[1][0],y1=c[1][1],x2=c[2][0],y2=c[2][1],x3=c[3][0],y3=c[3][1];
  var a1=x1-x2,a2=x3-x2,a3=x0-x1+x2-x3,b1=y1-y2,b2=y3-y2,b3=y0-y1+y2-y3,D=a1*b2-a2*b1,g=(a3*b2-a2*b3)/D,k=(a1*b3-a3*b1)/D;
  return 'matrix3d('+[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].map(function(v){return +v.toFixed(8)}).join(',')+')';
}
function lid(){
  pull(sb);
  var r=place('box'),q=P.box.q,w=((q[1][0]-q[0][0])+(q[2][0]-q[3][0]))/2*r.w,h=w*134.6/189.1,x=r.l+.51431*r.w-.6661*w,y=r.t+.50412*r.h-.5*h;
  sb.style.width=w+'px';sb.style.height=h+'px';sb.style.left=x+'px';sb.style.top=y+'px';
  var d=wide()?Math.min(innerHeight*.27,innerWidth*.17):Math.min(stage.clientHeight*.46,(x+.6661*w-12)/1.21),z=d/(.2216*w);
  sb.dataset.z='translate('+(.6661*w*(1-z)).toFixed(2)+'px,'+(.5*h*(1-z)).toFixed(2)+'px) scale('+z.toFixed(4)+')';
  sb.dataset.q=quad(q,r,x,y,w,h);
}
/* 세금여행: 진짜 게임판의 아래 세 줄을 크게 펴 놓고 말을 옮긴다. 다 놀면 게임판이 통째로 사진 속 제 위치로 간다 */
var tx=$('.sy.tax'),pw=$('#pw'),die=$('#die'),pip=$('#pip'),PIP=[[],[[0,0]],[[-13,-13],[13,13]],[[-14,-14],[0,0],[14,14]],[[-13,-13],[13,-13],[-13,13],[13,13]],[[-14,-14],[14,-14],[0,0],[-14,14],[14,14]],[[-13,-15],[13,-15],[-13,0],[13,0],[-13,15],[13,15]]];
function board(){
  pull(tx);var h=hero.getBoundingClientRect(),s=say.getBoundingClientRect(),w=who.getBoundingClientRect(),g=stage.getBoundingClientRect(),top=wide()?84:70,b=null;
  (wide()?[[h.width*.37,s.top-h.top-26],[s.right-h.left+48,w.top-h.top-26]]:[[14,s.top-h.top-20]]).forEach(function(q){var u=Math.min((h.width-q[0])/(wide()?790:762),(q[1]-top)/490);if(!b||u>b.u)b={u:u,x:q[0],y:q[1]}});
  var u=b.u,y=(top+b.y+490*u)/2-1716*u-(g.top-h.top),x=b.x-14*u-(g.left-h.left);
  tx.style.cssText='width:'+1300*u+'px;height:'+1851*u+'px;left:'+x+'px;top:'+y+'px;transform:none';tx.dataset.x=x;tx.dataset.y=y;tx.dataset.u=u;
  put(120,1672);face(1);die.setAttribute('transform','translate(120 1500) rotate(-9)');
}
function put(x,y,z){pw.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');$('.sh',pw).setAttribute('transform','translate(0 '+(z||0).toFixed(1)+')')}
function face(n){pip.innerHTML=PIP[n].map(function(v){return '<circle cx="'+v[0]+'" cy="'+v[1]+'" r="5.2"/>'}).join('')}
function roll(n){var f=[5,3,6,2,4,6,3];run(720,function(x){var k=1-Math.pow(1-x,2.4),b=Math.abs(Math.cos(x*Math.PI*2.5))*(1-x)*120;face(x>.8?n:f[Math.floor(x*9)%7]);die.setAttribute('transform','translate('+(120+(1-k)*330)+' '+(1500-b-(1-k)*60)+') rotate('+(-9+(1-k)*620)+')')})}
function hop(x0,y0,x1,y1){run(380,function(x){var z=Math.sin(x*Math.PI)*58;put(x0+(x1-x0)*x,y0+(y1-y0)*x-z,z)})}
function ride(id,ms,x0,y0,x1,y1){var e=$(id),L=e.getTotalLength();run(ms,function(x){var k=ease(x),p=e.getPointAtLength(L*k),a=Math.max(0,1-k*7),b=Math.max(0,k*7-6);put(p.x*(1-a-b)+x0*a+x1*b,(p.y+16)*(1-a-b)+y0*a+y1*b)})}
function play(){
  at(150,function(){roll(1)});at(1050,function(){hop(120,1672,239,1676)});at(1600,function(){ride('#up',1150,239,1676,477,1400)});
  at(2950,function(){roll(2)});at(3800,function(){hop(477,1400,596,1400)});at(4240,function(){hop(596,1400,690,1404)});at(4760,function(){ride('#dn',850,690,1404,490,1540)});
}
/* 키즈크라우드: 선물 상자의 세 면이 펼쳐져 K가 된다 */
var CUBE=[[[122,177],[286,272],[450,177],[286,82]],[[122,177],[286,272],[286,462],[122,367]],[[450,177],[450,367],[286,462],[286,272]]],KAY=[[[60,46],[258,271],[455,46],[257,46]],[[60,46],[258,271],[457,498],[60,498]],[[513,46],[513,498],[414,385],[315,272]]],OUT=[[0,-44],[-40,24],[40,24]],kd=$('.sy.kids');
function box(s,e,k){$$('polygon',s).forEach(function(g,i){g.setAttribute('points',CUBE[i].map(function(v,j){var w=KAY[i][j],d=OUT[i];return ((v[0]+d[0]*e)*(1-k)+w[0]*k).toFixed(1)+','+((v[1]+d[1]*e)*(1-k)+w[1]*k).toFixed(1)}).join(' '));g.style.fillOpacity=Math.min(1,k*1.6);g.style.strokeOpacity=1-Math.min(1,k*1.5)})}
function unbox(s){box(s,0,0);at(700,function(){run(520,function(x){box(s,ease(x),0)})});at(1330,function(){run(1000,function(x){box(s,1,ease(x))})})}

/* 한글을 손으로 적듯 한 획씩 */
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
function strokes(s){var o=[],d='';s.split('').forEach(function(c){var n=c.charCodeAt(0)-44032;if(n>=0&&n<11172){var f=n%28;o.push(d+CHO.charAt(Math.floor(n/588)));o.push(d+String.fromCharCode(44032+n-f));if(f)o.push(d+c)}else o.push(d+c);d+=c});return o}
var ink=$('.t',told),ghost=$('.g',told);
function lift(){
  told.style.transform='none';
  var h=hero.getBoundingClientRect(),r=told.getBoundingClientRect(),s=say.getBoundingClientRect();
  var X=wide()?h.width*.66:h.width*.5,Y=wide()?h.height*.42:(s.top-h.top+46)*.5,k=wide()?1.8:Math.min(1.5,(h.width-44)/r.width);
  told.style.transform='translate('+(X-(r.left-h.left+r.width/2))+'px,'+(Y-(r.top-h.top+r.height/2))+'px) scale('+k+')';
}
/* 좁은 화면: 글 위에 남는 높이를 그림에 다 준다 */
function room(){stage.style.height=wide()?'':say.getBoundingClientRect().top-hero.getBoundingClientRect().top-56+'px'}
function phase(p){body.dataset.ph=p;body.toggleAttribute('data-full',p==='full'||p==='world')}
function photo(k){cur=k||'';$$('.ph').forEach(function(e){e.classList.toggle('on',e.dataset.k===k)})}
function next(){if(auto)show(order[(order.indexOf(now)+1)%order.length])}
/* 사진이 다 온 뒤에 넘어간다 */
function ready(k,f){var e=load(k),n=0;(function w(){if(e.complete&&e.naturalWidth||n++>30)f();else at(100,w)})()}
function count(){for(var i=2;i<=20;i++)(function(i){at(240+Math.pow(i/20,.8)*1350,function(){yr.textContent=i})})(i);yr.textContent=1}

function show(b){
  clear();room();now=b;var d=B[b],s=$('.sy.'+b),mv=$('.mv.'+b);
  names.forEach(function(n){n.setAttribute('aria-pressed',n.dataset.b===b)});
  photo('');$$('.sy').forEach(function(e){e.classList.remove('on','go','open','shut','lids','set')});
  $$('.mv').forEach(function(e){e.classList.remove('gone','mo');e.style.transform='none'});
  body.dataset.now=b;ghost.textContent=d.t;
  if(still&&b==='town'){ink.textContent=d.t;cap.textContent=d.c[1];s.classList.add('on','go');phase('full');return}
  if(still){ink.textContent=d.t;cap.textContent=d.c[d.c.length-1];phase('world');place(d.p[0]);photo(d.p[0]);return}
  told.classList.remove('mo');ink.textContent='';cap.classList.add('off');phase('tell');lift();load(d.p[0]);
  if(b==='ball'){lid();sb.style.transform=sb.dataset.z}
  if(b==='tax')board();
  if(b==='kids')box(kd,0,0);
  var k=strokes(d.t),t=520;
  k.forEach(function(v,i){at(t+i*46,function(){ink.textContent=v})});
  at(t+k.length*46+480,function(){
    told.classList.add('mo');told.style.transform='none';phase('shape');cap.textContent=d.c[0];cap.classList.remove('off');
    if(b==='pet')count();if(b==='tax')play();if(b==='kids')unbox(kd);
    void s.getBoundingClientRect();s.classList.add('on');
    if(b==='town')at(1900,function(){s.classList.add('go')});
    if(b==='ball'){at(980,function(){s.classList.add('open')});at(2600,function(){s.classList.add('shut');s.classList.remove('open')});at(d.full,function(){s.classList.add('lids');s.style.transform='none'})}
    at(d.full,function(){phase('full');if(d.c[2])cap.textContent=d.c[1]});
    at(d.land,function(){ready(d.p[0],function(){
      cap.textContent=d.c[d.c.length-1];
      if(d.m)land(b,d.p[0]);else if(b==='ball'){s.classList.add('set');s.style.transform=s.dataset.q}else if(b==='tax'){s.classList.add('set');s.style.transform=quad(P.set.q,place('set'),+s.dataset.x,+s.dataset.y,1300*s.dataset.u,1851*s.dataset.u)}else{place(d.p[0]);mv.classList.add('mo','gone')}
      phase('world');photo(d.p[0]);
      if(d.gone)at(d.gone,function(){mv.classList.add('mo','gone')});
      at(d.stay[0],next);
    })});
  });
}
names.forEach(function(n){n.addEventListener('click',function(){show(n.dataset.b)})});
function label(){hold.textContent=en?auto?'Pause':'Play':auto?'멈춤':'이어 보기'}
hold.addEventListener('click',function(){auto=!auto;label();if(auto)next()});
if(still)hold.hidden=true;
addEventListener('resize',function(){room();if(cur)place(cur);else if((now==='ball'||now==='tax')&&begun&&innerWidth!==iw)show(now);iw=innerWidth});
/* 화면에서 벗어나거나 탭을 옮기면 쉰다 */
var seen=true,wait=false,begun=false;
function rest(){if(!begun)return;if(!seen||document.hidden){if(auto&&!still){clear();wait=true}}else if(wait){wait=false;show(now)}}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;rest()}).observe(hero);
document.addEventListener('visibilitychange',rest);
var q=/[?&]b=(\w+)/.exec(location.search),first=q&&B[q[1]]?q[1]:'town';
if(q&&B[q[1]]){auto=false;label()}
/* 첫 그림이 나오기 전에 빈 화면에서 시작한다 */
if(!still){ink.textContent='';cap.classList.add('off');$$('.sy').forEach(function(e){e.classList.remove('on','go')});phase('tell')}
function begin(){if(begun)return;begun=true;show(first);rest()}
(document.fonts&&document.fonts.ready||Promise.resolve()).then(begin);setTimeout(begin,1500);

/* 위로 올릴 때만 메뉴가 내려온다 */
var bar=$('.top').cloneNode(true),last=scrollY;bar.classList.add('bar');bar.setAttribute('aria-hidden','true');bar.inert=true;body.appendChild(bar);$('.mb',bar).removeAttribute('aria-controls');$('.mb',bar).addEventListener('click',function(){$('.mb').click()});
var cir=$('.hw .h2>svg'),tick=false;
function paint(){tick=false;var y=scrollY,on=y>innerHeight*.9&&y<last-2,off=y>last+2||y<innerHeight*.6;
  if(on||off){bar.classList.toggle('in',on);bar.inert=!on;bar.setAttribute('aria-hidden',!on)}
  last=y;
  if(cir&&!still){var r=cir.getBoundingClientRect(),p=(innerHeight*1.02-r.top)/(innerHeight*.62);p=Math.max(0,Math.min(1,p));cir.style.setProperty('--p',(p*p*(3-2*p)).toFixed(3))}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(paint)}},{passive:true});paint();

/* 본문의 사례: 화면에 들어오면 로고가 먼저 움직이고 사진이 뒤따른다 */
function once(e,th,f){if(still||!('IntersectionObserver' in window))return;new IntersectionObserver(function(v,o){if(v[0].isIntersecting){o.disconnect();f(e)}},{threshold:th}).observe(e)}
if(!still&&'IntersectionObserver' in window)document.documentElement.classList.add('mo');
$$('.op').forEach(function(e){once(e,.4,function(){e.classList.add('on');setTimeout(function(){e.classList.add('end')},+e.dataset.s)})});
$$('.po figure').forEach(function(e){once(e,.04,function(){e.classList.add('on')})});
/* 호텔과 마을: 마을 쪽 낱말을 한 줄씩 적어 넣는다 */
$$('.hq tbody').forEach(function(e){var c=$$('td:last-child',e),w=c.map(function(d){return d.textContent});if(still||!('IntersectionObserver' in window))return;
  c.forEach(function(d,i){d.innerHTML='<span class="g">'+w[i]+'</span><span class="t" aria-hidden="true"></span>'});
  once(e,.35,function(){var ms=250;c.forEach(function(d,i){var k=strokes(w[i]);if(i===c.length-1)ms+=700;k.forEach(function(v,j){setTimeout(function(){d.lastChild.textContent=v},ms+j*75)});ms+=k.length*75+330})})});

/* 맡기실 수 있는 일: 고른 말의 사진이 나온다. 고르기 전에는 한 바퀴 저절로 돈다 */
var ws=$$('.ws button'),wp=$$('.wp figure');
function pick(i){ws.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});wp.forEach(function(f,k){f.classList.toggle('on',k===i)})}
var tour=0;function mine(){clearInterval(tour)}
ws.forEach(function(b,i){b.addEventListener('click',function(){mine();pick(i)});b.addEventListener('focus',mine);b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){mine();pick(i)}})});
once($('.wp'),.4,function(){var i=0;tour=setInterval(function(){i++;pick(i%ws.length);if(i>=ws.length)mine()},2300)});

/* DESIGN YOUR ____ : VALUE 대신 자기 가치를 적는다. 적은 말은 문의 쪽으로 가져간다 */
var v=$('#v'),rule=$('#rule'),go=$('#go');
function fit(){v.style.fontSize='';rule.textContent=v.value||'VALUE';rule.classList.toggle('ko',!!v.value);v.classList.toggle('ko',!!v.value);
  var w=rule.getBoundingClientRect().width,m=v.clientWidth-8;if(w>m)v.style.fontSize=(m/w*100).toFixed(1)+'%';
  go.textContent=en?v.value.trim()?'Contact us with this':'Contact us':v.value.trim()?'이 말로 문의하기':'문의하기'}
v.addEventListener('input',fit);addEventListener('resize',fit);
$('.vl').addEventListener('submit',function(e){e.preventDefault();go.click()});
go.addEventListener('click',function(){try{var s=v.value.trim();if(s)sessionStorage.setItem('vn-value',s);else sessionStorage.removeItem('vn-value')}catch(e){}});
$('.tb').addEventListener('click',function(e){e.preventDefault();$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});v.focus({preventScroll:true})});
})();
