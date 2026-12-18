/* ---------- Đánh giá năng lực: bài kiểm tra xếp cấp + bảng kỹ năng tổng hợp ---------- */
const SKK='wbsk:';
const placeItems=()=>jget(SKK+'items',[]);
// TOPIK → cấp KIIP được xếp (theo quy định miễn sư전평가: 1급→2단계, 2급→3단계, 3급→4단계, 4급 trở lên→5단계)
const KIIP_OF=lv=>lv>=4?5:lv>=1?lv+1:0;

function buildPlacement(){const R=mk(mulberry(hash('pl|'+Date.now()))),items=[];let n=1;
  const pick=(arr,k)=>R.shuffle(arr).slice(0,k);
  // 1) Từ vựng: 2 từ mỗi cấp 1–6
  for(let lv=1;lv<=6;lv++){const pool=VOC.filter(w=>w.lv===lv&&w.vi);
    for(const w of pick(pool,2)){const dis=pick(pool.filter(x=>x.vi!==w.vi&&x.ko!==w.ko),3);if(dis.length<3)continue;const opts=R.shuffle([w,...dis]);
      items.push({n:n++,pts:1,sk:'vocab',lv,ins:'[Từ vựng] Chọn nghĩa đúng của từ',script:'',passage:'',q:w.ko,opts:opts.map(o=>o.vi),ans:opts.indexOf(w),exp:`${w.ko} (${w.pos}) = ${w.vi}. ${w.note}`})}}
  // 2) Nghe: 1 câu ví dụ mỗi cấp 1–6, chọn nghĩa
  for(let lv=1;lv<=6;lv++){const pool=VOC.filter(w=>w.lv===lv&&w.ek&&w.ev);
    for(const w of pick(pool,1)){const dis=pick(VOC.filter(x=>x.lv===lv&&x.ev&&x.ek!==w.ek),3);if(dis.length<3)continue;const opts=R.shuffle([w,...dis]);
      items.push({n:n++,pts:1,sk:'listen',lv,ins:'[Nghe] Bấm 🔊 nghe câu, rồi chọn nghĩa đúng (không nhìn chữ)',script:w.ek,passage:'',q:'',opts:opts.map(o=>o.ev),ans:opts.indexOf(w),exp:`${w.ek} = ${w.ev}`})}}
  // 3) Ngữ pháp, đọc hiểu: 2 câu từ bài kiểm tra mỗi cấp KIIP 1–5 (≈ TOPIK 0–4)
  if(typeof KIIP!=='undefined')for(const L of KIIP.levels.filter(l=>l.lv>=1)){
    for(const x of pick(L.quiz,2))items.push({n:n++,pts:1,sk:'gram',lv:Math.max(1,L.lv-1),ins:'[Ngữ pháp, đọc hiểu] Chọn đáp án đúng',script:'',passage:x.passage||'',q:x.q,opts:x.opts,ans:x.ans,exp:x.exp})}
  store.set(SKK+'items',JSON.stringify(items));return items}

// cấp ước tính của một kỹ năng = cấp cao nhất mà tính liên tiếp từ cấp 1 đều đúng ≥ 50%
function estLevel(rows){let lv=0;for(let l=1;l<=6;l++){const r=rows.filter(x=>x.lv===l);if(!r.length)continue;if(r.filter(x=>x.ok).length/r.length>=.5)lv=l;else break}return lv}

function placeResult(){const its=placeItems(),rows=its.map(it=>({sk:it.sk,lv:it.lv,ok:ex.ans[it.n]===it.ans}));
  const by=sk=>rows.filter(r=>r.sk===sk),pct=sk=>{const r=by(sk);return r.length?Math.round(r.filter(x=>x.ok).length/r.length*100):0};
  const res={d:ymd(new Date()),vocab:estLevel(by('vocab')),listen:estLevel(by('listen')),gram:estLevel(by('gram')),pv:pct('vocab'),pl:pct('listen'),pg:pct('gram')};
  res.lv=Math.round((res.vocab+res.listen+res.gram)/3);
  const h=jget(SKK+'hist',[]);if(!ex.saved){h.push(res);store.set(SKK+'hist',JSON.stringify(h.slice(-20)));ex.saved=true;exSave()}
  return res}

