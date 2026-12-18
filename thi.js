/* ---------- Thi thử: TOPIK I, TOPIK II, KIIP (사회통합프로그램) ---------- */
const EXK='wbtk:';
// Đề thật đã công bố (tải miễn phí ở trang chính thức của 국립국제교육원)
const PAST=[[102,'2025'],[96,'2024'],[91,'2023'],[83,'2022'],[64,'2019'],[60,'2018'],[52,'2017'],[47,'2016'],[41,'2015'],[37,'2014'],[36,'2014'],[35,'2014']];
// điểm mẹ tự nhập sau khi làm đề thật: {I:{l,r}, II:{l,w,r}}
const pastGet=r=>jget(EXK+'past:'+r,{});
function pastLevel(lv,s){if(lv==='I'){if(s.l==null||s.r==null)return'';const t=s.l+s.r;return `${t}/200 → ${t>=140?'2급':t>=80?'1급':'chưa đạt'}`}
  if(s.l==null||s.r==null)return'';const t=s.l+s.r+(s.w||0);return `${t}/300 → ${t>=230?'6급':t>=190?'5급':t>=150?'4급':t>=120?'3급':'chưa đạt 3급'}${s.w==null?' (chưa có điểm viết)':''}`}
const TOPIK_LINKS=[['Trang chính thức TOPIK','https://www.topik.go.kr'],['Làm đề thật online (토픽 기출문제 풀어보기)','https://www.topik.go.kr/TWSTDY/TWSTDY0080.do'],['Tải đề, đáp án, file nghe (학습 자료실)','https://www.topik.go.kr/TWSTDY/TWSTDY0100.do']];
const KIIP_LINKS=[['사회통합정보망 (đăng ký học, tài liệu)','https://www.socinet.go.kr'],['Trang thi KIIP (kiiptest.org)','https://www.kiiptest.org']];

let ex=jget(EXK+'cur',null),kiipLv=+(store.get('wbki:lv')||0);
const exSave=()=>store.set(EXK+'cur',JSON.stringify(ex));
const rich=s=>esc(s||'').replace(/&lt;(\/?)(u|b)>/g,'<$1$2>').replace(/\n/g,'<br>');
const circ=k=>'①②③④'[k];

function exSource(kind,tid,sec){
  if(kind==='place')return{title:'Bài đánh giá năng lực tiếng Hàn',min:20,items:placeItems(),listen:true};
  if(kind==='kiipu'){const [lv,i]=String(tid).split('-').map(Number),u=kUnit(lv,i);return{title:`KIIP ${lv}단계 · Bài ${i+1}: ${u.t_ko} · Luyện tập`,min:30,items:jget(KU_KEY,[]),listen:true}}
  if(kind==='topik'){const T=TOPIK_TESTS.find(t=>t.id===tid),S=T.sections.find(s=>s.id===sec);
    return{title:`${T.title} · ${S.name}`,min:S.min,items:S.items,listen:sec==='listen'}}
  const L=KIIP.levels.find(l=>l.lv===tid);
  return{title:`KIIP ${L.lv}단계 · Bài kiểm tra`,min:20,listen:false,
    items:L.quiz.map((x,i)=>({n:i+1,pts:100/L.quiz.length,ins:'',script:'',passage:x.passage||'',q:x.q,opts:x.opts,ans:x.ans,exp:x.exp}))}}

function exStart(kind,tid,sec){pendingEx=null;ex={kind,tid,sec,ans:{},txt:{},graded:false,t0:Date.now()};exSave()}

/* đọc lời thoại: giọng nam trầm hơn, giọng nữ cao hơn */
function speakLines(script){if(!('speechSynthesis' in window))return;try{speechSynthesis.cancel();
  script.split('\n').filter(Boolean).forEach(line=>{const m=line.match(/^\s*(남자|여자|남|여)\s*[:：]\s*(.*)$/);
    const u=new SpeechSynthesisUtterance(m?m[2]:line);u.lang='ko-KR';if(koVoice)u.voice=koVoice;u.rate=.85;
    u.pitch=m?(m[1][0]==='남'?.7:1.35):1;speechSynthesis.speak(u)})}catch(e){}}

