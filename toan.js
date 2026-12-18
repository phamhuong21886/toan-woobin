/* ===== Toán: lộ trình theo sách 해법수학 5-1 (6 bài) ===== */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const jget=(k,d)=>{try{return JSON.parse(store.get(k)||'')||d}catch(e){return d}};
const UNITS={
 1:{ko:'1. 자연수의 혼합 계산',vi:'Tính hỗn hợp với số tự nhiên'},
 2:{ko:'2. 약수와 배수',vi:'Ước số và bội số'},
 3:{ko:'3. 규칙과 대응',vi:'Quy luật và tương ứng'},
 4:{ko:'4. 약분과 통분',vi:'Rút gọn và quy đồng phân số'},
 5:{ko:'5. 분수의 덧셈과 뺄셈',vi:'Cộng, trừ phân số'},
 6:{ko:'6. 다각형의 둘레와 넓이',vi:'Chu vi và diện tích đa giác'},
 0:{ko:'5-1 총정리',vi:'Tổng ôn cả sách 5-1'}};
// [từ ngày, đến ngày, bài, giai đoạn]
const PLAN=[
 ['2026-12-14','2026-12-31',2,'Nghỉ đông · học trước'],
 ['2027-01-01','2027-01-10',3,'Nghỉ đông · học trước'],
 ['2027-01-11','2027-01-24',4,'Nghỉ đông · học trước'],
 ['2027-01-25','2027-02-07',5,'Nghỉ đông · học trước'],
 ['2027-02-08','2027-02-21',6,'Nghỉ đông · học trước'],
 ['2027-02-22','2027-03-01',0,'Ôn trước khi vào lớp 5'],
 ['2027-03-02','2027-03-14',1,'Học kỳ 1 · đi cùng lớp'],
 ['2027-03-15','2027-04-04',2,'Học kỳ 1 · đi cùng lớp'],
 ['2027-04-05','2027-04-18',3,'Học kỳ 1 · đi cùng lớp'],
 ['2027-04-19','2027-05-09',4,'Học kỳ 1 · đi cùng lớp'],
 ['2027-05-10','2027-06-06',5,'Học kỳ 1 · đi cùng lớp'],
 ['2027-06-07','2027-07-04',6,'Học kỳ 1 · đi cùng lớp'],
 ['2027-07-05','2027-07-25',0,'Ôn thi cuối học kỳ']];
const DK=['일','월','화','수','목','금','토'],DV=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dm=s=>{const [y,m,d]=s.split('-');return `${+d}/${+m}`};
function planUnit(d){const s=ymd(d);for(const p of PLAN)if(s>=p[0]&&s<=p[1])return p[2];return s<PLAN[0][0]?2:0}

/* ---------- phân số ---------- */
const red=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]};
const FR=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const parts=([n,d])=>[Math.floor(n/d),n%d,d];
function fH(f){const [w,r,d]=parts(f);if(!r)return String(w);return (w?w+'&#8239;':'')+FR(r,d)}
function fT(f){const [w,r,d]=parts(f);if(!r)return String(w);return (w?w+' ':'')+r+'/'+d}
const properFr=(R,lo,hi)=>{for(;;){const d=R.int(lo,hi),n=R.int(1,d-1);if(gcd(n,d)===1)return[n,d]}};
const mixedFr=(R,wlo,whi,lo,hi)=>{const w=R.int(wlo,whi),[n,d]=properFr(R,lo,hi);return[w*d+n,d]};
const addF=(a,b)=>red(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const subF=(a,b)=>red(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const cmpF=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]);
function frSteps(a,b,op){const L=lcm(a[1],b[1]),A=a[0]*L/a[1],B=b[0]*L/b[1],N=op==='+'?A+B:A-B,r=red(N,L);
  const out=[`Quy đồng, mẫu chung ${L} (BCNN của ${a[1]} và ${b[1]}): ${fT(a)} = ${A}/${L}; ${fT(b)} = ${B}/${L}`,`${A}/${L} ${op==='+'?'+':'−'} ${B}/${L} = ${N}/${L}`];
  if(r[1]!==L||N>=L)out.push(`Rút gọn, đổi ra hỗn số: ${N}/${L} = ${fT(r)}`);return out}
const FRPH='vd: 2/3 hoặc 1 2/3';

/* ---------- hình vẽ ---------- */
function tableHTML(xs,ys){return `<table class="rt"><tr><th>□</th>${xs.map(x=>`<td>${x}</td>`).join('')}<td>…</td></tr><tr><th>△</th>${ys.map(y=>`<td>${y}</td>`).join('')}<td>…</td></tr></table>`}
function shapeSVG(t,v){const T=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`,H=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="h"/>`;let b='';
  if(t==='rect')b=`<rect x="40" y="20" width="170" height="100" class="s"/>`+T(125,145,v.a)+T(218,75,v.b,'start');
  else if(t==='square')b=`<rect x="70" y="20" width="100" height="100" class="s"/>`+T(120,145,v.a)+T(178,75,v.a,'start');
  else if(t==='para')b=`<polygon points="30,120 200,120 250,25 80,25" class="s"/>`+H(80,25,80,120)+T(115,145,v.b)+T(87,82,v.h,'start');
  else if(t==='tri')b=`<polygon points="30,120 240,120 110,22" class="s"/>`+H(110,22,110,120)+T(135,145,v.b)+T(117,85,v.h,'start');
  else if(t==='rhombus')b=`<polygon points="150,12 240,75 150,138 60,75" class="s"/>`+H(60,75,240,75)+H(150,12,150,138)+T(198,68,v.a)+T(157,112,v.b,'start');
  else if(t==='trap')b=`<polygon points="30,120 260,120 200,30 90,30" class="s"/>`+H(90,30,90,120)+T(145,22,v.a)+T(145,145,v.b)+T(97,82,v.h,'start');
  return `<svg class="shape" viewBox="0 0 300 155" role="img" aria-label="hình vẽ">${b}</svg>`}

/* ---------- Bài 1 ---------- */
function U1expr(R){for(;;){const g=genExpr(R,R.pick(EXPR));if(g)return{expr:show(tok(g.s))+' =',kind:'num',ans:g.ans,sol:g.steps.map(x=>'= '+x)}}}
function U1unknown(R){const u=genUnknown(R);return{lead:'□ 안에 알맞은 수를 구하세요.',expr:u.expr,kind:'num',ans:u.ans,sol:u.sol}}
function fromW(w){const r=solve(w.calc);return{ko:w.ko,vi:w.vi,kw:w.kw,kind:'num',ans:r.ans,uk:w.uk,sol:[`식 (phép tính): ${show(tok(w.calc))} = ${r.ans}`,...w.sol]}}
const WK=['groups','water','change','shop','bus','machine','pencil','phrase'];
const U1word=(R,k)=>fromW(W[k||R.pick(WK)](R));