const LV_TXT=['Mới bắt đầu (chưa đạt TOPIK 1)','TOPIK 1 – sơ cấp 1','TOPIK 2 – sơ cấp 2','TOPIK 3 – trung cấp 1','TOPIK 4 – trung cấp 2','TOPIK 5 – cao cấp 1','TOPIK 6 – cao cấp 2'];
const ADVICE=['Học bảng chữ Hangeul và KIIP 0–1단계, mỗi ngày 20 từ cấp 1 và các mẫu câu chào hỏi.','Học KIIP 2단계; luyện đề TOPIK I; học từ cấp 1–2.','Học KIIP 3단계; luyện TOPIK I để chắc 2급, bắt đầu làm quen TOPIK II.','Học KIIP 4단계 và thi 중간평가; luyện TOPIK II, tập viết câu 51–53.','Học KIIP 5단계 (hiểu xã hội Hàn) và bộ 600 câu phỏng vấn; luyện viết câu 54.','Luyện đề TOPIK II thật, đọc báo, học từ Hán-Hàn nâng cao.','Duy trì: đọc báo, nghe tin tức, viết bài luận 600–700 chữ.'];

function placeNote(){const r=placeResult();
  return `<div class="skres"><div class="sklv">Cấp ước tính: <b>${LV_TXT[r.lv]}</b></div>
   <div class="skrow"><span>Từ vựng</span>${bar(r.pv)}<b>${r.vocab?r.vocab+'급':'—'}</b></div>
   <div class="skrow"><span>Nghe</span>${bar(r.pl)}<b>${r.listen?r.listen+'급':'—'}</b></div>
   <div class="skrow"><span>Ngữ pháp, đọc</span>${bar(r.pg)}<b>${r.gram?r.gram+'급':'—'}</b></div>
   <p><b>Gợi ý KIIP:</b> nên học từ <b>${KIIP_OF(r.lv)}단계</b>. <b>Nên làm tiếp:</b> ${ADVICE[r.lv]}</p>
   <p class="qhint">Đây là ước tính nhanh để định hướng, không thay cho kết quả thi thật.</p></div>`}

const bar=(p,lbl)=>`<span class="skbar"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></span><em>${lbl===undefined?p+'%':lbl}</em>`;

/* Bảng kỹ năng tổng hợp từ mọi phần đã luyện */
function skillData(){const pct=(a,b)=>b?Math.round(a/b*100):0,B=(t,s)=>jget(EXK+'topik:'+t+':'+s,null);
  const T=typeof TOPIK_TESTS!=='undefined'?TOPIK_TESTS:[];
  const sec=s=>{const v=T.map(t=>{const b=B(t.id,s),S=t.sections.find(x=>x.id===s);return b&&S?pct(b.best,S.items.reduce((a,i)=>a+i.pts,0)):null}).filter(x=>x!==null);
    // cộng thêm điểm đề thật mẹ tự nhập (mỗi phần /100)
    const k={listen:'l',read:'r',write:'w'}[s];PAST.forEach(([r])=>{const p=pastGet(r);['I','II'].forEach(lv=>{const x=p[lv]&&p[lv][k];if(x!=null)v.push(x)})});
    return v.length?Math.max(...v):null};
  const K=vKnown(),vk=VOC.filter(w=>K[w.ko]).length;
  const kq=typeof KIIP!=='undefined'?KIIP.levels.map(l=>jget(EXK+'kiip:'+l.lv+':quiz',null)).filter(Boolean).map(b=>b.best):[];
  const pk=Object.keys(pvKnown()).length,od=OFFICE.filter(t=>tpDone(t.id)).length;
  const h=jget(SKK+'hist',[]),last=h[h.length-1];
  return[
   ['👂','Nghe',sec('listen'),'điểm cao nhất phần 듣기 của đề TOPIK',last&&last.pl],
   ['📖','Đọc',sec('read'),'điểm cao nhất phần 읽기 của đề TOPIK',last&&last.pg],
   ['✍️','Viết',sec('write'),'tự chấm phần 쓰기 theo bài mẫu',null],
   ['🔤','Từ vựng',vk?pct(vk,VOC.length):null,`đã thuộc ${vk.toLocaleString('vi')} / ${VOC.length.toLocaleString('vi')} từ`,last&&last.pv],
   ['🧩','Ngữ pháp',kq.length?Math.round(kq.reduce((a,b)=>a+b,0)/kq.length):null,`trung bình ${kq.length} bài kiểm tra KIIP đã làm`,last&&last.pg],
   ['💬','Giao tiếp',od?pct(od,OFFICE.length):null,`xong ${od} / ${OFFICE.length} chủ đề văn phòng`,null],
   ['🇰🇷','Kiến thức xã hội',pk?pct(pk,PV_N):null,`thuộc ${pk} / ${PV_N} câu phỏng vấn`,null]]}

