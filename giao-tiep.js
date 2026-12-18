/* ---------- Tiếng Hàn: 20 chủ đề giao tiếp hằng ngày ---------- */
// w: [tiếng Hàn, nghĩa]   s: [câu tiếng Hàn, dịch]
const TOPICS=[
 {id:'insa',ic:'👋',ko:'인사',vi:'Chào hỏi',
  w:[['안녕하세요','xin chào (lễ phép)'],['안녕','chào (với bạn bè)'],['안녕히 가세요','tạm biệt (nói với người ra về)'],['안녕히 계세요','tạm biệt (nói với người ở lại)'],['다녀오겠습니다','con đi đây ạ (khi ra khỏi nhà)'],['다녀왔습니다','con về rồi ạ'],['안녕히 주무세요','chúc ngủ ngon (với người lớn)'],['잘 자','ngủ ngon nhé (với bạn, em)'],['오랜만이야','lâu rồi không gặp'],['반가워','vui được gặp cậu']],
  s:[]},
 {id:'me',ic:'🙋',ko:'자기소개',vi:'Giới thiệu bản thân',
  w:[['이름','tên'],['나이','tuổi'],['살','tuổi (khi đếm: 열한 살)'],['학년','khối lớp'],['반','lớp'],['한국','Hàn Quốc'],['베트남','Việt Nam'],['좋아하다','thích'],['꿈','ước mơ'],['취미','sở thích']],
  s:[]},
 {id:'fam',ic:'👨‍👩‍👧‍👦',ko:'가족',vi:'Gia đình',
  w:[['가족','gia đình'],['아빠','bố'],['엄마','mẹ'],['부모님','bố mẹ'],['할아버지','ông'],['할머니','bà'],['외할머니','bà ngoại'],['누나','chị gái (em trai gọi)'],['형','anh trai (em trai gọi)'],['동생','em']],
  s:[]},
 {id:'school',ic:'🏫',ko:'학교',vi:'Ở trường',
  w:[['학교','trường học'],['교실','phòng học'],['운동장','sân trường'],['도서관','thư viện'],['보건실','phòng y tế'],['화장실','nhà vệ sinh'],['교무실','phòng giáo viên'],['급식실','nhà ăn'],['짝','bạn cùng bàn'],['담임 선생님','cô (thầy) chủ nhiệm']],
  s:[]},
 {id:'class',ic:'✏️',ko:'수업 시간',vi:'Trong giờ học',
  w:[['질문','câu hỏi'],['대답','câu trả lời'],['다시','lại, lần nữa'],['천천히','từ từ, chậm'],['알다','biết, hiểu'],['모르다','không biết'],['빌리다','mượn'],['두고 오다','để quên (ở đâu đó)'],['가르치다','dạy, chỉ bảo'],['끝나다','kết thúc']],
  s:[]},
 {id:'friend',ic:'🤝',ko:'친구',vi:'Bạn bè',
  w:[['친구','bạn'],['같이','cùng nhau'],['놀다','chơi'],['차례','lượt'],['이기다','thắng'],['지다','thua'],['싸우다','cãi nhau, đánh nhau'],['화해하다','làm lành'],['놀리다','trêu chọc'],['비밀','bí mật']],
  s:[]},
 {id:'feel',ic:'😊',ko:'감정',vi:'Cảm xúc',
  w:[['기쁘다','vui'],['슬프다','buồn'],['화나다','tức giận'],['무섭다','sợ'],['걱정되다','lo lắng'],['신나다','hào hứng, phấn khích'],['심심하다','chán (không có gì làm)'],['피곤하다','mệt'],['부끄럽다','xấu hổ, ngại'],['속상하다','buồn bực, tủi thân']],
  s:[]},
 {id:'body',ic:'🤒',ko:'몸과 건강',vi:'Cơ thể, khi bị ốm',
  w:[['머리','đầu'],['배','bụng'],['이','răng'],['목','cổ, họng'],['팔','cánh tay'],['다리','chân'],['무릎','đầu gối'],['열','sốt'],['감기','cảm (cúm)'],['약','thuốc']],
  s:[]},
 {id:'food',ic:'🍚',ko:'음식',vi:'Đồ ăn, bữa ăn',
  w:[['밥','cơm'],['국','canh'],['반찬','món ăn kèm'],['고기','thịt'],['생선','cá (món ăn)'],['과일','hoa quả'],['물','nước'],['맵다','cay'],['배고프다','đói'],['배부르다','no']],
  s:[]},
 {id:'home',ic:'🏠',ko:'집에서',vi:'Ở nhà',
  w:[['방','phòng'],['거실','phòng khách'],['부엌','bếp'],['욕실','phòng tắm'],['침대','giường'],['책상','bàn học'],['청소','dọn dẹp'],['설거지','rửa bát'],['정리하다','sắp xếp gọn gàng'],['불','đèn (điện)']],
  s:[]},
 {id:'day',ic:'⏰',ko:'하루 일과',vi:'Sinh hoạt hằng ngày',
  w:[['일어나다','thức dậy'],['씻다','rửa, tắm rửa'],['이를 닦다','đánh răng'],['아침','buổi sáng, bữa sáng'],['점심','buổi trưa, bữa trưa'],['저녁','buổi tối, bữa tối'],['학원','lớp học thêm'],['숙제하다','làm bài tập'],['자다','ngủ'],['매일','mỗi ngày']],
  s:[]},
 {id:'time',ic:'📅',ko:'시간과 날짜',vi:'Thời gian, ngày tháng',
  w:[['오늘','hôm nay'],['내일','ngày mai'],['어제','hôm qua'],['주말','cuối tuần'],['월요일','thứ Hai'],['금요일','thứ Sáu'],['시','giờ'],['분','phút'],['반','rưỡi (nửa giờ)'],['생일','sinh nhật']],
  s:[]},
 {id:'weather',ic:'⛅',ko:'날씨와 계절',vi:'Thời tiết, các mùa',
  w:[['날씨','thời tiết'],['봄','mùa xuân'],['여름','mùa hè'],['가을','mùa thu'],['겨울','mùa đông'],['비','mưa'],['눈','tuyết'],['바람','gió'],['덥다','nóng'],['춥다','lạnh']],
  s:[]},
 {id:'clothes',ic:'👕',ko:'옷',vi:'Quần áo',
  w:[['옷','quần áo'],['바지','quần'],['치마','váy'],['티셔츠','áo phông'],['외투','áo khoác'],['모자','mũ'],['양말','tất'],['신발','giày dép'],['입다','mặc (quần, áo)'],['신다','đi (giày, tất)']],
  s:[]},
 {id:'shop',ic:'🛒',ko:'물건 사기',vi:'Mua đồ',
  w:[['가게','cửa hàng'],['편의점','cửa hàng tiện lợi'],['문구점','cửa hàng văn phòng phẩm'],['돈','tiền'],['원','won (tiền Hàn)'],['사다','mua'],['팔다','bán'],['비싸다','đắt'],['싸다','rẻ'],['봉투','túi (đựng đồ)']],
  s:[]},
 {id:'traffic',ic:'🚌',ko:'교통',vi:'Đi lại, giao thông',
  w:[['버스','xe buýt'],['지하철','tàu điện ngầm'],['택시','taxi'],['자전거','xe đạp'],['타다','đi (xe), lên xe'],['내리다','xuống xe'],['걸어가다','đi bộ'],['정류장','bến xe buýt'],['횡단보도','vạch sang đường'],['신호등','đèn giao thông']],
  s:[]},
 {id:'place',ic:'🗺️',ko:'길 묻기',vi:'Vị trí, hỏi đường',
  w:[['어디','ở đâu'],['앞','phía trước'],['뒤','phía sau'],['옆','bên cạnh'],['오른쪽','bên phải'],['왼쪽','bên trái'],['똑바로','thẳng'],['건너편','phía đối diện'],['가깝다','gần'],['멀다','xa']],
  s:[]},
 {id:'hobby',ic:'⚽',ko:'취미와 운동',vi:'Sở thích, thể thao',
  w:[['축구','bóng đá'],['농구','bóng rổ'],['수영','bơi'],['태권도','taekwondo'],['줄넘기','nhảy dây'],['그림','tranh vẽ'],['피아노','đàn piano'],['게임','trò chơi điện tử'],['잘하다','giỏi, làm tốt'],['연습','sự luyện tập']],
  s:[]},
 {id:'call',ic:'📱',ko:'약속과 전화',vi:'Hẹn gặp, gọi điện',
  w:[['약속','cuộc hẹn, lời hứa'],['전화','điện thoại, cuộc gọi'],['문자','tin nhắn'],['만나다','gặp'],['기다리다','chờ đợi'],['늦다','muộn'],['시간','thời gian'],['바쁘다','bận'],['도착하다','đến nơi'],['놀이터','sân chơi']],
  s:[]},
 {id:'manner',ic:'🙏',ko:'예절',vi:'Cảm ơn, xin lỗi, nhờ vả',
  w:[['감사합니다','cảm ơn ạ (lễ phép)'],['고마워','cảm ơn (với bạn bè)'],['죄송합니다','xin lỗi ạ (lễ phép)'],['미안해','xin lỗi (với bạn bè)'],['괜찮아요','không sao ạ'],['부탁','sự nhờ vả'],['도와주다','giúp đỡ'],['실례합니다','xin phép, làm phiền ạ'],['축하하다','chúc mừng'],['네','vâng, dạ']],
  s:[]}];