function exHTML(){const S=exSource(ex.kind,ex.tid,ex.sec),its=S.items;
  const done=its.filter(it=>it.type==='write'?(ex.txt[it.n]||'').trim():ex.ans[it.n]!==undefined).length;
  const mins=Math.floor((Date.now()-ex.t0)/60000);
  let pIns='',pBody='',out=`<div class="exhead"><b>${esc(S.title)}</b><span>Đã làm ${done}/${its.length} câu · thời gian thi thật ${S.min} phút · bạn đã làm ${mins} phút</span></div>`;
  if(S.listen&&!ex.graded)out+=`<p class="note">Bấm 🔊 để nghe (giọng máy đọc: giọng trầm là 남자, giọng cao là 여자). Thi thật chỉ được nghe 1–2 lần, nên cố gắng chỉ nghe tối đa 2 lần.</p>`;
  let score=0,total=0;
  for(const it of its){total+=it.pts;
    if(it.ins&&it.ins!==pIns){out+=`<div class="exins">${rich(it.ins)}</div>`;pIns=it.ins}
    const body=it.script||it.passage||'';
    if(body&&body!==pBody){out+=it.script?`<div class="exlisten"><button class="btn" type="button" data-play="${it.n}">🔊 Nghe</button>${ex.graded?`<details><summary>Xem lời thoại</summary><div class="expass">${rich(it.script)}</div></details>`:''}</div>`
      :`<div class="expass">${rich(it.passage)}</div>`;pBody=body}
    out+=`<div class="exitem" id="ex${it.n}"><div class="exq"><span class="pvn">${it.n}</span><span>${rich(it.q||'')}</span><small>(${+it.pts.toFixed(1)}점)</small></div>`;
    if(it.type==='write'){const t=ex.txt[it.n]||'';
      out+=`<textarea class="exw" data-exw="${it.n}" rows="${it.pts>=30?10:3}" ${ex.graded?'readonly':''} lang="ko" placeholder="Viết câu trả lời bằng tiếng Hàn…">${esc(t)}</textarea><div class="excount">${t.replace(/\s/g,'').length} chữ (không tính dấu cách)</div>`;
      if(ex.graded)out+=`<div class="exexp"><b>Bài mẫu:</b><div class="expass" lang="ko">${rich(it.model)}</div><b>Cách chấm và mẹo:</b> ${rich(it.tips)}
        <label class="exself">Tự chấm bài của mình (so với bài mẫu): <input type="number" min="0" max="${it.pts}" step="1" data-exself="${it.n}" value="${(ex.self||{})[it.n]??''}"> / ${it.pts} điểm</label></div>`}
    else{const a=ex.ans[it.n],ok=a===it.ans;if(ex.graded&&ok)score+=it.pts;
      out+=`<div class="exopts">${it.opts.map((o,k)=>`<button type="button" class="exo${a===k?' sel':''}${ex.graded&&k===it.ans?' right':''}${ex.graded&&a===k&&!ok?' wrong':''}" data-exo="${it.n}:${k}" ${ex.graded?'disabled':''}><b>${circ(k)}</b> <span lang="ko">${rich(o)}</span></button>`).join('')}</div>`;
      if(ex.graded)out+=`<div class="exexp ${ok?'g':'b'}"><b>${ok?'✓ Đúng':'✗ Sai'} · Đáp án ${circ(it.ans)}</b> ${rich(it.exp)}</div>`}
    out+='</div>'}
  if(!ex.graded)out+=`<div class="ko-actions"><button class="btn" type="button" data-exquit>Lưu lại, làm tiếp sau</button><button class="btn primary" type="button" data-exsubmit>Nộp bài và chấm điểm</button></div>`;
  else{const mc=its.filter(it=>it.type!=='write'),mct=mc.reduce((a,it)=>a+it.pts,0);
    out=`<div class="qbox exres"><div class="big-score">${Math.round(score*10)/10} / ${Math.round(mct*10)/10}</div><div class="qhint">${mc.length<its.length?'Phần viết không chấm tự động: hãy so với bài mẫu và mẹo chấm bên dưới.':'Xem lại các câu sai và lời giải thích bên dưới.'}</div>${levelNote()}
     <div class="ko-actions"><button class="btn" type="button" data-exback>Về danh sách đề</button><button class="btn primary" type="button" data-exredo>Làm lại phần này</button></div></div>`+out}
  return out}