/* ---------- Bài 2 ---------- */
const U2={...C,
 commonDiv(R){for(;;){const g=R.pick([4,6,8,9,10,12,14,15,16,18]),p=R.int(2,6),q=R.int(2,6);if(p===q||gcd(p,q)!==1||g*p>99||g*q>99)continue;const a=g*p,b=g*q,d=divisors(g);
  return{ko:`${a}${j(a,'와')} ${b}의 공약수를 모두 쓰세요.`,vi:`Viết tất cả các ước chung của ${a} và ${b}.`,kind:'list',ans:d,ph:'vd: 1, 2, 4',
   sol:[`Ước của ${a}: ${divisors(a).join(', ')}`,`Ước của ${b}: ${divisors(b).join(', ')}`,`Số có ở cả hai: ${d.join(', ')}`,`Mẹo: ước chung chính là các ước của ƯCLN ${g}`]}}},
 commonMul(R){for(;;){const a=R.int(2,12),b=R.int(2,12),L=lcm(a,b);if(a===b||L>60||L===Math.max(a,b))continue;const m=[L,2*L,3*L];
  return{ko:`${a}${j(a,'와')} ${b}의 공배수를 가장 작은 수부터 3개 쓰세요.`,vi:`Viết 3 bội chung nhỏ nhất của ${a} và ${b}, từ nhỏ đến lớn.`,kind:'list',ans:m,ph:'vd: 6, 12, 18',
   sol:[`BCNN của ${a} và ${b} là ${L}`,`Bội chung là các bội của ${L}: ${m.join(', ')}`]}}},
 isMul(R){const n=R.int(3,12),yes=R.int(0,1),m=yes?n*R.int(4,12):n*R.int(4,12)+R.int(1,n-1);
  return{ko:`${m}${j(m,'는')} ${n}의 배수입니까?`,vi:`${m} có phải là bội của ${n} không?`,kind:'choice',opts:['예','아니요'],optVi:['Có','Không'],ans:yes?'예':'아니요',
   sol:[`${m} ÷ ${n} = ${Math.floor(m/n)}${m%n?` dư ${m%n}`:''}`,yes?`Chia hết nên ${m} là bội của ${n} → 예 (có)`:`Không chia hết nên không phải bội → 아니요 (không)`]}}};

/* ---------- Bài 3: 규칙과 대응 ---------- */
const U3={
 table(R){const t=R.pick(['x','+','-']);let k,f,rule;
  if(t==='x'){k=R.int(2,9);f=x=>x*k;rule=`△ = □ × ${k}`}else if(t==='+'){k=R.int(2,15);f=x=>x+k;rule=`△ = □ + ${k}`}else{k=R.int(1,5);f=x=>x-k;rule=`△ = □ − ${k}`}
  const s=t==='-'?k+R.int(1,3):R.int(1,3),xs=[s,s+1,s+2,s+3],n=R.int(10,25);
  return{ko:`표를 보고 □와 △ 사이의 대응 관계를 알아보세요. □가 ${n}일 때 △는 얼마일까요?`,vi:`Nhìn bảng, tìm quy luật giữa □ và △. Khi □ = ${n} thì △ bằng bao nhiêu?`,
   html:tableHTML(xs,xs.map(f)),kw:[['대응 관계','quan hệ tương ứng'],['~일 때','khi']],kind:'num',ans:f(n),sol:[`So từng cột: ${xs[0]} → ${f(xs[0])}, ${xs[1]} → ${f(xs[1])}`,`Quy luật: ${rule}`,`□ = ${n} → △ = ${f(n)}`]}},
 reverse(R){const k=R.int(2,9),xs=[1,2,3,4],n=R.int(6,15);
  return{ko:`표를 보고 □와 △ 사이의 대응 관계를 알아보세요. △가 ${n*k}일 때 □는 얼마일까요?`,vi:`Nhìn bảng. Khi △ = ${n*k} thì □ bằng bao nhiêu?`,
   html:tableHTML(xs,xs.map(x=>x*k)),kw:[['대응 관계','quan hệ tương ứng']],kind:'num',ans:n,sol:[`Quy luật: △ = □ × ${k}, nên □ = △ ÷ ${k}`,`□ = ${n*k} ÷ ${k} = ${n}`]}},
 words:[
  R=>{const n=R.int(6,20);return{ko:`세발자전거 한 대에는 바퀴가 3개 있습니다. 세발자전거가 ${n}대 있으면 바퀴는 모두 몇 개일까요?`,vi:`Một xe đạp ba bánh có 3 bánh. Có ${n} xe thì có tất cả bao nhiêu bánh xe?`,kw:[['세발자전거','xe đạp ba bánh'],['바퀴','bánh xe'],['대','chiếc']],kind:'num',ans:n*3,uk:'개',sol:[`Số bánh = số xe × 3`,`${n} × 3 = ${n*3} (cái)`]}},
  R=>{const n=R.int(6,20);return{ko:`탁자 한 개에 의자가 4개씩 놓여 있습니다. 의자가 ${n*4}개라면 탁자는 몇 개일까요?`,vi:`Mỗi bàn đặt 4 cái ghế. Nếu có ${n*4} cái ghế thì có mấy cái bàn?`,kw:[['탁자','cái bàn'],['의자','cái ghế'],['씩','mỗi']],kind:'num',ans:n,uk:'개',sol:[`Ghế = bàn × 4, nên bàn = ghế ÷ 4`,`${n*4} ÷ 4 = ${n} (cái)`]}},
  R=>{const a=R.int(8,11),d=R.int(2,6),b=a+R.int(3,9);return{ko:`올해 지우는 ${a}살이고 언니는 ${a+d}살입니다. 지우가 ${b}살이 되면 언니는 몇 살이 될까요?`,vi:`Năm nay Jiwoo ${a} tuổi, chị gái ${a+d} tuổi. Khi Jiwoo ${b} tuổi thì chị bao nhiêu tuổi?`,kw:[['올해','năm nay'],['언니','chị gái'],['살','tuổi'],['되면','khi đến (lúc)']],kind:'num',ans:b+d,uk:'살',sol:[`Chị luôn hơn Jiwoo ${d} tuổi: tuổi chị = tuổi Jiwoo + ${d}`,`${b} + ${d} = ${b+d} (tuổi)`]}},
  R=>{const h=R.int(3,6),H=R.int(7,11);return{ko:`서울이 오후 ${h}시일 때 베트남 하노이는 오후 ${h-2}시입니다. 서울이 오후 ${H}시일 때 하노이는 오후 몇 시일까요?`,vi:`Khi Seoul là ${h} giờ chiều thì Hà Nội là ${h-2} giờ chiều. Khi Seoul là ${H} giờ tối thì Hà Nội là mấy giờ?`,kw:[['오후','buổi chiều/tối (PM)'],['~일 때','khi'],['몇 시','mấy giờ']],kind:'num',ans:H-2,uk:'시',sol:[`Giờ Hà Nội = giờ Seoul − 2`,`${H} − 2 = ${H-2} (giờ)`]}},
  R=>{const p=R.pick([800,900,1000,1200,1500]),n=R.int(4,12);return{ko:`공책 한 권의 값은 ${p}원입니다. 공책 값으로 ${p*n}원을 냈다면 공책을 몇 권 샀을까요?`,vi:`Một quyển vở giá ${p} won. Trả ${p*n} won tiền vở thì đã mua mấy quyển?`,kw:[['권','quyển'],['값','giá'],['냈다면','nếu đã trả']],kind:'num',ans:n,uk:'권',sol:[`Số vở = số tiền ÷ giá 1 quyển`,`${p*n} ÷ ${p} = ${n} (quyển)`]}},
  R=>{const n=R.int(6,20);return{ko:`면봉으로 정사각형을 옆으로 이어 붙여 만들고 있습니다. 정사각형이 1개일 때 면봉 4개, 2개일 때 7개, 3개일 때 10개가 필요합니다. 정사각형을 ${n}개 만들려면 면봉은 몇 개 필요할까요?`,vi:`Xếp tăm bông thành các hình vuông nối liền nhau. 1 hình vuông cần 4 que, 2 hình cần 7 que, 3 hình cần 10 que. Làm ${n} hình vuông cần bao nhiêu que?`,kw:[['면봉','tăm bông'],['이어 붙여','nối liền'],['필요할까요','cần bao nhiêu']],kind:'num',ans:3*n+1,uk:'개',sol:[`Mỗi hình vuông thêm 3 que, cộng 1 que đầu: số que = số hình × 3 + 1`,`${n} × 3 + 1 = ${3*n+1} (que)`]}}]};

