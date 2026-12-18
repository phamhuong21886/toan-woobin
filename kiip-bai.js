/* ---------- KIIP: hội thoại từng bài + bộ 50 bài tập tự luyện ----------
   KIIP_DLG (kiip-dlg.js): {"lv-i": {sit, dlg:[[người nói, câu, dịch]], notes:[[cụm từ, giải thích]], gx:[{q,opts,ans,exp}]}} */
const KU_KEY='wbki:uitems';
const kDlg=(lv,i)=>(typeof KIIP_DLG!=='undefined'&&KIIP_DLG[lv+'-'+i])||null;
const kUnit=(lv,i)=>KIIP.levels.find(l=>l.lv===lv).units[i];

/* đọc cả hội thoại: mỗi người nói một giọng (cao/thấp xen kẽ) */
function speakDlg(d){if(!('speechSynthesis' in window)||!d)return;try{speechSynthesis.cancel();const who=[];
  d.dlg.forEach(([s,ko])=>{if(!who.includes(s))who.push(s);const u=new SpeechSynthesisUtterance(ko);u.lang='ko-KR';if(koVoice)u.voice=koVoice;u.rate=.85;u.pitch=who.indexOf(s)%2?1.3:.75;speechSynthesis.speak(u)})}catch(e){}}

function dlgHTML(lv,i){const d=kDlg(lv,i);if(!d)return '';
  return `<h4>Hội thoại</h4><p class="qhint">${esc(d.sit||'')}</p>
   <button class="btn" type="button" data-dlgplay="${lv}-${i}">🔊 Nghe cả hội thoại</button>
   <div class="dlg">${d.dlg.map(([s,ko,vi])=>`<div class="dline">${sayBtn(ko,'sm')}<div><b class="dsp" lang="ko">${esc(s)}</b> <span class="sko" lang="ko">${esc(ko)}</span><div class="svi">${esc(vi)}</div></div></div>`).join('')}</div>
   ${d.notes&&d.notes.length?`<h4>Ghi chú trong hội thoại</h4>${d.notes.map(([k,v])=>`<div class="snote"><b lang="ko">${esc(k)}</b>: ${esc(v)}</div>`).join('')}`:''}`}

