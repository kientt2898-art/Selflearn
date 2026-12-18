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
      summary: "Vẽ luồng tự động trước khi dựng: sự kiện khởi động, bước AI, hành động, và khi nào không cần AI.",
      xp: 100,
      sections: [
        {
          h: "Ba phần của một workflow",
          html: "<ul><li><b>Trigger (sự kiện khởi động):</b> điều làm workflow bắt đầu chạy: khách gửi form, có email mới, đến 8:00 sáng (Schedule Trigger).</li>\n<li><b>Xử lý:</b> lọc, đổi định dạng, gọi AI để tóm tắt, phân loại hoặc viết nháp.</li>\n<li><b>Action (hành động):</b> kết quả đi đâu: ghi vào Google Sheets, gửi tin nhắn cho nhóm, tạo việc trong CRM.</li></ul>\n<p>Trước khi mở n8n hay Make, vẽ quy trình hiện tại trên giấy: ai làm gì, đầu vào và đầu ra mỗi bước, mất bao lâu, chỗ nào hay sai. Sau đó mới chọn bước đáng tự động hoá.</p>"
        },
        {
          h: "Thiết kế cho rẻ và đúng",
          html: "<ul><li><b>Chỉ xử lý dữ liệu mới:</b> dùng trigger \"dòng mới\" hoặc lọc các dòng chưa có nhãn. Đọc lại toàn bộ bảng mỗi phút sẽ làm chi phí AI tăng vọt.</li>\n<li><b>Quy tắc rõ ràng thì không cần AI:</b> \"đơn trên 5 triệu thì báo quản lý\" dùng node điều kiện (IF, Filter, Router) rẻ, nhanh và chính xác hơn.</li>\n<li>Hẹn giờ thì đặt đúng múi giờ <b>Asia/Ho_Chi_Minh</b>, nếu không workflow sẽ chạy lệch 7 tiếng.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Kinh doanh",
          q: "Mỗi khi có khách điền form đăng ký tư vấn trên website, anh muốn hệ thống tự tóm tắt nhu cầu và nhắn vào nhóm chat của đội sale. Trong workflow này, đâu là Trigger, đâu là Action?",
          options: [
            "Trigger: tin nhắn gửi vào nhóm chat của sale; Action: khách điền form trên website; bước AI đứng cuối để tóm tắt",
            "Trigger: khách gửi form (sự kiện khởi động); bước AI: tóm tắt nhu cầu; Action: gửi tin vào nhóm chat của sale",
            "Trigger: bước AI tóm tắt nhu cầu, vì đây là lúc dữ liệu được tạo ra; Action: website lưu form vào cơ sở dữ liệu",
            "Cả form và tin nhắn đều là Trigger vì đều là sự kiện; bước AI tóm tắt mới là Action duy nhất của workflow"
          ],
          ans: 1,
          exp: "Trigger là sự kiện khởi động luồng (form mới, email mới, đến giờ hẹn). Action là việc hệ thống làm ra bên ngoài (gửi tin, ghi Sheets, tạo task). Bước AI nằm giữa để đọc hiểu, phân loại hoặc viết nội dung."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Trước khi mở n8n hay Make để dựng workflow, em làm gì đầu tiên?'",
          options: [
            "Kéo thả thử thật nhiều node trên n8n hay Make để hiểu công cụ làm được gì, rồi mới nghĩ xem áp dụng vào việc nào của công ty",
            "Đăng ký gói trả phí cao nhất để không bị giới hạn số lượt chạy, tránh workflow dừng giữa chừng khi đang thử",
            "Vẽ quy trình hiện tại: ai làm gì, đầu vào và đầu ra mỗi bước, mất bao lâu, chỗ nào hay sai; rồi chọn bước đáng tự động",
            "Nhờ AI viết sẵn toàn bộ workflow dạng file JSON để nhập vào công cụ, sau đó chạy thử và sửa lỗi dần"
          ],
          ans: 2,
          exp: "Tự động hóa một quy trình lộn xộn chỉ tạo ra sự lộn xộn nhanh hơn. Vẽ luồng (process mapping) giúp bạn chọn đúng bước lặp lại, tốn thời gian, ít cần phán đoán để tự động hóa trước."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Thiết kế luồng",
          q: "Bạn Tú thiết kế workflow: [Trigger: Mỗi 1 phút] → [Đọc toàn bộ 5.000 dòng Google Sheets] → [Gửi từng dòng cho AI phân loại] → [Ghi đè lại Sheets]. Sau 1 ngày, chi phí AI tăng vọt. Lỗi thiết kế chính là gì?",
          options: [
            "Mỗi phút lại xử lý lại cả 5.000 dòng cũ; nên dùng trigger theo dòng mới hoặc lọc dòng chưa có nhãn, và giãn tần suất chạy",
            "Google Sheets chỉ đọc ổn định tối đa khoảng 1.000 dòng mỗi lần, nên workflow bị lỗi và tự chạy lại nhiều lần",
            "Tần suất 1 phút vẫn còn chậm khiến dữ liệu dồn lại; nên chạy mỗi 30 giây để mỗi lần xử lý ít dòng hơn",
            "Prompt phân loại quá ngắn nên AI phải suy nghĩ lâu và tốn nhiều token; viết prompt dài, chi tiết hơn sẽ rẻ hơn"
          ],
          ans: 0,
          exp: "Chi phí AI tính theo lượng dữ liệu (token) gửi đi. Xử lý lặp dữ liệu đã xong là lỗi tốn kém phổ biến nhất. Luôn có cột trạng thái (ví dụ: 'Đã xử lý') và chỉ đưa dữ liệu mới vào luồng."
        },
        {
          type: "scenario",
          role: "Chủ shop online",
          q: "Chị muốn mỗi sáng 8h nhận một email tổng hợp đơn hàng hôm qua kèm nhận xét ngắn do AI viết. Loại Trigger nào phù hợp?",
          options: [
            "Webhook do hệ thống bán hàng gửi sang mỗi khi có đơn, để email tổng hợp luôn cập nhật ngay lập tức",
            "Trigger thủ công (Manual): mỗi sáng nhân viên mở công cụ và bấm chạy để chủ động kiểm soát",
            "Trigger 'có đơn hàng mới', để mỗi đơn mới đều được AI nhận xét và gửi email riêng cho chị",
            "Schedule Trigger (hẹn giờ) chạy lúc 8:00 hằng ngày, đặt đúng múi giờ Asia/Ho_Chi_Minh"
          ],
          ans: 3,
          exp: "Báo cáo định kỳ dùng Schedule/Cron trigger. Lỗi hay gặp: quên chỉnh múi giờ nên workflow chạy lúc 8h giờ UTC, tức 15h giờ Việt Nam."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Khi nào KHÔNG cần dùng AI trong một workflow tự động?' Câu trả lời nào đúng?",
          options: [
            "Khi quy tắc rõ ràng, cố định (đơn > 5 triệu thì báo quản lý); dùng node điều kiện IF/Filter rẻ, nhanh và chính xác hơn",
            "Khi dữ liệu đầu vào là tiếng Việt, vì các mô hình AI hiện nay vẫn hiểu tiếng Việt kém hơn quy tắc viết sẵn cho mọi trường hợp",
            "Khi workflow chạy ít, dưới 100 lần mỗi ngày; chỉ nên thêm AI khi khối lượng đủ lớn để bù chi phí cài đặt",
            "Khi workflow chạy ban đêm không có người theo dõi, vì AI dễ lỗi và cần người giám sát trực tiếp"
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
      summary: "Đọc được JSON, hiểu API, Webhook và các mã lỗi thường gặp khi nối các hệ thống với nhau.",
      xp: 100,
      sections: [
        {
          h: "JSON và cách lấy dữ liệu lồng nhau",
          html: "<p>JSON là cách các hệ thống gửi dữ liệu cho nhau: các cặp <b>\"khoá\": giá trị</b> nằm trong ngoặc nhọn. Quy tắc dễ sai: khoá và chữ phải nằm trong ngoặc kép, số không cần, <b>không có dấu phẩy sau phần tử cuối</b>.</p>\n<p>Dữ liệu lồng nhau đọc theo đường dẫn từ ngoài vào trong. Ví dụ với {\"order\": {\"customer\": {\"city\": \"Đà Nẵng\"}}}, thành phố là <b>order.customer.city</b>. Danh sách (ngoặc vuông) lấy theo vị trí: items[0] là phần tử đầu tiên.</p>"
        },
        {
          h: "API, Webhook và mã trạng thái",
          html: "<ul><li><b>API:</b> \"cửa\" để phần mềm này gọi phần mềm kia lấy hoặc gửi dữ liệu, thường cần khoá (API key, token) trong header Authorization.</li>\n<li><b>Polling:</b> mình hỏi định kỳ \"có gì mới không?\". <b>Webhook:</b> hệ thống nguồn tự gửi dữ liệu đến URL của mình ngay khi có sự kiện, nhanh và tiết kiệm lượt gọi.</li>\n<li><b>Mã thường gặp:</b> 200 thành công; 400 dữ liệu gửi sai; 401 sai hoặc hết hạn khoá; 404 sai địa chỉ; 429 gọi quá nhiều; 500 lỗi phía máy chủ.</li>\n<li>Webhook phải có xác thực (secret key trong header hoặc chữ ký HMAC) để người ngoài không gửi dữ liệu giả vào.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi JSON",
          q: "Đoạn JSON sau bị node báo lỗi 'Invalid JSON': {\"ten\": \"Nguyễn Văn An\", \"sdt\": \"0901234567\", \"don_hang\": 3,} . Lỗi ở đâu?",
          options: [
            "Tên 'Nguyễn Văn An' có dấu tiếng Việt; JSON chỉ chấp nhận ký tự không dấu nên phải bỏ dấu trước khi gửi",
            "Có dấu phẩy thừa sau phần tử cuối (3,}); JSON chuẩn không cho phép dấu phẩy ở cuối danh sách",
            "Số điện thoại là số nên phải bỏ ngoặc kép, viết 0901234567 thay vì \"0901234567\"",
            "Khoá như \"ten\", \"sdt\" phải viết không có ngoặc kép, chỉ giá trị dạng chữ mới cần ngoặc kép"
          ],
          ans: 1,
          exp: "Dấu phẩy thừa (trailing comma) là lỗi JSON phổ biến nhất. Số điện thoại nên để dạng chuỗi để không mất số 0 ở đầu. JSON hỗ trợ tiếng Việt (UTF-8) bình thường."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Webhook khác gì so với gọi API định kỳ (polling)?'",
          options: [
            "Webhook là gọi API theo lịch cố định, còn polling là gọi API khi người dùng bấm nút trên giao diện để lấy dữ liệu",
            "Webhook chỉ dùng cho email và tin nhắn, còn polling dùng cho mọi loại dữ liệu khác như đơn hàng, khách hàng, kho hàng",
            "Polling: hệ thống mình hỏi liên tục 'có gì mới không?'; Webhook: hệ thống nguồn tự gửi dữ liệu đến URL của mình khi có sự kiện",
            "Webhook chậm hơn polling vì phải chờ hệ thống nguồn gửi sang, nên polling được dùng cho việc cần nhanh ngay lập tức"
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
            "order.items[0].city",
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
            "Máy chủ CRM đang quá tải nên tạm thời từ chối mọi yêu cầu",
            "Gửi quá nhiều yêu cầu trong một phút nên bị CRM chặn tạm thời",
            "Dữ liệu gửi lên thiếu trường bắt buộc nên CRM không chấp nhận"
          ],
          ans: 0,
          exp: "Nhớ nhanh mã HTTP: 200 thành công; 400 dữ liệu gửi sai; 401 chưa xác thực (sai/thiếu key); 403 không có quyền; 404 sai đường dẫn; 429 gọi quá nhiều; 5xx lỗi phía máy chủ."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm IT",
          q: "Bạn dựng một Webhook URL để nhận đơn hàng từ website. Anh lo người ngoài biết URL sẽ gửi đơn giả vào. Biện pháp đúng là gì?",
          options: [
            "Đặt URL thật dài và ngẫu nhiên để không ai đoán được; như vậy là đủ an toàn, không cần thêm bước xác thực nào",
            "Chỉ cho phép webhook nhận dữ liệu trong giờ hành chính, ngoài giờ thì tự động tắt để tránh đơn giả",
            "Bật xác thực cho webhook (header có secret key hoặc kiểm tra chữ ký HMAC), từ chối request sai, không công khai URL",
            "Đổi URL webhook mỗi ngày bằng tay và gửi URL mới cho bộ phận làm website cập nhật lại"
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
      summary: "Dùng AI phân loại email, chấm điểm khách tiềm năng và ghi vào bảng tính sao cho kết quả ổn định, không trùng.",
      xp: 120,
      sections: [
        {
          h: "Bắt AI trả lời đúng khuôn",
          html: "<p>Bước sau trong workflow là máy đọc, không phải người đọc. Vì vậy prompt cho node AI phải:</p>\n<ul><li>Cho <b>danh sách nhãn cố định</b> (KHIEU_NAI, HOI_GIA, DOI_TRA, KHAC) và quy tắc khi không chắc (\"chọn KHAC\").</li>\n<li>Yêu cầu <b>chỉ trả về JSON</b>, ví dụ {\"nhan\": \"...\", \"do_tin_cay\": 0.9}. Bật chế độ đầu ra có cấu trúc (Structured Output) nếu công cụ có.</li>\n<li>Kèm 1–2 ví dụ cho mỗi nhãn, và thêm nhánh xử lý khi đọc JSON bị lỗi.</li></ul>"
        },
        {
          h: "Chấm điểm lead, chống trùng và đo chất lượng",
          html: "<ul><li><b>Chấm điểm khách tiềm năng (lead):</b> trường có cấu trúc (ngân sách, quy mô, thời điểm) tính bằng quy tắc cứng; AI chỉ đọc phần chữ tự do để cộng trừ điểm, và ghi lại lý do.</li>\n<li><b>Chống trùng:</b> trước khi ghi, tìm theo khoá định danh (email, số điện thoại đã chuẩn hoá). Có rồi thì cập nhật dòng cũ (Upsert), chưa có mới thêm.</li>\n<li><b>Đo chất lượng:</b> mỗi tuần lấy mẫu 50–100 bản ghi cho người kiểm tra, đo tỷ lệ đúng, theo dõi tỷ lệ rơi vào KHAC và chi phí AI trên mỗi email.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Chăm sóc khách hàng",
          q: "Mỗi ngày hộp thư hỗ trợ nhận 200 email. Chị muốn AI phân loại thành: Khiếu nại, Hỏi giá, Đổi trả, Khác, rồi ghi vào Google Sheets. Cách viết yêu cầu cho node AI nào giúp kết quả ổn định nhất?",
          options: [
            "'Đọc email này và cho biết nó thuộc loại gì, giải thích ngắn gọn lý do để nhân viên hiểu và kiểm tra lại' trước khi ghi vào bảng",
            "'Phân loại vào đúng 1 trong 4 nhãn KHIEU_NAI, HOI_GIA, DOI_TRA, KHAC; chỉ trả JSON {\"nhan\", \"do_tin_cay\"}; không chắc thì chọn KHAC' kèm ví dụ",
            "'Hãy phân loại email này thật chính xác và chọn đúng nhãn, vì kết quả sẽ được ghi vào Google Sheets của bộ phận chăm sóc khách hàng'",
            "'Tự đặt nhãn phù hợp nhất cho từng email', để AI tạo ra các nhóm sát với nội dung thực tế của hộp thư thay vì 4 nhãn cố định"
          ],
          ans: 1,
          exp: "Muốn ghi vào Sheets ổn định thì đầu ra phải có cấu trúc: danh sách nhãn đóng, định dạng JSON cố định, có lựa chọn dự phòng (KHAC). Nhiều nền tảng còn hỗ trợ 'Structured Output' để ép đúng định dạng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Workflow",
          q: "Node AI trả về: 'Dạ, email này thuộc nhóm {\"nhan\": \"HOI_GIA\"} ạ!'. Node tiếp theo (Parse JSON) bị lỗi và workflow dừng. Cách khắc phục chuẩn nhất?",
          options: [
            "Xoá node Parse JSON và ghi thẳng câu trả lời của AI vào Sheets, nhân viên sẽ tự đọc nhãn trong câu",
            "Hạ độ sáng tạo (temperature) xuống 0 là đủ, vì câu thừa chữ chỉ xuất hiện khi AI được để sáng tạo",
            "Thêm bước tự chạy lại workflow tối đa 5 lần khi lỗi, vì thường đến lần thứ 2–3 AI sẽ trả đúng định dạng như yêu cầu",
            "Bật đầu ra JSON/Structured Output (hoặc Output Parser), dặn 'chỉ trả JSON', và thêm nhánh xử lý khi parse lỗi"
          ],
          ans: 3,
          exp: "LLM hay 'nói thêm' quanh JSON. Phòng thủ nhiều lớp: ép định dạng ở cấu hình, ràng buộc trong prompt, và luôn có nhánh xử lý lỗi (ví dụ: gán nhãn CAN_KIEM_TRA để người xem lại) thay vì để cả luồng dừng."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm Sale B2B",
          q: "Anh muốn AI chấm điểm lead (0–100) từ form đăng ký để ưu tiên gọi trước. Dữ liệu gồm: quy mô công ty, ngân sách, thời điểm cần mua, nội dung nhu cầu. Thiết kế nào hợp lý?",
          options: [
            "Quy tắc cứng cho trường có cấu trúc (ngân sách, quy mô, thời điểm) để tính điểm nền; AI chỉ đọc phần nhu cầu và ghi lý do",
            "Đưa cả 4 trường cho AI tự chấm theo cảm nhận, vì AI đọc được cả ngữ cảnh nên chấm sát thực tế hơn quy tắc cứng do người viết",
            "Tính điểm hoàn toàn bằng quy tắc cứng, bỏ qua phần nội dung nhu cầu vì chữ tự do không đo lường được một cách khách quan",
            "Chấm theo độ dài nội dung nhu cầu khách viết, vì khách viết càng dài thường càng có nhu cầu mua thật"
          ],
          ans: 0,
          exp: "Kết hợp quy tắc (minh bạch, ổn định) với AI (hiểu ngôn ngữ) cho kết quả đáng tin. Luôn lưu 'lý do' để đội sale hiểu và phản hồi khi điểm chưa hợp lý, rồi chỉnh tiêu chí."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Dữ liệu Sheets",
          q: "Workflow ghi lead vào Google Sheets bị trùng: cùng một khách xuất hiện 3–4 dòng do khách bấm gửi form nhiều lần. Cách xử lý đúng?",
          options: [
            "Để nguyên, cuối tháng lọc và xoá tay các dòng trùng, vì kiểm tra trước mỗi lần ghi làm workflow chạy chậm",
            "Trước khi ghi, tìm theo email hoặc số điện thoại đã chuẩn hoá; có rồi thì cập nhật dòng cũ (Upsert), chưa có mới thêm",
            "Giới hạn form chỉ nhận 1 lần gửi mỗi giờ cho toàn bộ website để khách không bấm gửi nhiều lần",
            "Thêm bước nhờ AI đọc lại toàn bộ Sheets mỗi tối để đoán và gộp những dòng có vẻ là cùng một khách"
          ],
          ans: 1,
          exp: "Upsert theo khóa duy nhất (unique key) là kỹ năng nền tảng khi đồng bộ dữ liệu. Nhớ chuẩn hóa trước khi so sánh: '0901 234 567', '+84901234567' và '0901234567' là cùng một số."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Làm sao em biết workflow phân loại email bằng AI đang hoạt động tốt sau khi chạy 1 tháng?'",
          options: [
            "Workflow không báo lỗi đỏ nào trong suốt 1 tháng nghĩa là AI đã phân loại đúng, không cần kiểm tra thêm về chất lượng",
            "Nhờ chính AI đọc lại các email đã phân loại và tự đánh giá tỷ lệ đúng của mình theo từng nhãn",
            "Lấy mẫu ngẫu nhiên 50–100 email mỗi tuần cho người kiểm tra để đo tỷ lệ đúng; theo dõi tỷ lệ rơi vào KHAC và chi phí",
            "Đếm tổng số email đã xử lý mỗi ngày; số càng tăng chứng tỏ workflow càng hoạt động hiệu quả"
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
      summary: "Đặt chốt duyệt của con người ở chỗ rủi ro cao và thiết kế workflow không mất dữ liệu khi gặp lỗi.",
      xp: 120,
      sections: [
        {
          h: "Human-in-the-loop: người duyệt ở đúng chỗ",
          html: "<p>Không phải bước nào cũng cần người duyệt. Đặt chốt duyệt ở nơi sai một lần là thiệt hại lớn: email gửi khách, chuyển tiền, nội dung đăng công khai.</p>\n<ul><li>AI soạn nháp, gửi vào kênh duyệt có nút <b>Duyệt / Sửa / Từ chối</b>, chỉ gửi đi sau khi có người bấm Duyệt.</li>\n<li>Các ca nhạy cảm (hoàn tiền, pháp lý, báo chí) luôn chuyển cấp quản lý.</li>\n<li>Chuyển tiền: AI chỉ trích xuất và đối chiếu với đơn đặt hàng (PO); lệnh chuyển luôn do người có thẩm quyền duyệt.</li></ul>"
        },
        {
          h: "Xử lý lỗi và giám sát",
          html: "<ul><li><b>Thử lại (Retry)</b> với thời gian chờ tăng dần khi gặp lỗi tạm thời như 429; sau N lần vẫn lỗi thì đưa vào danh sách chờ và báo người phụ trách. Không để dữ liệu biến mất.</li>\n<li><b>Idempotency (tính lũy đẳng):</b> chạy lại cùng một sự kiện vẫn ra cùng kết quả, không gửi 2 email, không tạo 2 hoá đơn.</li>\n<li><b>Giám sát:</b> có Error Workflow gửi cảnh báo khi lỗi, và kiểm tra \"hôm nay đã chạy thành công chưa\". Token hết hạn là lỗi rất hay gặp.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Giám đốc Dịch vụ khách hàng",
          q: "Workflow dùng AI soạn sẵn email trả lời khiếu nại. Sếp lo AI gửi nhầm nội dung nhạy cảm. Thiết kế Human-in-the-loop nào phù hợp?",
          options: [
            "Để AI gửi thẳng cho khách để phản hồi nhanh, mỗi cuối tuần quản lý đọc lại các email đã gửi để rút kinh nghiệm",
            "Tạm tắt workflow cho đến khi có mô hình AI đủ chính xác, vì Human-in-the-loop làm mất ý nghĩa tự động hoá",
            "Cho AI tự gửi các email ngắn dưới 100 chữ, còn email dài hơn thì chuyển nhân viên viết tay từ đầu",
            "AI soạn nháp → gửi vào kênh duyệt có nút Duyệt/Sửa/Từ chối → chỉ gửi khách khi nhân viên duyệt; ca nhạy cảm chuyển quản lý"
          ],
          ans: 3,
          exp: "Human-in-the-loop (HITL) là chốt chặn có người duyệt ở những bước có rủi ro cao hoặc không thể hoàn tác (gửi ra ngoài, thanh toán, xóa dữ liệu). n8n và Make đều có cơ chế chờ phản hồi/phê duyệt trước khi chạy tiếp."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Xử lý lỗi",
          q: "Workflow đồng bộ đơn hàng gọi API kho bị lỗi 429 Too Many Requests lúc cao điểm, và đơn đó bị mất luôn. Thiết kế đúng nên là gì?",
          options: [
            "Bật thử lại (Retry) giãn thời gian tăng dần, giới hạn tốc độ gọi, đưa đơn lỗi sau N lần vào hàng chờ kèm cảnh báo",
            "Bỏ qua lỗi 429 vì đó là lỗi tạm thời của kho; đơn bị mất sẽ được kho tự đồng bộ lại vào cuối ngày",
            "Cho workflow gọi lại API ngay lập tức, liên tục không nghỉ cho đến khi thành công để đơn không bị mất",
            "Tắt workflow trong giờ cao điểm và cho nhân viên nhập đơn tay, đến tối bật lại để đồng bộ phần còn lại vào hệ thống"
          ],
          ans: 0,
          exp: "429 nghĩa là đang gọi quá nhanh. Gọi dồn dập chỉ làm tệ hơn. Chuẩn chung: retry có backoff + hàng chờ lỗi (dead-letter) + cảnh báo. Nguyên tắc vàng: không bao giờ để dữ liệu mất trong im lặng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Idempotency (tính lũy đẳng) trong workflow nghĩa là gì và tại sao quan trọng?'",
          options: [
            "Là chạy workflow nhiều lần liên tiếp để chắc chắn mọi dữ liệu đều đã được xử lý, không bỏ sót sự kiện nào",
            "Là chạy lại cùng một sự kiện nhiều lần vẫn ra cùng kết quả, không tạo trùng; quan trọng khi retry hoặc webhook gửi lặp",
            "Là tên chế độ trong n8n giúp workflow tự khởi động lại khi máy chủ bị tắt đột ngột giữa chừng",
            "Là workflow chỉ chạy đúng một lần duy nhất rồi tự tắt, dùng cho các tác vụ nhập dữ liệu ban đầu"
          ],
          ans: 1,
          exp: "Webhook có thể được gửi lại nhiều lần và retry có thể chạy lại một bước đã thành công một nửa. Cách làm: lưu mã sự kiện/mã đơn đã xử lý và kiểm tra trước khi thực hiện Action."
        },
        {
          type: "scenario",
          role: "Kế toán trưởng",
          q: "Bạn đề xuất workflow: AI đọc hóa đơn PDF của nhà cung cấp, trích số tiền và tự tạo lệnh chuyển khoản. Chị hỏi cần chốt chặn gì?",
          options: [
            "Không cần chốt chặn vì AI đọc PDF rất chính xác; chỉ cần lưu lại file hoá đơn để đối chiếu khi có sự cố sau này",
            "Cuối mỗi quý kế toán đối chiếu lại toàn bộ lệnh chuyển khoản với hoá đơn để phát hiện sai sót nếu có và báo cáo lãnh đạo kịp thời",
            "AI chỉ trích xuất, đối chiếu với đơn đặt hàng (PO); sai lệch thì đánh dấu cho người kiểm tra; lệnh chuyển luôn do người duyệt",
            "Cho AI tự duyệt các lệnh dưới 1 tỷ, chỉ những lệnh từ 1 tỷ trở lên mới cần kế toán trưởng duyệt trước khi chuyển tiền"
          ],
          ans: 2,
          exp: "Thanh toán là hành động không thể hoàn tác, nên luôn có người duyệt. AI rất hữu ích ở khâu trích xuất và đối chiếu 3 bên (PO, phiếu nhập kho, hóa đơn), giúp kế toán chỉ cần xem các trường hợp bị đánh dấu."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Giám sát",
          q: "Workflow gửi báo cáo hằng ngày đã ngừng chạy 2 tuần vì token kết nối Google hết hạn, nhưng không ai biết cho đến khi sếp hỏi. Thiếu sót chính là gì?",
          options: [
            "Dùng dịch vụ của bên thứ ba nên phụ thuộc vào token; lẽ ra phải tự xây hệ thống gửi báo cáo riêng",
            "Báo cáo hằng ngày quá dày nên không ai để ý; chuyển sang hằng tuần thì sẽ phát hiện sớm hơn",
            "Token được tạo bằng tài khoản cá nhân; chỉ cần đổi sang tài khoản chung là sẽ không bao giờ hết hạn",
            "Thiếu giám sát và cảnh báo: không có Error Workflow báo khi lỗi, không kiểm tra 'hôm nay đã chạy thành công chưa'"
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
      summary: "Trả lời phỏng vấn vị trí vận hành tự động hoá bằng kết quả đo được, tư duy chi phí và bảo mật.",
      xp: 150,
      sections: [
        {
          h: "Kể dự án theo STAR",
          html: "<p>Nhà tuyển dụng muốn nghe <b>kết quả đo được</b>, không phải danh sách công cụ. Kể theo STAR:</p>\n<ul><li><b>S (Situation) Bối cảnh:</b> đội chăm sóc khách hàng mất 3 giờ mỗi ngày phân loại email.</li>\n<li><b>T (Task) Nhiệm vụ:</b> giảm thời gian mà vẫn không gửi nhầm cho khách.</li>\n<li><b>A (Action) Hành động:</b> luồng email → AI phân loại → bảng tính → cảnh báo, có bước duyệt.</li>\n<li><b>R (Result) Kết quả:</b> còn 30 phút mỗi ngày, đúng 92% trên mẫu 100 email.</li></ul>"
        },
        {
          h: "Chi phí, công cụ và bảo mật",
          html: "<ul><li><b>Chi phí AI tăng bất thường:</b> xem nhật ký sử dụng theo workflow, theo ngày trước khi sửa; thường do vòng lặp, xử lý lặp dữ liệu cũ hoặc prompt quá dài.</li>\n<li><b>Chọn công cụ:</b> Make là dịch vụ đám mây, dễ bắt đầu, tính phí theo lượt; n8n tự cài được trên máy chủ công ty, kiểm soát dữ liệu tốt và chèn code linh hoạt.</li>\n<li><b>Khoá bí mật</b> (API key) để trong mục Credentials được mã hoá, không dán vào node hay file chia sẻ. Lỡ lộ thì thu hồi và tạo khoá mới ngay.</li>\n<li><b>30 ngày đầu:</b> tìm hiểu quy trình, làm thử 1–2 việc lợi ích cao và rủi ro thấp, đo kết quả rồi mới mở rộng.</li></ul>"
        }
      ],
      questions: [
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn AI Ops",
          q: "Nhà tuyển dụng hỏi: 'Hãy kể một quy trình em đã tự động hóa.' Cách trả lời nào ghi điểm nhất?",
          options: [
            "Liệt kê thật nhiều công cụ đã dùng (n8n, Make, các nền tảng AI) để cho thấy mình có kinh nghiệm rộng về tự động hoá",
            "Kể theo STAR: bối cảnh (CSKH mất 3 giờ/ngày), nhiệm vụ, hành động (luồng có bước duyệt), kết quả đo được (còn 30 phút/ngày)",
            "Mô tả chi tiết từng node, từng dòng cấu hình trong workflow để chứng minh mình hiểu sâu về kỹ thuật và từng tích hợp với hệ thống",
            "Nói rằng mình đã tự động hoá rất nhiều việc ở công ty cũ, giúp tiết kiệm nhiều thời gian cho mọi người trong nhóm"
          ],
          ans: 1,
          exp: "Nhà tuyển dụng AI Ops muốn thấy: hiểu vấn đề nghiệp vụ, thiết kế có kiểm soát rủi ro và kết quả đo được bằng con số. Người mới chưa có kinh nghiệm đi làm có thể dùng dự án cá nhân, nhưng vẫn kể theo STAR và có số liệu."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Vận hành (vòng phỏng vấn tình huống)",
          q: "Chi phí API AI của công ty tăng gấp 3 trong tháng này. Bạn được giao tìm nguyên nhân và tối ưu. Bước đầu tiên hợp lý nhất?",
          options: [
            "Tắt hết các workflow có dùng AI cho đến khi tìm ra nguyên nhân, để chi phí không tăng thêm trong tháng",
            "Chuyển toàn bộ workflow sang mô hình AI rẻ nhất ngay lập tức, rồi theo dõi chất lượng đầu ra sau",
            "Xem nhật ký sử dụng theo workflow, theo ngày để tìm bất thường (vòng lặp, xử lý lặp, prompt dài), rồi mới tối ưu",
            "Đề xuất xin thêm ngân sách vì chi phí tăng cho thấy công ty đang dùng AI nhiều và hiệu quả hơn trong công việc"
          ],
          ans: 2,
          exp: "Đo trước, tối ưu sau. Phần lớn chi phí đột biến đến từ một vài nguyên nhân cụ thể (vòng lặp lỗi, xử lý lại dữ liệu cũ). Chọn mô hình theo độ khó công việc (model routing) là kỹ năng AI Ops quan trọng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn AI Ops",
          q: "Phỏng vấn viên hỏi: 'n8n và Make khác nhau thế nào, khi nào em chọn cái nào?' Câu trả lời nào cân bằng và chính xác nhất?",
          options: [
            "Make luôn tốt hơn n8n vì là dịch vụ đám mây, không phải lo cài đặt, bảo trì và bảo mật máy chủ cho đội",
            "n8n chỉ dành cho lập trình viên vì phải viết code, còn Make dành cho người không biết code như marketing hay vận hành",
            "Hai công cụ có chức năng gần như giống hệt nhau, nên chọn theo giao diện mà đội thấy dễ nhìn và dễ dùng hơn, không cần xét thêm yếu tố bảo mật hay chi phí nào khác",
            "Make: đám mây, dễ bắt đầu, tính phí theo lượt; n8n: tự cài được, kiểm soát dữ liệu, chèn code linh hoạt. Chọn theo bảo mật, khối lượng, năng lực đội"
          ],
          ans: 3,
          exp: "Không có công cụ 'tốt nhất', chỉ có công cụ phù hợp. Với dữ liệu nhạy cảm (khách hàng, tài chính), khả năng self-host là điểm cộng lớn. Với đội không có kỹ thuật, dịch vụ đám mây giúp triển khai nhanh hơn."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Bảo mật Workflow",
          q: "Khi review workflow của đồng nghiệp, bạn thấy API key của dịch vụ AI được dán thẳng vào nội dung node HTTP Request, và file workflow được chia sẻ lên nhóm chat chung để mọi người tham khảo. Vấn đề và cách sửa?",
          options: [
            "Lộ khoá bí mật cho ai xem file: thu hồi, tạo key mới, chuyển vào mục Credentials được mã hoá, kiểm tra file trước khi chia sẻ",
            "Không sao vì nhóm chat chỉ có người trong công ty; chỉ cần nhắc mọi người không chia sẻ file ra ngoài hoặc lên mạng",
            "Chỉ cần xoá file trong nhóm chat và gửi lại bản đã che key bằng dấu *** là đủ an toàn cho các thành viên",
            "Đổi tên node HTTP Request thành tên khó đoán để người xem không biết key nằm ở node nào"
          ],
          ans: 0,
          exp: "Key bị lộ có thể bị lạm dụng, làm phát sinh chi phí hoặc truy cập trái phép dữ liệu. Khi file workflow được xuất ra, Credentials không đi kèm, còn key dán cứng trong node thì có. Đây là lỗi bảo mật kinh điển."
        },
        {
          type: "scenario",
          role: "CEO công ty khởi nghiệp (vòng cuối)",
          q: "CEO hỏi: 'Nếu vào công ty, 30 ngày đầu em sẽ làm gì với mảng tự động hóa?' Câu trả lời nào thuyết phục nhất?",
          options: [
            "Tuần đầu tự động hoá ngay toàn bộ quy trình của tất cả phòng ban để nhanh chóng tạo ra kết quả thấy được cho ban lãnh đạo",
            "Tuần 1–2: phỏng vấn các phòng, vẽ quy trình, đo việc lặp lại; tuần 3: làm thử 1–2 quy trình lợi ích cao; tuần 4: đo và viết tài liệu",
            "Rà soát các vị trí có thể thay bằng AI để đề xuất cắt giảm nhân sự, giúp công ty tiết kiệm chi phí ngay trong quý đầu tiên tôi làm việc",
            "Dành 30 ngày đầu học thêm các công cụ mới nhất trên thị trường để chọn được nền tảng tốt nhất rồi mới bắt đầu cho công ty"
          ],
          ans: 1,
          exp: "Câu trả lời tốt thể hiện: hiểu nghiệp vụ trước khi làm, ưu tiên theo giá trị và rủi ro, thắng nhanh (quick win) có đo lường, và tài liệu hóa để người khác vận hành được. Tự động hóa là để giải phóng con người khỏi việc lặp, không phải để thay thế ồ ạt."
        }
      ]
    }
  ],
  tagName: "AI Tự Động Hóa"
};
