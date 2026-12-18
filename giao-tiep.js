/* ---------- Tiếng Hàn: 20 chủ đề giao tiếp hằng ngày ---------- */
// w: [tiếng Hàn, nghĩa]   s: [câu tiếng Hàn, dịch]
const TOPICS=[
 {id:'insa',ic:'👋',ko:'인사',vi:'Chào hỏi',
  w:[['안녕하세요','xin chào (lễ phép)'],['안녕','chào (với bạn bè)'],['안녕히 가세요','tạm biệt (nói với người ra về)'],['안녕히 계세요','tạm biệt (nói với người ở lại)'],['다녀오겠습니다','con đi đây ạ (khi ra khỏi nhà)'],['다녀왔습니다','con về rồi ạ'],['안녕히 주무세요','chúc ngủ ngon (với người lớn)'],['잘 자','ngủ ngon nhé (với bạn, em)'],['오랜만이야','lâu rồi không gặp'],['반가워','vui được gặp cậu']],
  s:[['선생님, 안녕하세요?','Em chào cô ạ.'],['엄마, 학교 다녀오겠습니다.','Mẹ ơi, con đi học đây ạ.'],['다녀왔습니다!','Con về rồi ạ!'],['내일 학교에서 만나!','Mai gặp ở trường nhé!'],['잘 지냈어?','Dạo này cậu khỏe không?'],['응, 잘 지냈어. 너는?','Ừ, mình khỏe. Còn cậu?'],['주말 잘 보내!','Cuối tuần vui vẻ nhé!']]},
 {id:'me',ic:'🙋',ko:'자기소개',vi:'Giới thiệu bản thân',
  w:[['이름','tên'],['나이','tuổi'],['살','tuổi (khi đếm: 열한 살)'],['학년','khối lớp'],['반','lớp'],['한국','Hàn Quốc'],['베트남','Việt Nam'],['좋아하다','thích'],['꿈','ước mơ'],['취미','sở thích']],
  s:[['제 이름은 김우빈이에요.','Tên em là Kim Woo Bin.'],['저는 열한 살이에요.','Em 11 tuổi.'],['저는 5학년 3반이에요.','Em học lớp 5-3 (khối 5, lớp số 3).'],['우리 엄마는 베트남 사람이에요.','Mẹ em là người Việt Nam.'],['저는 한국어랑 베트남어를 할 수 있어요.','Em nói được tiếng Hàn và tiếng Việt.'],['제 꿈은 과학자예요.','Ước mơ của em là làm nhà khoa học.'],['만나서 반가워요. 잘 부탁해요.','Rất vui được gặp mọi người. Mong mọi người giúp đỡ.']]},
 {id:'fam',ic:'👨‍👩‍👧‍👦',ko:'가족',vi:'Gia đình',
  w:[['가족','gia đình'],['아빠','bố'],['엄마','mẹ'],['부모님','bố mẹ'],['할아버지','ông'],['할머니','bà'],['외할머니','bà ngoại'],['누나','chị gái (em trai gọi)'],['형','anh trai (em trai gọi)'],['동생','em']],
  s:[['우리 가족은 네 명이에요.','Nhà em có bốn người.'],['누나는 중학생이에요.','Chị em là học sinh cấp hai.'],['아빠는 회사에 다니세요.','Bố em đi làm ở công ty.'],['외할머니는 베트남에 사세요.','Bà ngoại em sống ở Việt Nam.'],['주말에 가족과 같이 공원에 갔어요.','Cuối tuần em đi công viên cùng gia đình.'],['엄마, 사랑해요.','Mẹ ơi, con yêu mẹ.']]},
 {id:'school',ic:'🏫',ko:'학교',vi:'Ở trường',
  w:[['학교','trường học'],['교실','phòng học'],['운동장','sân trường'],['도서관','thư viện'],['보건실','phòng y tế'],['화장실','nhà vệ sinh'],['교무실','phòng giáo viên'],['급식실','nhà ăn'],['짝','bạn cùng bàn'],['담임 선생님','cô (thầy) chủ nhiệm']],
  s:[['우리 반은 3층에 있어요.','Lớp em ở tầng 3.'],['보건실이 어디예요?','Phòng y tế ở đâu ạ?'],['제 짝은 민수예요.','Bạn cùng bàn của em là Min Su.'],['오늘은 몇 교시까지 해요?','Hôm nay học đến tiết mấy ạ?'],['점심시간에 운동장에서 놀았어요.','Giờ nghỉ trưa em chơi ở sân trường.'],['도서관에서 책을 빌렸어요.','Em đã mượn sách ở thư viện.']]},
 {id:'class',ic:'✏️',ko:'수업 시간',vi:'Trong giờ học',
  w:[['질문','câu hỏi'],['대답','câu trả lời'],['다시','lại, lần nữa'],['천천히','từ từ, chậm'],['알다','biết, hiểu'],['모르다','không biết'],['빌리다','mượn'],['두고 오다','để quên (ở đâu đó)'],['가르치다','dạy, chỉ bảo'],['끝나다','kết thúc']],
  s:[['선생님, 질문 있어요.','Thưa cô, em có câu hỏi ạ.'],['다시 한 번 말씀해 주세요.','Cô nói lại một lần nữa giúp em ạ.'],['잘 모르겠어요.','Em chưa hiểu lắm ạ.'],['화장실에 가도 돼요?','Em đi vệ sinh được không ạ?'],['숙제를 집에 두고 왔어요.','Em để quên bài tập ở nhà rồi ạ.'],['이 문제 좀 가르쳐 주세요.','Cô chỉ giúp em bài này với ạ.'],['연필 좀 빌려줄래?','Cho mình mượn bút chì nhé?']]},
 {id:'friend',ic:'🤝',ko:'친구',vi:'Bạn bè',
  w:[['친구','bạn'],['같이','cùng nhau'],['놀다','chơi'],['차례','lượt'],['이기다','thắng'],['지다','thua'],['싸우다','cãi nhau, đánh nhau'],['화해하다','làm lành'],['놀리다','trêu chọc'],['비밀','bí mật']],
  s:[['같이 놀자!','Chơi cùng nhau đi!'],['나도 같이 해도 돼?','Mình chơi cùng được không?'],['이제 내 차례야.','Giờ đến lượt mình.'],['미안해, 일부러 그런 거 아니야.','Xin lỗi, mình không cố ý.'],['괜찮아, 우리 화해하자.','Không sao, mình làm lành nhé.'],['방과 후에 우리 집에 놀러 올래?','Tan học cậu đến nhà mình chơi không?'],['놀리지 마!','Đừng trêu mình!']]},
 {id:'feel',ic:'😊',ko:'감정',vi:'Cảm xúc',
  w:[['기쁘다','vui'],['슬프다','buồn'],['화나다','tức giận'],['무섭다','sợ'],['걱정되다','lo lắng'],['신나다','hào hứng, phấn khích'],['심심하다','chán (không có gì làm)'],['피곤하다','mệt'],['부끄럽다','xấu hổ, ngại'],['속상하다','buồn bực, tủi thân']],
  s:[['오늘 정말 기분이 좋아요.','Hôm nay em vui lắm.'],['시험 때문에 걱정돼요.','Em lo vì bài kiểm tra.'],['친구가 놀려서 속상했어요.','Bạn trêu nên em buồn.'],['너무 심심해요.','Chán quá ạ.'],['무서워서 혼자 못 자겠어요.','Con sợ, không ngủ một mình được.'],['왜 화났어?','Sao cậu giận thế?'],['내일 소풍 가서 너무 신나요!','Mai được đi dã ngoại, con háo hức lắm!']]},
 {id:'body',ic:'🤒',ko:'몸과 건강',vi:'Cơ thể, khi bị ốm',
  w:[['머리','đầu'],['배','bụng'],['이','răng'],['목','cổ, họng'],['팔','cánh tay'],['다리','chân'],['무릎','đầu gối'],['열','sốt'],['감기','cảm (cúm)'],['약','thuốc']],
  s:[['머리가 아파요.','Em bị đau đầu.'],['배가 아파서 보건실에 가고 싶어요.','Em đau bụng nên muốn xuống phòng y tế.'],['열이 나요.','Em bị sốt.'],['감기에 걸렸어요.','Em bị cảm rồi.'],['넘어져서 무릎을 다쳤어요.','Em bị ngã, đau đầu gối.'],['약 먹고 푹 쉬어.','Uống thuốc rồi nghỉ cho khỏe nhé.']]},
 {id:'food',ic:'🍚',ko:'음식',vi:'Đồ ăn, bữa ăn',
  w:[['밥','cơm'],['국','canh'],['반찬','món ăn kèm'],['고기','thịt'],['생선','cá (món ăn)'],['과일','hoa quả'],['물','nước'],['맵다','cay'],['배고프다','đói'],['배부르다','no']],
  s:[['배고파요. 밥 언제 먹어요?','Con đói rồi. Khi nào ăn cơm ạ?'],['잘 먹겠습니다.','Con mời cả nhà ăn cơm ạ. (nói trước khi ăn)'],['잘 먹었습니다.','Con ăn xong rồi ạ, cảm ơn. (nói sau khi ăn)'],['조금만 더 주세요.','Cho con thêm một chút ạ.'],['저는 매운 음식을 잘 못 먹어요.','Em không ăn được đồ cay lắm.'],['이거 정말 맛있어요!','Món này ngon thật!'],['배불러요. 그만 먹을래요.','Con no rồi. Con không ăn nữa ạ.']]},
 {id:'home',ic:'🏠',ko:'집에서',vi:'Ở nhà',
  w:[['방','phòng'],['거실','phòng khách'],['부엌','bếp'],['욕실','phòng tắm'],['침대','giường'],['책상','bàn học'],['청소','dọn dẹp'],['설거지','rửa bát'],['정리하다','sắp xếp gọn gàng'],['불','đèn (điện)']],
  s:[['제 방을 청소했어요.','Con đã dọn phòng mình rồi.'],['엄마, 제가 도와드릴게요.','Mẹ ơi, để con giúp mẹ.'],['숙제 다 하고 텔레비전 봐도 돼요?','Làm xong bài tập con xem tivi được không ạ?'],['장난감 좀 정리해.','Dọn đồ chơi đi con.'],['불 좀 꺼 줄래?','Con tắt đèn giúp mẹ nhé?'],['휴대폰은 한 시간만 할게요.','Con chỉ chơi điện thoại một tiếng thôi.']]},
 {id:'day',ic:'⏰',ko:'하루 일과',vi:'Sinh hoạt hằng ngày',
  w:[['일어나다','thức dậy'],['씻다','rửa, tắm rửa'],['이를 닦다','đánh răng'],['아침','buổi sáng, bữa sáng'],['점심','buổi trưa, bữa trưa'],['저녁','buổi tối, bữa tối'],['학원','lớp học thêm'],['숙제하다','làm bài tập'],['자다','ngủ'],['매일','mỗi ngày']],
  s:[['저는 아침 7시에 일어나요.','Em thức dậy lúc 7 giờ sáng.'],['밥 먹고 이를 닦아요.','Ăn cơm xong em đánh răng.'],['학교 끝나고 학원에 가요.','Tan học em đi học thêm.'],['저녁에 숙제를 해요.','Buổi tối em làm bài tập.'],['매일 30분씩 책을 읽어요.','Mỗi ngày em đọc sách 30 phút.'],['밤 10시에 자요.','Em đi ngủ lúc 10 giờ tối.']]},
 {id:'time',ic:'📅',ko:'시간과 날짜',vi:'Thời gian, ngày tháng',
  w:[['오늘','hôm nay'],['내일','ngày mai'],['어제','hôm qua'],['주말','cuối tuần'],['월요일','thứ Hai'],['금요일','thứ Sáu'],['시','giờ'],['분','phút'],['반','rưỡi (nửa giờ)'],['생일','sinh nhật']],
  s:[['지금 몇 시예요?','Bây giờ là mấy giờ?'],['세 시 반이에요.','3 giờ rưỡi.'],['오늘은 무슨 요일이에요?','Hôm nay là thứ mấy?'],['오늘은 금요일이에요.','Hôm nay là thứ Sáu.'],['네 생일은 언제야?','Sinh nhật cậu là khi nào?'],['내일 몇 시에 만날까?','Mai mấy giờ mình gặp nhau?']]},
 {id:'weather',ic:'⛅',ko:'날씨와 계절',vi:'Thời tiết, các mùa',
  w:[['날씨','thời tiết'],['봄','mùa xuân'],['여름','mùa hè'],['가을','mùa thu'],['겨울','mùa đông'],['비','mưa'],['눈','tuyết'],['바람','gió'],['덥다','nóng'],['춥다','lạnh']],
  s:[['오늘 날씨가 어때요?','Hôm nay thời tiết thế nào?'],['밖에 비가 와요. 우산 챙겨.','Ngoài trời đang mưa. Mang ô theo nhé.'],['너무 추워요.','Lạnh quá.'],['눈이 와서 눈사람을 만들었어요.','Tuyết rơi nên em đã nặn người tuyết.'],['저는 여름을 제일 좋아해요.','Em thích mùa hè nhất.'],['미세먼지가 많아서 마스크를 써야 해요.','Nhiều bụi mịn nên phải đeo khẩu trang.']]},
 {id:'clothes',ic:'👕',ko:'옷',vi:'Quần áo',
  w:[['옷','quần áo'],['바지','quần'],['치마','váy'],['티셔츠','áo phông'],['외투','áo khoác'],['모자','mũ'],['양말','tất'],['신발','giày dép'],['입다','mặc (quần, áo)'],['신다','đi (giày, tất)']],
  s:[['추우니까 외투 입어.','Lạnh đấy, mặc áo khoác vào.'],['신발을 신고 나가요.','Đi giày rồi ra ngoài.'],['이 옷이 너무 작아요.','Cái áo này chật quá.'],['체육복 어디 있어요?','Bộ đồ thể dục đâu rồi ạ?'],['모자를 벗으세요.','Hãy bỏ mũ ra.'],['오늘 뭐 입을까?','Hôm nay mặc gì nhỉ?']]},
 {id:'shop',ic:'🛒',ko:'물건 사기',vi:'Mua đồ',
  w:[['가게','cửa hàng'],['편의점','cửa hàng tiện lợi'],['문구점','cửa hàng văn phòng phẩm'],['돈','tiền'],['원','won (tiền Hàn)'],['사다','mua'],['팔다','bán'],['비싸다','đắt'],['싸다','rẻ'],['봉투','túi (đựng đồ)']],
  s:[['이거 얼마예요?','Cái này bao nhiêu tiền ạ?'],['이거 주세요.','Cho cháu cái này ạ.'],['너무 비싸요.','Đắt quá.'],['봉투 필요해요?','Cháu có cần túi không? (người bán hỏi)'],['카드로 계산할게요.','Cháu trả bằng thẻ ạ.'],['문구점에서 공책 두 권을 샀어요.','Em đã mua hai quyển vở ở cửa hàng văn phòng phẩm.']]},
 {id:'traffic',ic:'🚌',ko:'교통',vi:'Đi lại, giao thông',
  w:[['버스','xe buýt'],['지하철','tàu điện ngầm'],['택시','taxi'],['자전거','xe đạp'],['타다','đi (xe), lên xe'],['내리다','xuống xe'],['걸어가다','đi bộ'],['정류장','bến xe buýt'],['횡단보도','vạch sang đường'],['신호등','đèn giao thông']],
  s:[['학교에 걸어서 가요.','Em đi bộ đến trường.'],['이 버스 시청에 가요?','Xe buýt này có đi Tòa thị chính không ạ?'],['다음 정류장에서 내려요.','Xuống ở bến tiếp theo.'],['초록불일 때 건너요.','Đèn xanh thì mới sang đường.'],['지하철을 타고 할머니 댁에 갔어요.','Em đi tàu điện ngầm đến nhà bà.'],['자전거 탈 때 헬멧을 써요.','Đi xe đạp thì đội mũ bảo hiểm.']]},
 {id:'place',ic:'🗺️',ko:'길 묻기',vi:'Vị trí, hỏi đường',
  w:[['어디','ở đâu'],['앞','phía trước'],['뒤','phía sau'],['옆','bên cạnh'],['오른쪽','bên phải'],['왼쪽','bên trái'],['똑바로','thẳng'],['건너편','phía đối diện'],['가깝다','gần'],['멀다','xa']],
  s:[['화장실이 어디에 있어요?','Nhà vệ sinh ở đâu ạ?'],['똑바로 가서 왼쪽으로 가세요.','Đi thẳng rồi rẽ trái.'],['편의점은 학교 앞에 있어요.','Cửa hàng tiện lợi ở trước trường.'],['도서관 옆에 놀이터가 있어요.','Bên cạnh thư viện có sân chơi.'],['여기서 멀어요?','Từ đây có xa không ạ?'],['길을 잃어버렸어요. 도와주세요.','Cháu bị lạc đường. Giúp cháu với ạ.']]},
 {id:'hobby',ic:'⚽',ko:'취미와 운동',vi:'Sở thích, thể thao',
  w:[['축구','bóng đá'],['농구','bóng rổ'],['수영','bơi'],['태권도','taekwondo'],['줄넘기','nhảy dây'],['그림','tranh vẽ'],['피아노','đàn piano'],['게임','trò chơi điện tử'],['잘하다','giỏi, làm tốt'],['연습','sự luyện tập']],
  s:[['취미가 뭐야?','Sở thích của cậu là gì?'],['나는 축구를 좋아해.','Mình thích bóng đá.'],['태권도 학원에 다녀요.','Em học ở lớp taekwondo.'],['저는 수영을 잘 못해요.','Em bơi chưa giỏi.'],['주말에 같이 농구하자.','Cuối tuần chơi bóng rổ cùng nhau nhé.'],['매일 연습하면 잘할 수 있어!','Luyện tập mỗi ngày thì sẽ giỏi thôi!']]},
 {id:'call',ic:'📱',ko:'약속과 전화',vi:'Hẹn gặp, gọi điện',
  w:[['약속','cuộc hẹn, lời hứa'],['전화','điện thoại, cuộc gọi'],['문자','tin nhắn'],['만나다','gặp'],['기다리다','chờ đợi'],['늦다','muộn'],['시간','thời gian'],['바쁘다','bận'],['도착하다','đến nơi'],['놀이터','sân chơi']],
  s:[['여보세요?','A lô?'],['토요일에 시간 있어?','Thứ Bảy cậu rảnh không?'],['두 시에 놀이터에서 만나자.','2 giờ gặp nhau ở sân chơi nhé.'],['미안해, 조금 늦을 것 같아.','Xin lỗi, chắc mình đến muộn một chút.'],['엄마, 친구 집에서 놀다 가도 돼요?','Mẹ ơi, con chơi ở nhà bạn rồi về được không ạ?'],['도착하면 문자 보낼게요.','Đến nơi con sẽ nhắn tin ạ.']]},
 {id:'manner',ic:'🙏',ko:'예절',vi:'Cảm ơn, xin lỗi, nhờ vả',
  w:[['감사합니다','cảm ơn ạ (lễ phép)'],['고마워','cảm ơn (với bạn bè)'],['죄송합니다','xin lỗi ạ (lễ phép)'],['미안해','xin lỗi (với bạn bè)'],['괜찮아요','không sao ạ'],['부탁','sự nhờ vả'],['도와주다','giúp đỡ'],['실례합니다','xin phép, làm phiền ạ'],['축하하다','chúc mừng'],['네','vâng, dạ']],
  s:[['도와주셔서 감사합니다.','Cảm ơn cô đã giúp em ạ.'],['늦어서 죄송합니다.','Em xin lỗi vì đến muộn ạ.'],['괜찮아, 신경 쓰지 마.','Không sao, đừng bận tâm.'],['부탁이 하나 있어요.','Em có một việc muốn nhờ ạ.'],['생일 축하해!','Chúc mừng sinh nhật!'],['실례합니다, 좀 지나갈게요.','Xin lỗi, cho cháu đi qua ạ.']]}];