/* ---------- Bài 4: 약분과 통분 ---------- */
const U4={
 equiv(R){const [a,b]=properFr(R,2,9),k=R.int(2,6);
  if(R.int(0,1))return{lead:'크기가 같은 분수가 되도록 □ 안에 알맞은 수를 구하세요.',expr:`${FR(a,b)} = ${FR('□',b*k)}`,kind:'num',ans:a*k,sol:[`Mẫu: ${b} × ${k} = ${b*k}, nên tử cũng nhân ${k}`,`□ = ${a} × ${k} = ${a*k}`]};
  return{lead:'크기가 같은 분수가 되도록 □ 안에 알맞은 수를 구하세요.',expr:`${FR(a*k,b*k)} = ${FR('□',b)}`,kind:'num',ans:a,sol:[`Mẫu: ${b*k} ÷ ${k} = ${b}, nên tử cũng chia ${k}`,`□ = ${a*k} ÷ ${k} = ${a}`]}},
 reduce(R){for(;;){const [a,b]=properFr(R,2,12),k=R.int(2,9),N=a*k,D=b*k;if(D>100)continue;
  return{ko:`${FR(N,D)}${j(N,'를')} 기약분수로 나타내세요.`,vi:`Viết ${FR(N,D)} thành phân số tối giản.`,kw:[['기약분수','phân số tối giản']],kind:'frac',ans:[a,b],ph:FRPH,
   sol:[`ƯCLN của ${N} và ${D} là ${k}`,`${N} ÷ ${k} = ${a}, ${D} ÷ ${k} = ${b} → ${a}/${b}`]}}},
 pair(R){for(;;){const b=R.int(2,12),d=R.int(2,12),L=lcm(b,d);if(b===d||L>60)continue;const [a]=properFr2(R,b),[c]=properFr2(R,d);return{a,b,c,d,L}}},
 common(R){const {a,b,c,d,L}=U4.pair(R);
  return{ko:`${FR(a,b)}${j(a,'와')} ${FR(c,d)}${j(c,'를')} 가장 작은 공통분모로 통분하려고 합니다. 공통분모는 얼마일까요?`,vi:`Quy đồng ${FR(a,b)} và ${FR(c,d)} với mẫu chung nhỏ nhất. Mẫu chung là bao nhiêu?`,kw:[['통분','quy đồng'],['공통분모','mẫu số chung']],kind:'num',ans:L,
   sol:[`Mẫu chung nhỏ nhất = BCNN của ${b} và ${d}`,`BCNN(${b}, ${d}) = ${L}`]}},
 commonNum(R){const {a,b,c,d,L}=U4.pair(R);
  return{ko:`두 분수를 최소공배수를 공통분모로 하여 통분했습니다. □ 안에 알맞은 수를 구하세요.`,vi:`Quy đồng hai phân số với mẫu chung là BCNN. Tìm số thích hợp điền vào □.`,expr:`(${FR(a,b)}, ${FR(c,d)}) → (${FR('□',L)}, ${FR(c*L/d,L)})`,kind:'num',ans:a*L/b,
   sol:[`Mẫu ${b} → ${L}: nhân ${L/b}`,`□ = ${a} × ${L/b} = ${a*L/b}`]}},
 cmp(R){for(;;){const x=properFr(R,2,12),y=properFr(R,2,12);const s=cmpF(x,y);if(x[1]===y[1]||(s===0))continue;const L=lcm(x[1],y[1]),A=x[0]*L/x[1],B=y[0]*L/y[1],ans=s>0?'>':'<';
  return{ko:`두 분수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 것을 고르세요.`,vi:`So sánh hai phân số, chọn dấu >, = hoặc < điền vào ○.`,expr:`${FR(x[0],x[1])} ○ ${FR(y[0],y[1])}`,kind:'choice',opts:['>','=','<'],ans,
   sol:[`Quy đồng mẫu ${L}: ${A}/${L} và ${B}/${L}`,`So sánh tử: ${A} ${ans} ${B} → ${fT(x)} ${ans} ${fT(y)}`]}}},
 dec(R){const d=R.pick([2,4,5,10,20,25,50]);let n;do{n=R.int(1,d-1)}while(gcd(n,d)!==1);const m=(d<=10&&10%d===0)?10/d:100/d,D=d*m,val=n/d;
  return{ko:`${FR(n,d)}${j(n,'를')} 소수로 나타내세요.`,vi:`Viết ${FR(n,d)} thành số thập phân.`,kw:[['소수','số thập phân']],kind:'dec',ans:val,ph:'vd: 0.5',
   sol:[`Đổi mẫu thành ${D}: ${n}/${d} = ${n*m}/${D}`,`${n*m}/${D} = ${val}`]}},
 pizza(R){const b=R.pick([6,8,10,12]);let a;do{a=R.int(2,b-1)}while(gcd(a,b)===1);const r=red(a,b);
  return{ko:`피자 한 판을 똑같이 ${b}조각으로 나누었습니다. 그중에서 ${a}조각을 먹었다면 먹은 피자는 전체의 몇 분의 몇인지 기약분수로 나타내세요.`,vi:`Cắt đều một cái pizza thành ${b} miếng, đã ăn ${a} miếng. Phần đã ăn là mấy phần của cả cái? Viết dạng phân số tối giản.`,
   kw:[['조각','miếng'],['전체의','của cả (cái)'],['몇 분의 몇','mấy phần mấy']],kind:'frac',ans:r,ph:FRPH,sol:[`Đã ăn ${a}/${b} cái pizza`,`Rút gọn (chia cho ${gcd(a,b)}): ${a}/${b} = ${r[0]}/${r[1]}`]}},
 milk(R){for(;;){const x=properFr(R,2,9),y=properFr(R,2,9);const s=cmpF(x,y);if(x[1]===y[1]||!s)continue;const L=lcm(x[1],y[1]);const who=s>0?'민지':'준호';
  return{ko:`민지는 우유를 ${FR(x[0],x[1])} L, 준호는 ${FR(y[0],y[1])} L 마셨습니다. 우유를 더 많이 마신 사람은 누구일까요?`,vi:`Minji uống ${FR(x[0],x[1])} lít sữa, Junho uống ${FR(y[0],y[1])} lít. Ai uống nhiều sữa hơn?`,
   kw:[['더 많이','nhiều hơn'],['누구','ai']],kind:'choice',opts:['민지','준호'],optVi:['Minji','Junho'],ans:who,
   sol:[`Quy đồng mẫu ${L}: Minji ${x[0]*L/x[1]}/${L}, Junho ${y[0]*L/y[1]}/${L}`,`${who==='민지'?'Minji':'Junho'} uống nhiều hơn`]}}}};