/* tạo 50 câu bài tập từ từ vựng, mẫu câu, hội thoại và 10 câu ngữ pháp của bài */
function unitItems(lv,i){const U=kUnit(lv,i),D=kDlg(lv,i),R=mk(mulberry(hash('ku|'+lv+'|'+i+'|'+Date.now())));
  const L=KIIP.levels.find(l=>l.lv===lv),lvVoc=L.units.flatMap(u=>u.vocab).filter(v=>v&&v[0]&&v[1]);
  const V=U.vocab.filter(v=>v&&v[0]&&v[1]),lines=D?D.dlg.filter(x=>x[1]&&x[2]):[];
  const mc=(right,pool,key)=>{const seen=new Set([right[key]]),dis=[];for(const p of R.shuffle(pool)){if(dis.length===3)break;if(!seen.has(p[key])){seen.add(p[key]);dis.push(p)}}
    if(dis.length<3)return null;const opts=R.shuffle([right,...dis]);return{opts,ans:opts.indexOf(right)}};
  const S={A:[],B:[],C:[],D:[],E:[],F:[],G:[]};
  // A. nghĩa của từ
  for(const v of R.shuffle(V)){const m=mc(v,V.length>=4?V:lvVoc,1);if(m)S.A.push({ins:'[Từ vựng] Chọn nghĩa đúng của từ',q:v[0],opts:m.opts.map(o=>o[1]),ans:m.ans,exp:`${v[0]} = ${v[1]}`})}
  // B. từ tiếng Hàn đúng với nghĩa
  for(const v of R.shuffle(V)){const m=mc(v,lvVoc,0);if(m)S.B.push({ins:'[Từ vựng] Chọn từ tiếng Hàn đúng với nghĩa',q:v[1],opts:m.opts.map(o=>o[0]),ans:m.ans,exp:`${v[1]} = ${v[0]}`})}
  // C. nghe câu trong hội thoại, chọn nghĩa
  for(const x of R.shuffle(lines)){const m=mc(x,lines,2);if(m)S.C.push({ins:'[Nghe] Bấm 🔊 nghe câu trong hội thoại, chọn nghĩa đúng',script:x[1],q:'',opts:m.opts.map(o=>o[2]),ans:m.ans,exp:`${x[1]} = ${x[2]}`})}
  // D. điền từ của bài vào câu hội thoại
  for(const x of R.shuffle(lines)){const w=V.find(v=>v[0].length>=2&&x[1].includes(v[0]));if(!w)continue;const m=mc(w,V,0);if(!m)continue;
    S.D.push({ins:'[Hội thoại] Chọn từ thích hợp điền vào chỗ trống',q:x[1].replace(w[0],'(    )'),opts:m.opts.map(o=>o[0]),ans:m.ans,exp:`Câu đầy đủ: ${x[1]} (${x[2]})`})}
  // E. câu nói tiếp theo
  for(let k=0;k+1<lines.length;k++){const nx=lines[k+1],pool=lines.filter((_,j)=>j!==k&&j!==k+1);const m=mc(nx,pool.length>=3?pool:lines,1);if(!m||m.opts.filter(o=>o[1]===nx[1]).length!==1)continue;
    S.E.push({ins:'[Hội thoại] Chọn câu nói tiếp theo phù hợp nhất',q:`${lines[k][0]}: ${lines[k][1]}`,opts:m.opts.map(o=>o[1]),ans:m.ans,exp:`${nx[0]}: ${nx[1]} (${nx[2]})`})}
  // F. chọn câu có thứ tự từ đúng
  const sents=[...U.expr.map(e=>[e[0],e[1]]),...lines.map(x=>[x[1],x[2]])].filter(([k])=>{const n=k.split(' ').length;return n>=3&&n<=7});
  for(const [k,v] of R.shuffle(sents)){const t=k.split(' '),set=new Set([k]),opts=[k];for(let n=0;n<30&&opts.length<4;n++){const p=R.shuffle(t).join(' ');if(!set.has(p)){set.add(p);opts.push(p)}}
    if(opts.length<4)continue;const o=R.shuffle(opts);S.F.push({ins:'[Sắp xếp] Chọn câu có thứ tự từ đúng',q:v,opts:o,ans:o.indexOf(k),exp:`${k} = ${v}`})}
  // G. ngữ pháp (soạn tay)
  if(D&&D.gx)for(const g of D.gx)S.G.push({ins:'[Ngữ pháp] Chọn đáp án đúng',q:g.q,opts:g.opts,ans:g.ans,exp:g.exp});
  // chia 50 câu: G 10, A 8, B 8, C 8, D 6, E 5, F 5; thiếu dạng nào thì lấy thêm từ các dạng khác
  const plan=[['G',10],['A',8],['B',8],['C',8],['D',6],['E',5],['F',5]],out=[];
  for(const [k,n] of plan)out.push(...S[k].splice(0,n));
  for(const k of ['A','B','C','F','E','D'])while(out.length<50&&S[k].length)out.push(S[k].shift());
  const its=out.slice(0,50);const pts=100/its.length;
  return its.map((x,j)=>({n:j+1,pts,script:x.script||'',passage:'',...x}))}

function unitBtn(lv,i){const b=jget(EXK+'kiipu:'+lv+'-'+i+':all',null);
  return `<div class="ko-actions"><button class="btn primary" type="button" data-kiu="${lv}-${i}">Luyện tập bài này (tối đa 50 câu) →</button>${b?`<span class="qhint">Điểm cao nhất: ${Math.round(b.best)}/100</span>`:''}</div>`}

function kiipUnitClick(b){const d=b.dataset;
  if(d.dlgplay){const [lv,i]=d.dlgplay.split('-').map(Number);speakDlg(kDlg(lv,i));return true}
  if(d.kiu){const [lv,i]=d.kiu.split('-').map(Number);store.set(KU_KEY,JSON.stringify(unitItems(lv,i)));exStart('kiipu',lv+'-'+i,'all');adView();window.scrollTo(0,0);return true}
  return false}