function exGrade(){const S=exSource(ex.kind,ex.tid,ex.sec);let sc=0;S.items.forEach(it=>{if(it.type!=='write'&&ex.ans[it.n]===it.ans)sc+=it.pts});
  sc=Math.round(sc*10)/10;ex.graded=true;
  const k=EXK+ex.kind+':'+ex.tid+':'+ex.sec,p=jget(k,{});store.set(k,JSON.stringify({best:Math.max(p.best||0,sc),last:sc,d:ymd(new Date())}));exSave()}
const best=(kind,tid,sec)=>jget(EXK+kind+':'+tid+':'+sec,null);

function levelNote(){if(ex.kind==='place')return placeNote();if(ex.kind!=='topik')return'';const T=TOPIK_TESTS.find(t=>t.id===ex.tid);
  const L=best('topik',T.id,'listen'),R=best('topik',T.id,'read');if(!L||!R)return `<p class="qhint">Làm cả phần 듣기 và 읽기 của đề này để app ước tính cấp độ.</p>`;
  const s=L.last+R.last;
  if(T.level==='I')return `<p class="lvl">듣기 + 읽기 = <b>${s} / 200</b> → ${s>=140?'<b>2급</b>':s>=80?'<b>1급</b>':'chưa đạt cấp (cần 80 điểm)'}</p>`;
  const W=best('topik',T.id,'write');
  if(W){const t=s+W.last,g=t>=230?'6급':t>=190?'5급':t>=150?'4급':t>=120?'3급':'chưa đạt 3급 (cần 120)';
    return `<p class="lvl">듣기 ${L.last} + 읽기 ${R.last} + 쓰기 (tự chấm) ${W.last} = <b>${t} / 300</b> → <b>${g}</b></p>`}
  return `<p class="lvl">듣기 + 읽기 = <b>${s} / 200</b>. Làm phần 쓰기 rồi tự chấm theo bài mẫu để app tính tổng /300: 3급 từ 120, 4급 từ 150, 5급 từ 190, 6급 từ 230.${s>=120?' Chỉ riêng nghe + đọc đã đủ 3급.':''}</p>`}