function properFr2(R,d){let n;do{n=R.int(1,d-1)}while(gcd(n,d)!==1);return[n,d]}

/* ---------- Bài 5: 분수의 덧셈과 뺄셈 ---------- */
const diffDen=(R,mk2)=>{for(;;){const a=mk2(R),b=mk2(R);if(a[1]!==b[1]&&lcm(a[1],b[1])<=60)return[a,b]}};
const pf=R=>properFr(R,2,10),mf=R=>mixedFr(R,1,4,2,9);
const U5={
 add(R){const [a,b]=diffDen(R,pf),r=addF(a,b);return{expr:`${FR(a[0],a[1])} + ${FR(b[0],b[1])} =`,kind:'frac',ans:r,ph:FRPH,sol:frSteps(a,b,'+')}},
 sub(R){let [a,b]=diffDen(R,pf);if(cmpF(a,b)<0)[a,b]=[b,a];if(!cmpF(a,b))return U5.sub(R);return{expr:`${FR(a[0],a[1])} − ${FR(b[0],b[1])} =`,kind:'frac',ans:subF(a,b),ph:FRPH,sol:frSteps(a,b,'−')}},
 addMixed(R){const [a,b]=diffDen(R,mf);return{expr:`${fH(a)} + ${fH(b)} =`,kind:'frac',ans:addF(a,b),ph:FRPH,sol:frSteps(a,b,'+')}},
 subMixed(R){let [a,b]=diffDen(R,mf);if(cmpF(a,b)<0)[a,b]=[b,a];if(!cmpF(a,b))return U5.subMixed(R);return{expr:`${fH(a)} − ${fH(b)} =`,kind:'frac',ans:subF(a,b),ph:FRPH,sol:frSteps(a,b,'−')}},
 unknown(R){let [a,b]=diffDen(R,pf);if(cmpF(a,b)<0)[a,b]=[b,a];if(!cmpF(a,b))return U5.unknown(R);
  return{lead:'□ 안에 알맞은 수를 구하세요.',expr:`□ + ${FR(b[0],b[1])} = ${FR(a[0],a[1])}`,kind:'frac',ans:subF(a,b),ph:FRPH,sol:[`□ = ${fT(a)} − ${fT(b)}`,...frSteps(a,b,'−')]}},
 words:[
  R=>{let [a,b]=diffDen(R,mf);if(cmpF(a,b)<0)[a,b]=[b,a];if(!cmpF(a,b))b=[b[0]-b[1]>0?b[0]-b[1]:1,b[1]];const r=subF(a,b);
   return{ko:`리본 끈 ${fH(a)} m 중에서 선물을 포장하는 데 ${fH(b)} m를 사용했습니다. 남은 리본 끈은 몇 m일까요?`,vi:`Có ${fH(a)} m dây ruy băng, dùng ${fH(b)} m để gói quà. Còn lại bao nhiêu mét?`,
    kw:[['리본 끈','dây ruy băng'],['포장하는 데','để gói'],['사용했습니다','đã dùng'],['남은','còn lại']],kind:'frac',ans:r,uk:'m',ph:FRPH,sol:[`Còn lại = có − đã dùng: ${fT(a)} − ${fT(b)}`,...frSteps(a,b,'−')]}},
  R=>{const [a,b]=diffDen(R,pf);return{ko:`물을 어제는 ${FR(a[0],a[1])} L, 오늘은 ${FR(b[0],b[1])} L 마셨습니다. 이틀 동안 마신 물은 모두 몇 L일까요?`,vi:`Hôm qua uống ${FR(a[0],a[1])} lít nước, hôm nay uống ${FR(b[0],b[1])} lít. Hai ngày uống tất cả bao nhiêu lít?`,
    kw:[['어제','hôm qua'],['오늘','hôm nay'],['이틀 동안','trong hai ngày'],['모두','tất cả']],kind:'frac',ans:addF(a,b),uk:'L',ph:FRPH,sol:[`Tất cả = ${fT(a)} + ${fT(b)}`,...frSteps(a,b,'+')]}},
  R=>{const [a,b]=diffDen(R,mf);return{ko:`집에서 학교까지는 ${fH(a)} km이고, 학교에서 도서관까지는 ${fH(b)} km입니다. 집에서 학교를 거쳐 도서관까지 가는 거리는 몇 km일까요?`,vi:`Từ nhà đến trường ${fH(a)} km, từ trường đến thư viện ${fH(b)} km. Đi từ nhà qua trường rồi đến thư viện dài bao nhiêu km?`,
    kw:[['거쳐','đi qua'],['거리','quãng đường']],kind:'frac',ans:addF(a,b),uk:'km',ph:FRPH,sol:[`Quãng đường = ${fT(a)} + ${fT(b)}`,...frSteps(a,b,'+')]}},
  R=>{let [a,b]=diffDen(R,mf);if(cmpF(a,b)<0)[a,b]=[b,a];if(!cmpF(a,b))return U5.words[3](R);
   return{ko:`감자는 ${fH(a)} kg이고, 고구마는 ${fH(b)} kg입니다. 감자는 고구마보다 몇 kg 더 무거울까요?`,vi:`Khoai tây nặng ${fH(a)} kg, khoai lang nặng ${fH(b)} kg. Khoai tây nặng hơn khoai lang bao nhiêu kg?`,
    kw:[['감자','khoai tây'],['고구마','khoai lang'],['보다','so với'],['더 무거울까요','nặng hơn bao nhiêu']],kind:'frac',ans:subF(a,b),uk:'kg',ph:FRPH,sol:[`Nặng hơn = ${fT(a)} − ${fT(b)}`,...frSteps(a,b,'−')]}}]};

