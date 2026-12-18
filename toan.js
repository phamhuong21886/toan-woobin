/* ===== Toán: lộ trình theo sách 해법수학 5-1 (6 bài) ===== */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const jget=(k,d)=>{try{return JSON.parse(store.get(k)||'')||d}catch(e){return d}};
/* Mục lục theo sách giáo khoa Toán chương trình 2022 (22개정), 9 nhà xuất bản.
   Nội dung bài: a1..a6 = sách 5-1, b1..b6 = sách 5-2; a0/b0 = tổng ôn. */
const PUBS=[['cj1','천재교과서 (한대희)'],['ice','아이스크림미디어'],['dong','동아출판'],['cj2','천재교과서 (박만구)'],['ybm','와이비엠'],['jih','지학사'],['mir','미래엔'],['bis','비상교육'],['did','디딤돌']];
const UV={a1:'Tính hỗn hợp với số tự nhiên',a2:'Ước số và bội số',a3:'Quan hệ tương ứng',a4:'Rút gọn và quy đồng phân số',a5:'Cộng, trừ phân số',a6:'Chu vi và diện tích đa giác',a0:'Tổng ôn cả sách 5-1',
 b1:'Khoảng số và làm tròn',b2:'Nhân phân số',b3:'Hình bằng nhau và đối xứng',b4:'Nhân số thập phân',b5:'Hình hộp chữ nhật, hình lập phương',b6:'Trung bình và khả năng',b0:'Tổng ôn cả sách 5-2'};
const pubNow=()=>{const p=store.get('wbws:pub');return PUBS.some(x=>x[0]===p)?p:'cj1'};
function unitName(k,pub=pubNow()){
  const n={a1:'자연수의 혼합 계산',a2:['ybm','jih','did'].includes(pub)?'배수와 약수':'약수와 배수',a3:'대응 관계',a4:'약분과 통분',a5:'분수의 덧셈과 뺄셈',a6:'다각형의 둘레와 넓이',
   b1:['dong','cj2','bis','did'].includes(pub)?'수의 범위와 올림, 버림, 반올림':'수의 범위와 어림하기',b2:'분수의 곱셈',b3:'합동과 대칭',b4:'소수의 곱셈',b5:['dong','bis','did','ybm'].includes(pub)?'직육면체와 정육면체':'직육면체',b6:'평균과 가능성',a0:'5-1 총정리',b0:'5-2 총정리'}[k];
  const i=k[1]==='0'?0:orderOf(k[0],pub).indexOf(k)+1;return i?`${i}. ${n}`:n}
const orderOf=(book,pub=pubNow())=>book==='a'?(pub==='mir'?['a1','a2','a4','a3','a5','a6']:['a1','a2','a3','a4','a5','a6']):['b1','b2','b3','b4','b5','b6'];
const bookOf=k=>k[0]==='a'?'5-1':'5-2';
const fullName=k=>k[1]==='0'?unitName(k):bookOf(k)+' · '+unitName(k);
// [từ ngày, đến ngày, sách, bài thứ mấy trong sách (0 = tổng ôn), giai đoạn]
const PLAN=[
 ['2026-12-14','2026-12-31','a',2,'Nghỉ đông · học trước'],
 ['2027-01-01','2027-01-10','a',3,'Nghỉ đông · học trước'],
 ['2027-01-11','2027-01-24','a',4,'Nghỉ đông · học trước'],
 ['2027-01-25','2027-02-07','a',5,'Nghỉ đông · học trước'],
 ['2027-02-08','2027-02-21','a',6,'Nghỉ đông · học trước'],
 ['2027-02-22','2027-03-01','a',0,'Ôn trước khi vào lớp 5'],
 ['2027-03-02','2027-03-14','a',1,'Học kỳ 1 · đi cùng lớp'],
 ['2027-03-15','2027-04-04','a',2,'Học kỳ 1 · đi cùng lớp'],
 ['2027-04-05','2027-04-18','a',3,'Học kỳ 1 · đi cùng lớp'],
 ['2027-04-19','2027-05-09','a',4,'Học kỳ 1 · đi cùng lớp'],
 ['2027-05-10','2027-06-06','a',5,'Học kỳ 1 · đi cùng lớp'],
 ['2027-06-07','2027-07-04','a',6,'Học kỳ 1 · đi cùng lớp'],
 ['2027-07-05','2027-07-25','a',0,'Ôn thi cuối học kỳ 1'],
 ['2027-07-26','2027-08-01','b',1,'Nghỉ hè · học trước 5-2'],
 ['2027-08-02','2027-08-08','b',2,'Nghỉ hè · học trước 5-2'],
 ['2027-08-09','2027-08-15','b',3,'Nghỉ hè · học trước 5-2'],
 ['2027-08-16','2027-08-22','b',4,'Nghỉ hè · học trước 5-2'],
 ['2027-08-23','2027-09-12','b',1,'Học kỳ 2 · đi cùng lớp'],
 ['2027-09-13','2027-10-03','b',2,'Học kỳ 2 · đi cùng lớp'],
 ['2027-10-04','2027-10-24','b',3,'Học kỳ 2 · đi cùng lớp'],
 ['2027-10-25','2027-11-14','b',4,'Học kỳ 2 · đi cùng lớp'],
 ['2027-11-15','2027-12-05','b',5,'Học kỳ 2 · đi cùng lớp'],
 ['2027-12-06','2027-12-26','b',6,'Học kỳ 2 · đi cùng lớp'],
 ['2027-12-27','2028-01-16','b',0,'Ôn thi cuối học kỳ 2']];
