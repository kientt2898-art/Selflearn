window.AI_AUTOMATION_DATA = {
  id: "ai-automation",
  category: "AI & Tự động hóa",
  title: "Tự Động Hóa Quy Trình AI",
  subtitle: "Thiết kế Workflow No-code (n8n/Make), Webhook & API",
  color: "#ec4899",
  lessons: [
    {
      id: "aia-1",
      level: "Cơ bản (Fresher)",
      title: "Tư duy vẽ luồng Trigger → AI → Action",
      xp: 100,
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Kinh doanh",
          q: "Mỗi khi có khách điền form đăng ký tư vấn trên website, anh muốn hệ thống tự tóm tắt nhu cầu và nhắn vào nhóm chat của đội sale. Trong workflow này, đâu là Trigger, đâu là Action?",
          options: [
            "Trigger: nhắn vào nhóm chat; Action: khách điền form",
            "Trigger: khách gửi form (sự kiện khởi động); bước AI: tóm tắt nhu cầu; Action: gửi tin nhắn vào nhóm chat của đội sale",
            "Cả hai đều là Trigger",
            "Trigger: AI tóm tắt; Action: website"
          ],
          ans: 1,
          exp: "Trigger là sự kiện khởi động luồng (form mới, email mới, đến giờ hẹn). Action là việc hệ thống làm ra bên ngoài (gửi tin, ghi Sheets, tạo task). Bước AI nằm giữa để đọc hiểu, phân loại hoặc viết nội dung."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Trước khi mở n8n hay Make để dựng workflow, em làm gì đầu tiên?'",
          options: [
            "Kéo thả thật nhiều node để thử",
            "Mua gói trả phí cao nhất",
            "Vẽ quy trình hiện tại trên giấy hoặc công cụ sơ đồ: ai làm gì, đầu vào và đầu ra từng bước, mất bao lâu, chỗ nào hay sai; rồi mới chọn bước nào đáng tự động hóa",
            "Hỏi AI viết luôn toàn bộ workflow"
          ],
          ans: 2,
          exp: "Tự động hóa một quy trình lộn xộn chỉ tạo ra sự lộn xộn nhanh hơn. Vẽ luồng (process mapping) giúp bạn chọn đúng bước lặp lại, tốn thời gian, ít cần phán đoán để tự động hóa trước."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Thiết kế luồng",
          q: "Bạn Tú thiết kế workflow: [Trigger: Mỗi 1 phút] → [Đọc toàn bộ 5.000 dòng Google Sheets] → [Gửi từng dòng cho AI phân loại] → [Ghi đè lại Sheets]. Sau 1 ngày, chi phí AI tăng vọt. Lỗi thiết kế chính là gì?",
          options: [
            "Mỗi phút lại xử lý lại cả 5.000 dòng cũ. Nên dùng trigger theo dòng mới (New Row) hoặc lọc chỉ các dòng chưa có nhãn, và giãn tần suất chạy cho phù hợp",
            "Google Sheets không hỗ trợ 5.000 dòng",
            "Nên đổi sang chạy mỗi 30 giây",
            "Nên viết prompt dài hơn"
          ],
          ans: 0,
          exp: "Chi phí AI tính theo lượng dữ liệu (token) gửi đi. Xử lý lặp dữ liệu đã xong là lỗi tốn kém phổ biến nhất. Luôn có cột trạng thái (ví dụ: 'Đã xử lý') và chỉ đưa dữ liệu mới vào luồng."
        },
        {
          type: "scenario",
          role: "Chủ shop online",
          q: "Chị muốn mỗi sáng 8h nhận một email tổng hợp đơn hàng hôm qua kèm nhận xét ngắn do AI viết. Loại Trigger nào phù hợp?",
          options: [
            "Webhook từ khách hàng",
            "Trigger thủ công, mỗi sáng tự bấm chạy",
            "Trigger khi có đơn hàng mới",
            "Schedule Trigger (lịch hẹn giờ) chạy lúc 8:00 hằng ngày, đặt đúng múi giờ Asia/Ho_Chi_Minh"
          ],
          ans: 3,
          exp: "Báo cáo định kỳ dùng Schedule/Cron trigger. Lỗi hay gặp: quên chỉnh múi giờ nên workflow chạy lúc 8h giờ UTC, tức 15h giờ Việt Nam."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Khi nào KHÔNG cần dùng AI trong một workflow tự động?' Câu trả lời nào đúng?",
          options: [
            "Khi quy tắc xử lý rõ ràng, cố định (ví dụ: đơn > 5 triệu thì báo quản lý, email có chữ 'hóa đơn' chuyển vào thư mục Kế toán). Lúc đó dùng node điều kiện (IF/Filter/Router) rẻ, nhanh và chính xác hơn",
            "Không bao giờ, AI luôn tốt hơn",
            "Khi công ty có nhiều tiền",
            "Khi workflow chạy ban đêm"
          ],
          ans: 0,
          exp: "AI phù hợp với dữ liệu phi cấu trúc cần hiểu ngữ nghĩa (đọc email, phân loại ý định). Việc có quy tắc rõ ràng thì dùng logic thường: chi phí bằng 0, kết quả ổn định 100%."
        }
      ]
    },
    {
      id: "aia-2",
      level: "Cơ bản (Fresher)",
      title: "Đọc hiểu JSON, API & Webhook",
      xp: 100,
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi JSON",
          q: "Đoạn JSON sau bị node báo lỗi 'Invalid JSON': {\"ten\": \"Nguyễn Văn An\", \"sdt\": \"0901234567\", \"don_hang\": 3,} . Lỗi ở đâu?",
          options: [
            "Tên tiếng Việt có dấu nên không hợp lệ",
            "Có dấu phẩy thừa sau phần tử cuối cùng (3,}); JSON chuẩn không cho phép dấu phẩy ở cuối",
            "Số điện thoại phải để dạng số, không có ngoặc kép",
            "Phải dùng ngoặc vuông [ ] thay cho ngoặc nhọn { }"
          ],
          ans: 1,
          exp: "Dấu phẩy thừa (trailing comma) là lỗi JSON phổ biến nhất. Số điện thoại nên để dạng chuỗi để không mất số 0 ở đầu. JSON hỗ trợ tiếng Việt (UTF-8) bình thường."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Webhook khác gì so với gọi API định kỳ (polling)?'",
          options: [
            "Hai cái giống hệt nhau",
            "Webhook chỉ dùng được cho email",
            "Polling là hệ thống của mình hỏi liên tục 'có dữ liệu mới không?'; Webhook là hệ thống nguồn chủ động gửi dữ liệu đến một URL của mình ngay khi có sự kiện, nên nhanh hơn và tiết kiệm lượt gọi",
            "Webhook chậm hơn polling vì phải chờ"
          ],
          ans: 2,
          exp: "Hình dung: Polling giống bạn gọi điện hỏi shipper mỗi 5 phút; Webhook giống shipper chủ động gọi khi tới nơi. Webhook là cách phổ biến để nhận sự kiện từ form, cổng thanh toán, CRM."
        },
        {
          type: "scenario",
          role: "Chuyên viên Vận hành",
          q: "Bạn gọi API lấy thông tin đơn hàng và nhận về: {\"order\": {\"id\": \"DH1001\", \"customer\": {\"name\": \"Lê Thu\", \"city\": \"Đà Nẵng\"}, \"items\": [{\"sku\": \"A1\", \"qty\": 2}]}} . Để lấy tên thành phố của khách, đường dẫn đúng là gì?",
          options: [
            "order.city",
            "customer.city",
            "order.items.city",
            "order.customer.city"
          ],
          ans: 3,
          exp: "Đọc JSON theo từng tầng lồng nhau: order → customer → city. Trong n8n bạn sẽ viết dạng {{ $json.order.customer.city }}. Còn items là mảng (array), muốn lấy sku đầu tiên dùng order.items[0].sku."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi API",
          q: "Workflow gọi API của CRM bị trả về mã 401 Unauthorized. Bạn kiểm tra thấy URL đúng, dữ liệu gửi đúng định dạng. Nguyên nhân có khả năng cao nhất là gì?",
          options: [
            "API key/token sai, hết hạn hoặc chưa được gắn vào header Authorization",
            "Máy chủ CRM bị sập",
            "Gửi quá nhiều dữ liệu",
            "Sai chính tả tên khách hàng"
          ],
          ans: 0,
          exp: "Nhớ nhanh mã HTTP: 200 thành công; 400 dữ liệu gửi sai; 401 chưa xác thực (sai/thiếu key); 403 không có quyền; 404 sai đường dẫn; 429 gọi quá nhiều; 5xx lỗi phía máy chủ."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm IT",
          q: "Bạn dựng một Webhook URL để nhận đơn hàng từ website. Anh lo người ngoài biết URL sẽ gửi đơn giả vào. Biện pháp đúng là gì?",
          options: [
            "Đặt URL thật dài để khó đoán là đủ",
            "Không làm gì vì không ai biết URL",
            "Bật xác thực cho webhook (header chứa secret key hoặc kiểm tra chữ ký HMAC), từ chối request không hợp lệ, và không công khai URL trong tài liệu chung",
            "Đổi URL mỗi ngày bằng tay"
          ],
          ans: 2,
          exp: "Webhook là một 'cửa' mở ra Internet. Cần xác thực mỗi request (secret header, chữ ký số) để chặn dữ liệu giả. Các cổng thanh toán đều gửi kèm chữ ký để bên nhận kiểm tra."
        }
      ]
    },
    {
      id: "aia-3",
      level: "Ứng dụng (Junior)",
      title: "Tự động phân loại email/lead & cập nhật Sheets",
      xp: 120,
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Chăm sóc khách hàng",
          q: "Mỗi ngày hộp thư hỗ trợ nhận 200 email. Chị muốn AI phân loại thành: Khiếu nại, Hỏi giá, Đổi trả, Khác, rồi ghi vào Google Sheets. Cách viết yêu cầu cho node AI nào giúp kết quả ổn định nhất?",
          options: [
            "'Hãy đọc email và cho biết nó thuộc loại gì'",
            "'Phân loại email vào đúng 1 trong 4 nhãn: KHIEU_NAI, HOI_GIA, DOI_TRA, KHAC. Chỉ trả về JSON dạng {\"nhan\": \"...\", \"do_tin_cay\": 0-1, \"tom_tat\": \"tối đa 20 chữ\"}. Nếu không chắc, chọn KHAC.' kèm 1–2 ví dụ cho mỗi nhãn",
            "'Phân loại thật chính xác nhé'",
            "Để AI tự nghĩ ra các nhãn phù hợp cho từng email"
          ],
          ans: 1,
          exp: "Muốn ghi vào Sheets ổn định thì đầu ra phải có cấu trúc: danh sách nhãn đóng, định dạng JSON cố định, có lựa chọn dự phòng (KHAC). Nhiều nền tảng còn hỗ trợ 'Structured Output' để ép đúng định dạng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Workflow",
          q: "Node AI trả về: 'Dạ, email này thuộc nhóm {\"nhan\": \"HOI_GIA\"} ạ!'. Node tiếp theo (Parse JSON) bị lỗi và workflow dừng. Cách khắc phục chuẩn nhất?",
          options: [
            "Xóa node Parse JSON đi",
            "Bảo khách hàng viết email ngắn hơn",
            "Chạy lại workflow cho đến khi được",
            "Bật chế độ đầu ra JSON/Structured Output của node AI (hoặc dùng Output Parser), nhấn mạnh trong prompt 'chỉ trả về JSON, không thêm chữ nào khác', và thêm nhánh xử lý lỗi khi parse thất bại"
          ],
          ans: 3,
          exp: "LLM hay 'nói thêm' quanh JSON. Phòng thủ nhiều lớp: ép định dạng ở cấu hình, ràng buộc trong prompt, và luôn có nhánh xử lý lỗi (ví dụ: gán nhãn CAN_KIEM_TRA để người xem lại) thay vì để cả luồng dừng."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm Sale B2B",
          q: "Anh muốn AI chấm điểm lead (0–100) từ form đăng ký để ưu tiên gọi trước. Dữ liệu gồm: quy mô công ty, ngân sách, thời điểm cần mua, nội dung nhu cầu. Thiết kế nào hợp lý?",
          options: [
            "Quy tắc cứng cho trường có cấu trúc (ngân sách, quy mô, thời điểm) để tính điểm nền; AI chỉ đọc phần 'nội dung nhu cầu' để cộng/trừ điểm theo tiêu chí đã viết rõ; ghi cả điểm và lý do vào Sheets để sale đối chiếu",
            "Để AI tự chấm toàn bộ theo cảm nhận",
            "Chấm ngẫu nhiên để công bằng",
            "Chỉ chấm theo độ dài nội dung form"
          ],
          ans: 0,
          exp: "Kết hợp quy tắc (minh bạch, ổn định) với AI (hiểu ngôn ngữ) cho kết quả đáng tin. Luôn lưu 'lý do' để đội sale hiểu và phản hồi khi điểm chưa hợp lý, rồi chỉnh tiêu chí."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Dữ liệu Sheets",
          q: "Workflow ghi lead vào Google Sheets bị trùng: cùng một khách xuất hiện 3–4 dòng do khách bấm gửi form nhiều lần. Cách xử lý đúng?",
          options: [
            "Cuối tháng xóa tay các dòng trùng",
            "Trước khi ghi, tìm theo khóa định danh (email hoặc số điện thoại đã chuẩn hóa). Nếu đã có thì cập nhật dòng cũ (Upsert / Update Row), chưa có mới thêm dòng mới",
            "Tắt form khi có nhiều người gửi",
            "Dùng AI đoán dòng nào trùng"
          ],
          ans: 1,
          exp: "Upsert theo khóa duy nhất (unique key) là kỹ năng nền tảng khi đồng bộ dữ liệu. Nhớ chuẩn hóa trước khi so sánh: '0901 234 567', '+84901234567' và '0901234567' là cùng một số."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Làm sao em biết workflow phân loại email bằng AI đang hoạt động tốt sau khi chạy 1 tháng?'",
          options: [
            "Không có lỗi đỏ nào là tốt",
            "Hỏi AI xem nó có làm tốt không",
            "Lấy mẫu ngẫu nhiên khoảng 50–100 email mỗi tuần để người kiểm tra nhãn, đo tỷ lệ đúng; theo dõi tỷ lệ rơi vào KHAC/CAN_KIEM_TRA, thời gian phản hồi khách và chi phí AI mỗi email",
            "Đếm tổng số email đã xử lý"
          ],
          ans: 2,
          exp: "'Không báo lỗi' không có nghĩa là 'đúng'. AI có thể gán sai nhãn mà workflow vẫn chạy xanh. Cần đo chất lượng (độ chính xác trên mẫu), hiệu quả (thời gian, chi phí) và theo dõi xu hướng theo thời gian."
        }
      ]
    },
    {
      id: "aia-4",
      level: "Ứng dụng (Junior)",
      title: "Chốt chặn Human-in-the-loop & xử lý lỗi",
      xp: 120,
      questions: [
        {
          type: "scenario",
          role: "Giám đốc Dịch vụ khách hàng",
          q: "Workflow dùng AI soạn sẵn email trả lời khiếu nại. Sếp lo AI gửi nhầm nội dung nhạy cảm. Thiết kế Human-in-the-loop nào phù hợp?",
          options: [
            "Để AI gửi thẳng tất cả cho nhanh",
            "Tắt luôn workflow",
            "Chỉ cho AI gửi vào cuối tuần",
            "AI soạn bản nháp → gửi vào kênh duyệt (chat nội bộ hoặc Gmail Drafts) kèm nút Duyệt/Sửa/Từ chối → chỉ gửi cho khách sau khi nhân viên bấm Duyệt; các ca có từ khóa nhạy cảm (hoàn tiền, pháp lý, báo chí) luôn chuyển cấp quản lý"
          ],
          ans: 3,
          exp: "Human-in-the-loop (HITL) là chốt chặn có người duyệt ở những bước có rủi ro cao hoặc không thể hoàn tác (gửi ra ngoài, thanh toán, xóa dữ liệu). n8n và Make đều có cơ chế chờ phản hồi/phê duyệt trước khi chạy tiếp."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Xử lý lỗi",
          q: "Workflow đồng bộ đơn hàng gọi API kho bị lỗi 429 Too Many Requests lúc cao điểm, và đơn đó bị mất luôn. Thiết kế đúng nên là gì?",
          options: [
            "Bật cơ chế thử lại (Retry) có giãn thời gian tăng dần (exponential backoff), giới hạn tốc độ gọi, và đưa đơn thất bại sau N lần vào hàng chờ/sheet lỗi kèm cảnh báo cho người phụ trách",
            "Bỏ qua lỗi, đơn mất thì thôi",
            "Gọi API liên tục không nghỉ cho đến khi được",
            "Tắt workflow vào giờ cao điểm"
          ],
          ans: 0,
          exp: "429 nghĩa là đang gọi quá nhanh. Gọi dồn dập chỉ làm tệ hơn. Chuẩn chung: retry có backoff + hàng chờ lỗi (dead-letter) + cảnh báo. Nguyên tắc vàng: không bao giờ để dữ liệu mất trong im lặng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Idempotency (tính lũy đẳng) trong workflow nghĩa là gì và tại sao quan trọng?'",
          options: [
            "Là workflow chạy càng nhiều lần càng tốt",
            "Là chạy lại cùng một sự kiện nhiều lần vẫn cho cùng một kết quả, không tạo trùng (không gửi 2 email, không tạo 2 hóa đơn). Quan trọng vì khi retry hoặc webhook bị gửi lặp, hệ thống vẫn an toàn",
            "Là tên một node trong n8n",
            "Là workflow không cần Trigger"
          ],
          ans: 1,
          exp: "Webhook có thể được gửi lại nhiều lần và retry có thể chạy lại một bước đã thành công một nửa. Cách làm: lưu mã sự kiện/mã đơn đã xử lý và kiểm tra trước khi thực hiện Action."
        },
        {
          type: "scenario",
          role: "Kế toán trưởng",
          q: "Bạn đề xuất workflow: AI đọc hóa đơn PDF của nhà cung cấp, trích số tiền và tự tạo lệnh chuyển khoản. Chị hỏi cần chốt chặn gì?",
          options: [
            "Không cần, AI đọc PDF rất chính xác",
            "Chỉ cần kiểm tra cuối năm",
            "AI chỉ trích xuất và đối chiếu (mã số thuế, số tiền, so với đơn đặt hàng PO); sai lệch hoặc vượt ngưỡng thì gắn cờ; lệnh chuyển khoản luôn cần người có thẩm quyền duyệt theo quy trình phân quyền của công ty",
            "Cho AI quyền duyệt chuyển khoản dưới 1 tỷ"
          ],
          ans: 2,
          exp: "Thanh toán là hành động không thể hoàn tác, nên luôn có người duyệt. AI rất hữu ích ở khâu trích xuất và đối chiếu 3 bên (PO, phiếu nhập kho, hóa đơn), giúp kế toán chỉ cần xem các ca bị gắn cờ."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Giám sát",
          q: "Workflow gửi báo cáo hằng ngày đã ngừng chạy 2 tuần vì token kết nối Google hết hạn, nhưng không ai biết cho đến khi sếp hỏi. Thiếu sót chính là gì?",
          options: [
            "Lẽ ra không nên dùng Google",
            "Báo cáo nên gửi hằng tuần thay vì hằng ngày",
            "Workflow quá đơn giản",
            "Không có cơ chế giám sát và cảnh báo: thiếu Error Workflow/Error Handler gửi thông báo khi lỗi và thiếu kiểm tra 'đã chạy thành công hôm nay chưa'"
          ],
          ans: 3,
          exp: "Workflow lỗi im lặng là rủi ro vận hành lớn nhất. Mỗi workflow quan trọng cần: người chịu trách nhiệm, cảnh báo lỗi (email/chat), và nhật ký chạy (execution log) được xem định kỳ."
        }
      ]
    },
    {
      id: "aia-5",
      level: "Chuyên sâu (Pro)",
      title: "Câu hỏi phỏng vấn AI Operations",
      xp: 150,
      questions: [
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn AI Ops",
          q: "Nhà tuyển dụng hỏi: 'Hãy kể một quy trình em đã tự động hóa.' Cách trả lời nào ghi điểm nhất?",
          options: [
            "Liệt kê thật nhiều tên công cụ đã từng dùng",
            "Kể theo STAR: Bối cảnh (đội CSKH mất 3 giờ/ngày phân loại email), Nhiệm vụ, Hành động (thiết kế luồng Gmail → AI phân loại → Sheets → cảnh báo chat, có bước duyệt), Kết quả đo được (giảm còn 30 phút/ngày, độ chính xác 92% trên mẫu 100 email)",
            "Nói chung chung là đã tự động hóa rất nhiều việc",
            "Nói rằng mình chưa làm nhưng học rất nhanh"
          ],
          ans: 1,
          exp: "Nhà tuyển dụng AI Ops muốn thấy: hiểu vấn đề nghiệp vụ, thiết kế có kiểm soát rủi ro và kết quả đo được bằng con số. Người mới chưa có kinh nghiệm đi làm có thể dùng dự án cá nhân, nhưng vẫn kể theo STAR và có số liệu."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Vận hành (vòng phỏng vấn tình huống)",
          q: "Chi phí API AI của công ty tăng gấp 3 trong tháng này. Bạn được giao tìm nguyên nhân và tối ưu. Bước đầu tiên hợp lý nhất?",
          options: [
            "Tắt hết các workflow có AI",
            "Chuyển hết sang mô hình rẻ nhất ngay lập tức",
            "Xem nhật ký sử dụng (usage log) theo workflow/ngày để tìm điểm bất thường (vòng lặp, dữ liệu xử lý lặp, prompt quá dài); sau đó tối ưu: lọc trước khi gọi AI, rút gọn prompt, dùng mô hình nhỏ cho việc đơn giản, cache kết quả lặp",
            "Xin thêm ngân sách"
          ],
          ans: 2,
          exp: "Đo trước, tối ưu sau. Phần lớn chi phí đột biến đến từ một vài nguyên nhân cụ thể (vòng lặp lỗi, xử lý lại dữ liệu cũ). Chọn mô hình theo độ khó công việc (model routing) là kỹ năng AI Ops quan trọng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn AI Ops",
          q: "Phỏng vấn viên hỏi: 'n8n và Make khác nhau thế nào, khi nào em chọn cái nào?' Câu trả lời nào cân bằng và chính xác nhất?",
          options: [
            "Make luôn tốt hơn n8n trong mọi trường hợp",
            "n8n chỉ dùng cho lập trình viên, Make chỉ dùng cho marketing",
            "Hai công cụ giống hệt nhau, chỉ khác màu giao diện",
            "Make là dịch vụ đám mây, giao diện trực quan, dễ bắt đầu, tính phí theo lượt thao tác; n8n có thể tự cài đặt (self-host) trên máy chủ công ty, giúp kiểm soát dữ liệu và chi phí khi chạy nhiều, linh hoạt chèn code. Chọn theo yêu cầu bảo mật dữ liệu, khối lượng chạy và năng lực kỹ thuật của đội"
          ],
          ans: 3,
          exp: "Không có công cụ 'tốt nhất', chỉ có công cụ phù hợp. Với dữ liệu nhạy cảm (khách hàng, tài chính), khả năng self-host là điểm cộng lớn. Với đội không có kỹ thuật, dịch vụ đám mây giúp triển khai nhanh hơn."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Bảo mật Workflow",
          q: "Khi review workflow của đồng nghiệp, bạn thấy API key của dịch vụ AI được dán thẳng vào nội dung node HTTP Request, và file workflow được chia sẻ lên nhóm chat chung để mọi người tham khảo. Vấn đề và cách sửa?",
          options: [
            "Lộ khóa bí mật cho bất kỳ ai xem file. Phải thu hồi và tạo lại key, chuyển sang lưu trong mục Credentials của nền tảng (được mã hóa), và kiểm tra file trước khi chia sẻ",
            "Không sao, nhóm chat là nội bộ",
            "Chỉ cần đổi tên node",
            "Nên viết key bằng chữ in hoa cho dễ thấy"
          ],
          ans: 0,
          exp: "Key bị lộ có thể bị lạm dụng, làm phát sinh chi phí hoặc truy cập trái phép dữ liệu. Khi file workflow được xuất ra, Credentials không đi kèm, còn key dán cứng trong node thì có. Đây là lỗi bảo mật kinh điển."
        },
        {
          type: "scenario",
          role: "CEO công ty khởi nghiệp (vòng cuối)",
          q: "CEO hỏi: 'Nếu vào công ty, 30 ngày đầu em sẽ làm gì với mảng tự động hóa?' Câu trả lời nào thuyết phục nhất?",
          options: [
            "Tự động hóa toàn bộ các phòng ban ngay trong tuần đầu",
            "Tuần 1–2: phỏng vấn các phòng ban, vẽ quy trình, đo thời gian các việc lặp lại; tuần 3: chọn 1–2 quy trình ROI cao, rủi ro thấp để làm thử có chốt duyệt; tuần 4: đo kết quả, viết tài liệu vận hành và đề xuất lộ trình tiếp theo",
            "Thay thế nhân viên bằng AI để giảm chi phí",
            "Học thêm công cụ mới trong 30 ngày rồi mới bắt đầu"
          ],
          ans: 1,
          exp: "Câu trả lời tốt thể hiện: hiểu nghiệp vụ trước khi làm, ưu tiên theo giá trị và rủi ro, thắng nhanh (quick win) có đo lường, và tài liệu hóa để người khác vận hành được. Tự động hóa là để giải phóng con người khỏi việc lặp, không phải để thay thế ồ ạt."
        }
      ]
    }
  ]
};
