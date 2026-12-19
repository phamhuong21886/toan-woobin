/* ---------- Tab "Mẹ học": tiếng Hàn văn phòng + phỏng vấn nhập quốc tịch ---------- */
const PV_META=[
 ['본인','🙋','Câu hỏi về bản thân'],['회화','💬','Hội thoại hằng ngày'],['자세','🤝','Thái độ của công dân'],
 ['상징','🇰🇷','Biểu tượng quốc gia'],['헌법','📜','Hiến pháp, quyền và nghĩa vụ'],['정치','🏛️','Chính trị, bầu cử'],['법','⚖️','Pháp luật trong đời sống'],
 ['역사1','🏯','Lịch sử: cổ đại đến Joseon'],['역사2','📰','Lịch sử cận hiện đại'],['인물유산','🏅','Danh nhân, di sản'],
 ['지리','🗺️','Địa lý, hành chính'],['문화','🎎','Văn hóa, phong tục'],['사회','🏥','Xã hội, kinh tế, đời sống']];
// bỏ câu hỏi trùng giữa các nhóm (giữ lần xuất hiện đầu tiên)
const PV=(()=>{const seen=new Set();return PV_META.filter(([k])=>PV_RAW[k]).map(([k,ic,vi])=>({k,ic,vi,q:PV_RAW[k].filter(x=>!seen.has(x[0])&&seen.add(x[0]))}))})();
const PV_N=PV.reduce((a,c)=>a+c.q.length,0);
const pvKnown=()=>jget('wbpv:k',{});
const pvSetKnown=m=>store.set('wbpv:k',JSON.stringify(m));
const pvKey=(c,i)=>c+':'+i;
// [ … ] là chỗ mẹ tự sửa theo thông tin của mình
const mark=s=>esc(s).replace(/\[([^\]]+)\]/g,'<mark title="Sửa theo thông tin của mình">$1</mark>');
const plain=s=>s.replace(/[\[\]]/g,'');

const TALK_WORK=makeTalk(OFFICE,'work','adMain','Tiếng Hàn nơi công sở, mỗi ngày <b>1 chủ đề</b>. Mẫu câu đều là <b>cách nói lịch sự người Hàn dùng thật ở văn phòng</b>; phần 💡 giải thích khi nào dùng, nói với ai và lỗi hay gặp. Cuối cùng làm <b>10 câu luyện tập</b>.');

let adMode=['pv','topik','kiip','voc','skill','habit'].includes(store.get('wb:admode'))?store.get('wb:admode'):'work',pvCat=store.get('wbpv:cat')||'본인',pvView='list',pvP=null;

function adRender(){const t=new Date();
  const tab=(id,label)=>`<button type="button" role="tab" data-admode="${id}" aria-selected="${adMode===id}">${label}</button>`;
  $('tabAd').innerHTML=`<div class="wrap"><header>
   <div class="eyebrow">어른 · 엄마의 한국어</div>
   <h1>Tiếng Hàn cho mẹ</h1>
   <div class="date">${DV[t.getDay()]}, ${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()}<small>${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일 (${DK[t.getDay()]})</small></div>
   <div class="seg" role="tablist">${tab('skill','📊 Đánh giá năng lực')}${tab('voc','1. Từ vựng 📚')}${tab('work','2. Văn phòng 💼')}${tab('pv','3. Phỏng vấn quốc tịch 🇰🇷')}${tab('topik','4. TOPIK 📝')}${tab('kiip','5. KIIP 0–5 🏫')}${tab('habit','✅ Thói quen')}</div>
  </header><main id="adMain"></main></div>`;
  adView()}

function adView(){$('adMain').innerHTML=adMode==='work'?TALK_WORK.view():adMode==='pv'?pvHTML()
  :adMode==='voc'?vocHTML():adMode==='skill'?skillHTML():adMode==='habit'?habitHTML()
  :adMode==='topik'?(ex?'':resumeBar('topik'))+topikHTML():(ex?'':resumeBar('kiip')+resumeBar('kiipu'))+kiipHTML()}