/* ---------- Bài 6: 다각형의 둘레와 넓이 ---------- */
const POLY=[[3,'정삼각형','tam giác đều'],[4,'정사각형','hình vuông'],[5,'정오각형','ngũ giác đều'],[6,'정육각형','lục giác đều'],[8,'정팔각형','bát giác đều']];
const mkArea=(ko,vi,ans,sol,svg)=>({ko:`${ko}의 넓이는 몇 cm²일까요?`,vi:`Diện tích ${vi} là bao nhiêu cm²?`,html:svg,kw:[['넓이','diện tích']],kind:'num',ans,uk:'cm²',sol});
const U6={
 regPerim(R){const [n,ko,vi]=R.pick(POLY),s=R.int(3,15);return{ko:`한 변의 길이가 ${s} cm인 ${ko}의 둘레는 몇 cm일까요?`,vi:`Một ${vi} có cạnh dài ${s} cm. Chu vi là bao nhiêu cm?`,kw:[['한 변의 길이','độ dài một cạnh'],['둘레','chu vi']],kind:'num',ans:n*s,uk:'cm',sol:[`${ko} có ${n} cạnh bằng nhau`,`Chu vi = ${s} × ${n} = ${n*s} (cm)`]}},
 rectPerim(R){const a=R.int(5,20),b=R.int(3,15);return{ko:`직사각형의 둘레는 몇 cm일까요?`,vi:`Chu vi hình chữ nhật là bao nhiêu cm?`,html:shapeSVG('rect',{a:a+' cm',b:b+' cm'}),kw:[['직사각형','hình chữ nhật'],['둘레','chu vi']],kind:'num',ans:2*(a+b),uk:'cm',sol:[`Chu vi = (가로 + 세로) × 2`,`(${a} + ${b}) × 2 = ${2*(a+b)} (cm)`]}},
 rectPerimRev(R){const a=R.int(6,20),b=R.int(3,15),P=2*(a+b);return{ko:`둘레가 ${P} cm인 직사각형이 있습니다. 가로가 ${a} cm일 때 세로는 몇 cm일까요?`,vi:`Hình chữ nhật có chu vi ${P} cm, chiều ngang ${a} cm. Chiều dọc là bao nhiêu cm?`,kw:[['가로','chiều ngang'],['세로','chiều dọc']],kind:'num',ans:b,uk:'cm',sol:[`가로 + 세로 = ${P} ÷ 2 = ${P/2}`,`세로 = ${P/2} − ${a} = ${b} (cm)`]}},
 area(R,t){t=t||R.pick(['rect','square','para','tri','rhombus','trap']);
  if(t==='rect'){const a=R.int(5,20),b=R.int(3,15);return mkArea('직사각형','hình chữ nhật',a*b,[`Diện tích = 가로 × 세로 = ${a} × ${b} = ${a*b} (cm²)`],shapeSVG('rect',{a:a+' cm',b:b+' cm'}))}
  if(t==='square'){const a=R.int(3,15);return mkArea('정사각형','hình vuông',a*a,[`Diện tích = cạnh × cạnh = ${a} × ${a} = ${a*a} (cm²)`],shapeSVG('square',{a:a+' cm'}))}
  if(t==='para'){const b=R.int(5,18),h=R.int(3,12);return mkArea('평행사변형','hình bình hành',b*h,[`Diện tích = 밑변 × 높이 = ${b} × ${h} = ${b*h} (cm²)`],shapeSVG('para',{b:b+' cm',h:h+' cm'}))}
  if(t==='tri'){let b,h;do{b=R.int(4,20);h=R.int(3,14)}while((b*h)%2);return mkArea('삼각형','hình tam giác',b*h/2,[`Diện tích = 밑변 × 높이 ÷ 2 = ${b} × ${h} ÷ 2 = ${b*h/2} (cm²)`],shapeSVG('tri',{b:b+' cm',h:h+' cm'}))}
  if(t==='rhombus'){let a,b;do{a=R.int(4,18);b=R.int(4,14)}while((a*b)%2);return mkArea('마름모','hình thoi',a*b/2,[`Diện tích = đường chéo × đường chéo ÷ 2 = ${a} × ${b} ÷ 2 = ${a*b/2} (cm²)`],shapeSVG('rhombus',{a:a+' cm',b:b+' cm'}))}
  let a,b,h;do{a=R.int(3,10);b=a+R.int(2,10);h=R.int(3,12)}while(((a+b)*h)%2);
  return mkArea('사다리꼴','hình thang',(a+b)*h/2,[`Diện tích = (윗변 + 아랫변) × 높이 ÷ 2`,`(${a} + ${b}) × ${h} ÷ 2 = ${(a+b)*h/2} (cm²)`],shapeSVG('trap',{a:a+' cm',b:b+' cm',h:h+' cm'}))},
 areaRev(R){if(R.int(0,1)){const b=R.int(4,15),h=R.int(3,12);return{ko:`넓이가 ${b*h} cm²이고 밑변의 길이가 ${b} cm인 평행사변형이 있습니다. 이 평행사변형의 높이는 몇 cm일까요?`,vi:`Hình bình hành có diện tích ${b*h} cm², cạnh đáy ${b} cm. Chiều cao là bao nhiêu cm?`,kw:[['밑변','cạnh đáy'],['높이','chiều cao']],kind:'num',ans:h,uk:'cm',sol:[`Diện tích = 밑변 × 높이, nên 높이 = diện tích ÷ 밑변`,`${b*h} ÷ ${b} = ${h} (cm)`]}}
  let b,h;do{b=R.int(4,16);h=R.int(3,12)}while((b*h)%2);return{ko:`넓이가 ${b*h/2} cm²이고 밑변의 길이가 ${b} cm인 삼각형이 있습니다. 이 삼각형의 높이는 몇 cm일까요?`,vi:`Hình tam giác có diện tích ${b*h/2} cm², cạnh đáy ${b} cm. Chiều cao là bao nhiêu cm?`,kw:[['밑변','cạnh đáy'],['높이','chiều cao']],kind:'num',ans:h,uk:'cm',sol:[`Diện tích = 밑변 × 높이 ÷ 2, nên 높이 = diện tích × 2 ÷ 밑변`,`${b*h/2} × 2 ÷ ${b} = ${h} (cm)`]}},
 unitConv(R){const k=R.int(2,9),t=R.int(0,2);
  if(t===0)return{ko:`${k} m²는 몇 cm²일까요?`,vi:`${k} m² bằng bao nhiêu cm²?`,kind:'num',ans:k*10000,uk:'cm²',sol:[`1 m² = 10000 cm²`,`${k} × 10000 = ${k*10000} (cm²)`]};
  if(t===1)return{ko:`${k*10000} cm²는 몇 m²일까요?`,vi:`${k*10000} cm² bằng bao nhiêu m²?`,kind:'num',ans:k,uk:'m²',sol:[`10000 cm² = 1 m²`,`${k*10000} ÷ 10000 = ${k} (m²)`]};
  return{ko:`${k} km²는 몇 m²일까요?`,vi:`${k} km² bằng bao nhiêu m²?`,kind:'num',ans:k*1000000,uk:'m²',sol:[`1 km² = 1000000 m²`,`${k} × 1000000 = ${k*1000000} (m²)`]}},
 words:[
  R=>{const a=R.int(5,25),b=R.int(3,15);return{ko:`가로가 ${a} m, 세로가 ${b} m인 직사각형 모양의 텃밭이 있습니다. 텃밭의 넓이는 몇 m²일까요?`,vi:`Mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích mảnh vườn là bao nhiêu m²?`,kw:[['텃밭','vườn rau'],['모양의','có hình']],kind:'num',ans:a*b,uk:'m²',sol:[`${a} × ${b} = ${a*b} (m²)`]}},
  R=>{const s=R.int(5,25);return{ko:`철사 ${s*4} cm를 겹치지 않게 모두 사용하여 정사각형을 하나 만들었습니다. 정사각형의 한 변은 몇 cm일까요?`,vi:`Dùng hết ${s*4} cm dây thép (không chồng lên nhau) uốn thành một hình vuông. Mỗi cạnh dài bao nhiêu cm?`,kw:[['철사','dây thép'],['겹치지 않게','không chồng lên nhau'],['한 변','một cạnh']],kind:'num',ans:s,uk:'cm',sol:[`Độ dài dây = chu vi hình vuông = cạnh × 4`,`Cạnh = ${s*4} ÷ 4 = ${s} (cm)`]}},
  R=>{const s=R.int(3,12),n=R.int(2,5);return{ko:`한 변의 길이가 ${s} cm인 정사각형 모양의 색종이 ${n}장을 겹치지 않게 이어 붙였습니다. 이어 붙인 색종이 전체의 넓이는 몇 cm²일까요?`,vi:`Dán liền ${n} tờ giấy màu hình vuông cạnh ${s} cm (không chồng lên nhau). Tổng diện tích là bao nhiêu cm²?`,kw:[['색종이','giấy màu'],['이어 붙였습니다','dán nối lại'],['전체의','toàn bộ']],kind:'num',ans:s*s*n,uk:'cm²',sol:[`1 tờ: ${s} × ${s} = ${s*s} (cm²)`,`${n} tờ: ${s*s} × ${n} = ${s*s*n} (cm²)`]}}]};