const TPK='wbko:';
const tpGet=id=>jget(TPK+'tp:'+id,{});
const tpDone=id=>(tpGet(id).best||0)>=8;
const tpById=id=>TOPICS.find(t=>t.id===id);
// chủ đề hôm nay: chủ đề đầu tiên chưa làm đạt (8/10), giữ nguyên trong ngày
function todayTopic(){const k=TPK+'tday:'+ymd(new Date());let id=store.get(k);
  if(!tpById(id)){const n=TOPICS.find(t=>!tpDone(t.id));
    id=n?n.id:TOPICS[Math.floor(Date.now()/864e5)%TOPICS.length].id;store.set(k,id)}
  return id}

let talkSel=null,tq=null;
const toks=s=>s.split(' ');

function viewTalk(){const tid=talkSel||todayTopic(),T=tpById(tid),today=todayTopic();
  if(tq&&tq.id===tid&&!tq.closed)return viewTQ(T);
  const done=TOPICS.filter(t=>tpDone(t.id)).length,p=tpGet(tid);
  return `<p class="lead">Mỗi ngày học <b>1 chủ đề</b>: nghe và đọc to các từ, rồi đọc to từng câu nói (bấm 🔊 để nghe mẫu). Cuối cùng làm <b>10 câu luyện tập</b>. Đúng từ 8 câu trở lên là xong chủ đề ✓. Đã xong <b>${done} / ${TOPICS.length}</b> chủ đề.</p>
  <div class="tgrid">${TOPICS.map((t,i)=>`<button type="button" class="tchip${t.id===tid?' on':''}${tpDone(t.id)?' ok':''}" data-topic="${t.id}"><span class="ti">${t.ic}</span><span class="tk" lang="ko">${i+1}. ${t.ko}</span><span class="tv">${t.vi}</span>${t.id===today?'<span class="tt">hôm nay</span>':''}${tpDone(t.id)?'<span class="tc">✓</span>':''}</button>`).join('')}</div>
  <section class="tsec"><div class="sec-head"><span class="ko">${T.ic} ${T.ko}</span><span class="vi">${T.vi}${p.total?` · điểm cao nhất ${p.best}/${p.total}`:''}</span></div>
   <h3 class="tsub">1. Từ vựng <small>(${T.w.length} từ)</small></h3>
   <div class="book">${T.w.map(([k,v])=>`<div class="brow tw">${sayBtn(k,'sm')}<span class="bko" lang="ko">${k}</span><span class="bvi">${v}</span></div>`).join('')}</div>
   <h3 class="tsub">2. Câu nói hằng ngày <small>(đọc to theo 3 lần)</small></h3>
   <div class="sents">${T.s.map(([k,v])=>`<div class="sent">${sayBtn(k)}<div><div class="sko" lang="ko">${k}</div><div class="svi">${v}</div></div></div>`).join('')}</div>
  </section>
  <div class="ko-actions"><button class="btn primary" type="button" data-tstart>3. Luyện tập chủ đề này (10 câu) →</button></div>`}