const planKey=p=>p[3]?orderOf(p[2])[p[3]-1]:p[2]+'0';
const DK=['일','월','화','수','목','금','토'],DV=['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dm=s=>{const [y,m,d]=s.split('-');return `${+d}/${+m}`};
function planUnit(d){const s=ymd(d);for(const p of PLAN)if(s>=p[0]&&s<=p[1])return planKey(p);return s<PLAN[0][0]?'a2':'b0'}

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

/* ========== Sách 5-2 ========== */
const YN=['예','아니요'],YNV=['Có','Không'];
const pAfter=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c%28?'은':'는'}; // 은/는 theo chữ cuối
/* ---------- 5-2 bài 1: 수의 범위와 어림하기 ---------- */
const RG={이상:['lớn hơn hoặc bằng',true],이하:['nhỏ hơn hoặc bằng',true],초과:['lớn hơn',false],미만:['nhỏ hơn',false]};
const B1={
 count(R){const a=R.int(10,40),b=a+R.int(5,20),[t1,t2]=R.pick([['이상','이하'],['초과','미만'],['이상','미만'],['초과','이하']]);
  const lo=RG[t1][1]?a:a+1,hi=RG[t2][1]?b:b-1;
  return{ko:`${a} ${t1} ${b} ${t2}인 자연수는 모두 몇 개일까요?`,vi:`Có bao nhiêu số tự nhiên ${RG[t1][0]} ${a} và ${RG[t2][0]} ${b}?`,kw:[[t1,RG[t1][0]],[t2,RG[t2][0]]],kind:'num',ans:hi-lo+1,uk:'개',
   sol:[`${t1}: ${RG[t1][1]?`có tính ${a}`:`không tính ${a}`}; ${t2}: ${RG[t2][1]?`có tính ${b}`:`không tính ${b}`}`,`Các số từ ${lo} đến ${hi}: ${hi} − ${lo} + 1 = ${hi-lo+1} (số)`]}},
 inRange(R){const a=R.int(10,40),b=a+R.int(6,15),[t1,t2]=R.pick([['이상','이하'],['초과','미만'],['이상','미만'],['초과','이하']]);const x=R.pick([a,b,a+1,b-1,a-1,b+1,a+3]);
  const ok=(RG[t1][1]?x>=a:x>a)&&(RG[t2][1]?x<=b:x<b);
  return{ko:`${x}${j(x,'는')} '${a} ${t1} ${b} ${t2}인 수'에 포함됩니까?`,vi:`Số ${x} có thuộc nhóm "số ${RG[t1][0]} ${a} và ${RG[t2][0]} ${b}" không?`,kw:[[t1,RG[t1][0]],[t2,RG[t2][0]],['포함됩니까','có thuộc không']],kind:'choice',opts:YN,optVi:YNV,ans:ok?'예':'아니요',
   sol:[`${t1} ${a}: ${RG[t1][1]?'tính cả':'không tính'} ${a}; ${t2} ${b}: ${RG[t2][1]?'tính cả':'không tính'} ${b}`,`${x} → ${ok?'thuộc (예)':'không thuộc (아니요)'}`]}},
 round(R){const [kind,kv]=R.pick([['올림','làm tròn lên'],['버림','bỏ phần lẻ (làm tròn xuống)'],['반올림','làm tròn (từ 5 trở lên thì lên)']]),[pl,u,pv]=R.pick([['십',10,'chục'],['백',100,'trăm'],['천',1000,'nghìn']]);
  let n;do{n=R.int(1001,9999)}while(n%u===0);const lo=Math.floor(n/u)*u,ans=kind==='올림'?lo+u:kind==='버림'?lo:(n-lo>=u/2?lo+u:lo);
  return{ko:`${n}${j(n,'를')} ${pl}의 자리까지 ${kind}하여 나타내세요.`,vi:`${kv[0].toUpperCase()+kv.slice(1)} số ${n} đến hàng ${pv}.`,kw:[[kind,kv],[pl+'의 자리','hàng '+pv]],kind:'num',ans,
   sol:kind==='반올림'?[`Xem chữ số ngay sau hàng ${pv}: ${Math.floor((n%u)/(u/10))}`,`${(n-lo)>=u/2?'Từ 5 trở lên → làm tròn lên':'Nhỏ hơn 5 → bỏ đi'}: ${ans}`]:[`${kind==='올림'?'Phần sau hàng '+pv+' khác 0 → tăng hàng '+pv+' thêm 1, phía sau thành 0':'Bỏ hết phần sau hàng '+pv+' (thành 0)'}`,`${n} → ${ans}`]}},
 boat(R){let n,c;do{n=R.int(23,95);c=R.pick([5,6,8,10,12])}while(n%c===0);const q=Math.floor(n/c);
  return{ko:`학생 ${n}명이 한 번에 ${c}명까지 탈 수 있는 보트를 모두 타려고 합니다. 보트는 적어도 몇 번 운행해야 할까요?`,vi:`${n} học sinh đi thuyền, mỗi chuyến chở tối đa ${c} người. Thuyền phải chạy ít nhất mấy chuyến để chở hết?`,kw:[['한 번에','mỗi lần'],['까지','tối đa'],['적어도','ít nhất'],['운행','chạy (chuyến)']],kind:'num',ans:q+1,uk:'번',
   sol:[`${n} ÷ ${c} = ${q} dư ${n%c}`,`Còn ${n%c} bạn chưa đi nên cần thêm 1 chuyến (올림): ${q} + 1 = ${q+1} (chuyến)`]}},
 coins(R){let m;do{m=R.int(25,198)*50}while(m%1000===0);
  return{ko:`동전 ${m}원을 1000원짜리 지폐로 바꾸려고 합니다. 1000원짜리 지폐로 최대 몇 장까지 바꿀 수 있을까요?`,vi:`Đổi ${m} won tiền xu sang tờ 1000 won. Đổi được nhiều nhất mấy tờ?`,kw:[['동전','tiền xu'],['지폐','tiền giấy'],['바꾸려고','muốn đổi'],['최대','nhiều nhất']],kind:'num',ans:Math.floor(m/1000),uk:'장',
   sol:[`Phần dưới 1000 won không đổi được → bỏ đi (버림)`,`${m} → ${Math.floor(m/1000)*1000} → ${Math.floor(m/1000)} tờ`]}},
 ride(R){const h=R.pick([120,125,130,135,140]),names=R.shuffle(['민준','서연','도윤','하윤','지호','수아']);const hs=names.map((_,i)=>i===0?h:h+R.pick([-9,-6,-3,-1,1,2,4,7]));
  const c=hs.filter(x=>x>=h).length;
  return{ko:`키가 ${h} cm 이상인 사람만 탈 수 있는 놀이기구가 있습니다. 다음 학생 중 이 놀이기구를 탈 수 있는 학생은 몇 명일까요?`,vi:`Trò chơi chỉ cho người cao từ ${h} cm trở lên (이상). Trong các bạn dưới đây, mấy bạn được chơi?`,
   html:`<table class="rt"><tr>${names.map(n=>`<th>${n}</th>`).join('')}</tr><tr>${hs.map(x=>`<td>${x}</td>`).join('')}</tr></table>`,kw:[['키','chiều cao'],['이상','từ … trở lên (tính cả)'],['놀이기구','trò chơi']],kind:'num',ans:c,uk:'명',
   sol:[`${h} 이상 = cao ${h} cm hoặc hơn (tính cả ${h})`,`Các bạn: ${names.filter((_,i)=>hs[i]>=h).join(', ')} → ${c} bạn`]}}};

/* ---------- 5-2 bài 2: 분수의 곱셈 ---------- */
const mulF=(a,b)=>red(a[0]*b[0],a[1]*b[1]);
const mSteps=(a,b)=>{const out=[];if(a[1]>1&&(a[0]>a[1]))out.push(`Đổi hỗn số ra phân số: ${fT(a)} = ${a[0]}/${a[1]}`);if(b[1]>1&&(b[0]>b[1]))out.push(`Đổi hỗn số ra phân số: ${fT(b)} = ${b[0]}/${b[1]}`);
  out.push(`Tử × tử, mẫu × mẫu: (${a[0]} × ${b[0]}) / (${a[1]} × ${b[1]}) = ${a[0]*b[0]}/${a[1]*b[1]}`);const r=mulF(a,b);if(r[0]!==a[0]*b[0]||r[0]>=r[1])out.push(`Rút gọn: = ${fT(r)}`);return out};