/* ---------- dựng đề: 9 câu bài chính + 6 câu ôn ---------- */
const POOL={
 1:[U1expr,U1expr,U1unknown,R=>U1word(R)],
 2:['div','mul','commonDiv','gcd','lcm','commonMul','isMul','gcdWord','lcmWord'].map(k=>R=>U2[k](R)),
 3:[U3.table,U3.reverse,...U3.words],
 4:['equiv','reduce','common','commonNum','cmp','dec','pizza','milk'].map(k=>R=>U4[k](R)),
 5:[U5.add,U5.sub,U5.addMixed,U5.subMixed,U5.unknown,...U5.words],
 6:[U6.regPerim,U6.rectPerim,R=>U6.area(R),U6.areaRev,U6.unitConv,U6.rectPerimRev,...U6.words]};
const MAIN={
 1:R=>[U1expr(R),U1expr(R),U1expr(R),U1expr(R),U1unknown(R),...R.shuffle(WK).slice(0,4).map(k=>U1word(R,k))],
 2:R=>['div','mul','commonDiv','gcd','lcm','commonMul','isMul','gcdWord','lcmWord'].map(k=>U2[k](R)),
 3:R=>[U3.table(R),U3.table(R),U3.reverse(R),...R.shuffle(U3.words).slice(0,6).map(f=>f(R))],
 4:R=>['equiv','reduce','reduce','common','commonNum','cmp','dec','pizza','milk'].map(k=>U4[k](R)),
 5:R=>[U5.add(R),U5.sub(R),U5.addMixed(R),U5.subMixed(R),U5.unknown(R),...R.shuffle(U5.words).map(f=>f(R))],
 6:R=>[U6.regPerim(R),U6.rectPerim(R),...R.shuffle(['rect','para','tri','rhombus','trap']).slice(0,3).map(t=>U6.area(R,t)),U6.areaRev(R),U6.unitConv(R),U6.rectPerimRev(R),R.pick(U6.words)(R)],
 0:R=>[2,3,4,5,6,...R.shuffle([3,4,5,6]).slice(0,4)].map(u=>R.pick(POOL[u])(R))};
function buildSet(u,key){const R=mk(mulberry(hash('woobin|'+u+'|'+key)));
  const main=MAIN[u](R).map(p=>({...p,sec:'M'}));
  const prev=u===0?[4,5,6]:u<=2?[1]:Array.from({length:u-2},(_,i)=>i+2);
  const rev=[U1expr(R),U1expr(R),U1word(R),...[0,1,2].map(()=>R.pick(POOL[R.pick(prev)])(R))].map(p=>({...p,sec:'R'}));
  return[...main,...rev].map((p,i)=>({...p,id:'q'+i}))}

/* ---------- phần giải thích cho mẹ ---------- */
const GUIDE={
 1:`<p>Thứ tự tính: <b>( ) trước</b> → <b>× ÷</b> → <b>+ −</b>. Phép cùng loại thì làm từ trái sang phải.</p><p>Ví dụ: 24 + 14 × 9 − 10 = 24 + 126 − 10 = 140.</p><p>Bài có lời văn: con phải viết <b>một phép tính gộp</b> (하나의 식), nhớ đặt ngoặc khi cần.</p><p>Từ khóa: 혼합 계산 (tính hỗn hợp), 괄호 (dấu ngoặc), 식 (phép tính), 답 (đáp số).</p>`,
 2:`<p><b>약수 (ước)</b>: số chia hết số đó. Ước của 12 tìm theo cặp: 1×12, 2×6, 3×4 → 1, 2, 3, 4, 6, 12.</p><p><b>배수 (bội)</b>: nhân số đó với 1, 2, 3… Bội của 4: 4, 8, 12…</p><p><b>공약수 / 최대공약수</b>: ước chung / ước chung lớn nhất (ƯCLN). <b>공배수 / 최소공배수</b>: bội chung / bội chung nhỏ nhất (BCNN).</p><p>Bài lời văn: "chia cho nhiều bạn nhất, không thừa" (최대한 많은, 남김없이) → <b>ƯCLN</b>. "Lần tiếp theo cùng lúc" (다음번에 동시에) → <b>BCNN</b>.</p>`,
 3:`<p>Hai đại lượng thay đổi <b>cùng nhau</b> theo một quy luật gọi là <b>대응 관계</b> (quan hệ tương ứng). Ví dụ: số xe ba bánh (□) và số bánh xe (△): △ = □ × 3.</p><p>Cách làm: nhìn bảng, xem △ có được từ □ bằng cách <b>nhân, cộng hay trừ</b> mấy. Thử với 2–3 cột cho chắc rồi viết quy luật thành phép tính (식).</p><p>Muốn tìm □ khi biết △: làm phép <b>ngược lại</b> (nhân thì chia, cộng thì trừ).</p>`,
 4:`<p><b>크기가 같은 분수</b> (phân số bằng nhau): nhân hoặc chia cả tử và mẫu với cùng một số: 2/3 = 4/6 = 8/12.</p><p><b>약분</b> (rút gọn): chia cả tử và mẫu cho ước chung. Chia cho <b>ƯCLN</b> là ra ngay <b>기약분수</b> (phân số tối giản).</p><p><b>통분</b> (quy đồng): đưa hai phân số về cùng mẫu; dùng <b>BCNN</b> của hai mẫu làm <b>공통분모</b> (mẫu chung).</p><p>So sánh phân số: quy đồng rồi so tử. Đổi ra số thập phân (소수): đổi mẫu thành 10 hoặc 100: 3/5 = 6/10 = 0.6.</p><p>Trong app: gõ phân số dạng <b>2/3</b>.</p>`,
 5:`<p>Cộng, trừ phân số <b>khác mẫu</b>: <b>quy đồng trước</b>, cộng/trừ tử số, giữ mẫu, cuối cùng <b>rút gọn</b>. Ví dụ: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.</p><p>Kết quả lớn hơn 1 thì viết <b>hỗn số</b> (대분수): 7/6 = 1 1/6.</p><p>Hỗn số: phần nguyên cộng phần nguyên, phân số cộng phân số. Trừ mà phân số không đủ thì <b>mượn 1</b> từ phần nguyên (1 = 6/6). Cách chắc ăn: đổi hỗn số ra phân số (가분수) rồi tính.</p><p>Trong app: gõ <b>2/3</b> hoặc hỗn số <b>1 2/3</b> (có dấu cách).</p>`,
 6:`<p><b>둘레</b> (chu vi) = tổng các cạnh. Hình chữ nhật: (가로 + 세로) × 2. Đa giác đều (정다각형): cạnh × số cạnh.</p><p><b>넓이</b> (diện tích), đơn vị <b>cm²</b> (đọc 제곱센티미터):</p><ul><li>직사각형 (chữ nhật) = 가로 × 세로</li><li>정사각형 (vuông) = cạnh × cạnh</li><li>평행사변형 (bình hành) = 밑변 × 높이</li><li>삼각형 (tam giác) = 밑변 × 높이 ÷ 2</li><li>마름모 (thoi) = đường chéo × đường chéo ÷ 2</li><li>사다리꼴 (thang) = (윗변 + 아랫변) × 높이 ÷ 2</li></ul><p>Đổi đơn vị: 1 m² = 10000 cm²; 1 km² = 1000000 m².</p>`,
 0:`<p>Tổng ôn cả 6 bài của sách 5-1. Câu nào con sai, mẹ chọn lại bài đó ở mục <b>Lộ trình</b> để xem phần giải thích và cho con luyện thêm.</p>`};

