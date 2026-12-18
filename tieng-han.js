/* ---------- Tiếng Hàn: mỗi ngày 10 từ, nghe phát âm, kiểm tra, sổ từ ---------- */
// [tiếng Hàn, nghĩa, câu ví dụ, dịch câu ví dụ]
const KO_CATS=[
 {id:'toan',ko:'수학 낱말',vi:'Từ dùng trong môn Toán',words:[
  ['덧셈','phép cộng','3 더하기 4는 7입니다.','3 cộng 4 bằng 7.'],
  ['뺄셈','phép trừ','10에서 3을 빼는 뺄셈을 해요.','Làm phép trừ: 10 trừ 3.'],
  ['곱셈','phép nhân','곱셈을 먼저 계산해요.','Tính phép nhân trước.'],
  ['나눗셈','phép chia','나눗셈의 몫을 구하세요.','Hãy tìm thương của phép chia.'],
  ['합','tổng','5와 6의 합은 11입니다.','Tổng của 5 và 6 là 11.'],
  ['차','hiệu','9와 4의 차는 5입니다.','Hiệu của 9 và 4 là 5.'],
  ['곱','tích','3과 5의 곱은 15입니다.','Tích của 3 và 5 là 15.'],
  ['몫','thương','12를 3으로 나눈 몫은 4입니다.','12 chia cho 3 được thương là 4.'],
  ['나머지','số dư','13을 4로 나누면 나머지는 1입니다.','13 chia cho 4 dư 1.'],
  ['계산','sự tính toán','차례대로 계산해 보세요.','Hãy tính theo thứ tự.'],
  ['식','phép tính (biểu thức)','하나의 식으로 나타내세요.','Hãy viết thành một phép tính.'],
  ['답','đáp số','답을 쓰세요.','Hãy viết đáp số.'],
  ['괄호','dấu ngoặc','괄호 안을 먼저 계산해요.','Tính trong ngoặc trước.'],
  ['자연수','số tự nhiên','1, 2, 3은 자연수입니다.','1, 2, 3 là số tự nhiên.'],
  ['약수','ước số','6의 약수는 1, 2, 3, 6입니다.','Ước của 6 là 1, 2, 3, 6.'],
  ['배수','bội số','4의 배수는 4, 8, 12입니다.','Bội của 4 là 4, 8, 12.'],
  ['공약수','ước chung','12와 18의 공약수를 찾아요.','Tìm ước chung của 12 và 18.'],
  ['최대공약수','ước chung lớn nhất (ƯCLN)','12와 18의 최대공약수는 6입니다.','ƯCLN của 12 và 18 là 6.'],
  ['공배수','bội chung','2와 3의 공배수는 6, 12입니다.','Bội chung của 2 và 3 là 6, 12.'],
  ['최소공배수','bội chung nhỏ nhất (BCNN)','4와 6의 최소공배수는 12입니다.','BCNN của 4 và 6 là 12.'],
  ['짝수','số chẵn','2, 4, 6은 짝수입니다.','2, 4, 6 là số chẵn.'],
  ['홀수','số lẻ','1, 3, 5는 홀수입니다.','1, 3, 5 là số lẻ.'],
  ['규칙','quy luật','수가 늘어나는 규칙을 찾아보세요.','Hãy tìm quy luật số tăng lên.'],
  ['대응','sự tương ứng','두 양 사이의 대응 관계를 알아봐요.','Tìm hiểu quan hệ tương ứng giữa hai đại lượng.'],
  ['분수','phân số','2분의 1은 분수입니다.','Một phần hai là phân số.'],
  ['분모','mẫu số','3분의 2에서 분모는 3입니다.','Trong 2/3, mẫu số là 3.'],
  ['분자','tử số','3분의 2에서 분자는 2입니다.','Trong 2/3, tử số là 2.'],
  ['약분','rút gọn phân số','4분의 2를 약분하면 2분의 1입니다.','Rút gọn 2/4 được 1/2.'],
  ['통분','quy đồng mẫu số','분모가 다른 분수를 통분해요.','Quy đồng các phân số khác mẫu.'],
  ['기약분수','phân số tối giản','2분의 1은 기약분수입니다.','1/2 là phân số tối giản.'],
  ['다각형','đa giác','삼각형과 사각형은 다각형입니다.','Tam giác và tứ giác là đa giác.'],
  ['둘레','chu vi','정사각형의 둘레를 구하세요.','Hãy tính chu vi hình vuông.'],
  ['넓이','diện tích','직사각형의 넓이를 구하세요.','Hãy tính diện tích hình chữ nhật.'],
  ['가로','chiều ngang','가로가 5센티미터입니다.','Chiều ngang là 5 cm.'],
  ['세로','chiều dọc','세로가 3센티미터입니다.','Chiều dọc là 3 cm.'],
  ['변','cạnh','사각형은 변이 4개입니다.','Tứ giác có 4 cạnh.'],
  ['높이','chiều cao','삼각형의 높이를 재요.','Đo chiều cao của tam giác.'],
  ['밑변','cạnh đáy','평행사변형의 밑변을 찾아요.','Tìm cạnh đáy của hình bình hành.'],
  ['삼각형','hình tam giác','삼각형은 변이 3개입니다.','Tam giác có 3 cạnh.'],
  ['직사각형','hình chữ nhật','책은 직사각형 모양입니다.','Quyển sách có hình chữ nhật.'],
  ['정사각형','hình vuông','정사각형은 네 변의 길이가 모두 같아요.','Hình vuông có bốn cạnh dài bằng nhau.'],
  ['평행사변형','hình bình hành','평행사변형의 넓이를 구해요.','Tính diện tích hình bình hành.'],
  ['마름모','hình thoi','마름모는 네 변의 길이가 같아요.','Hình thoi có bốn cạnh bằng nhau.'],
  ['사다리꼴','hình thang','사다리꼴의 넓이를 구해요.','Tính diện tích hình thang.']]},
 {id:'de',ko:'문제 읽기',vi:'Từ hay gặp trong đề bài',words:[
  ['모두','tất cả','모두 몇 개일까요?','Tất cả có bao nhiêu cái?'],
  ['씩','mỗi (… một)','한 명에게 3개씩 줘요.','Cho mỗi người 3 cái.'],
  ['똑같이','bằng nhau, đều nhau','똑같이 나누어 주세요.','Hãy chia đều.'],
  ['나누어 주다','chia cho','사탕을 친구들에게 나누어 주었어요.','Đã chia kẹo cho các bạn.'],
  ['남은','còn lại','남은 사과는 몇 개일까요?','Số táo còn lại là mấy quả?'],
  ['남김없이','không thừa lại','남김없이 나누어 주려고 해요.','Muốn chia hết, không thừa.'],
  ['더','thêm, hơn','2개 더 샀어요.','Đã mua thêm 2 cái.'],
  ['몇','mấy','사과가 몇 개 있나요?','Có mấy quả táo?'],
  ['얼마','bao nhiêu (tiền)','모두 얼마일까요?','Tất cả bao nhiêu tiền?'],
  ['값','giá tiền','연필 한 자루의 값은 500원입니다.','Giá một cây bút chì là 500 won.'],
  ['거스름돈','tiền thối lại','거스름돈으로 얼마를 받나요?','Được thối lại bao nhiêu tiền?'],
  ['마다','cứ mỗi','10분마다 버스가 와요.','Cứ 10 phút có một chuyến xe buýt.'],
  ['동시에','cùng lúc','두 버스가 동시에 출발했어요.','Hai xe buýt xuất phát cùng lúc.'],
  ['처음','lúc đầu, ban đầu','처음에 사탕이 20개 있었어요.','Lúc đầu có 20 cái kẹo.'],
  ['다음','tiếp theo','다음에 올 수를 쓰세요.','Hãy viết số tiếp theo.'],
  ['가장','nhất','가장 큰 수를 고르세요.','Hãy chọn số lớn nhất.'],
  ['최대','tối đa, nhiều nhất','최대 몇 명에게 줄 수 있나요?','Cho được nhiều nhất mấy người?'],
  ['보다','so với (… hơn)','5는 3보다 큽니다.','5 lớn hơn 3.'],
  ['배','gấp (… lần)','6은 3의 2배입니다.','6 gấp 2 lần 3.'],
  ['구하세요','hãy tìm, hãy tính','넓이를 구하세요.','Hãy tính diện tích.'],
  ['쓰세요','hãy viết','약수를 모두 쓰세요.','Hãy viết tất cả các ước.'],
  ['나타내세요','hãy biểu diễn','하나의 식으로 나타내세요.','Hãy biểu diễn bằng một phép tính.'],
  ['알맞은','thích hợp','빈칸에 알맞은 수를 쓰세요.','Hãy viết số thích hợp vào chỗ trống.'],
  ['고르세요','hãy chọn','맞는 것을 모두 고르세요.','Hãy chọn tất cả câu đúng.'],
  ['설명하세요','hãy giải thích','이유를 설명하세요.','Hãy giải thích lý do.'],
  ['빈칸','chỗ trống','빈칸을 채우세요.','Hãy điền vào chỗ trống.'],
  ['단','lưu ý (điều kiện)','단, 한 개의 값은 같습니다.','Lưu ý: giá mỗi cái như nhau.']]},
 {id:'dem',ko:'세는 말',vi:'Đơn vị đếm',words:[
  ['개','cái (đồ vật)','사과 세 개','ba quả táo'],
  ['명','người','학생 다섯 명','năm học sinh'],
  ['장','tờ (giấy)','색종이 열 장','mười tờ giấy màu'],
  ['자루','cây (bút)','연필 두 자루','hai cây bút chì'],
  ['권','quyển (sách, vở)','책 세 권','ba quyển sách'],
  ['마리','con (động vật)','강아지 한 마리','một con chó con'],
  ['대','chiếc (xe, máy)','자동차 네 대','bốn chiếc ô tô'],
  ['봉지','gói, túi','과자 한 봉지','một gói bánh'],
  ['상자','hộp, thùng','귤 한 상자','một thùng quýt'],
  ['묶음','bó, xấp','연필 한 묶음','một bó bút chì'],
  ['타','tá (12 cái)','연필 한 타는 12자루입니다.','Một tá bút chì có 12 cây.']]},
 {id:'truong',ko:'학교생활',vi:'Ở trường',words:[
  ['선생님','thầy giáo, cô giáo','선생님께 질문했어요.','Em đã hỏi cô giáo.'],
  ['친구','bạn','친구와 함께 공부해요.','Học cùng bạn.'],
  ['교실','phòng học','교실에서는 조용히 해요.','Trong phòng học phải giữ trật tự.'],
  ['숙제','bài tập về nhà','오늘 숙제는 수학이에요.','Bài tập về nhà hôm nay là môn Toán.'],
  ['익힘책','sách bài tập','익힘책 20쪽을 풀어요.','Làm trang 20 sách bài tập.'],
  ['교과서','sách giáo khoa','수학 교과서를 펴세요.','Hãy mở sách giáo khoa Toán.'],
  ['쪽','trang','35쪽을 보세요.','Hãy xem trang 35.'],
  ['시험','bài kiểm tra','내일 수학 시험이 있어요.','Ngày mai có bài kiểm tra Toán.'],
  ['받아쓰기','chính tả (nghe viết)','받아쓰기에서 100점을 받았어요.','Được 100 điểm chính tả.'],
  ['공책','vở','공책에 식을 써요.','Viết phép tính vào vở.'],
  ['지우개','cục tẩy','지우개 좀 빌려줄래?','Cho mình mượn cục tẩy nhé?'],
  ['필통','hộp bút','필통에 연필이 있어요.','Trong hộp bút có bút chì.'],
  ['준비물','đồ dùng phải mang','내일 준비물은 색연필이에요.','Đồ cần mang ngày mai là bút chì màu.'],
  ['알림장','sổ ghi thông báo','알림장을 엄마께 보여 드려요.','Đưa sổ thông báo cho mẹ xem.'],
  ['급식','bữa trưa ở trường','오늘 급식은 불고기예요.','Bữa trưa hôm nay là bulgogi.'],
  ['쉬는 시간','giờ ra chơi','쉬는 시간에 친구와 놀아요.','Giờ ra chơi chơi với bạn.'],
  ['수업','tiết học','수업이 끝났어요.','Tiết học đã kết thúc.'],
  ['발표','phát biểu','손을 들고 발표해요.','Giơ tay rồi phát biểu.'],
  ['모둠','nhóm (trong lớp)','모둠 친구들과 의논해요.','Bàn bạc với các bạn trong nhóm.'],
  ['질문','câu hỏi','궁금한 것은 질문하세요.','Điều gì thắc mắc thì hãy hỏi.'],
  ['대답','câu trả lời','큰 소리로 대답해요.','Trả lời to và rõ.'],
  ['국어','môn Quốc ngữ (tiếng Hàn)','국어 시간에 시를 읽었어요.','Giờ Quốc ngữ em đã đọc thơ.'],
  ['과학','môn Khoa học','과학 시간에 실험을 해요.','Giờ Khoa học làm thí nghiệm.'],
  ['사회','môn Xã hội','사회 시간에 지도를 봐요.','Giờ Xã hội xem bản đồ.'],
  ['체육','môn Thể dục','체육 시간에 줄넘기를 해요.','Giờ Thể dục nhảy dây.'],
  ['학년','khối lớp','저는 5학년이에요.','Em học lớp 5.'],
  ['반','lớp','우리 반 친구들은 친절해요.','Các bạn lớp em rất tốt bụng.'],
  ['방학','kỳ nghỉ','겨울 방학이 시작됐어요.','Kỳ nghỉ đông đã bắt đầu.']]},
 {id:'dong',ko:'자주 쓰는 말',vi:'Động từ, tính từ hay dùng',words:[
  ['읽다','đọc','문제를 천천히 읽어요.','Đọc đề bài thật chậm.'],
  ['쓰다','viết','답을 공책에 써요.','Viết đáp số vào vở.'],
  ['듣다','nghe','선생님 말씀을 잘 들어요.','Nghe kỹ lời cô giáo.'],
  ['말하다','nói','생각을 말해 보세요.','Hãy nói suy nghĩ của con.'],
  ['생각하다','suy nghĩ','어떻게 풀지 생각해요.','Suy nghĩ xem giải thế nào.'],
  ['이해하다','hiểu','문제를 이해했어요.','Đã hiểu đề bài.'],
  ['풀다','giải (bài)','수학 문제를 풀어요.','Giải bài toán.'],
  ['비교하다','so sánh','두 수의 크기를 비교해요.','So sánh độ lớn của hai số.'],
  ['찾다','tìm','규칙을 찾아요.','Tìm quy luật.'],
  ['확인하다','kiểm tra lại','답을 다시 확인해요.','Kiểm tra lại đáp số.'],
  ['틀리다','sai','한 문제를 틀렸어요.','Sai một câu.'],
  ['맞다','đúng','답이 맞았어요.','Đáp số đúng rồi.'],
  ['어렵다','khó','이 문제는 어려워요.','Bài này khó.'],
  ['쉽다','dễ','덧셈은 쉬워요.','Phép cộng dễ.'],
  ['같다','giống, bằng','두 수가 같아요.','Hai số bằng nhau.'],
  ['다르다','khác','분모가 달라요.','Mẫu số khác nhau.'],
  ['많다','nhiều','사탕이 많아요.','Có nhiều kẹo.'],
  ['적다','ít','남은 물이 적어요.','Nước còn lại ít.'],
  ['크다','lớn, to','8은 5보다 커요.','8 lớn hơn 5.'],
  ['작다','nhỏ','3은 7보다 작아요.','3 nhỏ hơn 7.'],
  ['늘어나다','tăng lên','수가 2씩 늘어나요.','Số tăng thêm 2 mỗi lần.'],
  ['줄어들다','giảm đi','물이 줄어들었어요.','Nước đã giảm đi.'],
  ['연습하다','luyện tập','매일 수학을 연습해요.','Mỗi ngày luyện Toán.'],
  ['기억하다','nhớ','순서를 기억해요.','Nhớ thứ tự.'],
  ['잊다','quên','숙제를 잊지 마세요.','Đừng quên bài tập về nhà.'],
  ['도와주다','giúp đỡ','친구를 도와줘요.','Giúp đỡ bạn.'],
  ['열심히','chăm chỉ','열심히 공부해요.','Học chăm chỉ.'],
  ['천천히','chậm rãi, từ từ','천천히 읽어 보세요.','Hãy đọc từ từ.']]}];