function pvHTML(){const K=pvKnown(),known=Object.keys(K).length,C=PV.find(c=>c.k===pvCat)||PV[0];
  if(pvP)return pvPracticeHTML();
  const ck=c=>c.q.filter((_,i)=>K[pvKey(c.k,i)]).length;
  return `<div class="guide pvguide"><b>Buổi phỏng vấn gồm những gì?</b> Theo các bài báo và hướng dẫn đăng trên mạng, giám khảo đánh giá: <b>khả năng tiếng Hàn</b> (hỏi chuyện, cho đọc to), <b>thái độ của công dân Hàn Quốc</b>, hiểu biết về <b>trật tự dân chủ tự do</b>, <b>kiến thức cơ bản</b> (biểu tượng, lịch sử, văn hóa, chính trị, pháp luật), <b>hát 애국가 lời 1</b> (đứng dậy, không có nhạc đệm) và <b>thái độ, lễ phép</b>.
   <br>Cách học: mỗi ngày 20 câu. Bấm 🔊 nghe câu hỏi, tự trả lời thành tiếng rồi mới xem đáp án. Những chỗ <mark>tô vàng</mark> mẹ sửa theo thông tin thật của mình. Câu có ghi "(2026년 기준)" có thể thay đổi, nên xem lại thông báo mới của 법무부 trước khi thi.</div>
  <div class="kstats"><span><b>${known}</b> / ${PV_N} câu đã thuộc</span></div>
  <div class="tgrid">${PV.map(c=>`<button type="button" class="tchip${c.k===C.k?' on':''}${ck(c)===c.q.length?' ok':''}" data-pvcat="${c.k}"><span class="ti">${c.ic}</span><span class="tk" lang="ko">${c.k.replace(/\d/,' $&')}</span><span class="tv">${c.vi}</span><span class="tt">${ck(c)}/${c.q.length}</span></button>`).join('')}</div>
  <section class="tsec"><div class="sec-head"><span class="ko">${C.ic} ${C.vi}</span><span class="vi">${C.q.length} câu · đã thuộc ${ck(C)}</span></div>
   <div class="ko-actions"><button class="btn primary" type="button" data-pvstart="${C.k}">Luyện phỏng vấn 10 câu →</button><button class="btn" type="button" data-pvstart="*">Luyện ngẫu nhiên mọi phần</button></div>
   <div class="pvlist">${C.q.map((x,i)=>pvItem(C.k,i,x,K)).join('')}</div></section>`}

function pvItem(c,i,[q,a,qv,av,n],K){const k=pvKey(c,i);
  return `<article class="pvq${K[k]?' known':''}" data-k="${k}">
   <div class="pvhead"><span class="pvn">${i+1}</span>${sayBtn(plain(q),'sm')}<div><div class="sko" lang="ko">${esc(q)}</div><div class="svi">${esc(qv)}</div></div></div>
   <button class="btn flip" type="button" data-pvflip>Xem câu trả lời</button>
   <div class="pva"><div class="pvhead">${sayBtn(plain(a),'sm')}<div><div class="sko ans" lang="ko">${mark(a)}</div><div class="svi">${mark(av)}</div></div></div>
    ${n?`<div class="snote">💡 ${esc(n)}</div>`:''}
    <label class="pvchk"><input type="checkbox" data-pvknow="${k}" ${K[k]?'checked':''}> Đã thuộc</label></div></article>`}

function pvStart(cat){const K=pvKnown(),R=mk(mulberry(hash('pv|'+Date.now())));
  let pool=[];PV.forEach(c=>{if(cat==='*'||c.k===cat)c.q.forEach((x,i)=>pool.push({c:c.k,i,x}))});
  // ưu tiên câu chưa thuộc
  const un=R.shuffle(pool.filter(p=>!K[pvKey(p.c,p.i)])),kn=R.shuffle(pool.filter(p=>K[pvKey(p.c,p.i)]));
  pvP={cat,qs:[...un,...kn].slice(0,10),i:0,ok:0,show:false,vi:false}}

