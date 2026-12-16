window.AI_LITERACY_DATA = {
  id: "ai-literacy",
  category: "AI & Tự động hóa",
  title: "AI Thực Chiến Công Sở",
  subtitle: "Viết Prompt chuẩn, kiểm chứng thông tin & bảo mật dữ liệu",
  color: "#3b82f6",
  lessons: [
    {
      id: "ail-1",
      level: "Cơ bản (Fresher)",
      title: "Cấu trúc Prompt chuẩn",
      xp: 100,
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Marketing",
          q: "Chị nhờ em dùng AI viết bài đăng Facebook giới thiệu khóa học Excel cho dân văn phòng. Em gõ 'Viết bài quảng cáo khóa học Excel' và nhận về một đoạn văn chung chung. Cách viết lại prompt nào hiệu quả nhất?",
          options: [
            "Thêm vai trò, bối cảnh, đối tượng, yêu cầu định dạng: 'Bạn là copywriter. Viết bài Facebook 150 chữ cho nhân viên văn phòng 25–35 tuổi tại TP.HCM, giọng thân thiện, có 3 lợi ích chính, kết thúc bằng lời kêu gọi đăng ký'",
            "Viết lại y hệt câu cũ nhưng thêm chữ 'thật hay' và 'chuyên nghiệp'",
            "Bấm tạo lại (Regenerate) 10 lần rồi chọn bản dài nhất",
            "Chuyển sang dùng tiếng Anh vì AI chỉ hiểu tiếng Anh"
          ],
          ans: 0,
          exp: "Prompt hiệu quả thường có đủ 4–5 thành phần: Vai trò (Role), Bối cảnh (Context), Nhiệm vụ (Task), Ràng buộc/Đối tượng (Constraints/Audience) và Định dạng đầu ra (Format). Thêm từ 'thật hay' không cho AI thêm thông tin nào để làm tốt hơn."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Few-shot prompting là gì và khi nào em dùng nó?' Câu trả lời nào chuẩn nhất?",
          options: [
            "Là chỉ hỏi AI thật ít câu để tiết kiệm chi phí",
            "Là đưa vào prompt vài ví dụ mẫu (đầu vào → đầu ra mong muốn) để AI bắt chước đúng giọng văn hoặc định dạng, dùng khi cần kết quả đồng nhất như phân loại phản hồi hay viết mô tả sản phẩm theo khuôn",
            "Là tắt bớt tính năng của AI để chạy nhanh hơn",
            "Là cách gọi khác của việc dịch prompt sang nhiều ngôn ngữ"
          ],
          ans: 1,
          exp: "Few-shot = cho AI xem 2–5 ví dụ mẫu trước khi giao việc. Đây là kỹ thuật đơn giản nhưng giúp đầu ra đồng nhất hơn rất nhiều so với zero-shot (không có ví dụ)."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Prompt",
          q: "Prompt sau cho ra kết quả lộn xộn: 'Tóm tắt biên bản họp này, ngắn gọn nhưng đầy đủ chi tiết, viết dạng bảng nhưng cũng viết thành đoạn văn để dễ đọc.' Lỗi chính là gì?",
          options: [
            "Prompt quá ngắn nên AI không hiểu",
            "Không dùng chữ in hoa để nhấn mạnh",
            "Yêu cầu mâu thuẫn nhau: 'ngắn gọn' với 'đầy đủ chi tiết', 'dạng bảng' với 'thành đoạn văn' khiến AI không biết ưu tiên cái nào",
            "Thiếu lời cảm ơn ở cuối prompt"
          ],
          ans: 2,
          exp: "Ràng buộc mâu thuẫn là lỗi phổ biến nhất. Hãy chọn rõ một định dạng và nêu cụ thể độ dài (ví dụ: 'bảng 3 cột: Quyết định, Người phụ trách, Hạn chót; tối đa 10 dòng')."
        },
        {
          type: "scenario",
          role: "Chuyên viên Nhân sự (HR)",
          q: "Em cần AI viết 20 mô tả công việc (JD) cho nhiều vị trí, và sếp muốn tất cả có cùng bố cục để đăng lên website tuyển dụng. Cách làm nào ổn định nhất?",
          options: [
            "Mỗi JD mở một cuộc trò chuyện mới và mô tả bố cục bằng lời theo trí nhớ",
            "Viết một prompt mẫu cố định (template) có khung rõ ràng: Mục đích vị trí, Nhiệm vụ chính, Yêu cầu, Quyền lợi; chỉ thay biến {tên vị trí}, {phòng ban}, {mức lương}",
            "Copy JD của công ty khác rồi nhờ AI đổi tên công ty",
            "Để AI tự quyết bố cục cho sáng tạo"
          ],
          ans: 1,
          exp: "Prompt template với biến thay thế giúp đầu ra đồng nhất, dễ bàn giao cho đồng nghiệp và về sau có thể đưa thẳng vào quy trình tự động hóa. Copy JD công ty khác còn có rủi ro vi phạm bản quyền nội dung."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Nếu AI trả lời chưa đúng ý ở lần đầu, em sẽ xử lý thế nào?' Câu trả lời nào thể hiện tư duy làm việc tốt nhất?",
          options: [
            "Bỏ AI, tự làm tay cho nhanh",
            "Kết luận công cụ AI này kém và đổi sang công cụ khác",
            "Gửi lại nguyên câu hỏi cũ cho đến khi AI trả lời đúng",
            "Phân tích kết quả lệch ở đâu (thiếu bối cảnh, sai giọng, sai định dạng), bổ sung thông tin hoặc ví dụ vào prompt, rồi lặp lại và lưu prompt tốt nhất để dùng sau"
          ],
          ans: 3,
          exp: "Viết prompt là quá trình lặp (iterate). Nhà tuyển dụng muốn thấy bạn biết chẩn đoán vì sao đầu ra chưa tốt và cải thiện có hệ thống, đồng thời biết lưu lại thư viện prompt cho cả nhóm."
        }
      ]
    },
    {
      id: "ail-2",
      level: "Cơ bản (Fresher)",
      title: "Phân rã tác vụ phức tạp",
      xp: 100,
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm Kinh doanh",
          q: "Anh giao: 'Dùng AI làm giúp anh bản kế hoạch ra mắt sản phẩm nồi chiên không dầu mới trong quý 1.' Em nên bắt đầu như thế nào?",
          options: [
            "Gõ đúng một câu 'Lập kế hoạch ra mắt sản phẩm' và nộp luôn kết quả",
            "Chia thành các bước nhỏ: (1) phân tích khách hàng mục tiêu, (2) đối thủ & giá, (3) thông điệp chính, (4) kênh & ngân sách, (5) lịch triển khai theo tuần; làm từng bước, kiểm tra rồi mới ghép lại",
            "Yêu cầu AI viết kế hoạch thật dài, càng nhiều trang càng tốt",
            "Hỏi AI tất cả các bước cùng lúc trong một prompt dài 2.000 chữ"
          ],
          ans: 1,
          exp: "Phân rã tác vụ (Task Decomposition / Prompt Chaining): việc lớn chia thành các bước nhỏ, đầu ra bước trước làm đầu vào bước sau. Bạn kiểm soát được chất lượng từng phần và dễ sửa khi một bước sai."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Vì sao nên yêu cầu AI \"suy nghĩ từng bước\" khi làm bài toán tính chi phí hay phân tích số liệu?'",
          options: [
            "Vì AI sẽ trả lời chậm hơn nên trông chuyên nghiệp hơn",
            "Vì như vậy AI sẽ không bao giờ sai",
            "Vì việc trình bày các bước trung gian giúp AI suy luận chính xác hơn và giúp người dùng kiểm tra được từng phép tính, phát hiện chỗ sai",
            "Vì đây là quy định bắt buộc của mọi công cụ AI"
          ],
          ans: 2,
          exp: "Kỹ thuật Chain-of-Thought (chuỗi suy luận) giảm lỗi ở bài toán nhiều bước và quan trọng hơn: bạn nhìn thấy từng bước để kiểm chứng. Tuy vậy AI vẫn có thể sai, nên luôn kiểm lại số liệu quan trọng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Quy trình",
          q: "Bạn Lan nhờ AI: 'Đọc file báo cáo bán hàng 12 tháng, tìm nguyên nhân doanh thu giảm, đề xuất giải pháp và viết email gửi giám đốc.' AI trả về email nghe rất thuyết phục nhưng con số trong đó không khớp file. Lỗi quy trình nằm ở đâu?",
          options: [
            "Gộp 4 việc vào một bước nên không có điểm kiểm tra trung gian; lẽ ra phải cho AI trích số liệu trước, đối chiếu với file, rồi mới phân tích và viết email",
            "File báo cáo quá ít dữ liệu",
            "Lan nên dùng font chữ khác trong email",
            "Email gửi giám đốc thì không được dùng AI"
          ],
          ans: 0,
          exp: "Khi gộp nhiều bước, lỗi ở bước đọc số liệu bị 'giấu' trong văn bản trơn tru ở bước cuối. Hãy đặt điểm kiểm tra (checkpoint) sau bước trích xuất dữ liệu: số liệu đúng rồi mới đến phân tích và viết."
        },
        {
          type: "scenario",
          role: "Chuyên viên Chăm sóc khách hàng",
          q: "Em có 300 phản hồi khách hàng trong file Excel và cần báo cáo 'Top 5 vấn đề khách phàn nàn nhiều nhất'. Thứ tự các bước hợp lý là gì?",
          options: [
            "Dán toàn bộ 300 phản hồi rồi hỏi 'Top 5 vấn đề là gì?' và tin kết quả",
            "Đọc tay hết 300 dòng, không cần AI",
            "Chỉ đưa cho AI 10 phản hồi đầu tiên cho nhanh",
            "Bước 1: cho AI đề xuất danh sách nhóm vấn đề từ một mẫu khoảng 50 phản hồi; Bước 2: chốt danh sách nhóm; Bước 3: cho AI gán nhãn từng phản hồi theo đúng danh sách đó; Bước 4: dùng Pivot Table đếm số lượng"
          ],
          ans: 3,
          exp: "Tách 'định nghĩa nhóm' và 'gán nhãn' giúp kết quả nhất quán, còn việc đếm để Excel làm (chính xác 100%) thay vì để AI ước lượng. Đây là cách phối hợp AI + công cụ truyền thống rất được đánh giá cao."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Những việc nào em KHÔNG nên giao hoàn toàn cho AI?' Câu nào đúng nhất?",
          options: [
            "Mọi việc đều giao được cho AI, miễn prompt đủ tốt",
            "Các quyết định cần trách nhiệm pháp lý hoặc ảnh hưởng đến con người (ký hợp đồng, kết luận kỷ luật, tư vấn sức khỏe), các phép tính tài chính cuối cùng chưa được kiểm tra và các thông tin cần nguồn chính thức",
            "Chỉ không nên giao việc viết email",
            "Không nên dùng AI cho bất cứ việc gì liên quan đến công ty"
          ],
          ans: 1,
          exp: "AI là trợ lý, không phải người chịu trách nhiệm. Con người phải giữ quyền quyết định và kiểm tra ở những việc có hậu quả pháp lý, tài chính hoặc ảnh hưởng tới người khác."
        }
      ]
    },
    {
      id: "ail-3",
      level: "Ứng dụng (Junior)",
      title: "Nhận diện ảo giác AI (Hallucination)",
      xp: 120,
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Thông tin",
          q: "AI viết cho em đoạn: 'Theo Điều 15 Nghị định 99/2026/NĐ-CP, doanh nghiệp được miễn thuế thu nhập 3 năm đầu khi dùng AI.' Em nên đánh giá câu này thế nào?",
          options: [
            "Tin được vì AI ghi rõ số điều và số nghị định",
            "Tin được nếu câu văn viết đúng ngữ pháp",
            "Đây là dấu hiệu điển hình của ảo giác: trích dẫn văn bản pháp luật rất cụ thể. Phải tra văn bản gốc trên cổng thông tin chính thức trước khi dùng",
            "Chỉ cần hỏi lại AI 'Bạn chắc chứ?' là đủ"
          ],
          ans: 2,
          exp: "Ảo giác (Hallucination) thường xuất hiện dưới dạng số hiệu văn bản, số liệu, tên người, đường link nghe rất cụ thể và tự tin. Hỏi lại AI không phải là kiểm chứng; phải đối chiếu nguồn gốc chính thức (văn bản pháp luật, trang của cơ quan nhà nước)."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Kinh doanh",
          q: "Chị cần số liệu 'quy mô thị trường thương mại điện tử Việt Nam năm 2025' cho slide họp ban giám đốc. AI đưa ra con số kèm một đường link. Em làm gì trước khi đưa vào slide?",
          options: [
            "Mở link kiểm tra xem trang có tồn tại không, tìm đúng con số trong báo cáo gốc, ghi nguồn và ngày phát hành dưới slide",
            "Đưa vào slide luôn vì đã có link",
            "Làm tròn con số lên cho đẹp rồi đưa vào",
            "Bỏ link đi để slide gọn hơn"
          ],
          ans: 0,
          exp: "AI có thể tạo ra đường link trông hợp lệ nhưng không tồn tại, hoặc link thật nhưng con số không có trong đó. Quy tắc: số liệu đưa lên cấp trên phải truy được về nguồn gốc (báo cáo của tổ chức, cơ quan uy tín) và ghi rõ nguồn."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Vì sao mô hình ngôn ngữ lớn (LLM) lại bị ảo giác?' Câu giải thích nào đúng bản chất nhất?",
          options: [
            "Vì AI cố tình nói dối người dùng",
            "Vì máy chủ AI bị virus",
            "Vì người dùng gõ sai chính tả",
            "Vì LLM tạo văn bản bằng cách dự đoán từ tiếp theo có khả năng cao nhất, nó tối ưu cho câu trả lời 'nghe hợp lý' chứ không tự tra cứu sự thật, nên khi thiếu thông tin nó vẫn có thể bịa ra nội dung trôi chảy"
          ],
          ans: 3,
          exp: "Hiểu bản chất 'dự đoán từ tiếp theo' giúp bạn biết khi nào nguy cơ cao: thông tin mới, ít phổ biến, con số cụ thể, trích dẫn. Cách giảm: cung cấp tài liệu gốc trong prompt và yêu cầu AI chỉ trả lời dựa trên tài liệu đó."
        },
        {
          type: "scenario",
          role: "Chuyên viên Pháp chế",
          q: "Em cần AI tóm tắt hợp đồng 30 trang. Cách đặt yêu cầu nào giúp hạn chế ảo giác nhất?",
          options: [
            "'Tóm tắt hợp đồng này theo hiểu biết của bạn về hợp đồng thông thường'",
            "Dán nội dung hợp đồng và yêu cầu: 'Chỉ dựa trên văn bản dưới đây. Với mỗi ý tóm tắt, trích dẫn số điều khoản tương ứng. Nếu không tìm thấy thông tin, ghi rõ \"Không có trong hợp đồng\"'",
            "Chỉ gửi tên hợp đồng để AI tự tìm nội dung",
            "Yêu cầu AI tóm tắt thật sáng tạo"
          ],
          ans: 1,
          exp: "Ba kỹ thuật chống ảo giác: (1) Grounding - cung cấp tài liệu gốc, (2) yêu cầu trích dẫn vị trí để dễ đối chiếu, (3) cho phép AI nói 'không biết'. Lưu ý: hợp đồng là dữ liệu mật, chỉ dùng công cụ AI được công ty phê duyệt."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Số liệu",
          q: "AI tổng hợp: 'Doanh thu tháng 1: 1,2 tỷ; tháng 2: 1,5 tỷ; tháng 3: 1,3 tỷ. Tổng quý 1: 4,3 tỷ, tăng trưởng đều qua từng tháng.' Có mấy lỗi trong câu này?",
          options: [
            "Không có lỗi nào",
            "1 lỗi: chỉ sai tổng",
            "2 lỗi: tổng đúng phải là 4,0 tỷ và doanh thu không tăng đều (tháng 3 giảm so với tháng 2)",
            "3 lỗi: cả 3 con số tháng đều sai"
          ],
          ans: 2,
          exp: "1,2 + 1,5 + 1,3 = 4,0 tỷ, không phải 4,3. Và 1,5 → 1,3 là giảm. LLM hay sai ở phép tính và ở nhận xét xu hướng. Phép cộng hãy để Excel làm; nhận xét phải đối chiếu lại với số liệu."
        }
      ]
    },
    {
      id: "ail-4",
      level: "Ứng dụng (Junior)",
      title: "Bảo mật dữ liệu doanh nghiệp",
      xp: 120,
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Nhân sự",
          q: "Em muốn dùng một công cụ AI miễn phí trên mạng để phân tích file bảng lương có họ tên, số CCCD và số tài khoản ngân hàng của 200 nhân viên. Cách xử lý đúng là gì?",
          options: [
            "Không đưa dữ liệu cá nhân lên công cụ chưa được công ty phê duyệt. Nếu cần phân tích, ẩn danh hóa (xóa tên, CCCD, số tài khoản, thay bằng mã NV) và chỉ dùng công cụ AI doanh nghiệp đã được bộ phận IT/Pháp chế duyệt",
            "Tải lên luôn vì công cụ miễn phí thì không lưu dữ liệu",
            "Tải lên vào buổi tối khi ít người dùng để an toàn hơn",
            "Đổi tên file thành 'test.xlsx' rồi tải lên"
          ],
          ans: 0,
          exp: "Luật Bảo vệ dữ liệu cá nhân (có hiệu lực từ 1/1/2026) đặt ra nghĩa vụ rõ ràng và mức phạt nặng đối với tổ chức để lộ dữ liệu cá nhân. Nhiều công cụ AI miễn phí có thể dùng dữ liệu người dùng nhập vào để cải thiện mô hình. Nguyên tắc: tối thiểu hóa dữ liệu và chỉ dùng công cụ được phê duyệt."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Bảo mật",
          q: "Bạn Minh dán vào chatbot AI công cộng: 'Sửa giúp đoạn code kết nối database: host=10.0.5.21 user=admin password=Abc@2026 db=khachhang_prod'. Lỗi nghiêm trọng nhất là gì?",
          options: [
            "Code viết chưa đúng chuẩn đặt tên biến",
            "Để lộ thông tin đăng nhập (mật khẩu, địa chỉ máy chủ) của cơ sở dữ liệu thật (production) ra một dịch vụ bên ngoài",
            "Không ghi chú thích cho code",
            "Dùng chữ in thường cho tên database"
          ],
          ans: 1,
          exp: "Mật khẩu, API key, địa chỉ hệ thống nội bộ là 'bí mật' (secrets), tuyệt đối không dán vào công cụ bên ngoài. Hãy thay bằng giá trị giả (YOUR_PASSWORD) trước khi hỏi. Nếu lỡ dán, báo ngay cho IT để đổi mật khẩu."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Trước khi dán một tài liệu vào công cụ AI, em tự kiểm tra những gì?' Câu trả lời nào đầy đủ nhất?",
          options: [
            "Chỉ kiểm tra lỗi chính tả",
            "Kiểm tra dung lượng file có quá lớn không",
            "Phân loại mức độ mật của tài liệu theo quy định công ty, xem công cụ có được phê duyệt chưa, loại bỏ dữ liệu cá nhân và bí mật kinh doanh không cần thiết, và chỉ đưa phần tối thiểu cần cho nhiệm vụ",
            "Hỏi đồng nghiệp xem họ đã từng dán chưa"
          ],
          ans: 2,
          exp: "Quy trình 3 câu hỏi trước khi dán: (1) Tài liệu này mức mật gì? (2) Công cụ này có được phép dùng với mức đó không? (3) Có thể bớt/ẩn danh phần nào không? Đây là thói quen nhà tuyển dụng rất muốn thấy ở nhân sự mới."
        },
        {
          type: "scenario",
          role: "Chuyên viên Marketing",
          q: "Em dùng AI tạo ảnh người mẫu và giọng đọc cho video quảng cáo sản phẩm của công ty. Theo xu hướng quy định tại Việt Nam năm 2026, em cần lưu ý điều gì?",
          options: [
            "Không cần lưu ý gì vì đây là sản phẩm nội bộ",
            "Chỉ cần đảm bảo video đẹp",
            "Ghi tên mình là tác giả duy nhất",
            "Gắn nhãn/thông báo rõ nội dung được tạo bởi AI theo quy định, không dùng khuôn mặt hay giọng nói của người thật khi chưa có sự đồng ý, và kiểm tra điều khoản bản quyền của công cụ"
          ],
          ans: 3,
          exp: "Luật Trí tuệ nhân tạo của Việt Nam (có hiệu lực từ 1/3/2026) yêu cầu minh bạch với nội dung do AI tạo ra. Dùng hình ảnh, giọng nói người thật khi chưa có sự đồng ý còn vi phạm quyền về dữ liệu cá nhân và quyền nhân thân."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Ẩn danh hóa",
          q: "Trước khi gửi cho AI phân tích, bạn Hà đã xóa cột 'Họ tên' trong file khiếu nại khách hàng nhưng vẫn giữ các cột: Số điện thoại, Địa chỉ nhà, Nội dung khiếu nại. Đánh giá nào đúng?",
          options: [
            "Chưa ẩn danh: số điện thoại và địa chỉ vẫn xác định được từng người; cần xóa hoặc thay bằng mã, chỉ giữ lại nội dung khiếu nại và các trường thật sự cần (ví dụ: tỉnh/thành)",
            "Đã an toàn vì không còn tên",
            "Chỉ cần đổi tên file là đủ",
            "Chỉ cần xóa cột Nội dung khiếu nại"
          ],
          ans: 0,
          exp: "Dữ liệu cá nhân là mọi thông tin giúp xác định một người, không chỉ họ tên. Số điện thoại, địa chỉ, email, CCCD, biển số xe đều cần ẩn đi. Ngay cả nội dung khiếu nại cũng có thể chứa thông tin cá nhân, nên rà lại trước khi gửi."
        }
      ]
    },
    {
      id: "ail-5",
      level: "Chuyên sâu (Pro)",
      title: "Ứng dụng AI làm báo cáo & email",
      xp: 150,
      questions: [
        {
          type: "scenario",
          role: "Giám đốc Chi nhánh",
          q: "Anh cần email gửi đối tác xin lùi hạn giao hàng 7 ngày vì nhà cung cấp linh kiện chậm. Prompt nào tạo ra email phù hợp nhất?",
          options: [
            "'Viết email xin lỗi đối tác'",
            "'Viết email thật dài thể hiện thành ý'",
            "'Viết email trang trọng gửi anh Tuấn - Trưởng phòng Mua hàng Công ty X. Mục đích: xin lùi hạn giao đơn PO-1125 từ 10/1 sang 17/1. Lý do: linh kiện từ nhà cung cấp về chậm. Đề xuất: giao trước 50% vào 10/1, hỗ trợ miễn phí vận chuyển. Giọng: chân thành, chuyên nghiệp, dưới 180 chữ, có tiêu đề email'",
            "'Viết email giải thích là lỗi do nhà cung cấp, không phải lỗi của chúng ta'"
          ],
          ans: 2,
          exp: "Email công việc cần: người nhận cụ thể, mục đích, dữ kiện (số đơn, ngày), giải pháp đề xuất và giọng văn. Đưa đủ dữ kiện thật vào prompt sẽ tránh việc AI tự bịa chi tiết. Đổ lỗi cho bên thứ ba trong email đối tác là thiếu chuyên nghiệp."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Email",
          q: "AI soạn email gửi khách hàng có câu: 'Chúng tôi cam kết hoàn tiền 100% trong 24 giờ và tặng thêm voucher 500.000đ.' Trong khi chính sách công ty chỉ hoàn tiền trong 7 ngày làm việc. Rủi ro và cách xử lý?",
          options: [
            "Không sao, khách sẽ vui hơn",
            "AI đã tự tạo cam kết không có thật, có thể gây ràng buộc trách nhiệm cho công ty. Phải sửa theo đúng chính sách và luôn đưa chính sách thật vào prompt",
            "Chỉ cần xóa phần voucher là được",
            "Gửi đi rồi nhắn tin đính chính sau"
          ],
          ans: 1,
          exp: "Email đã gửi là cam kết của công ty. AI hay 'chiều lòng' khách bằng cách hứa quá mức. Người gửi chịu trách nhiệm từng chữ, nên luôn đọc kỹ các con số, thời hạn, cam kết trước khi bấm gửi."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Pro",
          q: "Nhà tuyển dụng hỏi: 'Em sẽ dùng AI như thế nào để rút ngắn thời gian làm báo cáo tuần từ 4 giờ xuống 1 giờ mà vẫn đảm bảo chính xác?' Câu trả lời nào thuyết phục nhất?",
          options: [
            "Để AI viết toàn bộ báo cáo, mình chỉ gửi đi",
            "Copy báo cáo tuần trước, đổi ngày rồi gửi",
            "Chỉ viết báo cáo khi sếp nhắc",
            "Số liệu lấy từ Excel/Pivot (nguồn chuẩn), AI chỉ viết phần nhận xét dựa trên bảng số đã chốt theo template cố định (Kết quả, So với tuần trước, Nguyên nhân, Việc tuần tới); cuối cùng tự đối chiếu số trong lời văn với bảng"
          ],
          ans: 3,
          exp: "Phân công rõ: công cụ tính toán lo số liệu, AI lo diễn giải và trình bày, con người lo kiểm tra và chịu trách nhiệm. Đây là câu trả lời thể hiện cả hiệu suất lẫn tư duy kiểm soát chất lượng."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Tài chính",
          q: "Chị gửi em bảng số liệu chi phí 6 tháng và nhờ AI viết 'Tóm tắt dành cho lãnh đạo' (Executive Summary). Bản AI viết dài 2 trang, nhiều tính từ. Em yêu cầu chỉnh lại thế nào?",
          options: [
            "Yêu cầu: 'Tối đa 5 gạch đầu dòng, mỗi dòng 1 câu, mở đầu bằng con số chính; dòng đầu là kết luận quan trọng nhất; dòng cuối là 1 đề xuất cần lãnh đạo quyết định; không dùng tính từ cảm xúc'",
            "Yêu cầu: 'Viết hay hơn nữa'",
            "Xóa bớt ngẫu nhiên một nửa nội dung",
            "Đổi sang font chữ nhỏ hơn cho vừa 1 trang"
          ],
          ans: 0,
          exp: "Lãnh đạo đọc theo nguyên tắc Kim tự tháp (Pyramid Principle): kết luận trước, dẫn chứng sau, kết thúc bằng việc cần quyết định. Ràng buộc định lượng (5 dòng, 1 câu/dòng) hiệu quả hơn nhiều so với 'ngắn gọn'."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Báo cáo",
          q: "Báo cáo do AI viết có câu: 'Chi phí marketing tăng 20% là nguyên nhân khiến doanh thu tăng 15%.' Dữ liệu chỉ cho thấy hai chỉ số cùng tăng trong cùng kỳ. Lỗi lập luận là gì?",
          options: [
            "Sai chính tả",
            "Thiếu đơn vị tiền tệ",
            "Nhầm tương quan (correlation) thành nhân quả (causation); cần viết 'cùng kỳ, chi phí marketing tăng 20% và doanh thu tăng 15%' và nêu thêm yếu tố khác (mùa vụ, giá, sản phẩm mới) trước khi kết luận",
            "Không có lỗi vì marketing luôn làm tăng doanh thu"
          ],
          ans: 2,
          exp: "AI rất hay tạo ra các câu nhân quả nghe hợp lý. Trong báo cáo cho cấp trên, khẳng định nhân quả sai có thể dẫn đến quyết định sai về ngân sách. Chỉ kết luận nhân quả khi có thử nghiệm hoặc phân tích chứng minh."
        }
      ]
    }
  ]
};
