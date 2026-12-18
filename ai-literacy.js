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
      summary: "Viết prompt có vai trò, bối cảnh, yêu cầu và định dạng rõ ràng để AI trả lời đúng ý ngay từ lần đầu.",
      xp: 100,
      sections: [
        {
          h: "Prompt tốt gồm những phần nào?",
          html: "<p>AI không đọc được suy nghĩ của bạn. Câu lệnh càng mơ hồ, kết quả càng chung chung. Một prompt tốt thường có 5 phần:</p>\n<ul><li><b>Vai trò:</b> \"Bạn là chuyên viên tuyển dụng 10 năm kinh nghiệm.\"</li>\n<li><b>Bối cảnh:</b> công ty, sản phẩm, người đọc là ai, mục đích để làm gì.</li>\n<li><b>Nhiệm vụ:</b> một động từ rõ ràng: viết, tóm tắt, phân loại, so sánh.</li>\n<li><b>Ràng buộc:</b> độ dài, giọng văn, điều không được làm.</li>\n<li><b>Định dạng đầu ra:</b> bảng, gạch đầu dòng, JSON, có tiêu đề hay không.</li></ul>\n<p>Ví dụ yếu: \"Viết bài quảng cáo khoá học Excel\". Ví dụ tốt: \"Bạn là copywriter. Viết bài 150 chữ cho nhân viên văn phòng 25–35 tuổi, giọng thân thiện, nêu 3 lợi ích, cuối bài mời đăng ký.\"</p>"
        },
        {
          h: "Ví dụ mẫu, prompt mẫu và cách sửa",
          html: "<ul><li><b>Few-shot:</b> đưa 2–3 ví dụ \"đầu vào → đầu ra\" để AI bắt chước đúng giọng và khuôn. Hợp với việc lặp lại nhiều lần như phân loại phản hồi, viết mô tả sản phẩm.</li>\n<li><b>Prompt mẫu (template):</b> giữ khung cố định, chỉ thay biến như {vị trí}, {phòng ban}. Nhờ vậy 20 kết quả có cùng bố cục.</li>\n<li><b>Tránh yêu cầu mâu thuẫn:</b> \"ngắn gọn nhưng đầy đủ chi tiết\", \"dạng bảng nhưng thành đoạn văn\" khiến AI không biết ưu tiên gì.</li>\n<li><b>Sửa có phương pháp:</b> xem kết quả lệch ở đâu (thiếu bối cảnh, sai giọng, sai định dạng), bổ sung đúng chỗ đó, thử lại và lưu prompt tốt nhất.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Marketing",
          q: "Chị nhờ em dùng AI viết bài đăng mạng xã hội giới thiệu khóa học Excel cho dân văn phòng. Em gõ 'Viết bài quảng cáo khóa học Excel' và nhận về một đoạn văn chung chung. Cách viết lại prompt nào hiệu quả nhất?",
          options: [
            "Viết lại prompt có vai trò, đối tượng, độ dài, giọng văn và lời kêu gọi: 'Bạn là copywriter. Viết bài 150 chữ cho dân văn phòng 25–35 tuổi, giọng thân thiện, nêu 3 lợi ích, cuối bài mời đăng ký'",
            "Giữ nguyên câu lệnh cũ nhưng thêm các từ 'thật hay, thật chuyên nghiệp, thật thu hút, thật sáng tạo' để AI hiểu rằng mình cần một bài chất lượng cao hơn hẳn bản vừa nhận được",
            "Bấm tạo lại (Regenerate) khoảng 10 lần với cùng câu lệnh, sau đó chọn bản dài nhất vì bản dài thường có nhiều ý và đầy đủ hơn cả",
            "Dịch câu lệnh sang tiếng Anh rồi dịch kết quả về tiếng Việt, vì AI hiểu tiếng Anh tốt hơn nên bài viết sẽ tự cụ thể và hay hơn cho người đọc"
          ],
          ans: 0,
          exp: "Prompt hiệu quả thường có đủ 4–5 thành phần: Vai trò (Role), Bối cảnh (Context), Nhiệm vụ (Task), Ràng buộc/Đối tượng (Constraints/Audience) và Định dạng đầu ra (Format). Thêm từ 'thật hay' không cho AI thêm thông tin nào để làm tốt hơn."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Few-shot prompting là gì và khi nào em dùng nó?' Câu trả lời nào chuẩn nhất?",
          options: [
            "Là kỹ thuật hỏi AI thật ít câu, mỗi câu thật ngắn, để giảm chi phí và giúp AI trả lời nhanh hơn khi phải xử lý nhiều việc trong ngày",
            "Là đưa vào prompt vài ví dụ mẫu 'đầu vào → đầu ra' để AI bắt chước đúng giọng văn, định dạng; dùng khi cần kết quả đồng nhất",
            "Là chạy cùng một prompt vài lần (vài 'shot') rồi lấy câu trả lời xuất hiện nhiều nhất, dùng khi cần kết quả chắc chắn đúng",
            "Là chia một yêu cầu dài thành vài lượt hỏi nhỏ liên tiếp, dùng khi tài liệu quá dài vượt giới hạn mà AI đọc được một lần"
          ],
          ans: 1,
          exp: "Few-shot = cho AI xem 2–5 ví dụ mẫu trước khi giao việc. Đây là kỹ thuật đơn giản nhưng giúp đầu ra đồng nhất hơn rất nhiều so với zero-shot (không có ví dụ)."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Prompt",
          q: "Prompt sau cho ra kết quả lộn xộn: 'Tóm tắt biên bản họp này, ngắn gọn nhưng đầy đủ chi tiết, viết dạng bảng nhưng cũng viết thành đoạn văn để dễ đọc.' Lỗi chính là gì?",
          options: [
            "Prompt quá ngắn, chưa nói rõ biên bản họp nói về chủ đề gì nên AI không đủ bối cảnh để tóm tắt cho đúng trọng tâm",
            "Prompt chưa nhấn mạnh yêu cầu quan trọng bằng chữ in hoa nên AI bỏ qua một phần yêu cầu và trình bày không nhất quán",
            "Yêu cầu tự mâu thuẫn: 'ngắn gọn' với 'đầy đủ chi tiết', 'dạng bảng' với 'đoạn văn', nên AI không biết ưu tiên cái nào",
            "Biên bản họp quá dài so với giới hạn đọc của AI, nên AI chỉ đọc được phần đầu và tóm tắt lộn xộn phần còn lại"
          ],
          ans: 2,
          exp: "Ràng buộc mâu thuẫn là lỗi phổ biến nhất. Hãy chọn rõ một định dạng và nêu cụ thể độ dài (ví dụ: 'bảng 3 cột: Quyết định, Người phụ trách, Hạn chót; tối đa 10 dòng')."
        },
        {
          type: "scenario",
          role: "Chuyên viên Nhân sự (HR)",
          q: "Em cần AI viết 20 mô tả công việc (JD) cho nhiều vị trí, và sếp muốn tất cả có cùng bố cục để đăng lên website tuyển dụng. Cách làm nào ổn định nhất?",
          options: [
            "Mỗi JD mở một cuộc trò chuyện mới và mô tả lại bố cục bằng lời theo trí nhớ, để AI không bị lẫn thông tin giữa các vị trí khác nhau",
            "Dùng một prompt mẫu cố định có khung rõ (Mục đích, Nhiệm vụ, Yêu cầu, Quyền lợi), chỉ thay biến {vị trí}, {phòng ban}, {lương}",
            "Lấy JD đang đăng của công ty khác cùng ngành rồi nhờ AI thay tên công ty và mức lương cho phù hợp với từng vị trí",
            "Để AI tự chọn bố cục cho từng vị trí cho sáng tạo, sau đó nhờ bộ phận thiết kế chỉnh lại cho giống nhau khi đăng web"
          ],
          ans: 1,
          exp: "Prompt template với biến thay thế giúp đầu ra đồng nhất, dễ bàn giao cho đồng nghiệp và về sau có thể đưa thẳng vào quy trình tự động hóa. Copy JD công ty khác còn có rủi ro vi phạm bản quyền nội dung."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Nếu AI trả lời chưa đúng ý ở lần đầu, em sẽ xử lý thế nào?' Câu trả lời nào thể hiện tư duy làm việc tốt nhất?",
          options: [
            "Chuyển sang tự làm tay cho nhanh, vì nếu AI đã sai ở lần đầu thì các lần sau cũng khó đúng và tốn thêm thời gian",
            "Thử ngay một công cụ AI khác, vì mỗi công cụ mạnh ở một mảng và câu trả lời lệch cho thấy công cụ này không hợp",
            "Gửi lại đúng câu hỏi cũ thêm vài lần, vì AI trả lời ngẫu nhiên nên lần sau có thể sẽ ra đúng ý mà không cần sửa gì",
            "Xem kết quả lệch ở đâu (thiếu bối cảnh, sai giọng, sai định dạng), bổ sung thông tin hoặc ví dụ, thử lại và lưu prompt tốt"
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
      summary: "Chia việc lớn thành các bước nhỏ có điểm kiểm tra, và biết việc nào không nên giao hẳn cho AI.",
      xp: 100,
      sections: [
        {
          h: "Vì sao phải chia nhỏ?",
          html: "<p>Giao một việc lớn trong một câu (\"đọc file, tìm nguyên nhân, đề xuất giải pháp, viết email\") thì AI làm liền một mạch, không có chỗ nào để bạn kiểm tra. Sai ở bước đầu sẽ kéo theo sai ở mọi bước sau, và kết quả cuối thường <b>nghe rất thuyết phục</b> nên càng khó phát hiện.</p>\n<p>Cách làm đúng: chia thành các bước nhỏ, mỗi bước có đầu ra rõ ràng, bạn kiểm tra xong mới sang bước sau. Ví dụ báo cáo \"Top 5 vấn đề khách phàn nàn\": (1) AI đề xuất nhóm vấn đề từ một mẫu nhỏ, (2) bạn chốt danh sách nhóm, (3) AI gán nhãn từng dòng theo danh sách, (4) dùng Pivot Table để đếm.</p>"
        },
        {
          h: "Suy nghĩ từng bước và giới hạn của AI",
          html: "<ul><li>Yêu cầu AI <b>trình bày từng bước</b> khi tính toán hay phân tích: AI suy luận chính xác hơn, và bạn nhìn thấy được chỗ sai.</li>\n<li>Con số cuối cùng nên tính bằng Excel hoặc công cụ có công thức, AI chỉ hỗ trợ diễn giải.</li>\n<li><b>Không giao hẳn cho AI:</b> quyết định có trách nhiệm pháp lý hoặc ảnh hưởng đến con người (ký hợp đồng, kỷ luật, tư vấn sức khoẻ), số liệu tài chính chưa kiểm tra, thông tin cần nguồn chính thức.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm Kinh doanh",
          q: "Anh giao: 'Dùng AI làm giúp anh bản kế hoạch ra mắt sản phẩm nồi chiên không dầu mới trong quý 1.' Em nên bắt đầu như thế nào?",
          options: [
            "Gõ một câu 'Lập kế hoạch ra mắt nồi chiên không dầu quý 1' để AI tự làm trọn gói, rồi chỉnh câu chữ trước khi nộp",
            "Chia nhỏ: khách hàng mục tiêu, đối thủ và giá, thông điệp, kênh và ngân sách, lịch triển khai; làm và kiểm tra từng phần",
            "Yêu cầu AI viết kế hoạch thật chi tiết, càng nhiều trang càng tốt, để anh có đủ thông tin chọn lọc những phần cần dùng nhất",
            "Viết một prompt dài khoảng 2.000 chữ liệt kê mọi yêu cầu cùng lúc, để AI có đủ bối cảnh và trả về kế hoạch hoàn chỉnh"
          ],
          ans: 1,
          exp: "Phân rã tác vụ (Task Decomposition / Prompt Chaining): việc lớn chia thành các bước nhỏ, đầu ra bước trước làm đầu vào bước sau. Bạn kiểm soát được chất lượng từng phần và dễ sửa khi một bước sai."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Vì sao nên yêu cầu AI \"suy nghĩ từng bước\" khi làm bài toán tính chi phí hay phân tích số liệu?'",
          options: [
            "Vì khi viết ra nhiều bước, câu trả lời dài và trông chuyên nghiệp hơn, giúp người đọc tin tưởng kết quả hơn",
            "Vì khi buộc phải suy nghĩ từng bước, AI sẽ tự phát hiện mọi lỗi nên kết quả tính toán luôn chính xác tuyệt đối",
            "Vì nêu các bước trung gian giúp AI suy luận chính xác hơn và giúp mình kiểm tra từng phép tính, tìm ra chỗ sai",
            "Vì yêu cầu này làm AI chuyển sang chế độ tính toán riêng, dùng máy tính bên trong thay vì đoán chữ như bình thường"
          ],
          ans: 2,
          exp: "Kỹ thuật Chain-of-Thought (chuỗi suy luận) giảm lỗi ở bài toán nhiều bước và quan trọng hơn: bạn nhìn thấy từng bước để kiểm chứng. Tuy vậy AI vẫn có thể sai, nên luôn kiểm lại số liệu quan trọng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Quy trình",
          q: "Bạn Lan nhờ AI: 'Đọc file báo cáo bán hàng 12 tháng, tìm nguyên nhân doanh thu giảm, đề xuất giải pháp và viết email gửi giám đốc.' AI trả về email nghe rất thuyết phục nhưng con số trong đó không khớp file. Lỗi quy trình nằm ở đâu?",
          options: [
            "Gộp 4 việc vào một bước nên không có điểm kiểm tra giữa chừng; lẽ ra phải cho AI trích số liệu và đối chiếu với file trước",
            "File báo cáo 12 tháng có quá ít dòng dữ liệu, nên AI không đủ căn cứ và phải tự ước lượng các con số trong email",
            "Lan chưa yêu cầu giọng văn trang trọng, nên AI viết theo kiểu thuyết phục và làm tròn các con số cho dễ đọc",
            "Email gửi giám đốc là văn bản quan trọng, theo quy định chung thì không được dùng AI để soạn loại văn bản này"
          ],
          ans: 0,
          exp: "Khi gộp nhiều bước, lỗi ở bước đọc số liệu bị 'giấu' trong văn bản trơn tru ở bước cuối. Hãy đặt điểm kiểm tra (checkpoint) sau bước trích xuất dữ liệu: số liệu đúng rồi mới đến phân tích và viết."
        },
        {
          type: "scenario",
          role: "Chuyên viên Chăm sóc khách hàng",
          q: "Em có 300 phản hồi khách hàng trong file Excel và cần báo cáo 'Top 5 vấn đề khách phàn nàn nhiều nhất'. Thứ tự các bước hợp lý là gì?",
          options: [
            "Dán toàn bộ 300 phản hồi vào một lần rồi hỏi 'Top 5 vấn đề là gì?', vì AI đọc nhanh và đếm chính xác hơn người",
            "Đọc tay hết 300 dòng rồi tự ghi chú từng vấn đề, vì việc phân loại cảm xúc khách hàng AI không làm được",
            "Chỉ đưa cho AI 30 phản hồi đầu tiên để lấy Top 5, vì mẫu nhỏ đã đủ đại diện và tiết kiệm thời gian xử lý",
            "AI đề xuất nhóm vấn đề từ mẫu 50 dòng; chốt danh sách; AI gán nhãn từng dòng theo danh sách; dùng Pivot đếm"
          ],
          ans: 3,
          exp: "Tách 'định nghĩa nhóm' và 'gán nhãn' giúp kết quả nhất quán, còn việc đếm để Excel làm (chính xác 100%) thay vì để AI ước lượng. Đây là cách phối hợp AI + công cụ truyền thống rất được đánh giá cao."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Phỏng vấn viên hỏi: 'Những việc nào em KHÔNG nên giao hoàn toàn cho AI?' Câu nào đúng nhất?",
          options: [
            "Mọi việc đều giao hoàn toàn được cho AI, miễn là prompt đủ rõ ràng và mình đã thử trước vài lần thấy ổn",
            "Quyết định có trách nhiệm pháp lý hoặc ảnh hưởng đến con người, số liệu tài chính chưa kiểm tra, thông tin cần nguồn chính thức",
            "Chỉ những việc sáng tạo như viết email hay bài đăng, vì AI viết văn còn cứng; còn việc tính toán, số liệu tài chính thì giao hết cho AI được",
            "Mọi việc có dùng dữ liệu của công ty, kể cả dữ liệu đã ẩn danh và công cụ AI đã được bộ phận IT phê duyệt"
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
      summary: "Nhận ra khi AI \"bịa\" thông tin và cách kiểm chứng trước khi dùng vào công việc.",
      xp: 120,
      sections: [
        {
          h: "Ảo giác (Hallucination) là gì?",
          html: "<p>Mô hình ngôn ngữ lớn (LLM) tạo văn bản bằng cách đoán từ tiếp theo hợp lý nhất. Nó được tối ưu để câu trả lời <b>nghe hợp lý</b>, không tự tra cứu sự thật. Vì vậy khi thiếu thông tin, nó vẫn có thể viết ra nội dung trôi chảy nhưng sai. Hiện tượng này gọi là ảo giác.</p>\n<p>Dấu hiệu cần nghi ngờ: trích dẫn rất cụ thể (số điều luật, số nghị định, tên báo cáo), đường link lạ, con số tròn đẹp, tên người hoặc tổ chức không quen.</p>"
        },
        {
          h: "Cách hạn chế và kiểm chứng",
          html: "<ul><li><b>Đưa tài liệu gốc vào</b> và dặn: \"Chỉ dựa trên văn bản dưới đây, mỗi ý ghi số điều khoản; không có thì ghi Không có trong tài liệu\".</li>\n<li><b>Mở link, tìm đúng con số</b> trong báo cáo gốc, ghi nguồn và ngày phát hành.</li>\n<li><b>Tự cộng lại số liệu:</b> AI hay cộng sai tổng và nhận xét sai xu hướng.</li>\n<li>Hỏi lại \"Bạn chắc chứ?\" <b>không phải</b> là kiểm chứng: AI có thể vẫn khẳng định điều sai.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Thông tin",
          q: "AI viết cho em đoạn: 'Theo Điều 15 Nghị định 99/2026/NĐ-CP, doanh nghiệp được miễn thuế thu nhập 3 năm đầu khi dùng AI.' Em nên đánh giá câu này thế nào?",
          options: [
            "Tin được vì AI đã ghi rõ số điều và số hiệu nghị định; chỉ cần chú thích 'nguồn: AI' khi đưa vào tài liệu",
            "Tin được nếu câu văn đúng văn phong pháp luật, vì AI chỉ bịa khi trả lời câu hỏi mà nó không có dữ liệu",
            "Dấu hiệu ảo giác điển hình: trích dẫn luật rất cụ thể; phải tra văn bản gốc trên cổng thông tin chính thức trước khi dùng",
            "Hỏi lại AI 'Bạn có chắc không?'; nếu AI vẫn khẳng định cùng số điều, số nghị định thì có thể yên tâm sử dụng"
          ],
          ans: 2,
          exp: "Ảo giác (Hallucination) thường xuất hiện dưới dạng số hiệu văn bản, số liệu, tên người, đường link nghe rất cụ thể và tự tin. Hỏi lại AI không phải là kiểm chứng; phải đối chiếu nguồn gốc chính thức (văn bản pháp luật, trang của cơ quan nhà nước)."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Kinh doanh",
          q: "Chị cần số liệu 'quy mô thị trường thương mại điện tử Việt Nam năm 2025' cho slide họp ban giám đốc. AI đưa ra con số kèm một đường link. Em làm gì trước khi đưa vào slide?",
          options: [
            "Mở link xem trang có thật không, tìm đúng con số trong báo cáo gốc, ghi nguồn và ngày phát hành dưới slide",
            "Đưa vào slide luôn vì AI đã kèm link nguồn, nếu ban giám đốc hỏi thì mới mở link ra kiểm tra lại",
            "Hỏi thêm 2 công cụ AI khác; nếu cả ba cho con số gần giống nhau thì dùng con số trung bình cho slide thuyết trình",
            "Dùng con số nhưng bỏ link đi cho slide gọn, và ghi chú 'số liệu ước tính' để tránh bị hỏi về nguồn"
          ],
          ans: 0,
          exp: "AI có thể tạo ra đường link trông hợp lệ nhưng không tồn tại, hoặc link thật nhưng con số không có trong đó. Quy tắc: số liệu đưa lên cấp trên phải truy được về nguồn gốc (báo cáo của tổ chức, cơ quan uy tín) và ghi rõ nguồn."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Vì sao mô hình ngôn ngữ lớn (LLM) lại bị ảo giác?' Câu giải thích nào đúng bản chất nhất?",
          options: [
            "Vì AI được huấn luyện để luôn làm người dùng hài lòng nên cố tình nói dối khi không biết câu trả lời đúng",
            "Vì dữ liệu huấn luyện có lẫn tin giả, nên AI chỉ bịa khi chủ đề có nhiều tin giả trên mạng như sức khoẻ, tài chính",
            "Vì người dùng đặt câu hỏi mơ hồ hoặc sai chính tả; nếu câu hỏi rõ ràng thì mô hình sẽ không bao giờ bịa",
            "Vì LLM sinh chữ bằng cách đoán từ tiếp theo hợp lý nhất, không tự tra sự thật, nên thiếu thông tin vẫn viết trôi chảy"
          ],
          ans: 3,
          exp: "Hiểu bản chất 'dự đoán từ tiếp theo' giúp bạn biết khi nào nguy cơ cao: thông tin mới, ít phổ biến, con số cụ thể, trích dẫn. Cách giảm: cung cấp tài liệu gốc trong prompt và yêu cầu AI chỉ trả lời dựa trên tài liệu đó."
        },
        {
          type: "scenario",
          role: "Chuyên viên Pháp chế",
          q: "Em cần AI tóm tắt hợp đồng 30 trang. Cách đặt yêu cầu nào giúp hạn chế ảo giác nhất?",
          options: [
            "'Tóm tắt hợp đồng này dựa trên hiểu biết của bạn về các hợp đồng thông thường cùng loại, nêu các điều khoản quan trọng nhất'",
            "Dán hợp đồng và yêu cầu: 'Chỉ dựa trên văn bản dưới đây, mỗi ý ghi số điều khoản; không có thì ghi Không có trong hợp đồng'",
            "Chỉ gửi tên và số hợp đồng để AI tự tìm nội dung, tránh dán cả 30 trang làm AI bị quá tải và tóm tắt sai",
            "'Tóm tắt thật ngắn gọn và sáng tạo hợp đồng dưới đây, diễn đạt lại bằng lời của bạn cho dễ hiểu nhất có thể'"
          ],
          ans: 1,
          exp: "Ba kỹ thuật chống ảo giác: (1) Grounding - cung cấp tài liệu gốc, (2) yêu cầu trích dẫn vị trí để dễ đối chiếu, (3) cho phép AI nói 'không biết'. Lưu ý: hợp đồng là dữ liệu mật, chỉ dùng công cụ AI được công ty phê duyệt."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Số liệu",
          q: "AI tổng hợp: 'Doanh thu tháng 1: 1,2 tỷ; tháng 2: 1,5 tỷ; tháng 3: 1,3 tỷ. Tổng quý 1: 4,3 tỷ, tăng trưởng đều qua từng tháng.' Có mấy lỗi trong câu này?",
          options: [
            "Không có lỗi: tổng 4,3 tỷ là đúng và doanh thu có xu hướng tăng so với tháng đầu quý",
            "1 lỗi: tổng quý đúng phải là 4,0 tỷ, còn nhận xét 'tăng trưởng đều' là phù hợp",
            "2 lỗi: tổng đúng là 4,0 tỷ và doanh thu không tăng đều (tháng 3 giảm so với tháng 2)",
            "3 lỗi: tổng sai, không tăng đều, và số tháng 1 phải là 1,5 tỷ mới khớp tổng 4,3 tỷ"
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
      summary: "Dùng AI mà không làm lộ dữ liệu cá nhân, bí mật kinh doanh hay thông tin đăng nhập của công ty.",
      xp: 120,
      sections: [
        {
          h: "Dữ liệu nào không được đưa lên AI?",
          html: "<p>Những gì bạn dán vào công cụ AI bên ngoài có thể được lưu lại, dùng để huấn luyện hoặc bị lộ. Trước khi dán, tự hỏi 3 câu:</p>\n<ul><li>Tài liệu này mức độ mật nào theo quy định công ty?</li>\n<li>Công cụ này đã được bộ phận IT, Pháp chế duyệt chưa?</li>\n<li>Có cần đưa hết không, hay chỉ phần tối thiểu là đủ?</li></ul>\n<p>Tuyệt đối không dán: số CCCD, số tài khoản, bảng lương có tên, mật khẩu, địa chỉ máy chủ, dữ liệu khách hàng thật.</p>"
        },
        {
          h: "Ẩn danh hoá đúng cách và nội dung do AI tạo",
          html: "<ul><li><b>Xoá tên chưa đủ:</b> số điện thoại, địa chỉ, email, mã khách hàng vẫn xác định được từng người (dữ liệu cá nhân, PII). Thay bằng mã, chỉ giữ trường thật sự cần như tỉnh/thành.</li>\n<li><b>Thông tin đăng nhập</b> (mật khẩu, host database) lỡ dán ra ngoài thì phải đổi mật khẩu ngay và báo bộ phận IT.</li>\n<li><b>Ảnh, giọng đọc do AI tạo:</b> gắn nhãn rõ là nội dung AI, không dùng khuôn mặt hay giọng người thật khi chưa đồng ý, kiểm tra điều khoản bản quyền của công cụ.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Nhân sự",
          q: "Em muốn dùng một công cụ AI miễn phí trên mạng để phân tích file bảng lương có họ tên, số CCCD và số tài khoản ngân hàng của 200 nhân viên. Cách xử lý đúng là gì?",
          options: [
            "Không đưa dữ liệu cá nhân lên công cụ chưa được duyệt; nếu cần, ẩn danh hoá (thay tên, CCCD, số tài khoản bằng mã) và dùng công cụ công ty đã duyệt",
            "Tải lên được vì công cụ miễn phí có chính sách không lưu dữ liệu người dùng, chỉ cần đọc kỹ điều khoản trước khi tải bảng lương lên",
            "Tải lên được nếu dùng chế độ trò chuyện ẩn danh và xoá lịch sử ngay sau khi có kết quả phân tích, như vậy dữ liệu sẽ không bị lưu lại trên máy chủ",
            "Đổi tên file thành 'test.xlsx' và xoá dòng tiêu đề trước khi tải lên để người khác không biết đây là bảng lương"
          ],
          ans: 0,
          exp: "Luật Bảo vệ dữ liệu cá nhân (có hiệu lực từ 1/1/2026) đặt ra nghĩa vụ rõ ràng và mức phạt nặng đối với tổ chức để lộ dữ liệu cá nhân. Nhiều công cụ AI miễn phí có thể dùng dữ liệu người dùng nhập vào để cải thiện mô hình. Nguyên tắc: tối thiểu hóa dữ liệu và chỉ dùng công cụ được phê duyệt."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Bảo mật",
          q: "Bạn Minh dán vào chatbot AI công cộng: 'Sửa giúp đoạn code kết nối database: host=10.0.5.21 user=admin password=Abc@2026 db=khachhang_prod'. Lỗi nghiêm trọng nhất là gì?",
          options: [
            "Đặt tên biến và tên database chưa theo chuẩn của nhóm, khiến người khác đọc code khó hiểu và dễ sửa nhầm",
            "Để lộ thông tin đăng nhập (máy chủ, tài khoản, mật khẩu) của cơ sở dữ liệu thật (production) ra một dịch vụ bên ngoài",
            "Không ghi chú thích cho đoạn code, nên AI không hiểu mục đích và có thể sửa sai logic kết nối database",
            "Dùng tài khoản admin để kết nối database là sai nguyên tắc phân quyền, lẽ ra phải dùng tài khoản chỉ đọc"
          ],
          ans: 1,
          exp: "Mật khẩu, API key, địa chỉ hệ thống nội bộ là 'bí mật' (secrets), tuyệt đối không dán vào công cụ bên ngoài. Hãy thay bằng giá trị giả (YOUR_PASSWORD) trước khi hỏi. Nếu lỡ dán, báo ngay cho IT để đổi mật khẩu."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Trước khi dán một tài liệu vào công cụ AI, em tự kiểm tra những gì?' Câu trả lời nào đầy đủ nhất?",
          options: [
            "Kiểm tra lỗi chính tả và định dạng của tài liệu, vì AI đọc tài liệu sạch sẽ cho kết quả chính xác hơn",
            "Kiểm tra dung lượng và số trang có vượt giới hạn của công cụ không, nếu vượt thì chia nhỏ tài liệu trước",
            "Xem mức độ mật theo quy định, công cụ đã được duyệt chưa, bỏ dữ liệu cá nhân và bí mật không cần, chỉ đưa phần tối thiểu",
            "Hỏi đồng nghiệp đã từng dán loại tài liệu này chưa; nếu nhiều người đã làm mà không sao thì có thể yên tâm mà dán vào công cụ"
          ],
          ans: 2,
          exp: "Quy trình 3 câu hỏi trước khi dán: (1) Tài liệu này mức mật gì? (2) Công cụ này có được phép dùng với mức đó không? (3) Có thể bớt/ẩn danh phần nào không? Đây là thói quen nhà tuyển dụng rất muốn thấy ở nhân sự mới."
        },
        {
          type: "scenario",
          role: "Chuyên viên Marketing",
          q: "Em dùng AI tạo ảnh người mẫu và giọng đọc cho video quảng cáo sản phẩm của công ty. Theo xu hướng quy định tại Việt Nam năm 2026, em cần lưu ý điều gì?",
          options: [
            "Không cần lưu ý gì thêm vì video do công ty tự làm và ảnh, giọng đọc đều do AI tạo ra chứ không phải người thật",
            "Chỉ cần đảm bảo chất lượng hình ảnh và âm thanh tốt, vì quy định chỉ áp dụng cho nội dung tin tức, chính trị",
            "Ghi tên mình là tác giả của toàn bộ hình ảnh và giọng đọc, vì người viết prompt là người sở hữu bản quyền",
            "Gắn nhãn rõ nội dung do AI tạo, không dùng khuôn mặt, giọng nói người thật khi chưa đồng ý, kiểm tra điều khoản bản quyền"
          ],
          ans: 3,
          exp: "Luật Trí tuệ nhân tạo của Việt Nam (có hiệu lực từ 1/3/2026) yêu cầu minh bạch với nội dung do AI tạo ra. Dùng hình ảnh, giọng nói người thật khi chưa có sự đồng ý còn vi phạm quyền về dữ liệu cá nhân và quyền nhân thân."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Ẩn danh hóa",
          q: "Trước khi gửi cho AI phân tích, bạn Hà đã xóa cột 'Họ tên' trong file khiếu nại khách hàng nhưng vẫn giữ các cột: Số điện thoại, Địa chỉ nhà, Nội dung khiếu nại. Đánh giá nào đúng?",
          options: [
            "Chưa ẩn danh: số điện thoại, địa chỉ vẫn xác định được từng người; cần xoá hoặc thay bằng mã, chỉ giữ phần thật sự cần",
            "Đã an toàn vì không còn họ tên; số điện thoại và địa chỉ một mình không đủ để biết khách hàng là ai",
            "Đã an toàn nếu đổi tên file và xoá thông tin người tạo file trong phần thuộc tính trước khi gửi đi",
            "Cần xoá thêm cột Nội dung khiếu nại vì đây là phần nhạy cảm nhất, còn số điện thoại và địa chỉ có thể giữ để AI phân tích"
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
      summary: "Dùng AI viết email, báo cáo nhanh hơn mà vẫn đúng số liệu, đúng chính sách và lập luận chặt.",
      xp: 150,
      sections: [
        {
          h: "Email: đưa đủ dữ kiện, AI chỉ lo câu chữ",
          html: "<p>Prompt viết email tốt cần: người nhận và chức danh, mục đích, dữ kiện cụ thể (số đơn, ngày cũ, ngày mới, lý do), đề xuất bù đắp, giọng văn và độ dài.</p>\n<p>Luôn đọc lại trước khi gửi: AI hay <b>tự thêm cam kết</b> không có thật như \"hoàn tiền 100% trong 24 giờ\". Cam kết sai có thể ràng buộc trách nhiệm của công ty. Cách phòng: đưa chính sách thật vào prompt và dặn \"không hứa ngoài chính sách\".</p>"
        },
        {
          h: "Báo cáo: số từ nguồn chuẩn, lời văn từ AI",
          html: "<ul><li>Số liệu lấy từ Excel hoặc Pivot đã chốt. AI chỉ viết nhận xét dựa trên bảng số đó, theo mẫu cố định (Kết quả, So với kỳ trước, Nguyên nhân, Việc tiếp theo).</li>\n<li><b>Tóm tắt cho lãnh đạo:</b> tối đa 5 gạch đầu dòng, mỗi dòng mở đầu bằng con số, dòng đầu là kết luận, dòng cuối là việc cần lãnh đạo quyết.</li>\n<li><b>Tương quan không phải nhân quả:</b> hai chỉ số cùng tăng không chứng minh cái này gây ra cái kia. Viết \"cùng kỳ\" và xét thêm yếu tố khác (mùa vụ, giá, sản phẩm mới).</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Giám đốc Chi nhánh",
          q: "Anh cần email gửi đối tác xin lùi hạn giao hàng 7 ngày vì nhà cung cấp linh kiện chậm. Prompt nào tạo ra email phù hợp nhất?",
          options: [
            "'Viết email xin lỗi đối tác vì giao hàng chậm, giọng chân thành, chuyên nghiệp' và để AI tự chọn lý do, ngày giao mới cho phù hợp với tình huống",
            "'Viết email thật dài, thể hiện thành ý và xin lỗi nhiều lần, để đối tác thông cảm và đồng ý lùi hạn giao hàng cho công ty mình'",
            "'Email trang trọng gửi anh Tuấn, TP Mua hàng Cty X: xin lùi đơn PO-1125 từ 10/1 sang 17/1 vì linh kiện về chậm; đề xuất giao trước 50%; dưới 180 chữ'",
            "'Viết email nói rõ việc chậm là do nhà cung cấp linh kiện, không phải lỗi của chúng ta, để giữ uy tín công ty với đối tác'"
          ],
          ans: 2,
          exp: "Email công việc cần: người nhận cụ thể, mục đích, dữ kiện (số đơn, ngày), giải pháp đề xuất và giọng văn. Đưa đủ dữ kiện thật vào prompt sẽ tránh việc AI tự bịa chi tiết. Đổ lỗi cho bên thứ ba trong email đối tác là thiếu chuyên nghiệp."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Email",
          q: "AI soạn email gửi khách hàng có câu: 'Chúng tôi cam kết hoàn tiền 100% trong 24 giờ và tặng thêm voucher 500.000đ.' Trong khi chính sách công ty chỉ hoàn tiền trong 7 ngày làm việc. Rủi ro và cách xử lý?",
          options: [
            "Không sao vì khách hàng sẽ hài lòng hơn; công ty có thể bù khoản chênh lệch vào chi phí chăm sóc khách hàng của quý",
            "AI đã tự tạo cam kết không có thật, có thể ràng buộc trách nhiệm công ty; phải sửa theo chính sách và đưa chính sách vào prompt",
            "Chỉ cần xoá phần voucher 500.000đ, vì hoàn tiền 100% trong 24 giờ vẫn có thể làm được nếu báo kế toán xử lý gấp trong ngày cho khách",
            "Gửi email trước cho kịp thời hạn phản hồi khách, sau đó nhắn tin đính chính lại thời gian hoàn tiền qua điện thoại"
          ],
          ans: 1,
          exp: "Email đã gửi là cam kết của công ty. AI hay 'chiều lòng' khách bằng cách hứa quá mức. Người gửi chịu trách nhiệm từng chữ, nên luôn đọc kỹ các con số, thời hạn, cam kết trước khi bấm gửi."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Pro",
          q: "Nhà tuyển dụng hỏi: 'Em sẽ dùng AI như thế nào để rút ngắn thời gian làm báo cáo tuần từ 4 giờ xuống 1 giờ mà vẫn đảm bảo chính xác?' Câu trả lời nào thuyết phục nhất?",
          options: [
            "Đưa file số liệu thô cho AI viết toàn bộ báo cáo, mình chỉ đọc lướt và gửi đi, vì AI tính toán nhanh hơn người",
            "Sao chép báo cáo tuần trước, nhờ AI thay ngày và cập nhật các con số mới, giữ nguyên phần nhận xét",
            "Nhờ AI viết sẵn các mẫu nhận xét chung cho cả tháng, mỗi tuần chọn mẫu phù hợp và điền số liệu vào",
            "Số liệu lấy từ Excel/Pivot đã chốt; AI chỉ viết nhận xét theo mẫu cố định; cuối cùng đối chiếu số trong lời văn với bảng"
          ],
          ans: 3,
          exp: "Phân công rõ: công cụ tính toán lo số liệu, AI lo diễn giải và trình bày, con người lo kiểm tra và chịu trách nhiệm. Đây là câu trả lời thể hiện cả hiệu suất lẫn tư duy kiểm soát chất lượng."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Tài chính",
          q: "Chị gửi em bảng số liệu chi phí 6 tháng và nhờ AI viết 'Tóm tắt dành cho lãnh đạo' (Executive Summary). Bản AI viết dài 2 trang, nhiều tính từ. Em yêu cầu chỉnh lại thế nào?",
          options: [
            "'Tối đa 5 gạch đầu dòng, mỗi dòng 1 câu bắt đầu bằng con số; dòng đầu là kết luận chính, dòng cuối là đề xuất cần quyết định'",
            "'Viết lại hay hơn, chuyên nghiệp hơn và ngắn gọn hơn, phù hợp để trình bày với ban lãnh đạo trong cuộc họp tới, giữ đủ các ý quan trọng'",
            "Giữ nguyên nội dung, nhờ AI chuyển 2 trang thành bảng để lãnh đạo dễ nhìn mà không mất thông tin quan trọng",
            "Tự xoá bớt một nửa nội dung, giữ lại các đoạn có nhiều con số nhất, rồi gửi lãnh đạo xem trước"
          ],
          ans: 0,
          exp: "Lãnh đạo đọc theo nguyên tắc Kim tự tháp (Pyramid Principle): kết luận trước, dẫn chứng sau, kết thúc bằng việc cần quyết định. Ràng buộc định lượng (5 dòng, 1 câu/dòng) hiệu quả hơn nhiều so với 'ngắn gọn'."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Báo cáo",
          q: "Báo cáo do AI viết có câu: 'Chi phí marketing tăng 20% là nguyên nhân khiến doanh thu tăng 15%.' Dữ liệu chỉ cho thấy hai chỉ số cùng tăng trong cùng kỳ. Lỗi lập luận là gì?",
          options: [
            "Thiếu nguồn số liệu: cần ghi rõ số liệu lấy từ hệ thống nào thì lập luận mới có giá trị đáng tin cậy",
            "Thiếu đơn vị tiền tệ và kỳ so sánh, khiến người đọc không biết tăng 20% và 15% là so với lúc nào trong báo cáo",
            "Nhầm tương quan thành nhân quả; nên viết 'cùng kỳ, chi phí marketing tăng 20% và doanh thu tăng 15%' rồi xét thêm yếu tố khác",
            "Không có lỗi: marketing tăng trước và doanh thu tăng sau trong cùng kỳ là đủ để kết luận nhân quả trong báo cáo"
          ],
          ans: 2,
          exp: "AI rất hay tạo ra các câu nhân quả nghe hợp lý. Trong báo cáo cho cấp trên, khẳng định nhân quả sai có thể dẫn đến quyết định sai về ngân sách. Chỉ kết luận nhân quả khi có thử nghiệm hoặc phân tích chứng minh."
        }
      ]
    }
  ],
  tagName: "AI Công Sở"
};