const B2={
 frNat(R){const a=properFr(R,2,12),n=R.int(2,9);return{expr:`${FR(a[0],a[1])} × ${n} =`,kind:'frac',ans:mulF(a,[n,1]),ph:FRPH,sol:mSteps(a,[n,1])}},
 natFr(R){const a=properFr(R,2,12),n=R.int(2,30);return{expr:`${n} × ${FR(a[0],a[1])} =`,kind:'frac',ans:mulF([n,1],a),ph:FRPH,sol:mSteps([n,1],a)}},
 mixNat(R){const a=mixedFr(R,1,3,2,8),n=R.int(2,6);return{expr:`${fH(a)} × ${n} =`,kind:'frac',ans:mulF(a,[n,1]),ph:FRPH,sol:mSteps(a,[n,1])}},
 frFr(R){const a=properFr(R,2,10),b=properFr(R,2,10);return{expr:`${FR(a[0],a[1])} × ${FR(b[0],b[1])} =`,kind:'frac',ans:mulF(a,b),ph:FRPH,sol:mSteps(a,b)}},
 mixMix(R){const a=mixedFr(R,1,2,2,5),b=mixedFr(R,1,2,2,5);return{expr:`${fH(a)} × ${fH(b)} =`,kind:'frac',ans:mulF(a,b),ph:FRPH,sol:mSteps(a,b)}},
 words:[
  R=>{const a=properFr(R,2,9),b=properFr(R,2,9);return{ko:`길이가 ${FR(a[0],a[1])} m인 끈의 ${FR(b[0],b[1])}${j(b[0],'를')} 사용했습니다. 사용한 끈은 몇 m일까요?`,vi:`Có sợi dây dài ${FR(a[0],a[1])} m, đã dùng ${FR(b[0],b[1])} sợi dây. Đã dùng bao nhiêu mét?`,kw:[['끈','sợi dây'],['~의','(phân số) của'],['사용했습니다','đã dùng']],kind:'frac',ans:mulF(a,b),uk:'m',ph:FRPH,sol:[`"${FR(b[0],b[1])} của ${FR(a[0],a[1])}" là phép nhân`,...mSteps(a,b)]}},
  R=>{const a=mixedFr(R,2,4,2,6),n=R.int(2,5);return{ko:`한 시간에 ${fH(a)} km를 걷는 사람이 같은 빠르기로 ${n}시간 동안 걸었습니다. 걸은 거리는 모두 몇 km일까요?`,vi:`Một người đi bộ mỗi giờ ${fH(a)} km. Đi đều trong ${n} giờ thì đi được bao nhiêu km?`,kw:[['한 시간에','mỗi giờ'],['같은 빠르기로','cùng tốc độ'],['동안','trong (thời gian)']],kind:'frac',ans:mulF(a,[n,1]),uk:'km',ph:FRPH,sol:mSteps(a,[n,1])}},
  R=>{const a=properFr(R,2,6),k=R.int(3,6),N=a[1]*k;return{ko:`우리 반 학생 ${N}명 중에서 ${FR(a[0],a[1])}${j(a[0],'는')} 여학생입니다. 우리 반 여학생은 몇 명일까요?`,vi:`Lớp có ${N} học sinh, trong đó ${FR(a[0],a[1])} là nữ. Lớp có bao nhiêu bạn nữ?`,kw:[['중에서','trong số'],['여학생','học sinh nữ']],kind:'num',ans:N*a[0]/a[1],uk:'명',sol:[`${N} × ${a[0]}/${a[1]} = ${N} ÷ ${a[1]} × ${a[0]}`,`= ${k} × ${a[0]} = ${k*a[0]} (bạn)`]}},
  R=>{const a=properFr(R,2,5),b=properFr(R,2,5);return{ko:`우리 반 학생의 ${FR(a[0],a[1])}${j(a[0],'는')} 남학생이고, 남학생의 ${FR(b[0],b[1])}${j(b[0],'는')} 안경을 썼습니다. 안경을 쓴 남학생은 우리 반 전체의 몇 분의 몇일까요?`,vi:`${FR(a[0],a[1])} số học sinh của lớp là nam; ${FR(b[0],b[1])} số bạn nam đeo kính. Bạn nam đeo kính chiếm mấy phần của cả lớp?`,kw:[['남학생','học sinh nam'],['안경을 썼습니다','đeo kính'],['전체의','của cả (lớp)']],kind:'frac',ans:mulF(a,b),ph:FRPH,sol:[`Phần của phần → nhân: ${a[0]}/${a[1]} × ${b[0]}/${b[1]}`,...mSteps(a,b)]}}]};

/* ---------- 5-2 bài 3: 합동과 대칭 ---------- */
function congSVG(lab){const T=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  return `<svg class="shape" viewBox="0 0 330 160" role="img" aria-label="hai tam giác bằng nhau"><polygon points="60,30 20,130 150,130" class="s"/><polygon points="270,130 310,30 180,30" class="s"/>
   ${T(60,22,'ㄱ')}${T(10,145,'ㄴ')}${T(160,145,'ㄷ')}${T(270,150,'ㄹ')}${T(318,24,'ㅁ')}${T(172,24,'ㅂ')}${lab}</svg>`}