const KW=[];KO_CATS.forEach(c=>c.words.forEach(([ko,vi,ek,ev])=>KW.push({ko,vi,ek,ev,cat:c.id})));
const KOK='wbko:';
const mast=()=>jget(KOK+'m',{});
const setMast=m=>store.set(KOK+'m',JSON.stringify(m));
// thứ tự học từ mới: lần lượt xen kẽ từng nhóm
const ORDER=(()=>{const out=[],ls=KO_CATS.map(c=>KW.filter(w=>w.cat===c.id));for(let i=0;out.length<KW.length;i++)for(const l of ls)if(l[i])out.push(l[i]);return out})();
const byKo=k=>KW.find(w=>w.ko===k);

function todayWords(key){const d=jget(KOK+'day:'+key,null);if(d&&d.ids&&d.ids.length)return d;
  const m=mast(),R=mk(mulberry(hash('ko|'+key)));
  const review=R.shuffle(KW.filter(w=>m[w.ko]&&m[w.ko].lv<3)).sort((a,b)=>m[a.ko].lv-m[b.ko].lv).slice(0,4);
  const fresh=ORDER.filter(w=>!m[w.ko]&&!review.includes(w));
  let ids=[...review,...fresh].slice(0,10).map(w=>w.ko);
  if(ids.length<10){const rest=R.shuffle(KW.filter(w=>!ids.includes(w.ko))).sort((a,b)=>((m[a.ko]||{}).lv||0)-((m[b.ko]||{}).lv||0));
    ids=ids.concat(rest.slice(0,10-ids.length).map(w=>w.ko))}
  const out={ids};store.set(KOK+'day:'+key,JSON.stringify(out));return out}