function newTQ(T){const R=mk(mulberry(hash('t|'+T.id+'|'+Date.now())));const tts=canSpeak();
  const W=R.shuffle(T.w.map(([ko,vi])=>({ko,vi}))),S=R.shuffle(T.s.map(([ko,vi])=>({ko,vi})));
  const qs=[];const wt=['ko2vi',tts?'listen':'ko2vi','vi2ko','ko2vi'];
  W.slice(0,4).forEach((w,k)=>qs.push({t:wt[k],x:w,opts:R.shuffle([w,...R.shuffle(W.filter(o=>o!==w)).slice(0,3)])}));
  // câu dài từ 3 chữ trở lên dùng để sắp xếp
  const arr=S.filter(s=>toks(s.ko).length>=3).slice(0,3),rest=S.filter(s=>!arr.includes(s));
  const mean=[...rest,...S.filter(s=>arr.includes(s))].slice(0,3);
  mean.forEach((s,k)=>qs.push({t:k===1?'svi2ko':(tts&&k===0?'slisten':'sko2vi'),x:s,opts:R.shuffle([s,...R.shuffle(S.filter(o=>o!==s)).slice(0,3)])}));
  arr.forEach(s=>{let bag=toks(s.ko).map((w,i)=>({w,i}));for(let n=0;n<5;n++){bag=R.shuffle(bag);if(bag.map(b=>b.w).join(' ')!==s.ko)break}
    qs.push({t:'arr',x:s,bag,pick:[]})});
  // chủ đề ít câu dài: thêm câu hỏi từ vựng bằng những từ chưa hỏi
  for(let k=4;qs.length<10&&k<W.length;k++){const w=W[k];qs.push({t:'vi2ko',x:w,opts:R.shuffle([w,...R.shuffle(W.filter(o=>o!==w)).slice(0,3)])})}
  while(qs.length<10){const w=R.pick(W);qs.push({t:'ko2vi',x:w,opts:R.shuffle([w,...R.shuffle(W.filter(o=>o!==w)).slice(0,3)])})}
  tq={id:T.id,i:0,ok:0,wrong:[],answered:false,qs:qs.slice(0,10)}}