function topikHTML(){if(ex&&ex.kind==='topik')return exHTML();
  const card=T=>`<section class="tsec excard"><div class="sec-head"><span class="ko">${esc(T.title)}</span><span class="vi">TOPIK ${T.level} · đề tự soạn theo đúng cấu trúc đề thật</span></div>
   <div class="exsecs">${T.sections.map(S=>{const b=best('topik',T.id,S.id);
     return `<button type="button" class="tchip" data-extest="${T.id}:${S.id}"><span class="tk" lang="ko">${S.name}</span><span class="tv">${S.items.length} câu · ${S.min} phút</span>${b?`<span class="tt">${S.id==='write'?'đã làm':b.best+' điểm'}</span>`:''}</button>`}).join('')}</div></section>`;
  const grp=lv=>`<h3 class="tsub">TOPIK ${lv} · đề luyện trong app</h3>${TOPIK_TESTS.filter(t=>t.level===lv).map(card).join('')}`;
  const inp=(r,lv,k,max)=>{const v=(pastGet(r)[lv]||{})[k];return `<label>${{l:'듣기',r:'읽기',w:'쓰기'}[k]} <input type="number" min="0" max="${max}" data-past="${r}:${lv}:${k}" value="${v??''}">/${max}</label>`};
  const pastRows=PAST.map(([r,y])=>{const p=pastGet(r);return `<details class="kunit"><summary>제${r}회 · thi năm ${y}${p.I&&pastLevel('I',p.I)?` · TOPIK I: ${pastLevel('I',p.I)}`:''}${p.II&&pastLevel('II',p.II)?` · TOPIK II: ${pastLevel('II',p.II)}`:''}</summary>
    <p class="qhint">Làm đề thật trên trang chính thức, tự chấm theo đáp án, rồi nhập điểm vào đây để app tính cấp và đưa vào bảng kỹ năng.</p>
    <div class="pastin"><b>TOPIK I</b> ${inp(r,'I','l',100)} ${inp(r,'I','r',100)}</div>
    <div class="pastin"><b>TOPIK II</b> ${inp(r,'II','l',100)} ${inp(r,'II','w',100)} ${inp(r,'II','r',100)}</div></details>`}).join('');
  return `<details class="guide pvguide"><summary>Cấu trúc đề TOPIK và điểm đạt (bấm để xem)</summary>
   <p><b>TOPIK I</b> (sơ cấp, cấp 1–2): <b>듣기</b> 30 câu / 40 phút + <b>읽기</b> 40 câu / 60 phút, tổng 200 điểm. <b>1급</b> từ 80 điểm, <b>2급</b> từ 140 điểm.</p>
   <p><b>TOPIK II</b> (trung–cao cấp, cấp 3–6): <b>듣기</b> 50 câu / 60 phút, <b>쓰기</b> 4 câu / 50 phút, <b>읽기</b> 50 câu / 70 phút, tổng 300 điểm. <b>3급</b> từ 120, <b>4급</b> từ 150, <b>5급</b> từ 190, <b>6급</b> từ 230.</p>
   <p>Ở đề thật, một số câu nghe dùng tranh. Trong app, tranh được thay bằng câu mô tả cảnh. Đề thật có máy tính (IBT) và giấy (PBT); nội dung giống nhau.</p></details>
  ${grp('I')}${grp('II')}
  <section class="tsec"><div class="sec-head"><span class="ko">기출문제</span><span class="vi">12 đề thi thật đã công bố (2014–2025)</span></div>
   <div class="exhelp"><p>국립국제교육원 công bố miễn phí <b>12 đề thật</b> (đề giấy, có đáp án và file nghe), mỗi năm thêm 1 đề. Các đề trong <b>5 năm gần đây</b>: <b>제102회</b> (thi 2025), <b>제96회</b> (2024), <b>제91회</b> (2023), <b>제83회</b> (2022). Các đề thi năm 2026 chưa được công bố.</p>
   <p>Đề thật có bản quyền nên app không chép lại. Mẹ mở trang chính thức để làm online hoặc tải về in ra (PDF đề, đáp án, MP3 phần nghe):</p>
   <ul>${TOPIK_LINKS.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>
   <p>Cách dùng hiệu quả: làm đề tự soạn trong app trước để quen từng dạng câu, rồi mỗi tuần làm 1 đề thật, đủ giờ như đi thi. Làm xong thì nhập điểm vào đề tương ứng bên dưới.</p></div>
   ${pastRows}</section>`}