TOPICS.forEach(t=>{t.s=KID_S[t.id]});

/* Bộ máy học theo chủ đề — dùng chung cho trẻ em (TOPICS) và văn phòng (OFFICE) */
const TPK='wbko:';
const tpGet=id=>jget(TPK+'tp:'+id,{});
const tpDone=id=>(tpGet(id).best||0)>=8;
const toks=s=>s.split(' ');

function makeTalk(list,pfx,mainId,lead){
  const st={sel:null,tq:null};
  const byId=id=>list.find(t=>t.id===id);
  // chủ đề hôm nay: chủ đề đầu tiên chưa làm đạt (8/10), giữ nguyên trong ngày
  function today(){const k=TPK+'tday:'+pfx+':'+ymd(new Date());let id=store.get(k);
    if(!byId(id)){const n=list.find(t=>!tpDone(t.id));id=n?n.id:list[Math.floor(Date.now()/864e5)%list.length].id;store.set(k,id)}
    return id}
  const cur=()=>byId(st.sel||today());

  function view(){const T=cur(),tid=T.id,td=today();
    if(st.tq&&st.tq.id===tid)return viewQ(T);
    const done=list.filter(t=>tpDone(t.id)).length,p=tpGet(tid);
    return `<p class="lead">${lead} Đã xong <b>${done} / ${list.length}</b> chủ đề.</p>
    <div class="tgrid">${list.map((t,i)=>`<button type="button" class="tchip${t.id===tid?' on':''}${tpDone(t.id)?' ok':''}" data-topic="${t.id}"><span class="ti">${t.ic}</span><span class="tk" lang="ko">${i+1}. ${t.ko}</span><span class="tv">${t.vi}</span>${t.id===td?'<span class="tt">hôm nay</span>':''}${tpDone(t.id)?'<span class="tc">✓</span>':''}</button>`).join('')}</div>
    <section class="tsec"><div class="sec-head"><span class="ko">${T.ic} ${T.ko}</span><span class="vi">${T.vi}${p.total?` · điểm cao nhất ${p.best}/${p.total}`:''}</span></div>
     <h3 class="tsub">1. Từ vựng <small>(${T.w.length} từ)</small></h3>
     <div class="book">${T.w.map(([k,v])=>`<div class="brow tw">${sayBtn(k,'sm')}<span class="bko" lang="ko">${k}</span><span class="bvi">${v}</span></div>`).join('')}</div>
     <h3 class="tsub">2. Mẫu câu <small>(nghe rồi đọc to theo 3 lần)</small></h3>
     <div class="sents">${T.s.map(([k,v,n,c])=>`<div class="sent">${sayBtn(k)}<div>${c?`<div class="sctx">${esc(c)}</div>`:''}<div class="sko" lang="ko">${k}</div><div class="svi">${v}</div>${n?`<div class="snote">💡 ${esc(n)}</div>`:''}</div></div>`).join('')}</div>
    </section>
    <div class="ko-actions"><button class="btn primary" type="button" data-tstart>3. Luyện tập chủ đề này (10 câu) →</button></div>`}

  function newQ(T){const R=mk(mulberry(hash('t|'+T.id+'|'+Date.now())));const tts=canSpeak();
    const W=R.shuffle(T.w.map(([ko,vi])=>({ko,vi}))),S=R.shuffle(T.s.map(([ko,vi])=>({ko,vi})));
    const opt=(x,pool)=>R.shuffle([x,...R.shuffle(pool.filter(o=>o!==x&&o.vi!==x.vi&&o.ko!==x.ko)).slice(0,3)]);
    const qs=[],wt=['ko2vi',tts?'listen':'ko2vi','vi2ko','ko2vi'];
    W.slice(0,4).forEach((w,k)=>qs.push({t:wt[k],x:w,opts:opt(w,W)}));
    // câu 3–7 chữ dùng cho bài sắp xếp
    const arr=S.filter(s=>{const n=toks(s.ko).length;return n>=3&&n<=7}).slice(0,3);
    const mean=[...S.filter(s=>!arr.includes(s)),...S.filter(s=>arr.includes(s))].slice(0,3);
    mean.forEach((s,k)=>qs.push({t:k===1?'svi2ko':(tts&&k===0?'slisten':'sko2vi'),x:s,opts:opt(s,S)}));
    arr.forEach(s=>{let bag=toks(s.ko).map((w,i)=>({w,i}));for(let n=0;n<5;n++){bag=R.shuffle(bag);if(bag.map(b=>b.w).join(' ')!==s.ko)break}
      qs.push({t:'arr',x:s,bag,pick:[]})});
    for(let k=4;qs.length<10&&k<W.length;k++)qs.push({t:'vi2ko',x:W[k],opts:opt(W[k],W)});
    st.tq={id:T.id,i:0,ok:0,wrong:[],answered:false,fb:'',qs:qs.slice(0,10)}}

  function viewQ(T){const tq=st.tq,q=tq.qs[tq.i];if(!q)return viewR(T);
    const head=`<div class="qprog">${T.ic} ${T.ko} · Câu ${tq.i+1} / ${tq.qs.length} · đúng ${tq.ok}</div>`;
    if(q.t==='arr'){const used=new Set(q.pick);
      return `<div class="qbox">${head}<div class="qprompt"><div class="qvi">${q.x.vi}</div>${sayBtn(q.x.ko)}<div class="qhint">Bấm các chữ theo đúng thứ tự để tạo thành câu tiếng Hàn</div></div>
       <div class="arr" lang="ko">${q.pick.length?q.pick.map(k=>`<button type="button" class="tok" data-unpick="${k}" ${tq.answered?'disabled':''}>${q.bag[k].w}</button>`).join(''):'<span class="qhint">…</span>'}</div>
       <div class="bag" lang="ko">${q.bag.map((b,k)=>`<button type="button" class="tok" data-pick="${k}" ${used.has(k)||tq.answered?'disabled':''}>${b.w}</button>`).join('')}</div>
       ${tq.answered?'':`<div class="ko-actions"><button class="btn primary" type="button" data-tarr ${q.pick.length<q.bag.length?'disabled':''}>Kiểm tra</button></div>`}
       <div class="qfb" aria-live="polite">${tq.fb}</div></div>`}
    const isS=q.t[0]==='s',t=isS?q.t.slice(1):q.t;
    const prompt=t==='listen'?`${sayBtn(q.x.ko,'big')}<div class="qhint">Nghe và chọn nghĩa đúng</div>`
      :t==='ko2vi'?`<div class="${isS?'sko big':'kword'}" lang="ko">${q.x.ko}</div><div class="qhint">${isS?'Câu này nghĩa là gì?':'Từ này nghĩa là gì?'}</div>`
      :`<div class="qvi">${q.x.vi}</div><div class="qhint">${isS?'Nói bằng tiếng Hàn thế nào?':'Tiếng Hàn là từ nào?'}</div>`;
    return `<div class="qbox">${head}<div class="qprompt">${prompt}</div>
     <div class="opts">${q.opts.map((o,k)=>`<button class="opt" type="button" data-topt="${k}" ${tq.answered?'disabled':''}>${t==='vi2ko'?`<span lang="ko">${o.ko}</span>`:o.vi}</button>`).join('')}</div>
     <div class="qfb" aria-live="polite">${tq.fb}</div></div>`}

  function feedback(q,good){const tq=st.tq,nx=tq.i+1<tq.qs.length?'Câu tiếp →':'Xem kết quả';
    tq.fb=`<div class="fb ${good?'g':'b'}">${good?'Đúng rồi! 맞았어요!':'Chưa đúng. Đáp án đúng:'}</div>
     <div class="kfront">${sayBtn(q.x.ko)}<span class="${q.x.ko.length>8?'sko':'kword'}" lang="ko">${q.x.ko}</span></div><div class="kexvi">${q.x.vi}</div>
     <div class="ko-actions"><button class="btn primary" type="button" data-tnext>${nx}</button></div>`;
    if(good)tq.ok++;else tq.wrong.push(q.x);tq.answered=true;speak(q.x.ko)}

  function viewR(T){const tq=st.tq,n=tq.qs.length,ok=tq.ok;
    if(!tq.saved){const p=tpGet(T.id);store.set(TPK+'tp:'+T.id,JSON.stringify({best:Math.max(p.best||0,ok),total:n,d:ymd(new Date())}));tq.saved=true}
    return `<div class="qbox"><div class="qprog">${T.ic} ${T.ko} · ${T.vi}</div><div class="big-score">${ok} / ${n}</div>
     <div class="qhint">${ok===n?'Tuyệt vời! 참 잘했어요! 🎉':ok>=8?'Giỏi lắm! Xong chủ đề này rồi ✓':'Cần đúng 8 câu để xong chủ đề. Đọc lại các câu rồi làm lại nhé. 다시 해 봐요!'}</div>
     ${tq.wrong.length?`<div class="wrong-list"><b>Cần ôn:</b>${tq.wrong.map(w=>`<div class="kfront">${sayBtn(w.ko,'sm')}<span lang="ko" class="bko">${w.ko}</span><span>${w.vi}</span></div>`).join('')}</div>`:''}
     <div class="ko-actions"><button class="btn" type="button" data-tback>Xem lại từ và câu</button><button class="btn" type="button" data-tstart>Làm lại</button></div></div>`}

  // trả về true nếu nút thuộc phần học theo chủ đề
  function click(b){const d=b.dataset,T=cur(),redraw=()=>{$(mainId).innerHTML=view()};
    if(d.topic){st.sel=d.topic;st.tq=null;redraw();const s=document.querySelector('#'+mainId+' .tsec');if(s)s.scrollIntoView({behavior:'smooth'});return true}
    if(d.tstart!==undefined){newQ(T);redraw();window.scrollTo(0,0);return true}
    if(d.tback!==undefined){st.tq=null;redraw();window.scrollTo(0,0);return true}
    const tq=st.tq;if(!tq)return false;const q=tq.qs[tq.i];
    if(d.topt!==undefined){if(tq.answered)return true;const k=+d.topt,good=q.opts[k]===q.x;feedback(q,good);redraw();
      document.querySelectorAll('#'+mainId+' [data-topt]').forEach((x,i)=>{if(q.opts[i]===q.x)x.classList.add('right');else if(i===k)x.classList.add('wrong')});return true}
    if(d.pick!==undefined){q.pick.push(+d.pick);redraw();return true}
    if(d.unpick!==undefined){q.pick.splice(q.pick.indexOf(+d.unpick),1);redraw();return true}
    if(d.tarr!==undefined){const good=q.pick.map(k=>q.bag[k].w).join(' ')===q.x.ko;feedback(q,good);redraw();
      document.querySelector('#'+mainId+' .arr').classList.add(good?'right':'wrong');return true}
    if(d.tnext!==undefined){tq.i++;tq.answered=false;tq.fb='';redraw();const q2=tq.qs[tq.i];if(q2&&q2.t.endsWith('listen'))speak(q2.x.ko);return true}
    return false}
  return {view,click,st,list,newQ}}

const TALK_KID=makeTalk(TOPICS,'kid','koMain','Mỗi ngày học <b>1 chủ đề</b>: nghe và đọc to các từ, rồi đọc to từng mẫu câu (bấm 🔊 để nghe mẫu). Tất cả mẫu câu đều ở <b>dạng lịch sự (존댓말)</b>; phần 💡 giải thích ngữ pháp và cách nói thân mật khi nói với bạn thân. Cuối cùng làm <b>10 câu luyện tập</b>, đúng từ 8 câu là xong chủ đề ✓.');
const viewTalk=()=>TALK_KID.view();
const talkClick=b=>TALK_KID.click(b);