function viewTQ(T){const q=tq.qs[tq.i];if(!q)return viewTR(T);
  const head=`<div class="qprog">${T.ic} ${T.ko} · Câu ${tq.i+1} / ${tq.qs.length} · đúng ${tq.ok}</div>`;
  if(q.t==='arr'){const used=new Set(q.pick);
    return `<div class="qbox">${head}<div class="qprompt"><div class="qvi">${q.x.vi}</div>${sayBtn(q.x.ko)}<div class="qhint">Bấm các chữ theo đúng thứ tự để tạo thành câu tiếng Hàn</div></div>
     <div class="arr" lang="ko">${q.pick.length?q.pick.map(k=>`<button type="button" class="tok" data-unpick="${k}" ${tq.answered?'disabled':''}>${q.bag[k].w}</button>`).join(''):'<span class="qhint">…</span>'}</div>
     <div class="bag" lang="ko">${q.bag.map((b,k)=>`<button type="button" class="tok" data-pick="${k}" ${used.has(k)||tq.answered?'disabled':''}>${b.w}</button>`).join('')}</div>
     ${tq.answered?'':`<div class="ko-actions"><button class="btn primary" type="button" data-tarr ${q.pick.length<q.bag.length?'disabled':''}>Kiểm tra</button></div>`}
     <div class="qfb" id="tfb" aria-live="polite">${tq.fb||''}</div></div>`}
  const isS=q.t[0]==='s',t=isS?q.t.slice(1):q.t;
  const prompt=t==='listen'?`${sayBtn(q.x.ko,'big')}<div class="qhint">Nghe và chọn nghĩa đúng</div>`
    :t==='ko2vi'?`<div class="${isS?'sko big':'kword'}" lang="ko">${q.x.ko}</div><div class="qhint">${isS?'Câu này nghĩa là gì?':'Từ này nghĩa là gì?'}</div>`
    :`<div class="qvi">${q.x.vi}</div><div class="qhint">${isS?'Nói bằng tiếng Hàn thế nào?':'Tiếng Hàn là từ nào?'}</div>`;
  return `<div class="qbox">${head}<div class="qprompt">${prompt}</div>
   <div class="opts">${q.opts.map((o,k)=>`<button class="opt" type="button" data-topt="${k}" ${tq.answered?'disabled':''}>${t==='vi2ko'?`<span lang="ko">${o.ko}</span>`:o.vi}</button>`).join('')}</div>
   <div class="qfb" id="tfb" aria-live="polite">${tq.fb||''}</div></div>`}