function kiipHTML(){if(ex&&(ex.kind==='kiip'||ex.kind==='kiipu'))return exHTML();
  const L=KIIP.levels.find(l=>l.lv===kiipLv)||KIIP.levels[0];
  const tbl=(rows,h)=>`<div class="ktbl">${rows.map(r=>`<div class="krow">${sayBtn(r[h?2:0],'sm')}<div><div class="sko" lang="ko">${esc(r[0])}</div><div class="svi">${esc(r[1])}</div>${h&&r[2]?`<div class="kex2" lang="ko">${esc(r[2])}</div><div class="svi">${esc(r[3]||'')}</div>`:''}</div></div>`).join('')}</div>`;
  const b=best('kiip',L.lv,'quiz');
  return `<details class="guide pvguide"><summary>Các kỳ thi của KIIP (bấm để xem)</summary>
   ${KIIP.tests.map(t=>`<p><b lang="ko">${esc(t.name)}</b> (${esc(t.vi)}): ${rich(t.desc)}</p>`).join('')}
   <p>Trang chính thức: ${KIIP_LINKS.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(' · ')}</p></details>
  <div class="tgrid">${KIIP.levels.map(l=>{const bb=best('kiip',l.lv,'quiz');return `<button type="button" class="tchip${l.lv===L.lv?' on':''}${bb&&bb.best>=60?' ok':''}" data-kilv="${l.lv}"><span class="tk" lang="ko">${l.lv}단계 ${esc(l.name)}</span><span class="tv">${esc(l.name_vi)} · ${esc(l.hours)}</span>${bb?`<span class="tt">${bb.best} điểm</span>`:''}</button>`}).join('')}</div>
  <section class="tsec"><div class="sec-head"><span class="ko">${L.lv}단계 ${esc(L.name)}</span><span class="vi">${esc(L.name_vi)} · ${esc(L.hours)}</span></div>
   <div class="exhelp"><p><b>Mục tiêu:</b> ${rich(L.goal)}</p><p><b>Kết thúc cấp:</b> ${rich(L.end)}</p><p><b>Mẹo học:</b> ${rich(L.tips)}</p></div>
   <div class="ko-actions"><button class="btn primary" type="button" data-kiquiz="${L.lv}">Làm bài kiểm tra ${L.quiz.length} câu →</button>${b?`<span class="qhint">Điểm cao nhất: ${b.best}/100 (đạt từ 60)</span>`:''}</div>
   ${L.units.map((u,i)=>`<details class="kunit"><summary><span class="pvn">${i+1}</span> <span lang="ko">${esc(u.t_ko)}</span> · ${esc(u.t_vi)}</summary>
     ${dlgHTML(L.lv,i)}
     <h4>${L.lv===5?'Kiến thức chính':'Ngữ pháp'}</h4>${tbl(u.grammar,true)}
     <h4>Từ vựng</h4>${tbl(u.vocab)}
     <h4>Mẫu câu</h4>${tbl(u.expr)}${unitBtn(L.lv,i)}</details>`).join('')}
   ${L.lv===5&&KIIP.oral?`<h3 class="tsub">Luyện thi nói (구술) của kỳ thi tổng hợp</h3>${KIIP.oral.map(o=>`<details class="kunit"><summary><span lang="ko">${esc(o[0])}</span><br><small>${esc(o[1])}</small></summary><div class="krow">${sayBtn(o[2],'sm')}<div><div class="sko" lang="ko">${esc(o[2])}</div><div class="svi">${esc(o[3])}</div></div></div></details>`).join('')}`:''}
  </section>`}