function pvPracticeHTML(){const p=pvP,it=p.qs[p.i];
  if(!it){return `<div class="qbox"><div class="qprog">Luyện phỏng vấn</div><div class="big-score">${p.ok} / ${p.qs.length}</div>
    <div class="qhint">${p.ok===p.qs.length?'Tuyệt vời! 완벽해요! 🎉':'Những câu chưa trả lời được sẽ được hỏi lại ở lần luyện sau.'}</div>
    <div class="ko-actions"><button class="btn" type="button" data-pvback>Về danh sách câu hỏi</button><button class="btn primary" type="button" data-pvstart="${p.cat}">Luyện tiếp 10 câu</button></div></div>`}
  const [q,a,qv,av,n]=it.x,C=PV.find(c=>c.k===it.c);
  return `<div class="qbox"><div class="qprog">${C.ic} ${C.vi} · Câu ${p.i+1} / ${p.qs.length} · trả lời được ${p.ok}</div>
   <div class="qprompt"><div class="qhint">면접관 (giám khảo) hỏi:</div>${sayBtn(plain(q),'big')}<div class="sko big" lang="ko">${esc(q)}</div>
    ${p.vi?`<div class="svi">${esc(qv)}</div>`:'<button class="btn flip" type="button" data-pvvi>Xem nghĩa câu hỏi</button>'}</div>
   ${p.show?`<div class="pva open"><div class="pvhead">${sayBtn(plain(a),'sm')}<div><div class="sko ans" lang="ko">${mark(a)}</div><div class="svi">${mark(av)}</div></div></div>${n?`<div class="snote">💡 ${esc(n)}</div>`:''}</div>
    <div class="ko-actions"><button class="btn" type="button" data-pvres="0">✗ Chưa trả lời được</button><button class="btn primary" type="button" data-pvres="1">✓ Trả lời được</button></div>`
   :`<div class="qhint">Hãy trả lời to bằng tiếng Hàn, rồi bấm xem câu trả lời mẫu.</div><div class="ko-actions"><button class="btn primary" type="button" data-pvshow>Xem câu trả lời mẫu</button></div>`}</div>`}

$('tabAd').addEventListener('click',e=>{const b=e.target.closest('button');
  if(adMode==='voc'&&vocEvent(e))return;
  const cb=e.target.closest('[data-pvknow]');
  if(cb){const K=pvKnown();if(cb.checked)K[cb.dataset.pvknow]=1;else delete K[cb.dataset.pvknow];pvSetKnown(K);cb.closest('.pvq').classList.toggle('known',cb.checked);return}
  if(!b)return;const d=b.dataset;
  if(d.say!==undefined)return speak(d.say);
  if(d.admode){adMode=d.admode;store.set('wb:admode',adMode);pvP=null;
    document.querySelectorAll('#tabAd .seg [data-admode]').forEach(x=>x.setAttribute('aria-selected',x.dataset.admode===adMode));adView();return}
  if(adMode==='work'){TALK_WORK.click(b);return}
  if(adMode==='voc'){vocClick(b);return}
  if(adMode==='habit'){habitClick(b);return}
  if(adMode==='topik'||adMode==='kiip'||adMode==='skill'){examClick(b);return}
  if(d.pvcat){pvCat=d.pvcat;store.set('wbpv:cat',pvCat);adView();const s=document.querySelector('#adMain .tsec');if(s)s.scrollIntoView({behavior:'smooth'});return}
  if(d.pvflip!==undefined){const c=b.closest('.pvq');c.classList.toggle('open');b.textContent=c.classList.contains('open')?'Ẩn câu trả lời':'Xem câu trả lời';return}
  if(d.pvstart){pvStart(d.pvstart);adView();window.scrollTo(0,0);speak(plain(pvP.qs[0].x[0]));return}
  if(d.pvback!==undefined){pvP=null;adView();return}
  if(d.pvvi!==undefined){pvP.vi=true;adView();return}
  if(d.pvshow!==undefined){pvP.show=true;adView();return}
  if(d.pvres!==undefined){const it=pvP.qs[pvP.i],K=pvKnown(),k=pvKey(it.c,it.i);
    if(d.pvres==='1'){K[k]=1;pvP.ok++}else delete K[k];pvSetKnown(K);
    pvP.i++;pvP.show=false;pvP.vi=false;adView();const nx=pvP.qs[pvP.i];if(nx)speak(plain(nx.x[0]))}});
$('tabAd').addEventListener('input',e=>{if(adMode==='voc'&&vocEvent(e))return;if(adMode==='habit'&&habitInput(e))return;examInput(e)});