function tqFeedback(q,good){const nx=tq.i+1<tq.qs.length?'Câu tiếp →':'Xem kết quả';
  tq.fb=`<div class="fb ${good?'g':'b'}">${good?'Đúng rồi! 맞았어요!':'Chưa đúng. Đáp án đúng:'}</div>
   <div class="kfront">${sayBtn(q.x.ko)}<span class="${q.x.ko.length>8?'sko':'kword'}" lang="ko">${q.x.ko}</span></div><div class="kexvi">${q.x.vi}</div>
   <div class="ko-actions"><button class="btn primary" type="button" data-tnext>${nx}</button></div>`;
  if(good)tq.ok++;else tq.wrong.push(q.x);tq.answered=true;speak(q.x.ko)}

function viewTR(T){const n=tq.qs.length,ok=tq.ok;
  if(!tq.saved){const p=tpGet(T.id);store.set(TPK+'tp:'+T.id,JSON.stringify({best:Math.max(p.best||0,ok),total:n,d:ymd(new Date())}));tq.saved=true}
  const nextT=TOPICS.find(t=>!tpDone(t.id)&&t.id!==T.id);
  return `<div class="qbox"><div class="qprog">${T.ic} ${T.ko} · ${T.vi}</div><div class="big-score">${ok} / ${n}</div>
   <div class="qhint">${ok===n?'Tuyệt vời! 참 잘했어요! 🎉':ok>=8?'Giỏi lắm! Xong chủ đề này rồi ✓':'Cần đúng 8 câu để xong chủ đề. Đọc lại các câu rồi làm lại nhé. 다시 해 봐요!'}</div>
   ${tq.wrong.length?`<div class="wrong-list"><b>Cần ôn:</b>${tq.wrong.map(w=>`<div class="kfront">${sayBtn(w.ko,'sm')}<span lang="ko" class="bko">${w.ko}</span><span>${w.vi}</span></div>`).join('')}</div>`:''}
   <div class="ko-actions"><button class="btn" type="button" data-tback>Xem lại từ và câu</button><button class="btn" type="button" data-tstart>Làm lại</button></div></div>`}