const SHAPES3=[['정삼각형',3,'tam giác đều',false,true],['정사각형',4,'hình vuông',true,true],['정오각형',5,'ngũ giác đều',false,true],['정육각형',6,'lục giác đều',true,true],['정팔각형',8,'bát giác đều',true,true],['직사각형',2,'hình chữ nhật',true,true],['마름모',2,'hình thoi',true,true],['평행사변형',0,'hình bình hành',true,false]];
const B3={
 congSide(R){let a,b,c;do{a=R.int(4,12);b=R.int(5,14);c=R.int(5,14)}while(a+b<=c||a+c<=b||b+c<=a||a===b||b===c||a===c);
  // ㄱㄴ=a, ㄴㄷ=b, ㄷㄱ=c ; ㄹ↔ㄱ, ㅁ↔ㄴ, ㅂ↔ㄷ
  const [q,ans,cor]=R.pick([['ㄹㅁ',a,'ㄱㄴ'],['ㅁㅂ',b,'ㄴㄷ'],['ㄹㅂ',c,'ㄱㄷ']]);
  const lab=`<text x="28" y="78">${a} cm</text><text x="85" y="150" text-anchor="middle">${b} cm</text><text x="112" y="74">${c} cm</text>`;
  return{ko:`두 삼각형은 서로 합동입니다. 변 ${q}의 길이는 몇 cm일까요?`,vi:`Hai tam giác bằng nhau (합동). Cạnh ${q} dài bao nhiêu cm?`,html:congSVG(lab),kw:[['합동','bằng nhau (trùng khít)'],['변','cạnh'],['대응변','cạnh tương ứng']],kind:'num',ans,uk:'cm',
   sol:[`Đỉnh tương ứng (대응점): ㄱ↔ㄹ, ㄴ↔ㅁ, ㄷ↔ㅂ`,`Cạnh ${q} tương ứng với cạnh ${cor} → ${ans} cm`]}},
 congAngle(R){const B=R.pick([40,45,50,55,60,65,70]),C=R.pick([30,35,40,45,50,55]);const A=180-B-C;
  const lab=`<text x="30" y="122">${B}°</text><text x="128" y="122">${C}°</text>`;
  return{ko:`두 삼각형은 서로 합동입니다. 각 ㅂㄹㅁ의 크기는 몇 도일까요?`,vi:`Hai tam giác bằng nhau. Góc ㅂㄹㅁ (góc ở đỉnh ㄹ) bằng bao nhiêu độ?`,html:congSVG(lab),kw:[['합동','bằng nhau'],['각','góc'],['몇 도','bao nhiêu độ']],kind:'num',ans:A,uk:'°',
   sol:[`Góc ở ㄹ tương ứng với góc ở ㄱ`,`Tổng ba góc tam giác = 180°: 180 − ${B} − ${C} = ${A}°`]}},
 axes(R){const s=R.pick(SHAPES3.filter(x=>x[1]));return{ko:`${s[0]}의 대칭축은 모두 몇 개일까요?`,vi:`${s[2][0].toUpperCase()+s[2].slice(1)} có tất cả mấy trục đối xứng?`,kw:[['대칭축','trục đối xứng']],kind:'num',ans:s[1],uk:'개',
   sol:[s[0].startsWith('정')?`Đa giác đều có số trục đối xứng bằng số cạnh: ${s[1]}`:`${s[0]} có 2 trục đối xứng`]}},
 pointSym(R){const s=R.pick(SHAPES3);return{ko:`${s[0]}${pAfter(s[0])} 점대칭도형입니까?`,vi:`${s[2][0].toUpperCase()+s[2].slice(1)} có phải hình đối xứng tâm không?`,kw:[['점대칭도형','hình đối xứng tâm (xoay 180° trùng khít)']],kind:'choice',opts:YN,optVi:YNV,ans:s[3]?'예':'아니요',
   sol:[`Thử xoay hình 180° quanh tâm: ${s[3]?'trùng khít → 예':'không trùng khít → 아니요'}`]}},
 lineSym(R){const s=R.pick(SHAPES3);return{ko:`${s[0]}${pAfter(s[0])} 선대칭도형입니까?`,vi:`${s[2][0].toUpperCase()+s[2].slice(1)} có phải hình đối xứng trục không?`,kw:[['선대칭도형','hình đối xứng trục (gập đôi trùng khít)']],kind:'choice',opts:YN,optVi:YNV,ans:s[4]?'예':'아니요',
   sol:[`Thử gập đôi theo một đường thẳng: ${s[4]?'có cách gập trùng khít → 예':'không có cách gập nào trùng khít → 아니요'}`]}},
 pointDist(R){const x=R.int(3,15);return{ko:`점대칭도형에서 대칭의 중심 ㅇ부터 점 ㄱ까지의 거리가 ${x} cm입니다. 점 ㄱ과 점 ㄱ의 대응점 사이의 거리는 몇 cm일까요?`,vi:`Trong hình đối xứng tâm, từ tâm ㅇ đến điểm ㄱ dài ${x} cm. Khoảng cách giữa ㄱ và điểm tương ứng của nó là bao nhiêu cm?`,kw:[['대칭의 중심','tâm đối xứng'],['대응점','điểm tương ứng'],['거리','khoảng cách']],kind:'num',ans:2*x,uk:'cm',
   sol:[`Tâm đối xứng nằm chính giữa hai điểm tương ứng`,`${x} × 2 = ${2*x} (cm)`]}}};

/* ---------- 5-2 bài 4: 소수의 곱셈 ---------- */
const dfmt=(n,p)=>{let s=(n/10**p).toFixed(p);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s};
const decInt=(R,p)=>{let a;do{a=R.int(p===1?2:11,p===1?99:999)}while(a%10===0);return a};
const dSteps=(a,pa,b,pb)=>[`Tính như số tự nhiên: ${a} × ${b} = ${a*b}`,`Phần thập phân có tất cả ${pa+pb} chữ số → ${dfmt(a*b,pa+pb)}`];
const B4={
 decNat(R){const p=R.int(1,2),a=decInt(R,p),n=R.int(2,9);return{expr:`${dfmt(a,p)} × ${n} =`,kind:'dec',ans:+dfmt(a*n,p),ph:'vd: 2.5',sol:dSteps(a,p,n,0)}},
 natDec(R){const p=R.int(1,2),a=decInt(R,p),n=R.int(2,30);return{expr:`${n} × ${dfmt(a,p)} =`,kind:'dec',ans:+dfmt(a*n,p),ph:'vd: 2.5',sol:dSteps(n,0,a,p)}},
 decDec(R){const pa=1,pb=R.int(1,2),a=decInt(R,pa),b=decInt(R,pb);return{expr:`${dfmt(a,pa)} × ${dfmt(b,pb)} =`,kind:'dec',ans:+dfmt(a*b,pa+pb),ph:'vd: 2.5',sol:dSteps(a,pa,b,pb)}},
 shift(R){const a=decInt(R,2),t=R.pick([10,100,1000,0.1,0.01]);const ans=t>=1?+dfmt(a*t,2):+dfmt(a,2+(t===0.1?1:2));
  return{expr:`${dfmt(a,2)} × ${t} =`,kind:'dec',ans,ph:'vd: 2.5',sol:[t>=1?`Nhân ${t}: dời dấu chấm sang phải ${String(t).length-1} chữ số`:`Nhân ${t}: dời dấu chấm sang trái ${t===0.1?1:2} chữ số`,`= ${ans}`]}},
 words:[
  R=>{const x=decInt(R,1),n=R.int(3,9);return{ko:`우유가 한 병에 ${dfmt(x,1)} L씩 들어 있습니다. ${n}병에 들어 있는 우유는 모두 몇 L일까요?`,vi:`Mỗi chai có ${dfmt(x,1)} lít sữa. ${n} chai có tất cả bao nhiêu lít?`,kw:[['한 병에','mỗi chai'],['씩','mỗi'],['모두','tất cả']],kind:'dec',ans:+dfmt(x*n,1),uk:'L',ph:'vd: 2.5',sol:[`${dfmt(x,1)} × ${n}`,...dSteps(x,1,n,0)]}},
  R=>{const x=decInt(R,1),y=decInt(R,1);return{ko:`1 m의 무게가 ${dfmt(x,1)} kg인 철근이 있습니다. 이 철근 ${dfmt(y,1)} m의 무게는 몇 kg일까요?`,vi:`Thanh thép nặng ${dfmt(x,1)} kg mỗi mét. ${dfmt(y,1)} m thép nặng bao nhiêu kg?`,kw:[['무게','cân nặng'],['철근','thanh thép']],kind:'dec',ans:+dfmt(x*y,2),uk:'kg',ph:'vd: 2.5',sol:[`${dfmt(x,1)} × ${dfmt(y,1)}`,...dSteps(x,1,y,1)]}},
  R=>{const w=R.int(28,45),t=R.pick([12,13,14,15,16,18,21,22,24]);return{ko:`민수의 몸무게는 ${w} kg이고, 아버지의 몸무게는 민수 몸무게의 ${dfmt(t,1)}배입니다. 아버지의 몸무게는 몇 kg일까요?`,vi:`Minsu nặng ${w} kg. Bố nặng gấp ${dfmt(t,1)} lần Minsu. Bố nặng bao nhiêu kg?`,kw:[['몸무게','cân nặng'],['배','gấp … lần']],kind:'dec',ans:+dfmt(w*t,1),uk:'kg',ph:'vd: 2.5',sol:[`${w} × ${dfmt(t,1)}`,...dSteps(w,0,t,1)]}}]};