/* giọng đọc tiếng Hàn của máy */
let koVoice=null,voicesChecked=false;
function loadVoices(){try{const v=speechSynthesis.getVoices();if(v.length){voicesChecked=true;koVoice=v.find(x=>/^ko/i.test(x.lang))||null;const n=$('koVoiceNote');if(n)n.hidden=!!koVoice}}catch(e){}}
const hasTTS='speechSynthesis' in window;
if(hasTTS){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
const canSpeak=()=>hasTTS&&(!!koVoice||!voicesChecked);
function speak(t){if(!hasTTS)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';if(koVoice)u.voice=koVoice;u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
const sayBtn=(t,cls='')=>`<button class="say ${cls}" type="button" data-say="${esc(t)}" aria-label="Nghe đọc">🔊</button>`;

let koMode='learn',koVar=0,koSet=null,quiz=null;
const koKey=()=>ymd(new Date())+(koVar?'#'+koVar:'');
const setWords=()=>koSet.ids.map(byKo).filter(Boolean);

function koRender(){const t=new Date();koSet=todayWords(koKey());const m=mast();
  const learned=KW.filter(w=>m[w.ko]).length,known=KW.filter(w=>m[w.ko]&&m[w.ko].lv>=3).length;
  const tab=(id,label)=>`<button type="button" role="tab" data-mode="${id}" aria-selected="${koMode===id}">${label}</button>`;
  $('tabKo').innerHTML=`<div class="wrap"><header>
   <div class="eyebrow">국어 · 오늘의 낱말</div>
   <h1>Tiếng Hàn Woo Bin</h1>
   <div class="date">${DV[t.getDay()]}, ${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()}${koVar?` · bộ thêm ${koVar}`:''}<small>${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일 (${DK[t.getDay()]})</small></div>
   <div class="kstats"><span><b>${learned}</b> / ${KW.length} từ đã học</span><span><b>${known}</b> từ đã thuộc</span></div>
   <div class="history" id="koHistory"></div>
   <p class="note" id="koVoiceNote" ${canSpeak()?'hidden':''}>Máy chưa có giọng đọc tiếng Hàn nên nút 🔊 chưa kêu. Mẹ vào <b>Cài đặt → Quản lý chung → Chuyển văn bản thành giọng nói</b>, cài thêm tiếng Hàn (한국어).</p>
   <div class="seg" role="tablist">${tab('learn','1. Học từ')}${tab('quiz','2. Kiểm tra')}${tab('book','3. Sổ từ')}${tab('talk','4. Giao tiếp 💬')}</div>
  </header><main id="koMain"></main></div>`;
  koHistory();koView()}

function koView(){const el=$('koMain');
  if(koMode==='learn')el.innerHTML=viewLearn();
  else if(koMode==='quiz'){el.innerHTML=viewQuiz();const q=quiz&&quiz.qs[quiz.i];if(q&&q.t==='listen')speak(q.w.ko)}
  else if(koMode==='talk')el.innerHTML=viewTalk();
  else el.innerHTML=viewBook()}

function viewLearn(){const m=mast();
  return `<p class="lead">Hôm nay học <b>10 từ</b>. Bấm 🔊 để nghe rồi <b>đọc to theo 3 lần</b>. Bấm "Xem nghĩa" để xem nghĩa và câu ví dụ.</p>
  <div class="cards">${setWords().map(w=>`<article class="kcard">
    <div class="kfront"><span class="kword" lang="ko">${w.ko}</span>${sayBtn(w.ko)}${m[w.ko]?'<span class="tag rv">ôn lại</span>':'<span class="tag">mới</span>'}</div>
    <button class="btn flip" type="button" data-flip>Xem nghĩa</button>
    <div class="kback"><div class="kvi">${w.vi}</div>
     <div class="kex"><span lang="ko">${w.ek}</span>${sayBtn(w.ek,'sm')}</div><div class="kexvi">${w.ev}</div></div></article>`).join('')}</div>
  <div class="ko-actions"><button class="btn primary" type="button" data-mode="quiz">Học xong, làm bài kiểm tra →</button></div>`}

function newQuiz(){const R=mk(mulberry(hash('q|'+koKey()+'|'+Date.now())));const types=['ko2vi','listen','vi2ko'];
  quiz={i:0,ok:0,wrong:[],answered:false,qs:R.shuffle(setWords()).map((w,k)=>{let t=types[k%3];if(t==='listen'&&!canSpeak())t='ko2vi';
    const pool=KW.filter(x=>x.ko!==w.ko&&x.vi!==w.vi);
    const dis=[...R.shuffle(pool.filter(x=>x.cat===w.cat)),...R.shuffle(pool.filter(x=>x.cat!==w.cat))].slice(0,3);
    return{w,t,opts:R.shuffle([w,...dis])}})}}

function viewQuiz(){if(!quiz)newQuiz();const q=quiz.qs[quiz.i];if(!q)return viewResult();
  const prompt=q.t==='listen'?`${sayBtn(q.w.ko,'big')}<div class="qhint">Nghe và chọn nghĩa đúng</div>`
    :q.t==='ko2vi'?`<div class="kword" lang="ko">${q.w.ko}</div><div class="qhint">Từ này nghĩa là gì?</div>`
    :`<div class="qvi">${q.w.vi}</div><div class="qhint">Tiếng Hàn là từ nào?</div>`;
  return `<div class="qbox"><div class="qprog">Câu ${quiz.i+1} / ${quiz.qs.length} · đúng ${quiz.ok}</div>
   <div class="qprompt">${prompt}</div>
   <div class="opts">${q.opts.map((o,k)=>`<button class="opt" type="button" data-opt="${k}">${q.t==='vi2ko'?`<span lang="ko">${o.ko}</span>`:o.vi}</button>`).join('')}</div>
   <div class="qfb" id="qfb" aria-live="polite"></div></div>`}

function answer(k){if(!quiz||quiz.answered)return;const q=quiz.qs[quiz.i],good=q.opts[k]===q.w;quiz.answered=true;
  // mỗi từ chỉ được cộng 1 chấm mỗi ngày (làm lại nhiều lần trong ngày không tính thêm)
  const td=ymd(new Date()),m=mast(),old=m[q.w.ko]||{lv:0},cur=old.lv;
  m[q.w.ko]=good?{lv:old.d===td&&old.up?cur:Math.min(3,cur+1),d:td,up:true}:{lv:0,d:td,up:false};setMast(m);
  if(good)quiz.ok++;else quiz.wrong.push(q.w);
  document.querySelectorAll('.opt').forEach((b,i)=>{b.disabled=true;if(q.opts[i]===q.w)b.classList.add('right');else if(i===k)b.classList.add('wrong')});
  $('qfb').innerHTML=`<div class="fb ${good?'g':'b'}">${good?'Đúng rồi! 맞았어요!':'Chưa đúng. Đáp án đúng:'}</div>
   <div class="kfront"><span class="kword" lang="ko">${q.w.ko}</span>${sayBtn(q.w.ko)}<span class="kvi">${q.w.vi}</span></div>
   <div class="kex"><span lang="ko">${q.w.ek}</span>${sayBtn(q.w.ek,'sm')}</div><div class="kexvi">${q.w.ev}</div>
   <div class="ko-actions"><button class="btn primary" type="button" data-next>${quiz.i+1<quiz.qs.length?'Câu tiếp →':'Xem kết quả'}</button></div>`;
  speak(q.w.ko)}

function viewResult(){const n=quiz.qs.length,ok=quiz.ok;const k=KOK+'day:'+koKey(),d=jget(k,{ids:koSet.ids});
  if(!quiz.saved){d.best=Math.max(d.best||0,ok);d.total=n;store.set(k,JSON.stringify(d));quiz.saved=true;koHistory()}
  return `<div class="qbox"><div class="big-score">${ok} / ${n}</div>
   <div class="qhint">${ok===n?'Tuyệt vời! 참 잘했어요! 🎉':ok>=n*0.7?'Giỏi lắm! 잘했어요! Ôn lại mấy từ sai nhé.':'Mình ôn lại các từ sai rồi làm lại nhé. 다시 해 봐요!'}</div>
   ${quiz.wrong.length?`<div class="wrong-list"><b>Từ cần ôn:</b>${quiz.wrong.map(w=>`<div class="kfront">${sayBtn(w.ko,'sm')}<span lang="ko" class="bko">${w.ko}</span><span>${w.vi}</span></div>`).join('')}</div>`:''}
   <div class="ko-actions"><button class="btn" type="button" data-retry>Làm lại bài kiểm tra</button>
    <button class="btn primary" type="button" data-more>Học thêm 10 từ</button></div></div>`}

function viewBook(){const m=mast();
  return `<p class="lead">Chấm tròn cho biết con thuộc từ tới đâu: mỗi lần trả lời đúng được thêm 1 chấm, đủ <b>3 chấm</b> là đã thuộc. Trả lời sai thì mất hết chấm, từ đó sẽ được ôn lại.</p>`+
  KO_CATS.map(c=>`<section><div class="sec-head"><span class="ko">${c.ko}</span><span class="vi">${c.vi}</span></div>
   <div class="book">${KW.filter(w=>w.cat===c.id).map(w=>{const lv=m[w.ko]?m[w.ko].lv:0;
    return `<div class="brow">${sayBtn(w.ko,'sm')}<span class="bko" lang="ko">${w.ko}</span><span class="bvi">${w.vi}</span><span class="dots" aria-label="${lv}/3">${[0,1,2].map(i=>`<i class="${lv>i?'on':''}"></i>`).join('')}</span></div>`}).join('')}</div></section>`).join('')}

function koHistory(){const out=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const s=jget(KOK+'day:'+ymd(d),{});
  out.push(`<span class="chip${s.total?' done':''}">${d.getDate()}/${d.getMonth()+1}: ${s.total?s.best+'/'+s.total:'–'}</span>`)}
  const h=$('koHistory');if(h)h.innerHTML='<span>7 ngày qua:</span>'+out.join('')}

$('tabKo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.say!==undefined)return speak(b.dataset.say);
  if(koMode==='talk'&&!b.dataset.mode&&talkClick(b))return;
  if(b.dataset.flip!==undefined){const c=b.closest('.kcard');c.classList.toggle('open');b.textContent=c.classList.contains('open')?'Ẩn nghĩa':'Xem nghĩa';return}
  if(b.dataset.mode){koMode=b.dataset.mode;if(koMode==='quiz'&&(!quiz||quiz.key!==koKey())){newQuiz();quiz.key=koKey()}
    document.querySelectorAll('.seg [data-mode]').forEach(x=>x.setAttribute('aria-selected',x.dataset.mode===koMode));koView();window.scrollTo(0,0);return}
  if(b.dataset.opt!==undefined)return answer(+b.dataset.opt);
  if(b.dataset.next!==undefined){quiz.i++;quiz.answered=false;koView();return}
  if(b.dataset.retry!==undefined){newQuiz();quiz.key=koKey();koView();return}
  if(b.dataset.more!==undefined){koVar++;quiz=null;koMode='learn';koRender();window.scrollTo(0,0)}});

/* chuyển tab Toán / Tiếng Hàn */
const TABS={math:['tabMath','navMath','Bài tập Toán Woo Bin'],ko:['tabKo','navKo','Tiếng Hàn Woo Bin'],ad:['tabAd','navAd','Tiếng Hàn cho mẹ']};
function showTab(t){if(!TABS[t])t='math';
  for(const[k,[tab,nav]]of Object.entries(TABS)){$(tab).hidden=k!==t;$(nav).setAttribute('aria-selected',k===t)}
  document.title=TABS[t][2];store.set('wb:tab',t);if(t==='ko')koRender();if(t==='ad')adRender();window.scrollTo(0,0)}
for(const k of Object.keys(TABS))$(TABS[k][1]).onclick=()=>showTab(k);
showTab(store.get('wb:tab'));