// trả về true nếu nút thuộc phần Giao tiếp
function talkClick(b){const d=b.dataset,T=tpById(talkSel||todayTopic());
  const redraw=()=>{$('koMain').innerHTML=viewTalk()};
  if(d.topic){talkSel=d.topic;tq=null;redraw();const s=document.querySelector('.tsec');if(s)s.scrollIntoView({behavior:'smooth'});return true}
  if(d.tstart!==undefined){newTQ(T);redraw();window.scrollTo(0,0);return true}
  if(d.tback!==undefined){tq=null;redraw();window.scrollTo(0,0);return true}
  if(!tq)return false;const q=tq.qs[tq.i];
  if(d.topt!==undefined){if(tq.answered)return true;const k=+d.topt,good=q.opts[k]===q.x;tqFeedback(q,good);redraw();
    document.querySelectorAll('[data-topt]').forEach((x,i)=>{if(q.opts[i]===q.x)x.classList.add('right');else if(i===k)x.classList.add('wrong')});return true}
  if(d.pick!==undefined){q.pick.push(+d.pick);redraw();return true}
  if(d.unpick!==undefined){q.pick.splice(q.pick.indexOf(+d.unpick),1);redraw();return true}
  if(d.tarr!==undefined){const good=q.pick.map(k=>q.bag[k].w).join(' ')===q.x.ko;tqFeedback(q,good);redraw();
    document.querySelector('.arr').classList.add(good?'right':'wrong');return true}
  if(d.tnext!==undefined){tq.i++;tq.answered=false;tq.fb='';redraw();const q2=tq.qs[tq.i];if(q2&&q2.t.endsWith('listen'))speak(q2.x.ko);return true}
  return false}