// trả về true nếu đã xử lý nút
function examClick(b){const d=b.dataset,re=()=>adView();if(kiipUnitClick(b))return true;
  if(d.play){const it=exSource(ex.kind,ex.tid,ex.sec).items.find(x=>x.n==d.play);speakLines(it.script);return true}
  if(d.extest){const [tid,sec]=d.extest.split(':');exStart('topik',tid,sec);re();window.scrollTo(0,0);return true}
  if(d.place!==undefined){if(!VOC.length){alert('Bộ từ vựng chưa sẵn sàng.');return true}buildPlacement();exStart('place',0,'all');re();window.scrollTo(0,0);return true}
  if(d.kiquiz!==undefined){exStart('kiip',+d.kiquiz,'quiz');re();window.scrollTo(0,0);return true}
  if(d.kilv!==undefined){kiipLv=+d.kilv;store.set('wbki:lv',kiipLv);re();return true}
  if(d.exo){if(ex.graded)return true;const [n,k]=d.exo.split(':').map(Number);ex.ans[n]=k;exSave();
    b.parentNode.querySelectorAll('.exo').forEach(x=>x.classList.toggle('sel',x===b));
    const h=document.querySelector('.exhead span');if(h){const S=exSource(ex.kind,ex.tid,ex.sec);h.textContent=h.textContent.replace(/\d+\/\d+/,S.items.filter(it=>it.type==='write'?(ex.txt[it.n]||'').trim():ex.ans[it.n]!==undefined).length+'/'+S.items.length)}return true}
  if(d.exsubmit!==undefined){const S=exSource(ex.kind,ex.tid,ex.sec),left=S.items.filter(it=>it.type!=='write'&&ex.ans[it.n]===undefined).length;
    if(left&&!confirm(`Còn ${left} câu chưa chọn đáp án. Vẫn nộp bài?`))return true;
    speechSynthesis&&speechSynthesis.cancel();exGrade();re();window.scrollTo(0,0);return true}
  if(d.exquit!==undefined||d.exback!==undefined){if(d.exback!==undefined){ex=null;store.set(EXK+'cur','')}
    else{const k=ex;ex=null;store.set(EXK+'cur',JSON.stringify(k));pendingEx=k}re();window.scrollTo(0,0);return true}
  if(d.exredo!==undefined){exStart(ex.kind,ex.tid,ex.sec);re();window.scrollTo(0,0);return true}
  if(d.exresume!==undefined){ex=pendingEx;pendingEx=null;re();return true}
  return false}
// bài đang làm dở được lưu lại để làm tiếp
let pendingEx=null;
if(ex&&!ex.graded){pendingEx=ex;ex=null}else if(ex&&ex.graded)ex=null;
function resumeBar(kind){return pendingEx&&pendingEx.kind===kind?`<div class="note resume">Bạn đang làm dở <b>${esc(exSource(pendingEx.kind,pendingEx.tid,pendingEx.sec).title)}</b>. <button class="btn" type="button" data-exresume>Làm tiếp</button></div>`:''}
function examInput(e){const t=e.target;
  // điểm đề thật tự nhập
  if(t.dataset&&t.dataset.past){const [r,lv,k]=t.dataset.past.split(':'),p=pastGet(r);p[lv]=p[lv]||{};
    if(t.value==='')delete p[lv][k];else p[lv][k]=Math.max(0,Math.min(100,+t.value));store.set(EXK+'past:'+r,JSON.stringify(p));
    const s=t.closest('details').querySelector('summary');s.textContent=`제${r}회 · thi năm ${PAST.find(x=>x[0]==r)[1]}`+(p.I&&pastLevel('I',p.I)?` · TOPIK I: ${pastLevel('I',p.I)}`:'')+(p.II&&pastLevel('II',p.II)?` · TOPIK II: ${pastLevel('II',p.II)}`:'');return}
  // tự chấm phần viết → lưu điểm phần 쓰기 để tính cấp và bảng kỹ năng
  if(t.dataset&&t.dataset.exself&&ex){ex.self=ex.self||{};const it=exSource(ex.kind,ex.tid,ex.sec).items.find(x=>x.n==t.dataset.exself);
    ex.self[t.dataset.exself]=Math.max(0,Math.min(it.pts,+t.value||0));exSave();
    const sum=Object.values(ex.self).reduce((a,b)=>a+b,0),k=EXK+ex.kind+':'+ex.tid+':'+ex.sec,p=jget(k,{});
    store.set(k,JSON.stringify({best:Math.max(p.best||0,sum),last:sum,d:ymd(new Date())}));return}if(t.dataset&&t.dataset.exw&&ex){ex.txt[t.dataset.exw]=t.value;exSave();
  const c=t.nextElementSibling;if(c)c.textContent=t.value.replace(/\s/g,'').length+' chữ (không tính dấu cách)'}}