/* ---------- giao diện ---------- */
let day=new Date();day.setHours(0,0,0,0);let variant=0,probs=[],curU=2;
const keyNow=()=>ymd(day)+(variant?'#'+variant:'');
const ansKey=()=>'wbm:'+keyNow()+'|'+curU;
const $=id=>document.getElementById(id);
const unitNow=()=>{const o=store.get('wbws:unit');return o!==null&&o!==''&&UNITS[o]?+o:planUnit(day)};

function probHTML(p,n){
  const full=!!(p.ko||p.html||p.lead||p.kind==='list');
  const kw=p.kw?`<div class="kw">${p.kw.map(([k,v])=>`<span><b>${k}</b> = ${v}</span>`).join('')}</div>`:'';
  const q=(p.lead?`<div class="ko-text">${p.lead}</div>`:'')+(p.ko?`<div class="ko-text">${p.ko}</div>`:'')+(p.html?`<div class="fig">${p.html}</div>`:'')+(p.expr?`<div class="expr">${p.expr}</div>`:'')+(p.vi?`<div class="vi-text">${p.vi}</div>`:'')+kw;
  const lab=p.ko?'답':'';let inp;
  if(p.kind==='choice')inp=`<div class="choices" role="group" aria-label="Chọn đáp án câu ${n}">${p.opts.map((o,i)=>`<button type="button" class="ch" data-ch="${o}" data-q="${p.id}">${o}${p.optVi?` <small>${p.optVi[i]}</small>`:''}</button>`).join('')}</div><input type="hidden" id="in-${p.id}">`;
  else inp=`${lab?`<label for="in-${p.id}">${lab}</label>`:''}<input id="in-${p.id}" ${p.kind==='list'?`class="wide" inputmode="text" placeholder="${p.ph}"`:p.kind==='frac'?`inputmode="text" placeholder="${p.ph}"`:p.kind==='dec'?`inputmode="decimal" placeholder="${p.ph}"`:'inputmode="numeric"'} autocomplete="off" aria-label="Đáp số câu ${n}">`;
  const ansT=p.kind==='list'?p.ans.join(', '):p.kind==='frac'?fT(p.ans):p.ans;
  return `<div class="prob${full?' full':''}" id="${p.id}"><div class="row"><span class="qnum">${n}</span><div class="qbody">${q}
   <div class="ans">${inp}${p.uk?`<span class="unit">${p.uk}</span>`:''}<span class="verdict" aria-live="polite"></span></div>
   <div class="sol"><div class="title">Cách giải</div>${p.sol.map(s=>`<div>${s}</div>`).join('')}<div><b>Đáp số: ${ansT}${p.uk?' '+p.uk:''}</b></div></div>
  </div></div></div>`}

function renderRoad(){const o=store.get('wbws:unit'),auto=o===null||o==='',today=ymd(new Date());
  $('road').innerHTML=`<details class="road"><summary>📚 Lộ trình: đang học <b>${UNITS[curU].ko}</b>${auto?'':' (mẹ tự chọn)'}</summary>
   <label class="usel">Chọn bài: <select id="unitSel"><option value="">Theo lộ trình (tự động)</option>${[1,2,3,4,5,6,0].map(k=>`<option value="${k}"${!auto&&+o===k?' selected':''}>${UNITS[k].ko} · ${UNITS[k].vi}</option>`).join('')}</select></label>
   <table class="plan"><thead><tr><th>Thời gian</th><th>Bài</th><th>Giai đoạn</th></tr></thead><tbody>${PLAN.map(p=>{const st=today>p[1]?'done':today>=p[0]?'now':'';
     return `<tr class="${st}"><td>${dm(p[0])} – ${dm(p[1])}</td><td>${UNITS[p[2]].ko}</td><td>${p[3]}${st==='now'?' · <b>đang học</b>':st==='done'?' ✓':''}</td></tr>`}).join('')}</tbody></table>
   <p class="pnote">Lịch học kỳ 1 (từ tháng 3) là dự kiến. Khi biết lịch của lớp con, mẹ chọn bài ở ô trên cho khớp với lớp.</p></details>`;
  $('unitSel').onchange=e=>{const v=e.target.value;if(v==='')store.del('wbws:unit');else store.set('wbws:unit',v);variant=0;render()}}

function render(){
  curU=unitNow();probs=buildSet(curU,keyNow());
  $('eyebrow').textContent=`해법수학 5-1 · ${UNITS[curU].ko}`;
  $('dateLabel').innerHTML=`${DV[day.getDay()]}, ${day.getDate()}/${day.getMonth()+1}/${day.getFullYear()}${variant?` · đề thêm ${variant}`:''}<small>${day.getFullYear()}년 ${day.getMonth()+1}월 ${day.getDate()}일 (${DK[day.getDay()]})</small>`;
  renderRoad();
  let n=0;const nums=arr=>arr.map(p=>probHTML(p,++n)).join('');
  const hasFr=curU===4||curU===5;
  $('sheet').innerHTML=`
  <section><div class="sec-head"><span class="ko">${UNITS[curU].ko}</span><span class="vi">${UNITS[curU].vi}</span></div>
   <details class="guide"><summary>💡 Mẹ cần biết: bài này học gì? (bấm để xem)</summary>${GUIDE[curU]}</details>
   <div class="sec-note">${curU===1?'계산해 보세요. Nhớ thứ tự: ( ) trước → × ÷ → + −, cùng loại thì làm từ trái sang phải.':hasFr?'Kết quả viết dạng phân số tối giản: 2/3, hỗn số viết 1 2/3 (có dấu cách).':'Đọc kỹ đề, gạch dưới các con số. Viết phép tính (식) ra giấy, ghi đáp số (답) vào ô.'}</div>
   <div class="list">${nums(probs.filter(p=>p.sec==='M'))}</div></section>
  <section><div class="sec-head"><span class="ko">복습</span><span class="vi">Ôn bài cũ</span></div>
   <div class="sec-note">Ôn lại để không quên: tính biểu thức, bài có lời văn và các bài đã học.</div>
   <div class="list">${nums(probs.filter(p=>p.sec==='R'))}</div></section>`;
  const saved=jget(ansKey(),{});
  for(const p of probs){const el=$('in-'+p.id);if(saved.a&&saved.a[p.id])el.value=saved.a[p.id];if(p.kind==='choice')markChoice(p.id);else el.addEventListener('input',save)}
  if(saved.graded)grade(false);
  else if(saved.kept&&saved.kept.length){keepCorrect(saved.kept);$('score').innerHTML=`Làm lại ${probs.length-saved.kept.length} câu sai<small>Câu đúng đã giữ lại. Làm xong bấm “Chấm bài”.</small>`}
  else $('score').innerHTML=`Chưa chấm<small>${probs.length} bài · khoảng 30–40 phút</small>`;
  renderHistory()}
