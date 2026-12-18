/* Tiếng Hàn văn phòng: 10 chủ đề cho người lớn. s: [câu, nghĩa, ghi chú, tình huống] */
const OFFICE=[
{"id":"commute","ic":"🏢","ko":"출근과 퇴근","vi":"Đi làm và tan làm",
"w":[["출근","đi làm, đến công ty"],["퇴근","tan làm"],["야근","làm thêm buổi tối"],["칼퇴","tan làm đúng giờ (khẩu ngữ)"],["사원증","thẻ nhân viên"],["근태","chuyên cần (giờ vào/ra)"],["재택근무","làm việc tại nhà"],["외근","công tác bên ngoài"],["유연근무제","chế độ giờ làm linh hoạt"],["출퇴근 기록","chấm công vào/ra"]],
"s":[
["안녕하세요, 좋은 아침이에요.","Chào anh/chị, chào buổi sáng ạ.","Buổi sáng người Hàn chủ yếu nói 안녕하세요 kèm cúi chào nhẹ; 좋은 아침이에요 thêm vào cho thân thiện. Chào cả người không cùng nhóm.","Đến công ty buổi sáng"],
["일찍 나오셨네요.","Anh/chị đến sớm thế ạ.","-(으)셨네요 = kính ngữ + cảm thán nhẹ khi nhận ra điều gì. Câu bắt chuyện tự nhiên với cấp trên buổi sáng.","Gặp trưởng nhóm buổi sáng"],
["오늘도 잘 부탁드립니다.","Hôm nay cũng mong anh/chị giúp đỡ ạ.","Câu xã giao đầu ngày, nhất là khi mới vào làm hoặc làm chung dự án. Với đồng nghiệp thân: 오늘도 잘 부탁해요.","Đầu ngày làm việc"],
["먼저 들어가 보겠습니다.","Em xin phép về trước ạ.","Câu chuẩn khi về trước người khác. 들어가다 = về nhà; -아 보겠습니다 nghe nhún nhường. Đừng nói 갈게요 với sếp.","Tan làm, nói với cấp trên"],
["수고하셨습니다.","Anh/chị vất vả rồi ạ.","Nói khi tan làm hoặc xong việc. Với cấp trên tránh 수고하세요 (nghe như ra lệnh); dùng 수고하셨습니다 hoặc 고생하셨습니다.","Chào khi tan làm"],
["아직 안 들어가세요?","Anh/chị vẫn chưa về ạ?","들어가세요 là kính ngữ của 들어가다. Hỏi khi thấy cấp trên/đồng nghiệp còn ở lại; có thể nói thêm 도와드릴 거 있어요?","Với người còn ở lại"],
["오늘은 좀 늦게까지 있어야 할 것 같아요.","Hôm nay chắc em phải ở lại muộn một chút.","-아야 하다 = phải; -(으)ㄹ 것 같아요 làm câu mềm, không khẳng định cứng. Dùng khi báo mình sẽ làm thêm.","Với đồng nghiệp"],
["내일 뵙겠습니다.","Mai gặp lại anh/chị ạ.","뵙다 là dạng khiêm nhường của 보다, dùng với người trên. Với đồng nghiệp ngang hàng: 내일 봬요.","Chào khi ra về"]
]},
{"id":"firstday","ic":"🙋","ko":"첫 출근·자기소개","vi":"Ngày đầu đi làm và tự giới thiệu",
"w":[["신입 사원","nhân viên mới"],["자기소개","tự giới thiệu"],["부서","phòng ban"],["팀장님","trưởng nhóm (kính ngữ)"],["선배","tiền bối, người vào trước"],["입사","vào công ty"],["경력","kinh nghiệm làm việc"],["담당 업무","công việc phụ trách"],["인사팀","phòng nhân sự"],["명함","danh thiếp"]],
"s":[
["안녕하세요, 오늘부터 마케팅팀에서 일하게 된 응우옌 티 마이입니다.","Xin chào, tôi là Nguyễn Thị Mai, từ hôm nay sẽ làm việc ở nhóm marketing.","-게 되다 = 'được/sẽ (theo sắp xếp)', rất tự nhiên khi giới thiệu. Kết bằng -입니다 cho trang trọng trước nhiều người.","Giới thiệu trước cả nhóm"],
["베트남에서 왔습니다.","Tôi đến từ Việt Nam.","-에서 왔습니다 = đến từ. Có thể thêm thành phố: 베트남 하노이에서 왔습니다.","Tự giới thiệu"],
["앞으로 잘 부탁드립니다.","Từ nay mong mọi người giúp đỡ ạ.","Câu gần như bắt buộc khi kết thúc phần giới thiệu, nói xong thì cúi chào.","Kết thúc giới thiệu"],
["아직 한국어가 서툴지만 열심히 배우겠습니다.","Tiếng Hàn của tôi còn vụng nhưng tôi sẽ chăm chỉ học hỏi.","서툴다 = còn vụng. -겠습니다 thể hiện quyết tâm, tạo ấn tượng khiêm tốn và tích cực.","Tự giới thiệu"],
["모르는 게 있으면 여쭤봐도 될까요?","Nếu có gì không biết, em hỏi anh/chị được không ạ?","여쭤보다 là dạng khiêm nhường của 물어보다, dùng khi hỏi người trên. -아도 될까요 = xin phép lịch sự.","Với người hướng dẫn"],
["제 자리는 어디예요?","Chỗ ngồi của em ở đâu ạ?","자리 = chỗ ngồi/bàn làm việc. Lịch sự hơn: 제 자리가 어디인지 알려 주실 수 있을까요?","Ngày đầu đến văn phòng"],
["이전 회사에서는 무역 사무를 3년 정도 했어요.","Ở công ty trước tôi làm văn phòng xuất nhập khẩu khoảng 3 năm.","Kể kinh nghiệm ngắn gọn bằng 해요체 khi trò chuyện. 정도 = khoảng, nghe khiêm tốn hơn con số chính xác.","Trò chuyện với đồng nghiệp"],
["편하게 마이 씨라고 불러 주세요.","Cứ gọi tôi là Mai cho thoải mái ạ.","Ở công ty Hàn thường gọi tên + 씨. Không tự gọi mình là 마이님; cũng đừng gọi người khác chỉ bằng tên trống.","Với đồng nghiệp mới"]
]},
{"id":"phone","ic":"📞","ko":"전화 응대","vi":"Nghe và trả lời điện thoại",
"w":[["통화","cuộc gọi, nói chuyện điện thoại"],["내선","số máy nội bộ"],["부재중","vắng mặt, cuộc gọi nhỡ"],["메모","ghi chú, lời nhắn"],["연락처","thông tin liên lạc"],["담당자","người phụ trách"],["회신","gọi lại, phản hồi"],["외근","đi công tác bên ngoài"],["전화번호","số điện thoại"],["돌려 드리다","chuyển máy (kính ngữ)"]],
"s":[
["네, 한빛상사 영업팀 마이입니다.","Vâng, Mai nhóm kinh doanh công ty Hanbit xin nghe.","Nhấc máy ở công ty: tên công ty + bộ phận + tên + 입니다. Không mở đầu bằng 여보세요 như điện thoại cá nhân.","Nhấc máy"],
["실례지만 어디시라고 전해 드릴까요?","Xin lỗi, tôi báo lại là ai gọi đến ạ?","Hỏi tên/nơi người gọi một cách lịch sự. Tránh hỏi thẳng 누구세요? vì nghe cộc lốc.","Hỏi người gọi"],
["잠시만 기다려 주세요. 바꿔 드리겠습니다.","Xin chờ một chút, tôi chuyển máy ạ.","바꿔 드리다 = chuyển máy cho người khác nghe. Dùng 드리다 vì làm việc đó cho khách.","Chuyển máy"],
["김 팀장님은 지금 자리에 안 계세요.","Trưởng nhóm Kim hiện không có ở chỗ ạ.","계시다 là kính ngữ của 있다. Có thể thêm lý do: 회의 중이세요 (đang họp), 외근 중이세요 (đang ra ngoài).","Người cần gặp vắng mặt"],
["메모 남겨 드릴까요?","Tôi ghi lại lời nhắn giúp anh/chị nhé?","-아 드릴까요 = đề nghị làm giúp. Ghi rõ tên, số điện thoại, giờ gọi và nội dung để báo lại.","Nhận lời nhắn"],
["돌아오시면 바로 전화드리라고 전해 드리겠습니다.","Khi anh ấy quay lại, tôi sẽ nhắn gọi lại cho anh/chị ngay.","-(으)라고 전하다 = nhắn lại rằng... 전화드리다 là dạng kính trọng của 전화하다.","Hứa nhắn lại"],
["연락처를 한 번만 다시 말씀해 주시겠어요?","Anh/chị nói lại số liên lạc một lần nữa được không ạ?","-아 주시겠어요? là cách nhờ rất lịch sự. Nên đọc lại số để xác nhận.","Ghi số điện thoại"],
["죄송하지만 전화가 잘 안 들려서요.","Xin lỗi, điện thoại nghe không rõ lắm ạ.","Kết thúc bằng -아서요 để nói lý do nhẹ nhàng, ngụ ý nhờ người kia nói lại hoặc gọi lại.","Nghe không rõ"]
]},
{"id":"email","ic":"📧","ko":"이메일·문서·메신저","vi":"Email, tài liệu và tin nhắn công việc",
"w":[["첨부 파일","tệp đính kèm"],["참조","CC (đồng gửi)"],["답장","thư trả lời"],["결재","phê duyệt"],["보고서","bản báo cáo"],["양식","mẫu biểu"],["수정","chỉnh sửa"],["공유","chia sẻ"],["마감","hạn chót"],["단톡방","nhóm chat"]],
"s":[
["안녕하세요, 영업팀 마이입니다.","Xin chào, tôi là Mai nhóm kinh doanh.","Mở đầu email chuẩn: chào + bộ phận + tên. Không cần câu 'kính gửi' dài như tiếng Việt.","Mở đầu email"],
["요청하신 자료 첨부해 드립니다.","Tôi xin gửi kèm tài liệu anh/chị đã yêu cầu.","요청하신 = mà anh/chị đã yêu cầu (kính ngữ). 첨부해 드립니다 là cụm cố định khi gửi file đính kèm.","Gửi tài liệu qua email"],
["확인 부탁드립니다.","Nhờ anh/chị kiểm tra giúp ạ.","Câu kết email/tin nhắn phổ biến nhất. Trang trọng hơn khi cần xem xét kỹ: 검토 부탁드립니다.","Kết email"],
["수정한 파일 다시 보내 드렸어요.","Em đã gửi lại file đã sửa rồi ạ.","수정한 = đã sửa (định ngữ quá khứ). Dùng trên messenger hoặc khi nói trực tiếp.","Nhắn tin cho đồng nghiệp"],
["혹시 메일 확인하셨을까요?","Không biết anh/chị đã xem mail chưa ạ?","혹시 + -(으)셨을까요? là cách nhắc khéo, mềm hơn nhiều so với 메일 봤어요?","Nhắc người nhận"],
["문의 사항 있으시면 편하게 연락 주세요.","Nếu có thắc mắc gì, anh/chị cứ thoải mái liên hệ ạ.","Câu kết thường gặp trong email gửi đối tác hoặc phòng ban khác. 있으시면 là kính ngữ của 있으면.","Kết email"],
["넵, 알겠습니다!","Vâng, em biết rồi ạ!","Trên messenger công ty, 넵 hoặc 네넵 rất phổ biến, nghe nhiệt tình hơn 네. Không dùng trong email trang trọng.","Trả lời tin nhắn sếp"],
["감사합니다. 좋은 하루 보내세요.","Cảm ơn ạ. Chúc anh/chị một ngày tốt lành.","Câu chào cuối email. Chiều thứ Sáu có thể viết 좋은 주말 보내세요 (cuối tuần vui vẻ).","Kết email"]
]},
{"id":"meeting","ic":"🗣️","ko":"회의","vi":"Cuộc họp",
"w":[["회의","cuộc họp"],["회의실","phòng họp"],["안건","nội dung cần bàn"],["회의록","biên bản họp"],["발표","thuyết trình"],["의견","ý kiến"],["자료","tài liệu"],["일정","lịch trình"],["결론","kết luận"],["화상 회의","họp trực tuyến"]],
"s":[
["회의 몇 시에 시작하나요?","Mấy giờ cuộc họp bắt đầu ạ?","-나요? là đuôi hỏi mềm, lịch sự, hợp khi hỏi thông tin trong công ty.","Hỏi đồng nghiệp"],
["회의 자료는 미리 공유해 드리겠습니다.","Tôi sẽ chia sẻ trước tài liệu cuộc họp ạ.","미리 = trước. -아 드리겠습니다 = sẽ làm cho người khác, vừa lịch sự vừa thể hiện trách nhiệm.","Chuẩn bị họp"],
["제가 이해한 게 맞는지 확인하고 싶은데요.","Tôi muốn xác nhận xem mình hiểu có đúng không ạ.","-는지 = liệu... hay không. Kết -는데요 để mở lời nhẹ nhàng, sau đó tóm tắt lại điều mình hiểu.","Xác nhận trong họp"],
["그 부분에 대해 제 의견을 말씀드려도 될까요?","Về phần đó, tôi xin nói ý kiến của mình được không ạ?","말씀드리다 là dạng khiêm nhường của 말하다. Dùng khi phát biểu trước cấp trên.","Phát biểu ý kiến"],
["죄송하지만 다시 한번 설명해 주실 수 있을까요?","Xin lỗi, anh/chị có thể giải thích lại một lần nữa không ạ?","Hỏi lại không có gì xấu. -아 주실 수 있을까요? rất lịch sự, dùng được với mọi cấp.","Không hiểu nội dung"],
["좋은 의견인 것 같습니다.","Tôi nghĩ đó là ý kiến hay ạ.","-인 것 같습니다 làm câu mềm, tránh khẳng định mạnh. Người Hàn dùng nhiều khi đồng ý hoặc góp ý.","Đồng tình"],
["회의록은 제가 정리해서 보내 드릴게요.","Biên bản họp để tôi tổng hợp rồi gửi mọi người.","정리하다 = sắp xếp, tổng hợp. -(으)ㄹ게요 = hứa sẽ làm. Người ít thâm niên thường nhận việc này.","Cuối cuộc họp"],
["다음 회의는 언제로 잡을까요?","Cuộc họp tới mình hẹn vào lúc nào ạ?","일정을 잡다/회의를 잡다 = sắp xếp lịch. -(으)ㄹ까요? hỏi ý kiến người nghe.","Hẹn lịch họp"]
]},
{"id":"report","ic":"📋","ko":"보고와 지시","vi":"Báo cáo và nhận chỉ thị",
"w":[["보고","báo cáo"],["지시","chỉ thị"],["진행 상황","tình hình tiến độ"],["검토","xem xét"],["결재","phê duyệt"],["마감일","ngày hạn chót"],["우선순위","thứ tự ưu tiên"],["피드백","góp ý, phản hồi"],["중간보고","báo cáo giữa chừng"],["상사","cấp trên"]],
"s":[
["팀장님, 잠깐 시간 괜찮으세요?","Trưởng nhóm ơi, anh/chị có chút thời gian không ạ?","Mở lời trước khi báo cáo. Gọi sếp bằng chức danh + 님, không gọi tên.","Nói với trưởng nhóm"],
["지난번에 말씀하신 건 진행 상황 보고드리겠습니다.","Em xin báo cáo tiến độ việc anh/chị dặn lần trước.","건 = vụ/việc. 보고드리다 là dạng khiêm nhường; đừng nói 보고할게요 với sếp.","Báo cáo tiến độ"],
["네, 알겠습니다. 바로 처리하겠습니다.","Vâng, em hiểu rồi. Em sẽ xử lý ngay ạ.","Phản hồi chuẩn khi nhận chỉ thị. -겠습니다 thể hiện ý chí, nghe đáng tin. Tránh chỉ đáp 네 cụt lủn.","Nhận việc"],
["언제까지 해 드리면 될까요?","Em cần làm xong trước khi nào ạ?","Luôn hỏi hạn chót khi nhận việc. -아 드리면 될까요 nghe lịch sự hơn 언제까지 해요?","Hỏi hạn chót"],
["어떤 것부터 먼저 하면 좋을까요?","Em nên làm việc nào trước thì tốt ạ?","Hỏi thứ tự ưu tiên khi được giao nhiều việc. -(으)면 좋을까요? xin ý kiến một cách khéo léo.","Hỏi ưu tiên"],
["보고서 작성했는데 한번 봐 주시겠어요?","Em đã viết xong báo cáo, anh/chị xem qua giúp em được không ạ?","작성하다 = soạn, viết (văn bản). Trang trọng hơn: 보고서 검토 부탁드립니다.","Nộp báo cáo"],
["죄송합니다. 제가 꼼꼼하게 확인하지 못했습니다.","Em xin lỗi, em đã không kiểm tra kỹ.","Nhận lỗi ngắn gọn, không đổ lỗi; sau đó nói cách khắc phục: 바로 수정하겠습니다.","Khi mắc lỗi"],
["말씀하신 대로 수정했습니다.","Em đã sửa theo như anh/chị nói ạ.","-(으)ㄴ 대로 = theo như... 말씀하시다 là kính ngữ của 말하다 (chủ ngữ là sếp).","Báo đã sửa xong"]
]},
{"id":"coworker","ic":"🤝","ko":"동료에게 부탁·협조","vi":"Nhờ vả và phối hợp với đồng nghiệp",
"w":[["부탁","nhờ vả"],["협조","hợp tác, phối hợp"],["도움","sự giúp đỡ"],["동료","đồng nghiệp"],["업무","công việc"],["인수인계","bàn giao công việc"],["공유","chia sẻ"],["여유","thời gian rảnh, dư dả"],["급한 일","việc gấp"],["신세","ơn, sự phiền nhờ"]],
"s":[
["바쁘신데 죄송한데요, 잠깐 도와주실 수 있어요?","Xin lỗi làm phiền lúc anh/chị bận, giúp em một chút được không ạ?","Mở lời bằng 바쁘신데 죄송한데요 trước khi nhờ — rất tự nhiên và lịch sự trong văn phòng Hàn.","Nhờ đồng nghiệp"],
["이 파일 좀 공유해 주실 수 있을까요?","Anh/chị chia sẻ giúp em file này được không ạ?","좀 làm lời nhờ nhẹ nhàng hơn. -아 주실 수 있을까요? lịch sự hơn -아 주세요.","Xin tài liệu"],
["시간 괜찮으실 때 한번 봐 주세요.","Khi nào anh/chị rảnh thì xem giúp em nhé.","Cho người kia chủ động thời gian, tránh tạo áp lực. Dùng khi việc không gấp.","Nhờ xem giúp"],
["프린터 사용법 좀 알려 주시겠어요?","Anh/chị chỉ giúp em cách dùng máy in được không ạ?","사용법 = cách sử dụng. 알려 주다 = cho biết, chỉ cho. Câu hữu ích những ngày đầu.","Hỏi cách làm"],
["덕분에 일찍 끝났어요. 감사합니다!","Nhờ anh/chị mà xong sớm. Cảm ơn ạ!","덕분에 = nhờ ơn ai đó. Cảm ơn cụ thể kết quả nghe chân thành hơn chỉ nói 감사합니다.","Cảm ơn sau khi được giúp"],
["제가 커피 한 잔 살게요.","Để em mời anh/chị một ly cà phê.","Cách cảm ơn rất Hàn sau khi được giúp. -(으)ㄹ게요 = hứa/đề nghị làm gì cho người nghe.","Đáp lễ đồng nghiệp"],
["지금은 좀 어려울 것 같은데, 30분 뒤에 해도 될까요?","Bây giờ em hơi khó, 30 phút nữa em làm được không ạ?","Từ chối mềm: -(으)ㄹ 것 같은데 + đề xuất khác. Tránh nói thẳng 안 돼요.","Từ chối khéo"],
["그건 제가 할게요.","Việc đó để em làm cho.","Chủ động nhận việc được đánh giá cao. Trang trọng hơn với sếp: 그건 제가 하겠습니다.","Chủ động nhận việc"]
]},
{"id":"leave","ic":"🏖️","ko":"휴가·병가·조퇴·지각 연락","vi":"Xin nghỉ phép, nghỉ ốm, về sớm, báo đi muộn",
"w":[["연차","nghỉ phép năm"],["반차","nghỉ nửa ngày"],["병가","nghỉ ốm"],["조퇴","về sớm"],["지각","đi muộn"],["결근","nghỉ làm (vắng mặt)"],["휴가","kỳ nghỉ"],["진단서","giấy chẩn đoán của bác sĩ"],["사유","lý do"],["신청","đăng ký, xin"]],
"s":[
["팀장님, 죄송한데 오늘 몸이 안 좋아서 병가를 써야 할 것 같습니다.","Trưởng nhóm ơi, xin lỗi, hôm nay em không khỏe nên chắc phải nghỉ ốm ạ.","연차/병가를 쓰다 = dùng ngày nghỉ. Báo sớm trước giờ làm bằng điện thoại hoặc tin nhắn.","Báo nghỉ ốm buổi sáng"],
["차가 막혀서 10분 정도 늦을 것 같습니다. 죄송합니다.","Đường kẹt xe nên em sẽ đến muộn khoảng 10 phút. Em xin lỗi ạ.","Báo trước giờ vào làm, nêu lý do + thời gian dự kiến. -(으)ㄹ 것 같습니다 nghe mềm hơn 늦습니다.","Báo đi muộn"],
["다음 주 금요일에 연차 써도 될까요?","Thứ Sáu tuần sau em xin nghỉ phép được không ạ?","Hỏi miệng trước rồi mới đăng ký trên hệ thống. -아도 될까요 = xin phép lịch sự.","Xin nghỉ phép"],
["병원에 가야 해서 오후 반차 내도 괜찮을까요?","Em phải đi bệnh viện, em xin nghỉ buổi chiều được không ạ?","반차를 내다/쓰다 đều đúng. 오전 반차 = nghỉ buổi sáng, 오후 반차 = nghỉ buổi chiều.","Xin nghỉ nửa ngày"],
["갑자기 열이 나서 조퇴해도 될까요?","Em đột nhiên bị sốt, cho em về sớm được không ạ?","조퇴하다 = về sớm. Nêu lý do ngắn gọn trước rồi mới xin phép.","Xin về sớm"],
["급한 건은 민수 씨한테 부탁해 두었습니다.","Việc gấp em đã nhờ anh Minsu lo giúp rồi ạ.","-아 두다 = làm sẵn từ trước. Trước khi nghỉ nên báo việc đã bàn giao cho ai.","Báo bàn giao trước khi nghỉ"],
["휴가 동안 연락이 잘 안 될 수도 있습니다.","Trong thời gian nghỉ, có thể em khó liên lạc ạ.","-(으)ㄹ 수도 있다 = cũng có thể. Báo trước để sếp và đồng nghiệp chủ động.","Trước kỳ nghỉ"],
["자리 비워서 죄송했습니다. 덕분에 잘 쉬었습니다.","Xin lỗi vì đã vắng mặt. Nhờ mọi người mà em đã nghỉ ngơi tốt.","자리를 비우다 = vắng mặt. Câu lịch sự khi đi làm lại; nhiều người còn mang chút quà vặt cho cả nhóm.","Đi làm lại sau kỳ nghỉ"]
]},
{"id":"lunch","ic":"🍻","ko":"점심과 회식","vi":"Ăn trưa và liên hoan công ty",
"w":[["점심","bữa trưa"],["회식","liên hoan công ty"],["메뉴","món ăn, thực đơn"],["건배","cạn ly"],["술자리","buổi nhậu"],["2차","tăng hai"],["더치페이","chia tiền mỗi người tự trả"],["법인카드","thẻ công ty"],["구내식당","căng tin công ty"],["막내","người nhỏ tuổi/ít thâm niên nhất"]],
"s":[
["점심 뭐 드실래요?","Trưa nay anh/chị muốn ăn gì ạ?","드시다 là kính ngữ của 먹다. -(으)ㄹ래요? hỏi ý muốn, lịch sự mà gần gũi.","Rủ ăn trưa"],
["저는 아무거나 다 잘 먹어요.","Em ăn gì cũng được ạ.","Câu dễ nghe khi chọn món chung. Nếu có món không ăn được, nói thêm: 매운 건 잘 못 먹어요.","Chọn món"],
["저도 같이 가도 돼요?","Em đi cùng được không ạ?","-아도 돼요? = xin phép thân mật lịch sự. Rủ ăn trưa chung giúp hòa nhập nhanh.","Với đồng nghiệp"],
["잘 먹겠습니다!","Em xin phép ăn ạ!","Nói trước khi ăn, nhất là khi sếp mời. Ăn xong nói 잘 먹었습니다 để cảm ơn.","Trước bữa ăn"],
["오늘 정말 잘 먹었습니다. 감사합니다.","Hôm nay em ăn rất ngon, cảm ơn anh/chị ạ.","Cảm ơn người trả tiền ngay sau bữa ăn; sáng hôm sau nhắc lại một lần nữa thì càng lịch sự.","Sau khi sếp mời"],
["제가 한 잔 따라 드릴게요.","Để em rót cho anh/chị một ly.","Rót và nhận rượu từ cấp trên bằng hai tay; khi uống nên hơi quay mặt sang bên.","Trong buổi 회식"],
["죄송하지만 제가 술을 잘 못 마셔서요. 음료수로 할게요.","Xin lỗi, em uống rượu kém nên em xin dùng nước ngọt ạ.","Từ chối rượu khéo bằng lý do + -아서요. Ngày nay việc không uống rượu được chấp nhận rộng rãi.","Từ chối rượu"],
["내일 일찍 나와야 해서 저는 먼저 일어나 보겠습니다.","Mai em phải đến sớm nên em xin phép về trước ạ.","일어나다 ở đây = đứng dậy rời bàn tiệc. Dùng khi rời 회식 sớm, nhớ chào người lớn nhất.","Rời 회식 sớm"]
]},
{"id":"client","ic":"💼","ko":"손님·거래처 응대","vi":"Tiếp khách và đối tác",
"w":[["손님","khách"],["거래처","đối tác, khách hàng giao dịch"],["방문","ghé thăm"],["미팅","cuộc gặp làm việc"],["안내","hướng dẫn, dẫn đường"],["응접실","phòng tiếp khách"],["계약","hợp đồng"],["견적서","bảng báo giá"],["명함","danh thiếp"],["담당자","người phụ trách"]],
"s":[
["안녕하세요, 어떻게 오셨어요?","Xin chào, anh/chị đến có việc gì ạ?","어떻게 오셨어요 nghĩa là 'đến vì việc gì', không phải 'đến bằng cách nào'. Lịch sự với khách lạ.","Đón khách ở quầy"],
["혹시 미리 약속하고 오셨어요?","Anh/chị có hẹn trước không ạ?","약속하다 = hẹn. 혹시 làm câu hỏi mềm, không gây cảm giác nghi ngờ khách.","Hỏi lịch hẹn"],
["이쪽으로 오시겠어요? 제가 안내해 드릴게요.","Mời anh/chị đi lối này, để tôi dẫn đường ạ.","Đi trước khách nửa bước, hơi chếch sang bên. -아 드릴게요 = sẽ làm giúp khách.","Dẫn khách vào phòng"],
["잠시만 앉아서 기다려 주시겠어요?","Anh/chị vui lòng ngồi chờ một chút được không ạ?","-아 주시겠어요? nhờ rất lịch sự. Nên báo thời gian chờ: 담당자가 곧 오실 거예요.","Mời khách ngồi chờ"],
["차나 커피 한 잔 드릴까요?","Anh/chị dùng trà hay cà phê không ạ?","드리다 = đưa/mời (kính ngữ của 주다). Mời đồ uống gần như là phép lịch sự bắt buộc khi khách đến.","Mời đồ uống"],
["처음 뵙겠습니다. 한빛상사 마이라고 합니다.","Rất hân hạnh được gặp. Tôi là Mai của công ty Hanbit.","Trao danh thiếp bằng hai tay, chữ hướng về người nhận. Nhận cũng bằng hai tay, đặt lên bàn, đừng cất ngay.","Trao danh thiếp"],
["먼 길 와 주셔서 감사합니다.","Cảm ơn anh/chị đã đi đường xa đến đây.","-아 주셔서 감사합니다 = cảm ơn vì đã làm gì cho mình. Câu mở đầu ấm áp khi gặp đối tác.","Bắt đầu cuộc gặp"],
["오늘 감사했습니다. 조심히 들어가세요.","Hôm nay cảm ơn anh/chị. Anh/chị về cẩn thận ạ.","Câu tiễn khách rất phổ biến. 안녕히 가세요 cũng đúng nhưng 조심히 들어가세요 nghe ấm áp hơn.","Tiễn khách"]
]}
]
;