/* ---------- 5-2 bài 5: 직육면체 ---------- */
function boxSVG(a,b,c){const T=(x,y,s,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}">${s}</text>`,L=(x1,y1,x2,y2,h)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${h?'h':'e'}"/>`;
  return `<svg class="shape" viewBox="0 0 300 160" role="img" aria-label="hình hộp chữ nhật"><polygon points="40,50 190,50 240,15 240,95 190,130 40,130" class="s"/>
  ${L(40,50,190,50)}${L(190,50,190,130)}${L(40,50,90,15)}${L(90,15,240,15)}${L(190,50,240,15)}${L(90,15,90,95,1)}${L(90,95,240,95,1)}${L(40,130,90,95,1)}
  ${a?T(115,148,a)+T(34,95,b,'end')+T(226,120,c,'start'):''}</svg>`}
const B5={
 counts(R){const [w,n,v,p]=R.pick([['면',6,'mặt','은'],['모서리',12,'cạnh','는'],['꼭짓점',8,'đỉnh','은']]);return{ko:`직육면체의 ${w}${p} 모두 몇 개일까요?`,vi:`Hình hộp chữ nhật có tất cả mấy ${v}?`,kw:[['면','mặt'],['모서리','cạnh'],['꼭짓점','đỉnh']],kind:'num',ans:n,uk:'개',sol:[`Hình hộp chữ nhật: 6 mặt, 12 cạnh, 8 đỉnh`]}},
 hidden(R){const [w,n,v,p]=R.pick([['보이지 않는 모서리',3,'cạnh không nhìn thấy (nét đứt)','는'],['보이지 않는 꼭짓점',1,'đỉnh không nhìn thấy','은'],['보이는 면',3,'mặt nhìn thấy','은'],['보이는 모서리',9,'cạnh nhìn thấy','는'],['보이는 꼭짓점',7,'đỉnh nhìn thấy','은']]);
  return{ko:`직육면체의 겨냥도에서 ${w}${p} 몇 개일까요?`,vi:`Trên hình vẽ phối cảnh (겨냥도) của hình hộp, có mấy ${v}?`,html:boxSVG(),kw:[['겨냥도','hình vẽ phối cảnh'],['보이지 않는','không nhìn thấy'],['보이는','nhìn thấy']],kind:'num',ans:n,uk:'개',
   sol:[`Nét đứt = không nhìn thấy: 3 cạnh, 1 đỉnh. Nhìn thấy: 9 cạnh, 7 đỉnh, 3 mặt`]}},
 edgeSum(R){const a=R.int(4,15),b=R.int(3,12),c=R.int(3,10);return{ko:`직육면체의 모든 모서리 길이의 합은 몇 cm일까요?`,vi:`Tổng độ dài tất cả các cạnh của hình hộp chữ nhật là bao nhiêu cm?`,html:boxSVG(a+' cm',b+' cm',c+' cm'),kw:[['모든 모서리','tất cả các cạnh'],['합','tổng']],kind:'num',ans:4*(a+b+c),uk:'cm',
   sol:[`Mỗi độ dài có 4 cạnh bằng nhau`,`(${a} + ${b} + ${c}) × 4 = ${4*(a+b+c)} (cm)`]}},
 cubeRev(R){const s=R.int(3,15);return{ko:`정육면체의 모든 모서리 길이의 합이 ${12*s} cm입니다. 한 모서리의 길이는 몇 cm일까요?`,vi:`Tổng độ dài các cạnh của hình lập phương là ${12*s} cm. Mỗi cạnh dài bao nhiêu cm?`,kw:[['정육면체','hình lập phương'],['한 모서리','một cạnh']],kind:'num',ans:s,uk:'cm',sol:[`Hình lập phương có 12 cạnh bằng nhau`,`${12*s} ÷ 12 = ${s} (cm)`]}},
 relation(R){const [w,n,v,p]=R.pick([['한 면과 평행한 면',1,'mặt song song với một mặt','은'],['한 면과 수직인 면',4,'mặt vuông góc với một mặt','은'],['한 꼭짓점에서 만나는 모서리',3,'cạnh gặp nhau tại một đỉnh','는'],['한 꼭짓점에서 만나는 면',3,'mặt gặp nhau tại một đỉnh','은']]);
  return{ko:`직육면체에서 ${w}${p} 모두 몇 개일까요?`,vi:`Trong hình hộp chữ nhật, có mấy ${v}?`,kw:[['평행한','song song'],['수직인','vuông góc'],['만나는','gặp nhau']],kind:'num',ans:n,uk:'개',sol:[`Mỗi mặt có 1 mặt song song (đối diện) và 4 mặt vuông góc; mỗi đỉnh có 3 cạnh, 3 mặt gặp nhau`]}}};

/* ---------- 5-2 bài 6: 평균과 가능성 ---------- */
const EVENTS=[['주사위를 한 번 굴릴 때 7의 눈이 나올','Gieo xúc xắc một lần, ra mặt 7 chấm',0],['동전을 한 번 던질 때 그림 면이 나올','Tung đồng xu một lần, ra mặt hình',1],
 ['흰 공만 3개 들어 있는 주머니에서 공 1개를 꺼낼 때 흰 공일','Túi chỉ có 3 bóng trắng, lấy 1 bóng ra là bóng trắng',2],['검은 공만 4개 들어 있는 주머니에서 공 1개를 꺼낼 때 흰 공일','Túi chỉ có 4 bóng đen, lấy ra được bóng trắng',0],
 ['빨간 공 1개와 파란 공 1개가 들어 있는 주머니에서 공 1개를 꺼낼 때 빨간 공일','Túi có 1 bóng đỏ và 1 bóng xanh, lấy ra bóng đỏ',1],['주사위를 한 번 굴릴 때 6 이하의 눈이 나올','Gieo xúc xắc một lần, ra số chấm nhỏ hơn hoặc bằng 6',2],
 ['주사위를 한 번 굴릴 때 짝수의 눈이 나올','Gieo xúc xắc một lần, ra số chấm chẵn',1],['1월 다음에 2월이 올','Sau tháng 1 là tháng 2',2]];
const CH=['불가능하다','반반이다','확실하다'],CHV=['không thể','một nửa','chắc chắn'],CHN=[[0,1],[1,2],[1,1]];
const B6={
 avg(R){const n=R.int(4,5),m=R.int(25,80);let d;do{d=Array.from({length:n-1},()=>R.int(-12,12));}while(Math.abs(d.reduce((a,b)=>a+b,0))>12);d.push(-d.reduce((a,b)=>a+b,0));const v=d.map(x=>m+x);const nm=R.pick(NAMES);
  return{ko:`${nm[0]}이가 ${n}일 동안 줄넘기를 한 횟수입니다. 하루 평균 몇 회 했을까요?`,vi:`Số lần nhảy dây của ${nm[1]} trong ${n} ngày. Trung bình mỗi ngày nhảy bao nhiêu lần?`,html:`<table class="rt"><tr>${v.map((_,i)=>`<th>${i+1}일</th>`).join('')}</tr><tr>${v.map(x=>`<td>${x}</td>`).join('')}</tr></table>`,kw:[['평균','trung bình'],['하루','một ngày'],['횟수','số lần']],kind:'num',ans:m,uk:'회',
   sol:[`Trung bình = tổng ÷ số ngày`,`(${v.join(' + ')}) ÷ ${n} = ${m*n} ÷ ${n} = ${m}`]}},
 missing(R){const m=R.int(30,45),v=[m+R.int(-5,5),m+R.int(-5,5),m+R.int(-5,5)],x=4*m-v[0]-v[1]-v[2];if(x<20)return B6.missing(R);const nm=R.shuffle(['지민','서준','하은','도현']);
  return{ko:`네 사람의 몸무게의 평균은 ${m} kg입니다. ${nm[0]} ${v[0]} kg, ${nm[1]} ${v[1]} kg, ${nm[2]} ${v[2]} kg일 때, ${nm[3]}의 몸무게는 몇 kg일까요?`,vi:`Cân nặng trung bình của 4 người là ${m} kg. ${nm[0]} ${v[0]} kg, ${nm[1]} ${v[1]} kg, ${nm[2]} ${v[2]} kg. ${nm[3]} nặng bao nhiêu kg?`,kw:[['평균','trung bình'],['몸무게','cân nặng']],kind:'num',ans:x,uk:'kg',
   sol:[`Tổng 4 người = trung bình × 4 = ${m} × 4 = ${4*m}`,`${nm[3]} = ${4*m} − ${v[0]} − ${v[1]} − ${v[2]} = ${x} (kg)`]}},
 total(R){const n=R.int(4,8),m=R.int(130,150);return{ko:`한 모둠 학생 ${n}명의 키의 평균은 ${m} cm입니다. 이 모둠 학생들의 키의 합은 몇 cm일까요?`,vi:`Chiều cao trung bình của ${n} bạn trong nhóm là ${m} cm. Tổng chiều cao của cả nhóm là bao nhiêu cm?`,kw:[['평균','trung bình'],['합','tổng']],kind:'num',ans:n*m,uk:'cm',sol:[`Tổng = trung bình × số người`,`${m} × ${n} = ${m*n} (cm)`]}},
 chance(R){const e=R.pick(EVENTS);return{ko:`${e[0]} 가능성을 말로 표현하면 어느 것일까요?`,vi:`${e[1]}: khả năng là gì?`,kw:[['가능성','khả năng']],kind:'choice',opts:CH,optVi:CHV,ans:CH[e[2]],sol:[`${CH[e[2]]} (${CHV[e[2]]})`]}},
 chanceNum(R){const e=R.pick(EVENTS);return{ko:`${e[0]} 가능성을 수로 표현해 보세요.`,vi:`${e[1]}: viết khả năng thành số (0, 1/2 hoặc 1).`,kw:[['가능성','khả năng'],['수로','bằng số']],kind:'frac',ans:CHN[e[2]],ph:'0, 1/2 hoặc 1',sol:[`불가능하다 = 0, 반반이다 = 1/2, 확실하다 = 1`,`→ ${CH[e[2]]} = ${fT(CHN[e[2]])}`]}}};

/* ---------- dựng đề: 9 câu bài chính + 6 câu ôn ---------- */
const POOL={
 a1:[U1expr,U1expr,U1unknown,R=>U1word(R)],
 a2:['div','mul','commonDiv','gcd','lcm','commonMul','isMul','gcdWord','lcmWord'].map(k=>R=>U2[k](R)),
 a3:[U3.table,U3.reverse,...U3.words],
 a4:['equiv','reduce','common','commonNum','cmp','dec','pizza','milk'].map(k=>R=>U4[k](R)),
 a5:[U5.add,U5.sub,U5.addMixed,U5.subMixed,U5.unknown,...U5.words],
 a6:[U6.regPerim,U6.rectPerim,R=>U6.area(R),U6.areaRev,U6.unitConv,U6.rectPerimRev,...U6.words],
 b1:['count','inRange','round','round','boat','coins','ride'].map(k=>R=>B1[k](R)),
 b2:[B2.frNat,B2.natFr,B2.mixNat,B2.frFr,B2.mixMix,...B2.words],
 b3:['congSide','congAngle','axes','pointSym','lineSym','pointDist'].map(k=>R=>B3[k](R)),
 b4:[B4.decNat,B4.natDec,B4.decDec,B4.shift,...B4.words],
 b5:['counts','hidden','edgeSum','cubeRev','relation'].map(k=>R=>B5[k](R)),
 b6:['avg','missing','total','chance','chanceNum'].map(k=>R=>B6[k](R))};
const MAIN={
 a1:R=>[U1expr(R),U1expr(R),U1expr(R),U1expr(R),U1unknown(R),...R.shuffle(WK).slice(0,4).map(k=>U1word(R,k))],
 a2:R=>['div','mul','commonDiv','gcd','lcm','commonMul','isMul','gcdWord','lcmWord'].map(k=>U2[k](R)),
 a3:R=>[U3.table(R),U3.table(R),U3.reverse(R),...R.shuffle(U3.words).slice(0,6).map(f=>f(R))],
 a4:R=>['equiv','reduce','reduce','common','commonNum','cmp','dec','pizza','milk'].map(k=>U4[k](R)),
 a5:R=>[U5.add(R),U5.sub(R),U5.addMixed(R),U5.subMixed(R),U5.unknown(R),...R.shuffle(U5.words).map(f=>f(R))],
 a6:R=>[U6.regPerim(R),U6.rectPerim(R),...R.shuffle(['rect','para','tri','rhombus','trap']).slice(0,3).map(t=>U6.area(R,t)),U6.areaRev(R),U6.unitConv(R),U6.rectPerimRev(R),R.pick(U6.words)(R)],
 b1:R=>['count','count','inRange','round','round','round','boat','coins','ride'].map(k=>B1[k](R)),
 b2:R=>[B2.frNat(R),B2.natFr(R),B2.mixNat(R),B2.frFr(R),B2.mixMix(R),...B2.words.map(f=>f(R))],
 b3:R=>['congSide','congSide','congAngle','axes','axes','pointSym','lineSym','pointSym','pointDist'].map(k=>B3[k](R)),
 b4:R=>[B4.decNat(R),B4.natDec(R),B4.decDec(R),B4.decDec(R),B4.shift(R),B4.shift(R),...B4.words.map(f=>f(R))],
 b5:R=>['counts','counts','hidden','hidden','edgeSum','edgeSum','cubeRev','relation','relation'].map(k=>B5[k](R)),
 b6:R=>['avg','avg','missing','missing','total','chance','chance','chanceNum','chanceNum'].map(k=>B6[k](R)),
 a0:R=>['a2','a3','a4','a5','a6',...R.shuffle(['a3','a4','a5','a6']).slice(0,4)].map(u=>R.pick(POOL[u])(R)),
 b0:R=>['b1','b2','b3','b4','b5','b6',...R.shuffle(['b1','b2','b4','b6']).slice(0,3)].map(u=>R.pick(POOL[u])(R))};
function prevOf(k){const book=k[0];if(k[1]==='0')return book==='a'?['a4','a5','a6']:orderOf('b');
  const ord=orderOf(book),l=ord.slice(0,ord.indexOf(k)).filter(x=>x!=='a1');
  if(book==='b')l.push('a4','a5','a6');return l.length?l:['a1']}
function buildSet(u,key){const R=mk(mulberry(hash('woobin|'+u+'|'+key)));
  const main=MAIN[u](R).map(p=>({...p,sec:'M'})),prev=prevOf(u);
  const rev=[U1expr(R),U1expr(R),U1word(R),...[0,1,2].map(()=>R.pick(POOL[R.pick(prev)])(R))].map(p=>({...p,sec:'R'}));
  return[...main,...rev].map((p,i)=>({...p,id:'q'+i}))}

/* ---------- phần giải thích cho mẹ ---------- */
const GUIDE={
 a1:`<p>Thứ tự tính: <b>( ) trước</b> → <b>× ÷</b> → <b>+ −</b>. Phép cùng loại thì làm từ trái sang phải.</p><p>Ví dụ: 24 + 14 × 9 − 10 = 24 + 126 − 10 = 140.</p><p>Bài có lời văn: con phải viết <b>một phép tính gộp</b> (하나의 식), nhớ đặt ngoặc khi cần.</p><p>Từ khóa: 혼합 계산 (tính hỗn hợp), 괄호 (dấu ngoặc), 식 (phép tính), 답 (đáp số).</p>`,
 a2:`<p><b>약수 (ước)</b>: số chia hết số đó. Ước của 12 tìm theo cặp: 1×12, 2×6, 3×4 → 1, 2, 3, 4, 6, 12.</p><p><b>배수 (bội)</b>: nhân số đó với 1, 2, 3… Bội của 4: 4, 8, 12…</p><p><b>공약수 / 최대공약수</b>: ước chung / ước chung lớn nhất (ƯCLN). <b>공배수 / 최소공배수</b>: bội chung / bội chung nhỏ nhất (BCNN).</p><p>Bài lời văn: "chia cho nhiều bạn nhất, không thừa" (최대한 많은, 남김없이) → <b>ƯCLN</b>. "Lần tiếp theo cùng lúc" (다음번에 동시에) → <b>BCNN</b>.</p>`,
 a3:`<p>Hai đại lượng thay đổi <b>cùng nhau</b> theo một quy luật gọi là <b>대응 관계</b> (quan hệ tương ứng). Ví dụ: số xe ba bánh (□) và số bánh xe (△): △ = □ × 3.</p><p>Cách làm: nhìn bảng, xem △ có được từ □ bằng cách <b>nhân, cộng hay trừ</b> mấy. Thử với 2–3 cột cho chắc rồi viết quy luật thành phép tính (식).</p><p>Muốn tìm □ khi biết △: làm phép <b>ngược lại</b> (nhân thì chia, cộng thì trừ).</p>`,
 a4:`<p><b>크기가 같은 분수</b> (phân số bằng nhau): nhân hoặc chia cả tử và mẫu với cùng một số: 2/3 = 4/6 = 8/12.</p><p><b>약분</b> (rút gọn): chia cả tử và mẫu cho ước chung. Chia cho <b>ƯCLN</b> là ra ngay <b>기약분수</b> (phân số tối giản).</p><p><b>통분</b> (quy đồng): đưa hai phân số về cùng mẫu; dùng <b>BCNN</b> của hai mẫu làm <b>공통분모</b> (mẫu chung).</p><p>So sánh phân số: quy đồng rồi so tử. Đổi ra số thập phân (소수): đổi mẫu thành 10 hoặc 100: 3/5 = 6/10 = 0.6.</p><p>Trong app: gõ phân số dạng <b>2/3</b>.</p>`,
 a5:`<p>Cộng, trừ phân số <b>khác mẫu</b>: <b>quy đồng trước</b>, cộng/trừ tử số, giữ mẫu, cuối cùng <b>rút gọn</b>. Ví dụ: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.</p><p>Kết quả lớn hơn 1 thì viết <b>hỗn số</b> (대분수): 7/6 = 1 1/6.</p><p>Hỗn số: phần nguyên cộng phần nguyên, phân số cộng phân số. Trừ mà phân số không đủ thì <b>mượn 1</b> từ phần nguyên (1 = 6/6). Cách chắc ăn: đổi hỗn số ra phân số (가분수) rồi tính.</p><p>Trong app: gõ <b>2/3</b> hoặc hỗn số <b>1 2/3</b> (có dấu cách).</p>`,
 a6:`<p><b>둘레</b> (chu vi) = tổng các cạnh. Hình chữ nhật: (가로 + 세로) × 2. Đa giác đều (정다각형): cạnh × số cạnh.</p><p><b>넓이</b> (diện tích), đơn vị <b>cm²</b> (đọc 제곱센티미터):</p><ul><li>직사각형 (chữ nhật) = 가로 × 세로</li><li>정사각형 (vuông) = cạnh × cạnh</li><li>평행사변형 (bình hành) = 밑변 × 높이</li><li>삼각형 (tam giác) = 밑변 × 높이 ÷ 2</li><li>마름모 (thoi) = đường chéo × đường chéo ÷ 2</li><li>사다리꼴 (thang) = (윗변 + 아랫변) × 높이 ÷ 2</li></ul><p>Đổi đơn vị: 1 m² = 10000 cm²; 1 km² = 1000000 m².</p>`,
 a0:`<p>Tổng ôn cả 6 bài của sách 5-1. Câu nào con sai, mẹ chọn lại bài đó ở mục <b>Lộ trình</b> để xem phần giải thích và cho con luyện thêm.</p>`,
 b1:`<p><b>이상</b> = lớn hơn hoặc bằng (tính cả số đó). <b>이하</b> = nhỏ hơn hoặc bằng (tính cả). <b>초과</b> = lớn hơn (không tính). <b>미만</b> = nhỏ hơn (không tính).</p><p>Ví dụ: "10 이상 15 미만" là 10, 11, 12, 13, 14.</p><p>Làm tròn (어림하기) đến một hàng: <b>올림</b> = phần sau khác 0 thì tăng lên (dùng khi "ít nhất" phải đủ, như số chuyến xe). <b>버림</b> = bỏ phần sau (dùng khi "nhiều nhất" đổi được, như đổi tiền). <b>반올림</b> = chữ số sau từ 5 trở lên thì tăng, dưới 5 thì bỏ.</p>`,
 b2:`<p>Nhân phân số: <b>tử nhân tử, mẫu nhân mẫu</b>, rồi rút gọn. Có thể rút gọn chéo trước cho số nhỏ: 3/4 × 2/9 = 1/2 × 1/3 = 1/6.</p><p>Phân số × số tự nhiên: nhân số đó vào <b>tử</b>. Hỗn số: <b>đổi ra phân số</b> (가분수) trước rồi nhân.</p><p>"… 의 2/3" (2/3 của …) nghĩa là <b>nhân với 2/3</b>.</p><p>Trong app: gõ 2/3 hoặc hỗn số 1 2/3.</p>`,
 b3:`<p><b>합동</b>: hai hình đặt chồng lên nhau trùng khít. Các điểm, cạnh, góc trùng nhau gọi là <b>대응점, 대응변, 대응각</b> (tương ứng) và <b>bằng nhau</b>.</p><p><b>선대칭도형</b> (đối xứng trục): gập đôi theo một đường (<b>대칭축</b>) thì trùng khít. Đa giác đều có số trục bằng số cạnh.</p><p><b>점대칭도형</b> (đối xứng tâm): xoay 180° quanh một điểm (<b>대칭의 중심</b>) thì trùng khít. Tâm nằm chính giữa hai điểm tương ứng.</p>`,
 b4:`<p>Nhân số thập phân: <b>bỏ dấu chấm, nhân như số tự nhiên</b>, rồi đếm tổng số chữ số phần thập phân của hai thừa số để đặt lại dấu chấm. Ví dụ: 1.2 × 0.3 → 12 × 3 = 36 → có 2 chữ số thập phân → 0.36.</p><p>× 10, 100, 1000: dời dấu chấm sang <b>phải</b> 1, 2, 3 chữ số. × 0.1, 0.01: dời sang <b>trái</b>.</p><p>Sách Hàn dùng <b>dấu chấm</b> (2.5), không dùng dấu phẩy như Việt Nam. Trong app gõ 2.5.</p>`,
 b5:`<p><b>직육면체</b> (hình hộp chữ nhật): 6 <b>면</b> (mặt) hình chữ nhật, 12 <b>모서리</b> (cạnh), 8 <b>꼭짓점</b> (đỉnh). <b>정육면체</b> (hình lập phương): 6 mặt là hình vuông, 12 cạnh bằng nhau.</p><p><b>겨냥도</b> (hình vẽ phối cảnh): cạnh nhìn thấy vẽ nét liền (9 cạnh), cạnh khuất vẽ <b>nét đứt</b> (3 cạnh); đỉnh khuất có 1.</p><p>Mặt đối diện thì <b>평행</b> (song song), hai mặt kề nhau thì <b>수직</b> (vuông góc): mỗi mặt có 1 mặt song song và 4 mặt vuông góc.</p><p>Tổng các cạnh hình hộp = (dài + rộng + cao) × 4.</p>`,
 b6:`<p><b>평균</b> (trung bình) = <b>tổng ÷ số lượng</b>. Biết trung bình thì tổng = trung bình × số lượng; từ đó tìm được số còn thiếu.</p><p><b>가능성</b> (khả năng) nói bằng lời: <b>불가능하다</b> (không thể), <b>~아닐 것 같다</b> (chắc là không), <b>반반이다</b> (một nửa), <b>~일 것 같다</b> (chắc là có), <b>확실하다</b> (chắc chắn).</p><p>Viết bằng số: không thể = <b>0</b>, một nửa = <b>1/2</b>, chắc chắn = <b>1</b>.</p>`,
 b0:`<p>Tổng ôn cả 6 bài của sách 5-2. Câu nào con sai, mẹ chọn lại bài đó ở mục <b>Lộ trình</b> để xem phần giải thích và cho con luyện thêm.</p>`};

/* ---------- giao diện ---------- */
let day=new Date();day.setHours(0,0,0,0);let variant=0,probs=[],curU=2;
const keyNow=()=>ymd(day)+(variant?'#'+variant:'');
const ansKey=()=>'wbm:'+keyNow()+'|'+curU;
const $=id=>document.getElementById(id);
const unitNow=()=>{const o=store.get('wbws:unit');return o&&MAIN[o]?o:planUnit(day)};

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

function renderRoad(){const o=store.get('wbws:unit'),auto=!(o&&MAIN[o]),today=ymd(new Date()),pub=pubNow(),wasOpen=!!document.querySelector('.road[open]');
  const opt=k=>`<option value="${k}"${!auto&&o===k?' selected':''}>${fullName(k)} (${UV[k]})</option>`;
  $('road').innerHTML=`<details class="road"${wasOpen?' open':''}><summary>📚 Lộ trình: đang học <b>${fullName(curU)}</b>${auto?'':' (mẹ tự chọn)'}</summary>
   <label class="usel">Sách giáo khoa của con (xem tên nhà xuất bản ở bìa sách 수학): <select id="pubSel">${PUBS.map(([id,n])=>`<option value="${id}"${id===pub?' selected':''}>${n}</option>`).join('')}</select></label>
   <label class="usel">Chọn bài: <select id="unitSel"><option value="">Theo lộ trình (tự động)</option>
    <optgroup label="Sách 5-1">${[...orderOf('a'),'a0'].map(opt).join('')}</optgroup><optgroup label="Sách 5-2">${[...orderOf('b'),'b0'].map(opt).join('')}</optgroup></select></label>
   <table class="plan"><thead><tr><th>Thời gian</th><th>Bài</th><th>Giai đoạn</th></tr></thead><tbody>${PLAN.map(p=>{const st=today>p[1]?'done':today>=p[0]?'now':'',k=planKey(p);
     return `<tr class="${st}"><td>${dm(p[0])} – ${dm(p[1])}</td><td>${fullName(k)}</td><td>${p[4]}${st==='now'?' · <b>đang học</b>':st==='done'?' ✓':''}</td></tr>`}).join('')}</tbody></table>
   <p class="pnote">Tên bài theo sách giáo khoa chương trình 2022 (22개정) của nhà xuất bản mẹ chọn. Lịch học kỳ là dự kiến: khi biết lớp con đang học bài nào, mẹ chọn bài ở ô trên cho khớp.</p></details>`;
  $('unitSel').onchange=e=>{const v=e.target.value;if(v==='')store.del('wbws:unit');else store.set('wbws:unit',v);variant=0;render()};
  $('pubSel').onchange=e=>{store.set('wbws:pub',e.target.value);render()}}

function render(){
  curU=unitNow();probs=buildSet(curU,keyNow());
  $('eyebrow').textContent=`수학 ${fullName(curU)}`;
  $('dateLabel').innerHTML=`${DV[day.getDay()]}, ${day.getDate()}/${day.getMonth()+1}/${day.getFullYear()}${variant?` · đề thêm ${variant}`:''}<small>${day.getFullYear()}년 ${day.getMonth()+1}월 ${day.getDate()}일 (${DK[day.getDay()]})</small>`;
  renderRoad();
  let n=0;const nums=arr=>arr.map(p=>probHTML(p,++n)).join('');
  const hasFr=['a4','a5','b2'].includes(curU);
  $('sheet').innerHTML=`
  <section><div class="sec-head"><span class="ko">${unitName(curU)}</span><span class="vi">${UV[curU]}</span></div>
   <details class="guide"><summary>💡 Mẹ cần biết: bài này học gì? (bấm để xem)</summary>${GUIDE[curU]}</details>
   <div class="sec-note">${curU==='a1'?'계산해 보세요. Nhớ thứ tự: ( ) trước → × ÷ → + −, cùng loại thì làm từ trái sang phải.':curU==='b4'?'Số thập phân viết bằng dấu chấm như sách Hàn: 2.5':hasFr?'Kết quả viết dạng phân số tối giản: 2/3, hỗn số viết 1 2/3 (có dấu cách).':'Đọc kỹ đề, gạch dưới các con số. Viết phép tính (식) ra giấy, ghi đáp số (답) vào ô.'}</div>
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