function markChoice(id){const v=$('in-'+id).value;document.querySelectorAll(`.ch[data-q="${id}"]`).forEach(b=>{b.classList.toggle('sel',b.dataset.ch===v);b.setAttribute('aria-pressed',b.dataset.ch===v)})}
function save(){const a={};for(const p of probs)a[p.id]=$('in-'+p.id).value;const s=jget(ansKey(),{});s.a=a;store.set(ansKey(),JSON.stringify(s))}
const ints=s=>(s.match(/\d+/g)||[]).map(Number);
function parseFr(v){v=v.trim().replace(/\s+/g,' ');let m;
  if(m=v.match(/^(\d+)$/))return{n:+m[1],d:1,ok:true};
  if(m=v.match(/^(\d+) ?\/ ?(\d+)$/))return{n:+m[1],d:+m[2],ok:gcd(+m[1],+m[2])===1&&+m[2]>0};
  if(m=v.match(/^(\d+) (\d+) ?\/ ?(\d+)$/)){const w=+m[1],a=+m[2],d=+m[3];return{n:w*d+a,d,ok:a<d&&gcd(a,d)===1}}
  return null}
function check(p,v){if(p.kind==='choice')return v===p.ans;
  if(p.kind==='frac'){const f=parseFr(v);return!!f&&f.ok&&f.d>0&&f.n*p.ans[1]===p.ans[0]*f.d}
  if(p.kind==='dec'){const x=parseFloat(v.replace(',','.'));return!isNaN(x)&&Math.abs(x-p.ans)<1e-9}
  const x=ints(v);if(!x.length)return false;
  if(p.kind==='list'){const a=[...new Set(x)].sort((m,n)=>m-n);return a.length===p.ans.length&&a.every((y,i)=>y===p.ans[i])}
  return x.length===1&&x[0]===p.ans}
function grade(persist=true){let ok=0;
  for(const p of probs){const el=$(p.id),v=$('in-'+p.id).value,good=check(p,v);el.classList.toggle('ok',good);el.classList.toggle('bad',!good);
    let msg=good?'Đúng':(v.trim()?'Chưa đúng, xem cách giải':'Chưa làm');
    if(!good&&p.kind==='frac'){const f=parseFr(v);if(f&&!f.ok&&f.n*p.ans[1]===p.ans[0]*f.d)msg='Đúng giá trị nhưng chưa rút gọn (기약분수)'}
    el.querySelector('.verdict').textContent=msg;if(good)ok++}
  $('score').innerHTML=`${ok} / ${probs.length} câu đúng<small>${ok===probs.length?'Tuyệt vời! 참 잘했어요!':'Câu sai đã hiện cách giải. Con làm lại rồi chấm lần nữa.'}</small>`;
  if(persist){save();const s=jget(ansKey(),{});s.graded=true;s.score=ok;store.set(ansKey(),JSON.stringify(s));
    if(!variant)store.set('wbsc:'+ymd(day),JSON.stringify({score:ok,total:probs.length,u:curU}));renderHistory()}}
function renderHistory(){const out=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);
  const s=jget('wbsc:'+ymd(d),null)||(o=>o.graded?{score:o.score,total:15}:null)(jget('wbws:'+ymd(d),{}));
  out.push(`<span class="chip${s?' done':''}">${d.getDate()}/${d.getMonth()+1}: ${s?s.score+'/'+s.total:'–'}</span>`)}
  $('history').innerHTML='<span>7 ngày qua:</span>'+out.join('')}

$('sheet').addEventListener('click',e=>{const b=e.target.closest('.ch');if(!b)return;$('in-'+b.dataset.q).value=b.dataset.ch;markChoice(b.dataset.q);save()});
$('prev').onclick=()=>{day.setDate(day.getDate()-1);variant=0;render()};
$('next').onclick=()=>{day.setDate(day.getDate()+1);variant=0;render()};
$('more').onclick=()=>{variant++;render()};
$('grade').onclick=()=>grade(true);
// Làm lại câu sai: giữ câu đúng (khóa lại, vẫn khoanh tròn), chỉ xóa câu sai
function keepCorrect(kept){for(const p of probs){const el=$(p.id),inp=$('in-'+p.id),k=kept.includes(p.id);
  el.classList.toggle('ok',k);el.classList.remove('bad');el.classList.toggle('kept',k);el.querySelector('.verdict').textContent=k?'Đúng':'';
  if(!k){inp.value='';if(p.kind==='choice')markChoice(p.id)}
  if(p.kind==='choice')document.querySelectorAll(`.ch[data-q="${p.id}"]`).forEach(b=>b.disabled=k);else inp.readOnly=k}}
$('reset').onclick=()=>{const kept=probs.filter(p=>check(p,$('in-'+p.id).value)).map(p=>p.id);
  if(kept.length===probs.length){$('score').innerHTML=`${kept.length} / ${probs.length} câu đúng<small>Con đã làm đúng hết rồi! 참 잘했어요!</small>`;return}
  keepCorrect(kept);save();const s=jget(ansKey(),{});s.graded=false;s.kept=kept;store.set(ansKey(),JSON.stringify(s));
  $('score').innerHTML=`Làm lại ${probs.length-kept.length} câu sai<small>Câu đúng đã giữ lại. Làm xong bấm “Chấm bài”.</small>`;
  const first=probs.find(p=>!kept.includes(p.id));if(first){$(first.id).scrollIntoView({behavior:'smooth',block:'center'})}};
$('clearAll').onclick=()=>{if(confirm('Xóa hết đáp án của đề này để làm lại từ đầu?')){store.del(ansKey());render()}};
function applyToggles(){document.body.classList.toggle('no-vi',!$('tVi').checked);document.body.classList.toggle('show-sol',$('tSol').checked);
  store.set('wbws:opts',JSON.stringify({vi:$('tVi').checked,sol:$('tSol').checked}))}
try{const o=jget('wbws:opts',{});if(o.vi===false)$('tVi').checked=false;if(o.sol)$('tSol').checked=true}catch(e){}
$('tVi').onchange=applyToggles;$('tSol').onchange=applyToggles;applyToggles();
render();