const skGrade=p=>p===null?['Chưa có dữ liệu','sk0']:p>=85?['Rất tốt','sk4']:p>=70?['Khá','sk3']:p>=50?['Trung bình','sk2']:['Cần cố gắng','sk1'];

function skillHTML(){if(ex&&ex.kind==='place')return exHTML();
  const h=jget(SKK+'hist',[]),last=h[h.length-1],rows=skillData();
  return `${resumeBar('place')}<section class="tsec"><div class="sec-head"><span class="ko">📊 실력 진단</span><span class="vi">Bài đánh giá xếp cấp</span></div>
   <div class="exhelp"><p>Bài khoảng <b>28 câu, 15–20 phút</b>: từ vựng cấp 1–6, nghe câu (máy đọc), ngữ pháp và đọc hiểu theo cấp KIIP. App ước tính <b>cấp TOPIK</b> của từng kỹ năng, gợi ý <b>nên học KIIP từ cấp nào</b> và nên làm gì tiếp. Nên làm lại mỗi tháng để xem tiến bộ.</p>
   ${last?`<p>Lần gần nhất (${last.d}): <b>${LV_TXT[last.lv]}</b> · gợi ý KIIP ${KIIP_OF(last.lv)}단계</p>`:''}
   <div class="ko-actions"><button class="btn primary" type="button" data-place>${last?'Làm lại bài đánh giá':'Bắt đầu bài đánh giá'} →</button></div></div></section>
  <section class="tsec"><div class="sec-head"><span class="ko">Bảng kỹ năng</span><span class="vi">Tự cập nhật từ mọi phần đã luyện</span></div>
   <div class="exhelp">${rows.map(([ic,n,p0,src,alt])=>{
     // lấy điểm cao hơn giữa phần luyện tập và bài đánh giá xếp cấp gần nhất
     const has=alt!==undefined&&alt!==null,p=p0===null?(has?alt:null):has?Math.max(p0,alt):p0;if(has)src+=' · bài đánh giá gần nhất: '+alt+'%';
     const [g,c]=skGrade(p);return `<div class="skrow big"><span>${ic} ${n}</span>${bar(p||0,p===null?'—':p+'%')}<b class="${c}">${g}</b><small>${src}</small></div>`}).join('')}
   <p class="qhint">Thang đánh giá: từ 85% Rất tốt · 70–84% Khá · 50–69% Trung bình · dưới 50% Cần cố gắng. Kỹ năng "Chưa có dữ liệu" nghĩa là chưa làm bài nào cho kỹ năng đó.</p></div></section>
  ${h.length?`<section class="tsec"><div class="sec-head"><span class="ko">Tiến bộ</span><span class="vi">Các lần làm bài đánh giá</span></div><div class="exhelp">${h.slice().reverse().map(r=>`<div class="skrow"><span>${r.d}</span>${bar(Math.round((r.pv+r.pl+r.pg)/3))}<b>${r.lv?r.lv+'급':'—'}</b></div>`).join('')}</div></section>`:''}`}
