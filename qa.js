/* =========================================================
   DỮ LIỆU KỸ NĂNG: QUALITY & PROCESS MANAGEMENT
   (Quản lý Quy trình, Chất lượng & Hiệu suất Dự án)
   4 mô-đun · 20 bài · 400 câu tình huống + 95 câu ôn bài trước
   Câu hỏi, đáp án & giải thích: tiếng Việt (giữ thuật ngữ chuyên ngành tiếng Anh)
   File này chỉ chứa nội dung; giao diện và bộ chấm điểm nằm trong index.html.
   Đăng ký vào window.SKILLS.qa (giữ id 'qa' để không mất tiến độ đã lưu).
   Định dạng câu hỏi: q = câu hỏi | o = 4 lựa chọn | a = vị trí đáp án đúng (0-3)
                      e = giải thích | w = vì sao từng lựa chọn sai ('' ở vị trí đáp án đúng)
   ========================================================= */
(function(){

const MODULES = [
{
"id": "qa1",
"name": "Process Design & Quality Standards",
"short": "Process & ISO",
"icon": "🏛️",
"color": "#a78bfa",
"locked": false,
"kicker": "Mô-đun 1 · Khởi tạo dự án",
"title": "Process Design & Quality Standards",
"desc": "Dựng hệ thống chất lượng ngay từ đầu dự án: chuẩn ISO 9001, vòng PDCA, mô tả quá trình bằng SIPOC, chuẩn hoá bằng SOP và kiểm soát giai đoạn bằng Quality Gates & Acceptance Criteria.",
"road": [
"ISO 9001 & QMS",
"PDCA & Kaizen",
"SIPOC & Process Mapping",
"SOP & Document Control",
"Quality Gates & Acceptance Criteria"
]
},
{
"id": "qa2",
"name": "Operational QA & Delivery Control",
"short": "Operational QA",
"icon": "🏭",
"color": "#f472b6",
"locked": false,
"kicker": "Mô-đun 2 · Vận hành",
"title": "Operational QA & Delivery Control",
"desc": "Kiểm soát chất lượng hằng ngày: IQC/IPQC/OQC và AQL, hiệu chuẩn thiết bị đo, 7 QC Tools với Check Sheet, Histogram, năng lực quá trình Cp/Cpk và Control Chart để bảo vệ chất lượng lẫn tiến độ giao hàng.",
"road": [
"IQC, IPQC, OQC & AQL",
"Calibration & MSA",
"7 QC Tools & Check Sheet",
"Histogram & Cp/Cpk",
"Control Chart & Delivery Control"
]
},
{
"id": "qa3",
"name": "Root Cause Analysis & Risk Prevention",
"short": "RCA & Risk",
"icon": "🔎",
"color": "#fb923c",
"locked": false,
"kicker": "Mô-đun 3 · Phân tích & Phòng ngừa",
"title": "Root Cause Analysis & Risk Prevention",
"desc": "Giải quyết vấn đề tận gốc và phòng ngừa rủi ro: 8D và containment, Fishbone/Ishikawa 6M, 5 Whys, Pareto 80/20 và FMEA.",
"road": [
"Problem Definition, Containment & 8D",
"Fishbone (Ishikawa) & 6M",
"5 Whys",
"Pareto 80/20",
"FMEA"
]
},
{
"id": "qa4",
"name": "Project Performance & Action Plan",
"short": "Performance",
"icon": "🎯",
"color": "#22d3ee",
"locked": false,
"kicker": "Mô-đun 4 · Hiệu suất & Hành động",
"title": "Project Performance & Action Plan",
"desc": "Đo lường và điều hành hiệu suất dự án: Leading vs Lagging KPIs, quản lý SLA, hệ thống CAPA, Action Plan 5W1H và ma trận RACI, kết thúc bằng buổi Project Performance Review.",
"road": [
"Leading vs Lagging KPIs",
"SLA Management",
"CAPA",
"5W1H Action Plan",
"RACI & Performance Review"
]
}
];

const LESSONS = [
{
"id": "qa1l1",
"module": "qa1",
"no": 1,
"title": "Quality Management & ISO 9001",
"summary": "QMS, 7 nguyên tắc quản lý chất lượng, tiếp cận theo quá trình, tư duy dựa trên rủi ro và QA khác QC thế nào.",
"time": "25 phút",
"sections": [
{
"ic": "🏛️",
"h": "Quality là gì trong ngôn ngữ quản trị?",
"html": "<p>Trong môi trường làm việc với Client quốc tế, <b>Quality</b> không có nghĩa là \"hàng xịn\", mà là <b>\"meeting requirements consistently\"</b>: đáp ứng đúng yêu cầu đã cam kết, lần nào cũng như lần nào.</p>\n<ul>\n<li><b>Quality Assurance (QA):</b> phòng ngừa, xây hệ thống và quy trình để lỗi <i>không xảy ra</i>. <span class=\"muted\">– \"Are we doing things right?\"</span></li>\n<li><b>Quality Control (QC):</b> phát hiện, kiểm tra sản phẩm để lỗi <i>không lọt ra ngoài</i>. <span class=\"muted\">– \"Is the output right?\"</span></li>\n<li><b>Quality Management System (QMS):</b> toàn bộ chính sách, quy trình, hồ sơ, trách nhiệm giúp tổ chức quản lý chất lượng một cách hệ thống.</li>\n</ul>\n<div class=\"note\">💡 Câu nói hay dùng khi họp: <i>\"QA is process-oriented and preventive; QC is product-oriented and detective.\"</i></div>\n"
},
{
"ic": "📘",
"h": "ISO 9001 là gì?",
"html": "<p><b>ISO 9001</b> là tiêu chuẩn quốc tế về <b>QMS</b>, áp dụng được cho mọi ngành: sản xuất, dịch vụ, phần mềm, logistics. Phiên bản hiện hành dùng cấu trúc 10 điều khoản (High-Level Structure), trong đó các điều khoản 4–10 là yêu cầu:</p>\n<ol class=\"steps\">\n<li><b>Context of the organization (4):</b> hiểu bối cảnh, các bên liên quan (interested parties), phạm vi QMS.</li>\n<li><b>Leadership (5):</b> lãnh đạo cam kết, ban hành Quality Policy, phân công trách nhiệm.</li>\n<li><b>Planning (6):</b> xử lý rủi ro và cơ hội, đặt Quality Objectives.</li>\n<li><b>Support (7):</b> nguồn lực, năng lực, thiết bị đo, thông tin dạng văn bản (documented information).</li>\n<li><b>Operation (8):</b> hoạch định, thiết kế, mua hàng, sản xuất, kiểm soát đầu ra không phù hợp.</li>\n<li><b>Performance evaluation (9):</b> đo lường, đánh giá nội bộ (internal audit), xem xét của lãnh đạo (management review).</li>\n<li><b>Improvement (10):</b> xử lý sự không phù hợp (nonconformity), hành động khắc phục, cải tiến liên tục.</li>\n</ol>\n<p>Các điều khoản 4–10 bám theo vòng <b>PDCA</b>: Plan (4–6), Do (7–8), Check (9), Act (10).</p>\n"
},
{
"ic": "🧭",
"h": "7 nguyên tắc quản lý chất lượng",
"html": "<ul>\n<li><b>Customer focus:</b> đáp ứng và vượt kỳ vọng khách hàng.</li>\n<li><b>Leadership:</b> lãnh đạo tạo định hướng thống nhất.</li>\n<li><b>Engagement of people:</b> nhân sự có năng lực, được trao quyền.</li>\n<li><b>Process approach:</b> quản lý hoạt động như các quá trình liên kết, có đầu vào và đầu ra.</li>\n<li><b>Improvement:</b> cải tiến liên tục.</li>\n<li><b>Evidence-based decision making:</b> ra quyết định dựa trên dữ liệu.</li>\n<li><b>Relationship management:</b> quản lý quan hệ với nhà cung cấp, đối tác.</li>\n</ul>\n<div class=\"note warn\">⚠️ <b>Risk-based thinking</b> không phải một nguyên tắc riêng nhưng xuyên suốt ISO 9001: nghĩ trước điều gì có thể sai để phòng ngừa, thay vì chờ lỗi rồi mới sửa.</div>\n"
},
{
"ic": "🔍",
"h": "Chứng nhận và đánh giá (Audit)",
"html": "<ul>\n<li><b>Internal audit (1st party):</b> công ty tự đánh giá QMS của mình.</li>\n<li><b>Supplier audit (2nd party):</b> khách hàng đánh giá nhà cung cấp.</li>\n<li><b>Certification audit (3rd party):</b> tổ chức chứng nhận độc lập đánh giá để cấp chứng chỉ, thường hiệu lực 3 năm, có surveillance audit hằng năm.</li>\n</ul>\n<p>Kết quả audit được phân loại: <b>Major nonconformity</b> (hệ thống hỏng, có thể mất chứng nhận), <b>Minor nonconformity</b> (sai sót đơn lẻ), <b>Observation / Opportunity for Improvement (OFI)</b> (gợi ý cải tiến).</p>\n"
}
],
"caseStudy": "<p><b>Case: Project Lotus.</b> Bạn vừa được bổ nhiệm làm <b>Quality &amp; Process Lead</b> tại <b>LotusHome</b>, công ty sản xuất nồi cơm điện thông minh RC-500 (nhà máy Bình Dương) và vận hành trung tâm bảo hành. Client châu Âu yêu cầu nhà cung cấp phải có <b>ISO 9001</b> trước khi ký hợp đồng 3 năm.</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Tình trạng hiện tại</th><th>Ghi chú</th></tr>\n<tr><td>Quy trình sản xuất</td><td>Chủ yếu truyền miệng, mỗi ca làm một kiểu</td></tr>\n<tr><td>Kiểm tra chất lượng</td><td>Chỉ kiểm cuối chuyền, tỉ lệ lỗi 4,2%</td></tr>\n<tr><td>Khiếu nại khách hàng</td><td>38 vụ/quý, xử lý thủ công qua email</td></tr>\n<tr><td>Quality Policy</td><td>Chưa có</td></tr>\n<tr><td>Internal audit</td><td>Chưa từng thực hiện</td></tr>\n</table></div>\n<p class=\"small muted\">Mục tiêu của bạn: dựng QMS đạt chuẩn ISO 9001 trong 9 tháng.</p>\n",
"questions": [
{
"q": "Client châu Âu hỏi: \"Công ty bạn đã có chứng nhận ISO 9001 chưa?\". ISO 9001 chứng nhận điều gì?",
"o": [
"Sản phẩm của tổ chức đáp ứng luật an toàn điện của EU khi xuất khẩu",
"Mọi nồi cơm điện RC-500 xuất xưởng đều không có lỗi và đạt chất lượng",
"Tổ chức vận hành một Hệ thống quản lý chất lượng (QMS) đáp ứng các yêu cầu của tiêu chuẩn",
"Nhà máy đang dùng công nghệ tự động hoá mới nhất trên mọi chuyền sản xuất"
],
"a": 2,
"e": "ISO 9001 là chuẩn quốc tế cho <b>QMS</b> (Quality Management System). Client hỏi câu này để biết bạn có <b>hệ thống</b> giúp chất lượng ổn định lâu dài hay không. Trong thực tế, khi trả lời Client nên nói rõ phạm vi chứng nhận (scope), ví dụ \"Design and manufacture of household rice cookers\".",
"w": [
"An toàn điện là chứng nhận sản phẩm (ví dụ CE), khác với ISO 9001 là chuẩn hệ thống quản lý.",
"ISO 9001 chứng nhận HỆ THỐNG quản lý, không bảo đảm từng sản phẩm không lỗi. Chất lượng sản phẩm cụ thể do tiêu chuẩn sản phẩm (ví dụ an toàn điện IEC) quy định.",
"",
"ISO 9001 không yêu cầu công nghệ cụ thể nào; nó yêu cầu quá trình được kiểm soát và cải tiến."
]
},
{
"q": "Hiện LotusHome chỉ kiểm tra sản phẩm ở cuối chuyền. Nhận định nào mô tả đúng nhất tình trạng này?",
"o": [
"Công ty đang làm Đảm bảo chất lượng (QA) rất tốt vì đã kiểm tra 100% sản phẩm cuối chuyền để chặn lỗi ra",
"Công ty hoàn toàn không có hoạt động chất lượng nào, kể cả kiểm tra sản phẩm",
"Công ty dựa vào Kiểm soát chất lượng (QC – phát hiện lỗi) và thiếu Đảm bảo chất lượng (QA – phòng ngừa)",
"Đây là cách làm chuẩn, vì kiểm tra cuối chuyền là yêu cầu cốt lõi của ISO 9001"
],
"a": 2,
"e": "Kiểm cuối chuyền là <b>QC</b>: lỗi đã xảy ra, chỉ ngăn nó không ra tới khách. <b>QA</b> là thiết kế quy trình, đào tạo, kiểm soát đầu vào để lỗi không sinh ra. Tỉ lệ lỗi 4,2% cho thấy công ty đang \"bắt lỗi\" chứ chưa \"phòng lỗi\", nên chi phí sửa chữa và phế phẩm sẽ cao.",
"w": [
"Kiểm cuối chuyền là phát hiện lỗi trên sản phẩm (QC), chưa phải xây hệ thống phòng ngừa (QA).",
"Vẫn có hoạt động QC (kiểm cuối chuyền), chỉ là thiếu QA.",
"",
"ISO 9001 nhấn mạnh tiếp cận theo quá trình và phòng ngừa, không coi kiểm cuối là trọng tâm."
]
},
{
"q": "Quản đốc nhà máy nói: \"QA với QC là một thôi.\" Cách trả lời chính xác nhất trong cuộc họp quản lý là gì?",
"o": [
"\"Đúng vậy, cả hai đều là kiểm tra thành phẩm, chỉ khác tên gọi theo từng nhà máy.\"",
"\"QA hướng vào quá trình và phòng ngừa; QC hướng vào sản phẩm và phát hiện lỗi.\"",
"\"QC do cấp quản lý làm để giám sát, còn QA do công nhân làm ngay trên chuyền.\"",
"\"QA chỉ cần cho dự án phần mềm, còn nhà máy chỉ cần QC là đủ.\""
],
"a": 1,
"e": "Đây là câu \"chuẩn\" để dùng trong họp. <b>QA</b> hướng vào <b>quá trình</b> (process) và <b>phòng ngừa</b>; <b>QC</b> hướng vào <b>sản phẩm</b> (product) và <b>phát hiện</b>. Hai bên bổ sung cho nhau: QC cung cấp dữ liệu lỗi, QA dùng dữ liệu đó để sửa quy trình.",
"w": [
"Đây chính là hiểu lầm cần sửa: chỉ QC mới tập trung kiểm sản phẩm.",
"",
"Phân biệt QA/QC dựa trên bản chất (phòng ngừa/phát hiện), không dựa trên cấp bậc người làm.",
"QA áp dụng mọi ngành: sản xuất, dịch vụ, xây dựng, phần mềm."
]
},
{
"q": "Mỗi ca \"làm theo một kiểu\", không có trình tự các bước được quy định. Nguyên tắc nào của ISO 9001 đang bị vi phạm?",
"o": [
"Hướng vào khách hàng (Customer focus)",
"Quản lý mối quan hệ (Relationship management)",
"Vai trò lãnh đạo (Leadership)",
"Tiếp cận theo quá trình (Process approach)"
],
"a": 3,
"e": "<b>Process approach</b> yêu cầu quản lý công việc như các quá trình có đầu vào, các bước, đầu ra và người chịu trách nhiệm rõ ràng. \"Mỗi ca một kiểu\" nghĩa là quá trình không được định nghĩa, nên kết quả biến động. Cách xử lý thực tế: vẽ sơ đồ quá trình và viết SOP thống nhất cho 3 ca.",
"w": [
"Vấn đề ở đây là cách tổ chức công việc, chưa nói tới khách hàng.",
"Nguyên tắc này nói về nhà cung cấp và đối tác bên ngoài.",
"Lãnh đạo có liên quan gián tiếp, nhưng vấn đề trực tiếp là thiếu quá trình chuẩn.",
""
]
},
{
"q": "CEO muốn chọn dòng sản phẩm nào cải tiến trước \"theo cảm tính\". Bạn nên nhắc anh ấy nguyên tắc nào?",
"o": [
"Ra quyết định dựa trên bằng chứng (Evidence-based decision making)",
"Sự tham gia của mọi người (Engagement of people) trong quyết định quan trọng",
"Cải tiến liên tục (Improvement) ở mọi dòng sản phẩm",
"Tiếp cận theo quá trình (Process approach) khi chọn ưu tiên"
],
"a": 0,
"e": "<b>Evidence-based decision making</b>: quyết định dựa trên dữ liệu đã phân tích (tỉ lệ lỗi, chi phí, khiếu nại). Câu tiếng Anh lịch sự khi họp: <i>\"Let's prioritize based on defect and complaint data rather than assumptions.\"</i>",
"w": [
"",
"Nguyên tắc này nói về năng lực và sự tham gia của nhân sự.",
"Cải tiến là mục tiêu, nhưng nguyên tắc bị vi phạm là cách RA QUYẾT ĐỊNH.",
"Không liên quan trực tiếp đến cách chọn ưu tiên."
]
},
{
"q": "Điều khoản nào của ISO 9001 bao gồm đánh giá nội bộ (internal audit) và xem xét của lãnh đạo (management review)?",
"o": [
"Điều 6 – Hoạch định (Planning) và mục tiêu chất lượng",
"Điều 8 – Vận hành (Operation) và kiểm soát quá trình",
"Điều 10 – Cải tiến (Improvement) và hành động khắc phục khi có lỗi",
"Điều 9 – Đánh giá kết quả hoạt động (Performance evaluation)"
],
"a": 3,
"e": "<b>Clause 9 – Performance evaluation</b> gồm: đo lường và giám sát (9.1), internal audit (9.2), management review (9.3). Đây là bước <b>Check</b> trong PDCA của cả hệ thống.",
"w": [
"Planning nói về rủi ro, cơ hội và mục tiêu chất lượng.",
"Operation nói về sản xuất, cung cấp dịch vụ.",
"Improvement xử lý nonconformity và hành động khắc phục, là bước sau khi đã đánh giá.",
""
]
},
{
"q": "Các điều khoản của ISO 9001 tương ứng với từng bước của vòng PDCA. Cách ghép nào đúng?",
"o": [
"Plan = Điều 4–6, Do = Điều 7–8, Check = Điều 9, Act = Điều 10",
"Plan = Điều 8, Do = Điều 9, Check = Điều 7, Act = Điều 4–6",
"Plan = Điều 9, Do = Điều 10, Check = Điều 4–6, Act = Điều 7–8 của tiêu chuẩn",
"ISO 9001 không liên quan đến PDCA, hai thứ dùng riêng biệt"
],
"a": 0,
"e": "Ghi nhớ nhanh: <b>4–6 Plan</b> (bối cảnh, lãnh đạo, hoạch định) → <b>7–8 Do</b> (hỗ trợ, vận hành) → <b>9 Check</b> (đánh giá) → <b>10 Act</b> (cải tiến). Khi chuẩn bị audit, bạn có thể dùng bản đồ này để kiểm tra mình đã có bằng chứng cho từng bước chưa.",
"w": [
"",
"Clause 8 (Operation) là Do, Clause 7 (Support) cũng là Do.",
"Clause 9 là Check, Clause 10 là Act.",
"ISO 9001 nêu rõ QMS vận hành theo chu trình PDCA."
]
},
{
"q": "LotusHome chưa có Chính sách chất lượng (Quality Policy). Theo ISO 9001, ai chịu trách nhiệm ban hành?",
"o": [
"Lãnh đạo cao nhất (Top management)",
"Tổ chức chứng nhận bên ngoài (Certification body)",
"Nhân viên kiểm tra QC (QC inspector)",
"Client đặt hàng (Customer)"
],
"a": 0,
"e": "Clause 5 (Leadership) yêu cầu <b>Top management</b> ban hành Quality Policy và bảo đảm nó được truyền đạt, thấu hiểu. Với vai trò Quality Lead, bạn soạn thảo (draft), nhưng CEO phải phê duyệt và cam kết; nếu không, auditor sẽ đánh giá là thiếu cam kết lãnh đạo.",
"w": [
"",
"Tổ chức chứng nhận chỉ đánh giá, không viết chính sách giúp.",
"Nhân viên QC thực thi, không ban hành chính sách.",
"Client có thể yêu cầu, nhưng không ban hành chính sách cho công ty bạn."
]
},
{
"q": "Trong buổi đánh giá chứng nhận, chuyên gia đánh giá phát hiện thiếu hồ sơ hiệu chuẩn của 2 trong 40 thiết bị đo. Phát hiện này nhiều khả năng được phân loại là gì?",
"o": [
"Điểm không phù hợp nhẹ (Minor nonconformity)",
"Điểm không phù hợp nặng (Major nonconformity)",
"Chỉ là ghi nhận, không cần hành động",
"Tự động huỷ chứng chỉ"
],
"a": 0,
"e": "Hệ thống hiệu chuẩn vẫn tồn tại (38/40 đầy đủ), chỉ có sai sót đơn lẻ → <b>Minor nonconformity</b>. Bạn phải gửi kế hoạch khắc phục (corrective action plan) trong thời hạn auditor yêu cầu. Nếu 0/40 có hồ sơ, đó mới là <b>Major</b>.",
"w": [
"",
"Major là khi cả một yêu cầu bị bỏ qua hoặc hệ thống bị hỏng, ví dụ không hề có chương trình hiệu chuẩn.",
"Thiếu hồ sơ là không đáp ứng yêu cầu, nên phải xử lý chứ không chỉ là ghi nhận.",
"Một lỗi nhỏ đơn lẻ không dẫn đến huỷ chứng nhận."
]
},
{
"q": "Đội chất lượng của Client dự định đến nhà máy đánh giá QMS của bạn trước khi ký hợp đồng. Đây là loại đánh giá nào?",
"o": [
"Đánh giá bên thứ hai (Second-party audit)",
"Đánh giá bên thứ nhất (First-party audit) do chính nhà máy tự làm",
"Đánh giá bên thứ ba (Third-party audit)",
"Thanh tra tuân thủ của cơ quan nhà nước"
],
"a": 0,
"e": "Khách hàng đánh giá nhà cung cấp = <b>Second-party audit</b> (supplier audit). Mẹo chuẩn bị: hỏi trước checklist của Client, chuẩn bị bằng chứng (records) cho các quá trình họ quan tâm nhất như kiểm soát đầu vào và xử lý khiếu nại.",
"w": [
"",
"First-party là công ty tự đánh giá chính mình (internal audit).",
"Third-party do tổ chức chứng nhận độc lập thực hiện.",
"Đây là khách hàng, không phải cơ quan nhà nước."
]
},
{
"q": "Đâu là một Mục tiêu chất lượng (Quality Objective) được viết tốt?",
"o": [
"\"Nâng cao chất lượng.\"",
"\"Trở thành thương hiệu nồi cơm điện số 1 thế giới trong 5 năm tới.\"",
"\"Kiểm tra nhiều sản phẩm hơn mỗi ngày.\"",
"\"Giảm tỉ lệ lỗi cuối chuyền từ 4,2% xuống 2,0% trước Q4.\""
],
"a": 3,
"e": "ISO 9001 Clause 6.2 yêu cầu Quality Objectives phải <b>measurable</b>, có người chịu trách nhiệm, thời hạn và cách đánh giá. Mục tiêu tốt có đủ: chỉ số (defect rate), mức hiện tại (4,2%), mức đích (2,0%) và hạn (Q4).",
"w": [
"Không đo được, không có thời hạn.",
"Đây là tầm nhìn (vision), không đo lường được.",
"Đây là hoạt động, không phải kết quả chất lượng có thể đo.",
""
]
},
{
"q": "\"Tư duy dựa trên rủi ro\" (risk-based thinking) trong ISO 9001 nghĩa là gì?",
"o": [
"Né tránh mọi dự án có rủi ro để bảo đảm chất lượng luôn ổn định cho khách hàng trong mọi tình huống",
"Tuyển một chuyên viên quản lý rủi ro cho mỗi phòng ban để theo dõi mọi sự cố",
"Mua bảo hiểm cho mọi sản phẩm để bù đắp thiệt hại khi có sự cố chất lượng",
"Nhận diện trước những gì có thể sai (và cả cơ hội) rồi lên kế hoạch hành động để xử lý"
],
"a": 3,
"e": "<b>Risk-based thinking</b> là thói quen hỏi \"Điều gì có thể sai? Hậu quả ra sao? Ta làm gì trước?\" khi lập kế hoạch. Ví dụ với Project Lotus: nhà cung cấp nồi lõi chỉ có 1 nguồn → rủi ro đứt hàng → lên phương án nhà cung cấp thứ 2. Ở Mô-đun 3 bạn sẽ dùng FMEA để làm điều này một cách bài bản.",
"w": [
"Không phải né rủi ro mà là nhận diện và kiểm soát nó.",
"ISO không yêu cầu chức danh riêng.",
"Bảo hiểm chỉ chuyển giao rủi ro tài chính, không phải tư duy dựa trên rủi ro.",
""
]
},
{
"q": "Một công nhân hỏi: \"Sao phải lưu hồ sơ của mọi lần kiểm tra?\" Câu trả lời tốt nhất là gì?",
"o": [
"\"Hồ sơ là bằng chứng khách quan cho thấy quá trình đã được thực hiện và kết quả đạt yêu cầu.\"",
"\"Vì chuyên gia đánh giá thích giấy tờ, có đủ hồ sơ thì buổi đánh giá sẽ qua nhanh.\"",
"\"Chỉ cần lưu hồ sơ khi khách hàng khiếu nại, còn bình thường thì không cần thiết.\"",
"\"Vì ISO 9001 bắt buộc mọi tài liệu và hồ sơ phải là bản giấy có chữ ký tay.\""
],
"a": 0,
"e": "Trong ISO 9001, hồ sơ là <b>documented information</b> dùng làm <b>objective evidence</b> (bằng chứng khách quan). Khi Client hỏi \"How do you know batch 2412 passed?\", bạn chỉ cần mở hồ sơ kiểm tra. Không có hồ sơ = không có bằng chứng = coi như chưa làm.",
"w": [
"",
"Lý do này làm nhân viên coi hồ sơ là hình thức.",
"Hồ sơ cần thường xuyên, không chỉ khi có khiếu nại.",
"ISO cho phép hồ sơ điện tử."
]
},
{
"q": "Nhận được một khiếu nại nhỏ về nắp nồi bị trầy. Theo ngôn ngữ QMS, nắp bị trầy là:",
"o": [
"Một rủi ro chất lượng (Risk)",
"Một sự không phù hợp (Nonconformity)",
"Một cơ hội cải tiến (OFI)",
"Một mục tiêu chất lượng (Objective) cần đặt lại"
],
"a": 1,
"e": "<b>Nonconformity</b> = không đáp ứng một yêu cầu (non-fulfillment of a requirement). Lid bị trầy không đạt tiêu chuẩn ngoại quan. Clause 10.2 yêu cầu: xử lý ngay (correction), tìm nguyên nhân và hành động khắc phục (corrective action) để không tái diễn.",
"w": [
"Rủi ro là điều CÓ THỂ xảy ra; ở đây lỗi đã xảy ra.",
"",
"OFI là gợi ý cải tiến, không phải sản phẩm không đạt yêu cầu.",
"Mục tiêu chất lượng là đích cần đạt."
]
},
{
"q": "Bên liên quan (interested party) nào thường KHÔNG được xét đến khi xác định bối cảnh QMS của LotusHome?",
"o": [
"Khách hàng và người dùng cuối của nồi cơm điện ở mọi thị trường",
"Lịch liên hoan nội bộ của nhân viên công ty đối thủ",
"Cơ quan quản lý nhà nước về an toàn điện",
"Nhà cung cấp mâm nhiệt và linh kiện điện"
],
"a": 1,
"e": "Clause 4.2 yêu cầu xác định <b>interested parties</b> có ảnh hưởng tới khả năng đáp ứng yêu cầu: khách hàng, nhà cung cấp, cơ quan quản lý, nhân viên, chủ sở hữu. Lịch liên hoan của đối thủ không ảnh hưởng tới QMS của bạn.",
"w": [
"Đây là bên liên quan quan trọng nhất.",
"",
"Cơ quan quản lý là bên liên quan bắt buộc.",
"Nhà cung cấp ảnh hưởng trực tiếp đến chất lượng."
]
},
{
"q": "Chứng chỉ đã được cấp. Tổ chức chứng nhận làm gì để bảo đảm QMS vẫn hiệu lực trong chu kỳ 3 năm?",
"o": [
"Không làm gì thêm cho đến lúc tái chứng nhận vào cuối chu kỳ 3 năm",
"Thực hiện đánh giá giám sát (surveillance audit) định kỳ, thường mỗi năm một lần",
"Yêu cầu CEO gửi báo cáo chất lượng hằng tháng để theo dõi từ xa",
"Lắp camera trong nhà máy để giám sát việc tuân thủ quy trình hằng ngày"
],
"a": 1,
"e": "Chu kỳ chứng nhận ISO 9001 thường là 3 năm: <b>certification audit</b> → <b>surveillance audit</b> năm 1 và năm 2 → <b>recertification audit</b>. Vì vậy QMS phải chạy thật hằng ngày, không thể \"làm hồ sơ cho đẹp\" một lần rồi thôi.",
"w": [
"Không đúng, có đánh giá giám sát hằng năm.",
"",
"Không phải thông lệ của chứng nhận ISO.",
"Không phải phương pháp đánh giá ISO."
]
},
{
"q": "Đội của bạn coi ISO 9001 là \"thêm giấy tờ\". Cách nào giúp tăng sự tham gia hiệu quả nhất?",
"o": [
"Phạt bất kỳ ai bỏ qua việc ghi hồ sơ, và công bố danh sách vi phạm mỗi tuần",
"Để tư vấn viên tự viết toàn bộ quy trình cho nhanh, đội chỉ cần ký xác nhận",
"Cho công nhân cùng vẽ quy trình của chính họ và cho họ thấy dữ liệu giúp giảm làm lại",
"Hoãn ISO đến khi đội có động lực hơn, tránh ép mọi người làm khi chưa sẵn sàng với hệ thống mới"
],
"a": 2,
"e": "Nguyên tắc <b>Engagement of people</b>: người trực tiếp làm hiểu quy trình rõ nhất. Cho họ tham gia vẽ quy trình và thấy lợi ích (ít làm lại, ít bị khiển trách) giúp QMS sống thật. Đây cũng là bí quyết làm ISO \"không giấy tờ thừa\".",
"w": [
"Đe doạ tạo đối phó, không tạo cam kết.",
"Hệ thống do người ngoài viết thường không khớp thực tế.",
"",
"Trì hoãn không giải quyết gốc rễ và có thể mất hợp đồng."
]
},
{
"q": "Câu nào mô tả đúng nhất phạm vi (scope) QMS của LotusHome?",
"o": [
"\"Chúng tôi làm chất lượng cho mọi sản phẩm và mọi khách hàng của công ty.\"",
"\"Thiết kế, sản xuất và dịch vụ hậu mãi nồi cơm điện gia dụng tại nhà máy Bình Dương.\"",
"\"Mọi sản phẩm của mọi công ty sản xuất đồ gia dụng tại Việt Nam.\"",
"\"Chỉ phòng tài chính và kế toán tại văn phòng chính ở TP.HCM.\""
],
"a": 1,
"e": "<b>Scope</b> (Clause 4.3) phải nêu rõ sản phẩm/dịch vụ và địa điểm áp dụng. Phạm vi rõ giúp auditor biết đánh giá đâu và giúp Client hiểu chứng chỉ có bao phủ sản phẩm họ mua hay không.",
"w": [
"Quá chung, không xác định được phạm vi.",
"",
"Phạm vi phải là của chính tổ chức.",
"Tài chính không phải quá trình tạo sản phẩm chính."
]
},
{
"q": "Sau buổi đánh giá, chuyên gia ghi: \"Nên số hoá sổ khiếu nại để phân tích xu hướng tốt hơn.\" Đây là:",
"o": [
"Điểm không phù hợp nặng (Major nonconformity) cần khắc phục ngay",
"Điểm không phù hợp nhẹ (Minor nonconformity)",
"Cơ hội cải tiến (OFI – Opportunity for improvement)",
"Một khiếu nại của khách hàng"
],
"a": 2,
"e": "<b>OFI / Observation</b> là gợi ý giúp hệ thống tốt hơn, không bắt buộc xử lý. Tuy vậy, Quality Lead giỏi thường đưa OFI vào kế hoạch cải tiến, vì đó là \"tư vấn miễn phí\" từ chuyên gia.",
"w": [
"Không có yêu cầu nào bị vi phạm.",
"Không có yêu cầu nào bị vi phạm.",
"",
"Đây là nhận xét của auditor, không phải khiếu nại."
]
},
{
"q": "Câu nào báo cáo kết quả đánh giá cho Client chuyên nghiệp nhất?",
"o": [
"\"Chúng tôi được đề xuất cấp chứng nhận với 0 điểm không phù hợp nặng và 2 điểm nhẹ; hành động khắc phục sẽ hoàn tất trước 30/6.\"",
"\"Chúng tôi đạt rồi, không vấn đề gì cả; chứng chỉ sẽ được gửi sang ngay khi tổ chức chứng nhận phát hành.\"",
"\"Chuyên gia đánh giá khá khó tính, nhưng chúng tôi đã tranh luận và thắng ở hầu hết các điểm bị nêu.\"",
"\"Có vài vấn đề được phát hiện trong buổi đánh giá, nhưng chi tiết là thông tin nội bộ của công ty, không chia sẻ được với khách hàng.\""
],
"a": 0,
"e": "Báo cáo cho Client nên <b>có số liệu, minh bạch và kèm cam kết hành động</b>: số lỗi theo loại + hạn đóng hành động khắc phục. Đây là văn phong chuẩn khi làm việc với Management quốc tế. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>We were recommended for certification with 0 major and 2 minor nonconformities; corrective actions will be closed by 30 June.</i></span>",
"w": [
"",
"Thiếu dữ liệu, nghe chủ quan.",
"Không chuyên nghiệp, tập trung vào tranh cãi.",
"Thiếu minh bạch, làm giảm niềm tin của Client."
]
}
]
},
{
"id": "qa1l2",
"module": "qa1",
"no": 2,
"title": "PDCA Cycle & Continuous Improvement",
"summary": "Plan, Do, Check, Act; Kaizen; cách chạy một vòng cải tiến nhỏ có dữ liệu và chuẩn hoá kết quả.",
"time": "25 phút",
"sections": [
{
"ic": "🔄",
"h": "PDCA là gì?",
"html": "<p><b>PDCA</b> (Plan – Do – Check – Act), còn gọi là vòng Deming, là chu trình cải tiến liên tục, nền móng của ISO 9001 và Lean.</p>\n<ol class=\"steps\">\n<li><b>Plan:</b> xác định vấn đề, đo hiện trạng (baseline), tìm nguyên nhân, đặt mục tiêu và kế hoạch thử nghiệm.</li>\n<li><b>Do:</b> thực hiện giải pháp ở <b>quy mô nhỏ</b> (pilot), ghi nhận dữ liệu.</li>\n<li><b>Check:</b> so sánh kết quả với mục tiêu và baseline. Giải pháp có hiệu quả không? Có tác dụng phụ không?</li>\n<li><b>Act:</b> nếu hiệu quả → <b>standardize</b> (chuẩn hoá vào SOP, đào tạo, nhân rộng). Nếu không → điều chỉnh và quay lại Plan.</li>\n</ol>\n<div class=\"note\">💡 Sai lầm phổ biến: nhảy thẳng từ \"có ý tưởng\" sang \"triển khai toàn nhà máy\" mà bỏ qua Check. Khi đó bạn không biết giải pháp thật sự có tác dụng hay không.</div>\n"
},
{
"ic": "📏",
"h": "Baseline, Target và Pilot",
"html": "<ul>\n<li><b>Baseline:</b> số liệu hiện trạng trước khi cải tiến, ví dụ tỉ lệ lỗi 4,2% trong 8 tuần.</li>\n<li><b>Target:</b> mục tiêu đo được, ví dụ 2,0% trước Q4.</li>\n<li><b>Pilot:</b> thử trên 1 chuyền / 1 ca / 2 tuần để hạn chế rủi ro.</li>\n<li><b>Countermeasure:</b> biện pháp đối phó nguyên nhân gốc.</li>\n</ul>\n<p>Câu tiếng Anh hay dùng: <i>\"We will pilot the new fixture on Line 2 for two weeks and compare against the baseline.\"</i></p>\n"
},
{
"ic": "🌱",
"h": "Kaizen và SDCA",
"html": "<p><b>Kaizen</b> (tiếng Nhật: \"thay đổi tốt hơn\") là triết lý cải tiến nhỏ, liên tục, có sự tham gia của mọi người. Mỗi Kaizen là một vòng PDCA nhỏ.</p>\n<p>Sau khi cải tiến thành công, ta duy trì bằng <b>SDCA</b> (Standardize – Do – Check – Act): giữ chuẩn mới ổn định trước khi chạy vòng PDCA tiếp theo. Hình ảnh hay dùng: PDCA đẩy quả bóng lên dốc, SDCA là <b>cái chặn</b> giữ bóng không lăn ngược lại.</p>\n"
},
{
"ic": "🆚",
"h": "PDCA và DMAIC",
"html": "<p><b>DMAIC</b> (Define – Measure – Analyze – Improve – Control) là phiên bản chi tiết của Six Sigma cho các dự án lớn, nhiều dữ liệu. Có thể đối chiếu tương ứng: Define + Measure + Analyze ≈ Plan; Improve ≈ Do + Check; Control ≈ Act.</p>\n<p>Dự án nhỏ, cần nhanh → PDCA. Vấn đề phức tạp, biến động lớn → DMAIC.</p>\n"
}
],
"caseStudy": "<p><b>Case: Line 2 – Lid scratches.</b> Tỉ lệ nắp nồi RC-500 bị trầy xước ở chuyền 2 cao bất thường. Bạn thu thập dữ liệu 8 tuần:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Giai đoạn</th><th class=\"num\">Sản lượng</th><th class=\"num\">Nắp trầy</th><th class=\"num\">Tỉ lệ</th></tr>\n<tr><td>Tuần 1–8 (baseline)</td><td class=\"num\">40.000</td><td class=\"num\">1.200</td><td class=\"num\">3,0%</td></tr>\n<tr><td>Pilot đệm cao su (tuần 9–10, chỉ ca A)</td><td class=\"num\">5.000</td><td class=\"num\">60</td><td class=\"num\">1,2%</td></tr>\n<tr><td>Ca B, C cùng tuần 9–10 (chưa áp dụng)</td><td class=\"num\">10.000</td><td class=\"num\">290</td><td class=\"num\">2,9%</td></tr>\n</table></div>\n<p class=\"small muted\">Nguyên nhân giả định: nắp va vào khung thép khi đặt lên băng tải. Target: ≤ 1,5% trước cuối quý.</p>\n",
"recap": [
{
"q": "(Ôn bài) ISO 9001 chứng nhận điều gì?",
"o": [
"Từng sản phẩm của tổ chức đều không lỗi",
"Hệ thống quản lý chất lượng (QMS) của tổ chức",
"Sức khoẻ tài chính và năng lực của công ty trên thị trường",
"An toàn điện của sản phẩm khi xuất khẩu"
],
"a": 1,
"e": "ISO 9001 chứng nhận <b>QMS</b>: hệ thống quản lý giúp chất lượng ổn định.",
"w": [
"ISO 9001 chứng nhận hệ thống, không phải từng sản phẩm.",
"",
"Không liên quan tài chính.",
"Đó là chứng nhận sản phẩm."
]
},
{
"q": "(Ôn bài) \"Hướng vào sản phẩm và phát hiện lỗi\" là mô tả của:",
"o": [
"Đảm bảo chất lượng (QA)",
"Kiểm soát chất lượng (QC)",
"Chính sách chất lượng (Quality Policy)",
"Đánh giá nội bộ (Internal audit)"
],
"a": 1,
"e": "<b>QC</b> kiểm tra sản phẩm để phát hiện lỗi; QA xây quy trình để phòng ngừa lỗi.",
"w": [
"QA là process-oriented và preventive.",
"",
"Đó là tuyên bố định hướng của lãnh đạo.",
"Audit đánh giá hệ thống."
]
},
{
"q": "(Ôn bài) Client đến đánh giá nhà máy của bạn trước khi ký hợp đồng là:",
"o": [
"Đánh giá bên thứ nhất",
"Đánh giá bên thứ hai",
"Đánh giá bên thứ ba",
"Xem xét của lãnh đạo (Management review)"
],
"a": 1,
"e": "Khách hàng đánh giá nhà cung cấp = <b>second-party audit</b>.",
"w": [
"Đó là tự đánh giá nội bộ.",
"",
"Đó là tổ chức chứng nhận độc lập.",
"Đó là cuộc họp xem xét của lãnh đạo."
]
},
{
"q": "(Ôn bài) Đâu là Mục tiêu chất lượng đo được?",
"o": [
"\"Cố gắng hết sức về chất lượng trong mọi việc chúng ta làm.\"",
"\"Khách hàng phải vui vẻ và hài lòng sau mỗi lần mua hàng.\"",
"\"Giảm khiếu nại từ 38 xuống 20 vụ/quý trước tháng 12.\"",
"\"Thỉnh thoảng đào tạo nhân viên về chất lượng khi có thời gian.\""
],
"a": 2,
"e": "Mục tiêu tốt có chỉ số, mức hiện tại, mức đích và thời hạn.",
"w": [
"Không đo được.",
"Không đo được.",
"",
"Không có chỉ số, không có hạn."
]
},
{
"q": "(Ôn bài) Thiếu một hồ sơ đơn lẻ trong một hệ thống vẫn vận hành tốt thường là:",
"o": [
"Điểm không phù hợp nặng (Major)",
"Điểm không phù hợp nhẹ (Minor)",
"Cơ hội cải tiến (OFI)",
"Lý do từ chối cấp chứng nhận"
],
"a": 1,
"e": "Sai sót đơn lẻ, hệ thống vẫn chạy → <b>Minor nonconformity</b>.",
"w": [
"Major là khi cả hệ thống hoặc yêu cầu bị bỏ qua.",
"",
"Thiếu hồ sơ là vi phạm yêu cầu, không chỉ là gợi ý.",
"Lỗi đơn lẻ không dẫn tới từ chối chứng nhận."
]
}
],
"questions": [
{
"q": "Đo baseline (tỉ lệ trầy 3,0%) và đặt mục tiêu (≤ 1,5%) thuộc giai đoạn nào của PDCA?",
"o": [
"Do (Thực hiện)",
"Plan (Hoạch định)",
"Check (Kiểm tra) kết quả",
"Act (Hành động)"
],
"a": 1,
"e": "<b>Plan</b> gồm: mô tả vấn đề, đo <b>baseline</b>, phân tích nguyên nhân, đặt <b>target</b> và lập kế hoạch thử. Không có baseline thì ở bước Check bạn không có gì để so sánh.",
"w": [
"Do là thực hiện thử nghiệm giải pháp.",
"",
"Check là so sánh kết quả SAU khi thử với baseline.",
"Act là chuẩn hoá hoặc điều chỉnh."
]
},
{
"q": "Lắp đệm cao su ở chuyền 2 chỉ cho ca A trong tuần 9–10 thuộc giai đoạn nào?",
"o": [
"Do",
"Plan",
"Check",
"Act"
],
"a": 0,
"e": "<b>Do</b> = thực hiện giải pháp ở <b>quy mô nhỏ (pilot)</b> và ghi dữ liệu. Chọn 1 ca giúp giới hạn rủi ro và tạo nhóm đối chứng (ca B, C) để so sánh.",
"w": [
"",
"Plan là lập kế hoạch, chưa triển khai.",
"Check là đánh giá dữ liệu sau khi làm.",
"Act là chuẩn hoá toàn bộ, không còn là thử nghiệm."
]
},
{
"q": "So sánh ca A (1,2%) với ca B/C (2,9%) và baseline (3,0%) là giai đoạn:",
"o": [
"Plan",
"Do",
"Check",
"Act"
],
"a": 2,
"e": "<b>Check</b> = so sánh kết quả với mục tiêu và baseline. Ở đây có 2 bằng chứng mạnh: ca A giảm từ 3,0% xuống 1,2%, trong khi ca B/C cùng thời điểm vẫn 2,9%. Nghĩa là mức giảm đến từ đệm cao su, không phải do yếu tố ngẫu nhiên của tuần 9–10.",
"w": [
"Plan đã xong trước khi pilot.",
"Do là lúc đang thử, chưa đánh giá.",
"",
"Act là quyết định sau khi đã có kết luận."
]
},
{
"q": "Vì sao dữ liệu ca B/C (2,9%) trong tuần 9–10 lại có giá trị lớn?",
"o": [
"Nó đóng vai trò nhóm đối chứng, cho thấy mức cải thiện là nhờ đệm cao su chứ không phải do thay đổi khác trong tuần đó",
"Nó chứng minh ca B và C lười biếng, cần được nhắc nhở và đào tạo lại",
"Nên xoá đi vì không thuộc phạm vi pilot, để báo cáo chỉ tập trung vào ca A",
"Nó cho thấy mục tiêu ≤ 1,5% là bất khả thi với điều kiện hiện tại của nhà máy và cần hạ mục tiêu xuống"
],
"a": 0,
"e": "Ca B/C là <b>nhóm đối chứng (control group)</b>. Nếu tuần 9–10 có thay đổi khác (vật liệu mới, đơn hàng ít), ca B/C cũng sẽ giảm. Họ vẫn ~2,9% nên ta tự tin mức giảm ở ca A là nhờ giải pháp. Đây là tư duy evidence-based.",
"w": [
"",
"Không có bằng chứng về thái độ; họ chỉ chưa áp dụng giải pháp.",
"Xoá dữ liệu đối chứng làm yếu kết luận.",
"Ca B/C chưa áp dụng giải pháp nên không nói gì về khả năng đạt target."
]
},
{
"q": "Pilot đã đạt mục tiêu (1,2% ≤ 1,5%). Giai đoạn Act nên làm gì?",
"o": [
"Ngừng theo dõi vì vấn đề đã được giải quyết, chuyển nhân lực sang dự án khác",
"Chạy lại pilot y hệt thêm 2 tháng ở ca A để chắc chắn kết quả không phải may mắn",
"Chuẩn hoá: cập nhật SOP, đào tạo tất cả các ca, lắp đệm cho mọi chuyền và tiếp tục theo dõi",
"Thưởng cho ca A và chỉ giữ giải pháp ở ca đó, các ca khác tự quyết định có làm theo hay không tuỳ trưởng ca"
],
"a": 2,
"e": "<b>Act</b> khi thành công = <b>standardize</b>: cập nhật SOP, đào tạo, nhân rộng, và giám sát (chuyển sang SDCA). Câu tiếng Anh: <i>\"The countermeasure is effective; we will standardize it across all shifts and update WI-L2-05.\"</i>",
"w": [
"Không giám sát thì lỗi dễ quay lại.",
"Đã đủ bằng chứng; kéo dài làm chậm lợi ích.",
"",
"Không nhân rộng là bỏ phí cải tiến."
]
},
{
"q": "Nếu pilot không cho thấy cải thiện (vẫn 3,0%), phản ứng đúng theo PDCA là gì?",
"o": [
"Ở bước Act, xem lại giả thuyết nguyên nhân gốc và bắt đầu vòng Plan mới với biện pháp khác",
"Vẫn triển khai rộng cho mọi chuyền vì đã tốn tiền mua đệm cao su",
"Tuyên bố PDCA thất bại và dừng lại, giữ nguyên cách làm cũ của chuyền",
"Giấu kết quả với cấp quản lý và chờ thêm vài tuần xem có cải thiện không rồi mới báo cáo lại"
],
"a": 0,
"e": "Trong PDCA, kết quả âm tính vẫn là thông tin quý: giả thuyết \"nắp va khung thép\" có thể sai. Bước <b>Act</b> lúc này là <b>điều chỉnh</b> và quay lại <b>Plan</b> với giả thuyết mới.",
"w": [
"",
"Nhân rộng giải pháp không hiệu quả chỉ tốn thêm tiền.",
"PDCA chấp nhận thất bại như một bước học hỏi.",
"Thiếu minh bạch, vi phạm nguyên tắc evidence-based."
]
},
{
"q": "Câu nào diễn đạt đúng nhất mục đích của PDCA khi giải thích cho quản lý?",
"o": [
"\"Đó là mẫu quản lý dự án dùng một lần, chạy xong 4 bước là kết thúc.\"",
"\"Đó là chu trình lặp lại được, dùng để thử nghiệm cải tiến ở quy mô nhỏ trước khi chuẩn hoá.\"",
"\"Đó là công cụ để xác định ai gây ra lỗi trong quy trình và quy trách nhiệm cho đúng người.\"",
"\"Đó là phương pháp riêng mà chỉ các công ty Nhật mới dùng trong nhà máy.\""
],
"a": 1,
"e": "Điểm cốt lõi: <b>lặp lại</b>, <b>thử nhỏ trước</b>, <b>dựa trên dữ liệu</b>, rồi <b>chuẩn hoá</b>.",
"w": [
"PDCA là vòng lặp liên tục, không làm một lần.",
"",
"PDCA tập trung vào quá trình, không đổ lỗi.",
"PDCA dùng toàn cầu, là nền tảng ISO 9001."
]
},
{
"q": "Quản đốc muốn bỏ qua pilot và lắp đệm cho cả 6 chuyền ngay ngày mai. Rủi ro chính là gì?",
"o": [
"Không có rủi ro, càng triển khai nhanh thì lợi ích càng đến sớm cho cả 6 chuyền",
"Chứng chỉ ISO sẽ bị huỷ vì thay đổi quy trình mà chưa báo cho tổ chức chứng nhận trước, rồi phải đánh giá lại từ đầu",
"Công nhân sẽ quá vui vì có thiết bị mới, dẫn đến lơ là các bước kiểm tra khác",
"Nếu biện pháp không hiệu quả hoặc gây tác dụng phụ, chi phí và gián đoạn bị nhân lên ở mọi chuyền, và không còn nhóm để so sánh"
],
"a": 3,
"e": "Bỏ qua pilot = bỏ qua bước Check có kiểm soát. Nếu đệm cao su gây kẹt băng tải, cả 6 chuyền cùng dừng. Pilot giới hạn rủi ro và tạo bằng chứng thuyết phục trước khi đầu tư lớn.",
"w": [
"Nhanh mà sai thì tốn kém hơn.",
"Không liên quan trực tiếp.",
"Không phải rủi ro thực tế.",
""
]
},
{
"q": "\"Kaizen\" là gì?",
"o": [
"Cải tiến liên tục từng bước nhỏ với sự tham gia của mọi người",
"Một dự án chuyển đổi lớn, tốn kém, do lãnh đạo dẫn dắt trong nhiều năm",
"Một tiêu chuẩn kiểm tra sản phẩm của Nhật Bản",
"Một loại biểu đồ kiểm soát dùng trong sản xuất"
],
"a": 0,
"e": "<b>Kaizen</b> = \"thay đổi để tốt hơn\". Ví dụ: công nhân đề xuất đặt khay linh kiện gần hơn 30 cm, tiết kiệm 2 giây mỗi sản phẩm. Mỗi đề xuất như vậy chạy một vòng PDCA nhỏ.",
"w": [
"",
"Kaizen thiên về cải tiến nhỏ, liên tục.",
"Kaizen là triết lý, không phải chuẩn kiểm tra.",
"Không liên quan."
]
},
{
"q": "Sau khi cải tiến đã được chuẩn hoá, vòng nào giúp giữ chuẩn mới ổn định?",
"o": [
"DMAIC (Xác định – Đo – Phân tích – Cải tiến – Kiểm soát)",
"SDCA (Chuẩn hoá – Thực hiện – Kiểm tra – Hành động)",
"SIPOC (Nhà cung cấp – Đầu vào – Quá trình – Đầu ra – Khách hàng)",
"RACI (Thực hiện – Chịu trách nhiệm – Tham vấn – Thông báo)"
],
"a": 1,
"e": "<b>SDCA</b> duy trì chuẩn mới; <b>PDCA</b> nâng chuẩn lên. Thiếu SDCA, sau vài tháng công nhân quay lại thói quen cũ và tỉ lệ lỗi tăng trở lại.",
"w": [
"DMAIC là phương pháp cải tiến dự án Six Sigma.",
"",
"SIPOC là công cụ mô tả quá trình.",
"RACI phân vai trò trách nhiệm."
]
},
{
"q": "Giai đoạn nào của DMAIC gần nhất với bước \"Act\" của PDCA (chuẩn hoá và duy trì)?",
"o": [
"Define",
"Analyze",
"Improve",
"Control"
],
"a": 3,
"e": "<b>Control</b> trong DMAIC = duy trì kết quả: SOP, control plan, giám sát. Tương ứng với Act/standardize trong PDCA.",
"w": [
"Define tương ứng phần đầu của Plan.",
"Analyze thuộc Plan.",
"Improve tương ứng Do + Check.",
""
]
},
{
"q": "Với một vấn đề nhỏ, cần xử lý nhanh như trầy nắp ở một chuyền, cách tiếp cận nào thường thực tế hơn?",
"o": [
"Thay toàn bộ dây chuyền sản xuất",
"Một dự án Six Sigma DMAIC đầy đủ kéo dài 6 tháng",
"Chờ đến kỳ xem xét của lãnh đạo hằng năm",
"PDCA"
],
"a": 3,
"e": "Vấn đề nhỏ, nguyên nhân khá rõ → <b>PDCA</b> nhanh gọn. DMAIC phù hợp vấn đề phức tạp, nhiều biến số, cần thống kê sâu.",
"w": [
"Chi phí không tương xứng.",
"Quá nặng cho vấn đề nhỏ.",
"Chậm, lỗi tiếp tục phát sinh.",
""
]
},
{
"q": "Tính mức cải thiện: từ baseline 3,0% xuống 1,2%, mức giảm tương đối là bao nhiêu?",
"o": [
"1,8%",
"40%",
"60%",
"250%"
],
"a": 2,
"e": "Mức giảm tương đối = (3,0 − 1,2) ÷ 3,0 = 1,8 ÷ 3,0 = <b>60%</b>. Khi báo cáo cho Management nên nói rõ cả hai: <i>\"a 1.8 percentage-point reduction, or 60% relative.\"</i> Tránh nói mập mờ \"giảm 1,8%\".",
"w": [
"1,8 là mức giảm tuyệt đối (điểm phần trăm), không phải tương đối.",
"40% là tỉ lệ còn lại (1,2/3,0), không phải mức giảm.",
"",
"Tính sai, có thể do lấy 3,0/1,2."
]
},
{
"q": "Câu hỏi nào phù hợp nhất cho bước \"Check\" sau pilot?",
"o": [
"\"Công nhân có thích đệm cao su không, và có muốn tiếp tục dùng ở các chuyền khác trong thời gian tới không?\"",
"\"Tỉ lệ trầy có đạt mục tiêu không, và đệm có gây tác dụng phụ như làm chậm nhịp chuyền không?\"",
"\"Ai là người đề xuất ý tưởng đệm cao su, và người đó có nên được khen thưởng không?\"",
"\"Mỗi miếng đệm tốn bao nhiêu tiền, và có nhà cung cấp nào rẻ hơn không?\""
],
"a": 1,
"e": "<b>Check</b> có 2 câu hỏi: (1) Đạt mục tiêu chưa? (2) Có <b>tác dụng phụ</b> (side effect) không? Một giải pháp giảm trầy nhưng làm chậm chuyền 10% có thể không đáng.",
"w": [
"Ý kiến người dùng có ích nhưng không phải tiêu chí chính.",
"",
"Không giúp đánh giá hiệu quả.",
"Chi phí quan trọng nhưng chưa đủ để đánh giá hiệu quả."
]
},
{
"q": "Ở giai đoạn Plan, kế hoạch sau đang thiếu gì: \"Vấn đề: nắp trầy. Biện pháp: đệm cao su. Phụ trách: trưởng chuyền 2.\"",
"o": [
"Người phụ trách và người phê duyệt",
"Biện pháp đối phó dự phòng",
"Baseline, mục tiêu đo được và mốc thời gian",
"Một cái logo và tên dự án cho dễ nhớ khi báo cáo"
],
"a": 2,
"e": "Kế hoạch thiếu <b>baseline</b> (3,0%), <b>target</b> (≤1,5%) và <b>timeline</b> (tuần 9–10). Thiếu 3 thứ này thì bước Check không thể kết luận thành công hay thất bại.",
"w": [
"Đã có owner.",
"Đã có biện pháp.",
"",
"Không cần."
]
},
{
"q": "PDCA xuất hiện ở đâu trong ISO 9001?",
"o": [
"Chỉ trong Điều 8, phần kiểm soát vận hành sản xuất",
"Không hề được nhắc đến, PDCA là công cụ riêng",
"Làm nền cho toàn bộ cấu trúc: Plan (4–6), Do (7–8), Check (9), Act (10)",
"Chỉ trong phụ lục dành cho công ty phần mềm và dịch vụ (không áp dụng cho nhà máy)"
],
"a": 2,
"e": "PDCA là \"xương sống\" của ISO 9001, vừa ở cấp toàn hệ thống vừa ở cấp từng quá trình.",
"w": [
"PDCA bao trùm toàn bộ cấu trúc.",
"ISO 9001 nêu rõ áp dụng PDCA.",
"",
"Không có phụ lục như vậy."
]
},
{
"q": "Đệm cao su giảm được trầy nhưng dữ liệu mới cho thấy thỉnh thoảng nắp bị nghiêng. Bạn nên làm gì?",
"o": [
"Bỏ qua, mục tiêu giảm trầy đã đạt rồi nên không cần mở thêm vấn đề hay phân tích thêm",
"Tháo đệm ngay và quay về cách làm cũ dù tỉ lệ trầy sẽ lại lên 3,0%",
"Xem đây là vấn đề mới: chạy một vòng PDCA mới để điều chỉnh thiết kế đệm",
"Công khai đổ lỗi cho nhà cung cấp đệm và yêu cầu họ đền bù chi phí"
],
"a": 2,
"e": "Cải tiến liên tục nghĩa là vòng PDCA tiếp nối vòng PDCA. Giữ lợi ích đã đạt và mở <b>vòng mới</b> để xử lý tác dụng phụ.",
"w": [
"Tác dụng phụ có thể gây lỗi mới nghiêm trọng hơn.",
"Quay lui hoàn toàn bỏ phí kết quả tốt.",
"",
"Chưa có bằng chứng lỗi ở nhà cung cấp."
]
},
{
"q": "Câu nào thông báo kết quả Check thành công cho Client tốt nhất?",
"o": [
"\"Chúng tôi nghĩ giờ đã tốt hơn nhiều, công nhân cũng thấy dễ làm hơn trước.\"",
"\"Pilot giảm tỉ lệ trầy từ 3,0% xuống 1,2% so với mục tiêu 1,5%; chúng tôi sẽ chuẩn hoá cho tất cả các ca trước tuần 12.\"",
"\"Kết quả tốt là nhờ ca A làm việc chăm chỉ hơn các ca khác trong suốt đợt thử, nên chúng tôi sẽ nhân rộng tinh thần làm việc đó.\"",
"\"Chúng tôi đã sửa xong vĩnh viễn, lỗi trầy nắp sẽ không bao giờ quay lại nữa.\""
],
"a": 1,
"e": "Báo cáo chuẩn có: <b>baseline → result → target → next step + deadline</b>. Đây là mẫu câu nên dùng cho mọi báo cáo cải tiến. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>The pilot reduced the scratch rate from 3.0% to 1.2% against a 1.5% target; we will standardize it across all shifts by week 12.</i></span>",
"w": [
"Thiếu số liệu, thiếu tự tin.",
"",
"Quy kết cho con người, không phải quá trình.",
"Hứa hẹn không có cơ sở."
]
},
{
"q": "Ai nên tham gia vòng PDCA của chuyền 2?",
"o": [
"Một nhóm liên chức năng (cross-functional): công nhân, trưởng chuyền, bảo trì và chất lượng",
"Chỉ lãnh đạo cấp cao, vì họ có quyền quyết định nguồn lực cho chuyền",
"Chỉ Quality Lead, để bảo đảm vòng PDCA được làm đúng phương pháp",
"Chỉ Client, vì họ là người nhận sản phẩm và đặt ra yêu cầu chất lượng của dự án"
],
"a": 0,
"e": "Cải tiến hiệu quả cần <b>cross-functional team</b>: người vận hành biết vấn đề thực tế, bảo trì lắp đệm, QA thiết kế đo lường. Đây cũng là nguyên tắc Engagement of people của ISO.",
"w": [
"",
"Lãnh đạo hỗ trợ nguồn lực, không vận hành pilot.",
"Một mình QA thiếu hiểu biết thực tế của chuyền.",
"Client không vận hành nhà máy của bạn."
]
},
{
"q": "Lợi ích lớn nhất của việc chạy nhiều vòng PDCA nhỏ thay vì một thay đổi lớn mỗi năm là gì?",
"o": [
"Không cần dữ liệu, chỉ cần làm thử và cảm nhận kết quả",
"Ít họp hơn, đội tập trung sản xuất thay vì bàn bạc cải tiến",
"Học nhanh hơn với rủi ro thấp hơn, và cải tiến được cộng dồn liên tục",
"Chuyên gia đánh giá thích ít thay đổi, hồ sơ gọn hơn khi audit hằng năm"
],
"a": 2,
"e": "Nhiều vòng nhỏ = học nhanh, rủi ro thấp, lợi ích cộng dồn. Đây là tinh thần <b>Kaizen</b>: 1% tốt hơn mỗi tuần sẽ thành rất lớn sau một năm.",
"w": [
"PDCA luôn cần dữ liệu.",
"Không phải lợi ích chính.",
"",
"Auditor đánh giá hiệu quả cải tiến, không cấm thay đổi."
]
}
]
},
{
"id": "qa1l3",
"module": "qa1",
"no": 3,
"title": "SIPOC & Process Mapping",
"summary": "Mô tả quá trình ở mức cao bằng SIPOC, xác định phạm vi dự án, vẽ sơ đồ luồng và phân biệt bước tạo giá trị.",
"time": "25 phút",
"sections": [
{
"ic": "🗺️",
"h": "SIPOC là gì?",
"html": "<p><b>SIPOC</b> là bảng mô tả một quá trình ở mức tổng quan (high-level) gồm 5 cột:</p>\n<ul>\n<li><b>S – Suppliers:</b> ai cung cấp đầu vào? (nhà cung cấp, phòng ban khác)</li>\n<li><b>I – Inputs:</b> cần gì để thực hiện? (nguyên liệu, thông tin, đơn hàng)</li>\n<li><b>P – Process:</b> 4–7 bước chính, mỗi bước bắt đầu bằng động từ.</li>\n<li><b>O – Outputs:</b> quá trình tạo ra gì?</li>\n<li><b>C – Customers:</b> ai nhận đầu ra? (khách hàng cuối hoặc khách hàng nội bộ)</li>\n</ul>\n<div class=\"note\">💡 SIPOC thường được làm <b>ngay đầu dự án</b> (project initiation) để mọi người thống nhất phạm vi: quá trình bắt đầu ở đâu, kết thúc ở đâu, ai liên quan.</div>\n"
},
{
"ic": "🧑‍🤝‍🧑",
"h": "Khách hàng nội bộ và yêu cầu",
"html": "<p><b>Internal customer</b> là bộ phận nhận đầu ra của bạn. Ví dụ: chuyền lắp ráp là khách hàng của kho linh kiện. Mỗi đầu ra nên có <b>requirements</b> rõ ràng (CTQ – Critical to Quality), ví dụ \"linh kiện đúng mã, đủ số lượng, giao trước 7h00\".</p>\n<p>Cách làm SIPOC đúng thứ tự: thường bắt đầu từ <b>P</b> (vẽ 4–7 bước), sau đó <b>O</b> và <b>C</b>, rồi mới tới <b>I</b> và <b>S</b>.</p>\n"
},
{
"ic": "🏊",
"h": "Process map và Swimlane",
"html": "<p>Sau SIPOC, ta vẽ <b>process map</b> chi tiết. <b>Swimlane diagram</b> chia sơ đồ thành các \"làn bơi\" theo bộ phận để thấy rõ chỗ <b>handoff</b> (bàn giao), nơi hay phát sinh chậm trễ và lỗi.</p>\n<p>Ký hiệu cơ bản: hình oval = bắt đầu/kết thúc, chữ nhật = bước, hình thoi = quyết định (Yes/No), mũi tên = luồng.</p>\n"
},
{
"ic": "⏱️",
"h": "Value-added và Waste",
"html": "<ul>\n<li><b>Value-added (VA):</b> bước làm thay đổi sản phẩm theo cách khách hàng sẵn sàng trả tiền (lắp ráp, đóng gói đạt chuẩn).</li>\n<li><b>Non-value-added (NVA):</b> chờ đợi, di chuyển thừa, kiểm tra lặp, làm lại. Đây là <b>waste</b> cần giảm.</li>\n<li><b>Business-required NVA:</b> không tạo giá trị trực tiếp nhưng bắt buộc (kiểm tra an toàn điện theo luật).</li>\n</ul>\n"
}
],
"caseStudy": "<p><b>Case: Warranty Repair Process.</b> Trung tâm bảo hành LotusHome nhận nồi RC-500 lỗi từ khách. Khách phàn nàn thời gian sửa trung bình <b>12 ngày</b>. Bạn ghi nhận luồng hiện tại:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>#</th><th>Bước</th><th>Bộ phận</th><th class=\"num\">Thời gian</th></tr>\n<tr><td>1</td><td>Receive product &amp; log ticket</td><td>Front desk</td><td class=\"num\">0,5 ngày</td></tr>\n<tr><td>2</td><td>Wait for technician</td><td>Front desk</td><td class=\"num\">3 ngày</td></tr>\n<tr><td>3</td><td>Diagnose fault</td><td>Technician</td><td class=\"num\">0,5 ngày</td></tr>\n<tr><td>4</td><td>Request spare parts from warehouse</td><td>Technician → Warehouse</td><td class=\"num\">4 ngày</td></tr>\n<tr><td>5</td><td>Repair &amp; safety test</td><td>Technician</td><td class=\"num\">1 ngày</td></tr>\n<tr><td>6</td><td>Re-inspect by supervisor (duplicate of step 5 test)</td><td>Supervisor</td><td class=\"num\">1 ngày</td></tr>\n<tr><td>7</td><td>Return to customer</td><td>Logistics</td><td class=\"num\">2 ngày</td></tr>\n</table></div>\n<p class=\"small muted\">Nhà cung cấp linh kiện: LotusHome Parts Warehouse. Khách hàng: người dùng cuối và đại lý.</p>\n",
"recap": [
{
"q": "(Ôn bài) Chạy thử nghiệm nhỏ (pilot) thuộc giai đoạn nào của PDCA?",
"o": [
"Plan",
"Act",
"Check",
"Do"
],
"a": 3,
"e": "<b>Do</b> = thực hiện thử nghiệm quy mô nhỏ và ghi dữ liệu.",
"w": [
"Plan là lên kế hoạch.",
"Act là chuẩn hoá.",
"Check là đánh giá.",
""
]
},
{
"q": "(Ôn bài) Pilot đã đạt mục tiêu. Giai đoạn Act nên:",
"o": [
"Ngừng đo lường để tiết kiệm thời gian cho chuyền sản xuất",
"Chuẩn hoá giải pháp, cập nhật SOP và đào tạo mọi người",
"Lặp lại pilot vô thời hạn cho chắc chắn hơn",
"Huỷ dự án vì vấn đề đã được giải quyết"
],
"a": 1,
"e": "Thành công → <b>standardize</b> và chuyển sang duy trì (SDCA).",
"w": [
"Bỏ giám sát làm lỗi quay lại.",
"",
"Lãng phí thời gian khi đã đủ bằng chứng.",
"Ngược với kết quả thành công."
]
},
{
"q": "(Ôn bài) Lỗi giảm từ 5,0% xuống 2,0%, mức giảm tương đối là:",
"o": [
"60%",
"3%",
"40%",
"150%"
],
"a": 0,
"e": "(5,0 − 2,0) ÷ 5,0 = <b>60%</b>.",
"w": [
"",
"Đó là mức giảm tuyệt đối 3 điểm phần trăm.",
"Đó là tỉ lệ còn lại.",
"Tính sai."
]
},
{
"q": "(Ôn bài) Vòng nào giữ cho chuẩn mới ổn định?",
"o": [
"SDCA",
"PDCA",
"DMAIC",
"5W1H"
],
"a": 0,
"e": "<b>SDCA</b> giữ chuẩn; PDCA cải tiến chuẩn.",
"w": [
"",
"PDCA nâng chuẩn lên.",
"DMAIC là phương pháp dự án cải tiến.",
"5W1H là khung kế hoạch hành động."
]
},
{
"q": "(Ôn bài) \"Kaizen\" nghĩa là:",
"o": [
"Cải tiến nhỏ, liên tục, mọi người cùng tham gia",
"Một thay đổi lớn, làm một lần do lãnh đạo chỉ đạo",
"Một quy định an toàn lao động tại xưởng",
"Một loại đánh giá nội bộ của Nhật"
],
"a": 0,
"e": "<b>Kaizen</b> = cải tiến nhỏ, liên tục, mọi người cùng tham gia.",
"w": [
"",
"Kaizen là nhỏ và liên tục.",
"Không phải quy định.",
"Không phải loại đánh giá."
]
}
],
"questions": [
{
"q": "Trong SIPOC của quy trình sửa chữa bảo hành, \"Kho linh kiện\" thuộc cột nào?",
"o": [
"Suppliers (Nhà cung cấp)",
"Inputs (Đầu vào)",
"Process (Quá trình)",
"Customers (Khách hàng nhận)"
],
"a": 0,
"e": "Kho cung cấp linh kiện → <b>Supplier</b> (nhà cung cấp nội bộ). Còn bản thân <b>spare parts</b> là <b>Input</b>. Phân biệt: Supplier là \"ai\", Input là \"cái gì\".",
"w": [
"",
"Input là thứ được cung cấp (linh kiện), còn kho là bên cung cấp.",
"Kho không phải bước của quá trình sửa chữa này.",
"Kho không nhận đầu ra của quá trình sửa chữa."
]
},
{
"q": "Mục nào là Đầu ra (Output) của quy trình sửa chữa bảo hành?",
"o": [
"Nồi lỗi nhận từ khách hàng kèm phiếu bảo hành khi bắt đầu",
"Nồi đã sửa và đã test an toàn được trả cho khách hàng",
"Linh kiện thay thế lấy từ kho linh kiện",
"Kỹ thuật viên đã được đào tạo sửa chữa"
],
"a": 1,
"e": "<b>Output</b> là kết quả quá trình tạo ra: nồi đã sửa, đã test an toàn, trả về khách (kèm biên bản sửa chữa). Mỗi output nên có yêu cầu đo được, ví dụ \"returned within 5 days, passes safety test\".",
"w": [
"Đây là Input.",
"",
"Đây là Input.",
"Kỹ thuật viên là nguồn lực, không phải đầu ra."
]
},
{
"q": "Cột \"P\" của SIPOC thường gồm bao nhiêu bước tổng quan?",
"o": [
"Khoảng 4 đến 7 bước",
"1 bước",
"25 đến 30 bước",
"Càng nhiều bước càng tốt"
],
"a": 0,
"e": "SIPOC là bức tranh tổng quan (high-level), thường <b>4–7 bước</b>, mỗi bước bắt đầu bằng động từ (Receive, Diagnose, Repair, Test, Return). Chi tiết hơn sẽ làm ở process map.",
"w": [
"",
"Quá ít, không mô tả được quá trình.",
"Quá chi tiết; đó là việc của process map.",
"SIPOC là mức tổng quan, không cần chi tiết."
]
},
{
"q": "Vì sao SIPOC thường được lập ngay đầu dự án cải tiến?",
"o": [
"Để tính ngân sách dự án và phân bổ chi phí cho từng bộ phận liên quan",
"Để quy trách nhiệm cho chậm trễ, biết bộ phận nào làm chậm quá trình",
"Để thay thế SOP, vì SIPOC đã mô tả đủ các bước làm việc chi tiết",
"Để các bên thống nhất phạm vi: quá trình bắt đầu và kết thúc ở đâu, ai cung cấp và ai nhận"
],
"a": 3,
"e": "SIPOC giúp mọi bên <b>thống nhất phạm vi (scope)</b> trước khi đi sâu. Tránh tình trạng giữa dự án mới cãi nhau \"việc giao hàng có nằm trong phạm vi không?\".",
"w": [
"SIPOC không dùng để tính ngân sách.",
"SIPOC không dùng để đổ lỗi.",
"SIPOC quá tổng quan để thay SOP.",
""
]
},
{
"q": "Thứ tự nào thường được khuyên dùng khi lập SIPOC?",
"o": [
"Bắt đầu từ Process, rồi Outputs và Customers, sau đó Inputs và Suppliers",
"Đi đúng từ trái sang phải S → I → P → O → C, bắt đầu từ nhà cung cấp đến khách hàng",
"Chỉ cần điền cột Customers, các cột còn lại suy ra sau",
"Thứ tự tuỳ ý, miễn là điền đủ cả 5 cột trước khi họp"
],
"a": 0,
"e": "Bắt đầu từ <b>P</b> giúp xác định ranh giới; từ đó suy ra <b>O, C</b> (tạo ra gì, cho ai) rồi <b>I, S</b> (cần gì, từ ai). Đây là cách các facilitator chuyên nghiệp hay làm trong workshop.",
"w": [
"",
"Có thể dùng, nhưng dễ bỏ sót vì chưa rõ quá trình.",
"Thiếu 4 cột còn lại.",
"Thiếu logic, dễ bỏ sót."
]
},
{
"q": "Bước nào trong case rõ ràng là thời gian chờ không tạo giá trị?",
"o": [
"Bước 3 Chẩn đoán lỗi và Bước 5 Sửa chữa, thay linh kiện cho khách",
"Chỉ Bước 1 Tiếp nhận và Bước 7 Trả sản phẩm cho khách",
"Bước 2 Chờ kỹ thuật viên và phần lớn Bước 4 chờ linh kiện",
"Không bước nào, mọi bước đều tạo giá trị cho khách hàng"
],
"a": 2,
"e": "<b>Chờ đợi (waiting)</b> là một trong các loại lãng phí kinh điển. Bước 2 (3 ngày) và phần lớn bước 4 (4 ngày) chiếm 7/12 ngày. Đây là nơi nên ưu tiên cải tiến, không phải \"làm kỹ thuật viên sửa nhanh hơn\".",
"w": [
"Đây là bước tạo giá trị.",
"Bước 1 và 7 cần thiết, dù có thể rút ngắn.",
"",
"Chờ đợi không bao giờ tạo giá trị."
]
},
{
"q": "Tổng thời gian xử lý (lead time) của quy trình hiện tại là bao nhiêu?",
"o": [
"7 ngày",
"12 ngày",
"10 ngày",
"14 ngày"
],
"a": 1,
"e": "0,5 + 3 + 0,5 + 4 + 1 + 1 + 2 = <b>12 ngày</b>, khớp với phàn nàn của khách.",
"w": [
"Đây là số bước, không phải tổng thời gian.",
"",
"Cộng thiếu.",
"Cộng thừa."
]
},
{
"q": "Trong 12 ngày lead time, bao nhiêu thời gian là công việc thực sự tạo giá trị (chẩn đoán + sửa & test)?",
"o": [
"8 ngày",
"4 ngày",
"1,5 ngày",
"12 ngày"
],
"a": 2,
"e": "VA = Diagnose 0,5 + Repair &amp; test 1 = <b>1,5 ngày</b>, chỉ khoảng <b>12,5%</b> tổng thời gian. Tỉ lệ thấp như vậy rất phổ biến trong quy trình dịch vụ, và là bằng chứng mạnh để thuyết phục Management đầu tư cải tiến luồng chứ không phải tuyển thêm kỹ thuật viên.",
"w": [
"Bao gồm cả thời gian chờ.",
"Đây là thời gian chờ linh kiện.",
"",
"Không phải toàn bộ đều tạo giá trị."
]
},
{
"q": "Bước 6 kiểm tra lại đúng bài test an toàn đã làm ở bước 5. Nên phân loại bước này thế nào?",
"o": [
"Tạo giá trị (Value-added), vì kiểm thêm giúp khách an tâm",
"Do khách hàng yêu cầu, nên phải giữ nguyên trong quy trình",
"Bắt buộc theo nghiệp vụ, không bao giờ được bỏ dù đã kiểm ở bước 5",
"Không tạo giá trị (kiểm tra lặp) và là ứng viên cần loại bỏ"
],
"a": 3,
"e": "Kiểm tra lặp là <b>waste</b>. Giải pháp: bỏ bước 6, thay bằng <b>audit lấy mẫu</b> (ví dụ supervisor kiểm 1/10 máy) và đào tạo kỹ thuật viên để bước 5 đáng tin cậy. Tiết kiệm 1 ngày.",
"w": [
"Lặp lại kiểm tra không tăng giá trị cho khách.",
"Khách không yêu cầu kiểm tra 2 lần.",
"Bài kiểm tra bắt buộc đã được làm ở bước 5.",
""
]
},
{
"q": "Sơ đồ nào thể hiện rõ nhất các điểm bàn giao (handoff) giữa Lễ tân, Kỹ thuật viên, Kho và Giao vận?",
"o": [
"Biểu đồ tròn theo thời gian của từng bộ phận",
"Sơ đồ quy trình theo làn bộ phận (Swimlane)",
"Histogram thời gian xử lý của từng bộ phận",
"Chỉ cần biểu đồ Gantt tiến độ sửa chữa"
],
"a": 1,
"e": "<b>Swimlane diagram</b> chia sơ đồ theo bộ phận, giúp nhìn thấy mỗi lần \"chuyền bóng\" (handoff). Chỗ handoff giữa Technician và Warehouse (bước 4) chính là nơi mất 4 ngày.",
"w": [
"Biểu đồ tròn thể hiện cơ cấu, không thể hiện luồng.",
"",
"Histogram thể hiện phân phối dữ liệu.",
"Gantt thể hiện tiến độ, không thể hiện luồng bàn giao giữa bộ phận."
]
},
{
"q": "Trong sơ đồ quy trình, ký hiệu nào biểu diễn một điểm quyết định như \"Có sẵn linh kiện? Có/Không\"?",
"o": [
"Hình oval",
"Hình chữ nhật",
"Hình thoi",
"Mũi tên"
],
"a": 2,
"e": "<b>Diamond (hình thoi)</b> = điểm quyết định, có từ 2 nhánh ra (Yes/No). Ví dụ: nếu có sẵn linh kiện → sửa ngay; nếu không → đặt hàng.",
"w": [
"Oval là bắt đầu/kết thúc.",
"Chữ nhật là một bước hành động.",
"",
"Mũi tên là hướng luồng."
]
},
{
"q": "Chuyền lắp ráp nhận linh kiện từ kho nội bộ. Đối với kho, chuyền lắp ráp là:",
"o": [
"Nhà cung cấp nội bộ (Internal supplier)",
"Cơ quan quản lý nội bộ (Internal regulator)",
"Khách hàng nội bộ (Internal customer)",
"Đối thủ cạnh tranh nội bộ về nguồn lực"
],
"a": 2,
"e": "<b>Internal customer</b>: bộ phận nhận đầu ra của bạn trong cùng công ty. Tư duy này giúp mỗi bộ phận đặt yêu cầu dịch vụ rõ ràng với nhau (ví dụ OLA ở Mô-đun 4).",
"w": [
"Chuyền lắp ráp nhận, không cung cấp cho kho trong quan hệ này.",
"Không phải cơ quan quản lý.",
"",
"Không phải đối thủ."
]
},
{
"q": "Đâu là một yêu cầu CTQ (Critical to Quality) tốt cho đầu ra \"nồi đã sửa\"?",
"o": [
"\"Sửa cho đẹp, sạch sẽ như mới trước khi trả lại cho khách hàng\"",
"\"Kỹ thuật viên thân thiện, giải thích rõ ràng cho khách khi trả máy\"",
"\"Trả máy trong 5 ngày làm việc và đạt test cách điện 1.500 V\"",
"\"Dùng linh kiện đắt tiền nhất để bảo đảm nồi bền hơn lúc mới mua\""
],
"a": 2,
"e": "<b>CTQ</b> chuyển \"tiếng nói khách hàng\" (VOC) thành yêu cầu <b>đo được</b>: thời gian, thông số kỹ thuật. Có CTQ thì mới đặt KPI và Acceptance Criteria được.",
"w": [
"Không đo được.",
"Có thể quan trọng nhưng không phải yêu cầu đo được của sản phẩm.",
"",
"Không phải yêu cầu khách hàng."
]
},
{
"q": "Phạm vi dự án ghi: \"Từ lúc tạo phiếu đến lúc trả sản phẩm.\" Hoạt động nào NẰM NGOÀI phạm vi?",
"o": [
"Chẩn đoán lỗi của nồi",
"Chờ linh kiện từ kho tổng",
"Trả sản phẩm đã sửa xong cho khách hàng",
"Thiết kế lại mâm nhiệt RC-500"
],
"a": 3,
"e": "Thiết kế lại sản phẩm là một dự án khác (product design). Ghi rõ <b>out of scope</b> giúp dự án không bị \"phình\" (scope creep). Câu tiếng Anh: <i>\"Product redesign is out of scope for this project and will be raised separately.\"</i>",
"w": [
"Nằm trong phạm vi.",
"Nằm trong phạm vi.",
"Là điểm kết thúc của phạm vi.",
""
]
},
{
"q": "Cải tiến nào tấn công vào lãng phí lớn nhất trong luồng hiện tại?",
"o": [
"Đào tạo kỹ thuật viên sửa nhanh hơn 20% so với thời gian hiện tại ở mỗi bước",
"Mua quầy lễ tân đẹp hơn để khách thấy dịch vụ chuyên nghiệp hơn",
"Dự trữ sẵn 10 linh kiện thay thế hay dùng nhất tại trung tâm sửa chữa",
"Thêm một lần kiểm tra thứ ba trước khi trả để chắc chắn không lỗi"
],
"a": 2,
"e": "Chờ linh kiện mất 4 ngày, lớn nhất trong luồng. Dự trữ sẵn 10 linh kiện hay dùng (dựa trên dữ liệu Pareto) có thể cắt phần lớn thời gian này. Luôn ưu tiên tấn công <b>bottleneck</b> lớn nhất.",
"w": [
"Sửa chữa chỉ chiếm 1 ngày.",
"Không giảm thời gian.",
"",
"Tăng lãng phí."
]
},
{
"q": "Hàng SIPOC nào được viết đúng?",
"o": [
"S: Linh kiện | I: Kho | P: Tiếp nhận &amp; ghi phiếu | O: Nồi đã sửa | C: Khách hàng",
"S: Khách hàng | I: Nồi lỗi + phiếu bảo hành | P: Tiếp nhận &amp; ghi phiếu | O: Phiếu sửa chữa | C: Kỹ thuật viên",
"S: Kỹ thuật viên | I: Niềm vui | P: Làm việc | O: Tiền lương | C: Ngân hàng",
"S: Sửa chữa | I: Trả hàng | P: Khách hàng | O: Kho linh kiện | C: Phiếu bảo hành"
],
"a": 1,
"e": "Ở bước tiếp nhận, khách hàng vừa là <b>Supplier</b> (cung cấp nồi lỗi) vừa là <b>Customer</b> cuối của cả quá trình. Đây là điểm đặc trưng của quy trình dịch vụ.",
"w": [
"Đảo ngược: kho là Supplier, linh kiện là Input.",
"",
"Không mô tả đúng quá trình.",
"Sai cột hoàn toàn."
]
},
{
"q": "Bước bắt buộc \"test cách điện 1.500 V\" không được khách hàng trực tiếp coi trọng. Bạn nên làm gì với bước này?",
"o": [
"Bỏ đi để tiết kiệm thời gian sửa chữa",
"Làm 2 lần liên tiếp cho an toàn hơn",
"Giữ lại, nhưng làm cho thật hiệu quả",
"Giao cho khách hàng tự kiểm tra khi nhận"
],
"a": 2,
"e": "<b>Business-required NVA</b> (bắt buộc theo luật/an toàn) phải giữ, nhưng tối ưu: thiết bị test nhanh hơn, ghép vào bước sửa chữa. Không được loại bỏ chỉ để đẹp chỉ số.",
"w": [
"Vi phạm yêu cầu an toàn và pháp lý.",
"Lặp lại là lãng phí.",
"",
"Không khả thi và nguy hiểm."
]
},
{
"q": "Câu tóm tắt nào trình bày kết quả phân tích quy trình cho cấp quản lý tốt nhất?",
"o": [
"\"Chỉ 1,5 trong 12 ngày là tạo giá trị; 7 ngày là chờ kỹ thuật viên và linh kiện. Chúng tôi đề xuất dự trữ linh kiện và bỏ bước kiểm tra lặp.\"",
"\"Quy trình hiện tại khá tệ, cần được thay đổi toàn bộ càng sớm càng tốt để khách hàng không phàn nàn nữa.\"",
"\"Kỹ thuật viên làm chậm nên khách phải chờ 12 ngày; chúng tôi đề xuất thay người và tăng chỉ tiêu mỗi ngày.\"",
"\"Trung tâm quá chật nên luồng bị tắc; chúng ta cần một toà nhà mới để mở rộng khu sửa chữa và kho.\""
],
"a": 0,
"e": "Câu tóm tắt chuẩn: <b>insight bằng số liệu → nguyên nhân chính → đề xuất hành động</b>. Management bận rộn cần đọc 2 câu là hiểu. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Only 1.5 of 12 days are value-added; 7 days are waiting for technicians and parts. We propose a parts buffer and removing the duplicate inspection.</i></span>",
"w": [
"",
"Không có dữ liệu, không hướng hành động.",
"Quy kết cá nhân, trái với dữ liệu.",
"Không xuất phát từ phân tích."
]
},
{
"q": "Sau khi bỏ bước 6 và giảm thời gian chờ linh kiện từ 4 xuống 1 ngày, lead time mới là bao nhiêu?",
"o": [
"10 ngày",
"5 ngày",
"9 ngày",
"8 ngày"
],
"a": 3,
"e": "12 − 1 (bỏ bước 6) − 3 (chờ linh kiện từ 4 xuống 1) = <b>8 ngày</b>. Nếu giảm thêm chờ kỹ thuật viên (bước 2) từ 3 xuống 1 ngày, lead time còn 6 ngày.",
"w": [
"Chỉ trừ một phần.",
"Trừ quá nhiều.",
"Trừ thiếu 1 ngày.",
""
]
},
{
"q": "SIPOC, sơ đồ quy trình và SOP có liên quan với nhau. Thứ tự nào thể hiện mức chi tiết tăng dần?",
"o": [
"SOP → SIPOC → Sơ đồ quy trình (từ chi tiết đến tổng quan)",
"SIPOC → Sơ đồ quy trình → SOP / Hướng dẫn công việc (WI)",
"Sơ đồ quy trình → SOP → SIPOC / Hướng dẫn công việc",
"Cả ba có mức chi tiết như nhau, chỉ khác cách trình bày"
],
"a": 1,
"e": "<b>SIPOC</b> (1 trang tổng quan) → <b>Process map</b> (luồng, quyết định, handoff) → <b>SOP/WI</b> (từng thao tác, thông số). Bài tiếp theo bạn sẽ học viết SOP.",
"w": [
"SOP là chi tiết nhất, không phải đầu tiên.",
"",
"SIPOC là tổng quan nhất.",
"Mỗi công cụ ở một mức chi tiết khác nhau."
]
}
]
},
{
"id": "qa1l4",
"module": "qa1",
"no": 4,
"title": "SOP & Document Control",
"summary": "Cấu trúc SOP chuẩn, khác biệt giữa Policy, Procedure, Work Instruction, Form/Record và kiểm soát phiên bản tài liệu.",
"time": "25 phút",
"sections": [
{
"ic": "📄",
"h": "Kim tự tháp tài liệu",
"html": "<p>Tài liệu trong QMS thường được tổ chức theo 4 cấp:</p>\n<ol class=\"steps\">\n<li><b>Policy / Quality Manual:</b> \"Why\" – định hướng, cam kết của lãnh đạo.</li>\n<li><b>Procedure (SOP):</b> \"What, Who, When\" – các bước của một quá trình, ai chịu trách nhiệm.</li>\n<li><b>Work Instruction (WI):</b> \"How\" – hướng dẫn chi tiết từng thao tác tại một vị trí, thường kèm hình ảnh.</li>\n<li><b>Forms &amp; Records:</b> biểu mẫu để ghi, và hồ sơ đã điền làm bằng chứng.</li>\n</ol>\n"
},
{
"ic": "🧱",
"h": "Cấu trúc một SOP chuẩn",
"html": "<ul>\n<li><b>Header:</b> Document No., Title, Revision, Effective date, Owner, Approved by.</li>\n<li><b>Purpose:</b> tại sao có tài liệu này.</li>\n<li><b>Scope:</b> áp dụng cho ai, khu vực nào, trường hợp nào.</li>\n<li><b>Responsibilities:</b> ai làm gì.</li>\n<li><b>Definitions:</b> giải thích từ viết tắt, thuật ngữ.</li>\n<li><b>Procedure:</b> các bước đánh số, động từ mệnh lệnh, có tiêu chí rõ ràng.</li>\n<li><b>Records:</b> biểu mẫu cần lưu, lưu ở đâu, bao lâu.</li>\n<li><b>References &amp; Revision history:</b> tài liệu liên quan, lịch sử sửa đổi.</li>\n</ul>\n<div class=\"note\">💡 Viết bước theo dạng mệnh lệnh, đo được: ❌ \"Check the torque carefully\" → ✅ \"Tighten the 4 lid screws to 1.2 ± 0.1 N·m using torque driver TD-03.\"</div>\n"
},
{
"ic": "🔐",
"h": "Document Control",
"html": "<p>ISO 9001 Clause 7.5 yêu cầu kiểm soát <b>documented information</b>:</p>\n<ul>\n<li>Được <b>review và approve</b> trước khi ban hành.</li>\n<li>Có <b>revision</b> rõ ràng; chỉ phiên bản hiện hành được dùng tại nơi làm việc.</li>\n<li>Bản lỗi thời (obsolete) phải thu hồi hoặc đánh dấu để tránh dùng nhầm.</li>\n<li>Hồ sơ (records) phải bảo vệ khỏi sửa đổi trái phép, có thời hạn lưu trữ.</li>\n</ul>\n"
},
{
"ic": "✍️",
"h": "Viết SOP người ta thật sự dùng",
"html": "<ul>\n<li>Viết <b>cùng người làm</b>, thử trên hiện trường (walk-through) trước khi ban hành.</li>\n<li>Ngắn gọn, nhiều hình, dùng bảng, tránh đoạn văn dài.</li>\n<li>Mỗi bước có <b>tiêu chí chấp nhận</b> (ví dụ: không trầy, đèn xanh sáng).</li>\n<li>Đào tạo và lưu <b>training record</b> khi SOP thay đổi.</li>\n</ul>\n"
}
],
"caseStudy": "<p><b>Case: SOP-PRD-012 \"RC-500 Lid Assembly\".</b> Bản nháp hiện tại do trưởng chuyền viết:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Mục</th><th>Nội dung bản nháp</th></tr>\n<tr><td>Header</td><td>\"Lid SOP\" – không số hiệu, không revision, không người duyệt</td></tr>\n<tr><td>Purpose</td><td>(trống)</td></tr>\n<tr><td>Bước 3</td><td>\"Tighten screws properly.\"</td></tr>\n<tr><td>Bước 4</td><td>\"Check the lid looks OK.\"</td></tr>\n<tr><td>Bước 5</td><td>\"If there is a problem, tell someone.\"</td></tr>\n<tr><td>Records</td><td>(trống)</td></tr>\n</table></div>\n<p class=\"small muted\">Tại chuyền đang treo 2 bản in: Rev 01 (cũ) và Rev 02 (mới). Ca đêm vẫn làm theo Rev 01.</p>\n",
"recap": [
{
"q": "(Ôn bài) Trong SIPOC, kho linh kiện cung cấp linh kiện thay thế là:",
"o": [
"Input (Đầu vào)",
"Supplier (Nhà cung cấp)",
"Output (Đầu ra)",
"Customer (Khách hàng nội bộ)"
],
"a": 1,
"e": "Kho = <b>Supplier</b>, linh kiện = <b>Input</b>.",
"w": [
"Input là linh kiện, kho là bên cung cấp.",
"",
"Kho không phải đầu ra.",
"Kho không nhận đầu ra."
]
},
{
"q": "(Ôn bài) Cột \"P\" của SIPOC thường có:",
"o": [
"1 bước",
"50 bước chi tiết",
"4–7 bước tổng quan",
"Không có bước cố định nào"
],
"a": 2,
"e": "SIPOC ở mức tổng quan: <b>4–7 bước</b>.",
"w": [
"Quá ít.",
"Đó là việc của process map/SOP.",
"",
"P là cột quá trình."
]
},
{
"q": "(Ôn bài) Chờ linh kiện là ví dụ của:",
"o": [
"Lãng phí không tạo giá trị",
"Thời gian tạo giá trị",
"Hoạt động bắt buộc theo nghiệp vụ",
"Một đầu ra"
],
"a": 0,
"e": "<b>Waiting</b> là lãng phí kinh điển.",
"w": [
"",
"Chờ không tạo giá trị.",
"Không có luật nào yêu cầu chờ.",
"Không phải đầu ra."
]
},
{
"q": "(Ôn bài) Sơ đồ nào làm nổi bật các điểm bàn giao giữa các bộ phận?",
"o": [
"Histogram",
"Biểu đồ kiểm soát",
"Biểu đồ tròn",
"Sơ đồ Swimlane"
],
"a": 3,
"e": "<b>Swimlane</b> chia làn theo bộ phận, làm nổi bật handoff.",
"w": [
"Thể hiện phân phối.",
"Thể hiện biến động theo thời gian.",
"Thể hiện cơ cấu.",
""
]
},
{
"q": "(Ôn bài) Thứ tự nào đi từ ít chi tiết nhất đến chi tiết nhất?",
"o": [
"SOP → SIPOC → Sơ đồ quy trình",
"SIPOC → Sơ đồ quy trình → SOP",
"Sơ đồ quy trình → SIPOC → SOP",
"SOP → Sơ đồ quy trình → SIPOC"
],
"a": 1,
"e": "SIPOC tổng quan nhất, SOP/WI chi tiết nhất.",
"w": [
"Ngược thứ tự.",
"",
"SIPOC tổng quan hơn process map.",
"Ngược hoàn toàn."
]
}
],
"questions": [
{
"q": "Cấp tài liệu nào trả lời câu \"Chính xác thì tôi siết vít nắp ở trạm 4 như thế nào?\"",
"o": [
"Hướng dẫn công việc (Work Instruction)",
"Quy trình (Procedure / SOP)",
"Chính sách chất lượng (Quality Policy) của công ty",
"Hồ sơ (Record)"
],
"a": 0,
"e": "<b>Work Instruction</b> trả lời \"How\" ở cấp từng vị trí: thao tác, dụng cụ, thông số, hình minh hoạ. SOP trả lời \"What/Who/When\" cho cả quá trình.",
"w": [
"",
"SOP mô tả luồng và trách nhiệm; thao tác chi tiết thường ở WI.",
"Policy nêu định hướng, không chi tiết thao tác.",
"Record là bằng chứng đã làm, không hướng dẫn."
]
},
{
"q": "Phiếu kiểm tra đã điền đầy đủ và có chữ ký cho lô 2412 là:",
"o": [
"Quy trình (Procedure)",
"Hồ sơ (Record)",
"Biểu mẫu (Form)",
"Chính sách (Policy)"
],
"a": 1,
"e": "<b>Form</b> là mẫu trống; khi đã điền dữ liệu và ký, nó trở thành <b>Record</b> – bằng chứng khách quan. Record không được sửa tuỳ tiện.",
"w": [
"Procedure mô tả cách làm.",
"",
"Form là mẫu trắng chưa điền.",
"Policy là định hướng."
]
},
{
"q": "Vấn đề lớn nhất của tiêu đề bản nháp \"Lid SOP\" (không số hiệu, không phiên bản, không người duyệt) là gì?",
"o": [
"Không thể kiểm soát: không ai biết phiên bản nào là hiện hành hay đã được duyệt chưa",
"Nó quá ngắn, chưa mô tả được nội dung của quy trình lắp nắp",
"Phải viết hoàn toàn bằng tiếng Việt để công nhân trên chuyền hiểu",
"Không có vấn đề gì, vì ISO 9001 không bắt buộc tài liệu phải có tiêu đề"
],
"a": 0,
"e": "Clause 7.5 yêu cầu tài liệu được <b>identified</b> (số hiệu, tên), có <b>revision</b> và được <b>approved</b>. Không có header chuẩn thì không kiểm soát được phiên bản, dẫn tới tình trạng ca đêm dùng nhầm Rev 01.",
"w": [
"",
"Độ dài không phải vấn đề chính.",
"Ngôn ngữ không phải vấn đề kiểm soát tài liệu.",
"ISO yêu cầu nhận diện và phê duyệt tài liệu."
]
},
{
"q": "Viết lại bước 3 \"Siết vít cho đúng.\" Phiên bản nào tốt nhất?",
"o": [
"\"Siết vít thật cẩn thận theo hướng dẫn của trưởng chuyền.\"",
"\"Siết 4 vít càng chặt càng tốt để nắp không bị lỏng khi dùng.\"",
"\"Siết 4 vít M3 theo hình chữ X đến 1,2 ± 0,1 N·m bằng tô vít lực TD-03.\"",
"\"Trước khi siết, hỏi trưởng chuyền xem cần siết chặt bao nhiêu cho từng lô nắp.\""
],
"a": 2,
"e": "Bước SOP tốt có: <b>động từ mệnh lệnh</b>, đối tượng cụ thể (4 vít M3), <b>thông số + dung sai</b> (1,2 ± 0,1 N·m), <b>dụng cụ</b> (TD-03) và trình tự (hình chữ X). Hai người khác nhau đọc sẽ làm giống nhau.",
"w": [
"Vẫn không đo được.",
"Có thể làm vỡ nắp; không có thông số.",
"",
"Phụ thuộc vào người, không chuẩn hoá."
]
},
{
"q": "Viết lại bước 4 \"Kiểm tra nắp trông ổn không.\" Phiên bản nào bổ sung tiêu chí chấp nhận rõ ràng?",
"o": [
"\"Kiểm tra nắp trông thật đẹp, sáng bóng và không có gì bất thường trước khi chuyển sang công đoạn đóng gói.\"",
"\"Kiểm tra ngoại quan nắp dưới ánh sáng 1.000 lux ở khoảng cách 30 cm: không vết trầy dài quá 2 mm, không móp. So với mẫu giới hạn BS-L-01.\"",
"\"Kiểm tra nắp thật nhanh bằng mắt thường để không làm chậm nhịp chuyền, nghi ngờ thì báo trưởng chuyền.\"",
"\"Bảo đảm khách hàng sẽ thích chiếc nắp này khi mở hộp, giống như sản phẩm mẫu trưng bày ở cửa hàng.\""
],
"a": 1,
"e": "Kiểm tra ngoại quan cần: <b>điều kiện kiểm</b> (ánh sáng, khoảng cách), <b>tiêu chí</b> (trầy &gt; 2 mm là lỗi) và <b>mẫu giới hạn</b> (boundary sample) để mọi người cùng chuẩn. Đây chính là cách viết acceptance criteria.",
"w": [
"Vẫn chủ quan.",
"",
"Không có tiêu chí.",
"Không đo được tại chuyền."
]
},
{
"q": "Viết lại bước 5 \"Nếu có vấn đề thì báo cho ai đó.\" Phiên bản nào tốt nhất?",
"o": [
"\"Nếu phát hiện lỗi trên chuyền, tự sửa lấy tại chỗ cho nhanh rồi tiếp tục chuyển nắp sang công đoạn sau như bình thường.\"",
"\"Nếu phát hiện lỗi, vứt cái nắp đó vào thùng rác cạnh chuyền và lấy nắp mới để lắp tiếp, không cần ghi lại.\"",
"\"Nếu phát hiện lỗi, cứ để sau hẵng báo, gom lại cuối ca báo một lần cho trưởng chuyền đỡ mất thời gian.\"",
"\"Nếu phát hiện lỗi, đặt nắp vào thùng NG màu đỏ, ghi vào biểu mẫu F-PRD-012-01 và báo ngay cho trưởng chuyền.\""
],
"a": 3,
"e": "Bước xử lý bất thường phải nói rõ: <b>cách ly</b> (NG bin), <b>ghi nhận</b> (form), <b>báo cho ai</b> (line leader), <b>khi nào</b> (immediately). Đây là kiểm soát sản phẩm không phù hợp theo Clause 8.7.",
"w": [
"Có thể che giấu lỗi và không có dữ liệu.",
"Mất dữ liệu, không truy vết được.",
"Chậm, mơ hồ.",
""
]
},
{
"q": "Ca đêm vẫn dùng bản Rev 01. Hành động kiểm soát tài liệu đúng là gì?",
"o": [
"Thu hồi và huỷ (hoặc đóng dấu \"OBSOLETE\") mọi bản Rev 01, dán Rev 02 và đào tạo ca đêm có hồ sơ đào tạo",
"Giữ cả hai bản ở chuyền, công nhân tự chọn bản phù hợp với thói quen của mình",
"Chỉ gửi email Rev 02 cho các quản lý và nhờ họ nhắc lại cho ca đêm khi có dịp",
"Chờ đến kỳ đánh giá nội bộ sau rồi xử lý một lần cho tất cả các tài liệu cũ"
],
"a": 0,
"e": "Document control yêu cầu: chỉ <b>phiên bản hiện hành</b> có tại điểm sử dụng; bản cũ phải <b>thu hồi</b> hoặc đánh dấu <b>OBSOLETE</b>; người dùng được <b>đào tạo</b> và có hồ sơ. Đây là lỗi audit rất hay gặp.",
"w": [
"",
"Đây chính là nguyên nhân dùng nhầm.",
"Người dùng tại chuyền không nhận được.",
"Lỗi tiếp tục phát sinh."
]
},
{
"q": "Mục nào của SOP ghi \"SOP này áp dụng cho việc lắp nắp trên chuyền 1–6 của nhà máy Bình Dương\"?",
"o": [
"Phạm vi (Scope)",
"Mục đích (Purpose)",
"Trách nhiệm (Responsibilities)",
"Hồ sơ (Records)"
],
"a": 0,
"e": "<b>Scope</b> xác định phạm vi áp dụng: chuyền nào, sản phẩm nào, trường hợp nào. Giúp tránh tranh cãi \"SOP này có áp dụng cho chuyền mới không?\".",
"w": [
"",
"Purpose nói tại sao.",
"Responsibilities nói ai làm gì.",
"Records nói hồ sơ lưu gì."
]
},
{
"q": "Đâu là một câu \"Mục đích\" (Purpose) tốt?",
"o": [
"\"Để lắp nắp RC-500 lên thân nồi tại chuyền lắp ráp số 2 theo đúng các bước được mô tả trong tài liệu này.\"",
"\"Bảo đảm nắp RC-500 được lắp đồng nhất, đạt yêu cầu lực siết và ngoại quan, nhằm phòng ngừa nắp lỏng và trầy xước.\"",
"\"Vì chuyên gia đánh giá yêu cầu mỗi công đoạn phải có SOP, nên tài liệu này được lập để đáp ứng kỳ audit.\"",
"\"Xem mục 5 – Các bước thực hiện để biết chi tiết cách lắp nắp và các thông số kỹ thuật cần tuân thủ.\""
],
"a": 1,
"e": "<b>Purpose</b> nêu lý do tồn tại của SOP và rủi ro nó kiểm soát. Purpose rõ giúp người làm hiểu \"vì sao\", từ đó tuân thủ tốt hơn.",
"w": [
"Lặp lại tên, không nêu mục đích.",
"",
"Mục đích không phải để đối phó audit.",
"Không có nội dung."
]
},
{
"q": "Ai nên phê duyệt SOP-PRD-012 trước khi ban hành?",
"o": [
"Bất kỳ công nhân nào trên chuyền, vì họ là người trực tiếp làm theo SOP",
"Người có thẩm quyền được quy định trong thủ tục kiểm soát tài liệu (ví dụ Quản lý sản xuất và Quality Lead)",
"Client, vì SOP ảnh hưởng đến chất lượng sản phẩm mà họ nhận",
"Không ai cả, vì đây chỉ là bản nháp nên cứ ban hành rồi sửa dần, miễn là ghi rõ \"bản nháp\" ở đầu trang để mọi người biết"
],
"a": 1,
"e": "Phê duyệt bởi người có thẩm quyền (thường là <b>process owner</b> + <b>QA</b>). Người viết không nên tự duyệt để có góc nhìn độc lập.",
"w": [
"Người vận hành tham gia góp ý, nhưng không phê duyệt.",
"",
"Client thường không duyệt SOP nội bộ, trừ khi hợp đồng yêu cầu.",
"Tài liệu chưa duyệt không được dùng."
]
},
{
"q": "Cách tốt nhất để thẩm định một SOP mới trước khi ban hành là gì?",
"o": [
"Gửi email cho toàn bộ chuyền và cho rằng mọi người sẽ đọc và làm theo đúng",
"Dịch sang 5 thứ tiếng để mọi công nhân, kể cả người nước ngoài, đều đọc được, rồi phát cho từng người tại chuyền ngay",
"Để tư vấn viên ISO duyệt nội dung vì họ nắm rõ yêu cầu của tiêu chuẩn",
"Chạy thử tại chuyền cùng công nhân (walk-through) và kiểm tra một người mới có làm theo được mà không cần hỏi không"
],
"a": 3,
"e": "<b>Walk-through</b> tại hiện trường kiểm tra SOP có <b>thực hiện được</b> không. Mẹo: nhờ một người mới làm theo; chỗ nào họ phải hỏi là chỗ SOP chưa rõ.",
"w": [
"Không kiểm chứng được tính khả thi.",
"Không kiểm chứng nội dung.",
"Tư vấn không biết hiện trường bằng người làm.",
""
]
},
{
"q": "Hồ sơ đo lực siết nắp phải được lưu 3 năm. Mục nào của SOP nên ghi điều này?",
"o": [
"Mục đích của tài liệu (Purpose)",
"Hồ sơ (Records – thời hạn lưu)",
"Phạm vi áp dụng (Scope)",
"Định nghĩa thuật ngữ (Definitions)"
],
"a": 1,
"e": "Mục <b>Records</b> ghi: tên biểu mẫu, nơi lưu, người lưu, <b>retention period</b> (thời hạn lưu) và cách huỷ. Thời hạn thường căn cứ bảo hành sản phẩm hoặc yêu cầu Client.",
"w": [
"Không phải nơi ghi thời hạn lưu.",
"",
"Không phải nơi ghi hồ sơ.",
"Chỉ giải thích thuật ngữ."
]
},
{
"q": "Vì sao các bước trong SOP nên viết ở dạng mệnh lệnh (\"Đặt\", \"Siết\", \"Ghi\")?",
"o": [
"Nghe lịch sự và chuyên nghiệp hơn khi trình cho Client",
"ISO 9001 cấm viết các bước SOP theo những dạng câu khác",
"Làm cho mỗi hành động rõ ràng, không thể hiểu sai với người vận hành",
"Rút ngắn tài liệu tới 90% nên in ít giấy và đọc nhanh hơn"
],
"a": 2,
"e": "Câu mệnh lệnh bắt đầu bằng động từ giúp người đọc biết <b>chính xác phải làm gì</b>. Đây là chuẩn viết kỹ thuật (technical writing) quốc tế.",
"w": [
"Mệnh lệnh không nhằm lịch sự.",
"ISO không quy định ngữ pháp.",
"",
"Không đúng, chỉ giúp rõ ràng hơn."
]
},
{
"q": "Một kỹ sư dùng bút sửa trực tiếp giá trị lực siết trên bản SOP in. Điều này sai ở đâu?",
"o": [
"Không sai gì, làm vậy nhanh hơn và công nhân thấy ngay giá trị mới khi dùng bản in",
"Sai vì nhà máy không cho phép dùng bút mực tại khu vực chuyền lắp ráp",
"Bỏ qua bước xem xét, phê duyệt và kiểm soát phiên bản; mọi thay đổi phải qua yêu cầu thay đổi chính thức (change request)",
"Lẽ ra phải dùng bút chì để sau này có thể tẩy đi nếu cần đổi lại giá trị cũ"
],
"a": 2,
"e": "Sửa tay trên bản in = <b>uncontrolled change</b>. Người khác không biết, không có phê duyệt, không đào tạo. Mọi thay đổi phải qua <b>change request</b> → review → approve → ban hành revision mới.",
"w": [
"Nhanh nhưng mất kiểm soát.",
"Không phải vấn đề.",
"",
"Vẫn là sửa trái phép."
]
},
{
"q": "Mục nào thuộc \"Lịch sử sửa đổi\" (Revision history)?",
"o": [
"\"Công nhân thực hiện: An, Bình, Chi – Chuyền 2 – Ca A và ca B.\"",
"\"Nắp màu xanh dương, logo in ở giữa, dùng cho dòng RC-500 bản xuất khẩu.\"",
"\"Rev 02 – 15/11 – Đổi lực siết từ 1,0 lên 1,2 N·m do khiếu nại nắp lỏng – Duyệt bởi Quality Lead\"",
"\"Ăn trưa lúc 11:30, nghỉ giữa ca 15 phút lúc 15:00 tại khu vực chung.\""
],
"a": 2,
"e": "Revision history ghi: <b>số revision, ngày, nội dung thay đổi, lý do, người duyệt</b>. Giúp truy vết khi có sự cố: \"lỗi bắt đầu từ khi đổi thông số nào?\".",
"w": [
"Danh sách nhân sự không thuộc lịch sử sửa đổi.",
"Không phải thông tin sửa đổi.",
"",
"Không liên quan."
]
},
{
"q": "Khác biệt giữa \"Biểu mẫu\" (Form) và \"Hồ sơ\" (Record) là gì?",
"o": [
"Không có khác biệt, hai tên gọi dùng thay thế cho nhau",
"Biểu mẫu là bản điện tử trên hệ thống; hồ sơ là bản giấy lưu trong tủ",
"Hồ sơ là mẫu trống được kiểm soát; biểu mẫu là bản đã điền làm bằng chứng",
"Biểu mẫu là mẫu trống (được kiểm soát như tài liệu); hồ sơ là biểu mẫu đã điền (bằng chứng)"
],
"a": 3,
"e": "<b>Form</b> được kiểm soát như tài liệu (có revision). <b>Record</b> là form đã điền, được bảo vệ chống sửa và lưu theo thời hạn.",
"w": [
"Có khác biệt quan trọng.",
"Cả hai đều có thể là giấy hoặc điện tử.",
"Ngược lại.",
""
]
},
{
"q": "Cách làm nào giúp SOP dễ làm theo hơn tại hiện trường?",
"o": [
"Đoạn văn dài, ngôn ngữ pháp lý",
"Chỉ viết bằng tiếng Anh cho công nhân Việt Nam cho đúng thuật ngữ",
"Cất SOP trong phòng quản lý",
"Các bước ngắn, đánh số, kèm ảnh ví dụ đúng và sai"
],
"a": 3,
"e": "SOP hiện trường hiệu quả: <b>bước ngắn, đánh số, ảnh OK/NG</b>, đặt tại vị trí làm việc. Với dự án quốc tế, có thể làm song ngữ: tiếng Anh cho Client, tiếng Việt cho công nhân.",
"w": [
"Khó đọc trong lúc làm việc.",
"Người dùng phải hiểu ngôn ngữ của tài liệu.",
"SOP phải có tại điểm sử dụng.",
""
]
},
{
"q": "Client hỏi: \"Làm sao các bạn bảo đảm công nhân làm theo SOP mới nhất?\" Câu trả lời tốt nhất:",
"o": [
"\"Chúng tôi tin công nhân của mình, họ đều có nhiều năm kinh nghiệm và luôn làm đúng hướng dẫn của trưởng chuyền.\"",
"\"Tại vị trí làm việc chỉ có phiên bản hiện hành, bản cũ được thu hồi, và công nhân được đào tạo có ký hồ sơ trước mỗi lần thay đổi.\"",
"\"Chúng tôi có rất nhiều SOP cho mọi công đoạn, tất cả đều được lưu đầy đủ trên ổ chung của phòng chất lượng.\"",
"\"Năm sau chúng tôi sẽ kiểm tra lại toàn bộ trong kỳ đánh giá nội bộ, mọi sai lệch sẽ được ghi nhận và xử lý.\""
],
"a": 1,
"e": "Câu trả lời mạnh = <b>cơ chế + bằng chứng</b>: kiểm soát phiên bản, thu hồi bản cũ, đào tạo có hồ sơ, và kiểm tra tuân thủ (layered process audit).",
"w": [
"Không có bằng chứng.",
"",
"Số lượng không chứng minh được tuân thủ.",
"Không có cơ chế liên tục."
]
},
{
"q": "Trong mục \"Trách nhiệm\" (Responsibilities), câu nào rõ ràng nhất?",
"o": [
"\"Mọi người trong nhà máy đều chịu trách nhiệm về chất lượng của nắp, từ công nhân đến ban giám đốc.\"",
"\"Trưởng chuyền: đào tạo công nhân và kiểm lực siết mỗi giờ. Nhân viên QC: kiểm ngoại quan cuối. Quality Lead: duy trì SOP này.\"",
"\"Quản lý xử lý các vấn đề phát sinh; công nhân làm theo SOP; các phòng ban liên quan phối hợp khi cần.\"",
"\"Chưa xác định, sẽ được bổ sung sau khi SOP chạy thử ổn định tại chuyền trong khoảng một tháng.\""
],
"a": 1,
"e": "Mỗi vai trò phải gắn với <b>hành động cụ thể</b>. Ở Mô-đun 4 bạn sẽ dùng <b>RACI</b> để làm rõ hơn nữa.",
"w": [
"Đúng tinh thần nhưng không giao việc cụ thể.",
"",
"Mơ hồ.",
"Chưa xác định."
]
},
{
"q": "Nhận định nào mô tả đúng nhất giá trị tổng thể của SOP trong dự án?",
"o": [
"Cố định cách làm mãi mãi: SOP không bao giờ được thay đổi sau khi viết để tránh nhầm lẫn",
"Thay thế cho việc đào tạo trực tiếp, vì công nhân chỉ cần đọc SOP là làm đúng được",
"Chủ yếu để đáp ứng đánh giá ISO, vì chuyên gia sẽ kiểm tra có đủ SOP cho mỗi công đoạn hay không",
"Giảm biến động bằng cách biến cách làm tốt nhất hiện tại thành chuẩn lặp lại được, và là nền tảng cho cải tiến tiếp theo"
],
"a": 3,
"e": "SOP biến <b>cách làm tốt nhất hiện tại</b> thành chuẩn lặp lại được, giảm biến động giữa người, ca, chuyền. Và nó là \"chuẩn\" để vòng PDCA tiếp theo cải tiến: <i>\"Without a standard, there can be no improvement.\"</i>",
"w": [
"SOP phải được cập nhật khi cải tiến.",
"SOP cần đi kèm đào tạo.",
"Giá trị thật là giảm biến động.",
""
]
}
]
},
{
"id": "qa1l5",
"module": "qa1",
"no": 5,
"title": "Quality Gates & Acceptance Criteria",
"summary": "Thiết lập cổng chất lượng theo giai đoạn dự án, viết Acceptance Criteria đo được, quyết định Go / No-Go / Conditional Go.",
"time": "30 phút",
"sections": [
{
"ic": "🚦",
"h": "Quality Gate là gì?",
"html": "<p><b>Quality Gate</b> (còn gọi Stage Gate) là điểm kiểm soát ở cuối mỗi giai đoạn dự án. Dự án chỉ được đi tiếp khi đáp ứng các tiêu chí đã thống nhất trước.</p>\n<p>Ví dụ vòng đời phát triển RC-500:</p>\n<ol class=\"steps\">\n<li><b>G0 – Concept approval:</b> business case, yêu cầu khách hàng.</li>\n<li><b>G1 – Design freeze:</b> bản vẽ, thông số, Design FMEA hoàn tất.</li>\n<li><b>G2 – Pilot run (PPAP / trial production):</b> sản xuất thử, đo năng lực quá trình.</li>\n<li><b>G3 – Mass production release (SOP – Start of Production):</b> chuyền đạt năng suất và chất lượng.</li>\n<li><b>G4 – Project closure:</b> bàn giao, bài học kinh nghiệm.</li>\n</ol>\n<div class=\"note warn\">⚠️ Chú ý: trong bối cảnh dự án sản xuất, \"SOP\" đôi khi còn là viết tắt của <b>Start of Production</b>. Luôn đọc theo ngữ cảnh.</div>\n"
},
{
"ic": "✅",
"h": "Acceptance Criteria",
"html": "<p><b>Acceptance Criteria</b> là điều kiện đo được để một sản phẩm, giai đoạn hay hạng mục được chấp nhận. Tiêu chí tốt phải:</p>\n<ul>\n<li><b>Measurable:</b> có con số, đơn vị, phương pháp đo.</li>\n<li><b>Agreed upfront:</b> được Client và các bên ký trước khi làm.</li>\n<li><b>Binary:</b> có thể trả lời Pass/Fail rõ ràng.</li>\n</ul>\n<p>Dạng <b>Given – When – Then</b> rất hay dùng: <i>\"Given a full pot of 1.8 L water, when the Cook mode runs, then boiling is reached within 18 minutes.\"</i></p>\n"
},
{
"ic": "🟢",
"h": "Go / No-Go / Conditional Go",
"html": "<ul>\n<li><b>Go:</b> mọi tiêu chí đạt.</li>\n<li><b>No-Go:</b> tiêu chí quan trọng không đạt → dừng, khắc phục, đánh giá lại.</li>\n<li><b>Conditional Go:</b> đi tiếp với rủi ro đã được chấp nhận, kèm điều kiện, người phụ trách và hạn đóng cụ thể.</li>\n</ul>\n<p><b>Gatekeeper</b> là người/nhóm có quyền quyết định tại cổng (thường là Steering Committee hoặc Project Sponsor), không phải người đang chịu áp lực tiến độ.</p>\n"
},
{
"ic": "🧾",
"h": "Definition of Done và Sign-off",
"html": "<p><b>Definition of Done (DoD)</b> là danh sách điều kiện chung mà mọi hạng mục phải đạt (đã test, đã cập nhật tài liệu, đã đào tạo). Acceptance Criteria thì riêng cho từng hạng mục.</p>\n<p><b>Sign-off</b> là xác nhận chính thức bằng văn bản của Client hoặc người có thẩm quyền. Không có sign-off thì chưa thể coi là đã nghiệm thu.</p>\n"
}
],
"caseStudy": "<p><b>Case: Gate G2 – Pilot Run Review.</b> RC-500 vừa sản xuất thử 500 sản phẩm. Tiêu chí G2 đã ký với Client:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Criterion</th><th>Target</th><th>Actual</th></tr>\n<tr><td>First Pass Yield (FPY)</td><td>≥ 95%</td><td class=\"hl-bad\">93,4%</td></tr>\n<tr><td>Safety test failures (1,500 V)</td><td>0</td><td>0</td></tr>\n<tr><td>Boil time (1.8 L)</td><td>≤ 18 min</td><td>16,5 min</td></tr>\n<tr><td>Cosmetic defects</td><td>≤ 2%</td><td>1,6%</td></tr>\n<tr><td>Cpk of lid gap</td><td>≥ 1.33</td><td>1,41</td></tr>\n<tr><td>Operator training records</td><td>100%</td><td class=\"hl-bad\">85%</td></tr>\n</table></div>\n<p class=\"small muted\">Sales muốn \"Go\" ngay để kịp giao hàng mùa Tết. Phân tích cho thấy FPY thấp do 1 đồ gá (fixture) bị mòn, sẽ thay xong sau 5 ngày.</p>\n",
"recap": [
{
"q": "(Ôn bài) \"Cách thực hiện chính xác công việc tại một vị trí\" được mô tả trong:",
"o": [
"Chính sách chất lượng (Quality Policy) của công ty",
"Hướng dẫn công việc (Work Instruction)",
"Hồ sơ chất lượng (Quality Record)",
"Bảng SIPOC của quá trình"
],
"a": 1,
"e": "<b>Work Instruction</b> trả lời \"How\" chi tiết tại vị trí.",
"w": [
"Policy nêu định hướng.",
"",
"Record là bằng chứng.",
"SIPOC là tổng quan."
]
},
{
"q": "(Ôn bài) Phiếu kiểm tra đã điền và ký là:",
"o": [
"Biểu mẫu (Form)",
"Quy trình (Procedure)",
"Hồ sơ (Record)",
"Chính sách (Policy)"
],
"a": 2,
"e": "Form đã điền = <b>Record</b>.",
"w": [
"Form là mẫu trắng.",
"Procedure mô tả cách làm.",
"",
"Policy là định hướng."
]
},
{
"q": "(Ôn bài) Các bản SOP lỗi thời tại vị trí làm việc nên được:",
"o": [
"Thu hồi hoặc đóng dấu OBSOLETE rõ ràng",
"Giữ làm dự phòng ngay cạnh bản mới để tiện tra cứu",
"Phát cho công nhân mới để tập đọc",
"Bỏ qua, miễn bản mới cũng có mặt"
],
"a": 0,
"e": "Chỉ bản hiện hành được ở điểm sử dụng.",
"w": [
"",
"Gây dùng nhầm.",
"Sai phiên bản.",
"Vi phạm document control."
]
},
{
"q": "(Ôn bài) Bước SOP nào được viết tốt nhất?",
"o": [
"\"Siết 4 vít cho đúng như trước đây.\"",
"\"Hỏi ai đó trên chuyền nếu chưa chắc.\"",
"\"Hãy cẩn thận khi siết vít vào nắp.\"",
"\"Siết 4 vít đến 1,2 ± 0,1 N·m bằng tô vít TD-03.\""
],
"a": 3,
"e": "Bước tốt có động từ, thông số, dung sai và dụng cụ.",
"w": [
"Không đo được.",
"Phụ thuộc người.",
"Mơ hồ.",
""
]
},
{
"q": "(Ôn bài) Thay đổi SOP phải đi qua:",
"o": [
"Yêu cầu thay đổi chính thức, xem xét và phê duyệt, rồi ban hành phiên bản mới",
"Một nét bút sửa trực tiếp trên bản in ở chuyền là đủ",
"Một thoả thuận miệng giữa trưởng chuyền và kỹ sư",
"Không cần qua đâu cả, vì SOP không bao giờ thay đổi"
],
"a": 0,
"e": "Mọi thay đổi qua <b>change control</b>.",
"w": [
"",
"Thay đổi không kiểm soát.",
"Không có bằng chứng.",
"SOP phải cập nhật khi cải tiến."
]
}
],
"questions": [
{
"q": "Mục đích chính của Cổng chất lượng (Quality Gate) là gì?",
"o": [
"Bảo đảm các tiêu chí đã thống nhất trước được đáp ứng rồi dự án mới chuyển sang giai đoạn tiếp theo",
"Làm chậm dự án để đội có thêm thời gian hoàn thiện các hạng mục còn dang dở",
"Thay thế vai trò quản lý dự án bằng một hội đồng chất lượng ra mọi quyết định",
"Đánh giá hiệu suất từng nhân viên trong giai đoạn vừa qua trước khi giao việc mới"
],
"a": 0,
"e": "Quality Gate ngăn rủi ro \"trôi\" sang giai đoạn sau, nơi sửa lỗi đắt hơn nhiều lần. Nguyên tắc chi phí lỗi: lỗi phát hiện ở thiết kế rẻ hơn rất nhiều so với khi đã sản xuất hàng loạt hoặc đến tay khách.",
"w": [
"",
"Mục đích là kiểm soát rủi ro, không phải làm chậm.",
"Quality gate là một phần của quản lý dự án.",
"Gate đánh giá trạng thái dự án, không đánh giá cá nhân."
]
},
{
"q": "Dựa vào bảng G2, tiêu chí nào CHƯA đạt?",
"o": [
"Thời gian sôi và Cpk của khe hở nắp",
"Tất cả đều đạt, có thể chuyển giai đoạn",
"An toàn điện và lỗi ngoại quan của nắp",
"Tỉ lệ đạt ngay lần đầu (FPY) và hồ sơ đào tạo công nhân"
],
"a": 3,
"e": "FPY 93,4% &lt; 95% và training 85% &lt; 100%. Các tiêu chí còn lại đạt. Khi trình bày, nên đi thẳng vào phần chưa đạt: <i>\"4 of 6 criteria are met; FPY and training are below target.\"</i>",
"w": [
"Hai tiêu chí này đạt.",
"Có 2 tiêu chí không đạt.",
"Hai tiêu chí này đạt.",
""
]
},
{
"q": "Bộ phận Sales nhất quyết muốn \"Go\" để kịp mùa Tết. Khuyến nghị phù hợp nhất là gì?",
"o": [
"Go, vì mục tiêu doanh số mùa Tết quan trọng hơn; hai tiêu chí chưa đạt sẽ được xử lý dần trong lúc sản xuất hàng loạt",
"Conditional Go: chỉ đi tiếp sau khi thay đồ gá mòn và đào tạo đủ 100%, có người phụ trách và hạn 5 ngày, rồi kiểm lại FPY ở các lô đầu",
"No-Go và huỷ dự án, vì sản phẩm đã không qua được cổng G2 thì không nên tiếp tục đầu tư thêm",
"Go nội bộ nhưng giấu kết quả FPY với Client, chỉ báo các tiêu chí đã đạt để giữ niềm tin"
],
"a": 1,
"e": "<b>Conditional Go</b> phù hợp khi: không có rủi ro an toàn (safety = 0 lỗi), nguyên nhân rõ, có kế hoạch khắc phục cụ thể. Điều kiện phải có <b>owner, deadline và cách kiểm chứng</b>. Nếu lỗi an toàn thất bại, câu trả lời sẽ là No-Go dứt khoát.",
"w": [
"Bỏ qua tiêu chí làm mất ý nghĩa của gate.",
"",
"Quá mức; vấn đề có nguyên nhân rõ và khắc phục được.",
"Vi phạm minh bạch và có thể vi phạm hợp đồng."
]
},
{
"q": "Nếu bài test an toàn có 2 lỗi trên 500 mẫu, quyết định tại cổng nên là gì?",
"o": [
"Go, vì 2 trên 500 mẫu chỉ là 0,4%, nằm trong mức cho phép",
"Conditional Go, kèm điều kiện kiểm 100% bài test an toàn",
"No-Go cho đến khi xử lý xong nguyên nhân gốc và bài test an toàn đạt",
"Để Client quyết định sau khi xem báo cáo test an toàn"
],
"a": 2,
"e": "Tiêu chí <b>safety-critical</b> không có thoả hiệp. Bất kỳ lỗi an toàn nào cũng là <b>No-Go</b>. Đây là ranh giới mà Quality Lead phải giữ dù chịu áp lực thương mại.",
"w": [
"Tiêu chí an toàn là 0, không có dung sai.",
"Không thể chấp nhận rủi ro an toàn bằng điều kiện.",
"",
"Trách nhiệm an toàn thuộc nhà sản xuất."
]
},
{
"q": "Đâu là một tiêu chí nghiệm thu (acceptance criterion) được viết tốt?",
"o": [
"\"Cho 1,8 L nước ở 25 °C, khi chạy chế độ Cook, nước sôi trong vòng 18 phút ở 5/5 mẫu.\"",
"\"Nồi phải nấu cơm ngon, chín đều và giữ được hương vị gạo như các dòng cao cấp.\"",
"\"Khách hàng sẽ hài lòng với thời gian sôi của nồi khi dùng hằng ngày ở nhà.\"",
"\"Thời gian sôi phải nhanh như sản phẩm của đối thủ cùng phân khúc đang bán trên thị trường hiện nay.\""
],
"a": 0,
"e": "Tiêu chí tốt: <b>điều kiện</b> (Given), <b>hành động</b> (When), <b>kết quả đo được</b> (Then), kèm <b>cỡ mẫu</b>. Không ai có thể tranh cãi khi nghiệm thu.",
"w": [
"",
"Không đo được.",
"Không đo được tại thời điểm nghiệm thu.",
"Mơ hồ, không có số."
]
},
{
"q": "Ai nên ra quyết định tại Cổng chất lượng?",
"o": [
"Người giữ cổng (gatekeeper) hoặc ban chỉ đạo được chỉ định, dựa trên bằng chứng khách quan",
"Người trực tiếp làm công việc, vì họ hiểu rõ nhất hạng mục đã đạt hay chưa",
"Người nói to nhất trong cuộc họp, để cuộc họp kết thúc đúng giờ",
"Thành viên mới nhất của nhóm, vì họ có góc nhìn khách quan nhất"
],
"a": 0,
"e": "<b>Gatekeeper</b> độc lập, có thẩm quyền, quyết định dựa trên <b>evidence</b>. Quality Lead trình bày dữ liệu và khuyến nghị; quyết định cuối thuộc gatekeeper.",
"w": [
"",
"Có xung đột lợi ích.",
"Không phải quản trị.",
"Không có thẩm quyền."
]
},
{
"q": "Khi nào nên thống nhất tiêu chí nghiệm thu với Client?",
"o": [
"Sau khi sản xuất, dựa trên kết quả thực tế đã đạt được",
"Không bao giờ cần, vì Client đã tin tưởng chúng ta từ trước",
"Trước khi bắt đầu công việc, có văn bản và ký xác nhận",
"Chỉ khi có tranh chấp về chất lượng lúc giao hàng"
],
"a": 2,
"e": "Tiêu chí phải được <b>agreed upfront</b>. Nếu không, khi nghiệm thu mỗi bên hiểu một kiểu, dẫn đến tranh chấp và trễ thanh toán.",
"w": [
"Đặt tiêu chí sau là \"vẽ bia quanh mũi tên\".",
"Không có tiêu chí thì không thể nghiệm thu.",
"",
"Lúc đó đã quá muộn."
]
},
{
"q": "FPY là Tỉ lệ đạt ngay lần đầu (First Pass Yield). Con số 93,4% trong đợt pilot này nghĩa là gì?",
"o": [
"93,4% sản phẩm đạt mọi bài kiểm tra ngay lần đầu, không cần làm lại",
"93,4% sản phẩm của đợt pilot đã được bán cho khách",
"93,4% công nhân trên chuyền đã được đào tạo đầy đủ",
"6,6% sản phẩm bị loại và phải huỷ bỏ, không dùng lại được"
],
"a": 0,
"e": "<b>FPY</b> = số sản phẩm đạt ngay lần đầu ÷ tổng số. Với 500 sản phẩm: 467 đạt ngay, 33 phải sửa hoặc loại. FPY thấp = chi phí làm lại cao, dù cuối cùng sản phẩm vẫn đạt.",
"w": [
"",
"FPY không liên quan đến bán hàng.",
"Đó là chỉ số đào tạo.",
"6,6% không đạt lần đầu, nhưng có thể được sửa lại, không nhất thiết bị huỷ."
]
},
{
"q": "Trong 500 sản phẩm pilot, bao nhiêu sản phẩm không đạt ngay lần đầu?",
"o": [
"13",
"47",
"33",
"66"
],
"a": 2,
"e": "500 × (1 − 0,934) = 500 × 0,066 = <b>33</b> sản phẩm.",
"w": [
"Tính sai.",
"Tính sai.",
"",
"Gấp đôi số đúng."
]
},
{
"q": "Khác biệt giữa Định nghĩa hoàn thành (DoD) và Tiêu chí nghiệm thu (Acceptance Criteria) là gì?",
"o": [
"DoD dành cho Client ký nhận; Acceptance Criteria chỉ dùng trong nội bộ đội dự án",
"Hai khái niệm giống hệt nhau, chỉ khác tên gọi theo từng phương pháp quản lý",
"DoD là danh sách kiểm tra chung cho mọi hạng mục; Acceptance Criteria là riêng cho từng hạng mục",
"Acceptance Criteria là không bắt buộc nếu đã có DoD cho toàn bộ dự án"
],
"a": 2,
"e": "<b>DoD</b> áp dụng chung (ví dụ: \"đã test, đã cập nhật SOP, đã đào tạo\"). <b>Acceptance Criteria</b> riêng cho từng hạng mục (\"boil ≤ 18 phút\"). Một hạng mục \"done\" khi đạt cả hai.",
"w": [
"Cả hai đều có thể thống nhất với Client.",
"Hai khái niệm có phạm vi khác nhau.",
"",
"Không có tiêu chí thì không nghiệm thu được."
]
},
{
"q": "Một quyết định Conditional Go đã được duyệt. Cần ghi lại những gì?",
"o": [
"Các điều kiện còn mở, người phụ trách, hạn chót, rủi ro được chấp nhận và cách kiểm chứng việc hoàn tất",
"Không cần ghi gì, đó là thoả thuận miệng giữa người giữ cổng và trưởng dự án",
"Chỉ cần dự báo doanh số và ngày giao hàng dự kiến cho Client",
"Tên những người phản đối quyết định để theo dõi trách nhiệm sau này"
],
"a": 0,
"e": "Conditional Go không có tài liệu = Go trá hình. Phải ghi: <b>điều kiện, owner, deadline, rủi ro được chấp nhận, cách kiểm chứng</b> và người phê duyệt. Đây là căn cứ để truy trách nhiệm khi có sự cố.",
"w": [
"",
"Không có bằng chứng để theo dõi.",
"Không đủ.",
"Không phải trọng tâm."
]
},
{
"q": "Vì sao hồ sơ đào tạo là một phần của cổng G2?",
"o": [
"Chúng không liên quan đến chất lượng, chỉ là hồ sơ quản lý nhân sự",
"Để tính lương và phụ cấp tay nghề cho công nhân mới",
"Vì phòng nhân sự yêu cầu đủ hồ sơ trước khi chuyển giai đoạn",
"Công nhân chưa được đào tạo là nguồn gây biến động và lỗi lớn khi sản xuất hàng loạt"
],
"a": 3,
"e": "ISO 9001 Clause 7.2 (Competence): người làm việc ảnh hưởng tới chất lượng phải có năng lực, có bằng chứng. 15% công nhân chưa được đào tạo là rủi ro thật khi tăng sản lượng.",
"w": [
"Năng lực con người ảnh hưởng trực tiếp tới chất lượng.",
"Không liên quan.",
"Lý do chính là chất lượng, không phải thủ tục HR.",
""
]
},
{
"q": "Câu nào trình bày kết quả G2 với ban chỉ đạo chuyên nghiệp nhất?",
"o": [
"\"Mọi thứ cơ bản đã ổn, chỉ còn vài việc nhỏ ở chuyền sẽ tự xử lý trong lúc sản xuất. Khuyến nghị: Go ngay để kịp tiến độ mùa Tết như kế hoạch ban đầu.\"",
"\"Sản xuất không qua được cổng G2, lỗi chủ yếu là do công nhân chưa cẩn thận. Khuyến nghị: nhắc nhở toàn chuyền, phạt các trường hợp làm sai, rồi họp lại sau.\"",
"\"Đạt 4/6 tiêu chí. FPY 93,4% so với 95% do một đồ gá bị mòn; đào tạo đạt 85%. Khuyến nghị: Conditional Go, thay đồ gá và đào tạo đủ trong 5 ngày, kiểm lại FPY ở 3 lô đầu.\"",
"\"Chúng tôi cần thêm thời gian để xem xét kỹ lưỡng mọi tiêu chí, có lẽ khoảng một tháng nữa. Sau đó sẽ báo lại kết quả cho ban chỉ đạo trong buổi họp kế tiếp.\""
],
"a": 2,
"e": "Cấu trúc chuẩn: <b>status → gap + root cause → recommendation → conditions + timeline</b>. Ngắn, có số, có hành động.",
"w": [
"Che giấu 2 tiêu chí chưa đạt.",
"Đổ lỗi, không có giải pháp.",
"",
"Không có căn cứ, không có kế hoạch."
]
},
{
"q": "\"Chốt thiết kế\" (Design Freeze) ở cổng G1 nghĩa là gì?",
"o": [
"Đội thiết kế ngừng làm việc mãi mãi và chuyển sang dự án khác",
"Thiết kế được chốt làm mốc chuẩn; mọi thay đổi sau đó phải qua kiểm soát thay đổi chính thức",
"Mẫu sản phẩm được cất trong tủ đông để giữ nguyên trạng thái",
"Có thể bắt đầu sản xuất hàng loạt ngay mà không cần qua thêm bước nào"
],
"a": 1,
"e": "<b>Design freeze</b> = chốt thiết kế làm baseline. Sau đó mọi thay đổi phải qua <b>change control</b> (đánh giá tác động chi phí, tiến độ, chất lượng), tránh thay đổi liên tục làm dự án mất kiểm soát.",
"w": [
"Không đúng.",
"",
"Hiểu sai nghĩa đen.",
"Còn phải qua pilot (G2)."
]
},
{
"q": "Client muốn thêm tính năng \"giữ ấm 24 giờ\" sau khi đã chốt thiết kế. Phản hồi đúng là gì?",
"o": [
"Lập yêu cầu thay đổi (change request), đánh giá tác động đến chi phí, tiến độ và chất lượng, rồi thống nhất trước khi thực hiện",
"Từ chối mà không trao đổi, vì thiết kế đã chốt thì không được thay đổi",
"Đồng ý ngay để làm hài lòng Client, đội kỹ thuật sẽ tự sắp xếp bổ sung vào thiết kế mà không cần lập hồ sơ",
"Làm âm thầm trong bản cập nhật tới để không làm chậm tiến độ đã thống nhất"
],
"a": 0,
"e": "Đây là tình huống <b>scope change</b>. Câu tiếng Anh: <i>\"We'll raise a change request and come back with the impact on cost, timeline and validation before committing.\"</i> Vừa hợp tác vừa bảo vệ dự án.",
"w": [
"",
"Thiếu hợp tác với Client.",
"Thay đổi không kiểm soát, ảnh hưởng tiến độ và chất lượng.",
"Vi phạm kiểm soát thay đổi."
]
},
{
"q": "Tiêu chí nào là dạng \"nhị phân\" (Đạt/Không đạt rõ ràng)?",
"o": [
"\"Phần lớn sản phẩm là an toàn khi test\"",
"\"Cách điện tốt, an toàn khi sử dụng\"",
"\"0 lỗi trong bài test cách điện 1.500 V trên 500 sản phẩm\"",
"\"Cách điện tương tự năm ngoái trên dòng RC-400\""
],
"a": 2,
"e": "Tiêu chí <b>binary</b> cho phép quyết định Pass/Fail không tranh cãi. Mọi tiêu chí ở gate nên viết theo dạng này.",
"w": [
"Mơ hồ.",
"Không có ngưỡng.",
"",
"Không có ngưỡng rõ."
]
},
{
"q": "Cpk của khe hở nắp là 1,41 so với mục tiêu 1,33. Điều này cho biết gì (chi tiết ở Mô-đun 2)?",
"o": [
"Quá trình đang mất kiểm soát, cần dừng chuyền để điều chỉnh",
"Mọi khe hở nắp đều giống hệt nhau, không còn biến động nào",
"Quá trình có năng lực tạo ra khe hở nắp nằm trong giới hạn kỹ thuật với biên an toàn",
"Giới hạn kỹ thuật của khe hở nắp bị đặt sai và cần nới rộng"
],
"a": 2,
"e": "<b>Cpk ≥ 1.33</b> là ngưỡng phổ biến cho \"quá trình có năng lực\" (capable). 1,41 nghĩa là quá trình nằm trong giới hạn kỹ thuật với khoảng an toàn. Mô-đun 2 sẽ học cách tính.",
"w": [
"Cpk không đo trạng thái kiểm soát.",
"Luôn có biến động.",
"",
"Không suy ra được."
]
},
{
"q": "Một dự án không có cổng chất lượng và phát hiện lỗi thiết kế sau khi đã sản xuất 50.000 sản phẩm. Điều này minh hoạ nguyên tắc nào?",
"o": [
"Chi phí sửa lỗi tăng vọt khi lỗi được phát hiện càng muộn",
"Cổng chất lượng là không cần thiết nếu đội sản xuất làm đúng",
"Lỗi luôn là do khâu sản xuất, không phải do thiết kế",
"Client không quan tâm thiết kế, chỉ quan tâm số lượng giao"
],
"a": 0,
"e": "Nguyên tắc <b>cost of quality</b> (quy tắc 1-10-100): sửa ở thiết kế tốn 1, ở sản xuất tốn 10, khi đến khách tốn 100 (thu hồi, bồi thường, mất uy tín). Quality gates là \"lưới chặn\" sớm.",
"w": [
"",
"Ngược lại.",
"Lỗi ở thiết kế.",
"Client chịu ảnh hưởng nặng."
]
},
{
"q": "\"Ký nghiệm thu\" (sign-off) trong nghiệm thu dự án là gì?",
"o": [
"Một câu \"OK\" trong tin nhắn chat của trưởng nhóm sau khi xem qua kết quả",
"Thời điểm kết thúc ngày làm việc, khi mọi người ký sổ ra về",
"Sự phê duyệt chính thức, có văn bản, của người có thẩm quyền xác nhận hạng mục đạt tiêu chí nghiệm thu",
"Việc loại một thành viên khỏi nhóm dự án sau khi hoàn thành giai đoạn"
],
"a": 2,
"e": "<b>Sign-off</b> là bằng chứng nghiệm thu chính thức, thường là biên bản ký hoặc phê duyệt trên hệ thống. Nó chuyển trách nhiệm và thường là điều kiện thanh toán.",
"w": [
"Thiếu tính chính thức.",
"Không liên quan.",
"",
"Không liên quan."
]
},
{
"q": "Tổng kết Mô-đun 1: trình tự nào phản ánh đúng nhất việc xây hệ thống chất lượng cho Project Lotus?",
"o": [
"Kiểm tra gắt hơn ở cuối chuyền → tăng thêm nhân viên QC → phạt các lỗi phát hiện được → cầu mong mọi thứ ổn",
"Viết SOP cho mọi công đoạn → bỏ qua vẽ quy trình → lấy chứng nhận ISO 9001 → ngừng cải tiến vì đã đạt chuẩn",
"Xác định phạm vi QMS &amp; chính sách (ISO 9001) → mô tả quá trình (SIPOC) → chuẩn hoá (SOP) → kiểm soát giai đoạn bằng cổng chất lượng &amp; tiêu chí nghiệm thu → cải tiến bằng PDCA",
"Mua phần mềm quản lý chất lượng → nhập toàn bộ tài liệu cũ → đào tạo dùng phần mềm → coi như đã xong hệ thống dù quy trình thực tế chưa đổi"
],
"a": 2,
"e": "Đây là \"bộ khung\" Mô-đun 1: <b>ISO 9001</b> làm khung, <b>SIPOC</b> hiểu quá trình, <b>SOP</b> chuẩn hoá, <b>Quality Gates</b> kiểm soát giai đoạn, <b>PDCA</b> cải tiến liên tục. Mô-đun 2 sẽ chuyển sang kiểm soát chất lượng khi vận hành hằng ngày.",
"w": [
"Chỉ là QC, không phải hệ thống.",
"Thiếu hiểu quá trình và cải tiến.",
"",
"Công cụ không thay được hệ thống."
]
}
]
},
{
"id": "qa2l1",
"module": "qa2",
"no": 1,
"title": "IQC, IPQC & OQC Inspection",
"summary": "Ba điểm kiểm soát chất lượng từ nguyên liệu đầu vào, trong quá trình đến hàng xuất xưởng, cùng lấy mẫu AQL và xử lý hàng không đạt.",
"time": "25 phút",
"sections": [
{
"ic": "🏭",
"h": "Ba \"chốt chặn\" chất lượng",
"html": "<ul>\n<li><b>IQC – Incoming Quality Control:</b> kiểm nguyên vật liệu, linh kiện từ nhà cung cấp <i>trước khi</i> nhập kho/đưa vào sản xuất.</li>\n<li><b>IPQC – In-Process Quality Control:</b> kiểm trong quá trình sản xuất: First Article Inspection đầu ca, tuần tra (patrol inspection) theo tần suất, kiểm thông số máy.</li>\n<li><b>OQC – Outgoing Quality Control:</b> kiểm thành phẩm trước khi xuất hàng cho khách, thường lấy mẫu theo AQL.</li>\n</ul>\n<div class=\"note\">💡 Ba chốt này tương ứng S–P–C trong SIPOC: kiểm <b>Input</b> từ Supplier, kiểm <b>Process</b>, kiểm <b>Output</b> trước khi tới Customer.</div>\n"
},
{
"ic": "🎯",
"h": "First Article Inspection (FAI)",
"html": "<p><b>FAI</b> là kiểm tra toàn diện sản phẩm <b>đầu tiên</b> sau khi bắt đầu ca, đổi model, sửa khuôn, đổi vật liệu. Chỉ khi FAI đạt mới chạy hàng loạt. Mục đích: phát hiện cài đặt sai <i>trước khi</i> làm ra hàng trăm sản phẩm lỗi.</p>\n"
},
{
"ic": "🎲",
"h": "Lấy mẫu AQL",
"html": "<p><b>AQL – Acceptance Quality Limit</b>: mức chất lượng tệ nhất (% lỗi) vẫn được coi là chấp nhận được trung bình trong lấy mẫu. Theo bảng ISO 2859-1 (tương đương ANSI Z1.4):</p>\n<ul>\n<li>Từ <b>lot size</b> + <b>inspection level</b> (thường General II) → mã cỡ mẫu → <b>sample size n</b>.</li>\n<li>Từ AQL → <b>Ac</b> (accept number) và <b>Re</b> (reject number).</li>\n<li>Số lỗi trong mẫu ≤ Ac → chấp nhận lô; ≥ Re → từ chối lô.</li>\n</ul>\n<p>Thông lệ: lỗi <b>Critical</b> AQL 0 (không chấp nhận), <b>Major</b> AQL 1.0 hoặc 2.5, <b>Minor</b> AQL 4.0.</p>\n"
},
{
"ic": "🚫",
"h": "Xử lý hàng không đạt (Nonconforming product)",
"html": "<ol class=\"steps\">\n<li><b>Identify &amp; segregate:</b> dán tem đỏ, đưa vào khu cách ly (quarantine/MRB area).</li>\n<li><b>Record:</b> lập NCR (Nonconformance Report).</li>\n<li><b>Disposition:</b> MRB (Material Review Board) quyết định: Return to vendor (RTV), Rework, Use-as-is (cần phê duyệt, có thể cần khách đồng ý), Scrap.</li>\n<li><b>Prevent recurrence:</b> yêu cầu nhà cung cấp gửi 8D/CAPA nếu lỗi do họ.</li>\n</ol>\n"
}
],
"caseStudy": "<p><b>Case: RC-500 Mass Production, tuần 1.</b> Dữ liệu kiểm tra tại 3 chốt:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Chốt</th><th>Đối tượng</th><th class=\"num\">Lot</th><th class=\"num\">Mẫu</th><th class=\"num\">Lỗi</th><th>Ghi chú</th></tr>\n<tr><td>IQC</td><td>Inner pot (Supplier A)</td><td class=\"num\">3.000</td><td class=\"num\">125</td><td class=\"num\">9</td><td>Lớp chống dính bong. AQL 2.5: Ac 7 / Re 8</td></tr>\n<tr><td>IPQC</td><td>Heating plate press, đầu ca B</td><td class=\"num\">—</td><td class=\"num\">FAI 1</td><td class=\"num\">1</td><td>Đường kính lệch 0,4 mm (dung sai ±0,2)</td></tr>\n<tr><td>OQC</td><td>Finished RC-500</td><td class=\"num\">1.200</td><td class=\"num\">80</td><td class=\"num\">2 minor</td><td>Trầy nhẹ. Minor AQL 4.0: Ac 7 / Re 8</td></tr>\n</table></div>\n<p class=\"small muted\">Theo bảng ISO 2859-1, General II: lot 1.201–3.200 → mã K, n = 125; lot 501–1.200 → mã J, n = 80.</p>\n",
"recap": [
{
"q": "(Ôn bài) Mục đích chính của Cổng chất lượng (Quality Gate) là gì?",
"o": [
"Trì hoãn sản xuất cho an toàn hơn cho đến khi mọi rủi ro bằng 0",
"Đánh giá hiệu suất từng nhân viên trước khi chuyển giai đoạn",
"Bảo đảm các tiêu chí đã thống nhất được đáp ứng trước khi sang giai đoạn tiếp theo",
"Thay thế tiêu chí nghiệm thu bằng một cuộc họp đánh giá chung"
],
"a": 2,
"e": "Gate kiểm soát việc chuyển giai đoạn dựa trên tiêu chí đã thống nhất.",
"w": [
"Không phải mục đích.",
"Gate đánh giá dự án.",
"",
"Gate dùng acceptance criteria."
]
},
{
"q": "(Ôn bài) Bài test an toàn không đạt tại cổng. Quyết định nên là:",
"o": [
"Conditional Go",
"Hoãn quyết định",
"Go kèm giảm giá",
"No-Go"
],
"a": 3,
"e": "Lỗi <b>safety-critical</b> → <b>No-Go</b>.",
"w": [
"Không thoả hiệp với an toàn.",
"Phải dừng ngay.",
"Không chấp nhận được.",
""
]
},
{
"q": "(Ôn bài) Một quyết định Conditional Go phải ghi lại:",
"o": [
"Chỉ ngày tháng ra quyết định và chữ ký",
"Không cần ghi gì thêm, vì Conditional Go cũng là Go nên dự án cứ tiếp tục như bình thường",
"Chỉ dự báo doanh số của giai đoạn sau",
"Điều kiện, người phụ trách, hạn chót, rủi ro được chấp nhận và cách kiểm chứng"
],
"a": 3,
"e": "Conditional Go cần điều kiện + owner + deadline + cách kiểm chứng.",
"w": [
"Thiếu điều kiện, owner.",
"Mất kiểm soát.",
"Không đủ.",
""
]
},
{
"q": "(Ôn bài) FPY 93,4% trên 500 sản phẩm nghĩa là bao nhiêu sản phẩm không đạt ngay lần đầu?",
"o": [
"13",
"33",
"66",
"7"
],
"a": 1,
"e": "500 × 6,6% = <b>33</b>.",
"w": [
"Sai.",
"",
"Sai.",
"Sai."
]
},
{
"q": "(Ôn bài) Tiêu chí nghiệm thu nào là dạng nhị phân (Đạt/Không đạt)?",
"o": [
"\"Sôi nhanh, đạt yêu cầu khách\"",
"\"Khách hàng hài lòng khi dùng thử sản phẩm\"",
"\"Tốt hơn trước ở mọi mẫu thử\"",
"\"Sôi trong vòng 18 phút ở 5/5 mẫu\""
],
"a": 3,
"e": "Có ngưỡng và cỡ mẫu → Pass/Fail rõ ràng.",
"w": [
"Không có ngưỡng.",
"Không đo được ngay.",
"Mơ hồ.",
""
]
}
],
"questions": [
{
"q": "Kiểm tra nồi lõi của Supplier A trước khi nhập kho được gọi là:",
"o": [
"OQC (Kiểm soát chất lượng đầu ra)",
"IPQC (Kiểm soát chất lượng trong quá trình)",
"IQC (Kiểm soát chất lượng đầu vào)",
"FAI (Kiểm tra sản phẩm đầu tiên)"
],
"a": 2,
"e": "<b>IQC</b> (Incoming) chặn lỗi từ nhà cung cấp ngay tại cửa. Lỗi lọt qua IQC sẽ bị \"nhân lên\" vì linh kiện đã được lắp vào sản phẩm có giá trị cao hơn.",
"w": [
"OQC là kiểm hàng xuất.",
"IPQC là kiểm trong quá trình sản xuất.",
"",
"FAI là kiểm sản phẩm đầu tiên của một lần chạy máy."
]
},
{
"q": "Mẫu IQC 125 nồi lõi có 9 lỗi. Với Ac 7 / Re 8, quyết định là gì?",
"o": [
"Không chấp nhận lô (loại, trả lô)",
"Chấp nhận lô",
"Chấp nhận nhưng kiểm thêm 10 nồi cho chắc",
"Chấp nhận vì 9/3.000 chỉ là 0,3%"
],
"a": 0,
"e": "Số lỗi trong mẫu <b>9 ≥ Re 8</b> → <b>Reject</b> cả lô 3.000. Sai lầm phổ biến là chia 9 cho cả lô; kết quả mẫu đại diện cho cả lô, 9/125 = 7,2% lỗi ước tính.",
"w": [
"",
"9 &gt; Ac 7 nên không được chấp nhận.",
"Kế hoạch lấy mẫu đơn không có bước này.",
"Phải so trong mẫu, không chia cho cả lô."
]
},
{
"q": "Tiếp theo cần làm gì với lô nồi lõi bị loại (không chấp nhận)?",
"o": [
"Vẫn đưa vào sản xuất để chuyền không bị gián đoạn, rồi tăng cường kiểm tra ở công đoạn cuối",
"Giấu kết quả để tránh va chạm với nhà cung cấp, chỉ nhắc họ chú ý hơn ở các lô sau",
"Vứt bỏ ngay toàn bộ lô, không cần lập hồ sơ vì hàng đã không đạt",
"Dán tem và cách ly lô hàng, lập NCR, và để MRB quyết định cách xử lý (ví dụ trả nhà cung cấp hoặc phân loại 100%)"
],
"a": 3,
"e": "Quy trình chuẩn: <b>segregate → NCR → MRB disposition</b>. Thường chọn <b>RTV</b> hoặc yêu cầu nhà cung cấp phân loại 100% (sorting) tại chỗ bằng chi phí của họ, kèm yêu cầu báo cáo 8D.",
"w": [
"Đưa lỗi đã biết vào sản phẩm.",
"Vi phạm hệ thống chất lượng.",
"Mất bằng chứng, không đòi được bồi thường.",
""
]
},
{
"q": "Vì sao lần FAI đầu ca B lại đặc biệt quan trọng ở đây?",
"o": [
"Nó phát hiện lỗi cài đặt máy (đường kính lệch 0,4 mm) trước khi hàng trăm mâm nhiệt lỗi bị ép ra",
"Để đếm số công nhân đi làm đầu ca và phân công vị trí cho từng người trên chuyền",
"Vì FAI thay thế cho OQC, nên đạt FAI thì cả ca không cần kiểm thành phẩm nữa",
"Không đặc biệt quan trọng, vì chỉ cần FAI cho sản phẩm mới, còn sản phẩm đang chạy ổn định thì không cần"
],
"a": 0,
"e": "<b>FAI</b> phát hiện lỗi cài đặt ngay từ sản phẩm đầu tiên. Lệch 0,4 mm vượt dung sai ±0,2 mm → dừng, chỉnh máy, làm lại FAI đến khi đạt mới chạy hàng loạt.",
"w": [
"",
"Không liên quan.",
"FAI không thay thế kiểm cuối.",
"FAI cần sau mỗi lần setup, đổi ca, sửa khuôn."
]
},
{
"q": "FAI không đạt. Hành động đúng là gì?",
"o": [
"Tiếp tục sản xuất cho kịp kế hoạch và kiểm 100% ở OQC để lọc lại các mâm lỗi",
"Chấp nhận sai lệch bằng lời nói của trưởng ca vì lệch 0,4 mm là không đáng kể",
"Ghi chú lại và nhờ ca sau sửa cài đặt máy khi có thời gian",
"Dừng lại, chỉnh lại cài đặt máy ép, làm lại FAI đến khi đạt rồi mới cho chạy hàng loạt"
],
"a": 3,
"e": "Nguyên tắc: <b>không đạt FAI thì không chạy</b>. Ghi nhận vào hồ sơ setup để nếu lặp lại nhiều lần sẽ phân tích nguyên nhân (ví dụ đồ gá lỏng).",
"w": [
"Tạo ra hàng loạt lỗi rồi mới lọc, rất lãng phí.",
"Không có căn cứ chấp nhận lệch dung sai.",
"Đẩy vấn đề sang ca khác.",
""
]
},
{
"q": "OQC phát hiện 2 lỗi nhẹ (minor) trong mẫu 80 (Ac 7 / Re 8). Quyết định?",
"o": [
"Giữ lô chờ Client duyệt",
"Không chấp nhận lô",
"Kiểm lại 100%",
"Chấp nhận lô"
],
"a": 3,
"e": "2 ≤ Ac 7 → <b>Accept</b>. Tuy nhiên vẫn nên ghi nhận 2 lỗi trầy để theo dõi xu hướng; chấp nhận lô không có nghĩa là bỏ qua dữ liệu.",
"w": [
"Không cần, lô đạt tiêu chí.",
"2 ≤ Ac 7 nên được chấp nhận.",
"Không cần theo kế hoạch lấy mẫu.",
""
]
},
{
"q": "Với lỗi nghiêm trọng (Critical, ví dụ nguy cơ điện giật), thường dùng mức AQL nào?",
"o": [
"4.0 (cho phép tới 4% lỗi)",
"0 (không chấp nhận lỗi nào)",
"2.5 (mức phổ biến nhất)",
"10 (lấy mẫu rộng cho đỡ tốn)"
],
"a": 1,
"e": "Lỗi <b>Critical</b> ảnh hưởng an toàn → <b>AQL 0</b>: phát hiện 1 lỗi là từ chối cả lô. Thường kèm kiểm 100% với các phép thử an toàn.",
"w": [
"Quá lỏng, đây là mức cho lỗi minor.",
"",
"Thường dùng cho lỗi major.",
"Quá lỏng."
]
},
{
"q": "Nói đơn giản, AQL 2.5 nghĩa là gì?",
"o": [
"Mức lỗi trung bình của quá trình tới 2,5% được coi là chấp nhận được khi lấy mẫu",
"2,5% của mọi lô bắt buộc phải có lỗi thì mẫu mới được coi là đại diện",
"Cỡ mẫu bằng đúng 2,5% số sản phẩm của lô hàng cần kiểm tra",
"Cần 2,5 nhân viên kiểm tra cho mỗi lô hàng theo tiêu chuẩn lấy mẫu"
],
"a": 0,
"e": "AQL là <b>chất lượng tệ nhất vẫn chấp nhận được</b> theo trung bình quá trình. Lưu ý với Client: AQL 2.5 không có nghĩa bạn \"được phép\" giao 2,5% lỗi; mục tiêu vẫn là 0 lỗi. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>The process average of up to 2.5% defective is considered acceptable for sampling purposes</i></span>",
"w": [
"",
"Hiểu sai: AQL là ngưỡng chấp nhận, không phải yêu cầu có lỗi.",
"Cỡ mẫu tra từ bảng, không phải 2,5%.",
"Không liên quan."
]
},
{
"q": "Cỡ lô 3.000, mức kiểm tra chung II. Cỡ mẫu áp dụng (mã K) là bao nhiêu?",
"o": [
"80",
"3.000",
"200",
"125"
],
"a": 3,
"e": "Lô 1.201–3.200 → mã <b>K</b> → <b>n = 125</b>. Tra bảng là kỹ năng cơ bản của IQC/OQC; nhiều công ty in sẵn bảng tra tại bàn kiểm.",
"w": [
"Đó là mã J cho lô 501–1.200.",
"Đó là kiểm 100%.",
"Đó là mã L cho lô lớn hơn.",
""
]
},
{
"q": "Đâu là hoạt động IPQC điển hình?",
"o": [
"Kiểm tra chứng nhận và phiếu xuất xưởng của nhà cung cấp tại cổng kho",
"Xử lý khiếu nại khách hàng và theo dõi hàng trả về từ đại lý",
"Thử rơi thùng hàng cuối cùng và kiểm nhãn mác trước khi xuất cho khách hàng",
"Tuần tra mỗi giờ các kích thước quan trọng và thông số máy trên chuyền"
],
"a": 3,
"e": "<b>IPQC</b> gồm FAI, <b>patrol inspection</b> theo tần suất, giám sát thông số máy (nhiệt độ, áp lực), kiểm cuối chuyền. Mục tiêu: phát hiện sớm khi quá trình bắt đầu lệch.",
"w": [
"Đó là IQC.",
"Thuộc dịch vụ khách hàng/CAPA.",
"Thường thuộc OQC.",
""
]
},
{
"q": "Để giảm chi phí, kiểm tra đặc tính then chốt (CTQ) nên diễn ra ở đâu là lý tưởng nhất?",
"o": [
"Chỉ ở OQC, vì đó là điểm cuối nhìn thấy sản phẩm hoàn chỉnh để kiểm",
"Càng sớm càng tốt: IQC và IPQC, còn OQC là lưới an toàn cuối cùng",
"Chỉ tại chỗ khách hàng, khi họ nhận và nghiệm thu sản phẩm",
"Không ở đâu cả, vì nhà cung cấp đã cam kết chất lượng"
],
"a": 1,
"e": "Nguyên tắc <b>\"detect early\"</b>: lỗi bắt tại IQC chỉ tốn tiền linh kiện; tại OQC tốn công lắp ráp; tại khách tốn bảo hành, vận chuyển và uy tín.",
"w": [
"Phát hiện muộn, chi phí sửa cao.",
"",
"Chi phí cao nhất và mất uy tín.",
"Thiếu kiểm soát."
]
},
{
"q": "NCR là viết tắt của gì và dùng để làm gì?",
"o": [
"Báo cáo sự không phù hợp (Nonconformance Report) – ghi lại sản phẩm/quá trình không phù hợp và cách xử lý",
"New Customer Request (Yêu cầu khách hàng mới) – ghi nhận đơn hàng và yêu cầu đặc biệt của khách hàng mới trong hệ thống",
"Normal Control Range (Vùng kiểm soát bình thường) – xác định giới hạn kiểm soát của một quá trình",
"No Change Required (Không cần thay đổi) – phê duyệt thiết kế hoặc tài liệu được giữ nguyên"
],
"a": 0,
"e": "<b>NCR</b> ghi: mô tả lỗi, số lượng, lô, nơi phát hiện, cách cách ly, quyết định xử lý, người phê duyệt. NCR là đầu vào cho phân tích Pareto và CAPA sau này.",
"w": [
"",
"Sai nghĩa.",
"Sai nghĩa.",
"Sai nghĩa."
]
},
{
"q": "Cách xử lý nào cần mức phê duyệt chặt nhất, có thể cần cả sự đồng ý của Client?",
"o": [
"Huỷ bỏ toàn bộ sản phẩm lỗi (Scrap) và ghi nhận chi phí",
"Trả lại nhà cung cấp (Return to vendor) kèm biên bản",
"Dùng nguyên trạng (Use-as-is – chấp nhận sản phẩm lệch thông số kỹ thuật)",
"Làm lại cho đạt thông số kỹ thuật (Rework) tại xưởng"
],
"a": 2,
"e": "<b>Use-as-is</b> nghĩa là giao sản phẩm không đúng spec. Thường cần phê duyệt <b>deviation/concession</b> từ kỹ thuật, chất lượng và nhiều khi cả Client. Không bao giờ dùng với lỗi an toàn.",
"w": [
"Huỷ bỏ không ảnh hưởng chất lượng giao khách.",
"Không giao cho khách.",
"",
"Sau rework sản phẩm đạt spec."
]
},
{
"q": "Lô của Supplier A đã bị loại (không chấp nhận). Hành động tiếp theo nào phòng ngừa tái diễn tốt nhất?",
"o": [
"Đổi sang nhà cung cấp khác ngay, không cần trao đổi gì thêm với Supplier A vì họ đã giao lô hàng không đạt",
"Gọi điện cho nhà cung cấp và quát tháo để họ hiểu mức độ nghiêm trọng, rồi chờ họ tự cải thiện",
"Chấp nhận các lô sau mà không kiểm tra để xây lại niềm tin, vì lô bị loại có thể chỉ là sự cố một lần",
"Gửi Yêu cầu hành động khắc phục cho nhà cung cấp (SCAR) để họ tìm nguyên nhân gốc và khắc phục, đồng thời tăng mức lấy mẫu IQC đến khi có 3 lô đạt"
],
"a": 3,
"e": "<b>SCAR</b> yêu cầu nhà cung cấp phân tích nguyên nhân (8D) và hành động khắc phục. Đồng thời áp dụng <b>tightened inspection</b> cho đến khi chứng minh ổn định. Đây là nguyên tắc Relationship management của ISO.",
"w": [
"Có thể cần, nhưng chưa xử lý gốc rễ và tốn chi phí phát triển nguồn mới.",
"Không phải quản trị.",
"Ngược lại, phải tăng kiểm.",
""
]
},
{
"q": "Một nhân viên kiểm tra cho lô đạt vì \"lỗi trông nhỏ\". Điểm yếu mang tính hệ thống là gì?",
"o": [
"Nhân viên đó cẩu thả và cần được nhắc nhở, kỷ luật, vì người khác cùng kiểm vẫn loại lô đó",
"Không có phân loại lỗi rõ ràng và mẫu giới hạn, nên đánh giá mang tính chủ quan",
"Bảng AQL bị sai nên cho phép quá nhiều lỗi nhỏ",
"Có quá nhiều nhân viên kiểm tra nên ai cũng ỷ lại"
],
"a": 1,
"e": "Kiểm ngoại quan cần <b>defect classification</b> (Critical/Major/Minor) và <b>boundary samples</b> (mẫu giới hạn OK/NG). Không có chúng, mỗi người một tiêu chuẩn, kết quả không lặp lại được.",
"w": [
"Có thể, nhưng gốc rễ là thiếu tiêu chuẩn.",
"",
"Bảng AQL không có lỗi.",
"Không liên quan."
]
},
{
"q": "Client hỏi vì sao không kiểm 100% mọi lô. Câu trả lời tốt nhất?",
"o": [
"\"Vì nhiều việc quá, đội kiểm tra không đủ người; chúng tôi đang tuyển thêm để sớm kiểm được 100% mọi lô hàng.\"",
"\"Chúng tôi tin công nhân của mình, họ tự kiểm sản phẩm trên chuyền nên không cần kiểm lại toàn bộ ở cuối.\"",
"\"Lấy mẫu luôn tốt hơn kiểm 100% cho mọi đặc tính, kể cả an toàn, vì kiểm toàn bộ dễ làm nhân viên mệt và bỏ sót.\"",
"\"Chúng tôi lấy mẫu theo ISO 2859-1 cho các đặc tính không trọng yếu, và kiểm 100% cho đặc tính an toàn, cân bằng giữa rủi ro và chi phí.\""
],
"a": 3,
"e": "Câu trả lời mạnh: phân tầng theo <b>rủi ro</b>. Lấy mẫu thống kê cho đặc tính thường; <b>100%</b> cho đặc tính an toàn (ví dụ hi-pot test). Lưu ý: kiểm 100% bằng mắt người cũng không bắt được 100% lỗi do mệt mỏi.",
"w": [
"Câu trả lời thiếu chuyên nghiệp.",
"Không có cơ chế.",
"Không đúng với đặc tính an toàn.",
""
]
},
{
"q": "Khác biệt cốt lõi giữa IPQC và OQC là gì?",
"o": [
"IPQC do Client thực hiện tại nhà máy; OQC do nhà sản xuất tự làm",
"Không có khác biệt, chỉ là hai tên gọi của cùng một bước kiểm tra",
"OQC diễn ra trước khi sản xuất, còn IPQC diễn ra sau khi đóng gói",
"IPQC giám sát quá trình trong lúc sản xuất; OQC xác nhận thành phẩm trước khi xuất hàng"
],
"a": 3,
"e": "IPQC giữ cho <b>quá trình</b> ổn định; OQC xác nhận <b>sản phẩm</b> trước khi giao. IPQC tốt thì OQC ít phát hiện lỗi.",
"w": [
"Cả hai do nhà sản xuất thực hiện.",
"Hai chốt ở hai vị trí khác nhau.",
"OQC ở cuối.",
""
]
},
{
"q": "Tỉ lệ OQC từ chối tăng từ 1% lên 6% trong tuần này. Bạn nên xem xét ở đâu trước?",
"o": [
"Phía thượng nguồn: kết quả IQC của các lô vật liệu mới và hồ sơ IPQC (cài đặt máy, FAI, thay đổi thông số) trong tuần đó",
"Chỉ ở các nhân viên OQC, vì tỉ lệ từ chối tăng có thể do họ kiểm quá khắt khe trong tuần này",
"Ở công ty vận chuyển, vì hàng có thể bị va đập trong lúc bốc xếp và chờ xuất",
"Chỉ ở dữ liệu năm ngoái, để xem tuần này có phải là mùa cao điểm lỗi như mọi năm không"
],
"a": 0,
"e": "Lỗi phát hiện ở OQC thường sinh ra ở <b>thượng nguồn</b>. Truy ngược: lô vật liệu mới? setup mới? thay người? Đây là bước đầu của Root Cause Analysis (Mô-đun 3).",
"w": [
"",
"Họ là người phát hiện, thường không phải nguồn gây lỗi.",
"Lỗi được phát hiện trước khi giao.",
"Cần dữ liệu tuần này."
]
},
{
"q": "Câu nào mô tả hệ thống kiểm tra của bạn với Client tốt nhất?",
"o": [
"\"Chúng tôi có kiểm tra ở mọi công đoạn, từ lúc nhận vật liệu đến lúc xuất hàng, nên khách hàng hoàn toàn yên tâm.\"",
"\"Chúng tôi vận hành 3 điểm kiểm soát: IQC cho vật liệu đầu vào, IPQC với FAI và tuần tra mỗi giờ, và OQC lấy mẫu AQL theo ISO 2859-1.\"",
"\"Nhân viên kiểm tra của chúng tôi rất kinh nghiệm, nhiều người đã làm hơn 10 năm và nhìn qua là biết lỗi.\"",
"\"Chúng tôi không bao giờ có lỗi, vì mọi sản phẩm đều được kiểm tra kỹ trước khi rời khỏi nhà máy.\""
],
"a": 1,
"e": "Mô tả theo <b>cấu trúc + tiêu chuẩn tham chiếu</b> giúp Client tin tưởng hệ thống, không phụ thuộc vào cá nhân. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>We operate three control points: IQC for incoming materials, IPQC with FAI and hourly patrols, and OQC with AQL sampling per ISO 2859-1.</i></span>",
"w": [
"Quá chung.",
"",
"Không mô tả hệ thống.",
"Không đáng tin."
]
},
{
"q": "Nhận định nào về kiểm tra là ĐÚNG?",
"o": [
"Bản thân việc kiểm tra kỹ càng làm chất lượng sản phẩm tốt lên",
"Có OQC kiểm kỹ ở cuối thì không cần IQC và IPQC nữa",
"Càng nhiều nhân viên kiểm tra thì quá trình càng ít sinh ra lỗi",
"Kiểm tra giúp phát hiện và chặn lỗi; chất lượng được tạo ra từ chính quá trình"
],
"a": 3,
"e": "Câu nổi tiếng của Deming: <i>\"You cannot inspect quality into a product.\"</i> Kiểm tra là lưới an toàn; chất lượng thực sự đến từ quá trình được thiết kế và kiểm soát tốt (QA).",
"w": [
"Kiểm tra chỉ lọc, không làm sản phẩm tốt hơn.",
"Mỗi chốt có vai trò riêng.",
"Số lỗi sinh ra do quá trình.",
""
]
}
]
},
{
"id": "qa2l2",
"module": "qa2",
"no": 2,
"title": "Calibration & Measurement Systems",
"summary": "Hiệu chuẩn thiết bị đo, truy xuất chuẩn, độ chính xác và độ chụm, xử lý khi thiết bị ngoài dung sai và Gage R&R.",
"time": "25 phút",
"sections": [
{
"ic": "📐",
"h": "Vì sao phải hiệu chuẩn?",
"html": "<p>Mọi quyết định Pass/Fail dựa trên <b>thiết bị đo</b>. Thiết bị sai thì dữ liệu sai, quyết định sai: hàng tốt bị loại, hàng lỗi bị giao.</p>\n<p><b>Calibration</b> = so sánh thiết bị đo với một <b>chuẩn tham chiếu</b> đã biết giá trị, ghi nhận sai lệch và hiệu chỉnh nếu cần. ISO 9001 Clause 7.1.5 yêu cầu thiết bị đo được hiệu chuẩn theo chu kỳ, có nhãn tình trạng và được bảo vệ khỏi điều chỉnh làm sai kết quả.</p>\n"
},
{
"ic": "🔗",
"h": "Traceability và chu kỳ",
"html": "<ul>\n<li><b>Metrological traceability:</b> chuỗi hiệu chuẩn không đứt từ thiết bị của bạn tới chuẩn quốc gia/quốc tế (SI). Phòng hiệu chuẩn bên ngoài nên được công nhận <b>ISO/IEC 17025</b>.</li>\n<li><b>Calibration interval:</b> chu kỳ (6 tháng, 12 tháng) dựa trên tần suất dùng, độ ổn định, khuyến cáo nhà sản xuất.</li>\n<li><b>Calibration label:</b> ngày hiệu chuẩn, hạn tiếp theo, mã thiết bị. Thiết bị quá hạn phải bị khoá/cách ly.</li>\n</ul>\n"
},
{
"ic": "🎯",
"h": "Accuracy, Precision và Resolution",
"html": "<ul>\n<li><b>Accuracy (độ chính xác):</b> trung bình phép đo gần giá trị thật (bias nhỏ).</li>\n<li><b>Precision (độ chụm):</b> các lần đo lặp lại gần nhau (biến động nhỏ).</li>\n<li><b>Resolution:</b> bước nhỏ nhất thiết bị hiển thị. Quy tắc 10:1: độ phân giải nên ≤ 1/10 dung sai.</li>\n</ul>\n<p><b>MSA (Measurement System Analysis)</b> đánh giá hệ thống đo. <b>Gage R&amp;R</b> đo <b>Repeatability</b> (cùng người, cùng dụng cụ đo lặp lại) và <b>Reproducibility</b> (người khác nhau đo cùng mẫu). Thông lệ AIAG: %GRR &lt; 10% tốt; 10–30% có thể chấp nhận tuỳ ứng dụng; &gt; 30% không chấp nhận.</p>\n"
},
{
"ic": "🚨",
"h": "Khi thiết bị bị phát hiện ngoài dung sai (OOT)",
"html": "<ol class=\"steps\">\n<li>Gắn nhãn, ngừng sử dụng thiết bị.</li>\n<li><b>Impact assessment:</b> xác định các lô đã đo bằng thiết bị đó kể từ lần hiệu chuẩn đạt gần nhất.</li>\n<li>Đánh giá lại hoặc thu hồi sản phẩm bị ảnh hưởng nếu cần, thông báo khách hàng khi có rủi ro.</li>\n<li>Sửa/hiệu chuẩn lại thiết bị, tìm nguyên nhân (rơi, hỏng, chu kỳ quá dài).</li>\n</ol>\n"
}
],
"caseStudy": "<p><b>Case: Measurement Lab, nhà máy Bình Dương.</b></p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Thiết bị</th><th>Dùng cho</th><th>Hạn hiệu chuẩn</th><th>Kết quả lần này</th></tr>\n<tr><td>Caliper CAL-07 (0,01 mm)</td><td>Đường kính heating plate (±0,20 mm)</td><td>15/10 (đã quá hạn)</td><td>—</td></tr>\n<tr><td>Torque driver TD-03</td><td>Vít nắp 1,2 ± 0,1 N·m</td><td>20/12</td><td>Đạt</td></tr>\n<tr><td>Hi-pot tester HP-01</td><td>Test 1.500 V</td><td>05/01</td><td class=\"hl-bad\">Lệch −8% (ngoài dung sai ±3%)</td></tr>\n<tr><td>Thermometer TM-02 (resolution 1 °C)</td><td>Nhiệt độ giữ ấm 72 ± 2 °C</td><td>30/03</td><td>Đạt</td></tr>\n</table></div>\n<p class=\"small muted\">HP-01 được hiệu chuẩn đạt lần trước ngày 05/07; từ đó tới nay đã test 18.000 sản phẩm thuộc 12 lô, 4 lô đã giao khách.</p>\n",
"recap": [
{
"q": "(Ôn bài) Kiểm tra vật liệu từ nhà cung cấp trước khi sử dụng là:",
"o": [
"OQC",
"IPQC",
"IQC",
"MRB"
],
"a": 2,
"e": "<b>IQC</b> = Incoming.",
"w": [
"Trước khi xuất.",
"Trong quá trình.",
"",
"Hội đồng xử lý hàng lỗi."
]
},
{
"q": "(Ôn bài) Mẫu 125, Ac 7 / Re 8, phát hiện 9 lỗi. Quyết định:",
"o": [
"Chấp nhận",
"Chấp nhận kèm cảnh báo",
"Không chấp nhận lô",
"Kiểm thêm 1 mẫu"
],
"a": 2,
"e": "9 ≥ Re 8 → <b>Reject</b>.",
"w": [
"9 vượt Ac.",
"Không có trong kế hoạch lấy mẫu.",
"",
"Không có trong kế hoạch."
]
},
{
"q": "(Ôn bài) Sản phẩm đầu tiên sau khi cài đặt máy được kiểm trong:",
"o": [
"Đánh giá cuối ca (End-of-shift audit)",
"Đánh giá nhà cung cấp (Supplier audit)",
"Kiểm tra sản phẩm đầu tiên (FAI)",
"Kiểm tra đầu ra (OQC)"
],
"a": 2,
"e": "<b>FAI</b> kiểm sản phẩm đầu tiên sau setup.",
"w": [
"Không đúng.",
"Không đúng.",
"",
"Không đúng."
]
},
{
"q": "(Ôn bài) AQL cho lỗi Critical (an toàn) thường là:",
"o": [
"2.5",
"1.0",
"0",
"4.0"
],
"a": 2,
"e": "Critical → <b>AQL 0</b>.",
"w": [
"Dùng cho major.",
"Dùng cho major nghiêm ngặt.",
"",
"Dùng cho minor."
]
},
{
"q": "(Ôn bài) \"Chất lượng không thể được tạo ra chỉ bằng cách kiểm tra\" nghĩa là:",
"o": [
"Kiểm tra là vô ích, nên bỏ hẳn các chốt kiểm tra",
"Chất lượng phải được tạo ra từ quá trình; kiểm tra chỉ phát hiện lỗi",
"Chỉ Client mới được kiểm tra sản phẩm khi nhận hàng",
"Chất lượng hoàn hảo là điều không thể đạt được trong sản xuất dù cố gắng"
],
"a": 1,
"e": "Chất lượng được tạo ra bởi <b>quá trình</b>.",
"w": [
"Inspection vẫn cần để chặn lỗi.",
"",
"Không đúng.",
"Không đúng."
]
}
],
"questions": [
{
"q": "Thước cặp CAL-07 đã quá hạn hiệu chuẩn. Hành động đúng ngay lập tức là gì?",
"o": [
"Vẫn dùng bình thường, vì hôm qua đo thử thấy nó vẫn cho kết quả ổn định",
"Chỉ dùng cho các chi tiết quan trọng để bảo đảm có người đo cẩn thận",
"Ngừng sử dụng, dán nhãn \"Không sử dụng – quá hạn hiệu chuẩn\" và gửi đi hiệu chuẩn",
"Tự viết nhãn mới để gia hạn thêm 1 tháng trong lúc chờ gửi hiệu chuẩn"
],
"a": 2,
"e": "Thiết bị quá hạn = <b>không có bằng chứng</b> đo đúng → phải <b>cách ly</b>. Đây là lỗi audit kinh điển. Phòng ngừa: hệ thống nhắc hạn tự động (calibration schedule) trước 2–4 tuần.",
"w": [
"Không có bằng chứng đo đúng.",
"Ngược lại, càng không được dùng.",
"",
"Làm giả hồ sơ."
]
},
{
"q": "\"Liên kết chuẩn đo lường\" (metrological traceability) nghĩa là gì?",
"o": [
"Chuỗi hiệu chuẩn không đứt đoạn liên kết phép đo với chuẩn quốc gia hoặc quốc tế",
"Theo dõi ai đã mượn dụng cụ đo, mượn khi nào và trả lại lúc nào",
"Gắn thiết bị định vị GPS cho dụng cụ đo để biết nó đang ở đâu",
"Lưu hoá đơn mua hàng và phiếu bảo hành của thiết bị đo"
],
"a": 0,
"e": "Traceability bảo đảm \"1 mm\" của bạn bằng \"1 mm\" của Client ở châu Âu. Vì vậy chứng chỉ hiệu chuẩn nên từ phòng lab đạt <b>ISO/IEC 17025</b>.",
"w": [
"",
"Đó là quản lý mượn trả.",
"Hiểu sai nghĩa.",
"Không liên quan."
]
},
{
"q": "Máy thử cao áp HP-01 đo lệch −8%, vượt dung sai ±3%. Vì sao việc này đặc biệt nghiêm trọng?",
"o": [
"Đây là bài test an toàn; điện áp thực thấp hơn có thể đã cho qua những sản phẩm lẽ ra không đạt ở 1.500 V thật",
"Không quá nghiêm trọng, vì nó chỉ ảnh hưởng các chỉ tiêu ngoại quan của sản phẩm",
"Không nghiêm trọng, vì máy còn mới và vẫn trong thời gian bảo hành của hãng",
"Máy đo cao hơn thực tế nên các sản phẩm đã test lại càng an toàn hơn mức yêu cầu"
],
"a": 0,
"e": "Điện áp thử thấp hơn yêu cầu → bài test \"dễ\" hơn → có thể đã cho qua sản phẩm cách điện kém. Đây là rủi ro <b>an toàn</b> với khách hàng.",
"w": [
"",
"Đây là thiết bị kiểm an toàn điện.",
"Không liên quan.",
"Lệch −8% nghĩa là điện áp thực thấp hơn."
]
},
{
"q": "Bước đầu tiên của việc đánh giá tác động (impact assessment) cho HP-01 là gì?",
"o": [
"Xác định tất cả các lô đã test từ lần hiệu chuẩn đạt gần nhất (05/7): 18.000 sản phẩm thuộc 12 lô",
"Hiệu chuẩn lại máy cho đạt rồi tiếp tục sản xuất, các lô cũ coi như đã kiểm xong",
"Chỉ test lại hàng sản xuất từ ngày mai bằng máy đã hiệu chuẩn",
"Hỏi công nhân vận hành máy xem gần đây có thấy gì bất thường không"
],
"a": 0,
"e": "Phạm vi ảnh hưởng = từ <b>lần hiệu chuẩn đạt gần nhất</b> tới nay, vì không biết thiết bị bắt đầu lệch khi nào. Đây gọi là <b>suspect product</b>.",
"w": [
"",
"Bỏ qua rủi ro sản phẩm đã test.",
"Bỏ qua sản phẩm cũ.",
"Không đủ cơ sở."
]
},
{
"q": "8 lô vẫn còn trong kho và 4 lô đã giao. Hành động phù hợp là gì?",
"o": [
"Giữ lại và test lại 8 lô bằng máy đã hiệu chuẩn; đánh giá rủi ro cho 4 lô đã giao và thông báo minh bạch cho Client",
"Giao 8 lô theo kế hoạch vì đã qua test, chỉ theo dõi thêm khiếu nại từ 4 lô đã giao",
"Thu hồi mọi sản phẩm từng sản xuất trên chuyền, kể cả các lô trước lần hiệu chuẩn đạt",
"Không làm gì vì chưa có khiếu nại nào, chỉ cần hiệu chuẩn lại máy là đủ"
],
"a": 0,
"e": "<b>Contain</b> hàng còn trong tầm kiểm soát (hold + re-test). Với hàng đã giao: đánh giá rủi ro, thông báo Client, thống nhất phương án (re-test tại kho Client, recall nếu cần). Minh bạch sớm luôn tốt hơn để Client phát hiện.",
"w": [
"",
"Đang nghi ngờ an toàn.",
"Quá phạm vi bị ảnh hưởng.",
"Rủi ro an toàn tiềm ẩn."
]
},
{
"q": "Độ chính xác và độ chụm: một dụng cụ đo chuẩn 10,00 mm cho kết quả 10,21; 10,22; 10,21. Dụng cụ này:",
"o": [
"Vừa chính xác vừa chụm (accurate and precise)",
"Chụm (precise) nhưng không chính xác (not accurate)",
"Chính xác nhưng không chụm (accurate, not precise) ở mức tốt",
"Không chính xác cũng không chụm (neither)"
],
"a": 1,
"e": "Các lần đo <b>sát nhau</b> (precise) nhưng <b>lệch xa giá trị thật</b> (bias 0,21 mm → not accurate). Loại lỗi này thường sửa được bằng hiệu chuẩn/offset.",
"w": [
"Trung bình lệch 0,21 mm so với chuẩn.",
"",
"Các lần đo rất gần nhau.",
"Nó có độ chụm tốt."
]
},
{
"q": "Dung sai mâm nhiệt là ±0,20 mm (khoảng 0,40 mm). Thước cặp độ phân giải 0,01 mm có đủ theo quy tắc 10:1 không?",
"o": [
"Độ phân giải không quan trọng, miễn thước còn hạn hiệu chuẩn theo quy định",
"Không, cần độ phân giải 0,0001 mm cho dung sai này",
"Không, vì độ phân giải phải bằng đúng dung sai ±0,20 mm",
"Có, 0,01 mm nhỏ hơn nhiều so với 1/10 của khoảng dung sai 0,40 mm"
],
"a": 3,
"e": "1/10 của 0,40 mm = 0,04 mm. Caliper 0,01 mm đáp ứng. Nếu dùng thước 0,1 mm thì không đủ phân biệt hàng đạt và lỗi.",
"w": [
"Có ảnh hưởng lớn.",
"Quá mức cần thiết.",
"Quy tắc là 1/10.",
""
]
},
{
"q": "Nhiệt kế TM-02 có độ phân giải 1 °C cho thông số 72 ± 2 °C (khoảng 4 °C). Vấn đề là gì?",
"o": [
"Không có vấn đề gì, vì nhiệt kế vẫn còn hạn hiệu chuẩn và đọc được số nguyên",
"Thông số nên được nới thành 72 ± 20 °C cho phù hợp với nhiệt kế hiện có",
"Độ phân giải (1 °C) bằng 1/4 khoảng dung sai, kém hơn quy tắc 10:1; nên dùng nhiệt kế 0,1 °C",
"Nhiệt kế loại này không thể hiệu chuẩn được nên phải thay ngay"
],
"a": 2,
"e": "1/10 của 4 °C = 0,4 °C. Thiết bị 1 °C quá thô: đọc \"74\" có thể là 73,6 hay 74,4. Đây là ví dụ thiết bị \"đạt hiệu chuẩn\" nhưng <b>không phù hợp mục đích</b> (not fit for purpose).",
"w": [
"Có vấn đề theo quy tắc 10:1.",
"Không thay spec cho hợp thiết bị.",
"",
"Có thể hiệu chuẩn."
]
},
{
"q": "Gage R&amp;R đo lường điều gì?",
"o": [
"Biến động đến từ hệ thống đo: độ lặp lại (thiết bị) và độ tái lập (người đo)",
"Giá của dụng cụ đo so với ngân sách được duyệt",
"Hạn hiệu chuẩn và lịch gửi hiệu chuẩn tiếp theo theo quy định của phòng thí nghiệm",
"Số lượng sản phẩm đã sản xuất trong kỳ đo"
],
"a": 0,
"e": "<b>Gage R&amp;R</b> cho biết bao nhiêu % biến động quan sát được là do <b>hệ thống đo</b>, không phải do sản phẩm. Nếu %GRR lớn, bạn đang \"điều khiển quá trình bằng nhiễu\".",
"w": [
"",
"Không liên quan.",
"Không liên quan.",
"Không liên quan."
]
},
{
"q": "Một nghiên cứu Gage R&amp;R cho %GRR = 35%. Theo hướng dẫn phổ biến của AIAG, kết quả này:",
"o": [
"Không chấp nhận được; phải cải thiện hệ thống đo",
"Chấp nhận được không cần điều kiện gì thêm, cứ tiếp tục dùng",
"Xuất sắc, hệ thống đo rất ổn định",
"Không liên quan đến chất lượng sản phẩm"
],
"a": 0,
"e": "&gt; 30% → <b>không chấp nhận</b>. Hành động: đào tạo người đo, làm đồ gá cố định vị trí đo, đổi thiết bị tốt hơn, chuẩn hoá phương pháp.",
"w": [
"",
"10–30% mới là vùng có thể chấp nhận có điều kiện.",
"Mức tốt là &lt; 10%.",
"Rất quan trọng."
]
},
{
"q": "Ba nhân viên đo cùng 10 chi tiết và cho kết quả khác nhau một cách có hệ thống. Đây là vấn đề về:",
"o": [
"Độ tái lập (Reproducibility)",
"Độ lặp lại (Repeatability) của thiết bị đo",
"Độ phân giải (Resolution)",
"Hạn hiệu chuẩn"
],
"a": 0,
"e": "Khác biệt <b>giữa người đo</b> = <b>Reproducibility</b>. Nguyên nhân thường do phương pháp đo khác nhau (lực bóp caliper, vị trí đo). Giải pháp: WI đo có hình, đồ gá, đào tạo.",
"w": [
"",
"Repeatability là biến động khi CÙNG người đo lặp lại.",
"Không phải vấn đề độ phân giải.",
"Không phải vấn đề hạn hiệu chuẩn."
]
},
{
"q": "Nhãn hiệu chuẩn nên thể hiện những gì?",
"o": [
"Tên và lương của công nhân sử dụng thiết bị",
"Chỉ tên hãng sản xuất và số seri thiết bị để tra cứu khi cần bảo hành",
"Mã thiết bị, ngày hiệu chuẩn, hạn hiệu chuẩn tiếp theo và tình trạng",
"Không cần, nhãn hiệu chuẩn chỉ là tuỳ chọn"
],
"a": 2,
"e": "Người dùng phải nhìn nhãn là biết <b>thiết bị còn hạn hay không</b>. ISO 9001 yêu cầu thiết bị được nhận diện để xác định tình trạng hiệu chuẩn.",
"w": [
"Không liên quan.",
"Không đủ.",
"",
"Cần nhận biết tình trạng hiệu chuẩn."
]
},
{
"q": "Chu kỳ hiệu chuẩn của TD-03 nên được xác định thế nào?",
"o": [
"Dựa trên khuyến cáo nhà sản xuất, tần suất sử dụng, mức độ quan trọng và độ ổn định trong lịch sử",
"Luôn là 5 năm cho mọi loại dụng cụ đo để thống nhất lịch quản lý và giảm chi phí",
"Khi nào có người nhớ ra hoặc khi chuyên gia đánh giá hỏi đến",
"Chỉ khi máy hỏng hoặc cho kết quả bất thường rõ rệt"
],
"a": 0,
"e": "Chu kỳ dựa trên <b>rủi ro và dữ liệu lịch sử</b>. Nếu nhiều lần hiệu chuẩn thấy lệch, rút ngắn chu kỳ; nếu luôn ổn định, có thể kéo dài có căn cứ.",
"w": [
"",
"Quá dài cho dụng cụ dùng hằng ngày.",
"Không có hệ thống.",
"Phản ứng, không phòng ngừa."
]
},
{
"q": "Vì sao phòng hiệu chuẩn nên được công nhận ISO/IEC 17025?",
"o": [
"Vì chi phí hiệu chuẩn ở đó rẻ hơn các phòng lab khác",
"Vì chứng nhận ISO/IEC 17025 thay thế được ISO 9001 của nhà máy",
"Nó bảo đảm độc lập về năng lực kỹ thuật của phòng lab và kết quả truy xuất được chuẩn",
"Vì đó là yêu cầu bắt buộc cho mọi cây thước, kể cả thước kẻ trong văn phòng"
],
"a": 2,
"e": "<b>ISO/IEC 17025</b> là chuẩn năng lực phòng thử nghiệm/hiệu chuẩn. Chứng chỉ từ lab được công nhận giúp Client quốc tế tin kết quả đo của bạn.",
"w": [
"Không chắc rẻ hơn.",
"Hai chuẩn khác nhau.",
"",
"Chỉ thiết bị đo ảnh hưởng chất lượng."
]
},
{
"q": "Sau khi phát hiện HP-01 ngoài dung sai, câu hỏi tìm nguyên nhân gốc nào phù hợp nhất?",
"o": [
"\"Vì sao máy bị trôi: hư hỏng, môi trường hay chu kỳ hiệu chuẩn quá dài, và làm sao phát hiện trôi sớm hơn?\"",
"\"Ai đã để máy bị trôi, và người đó cần bị xử lý thế nào để không lặp lại?\"",
"\"Có thể mua một máy rẻ hơn để thay thế, đỡ tốn chi phí hiệu chuẩn không?\"",
"\"Có thể hạ tiêu chuẩn test xuống 1.400 V để máy hiện tại vẫn dùng được không?\""
],
"a": 0,
"e": "Hỏi về <b>quá trình</b>: vì sao lệch, vì sao không phát hiện sớm. Giải pháp phòng ngừa: <b>daily verification</b> bằng mẫu chuẩn (golden sample) đầu mỗi ca để phát hiện trôi trong ngày thay vì chờ 6 tháng.",
"w": [
"",
"Đổ lỗi không giúp phòng ngừa.",
"Chưa phải câu hỏi về nguyên nhân.",
"Không được hạ chuẩn an toàn."
]
},
{
"q": "Việc \"kiểm tra hằng ngày bằng mẫu chuẩn\" trên máy thử cao áp được mô tả đúng nhất là:",
"o": [
"Hiệu chuẩn đầy đủ có chứng chỉ, thay cho lần gửi lab hằng năm",
"Giấy tờ không cần thiết, chỉ làm tốn thời gian đầu ca của công nhân",
"Thay thế cho hiệu chuẩn định kỳ, nên có thể kéo dài chu kỳ hiệu chuẩn",
"Một lần kiểm tra trung gian giúp phát hiện sự trôi giữa các lần hiệu chuẩn chính thức"
],
"a": 3,
"e": "<b>Intermediate check</b> giúp thu hẹp khoảng \"không biết\" giữa 2 lần hiệu chuẩn. Nếu HP-01 có kiểm hằng ngày, lô ảnh hưởng chỉ là 1 ngày thay vì 6 tháng.",
"w": [
"Hiệu chuẩn đầy đủ làm ở lab, có chứng chỉ.",
"Rất giá trị với thiết bị an toàn.",
"Không thay được hiệu chuẩn định kỳ.",
""
]
},
{
"q": "Nếu đã có kiểm tra hằng ngày và phát hiện trôi ngay hôm sau, phạm vi sản phẩm bị nghi ngờ sẽ thu hẹp bao nhiêu?",
"o": [
"Không thu hẹp, vẫn phải xem lại toàn bộ 12 lô",
"Từ 12 lô (~18.000 sản phẩm) xuống còn khoảng một ngày sản xuất",
"Về 0 sản phẩm, vì phát hiện ngay nên không lô nào bị ảnh hưởng cả",
"Tăng gấp đôi do phải kiểm thêm cả mẫu chuẩn"
],
"a": 1,
"e": "Phạm vi nghi ngờ luôn tính từ <b>lần xác nhận tốt gần nhất</b>. Kiểm hằng ngày → tối đa 1 ngày sản xuất. Đây là lập luận thuyết phục Management đầu tư vài phút mỗi ca.",
"w": [
"Có giảm rất nhiều.",
"",
"Vẫn có sản phẩm của ngày đó.",
"Ngược lại."
]
},
{
"q": "Câu nào thông báo cho Client về sự cố HP-01 tốt nhất?",
"o": [
"\"Máy thử cao áp của chúng tôi bị phát hiện đo thấp 8% khi hiệu chuẩn. 4 lô đã giao có thể bị ảnh hưởng; chúng tôi đề xuất test lại tại kho của quý vị trong 48 giờ. Nguyên nhân gốc và CAPA sẽ gửi trước thứ Sáu.\"",
"\"Máy thử cao áp có chút vấn đề nhỏ khi hiệu chuẩn, nhưng quý vị đừng lo, chúng tôi đã xử lý xong và mọi thứ đều ổn.\"",
"\"Lỗi là do công ty hiệu chuẩn bên ngoài đã không phát hiện sớm; chúng tôi đang yêu cầu họ chịu trách nhiệm toàn bộ.\"",
"\"Chúng tôi đang theo dõi tình hình và sẽ báo lại cho quý vị nếu có khách hàng nào bị thương hoặc khiếu nại về an toàn. Hiện chưa có báo cáo nào như vậy.\""
],
"a": 0,
"e": "Thông báo chuẩn: <b>sự việc + phạm vi + hành động ngay + thời hạn + cam kết CAPA</b>. Minh bạch sớm giữ được niềm tin. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Our hi-pot tester was found 8% low during calibration. 4 shipped lots are potentially affected; we propose re-testing them at your warehouse within 48 hours. Root cause and CAPA will follow by Friday.</i></span>",
"w": [
"",
"Che giấu mức độ.",
"Đổ lỗi, thiếu giải pháp.",
"Không chấp nhận được."
]
},
{
"q": "Tô vít lực TD-03 đã đạt hiệu chuẩn. Nhận định nào vẫn đúng?",
"o": [
"Kết quả của nó không thể sai cho đến lần hiệu chuẩn sau, kể cả khi bị rơi",
"Vẫn phải sử dụng cẩn thận; nếu bị rơi hoặc hư hỏng, phải kiểm tra lại trước khi dùng tiếp",
"Công nhân được tự do điều chỉnh lực siết trên tô vít khi cần",
"Không cần dán nhãn nữa vì đã có chứng chỉ hiệu chuẩn lưu ở phòng QA"
],
"a": 1,
"e": "ISO 9001 yêu cầu thiết bị đo được <b>bảo vệ khỏi hư hỏng và điều chỉnh làm sai kết quả</b>. Thiết bị bị rơi phải được kiểm tra lại.",
"w": [
"Có thể bị rơi, hỏng giữa kỳ.",
"",
"Thiết bị phải được bảo vệ khỏi điều chỉnh trái phép.",
"Vẫn cần nhãn."
]
},
{
"q": "Tổng kết: vì sao đo lường quan trọng với toàn bộ QMS?",
"o": [
"Mọi quyết định tại cổng, biểu đồ SPC và KPI đều dựa vào dữ liệu; đo lường không đáng tin dẫn đến quyết định sai",
"Nó chỉ quan trọng với đội phòng lab và nhân viên hiệu chuẩn thiết bị",
"Không quá quan trọng, vì Client hầu như không bao giờ hỏi về hồ sơ đo lường trong các kỳ đánh giá nhà cung cấp",
"Chủ yếu để có đủ hồ sơ khi xin và duy trì chứng chỉ ISO 9001"
],
"a": 0,
"e": "\"Garbage in, garbage out\": Control chart, Cpk, KPI ở các bài sau đều vô nghĩa nếu hệ thống đo sai. Calibration và MSA là <b>nền móng</b> của evidence-based decision making.",
"w": [
"",
"Ảnh hưởng toàn hệ thống.",
"Client thường audit hệ thống đo.",
"Giá trị thật là dữ liệu đúng."
]
}
]
},
{
"id": "qa2l3",
"module": "qa2",
"no": 3,
"title": "7 QC Tools & Check Sheet",
"summary": "Bộ 7 công cụ QC kinh điển, cách thiết kế Check Sheet thu thập dữ liệu và phân tầng (stratification).",
"time": "25 phút",
"sections": [
{
"ic": "🧰",
"h": "7 QC Tools",
"html": "<p>Bộ <b>7 QC Tools</b> (Ishikawa phổ biến tại Nhật) giải quyết phần lớn vấn đề chất lượng hằng ngày:</p>\n<ol class=\"steps\">\n<li><b>Check Sheet:</b> phiếu thu thập dữ liệu có cấu trúc.</li>\n<li><b>Histogram:</b> hình dạng phân phối của dữ liệu đo.</li>\n<li><b>Pareto Chart:</b> xếp hạng vấn đề theo tần suất/chi phí (80/20).</li>\n<li><b>Cause-and-Effect (Fishbone) Diagram:</b> liệt kê nguyên nhân tiềm năng.</li>\n<li><b>Scatter Diagram:</b> quan hệ giữa 2 biến.</li>\n<li><b>Control Chart:</b> biến động theo thời gian, ổn định hay bất thường.</li>\n<li><b>Stratification</b> (hoặc Flowchart ở một số tài liệu): tách dữ liệu theo nhóm để tìm khác biệt.</li>\n</ol>\n"
},
{
"ic": "📋",
"h": "Check Sheet",
"html": "<p>Check Sheet là biểu mẫu đơn giản để ghi dữ liệu <b>tại nguồn</b>, nhanh và nhất quán. Các loại thường gặp:</p>\n<ul>\n<li><b>Tally check sheet:</b> đánh dấu (||||) số lần mỗi loại lỗi.</li>\n<li><b>Defect location check sheet</b> (concentration diagram): đánh dấu vị trí lỗi trên hình vẽ sản phẩm.</li>\n<li><b>Checklist:</b> danh sách bước cần xác nhận đã làm.</li>\n</ul>\n<p>Thiết kế tốt: định nghĩa rõ từng loại lỗi, có cột thời gian/ca/chuyền/người ghi, có chỗ cho \"Other\" và ghi chú.</p>\n"
},
{
"ic": "🧱",
"h": "Stratification (Phân tầng)",
"html": "<p>Tổng số lỗi thường che giấu sự thật. <b>Stratify</b> theo ca, máy, chuyền, nhà cung cấp, model, thời điểm để thấy nhóm nào khác biệt. Ví dụ: tổng lỗi 3% nhưng ca đêm 7%, ca ngày 1%.</p>\n<div class=\"note\">💡 Mẹo: thiết kế Check Sheet có sẵn các cột phân tầng ngay từ đầu. Nếu chỉ ghi tổng, sau này không thể tách được nữa.</div>\n"
}
],
"caseStudy": "<p><b>Case: Line 3 Defect Check Sheet – tuần 2</b> (đơn vị: số nồi lỗi; sản lượng mỗi ca 1.000/ngày × 5 ngày)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Loại lỗi</th><th class=\"num\">Ca A</th><th class=\"num\">Ca B</th><th class=\"num\">Ca C (đêm)</th><th class=\"num\">Tổng</th></tr>\n<tr><td>Lid scratch</td><td class=\"num\">12</td><td class=\"num\">14</td><td class=\"num\">40</td><td class=\"num\">66</td></tr>\n<tr><td>Loose screw</td><td class=\"num\">5</td><td class=\"num\">6</td><td class=\"num\">31</td><td class=\"num\">42</td></tr>\n<tr><td>Display not lit</td><td class=\"num\">4</td><td class=\"num\">3</td><td class=\"num\">5</td><td class=\"num\">12</td></tr>\n<tr><td>Power cord damage</td><td class=\"num\">2</td><td class=\"num\">1</td><td class=\"num\">2</td><td class=\"num\">5</td></tr>\n<tr><td>Other</td><td class=\"num\">1</td><td class=\"num\">2</td><td class=\"num\">2</td><td class=\"num\">5</td></tr>\n<tr><th>Tổng</th><th class=\"num\">24</th><th class=\"num\">26</th><th class=\"num\">80</th><th class=\"num\">130</th></tr>\n</table></div>\n<p class=\"small muted\">Defect location sheet: 85% vết trầy nằm ở góc trước bên phải của nắp. Ca C có 40% công nhân mới vào trong tháng.</p>\n",
"recap": [
{
"q": "(Ôn bài) Thước cặp quá hạn hiệu chuẩn nên được:",
"o": [
"Để công nhân tự dán nhãn mới gia hạn thêm",
"Dùng cẩn thận cho đến khi có lịch gửi đi",
"Ngừng sử dụng và dán nhãn cho đến khi hiệu chuẩn xong",
"Chỉ dùng cho chi tiết quan trọng cho chắc chắn hơn"
],
"a": 2,
"e": "Thiết bị quá hạn phải <b>cách ly</b>.",
"w": [
"Làm giả hồ sơ.",
"Không có bằng chứng đo đúng.",
"",
"Ngược lại."
]
},
{
"q": "(Ôn bài) Kết quả 10,21; 10,22; 10,21 cho chuẩn 10,00 là:",
"o": [
"Chính xác và chụm",
"Chính xác nhưng không chụm (accurate, not precise)",
"Chụm nhưng không chính xác",
"Ngẫu nhiên"
],
"a": 2,
"e": "Sát nhau nhưng lệch chuẩn → precise, not accurate.",
"w": [
"Có bias.",
"Ngược lại.",
"",
"Rất ổn định."
]
},
{
"q": "(Ôn bài) %GRR = 35% nghĩa là:",
"o": [
"Xuất sắc, rất ổn định",
"Hệ thống đo không chấp nhận được",
"Chấp nhận được, không cần làm gì",
"Quá trình sản xuất có năng lực tốt"
],
"a": 1,
"e": "&gt; 30% → không chấp nhận.",
"w": [
"Không.",
"",
"Không.",
"GRR không đo năng lực quá trình."
]
},
{
"q": "(Ôn bài) Khác biệt giữa những người đo cùng các chi tiết là:",
"o": [
"Độ lặp lại (Repeatability) của thiết bị đo",
"Độ phân giải (Resolution)",
"Độ chính xác (Accuracy)",
"Độ tái lập (Reproducibility)"
],
"a": 3,
"e": "Khác biệt giữa người đo = <b>Reproducibility</b>.",
"w": [
"Cùng người.",
"Không đúng.",
"Không đúng.",
""
]
},
{
"q": "(Ôn bài) Phạm vi sản phẩm nghi ngờ sau khi phát hiện thiết bị ngoài dung sai được tính từ:",
"o": [
"Hôm nay, lúc phát hiện thiết bị lệch",
"Lần hiệu chuẩn hoặc kiểm tra đạt gần nhất",
"Ngày mua thiết bị về nhà máy",
"Tháng sau, khi có kết quả hiệu chuẩn mới từ bên ngoài"
],
"a": 1,
"e": "Tính từ lần xác nhận tốt gần nhất.",
"w": [
"Bỏ sót sản phẩm cũ.",
"",
"Quá rộng nếu có lần hiệu chuẩn đạt sau đó.",
"Không hợp lý."
]
}
],
"questions": [
{
"q": "Công cụ QC nào được thiết kế để thu thập dữ liệu ngay tại nguồn một cách có cấu trúc, nhất quán?",
"o": [
"Histogram",
"Phiếu kiểm tra (Check Sheet)",
"Biểu đồ kiểm soát (Control Chart)",
"Biểu đồ phân tán (Scatter Diagram)"
],
"a": 1,
"e": "<b>Check Sheet</b> là bước đầu: không có dữ liệu tốt thì các công cụ còn lại không có gì để phân tích.",
"w": [
"Histogram trình bày dữ liệu đã thu thập.",
"",
"Control Chart theo dõi theo thời gian.",
"Scatter xem quan hệ 2 biến."
]
},
{
"q": "Tỉ lệ lỗi tổng của chuyền 3 trong tuần 2 là bao nhiêu?",
"o": [
"Khoảng 1,3%",
"Khoảng 13%",
"Khoảng 8,7%",
"Khoảng 0,87%"
],
"a": 3,
"e": "Sản lượng = 3 ca × 1.000 × 5 ngày = 15.000. Tỉ lệ = 130 ÷ 15.000 ≈ <b>0,87%</b>.",
"w": [
"Có thể chia nhầm cho 10.000.",
"Sai.",
"Sai 10 lần.",
""
]
},
{
"q": "Tỉ lệ lỗi của ca C là bao nhiêu?",
"o": [
"0,53%",
"0,48%",
"1,6%",
"8%"
],
"a": 2,
"e": "Ca C: 80 ÷ 5.000 = <b>1,6%</b>, gấp khoảng 3 lần ca A (24 ÷ 5.000 = 0,48%) và ca B (0,52%).",
"w": [
"Đó là tỉ lệ toàn chuyền tính sai.",
"Đó là ca A.",
"",
"Chia nhầm cho 1.000."
]
},
{
"q": "Phân tầng (stratification) theo ca cho thấy điều gì?",
"o": [
"Các ca có kết quả tương tự nhau, không có ca nào nổi bật về tỉ lệ lỗi",
"Dữ liệu vô dụng vì số lỗi mỗi ca quá nhỏ để so sánh",
"Lỗi màn hình không sáng là vấn đề chính của cả 3 ca",
"Ca C có số lỗi gấp khoảng 3 lần, chủ yếu là trầy nắp và vít lỏng"
],
"a": 3,
"e": "Tổng 0,87% nghe có vẻ ổn, nhưng <b>phân tầng</b> cho thấy vấn đề tập trung ở ca C, loại lỗi trầy và vít lỏng. Đó là nơi cần tập trung nguồn lực.",
"w": [
"Ca C khác biệt rõ.",
"Phân tầng cho insight rất rõ.",
"Chỉ 12/130.",
""
]
},
{
"q": "Ca C có 40% công nhân mới. Kết luận nào phù hợp nhất ở giai đoạn này?",
"o": [
"Công nhân mới chắc chắn là nguyên nhân gốc, cần đào tạo lại toàn bộ ca C ngay trong tuần này",
"Đây là một giả thuyết mạnh cần kiểm chứng, ví dụ so sánh tỉ lệ lỗi của công nhân mới và công nhân lâu năm trong ca C",
"Sa thải bớt công nhân mới và thay bằng công nhân lâu năm từ các ca khác chuyển sang",
"Bỏ qua thông tin này vì tỉ lệ công nhân mới không liên quan đến lỗi trầy nắp và vít lỏng"
],
"a": 1,
"e": "Dữ liệu gợi ý <b>giả thuyết</b>, không phải kết luận. Phân tầng tiếp theo người vận hành (mới/cũ) sẽ xác nhận. Đồng thời xem xét các yếu tố ca đêm khác: ánh sáng, giám sát, mệt mỏi.",
"w": [
"Mới là giả thuyết, cần kiểm chứng.",
"",
"Kết luận vội vàng và sai về quản trị.",
"Bỏ qua manh mối quan trọng."
]
},
{
"q": "85% vết trầy nằm ở góc trước bên phải của nắp. Công cụ nào đã ghi nhận điều này?",
"o": [
"Phiếu đếm theo loại lỗi (Tally check sheet)",
"Biểu đồ kiểm soát theo vị trí (Control Chart)",
"Biểu đồ Pareto theo loại lỗi",
"Phiếu ghi vị trí lỗi (Defect location / concentration check sheet)"
],
"a": 3,
"e": "<b>Defect location sheet</b> đánh dấu vị trí lỗi trên hình sản phẩm. Lỗi dồn vào một chỗ gợi ý nguyên nhân <b>vật lý cụ thể</b>: một điểm va chạm trên đồ gá hoặc băng tải.",
"w": [
"Tally chỉ đếm số lần.",
"Theo dõi theo thời gian.",
"Pareto xếp hạng loại lỗi.",
""
]
},
{
"q": "Dựa trên dữ liệu vị trí lỗi, hướng điều tra nào hứa hẹn nhất?",
"o": [
"Đào tạo lại mọi người về ý thức chất lượng nói chung và cách cầm nắp cẩn thận khi lắp ráp",
"Tăng mức lấy mẫu OQC để chặn nắp trầy trước khi giao cho khách",
"Đổi màu nắp sang màu tối hơn để vết trầy khó nhìn thấy",
"Kiểm tra đồ gá, thanh dẫn băng tải và dụng cụ chạm vào góc trước bên phải của nắp"
],
"a": 3,
"e": "Vị trí lỗi tập trung → tìm <b>điểm tiếp xúc</b> ở vị trí đó. Đây là sức mạnh của dữ liệu tốt: thu hẹp phạm vi tìm kiếm từ \"cả chuyền\" xuống \"một góc\".",
"w": [
"Quá chung.",
"Chỉ phát hiện, không phòng ngừa.",
"Không xử lý nguyên nhân.",
""
]
},
{
"q": "Cột nào quan trọng nhất cần thêm vào phiếu kiểm tra để sau này có thể phân tầng?",
"o": [
"Màu mực của bút dùng để ghi phiếu",
"Sở thích và thâm niên của nhân viên kiểm tra ở từng ca",
"Ca, chuyền, ngày/giờ và người vận hành hoặc máy",
"Chỉ cột tổng số lỗi của cả ngày"
],
"a": 2,
"e": "Thiết kế check sheet có <b>các chiều phân tầng</b> ngay từ đầu. Nếu chỉ ghi tổng, dữ liệu không thể tách lại.",
"w": [
"Không liên quan.",
"Không liên quan.",
"",
"Mất khả năng phân tầng."
]
},
{
"q": "Vì sao phiếu kiểm tra cần định nghĩa rõ từng loại lỗi?",
"o": [
"Để biểu mẫu dài hơn và trông chuyên nghiệp hơn khi audit",
"Để những người kiểm tra khác nhau phân loại cùng một lỗi giống nhau",
"Vì ISO 9001 yêu cầu phiếu phải có ít nhất 20 loại lỗi",
"Để công nhân thấy rõ mà giảm số lỗi ngay trên chuyền"
],
"a": 1,
"e": "Nếu \"scratch\" của người này là \"dent\" của người kia, dữ liệu sai lệch. Định nghĩa + ảnh mẫu giúp dữ liệu <b>nhất quán</b>, giống như MSA cho kiểm ngoại quan.",
"w": [
"Không phải mục đích.",
"",
"Không có yêu cầu như vậy.",
"Định nghĩa không làm giảm lỗi thật."
]
},
{
"q": "Mục \"Khác\" (Other) có 5 lỗi. Khi nào nên xem xét lại mục này?",
"o": [
"Không bao giờ, vì \"Khác\" chỉ chứa các lỗi lặt vặt",
"Định kỳ; nếu \"Khác\" tăng lớn, tách thành các loại lỗi mới được định nghĩa",
"Chỉ khi \"Khác\" chiếm tới 50% tổng số lỗi",
"Xoá mục này đi cho biểu mẫu gọn và dễ điền"
],
"a": 1,
"e": "\"Other\" lớn là dấu hiệu danh mục lỗi đã lỗi thời. Thông lệ: nếu \"Other\" vượt ~10% tổng, phân tích lại và tạo hạng mục mới.",
"w": [
"Có thể chứa vấn đề mới.",
"",
"Quá muộn.",
"Mất dữ liệu."
]
},
{
"q": "Mục nào KHÔNG thuộc bộ 7 công cụ QC kinh điển?",
"o": [
"Biểu đồ Pareto",
"Histogram",
"Biểu đồ Gantt",
"Biểu đồ phân tán (Scatter)"
],
"a": 2,
"e": "<b>Gantt chart</b> là công cụ quản lý tiến độ dự án. 7 QC Tools: Check Sheet, Histogram, Pareto, Fishbone, Scatter, Control Chart, Stratification/Flowchart.",
"w": [
"Là công cụ QC.",
"Là công cụ QC.",
"",
"Là công cụ QC."
]
},
{
"q": "Bạn sẽ dùng công cụ nào để kiểm tra xem nhiệt độ môi trường có liên quan đến số vít lỏng không?",
"o": [
"Phiếu kiểm tra (Check Sheet) theo nhiệt độ",
"Biểu đồ Pareto theo loại lỗi",
"Biểu đồ phân tán (Scatter Diagram)",
"Biểu đồ xương cá (Fishbone) với nhánh Môi trường"
],
"a": 2,
"e": "<b>Scatter diagram</b> đặt nhiệt độ ở trục X, số vít lỏng ở trục Y để xem có tương quan. Nhớ: tương quan chưa chắc là nhân quả.",
"w": [
"Chỉ thu thập.",
"Xếp hạng loại lỗi.",
"",
"Liệt kê nguyên nhân, không kiểm tra tương quan."
]
},
{
"q": "Công cụ nào thể hiện tốt nhất lỗi vít lỏng đang ổn định hay xấu đi trong 30 ngày qua?",
"o": [
"Biểu đồ kiểm soát (Control Chart)",
"Biểu đồ tròn theo loại lỗi",
"Chỉ cần Phiếu kiểm tra (Check Sheet)",
"Biểu đồ xương cá (Fishbone)"
],
"a": 0,
"e": "<b>Control chart</b> theo dõi biến động <b>theo thời gian</b> với giới hạn kiểm soát. Bài 5 sẽ học chi tiết.",
"w": [
"",
"Không thể hiện thời gian.",
"Thu thập, không phân tích xu hướng.",
"Không thể hiện thời gian."
]
},
{
"q": "Bạn sẽ dùng công cụ nào trước tiên để quyết định tấn công loại lỗi nào trước?",
"o": [
"Biểu đồ phân tán",
"Histogram",
"Biểu đồ Pareto",
"Biểu đồ kiểm soát"
],
"a": 2,
"e": "<b>Pareto</b> xếp hạng từ lớn tới nhỏ. Ở đây Lid scratch (66) + Loose screw (42) = 108/130 ≈ <b>83%</b> tổng lỗi. Mô-đun 3 sẽ học sâu.",
"w": [
"Không xếp hạng.",
"Thể hiện phân phối số đo.",
"",
"Thể hiện theo thời gian."
]
},
{
"q": "Trầy nắp và vít lỏng cộng lại chiếm bao nhiêu phần trăm tổng số lỗi?",
"o": [
"Khoảng 51%",
"Khoảng 83%",
"Khoảng 65%",
"Đúng 100%"
],
"a": 1,
"e": "(66 + 42) ÷ 130 = 108 ÷ 130 ≈ <b>83%</b>. Hai loại lỗi chiếm phần lớn: đúng tinh thần 80/20.",
"w": [
"Chỉ là lid scratch.",
"",
"Tính sai.",
"Còn loại lỗi khác."
]
},
{
"q": "Một công nhân điền phiếu kiểm tra vào cuối ca dựa trên trí nhớ. Rủi ro là gì?",
"o": [
"Không có rủi ro, trí nhớ của công nhân lâu năm đủ đáng tin cho số liệu một ca",
"Tiết kiệm quá nhiều thời gian nên công nhân dễ bỏ qua các bước kiểm tra khác",
"Biểu mẫu sẽ quá chính xác so với thực tế, vì công nhân có thời gian nghĩ kỹ",
"Sai lệch do nhớ lại và thiếu dữ liệu; phải ghi ngay tại thời điểm phát hiện"
],
"a": 3,
"e": "Dữ liệu ghi muộn bị <b>sai lệch hồi tưởng</b>. Check sheet phải đặt <b>tại điểm phát hiện</b> và ghi ngay; nếu dùng tablet có thể tự động gắn thời gian.",
"w": [
"Trí nhớ không đáng tin với số liệu.",
"Không phải rủi ro.",
"Ngược lại.",
""
]
},
{
"q": "Vì sao lỗi \"Màn hình không sáng\" (12) phân bố khá đều giữa các ca, trong khi trầy nắp thì không?",
"o": [
"Nó chứng minh lỗi màn hình không quan trọng bằng trầy nắp, nên có thể tạm bỏ qua",
"Nó gợi ý lỗi màn hình có thể đến từ một nguồn chung (ví dụ một lô linh kiện) hơn là do thao tác riêng của từng ca",
"Nó cho thấy ca C làm màn hình giỏi hơn các ca khác, nên cần học hỏi cách làm của ca C",
"Đó là nhiễu ngẫu nhiên giữa các ca, nên xoá khỏi dữ liệu để phân tích cho gọn"
],
"a": 1,
"e": "Lỗi <b>phân bố đều</b> giữa các ca thường do nguyên nhân chung (vật liệu, thiết kế), còn lỗi <b>tập trung</b> ở một ca thường do yếu tố của ca đó (con người, phương pháp, điều kiện). Phân tầng giúp chọn hướng điều tra.",
"w": [
"Không suy ra được mức độ quan trọng.",
"",
"Không suy ra được.",
"Không xoá dữ liệu."
]
},
{
"q": "Câu tóm tắt nào phù hợp nhất cho cuộc họp chất lượng hằng tuần?",
"o": [
"\"Tỉ lệ lỗi chuyền 3 là 0,87%, nhưng ca C ở mức 1,6%, chủ yếu do trầy nắp ở góc trước bên phải và vít lỏng. Tuần này chúng tôi sẽ đánh giá đồ gá và việc đào tạo công nhân mới ở ca C.\"",
"\"Chuyền 3 có một số lỗi trong tuần, chủ yếu ở ca C. Chúng tôi sẽ tiếp tục theo dõi và nhắc nhở các ca chú ý hơn khi thao tác với nắp và vít.\"",
"\"Ca C làm kém hơn hẳn hai ca còn lại. Tuần này chúng tôi sẽ họp kỷ luật ca C và yêu cầu trưởng ca cam kết giảm lỗi xuống ngang các ca khác.\"",
"\"Chuyền 3 đã quá cũ và chật, nên lỗi tăng là điều khó tránh. Chúng ta cần một nhà máy mới với chuyền hiện đại hơn để giải quyết triệt để.\""
],
"a": 0,
"e": "Mẫu chuẩn: <b>tổng quan → phân tầng → điểm nóng → hành động tuần này</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Line 3 defect rate was 0.87%, but shift C ran at 1.6%, driven by lid scratches at the front-right corner and loose screws. We'll audit fixtures and new-operator training on shift C this week.</i></span>",
"w": [
"",
"Không có số liệu.",
"Quy kết, không hướng hành động.",
"Không dựa trên dữ liệu."
]
},
{
"q": "Lợi ích chính của bộ 7 công cụ QC đối với đội vận hành là gì?",
"o": [
"Hiệu quả cao nhưng cần phần mềm thống kê cao cấp và chuyên gia hướng dẫn",
"Thay thế quyết định của quản lý bằng kết quả tính toán khách quan",
"Đủ đơn giản để đội tuyến đầu dùng hằng ngày nhằm tìm và giải quyết phần lớn vấn đề chất lượng",
"Chỉ dành cho chuyên gia đánh giá dùng khi audit hệ thống chất lượng"
],
"a": 2,
"e": "Ishikawa cho rằng <b>khoảng 95% vấn đề chất lượng</b> có thể giải quyết bằng 7 công cụ đơn giản này. Sức mạnh nằm ở việc ai cũng dùng được.",
"w": [
"Hầu hết làm được bằng giấy hoặc Excel.",
"Hỗ trợ, không thay thế.",
"",
"Dành cho mọi người."
]
},
{
"q": "Sau khi triển khai giải pháp, bạn sẽ xác nhận ca C đã cải thiện như thế nào?",
"o": [
"Hỏi trưởng ca C xem công nhân có thấy dễ làm hơn và ít lỗi hơn không",
"Chờ khiếu nại của khách hàng trong quý tới, nếu ít đi là đã cải thiện",
"Ngừng thu thập dữ liệu vì giải pháp đã được triển khai đúng kế hoạch",
"Tiếp tục dùng cùng phiếu kiểm tra và so tỉ lệ của ca C với baseline 1,6% và với các ca khác"
],
"a": 3,
"e": "Dùng <b>cùng phương pháp đo</b> trước và sau, so với baseline: đây là bước <b>Check</b> của PDCA.",
"w": [
"Ý kiến không thay được dữ liệu.",
"Quá muộn.",
"Mất khả năng kiểm chứng.",
""
]
}
]
},
{
"id": "qa2l4",
"module": "qa2",
"no": 4,
"title": "Histogram & Process Capability",
"summary": "Đọc hình dạng phân phối, so với giới hạn kỹ thuật (LSL/USL) và tính Cp, Cpk để biết quá trình có đủ năng lực.",
"time": "30 phút",
"sections": [
{
"ic": "📊",
"h": "Histogram",
"html": "<p><b>Histogram</b> chia dữ liệu đo thành các khoảng (bins) và đếm số lần rơi vào mỗi khoảng. Nhìn hình dạng là biết nhiều điều:</p>\n<ul>\n<li><b>Bell-shaped (normal):</b> quá trình ổn định, biến động ngẫu nhiên.</li>\n<li><b>Skewed:</b> lệch một phía, thường do giới hạn vật lý hoặc chỉnh máy một phía.</li>\n<li><b>Bimodal (2 đỉnh):</b> trộn 2 nguồn khác nhau (2 máy, 2 ca, 2 nhà cung cấp) → cần phân tầng.</li>\n<li><b>Cliff / truncated:</b> bị cắt cụt, dấu hiệu hàng đã được lọc (sorting).</li>\n</ul>\n"
},
{
"ic": "📏",
"h": "Specification Limits và Capability",
"html": "<p><b>LSL / USL</b> (Lower/Upper Specification Limit) là giới hạn kỹ thuật do khách hàng/thiết kế quy định. <b>Process capability</b> cho biết quá trình có tạo ra sản phẩm nằm trong giới hạn này một cách ổn định không.</p>\n<ul>\n<li><b>Cp = (USL − LSL) ÷ (6σ):</b> độ rộng dung sai so với độ rộng biến động. Chỉ xét \"độ hẹp\", không xét vị trí.</li>\n<li><b>Cpk = min(USL − μ, μ − LSL) ÷ (3σ):</b> xét cả vị trí trung bình. Cpk luôn ≤ Cp.</li>\n</ul>\n<p>Thông lệ: Cpk &lt; 1.0 không đạt; 1.0–1.33 cần cải tiến; <b>≥ 1.33</b> đạt (nhiều Client ô tô yêu cầu ≥ 1.67 cho đặc tính quan trọng).</p>\n"
},
{
"ic": "🎯",
"h": "Cp cao nhưng Cpk thấp?",
"html": "<p>Khi Cp tốt nhưng Cpk thấp → biến động nhỏ nhưng <b>trung bình lệch khỏi tâm</b>. Giải pháp thường đơn giản: chỉnh máy về tâm (centering). Khi Cp đã thấp → biến động quá lớn, cần giảm biến động (vật liệu, máy, phương pháp).</p>\n<div class=\"note warn\">⚠️ Chỉ tính capability khi quá trình đã <b>ổn định thống kê</b> (in control, xem control chart). Quá trình không ổn định thì Cpk hôm nay không dự báo được ngày mai.</div>\n"
}
],
"caseStudy": "<p><b>Case: Lid Gap Capability Study</b> (khe hở giữa nắp và thân nồi, 125 mẫu, quá trình đã ổn định)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Thông số</th><th>Line 1</th><th>Line 2</th></tr>\n<tr><td>Spec</td><td>1,50 ± 0,30 mm (LSL 1,20 / USL 1,80)</td><td>1,50 ± 0,30 mm</td></tr>\n<tr><td>Mean μ</td><td>1,50 mm</td><td>1,68 mm</td></tr>\n<tr><td>Std dev σ</td><td>0,05 mm</td><td>0,05 mm</td></tr>\n<tr><td>Histogram</td><td>Hình chuông, cân đối</td><td>Hình chuông, lệch về USL</td></tr>\n</table></div>\n<p class=\"small muted\">Line 3 (lô khác): histogram có 2 đỉnh tại 1,38 và 1,62 mm, dữ liệu gộp từ máy ép M1 và M2.</p>\n",
"recap": [
{
"q": "(Ôn bài) Công cụ nào thu thập dữ liệu ngay tại nguồn?",
"o": [
"Biểu đồ phân tán",
"Biểu đồ Pareto",
"Biểu đồ Histogram theo ca của chuyền",
"Phiếu kiểm tra (Check Sheet)"
],
"a": 3,
"e": "<b>Check Sheet</b> thu thập dữ liệu.",
"w": [
"Quan hệ 2 biến.",
"Xếp hạng.",
"Trình bày phân phối.",
""
]
},
{
"q": "(Ôn bài) Ca C: 80 lỗi trên 5.000 sản phẩm. Tỉ lệ là?",
"o": [
"0,8%",
"8%",
"1,6%",
"16%"
],
"a": 2,
"e": "80 ÷ 5.000 = <b>1,6%</b>.",
"w": [
"Sai.",
"Sai.",
"",
"Sai."
]
},
{
"q": "(Ôn bài) Lỗi tập trung ở một vị trí trên nắp được phát hiện nhờ:",
"o": [
"Phiếu đếm theo loại lỗi",
"Biểu đồ kiểm soát theo giờ",
"Phiếu ghi vị trí lỗi",
"Biểu đồ Gantt của chuyền"
],
"a": 2,
"e": "<b>Defect location sheet</b> cho thấy vị trí lỗi.",
"w": [
"Chỉ đếm.",
"Theo thời gian.",
"",
"Tiến độ."
]
},
{
"q": "(Ôn bài) Tách dữ liệu theo ca, máy hoặc nhà cung cấp được gọi là:",
"o": [
"Hiệu chuẩn (Calibration)",
"Phân tầng (Stratification)",
"Lấy mẫu (Sampling)",
"Báo lên cấp trên (Escalation)"
],
"a": 1,
"e": "<b>Stratification</b> = phân tầng.",
"w": [
"Không đúng.",
"",
"Không đúng.",
"Không đúng."
]
},
{
"q": "(Ôn bài) Để xem nhiệt độ có liên quan đến vít lỏng không, dùng:",
"o": [
"Biểu đồ Pareto (xếp hạng)",
"Biểu đồ xương cá (Fishbone)",
"Phiếu kiểm tra theo giờ",
"Biểu đồ phân tán (Scatter)"
],
"a": 3,
"e": "<b>Scatter diagram</b> cho quan hệ 2 biến.",
"w": [
"Xếp hạng.",
"Liệt kê nguyên nhân.",
"Thu thập.",
""
]
}
],
"questions": [
{
"q": "Histogram chủ yếu thể hiện điều gì?",
"o": [
"Xu hướng của số đo theo thời gian, ca này so với ca khác trong cùng ngày",
"Hình dạng, vị trí trung tâm và độ trải rộng của một tập số đo",
"Thứ hạng các loại lỗi từ nhiều đến ít trong một kỳ",
"Mối quan hệ giữa hai biến số đo trên cùng một sản phẩm"
],
"a": 1,
"e": "Histogram trả lời: dữ liệu <b>tập trung ở đâu</b>, <b>trải rộng bao nhiêu</b>, <b>hình dạng gì</b>. Nhưng nó mất thông tin thời gian.",
"w": [
"Đó là run/control chart.",
"",
"Đó là Pareto.",
"Đó là scatter."
]
},
{
"q": "Histogram của chuyền 3 có hai đỉnh tại 1,38 và 1,62 mm. Giải thích khả dĩ nhất là gì?",
"o": [
"Dữ liệu từ hai nguồn khác nhau (máy ép M1 và M2) với cài đặt khác nhau bị trộn lẫn",
"Quá trình hoàn toàn bình thường, hai đỉnh là đặc điểm của phân phối chuẩn",
"Giới hạn kỹ thuật bị đặt sai nên dữ liệu dồn về hai phía",
"Dụng cụ đo có độ phân giải quá nhỏ nên số đo bị tách thành hai nhóm"
],
"a": 0,
"e": "<b>Bimodal</b> = 2 nguồn trộn lẫn. Hành động: <b>phân tầng</b> theo máy, vẽ 2 histogram riêng, rồi chỉnh M1 và M2 về cùng tâm 1,50 mm.",
"w": [
"",
"Phân phối chuẩn chỉ có 1 đỉnh.",
"Hình dạng không nói gì về spec.",
"Không gây ra 2 đỉnh."
]
},
{
"q": "Tính Cp cho chuyền 1 (USL 1,80, LSL 1,20, σ = 0,05).",
"o": [
"1,0",
"1,33",
"2,0",
"6,0"
],
"a": 2,
"e": "Cp = (1,80 − 1,20) ÷ (6 × 0,05) = 0,60 ÷ 0,30 = <b>2,0</b>. Dung sai rộng gấp đôi biến động tự nhiên của quá trình.",
"w": [
"Tính sai mẫu số.",
"Sai.",
"",
"Quên nhân 6σ."
]
},
{
"q": "Tính Cpk cho chuyền 1 (μ = 1,50).",
"o": [
"2,0",
"1,33",
"1,0",
"0,8"
],
"a": 0,
"e": "Cpk = min(1,80 − 1,50 ; 1,50 − 1,20) ÷ (3 × 0,05) = min(0,30 ; 0,30) ÷ 0,15 = <b>2,0</b>. Quá trình nằm đúng tâm nên Cpk = Cp.",
"w": [
"",
"Sai.",
"Sai.",
"Đó là Line 2."
]
},
{
"q": "Tính Cpk cho chuyền 2 (μ = 1,68, σ = 0,05).",
"o": [
"2,0",
"3,2",
"0,8",
"1,33"
],
"a": 2,
"e": "Phía USL: (1,80 − 1,68) ÷ 0,15 = 0,12 ÷ 0,15 = <b>0,8</b>. Phía LSL: (1,68 − 1,20) ÷ 0,15 = 3,2. Cpk lấy <b>giá trị nhỏ hơn</b> = 0,8.",
"w": [
"Đó là Cp; Cpk phải xét vị trí trung bình.",
"Đó là phía LSL; Cpk lấy giá trị nhỏ hơn.",
"",
"Sai."
]
},
{
"q": "Chuyền 2 có Cp = 2,0 nhưng Cpk = 0,8. Điều này nghĩa là gì?",
"o": [
"Dụng cụ đo bị hỏng nên hai chỉ số không khớp nhau",
"Biến động quá lớn so với khoảng dung sai cho phép của khách hàng",
"Quá trình hoàn hảo, không cần điều chỉnh gì thêm",
"Biến động đủ nhỏ, nhưng quá trình bị lệch tâm về phía USL"
],
"a": 3,
"e": "Cp cao + Cpk thấp = <b>lệch tâm</b>. Đây là tin tốt: thường chỉ cần chỉnh máy dịch trung bình từ 1,68 về 1,50 mm, không cần đầu tư giảm biến động.",
"w": [
"Không suy ra được.",
"Cp = 2,0 cho thấy biến động nhỏ.",
"Cpk 0,8 không đạt.",
""
]
},
{
"q": "Hành động nào cải thiện Cpk của chuyền 2 nhiều nhất?",
"o": [
"Chỉnh trung bình quá trình từ 1,68 mm về giá trị danh định 1,50 mm",
"Mua máy ép mới chính xác hơn để giảm biến động của chuyền",
"Nới rộng giới hạn kỹ thuật để quá trình nằm gọn bên trong",
"Kiểm 100% mãi mãi để loại toàn bộ chi tiết vượt USL"
],
"a": 0,
"e": "Chỉnh về tâm → Cpk ≈ Cp = 2,0. Đây là ví dụ cải tiến <b>rẻ và nhanh</b> nhờ đọc đúng chỉ số.",
"w": [
"",
"Biến động đã nhỏ, không cần.",
"Không được tự ý đổi yêu cầu khách hàng.",
"Chỉ lọc, không cải thiện quá trình."
]
},
{
"q": "Mức Cpk tối thiểu thường được nhiều Client coi là \"có năng lực\" (capable) là bao nhiêu?",
"o": [
"0,5",
"1,0",
"1,33",
"3,0"
],
"a": 2,
"e": "<b>Cpk ≥ 1.33</b> là ngưỡng phổ biến (tương đương khoảng ±4σ trong giới hạn). Ngành ô tô thường yêu cầu ≥ 1.67 cho đặc tính đặc biệt (special characteristics).",
"w": [
"Quá thấp.",
"Vẫn còn tỉ lệ lỗi đáng kể và không có khoảng an toàn.",
"",
"Rất cao, hiếm khi là yêu cầu tối thiểu."
]
},
{
"q": "Vì sao chỉ nên tính năng lực quá trình khi quá trình đã ổn định (trong kiểm soát)?",
"o": [
"Vì nếu quá trình không ổn định thì công thức Cp/Cpk sẽ sai về mặt toán học",
"Vì khi chưa ổn định thì không vẽ được histogram của dữ liệu",
"Vì Client cấm báo cáo Cpk khi quá trình chưa ổn định",
"Vì quá trình không ổn định thì không dự báo được, nên Cpk hôm nay không dự báo được kết quả tương lai"
],
"a": 3,
"e": "Capability là lời <b>dự báo</b> về tương lai. Quá trình có nguyên nhân đặc biệt (special cause) thì dự báo không đáng tin. Thứ tự đúng: <b>ổn định trước (control chart), đo năng lực sau</b>.",
"w": [
"Công thức vẫn tính được, nhưng vô nghĩa.",
"Vẫn vẽ được.",
"Không phải lý do.",
""
]
},
{
"q": "Khác biệt giữa giới hạn kỹ thuật và độ trải rộng của quá trình là gì?",
"o": [
"Giới hạn kỹ thuật do khách hàng/thiết kế đặt ra (tiếng nói khách hàng); độ trải rộng là những gì quá trình thực sự tạo ra (tiếng nói quá trình)",
"Chúng là một, chỉ khác cách gọi giữa phòng thiết kế và phòng sản xuất",
"Giới hạn kỹ thuật được tính từ dữ liệu quá trình; độ trải rộng do khách hàng quy định trong hợp đồng",
"Độ trải rộng do cấp quản lý đặt ra làm mục tiêu; giới hạn kỹ thuật do công nhân tự đo"
],
"a": 0,
"e": "Capability so sánh <b>Voice of the Customer</b> (LSL/USL) với <b>Voice of the Process</b> (6σ). Đây là cách nói rất được ưa chuộng khi trình bày với Management quốc tế.",
"w": [
"",
"Hoàn toàn khác.",
"Spec do thiết kế quy định, không tính từ dữ liệu.",
"Do quá trình quyết định."
]
},
{
"q": "Một histogram bị \"cắt cụt\" đột ngột tại USL, không có giá trị nào vượt qua. Điều này thường cho thấy gì?",
"o": [
"Quá trình xuất sắc, mọi chi tiết đều nằm trong giới hạn kỹ thuật của khách hàng",
"USL được đặt quá rộng so với khả năng của quá trình",
"Các chi tiết ngoài thông số đã bị lọc bỏ trước khi thu thập dữ liệu, che giấu năng lực thật của quá trình",
"Dữ liệu có phân phối chuẩn và quá trình đang đúng tâm"
],
"a": 2,
"e": "Histogram <b>cụt</b> (truncated) thường là dữ liệu sau khi đã lọc. Năng lực thật của quá trình tệ hơn hình ảnh. Cần đo dữ liệu <b>trước</b> khi phân loại.",
"w": [
"Hình dạng tự nhiên không bị cắt.",
"Không liên quan.",
"",
"Phân phối chuẩn có đuôi, không bị cắt."
]
},
{
"q": "Nếu σ của chuyền 1 tăng gấp đôi (từ 0,05 lên 0,10) và vẫn đúng tâm, Cpk mới là bao nhiêu?",
"o": [
"2,0",
"4,0",
"1,0",
"0,5"
],
"a": 2,
"e": "Cpk = 0,30 ÷ (3 × 0,10) = 0,30 ÷ 0,30 = <b>1,0</b>. Biến động gấp đôi → Cpk giảm một nửa. Đây là lý do giảm biến động là mục tiêu cốt lõi của quản lý chất lượng.",
"w": [
"Không đổi là sai.",
"Ngược chiều.",
"",
"Tính sai."
]
},
{
"q": "Nhận định nào về Cp và Cpk luôn đúng?",
"o": [
"Cpk ≤ Cp",
"Cpk ≥ Cp",
"Cpk = Cp",
"Cp có thể âm"
],
"a": 0,
"e": "Cpk bị \"phạt\" khi lệch tâm, nên <b>Cpk ≤ Cp</b>. Bằng nhau khi quá trình nằm đúng giữa LSL và USL.",
"w": [
"",
"Ngược lại.",
"Chỉ khi đúng tâm.",
"Cp luôn dương; Cpk mới có thể âm khi trung bình ra ngoài spec."
]
},
{
"q": "Cách chọn độ rộng cột nào giúp histogram hữu ích nhất?",
"o": [
"Chỉ một cột duy nhất cho toàn bộ dữ liệu",
"Khoảng 500 cột cho 125 điểm dữ liệu",
"Độ rộng cột không quan trọng với cách đọc của biểu đồ, chọn tuỳ ý",
"Khoảng 7–12 cột cho khoảng 100–125 điểm dữ liệu"
],
"a": 3,
"e": "Quy tắc thực hành: số cột ≈ √n (√125 ≈ 11). Quá ít cột che giấu hình dạng; quá nhiều gây nhiễu.",
"w": [
"Không thấy hình dạng.",
"Quá nhiều, hình rời rạc.",
"Ảnh hưởng nhiều đến cách đọc.",
""
]
},
{
"q": "Client hỏi: \"Cpk khe hở nắp của các bạn là bao nhiêu?\" Bạn có chuyền 1 = 2,0, chuyền 2 = 0,8. Câu trả lời tốt nhất?",
"o": [
"\"Chuyền 1 là 2,0. Chuyền 2 là 0,8 do cài đặt lệch tâm; tuần này chúng tôi chỉnh lại tâm và sẽ gửi kết quả nghiên cứu mới.\"",
"\"Trung bình hai chuyền khoảng 1,4, trên mức 1,33 mà quý vị yêu cầu, nên năng lực quá trình đạt yêu cầu chung.\"",
"\"Cpk của chúng tôi là 2,0, quá trình rất ổn định và vượt xa yêu cầu 1,33 của quý vị.\"",
"\"Chúng tôi không đo chỉ số đó, nhưng tỉ lệ lỗi khe hở nắp ở OQC luôn dưới 1%.\""
],
"a": 0,
"e": "Minh bạch theo <b>từng chuyền</b> và đưa ra <b>nguyên nhân + hành động</b>. Lấy trung bình Cpk giữa các chuyền là sai về thống kê và dễ làm mất niềm tin khi Client tự kiểm chứng.",
"w": [
"",
"Trung bình che giấu Line 2 không đạt.",
"Chỉ nói phần tốt, thiếu trung thực.",
"Không đúng."
]
},
{
"q": "Trung bình chuyền 2 là 1,68 mm với σ 0,05. Khoảng cách từ trung bình đến USL tính theo đơn vị sigma là bao nhiêu?",
"o": [
"1,2σ",
"0,12σ",
"6σ",
"2,4σ"
],
"a": 3,
"e": "(1,80 − 1,68) ÷ 0,05 = 0,12 ÷ 0,05 = <b>2,4σ</b>. Cpk = 2,4 ÷ 3 = 0,8, khớp kết quả trước.",
"w": [
"Sai.",
"Đó là khoảng cách tính bằng mm.",
"Sai.",
""
]
},
{
"q": "Hình dạng histogram nào gợi ý bạn nên phân tầng dữ liệu trước khi kết luận?",
"o": [
"Một hình chuông đối xứng duy nhất",
"Hình chuông hẹp nằm đúng mục tiêu",
"Có hai đỉnh trở lên (bimodal/multimodal)",
"Bất kỳ histogram nào có hơn 100 điểm trở lên"
],
"a": 2,
"e": "Nhiều đỉnh = nhiều nguồn. <b>Phân tầng</b> (máy, ca, vật liệu) để tìm nguồn nào lệch.",
"w": [
"Không cần thiết.",
"Quá trình tốt.",
"",
"Số điểm không phải tiêu chí."
]
},
{
"q": "Cpk = 1,33 có giống với \"không có lỗi\" không?",
"o": [
"Có, Cpk từ 1,33 trở lên nghĩa là quá trình bảo đảm 0 lỗi tuyệt đối",
"Có, nếu Client đồng ý coi 1,33 là mức không lỗi trong hợp đồng",
"Không, nó nghĩa là khoảng 1,33% sản phẩm sẽ nằm ngoài giới hạn kỹ thuật trong mỗi lô sản xuất",
"Không; nó nghĩa là tỉ lệ lỗi kỳ vọng rất thấp (khoảng 32 ppm vượt giới hạn gần nhất, tổng khoảng 63 ppm nếu đúng tâm), chứ không phải bằng 0"
],
"a": 3,
"e": "Cpk 1,33 ≈ khoảng cách 4σ tới giới hạn gần nhất → khoảng <b>32 ppm</b> (phần triệu) vượt giới hạn đó; nếu quá trình đúng tâm thì cả 2 phía cộng lại khoảng 63 ppm. Nói với Client bằng ppm giúp họ hình dung rủi ro.",
"w": [
"Không có quá trình nào bảo đảm 0 lỗi tuyệt đối.",
"Không liên quan.",
"Hiểu sai, không phải %.",
""
]
},
{
"q": "Câu nào giải thích Cpk cho một quản lý không chuyên kỹ thuật đúng nhất?",
"o": [
"\"Cpk là chi phí chất lượng trên mỗi kilôgam sản phẩm, gồm chi phí kiểm tra và chi phí làm lại. Dưới 1,33 là tốt.\"",
"\"Cpk là số lỗi trung bình mỗi ngày của chuyền; con số càng cao nghĩa là chuyền càng ít lỗi. Trên 1,33 là tốt.\"",
"\"Cpk cho biết quá trình của chúng ta nằm thoải mái đến mức nào trong giới hạn của khách hàng, xét cả độ trải rộng lẫn vị trí tâm. Trên 1,33 là tốt.\"",
"\"Cpk là một chứng chỉ hiệu chuẩn cho thiết bị đo trên chuyền, cho biết thiết bị còn dùng được bao lâu nữa.\""
],
"a": 2,
"e": "Giải thích cho người không chuyên: \"<b>how comfortably</b> the process fits within limits\". Hình ảnh hay dùng: chiếc xe (process) đi trong gara (spec): xe nhỏ và đỗ giữa thì an toàn. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Cpk tells us how comfortably our process fits within the customer's limits, considering both spread and centering. Above 1.33 is good.</i></span>",
"w": [
"Sai hoàn toàn.",
"Sai định nghĩa.",
"",
"Không liên quan."
]
},
{
"q": "Tổng kết: trình tự hành động đúng cho một đặc tính mới là gì?",
"o": [
"Tính Cpk ngay từ dữ liệu đầu tiên → kiểm tra độ ổn định bằng biểu đồ kiểm soát → thẩm định hệ thống đo",
"Chỉ tính Cp từ 30 mẫu đầu tiên → báo cáo Client → chuyển sang đặc tính khác",
"Thẩm định hệ thống đo → xác nhận ổn định bằng biểu đồ kiểm soát → nghiên cứu năng lực (Cp/Cpk) → cải thiện vị trí tâm/biến động",
"Bỏ qua thẩm định hệ thống đo → tính Cpk → cải thiện vị trí tâm nếu cần"
],
"a": 2,
"e": "Thứ tự chuẩn: <b>MSA → Stability → Capability → Improvement</b>. Mỗi bước là nền cho bước sau. Bài tiếp theo: Control Chart.",
"w": [
"Ngược thứ tự.",
"Thiếu Cpk và các bước nền.",
"",
"Dữ liệu có thể sai."
]
}
]
},
{
"id": "qa2l5",
"module": "qa2",
"no": 5,
"title": "Control Charts & Delivery Control",
"summary": "Phân biệt biến động thông thường và đặc biệt, đọc UCL/LCL, các quy tắc phát hiện bất thường và phản ứng đúng trên chuyền.",
"time": "30 phút",
"sections": [
{
"ic": "📈",
"h": "Control Chart là gì?",
"html": "<p><b>Control chart</b> (biểu đồ kiểm soát, SPC – Statistical Process Control) vẽ dữ liệu theo thời gian với 3 đường:</p>\n<ul>\n<li><b>CL – Center Line:</b> trung bình quá trình.</li>\n<li><b>UCL / LCL – Upper/Lower Control Limit:</b> thường = CL ± 3σ, tính <b>từ dữ liệu của chính quá trình</b>.</li>\n</ul>\n<div class=\"note warn\">⚠️ <b>Control limits ≠ Specification limits.</b> Control limits là \"tiếng nói của quá trình\"; spec limits là \"tiếng nói của khách hàng\". Không bao giờ vẽ spec lên X̄ chart thay cho control limits.</div>\n"
},
{
"ic": "🎲",
"h": "Common cause và Special cause",
"html": "<ul>\n<li><b>Common cause:</b> biến động ngẫu nhiên, vốn có của hệ thống. Quá trình \"in control\". Muốn giảm phải thay đổi hệ thống (management action).</li>\n<li><b>Special (assignable) cause:</b> sự kiện bất thường có thể xác định: dao mòn, vật liệu lô mới, người mới. Quá trình \"out of control\". Phải tìm và loại bỏ ngay (local action).</li>\n</ul>\n<p><b>Tampering</b> (over-adjustment): chỉnh máy liên tục theo từng biến động ngẫu nhiên → làm biến động <i>tăng</i> lên.</p>\n"
},
{
"ic": "🚩",
"h": "Quy tắc phát hiện bất thường (Western Electric / Nelson, rút gọn)",
"html": "<ol class=\"steps\">\n<li>1 điểm nằm ngoài UCL hoặc LCL.</li>\n<li>Run: 7–9 điểm liên tiếp cùng một phía của CL (tuỳ bộ quy tắc, thường dùng 8 hoặc 9).</li>\n<li>Trend: 6–7 điểm liên tiếp cùng tăng hoặc cùng giảm.</li>\n<li>2 trong 3 điểm liên tiếp nằm ngoài vùng 2σ cùng phía.</li>\n</ol>\n<p>Các loại chart phổ biến: <b>X̄–R</b> (dữ liệu đo, nhóm con), <b>I-MR</b> (từng giá trị), <b>p-chart</b> (tỉ lệ lỗi), <b>c-chart</b> (số lỗi).</p>\n"
},
{
"ic": "🛠️",
"h": "Reaction Plan",
"html": "<p>Mỗi control chart cần <b>Out-of-Control Action Plan (OCAP)</b>: khi có tín hiệu thì ai làm gì: dừng/không dừng máy, kiểm tra gì, cách ly sản phẩm từ thời điểm nào, ghi nhận ở đâu. Đây là cầu nối giữa SPC và Delivery Control: phát hiện sớm để không trễ giao hàng vì phải làm lại cả lô.</p>\n"
}
],
"caseStudy": "<p><b>Case: X̄ chart – Heating plate thickness</b> (nhóm con 5 mẫu/giờ; CL = 3,00 mm, UCL = 3,06, LCL = 2,94; Spec 3,00 ± 0,15 mm)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Giờ</th><th class=\"num\">X̄</th><th>Ghi chú</th></tr>\n<tr><td>08–12h</td><td class=\"num\">3,01 · 2,99 · 3,02 · 2,98 · 3,00</td><td>Ngẫu nhiên quanh CL</td></tr>\n<tr><td>13h</td><td class=\"num\">3,08</td><td>Sau khi nạp cuộn thép lô mới</td></tr>\n<tr><td>14–21h</td><td class=\"num\">3,01 · 3,02 · 3,02 · 3,03 · 3,01 · 3,02 · 3,03 · 3,04</td><td>8 điểm liên tiếp trên CL</td></tr>\n</table></div>\n<p class=\"small muted\">p-chart OQC: tỉ lệ lỗi trung bình 1,0%, UCL 2,2%. Hôm qua 1,9%; trưởng ca đề nghị chỉnh lại máy ngay.</p>\n<p class=\"small muted\">Delivery: đơn 20.000 sản phẩm giao ngày 20; năng lực 1.500/ngày; còn 14 ngày sản xuất.</p>\n",
"recap": [
{
"q": "(Ôn bài) Cp = (USL − LSL) ÷ ?",
"o": [
"3σ",
"6σ",
"σ",
"Trung bình"
],
"a": 1,
"e": "Cp = dung sai ÷ <b>6σ</b>.",
"w": [
"Đó là mẫu số của Cpk.",
"",
"Sai.",
"Sai."
]
},
{
"q": "(Ôn bài) Cp = 2,0 và Cpk = 0,8 cho thấy:",
"o": [
"Quá trình hoàn hảo, không cần chỉnh",
"Biến động lớn nhưng đúng tâm",
"Biến động nhỏ nhưng lệch tâm",
"Dụng cụ đo hỏng, cần hiệu chuẩn"
],
"a": 2,
"e": "Lệch tâm → chỉnh về tâm.",
"w": [
"Cpk thấp.",
"Cp cao nghĩa là biến động nhỏ.",
"",
"Không suy ra được."
]
},
{
"q": "(Ôn bài) Ngưỡng Cpk thường được coi là \"có năng lực\" là:",
"o": [
"0,5",
"1,0",
"1,33",
"10"
],
"a": 2,
"e": "<b>≥ 1.33</b>.",
"w": [
"Quá thấp.",
"Biên, chưa an toàn.",
"",
"Quá cao."
]
},
{
"q": "(Ôn bài) Histogram có hai đỉnh gợi ý:",
"o": [
"Dữ liệu trộn từ hai nguồn; cần phân tầng",
"Một quá trình đơn lẻ, ổn định, đúng tâm trong suốt kỳ đo",
"Giới hạn kỹ thuật bị đặt sai, cần sửa",
"Phân phối chuẩn hoàn hảo của quá trình"
],
"a": 0,
"e": "Bimodal → <b>phân tầng</b>.",
"w": [
"",
"Không.",
"Không.",
"Không."
]
},
{
"q": "(Ôn bài) Năng lực quá trình nên được tính:",
"o": [
"Chỉ khi Client đến thăm hoặc yêu cầu",
"Trước khi thu thập dữ liệu, dựa vào thông số máy",
"Sau khi đã xác nhận quá trình ổn định",
"Thay cho hiệu chuẩn thiết bị đo định kỳ"
],
"a": 2,
"e": "Ổn định trước, năng lực sau.",
"w": [
"Không đúng.",
"Không thể.",
"",
"Không thay thế."
]
}
],
"questions": [
{
"q": "Khác biệt cốt lõi giữa giới hạn kiểm soát và giới hạn kỹ thuật là gì?",
"o": [
"Giới hạn kiểm soát tính từ dữ liệu quá trình (tiếng nói quá trình); giới hạn kỹ thuật đến từ yêu cầu của khách hàng/thiết kế (tiếng nói khách hàng)",
"Chúng luôn giống nhau, chỉ khác tên gọi giữa phòng chất lượng và phòng sản xuất",
"Giới hạn kiểm soát do Client đặt ra trong hợp đồng; giới hạn kỹ thuật do công nhân tự điều chỉnh theo ca",
"Giới hạn kỹ thuật được tính bằng trung bình ± 3σ của dữ liệu; giới hạn kiểm soát lấy từ bản vẽ thiết kế"
],
"a": 0,
"e": "Đây là câu hỏi phỏng vấn kinh điển. Nhầm lẫn hai loại giới hạn dẫn tới phản ứng sai: hoặc bỏ qua tín hiệu bất thường, hoặc chỉnh máy vô ích.",
"w": [
"",
"Hoàn toàn khác nguồn gốc.",
"Tính từ dữ liệu.",
"Đó là control limits."
]
},
{
"q": "Lúc 13h, X̄ = 3,08 mm (UCL 3,06) nhưng vẫn trong thông số kỹ thuật (3,15). Điều này nghĩa là gì?",
"o": [
"Một tín hiệu mất kiểm soát (nguyên nhân đặc biệt) cần điều tra, dù chi tiết vẫn đạt thông số",
"Không có gì đáng lo, vì chi tiết vẫn trong thông số kỹ thuật nên cứ tiếp tục chạy",
"Phải đổi thông số kỹ thuật cho khớp với giới hạn kiểm soát mới",
"Biểu đồ bị vẽ sai, cần tính lại giới hạn kiểm soát"
],
"a": 0,
"e": "Điểm vượt UCL = <b>special cause</b>. SPC giúp phát hiện <b>trước khi</b> ra hàng ngoài spec. Manh mối: vừa nạp cuộn thép lô mới. Hành động: kiểm tra độ dày thép lô mới, báo IQC.",
"w": [
"",
"Trong spec nhưng quá trình đã có tín hiệu bất thường.",
"Không liên quan.",
"Chưa có căn cứ."
]
},
{
"q": "Từ 14h đến 21h, 8 điểm liên tiếp nằm trên đường tâm nhưng vẫn trong giới hạn. Điều này cho thấy gì?",
"o": [
"Biến động ngẫu nhiên bình thường, vì các điểm vẫn nằm trong giới hạn kiểm soát",
"Trung bình quá trình đã dịch chuyển (vi phạm quy tắc \"run\"), nhiều khả năng liên quan đến cuộn thép mới",
"Quá trình đang cải thiện dần nhờ công nhân đã quen tay hơn",
"Giới hạn kiểm soát đang quá rộng, cần tính lại cho hẹp hơn"
],
"a": 1,
"e": "Xác suất 8 điểm liên tiếp cùng phía nếu ngẫu nhiên ≈ (1/2)⁸ ≈ 0,4%. Đây là tín hiệu <b>dịch chuyển trung bình</b>. Control chart bắt được thay đổi nhỏ mà kiểm Pass/Fail bỏ qua.",
"w": [
"8 điểm liên tiếp một phía có xác suất rất thấp nếu ngẫu nhiên.",
"",
"Lệch tâm không phải cải tiến.",
"Không suy ra được."
]
},
{
"q": "Hôm qua p-chart ở mức 1,9% (CL 1,0%, UCL 2,2%), và trưởng ca muốn chỉnh máy. Lời khuyên của bạn là gì?",
"o": [
"Chỉnh máy ngay, vì 1,9% đã gần UCL và cao gần gấp đôi đường tâm; chờ thêm sẽ có nhiều lỗi hơn",
"Đổi UCL thành 1,5% để biểu đồ nhạy hơn và công nhân phản ứng sớm hơn với các ngày lỗi cao",
"Dừng chuyền để kiểm tra toàn bộ máy móc, vì tỉ lệ lỗi 1,9% là cao bất thường so với mọi ngày",
"Đừng chỉnh dựa trên một điểm vẫn trong kiểm soát; đó là biến động do nguyên nhân thông thường. Tiếp tục theo dõi các vi phạm quy tắc"
],
"a": 3,
"e": "1,9% &lt; UCL 2,2% và không vi phạm quy tắc nào → <b>common cause</b>. Chỉnh máy lúc này là <b>tampering</b>, làm biến động tăng. Muốn giảm mức 1,0% trung bình thì cần cải tiến hệ thống (PDCA), không phải chỉnh lặt vặt.",
"w": [
"Phản ứng với biến động ngẫu nhiên là tampering.",
"Không được tự ý đổi giới hạn.",
"Không có tín hiệu bất thường.",
""
]
},
{
"q": "\"Chỉnh máy quá mức\" (tampering) là gì?",
"o": [
"Lấy cắp sản phẩm hoặc linh kiện trong ca làm việc",
"Hiệu chuẩn lại dụng cụ đo nhiều lần trong một ca",
"Điều chỉnh một quá trình ổn định theo biến động do nguyên nhân thông thường, khiến biến động tăng lên",
"Ghi dữ liệu vào phiếu kiểm tra khi chưa có số đo thực tế để kịp nộp báo cáo cuối ca"
],
"a": 2,
"e": "Thí nghiệm phễu (funnel experiment) của Deming cho thấy chỉnh liên tục theo từng kết quả có thể làm biến động tăng gấp đôi. <b>Không phản ứng với nhiễu</b>.",
"w": [
"Hiểu sai nghĩa.",
"Không phải tampering.",
"",
"Không phải tampering."
]
},
{
"q": "Ai thường chịu trách nhiệm giảm biến động do nguyên nhân thông thường?",
"o": [
"Công nhân trong ca làm việc, bằng cách chỉnh máy mỗi khi thấy lệch",
"Không ai cả, vì biến động thông thường không thể giảm được",
"Client, vì họ đặt ra yêu cầu kỹ thuật cho sản phẩm",
"Cấp quản lý, thông qua thay đổi hệ thống (thiết bị, vật liệu, phương pháp, đào tạo)"
],
"a": 3,
"e": "Deming ước tính phần lớn vấn đề (khoảng 85–94%) đến từ <b>hệ thống</b> do Management sở hữu. Special cause thì xử lý tại chỗ (local action).",
"w": [
"Operator xử lý special cause; common cause cần thay đổi hệ thống.",
"Có thể giảm bằng cải tiến hệ thống.",
"Không phải trách nhiệm Client.",
""
]
},
{
"q": "Biểu đồ kiểm soát nào phù hợp với dữ liệu tỉ lệ lỗi OQC (số sản phẩm lỗi / số sản phẩm kiểm)?",
"o": [
"Biểu đồ X̄–R",
"Biểu đồ Gantt",
"Biểu đồ I-MR",
"p-chart"
],
"a": 3,
"e": "<b>p-chart</b> cho <b>tỉ lệ</b> sản phẩm lỗi (attribute data). c-chart cho <b>số lỗi</b> trên một đơn vị cố định.",
"w": [
"Dành cho dữ liệu đo liên tục.",
"Không phải control chart.",
"Dành cho dữ liệu đo từng giá trị.",
""
]
},
{
"q": "Độ dày mâm nhiệt được đo theo nhóm 5 chi tiết mỗi giờ. Biểu đồ nào phù hợp nhất?",
"o": [
"Biểu đồ X̄–R",
"p-chart",
"c-chart",
"Biểu đồ tròn theo ca"
],
"a": 0,
"e": "<b>X̄–R</b>: X̄ theo dõi trung bình nhóm con, R theo dõi độ rộng (biến động trong nhóm). Dùng cho dữ liệu đo liên tục có nhóm con.",
"w": [
"",
"Dành cho tỉ lệ lỗi.",
"Dành cho số lỗi đếm được.",
"Không phải control chart."
]
},
{
"q": "UCL và LCL thường được tính như thế nào?",
"o": [
"Đường tâm ± 3 độ lệch chuẩn của đại lượng được vẽ, dựa trên dữ liệu quá trình ổn định",
"Do Client đặt trong hợp đồng dựa trên yêu cầu sử dụng và in sẵn trên biểu đồ",
"Trung bình ± 1σ để phát hiện thay đổi sớm hơn",
"Trung bình ± 10% theo kinh nghiệm của trưởng chuyền"
],
"a": 0,
"e": "<b>±3σ</b> cân bằng giữa báo động giả và bỏ sót tín hiệu. Khoảng 99,73% điểm nằm trong giới hạn nếu quá trình ổn định.",
"w": [
"",
"Đó là spec limits.",
"Quá hẹp, nhiều báo động giả.",
"Không phải phương pháp thống kê."
]
},
{
"q": "Kế hoạch phản ứng khi mất kiểm soát (OCAP) cần quy định những gì?",
"o": [
"Chỉ tên công nhân trực ca và số điện thoại trưởng ca, dán cạnh máy để gọi khi có sự cố",
"Ngân sách hằng năm cho việc sửa chữa máy",
"Ai phản ứng, kiểm tra gì, có dừng máy không, cách ly sản phẩm nghi ngờ thế nào, và ghi nhận sự việc ra sao",
"Chỉ giá trị UCL, LCL và đường tâm của biểu đồ"
],
"a": 2,
"e": "OCAP biến tín hiệu thành <b>hành động chuẩn</b> để không phụ thuộc kinh nghiệm cá nhân. Thiếu OCAP, nhiều chuyền \"có chart treo tường nhưng không ai phản ứng\".",
"w": [
"Không đủ.",
"Không liên quan.",
"",
"Không đủ."
]
},
{
"q": "Sau tín hiệu lúc 13h, những sản phẩm nào bị nghi ngờ và cần kiểm tra?",
"o": [
"Không sản phẩm nào, vì các chi tiết vẫn nằm trong thông số kỹ thuật",
"Mọi sản phẩm làm ra trong năm nay trên chuyền ép này",
"Sản phẩm làm ra từ nhóm mẫu trong kiểm soát gần nhất (12h) cho đến khi nguyên nhân được khắc phục",
"Chỉ 5 chi tiết trong nhóm mẫu lúc 13h đã đo vượt UCL"
],
"a": 2,
"e": "Giống nguyên tắc ở bài Calibration: phạm vi nghi ngờ tính từ <b>điểm tốt gần nhất</b>. Kiểm tra 100% hoặc lấy mẫu tăng cường theo OCAP.",
"w": [
"Chưa chắc tất cả trong spec.",
"Quá rộng.",
"",
"Quá hẹp."
]
},
{
"q": "Cuộn thép mới đã được xác nhận là nguyên nhân đặc biệt. Hành động lâu dài tốt nhất là gì?",
"o": [
"Tiếp tục chỉnh máy ép mỗi giờ theo độ dày đo được để giữ đường tâm",
"Nới rộng giới hạn kiểm soát để không còn báo động khi đổi cuộn thép",
"Phản hồi cho IQC và nhà cung cấp: thêm kiểm độ dày cuộn thép vào kiểm tra đầu vào và gửi SCAR; điều chỉnh thông số máy ép theo từng cuộn nếu có căn cứ",
"Bỏ qua, vì các chi tiết vẫn nằm trong thông số kỹ thuật của khách hàng và chưa có khiếu nại nào"
],
"a": 2,
"e": "Kết nối hệ thống: <b>SPC phát hiện → IQC chặn → nhà cung cấp khắc phục</b>. Đây là cách các công cụ Mô-đun 2 liên kết thành một hệ thống kiểm soát vận hành.",
"w": [
"Đối phó, không loại nguyên nhân.",
"Che giấu tín hiệu.",
"",
"Bỏ qua rủi ro tiếp diễn."
]
},
{
"q": "Một quá trình có thể \"trong kiểm soát\" nhưng không \"có năng lực\" không?",
"o": [
"Không, trong kiểm soát luôn có nghĩa là có năng lực, vì quá trình đã ổn định và dự báo được",
"Có: ổn định và dự báo được, nhưng liên tục tạo ra quá nhiều sản phẩm ngoài thông số",
"Không, có năng lực luôn có nghĩa là trong kiểm soát, nên hai khái niệm là một",
"Chỉ đúng với p-chart, còn với biểu đồ X̄–R thì không thể xảy ra"
],
"a": 1,
"e": "Ổn định (in control) = <b>dự báo được</b>. Năng lực (capable) = <b>đạt yêu cầu</b>. Quá trình ổn định với Cpk 0,8 thì \"ổn định sản xuất lỗi\". Cần cải tiến hệ thống.",
"w": [
"Ổn định không có nghĩa là đạt yêu cầu.",
"",
"Không đúng chiều nào cả.",
"Không phụ thuộc loại chart."
]
},
{
"q": "Kiểm soát giao hàng: đơn hàng 20.000 sản phẩm, năng lực 1.500/ngày, còn 14 ngày sản xuất. Kế hoạch có khả thi nếu không hao hụt?",
"o": [
"Có, sản xuất được 21.000 sản phẩm, dư 1.000 (5%)",
"Không, năng lực chỉ khoảng 15.000 sản phẩm",
"Có, sản xuất được 30.000, dư 10.000 sản phẩm để dự phòng",
"Không tính được vì thiếu dữ liệu hao hụt"
],
"a": 0,
"e": "1.500 × 14 = <b>21.000</b> ≥ 20.000 → khả thi, dư <b>1.000</b> (5%). Nhưng biên an toàn mỏng: chỉ cần FPY giảm hoặc 1 ngày dừng máy là rủi ro trễ hàng.",
"w": [
"",
"1.500 × 14 = 21.000.",
"Tính sai.",
"Đủ dữ liệu để tính."
]
},
{
"q": "Nếu tỉ lệ đạt ngay lần đầu giảm xuống 93% và hàng lỗi không kịp làm lại, có thể giao bao nhiêu sản phẩm đạt?",
"o": [
"21.000, dư 1.000 so với đơn hàng, vẫn đủ giao đúng hạn",
"Khoảng 14.000, thiếu 6.000",
"Đúng 20.000, vừa đủ đơn hàng",
"Khoảng 19.530, thiếu so với đơn 20.000"
],
"a": 3,
"e": "21.000 × 0,93 = <b>19.530</b> → thiếu 470 sản phẩm. Đây là lý do <b>chất lượng ảnh hưởng trực tiếp đến giao hàng</b>: phát hiện sớm bằng SPC giúp bảo vệ cả On-Time Delivery.",
"w": [
"Quên trừ lỗi.",
"Sai.",
"Không đúng.",
""
]
},
{
"q": "Với rủi ro giao hàng này, bạn nên trao đổi gì với Client?",
"o": [
"Cảnh báo sớm kèm rủi ro, kế hoạch khôi phục (ví dụ tăng ca thứ Bảy, hành động cải thiện FPY) và mức độ tự tin giao đúng hạn",
"Không nói gì cho đến ngày giao, vì có thể xưởng vẫn kịp nếu mọi việc thuận lợi trong 2 tuần tới",
"Hứa giao đúng hạn 100% để giữ niềm tin, rồi nội bộ tự tìm cách tăng sản lượng sau",
"Đề nghị Client chấp nhận một phần hàng lỗi nhẹ để đủ số lượng 20.000 đúng hạn"
],
"a": 0,
"e": "<b>Early warning</b> là nguyên tắc vàng khi làm với Client quốc tế: <i>\"No surprises.\"</i> Đưa rủi ro + kế hoạch khôi phục + mức độ tự tin.",
"w": [
"",
"Quá muộn để Client điều chỉnh.",
"Hứa không có cơ sở.",
"Không chấp nhận được."
]
},
{
"q": "Dạng biểu đồ nào cho thấy xu hướng (ví dụ dao cụ bị mòn)?",
"o": [
"Các điểm phân tán ngẫu nhiên quanh đường tâm",
"6–7 điểm liên tiếp tăng dần hoặc giảm dần",
"Một điểm gần đường tâm",
"Các điểm lên xuống xen kẽ"
],
"a": 1,
"e": "<b>Trend</b> là dấu hiệu mòn dụng cụ, nhiệt tăng dần, hoá chất cạn dần. Phát hiện sớm giúp thay dao/chỉnh <b>trước</b> khi vượt spec.",
"w": [
"Đó là bình thường.",
"",
"Không có tín hiệu.",
"Đó là mẫu khác (có thể do 2 nguồn luân phiên)."
]
},
{
"q": "Một quản lý đề nghị thay giới hạn kiểm soát bằng giới hạn kỹ thuật trên biểu đồ X̄ \"để công nhân chỉ phản ứng với lỗi thật\". Vấn đề là gì?",
"o": [
"Không vấn đề gì, biểu đồ đơn giản hơn và công nhân chỉ phải dừng máy khi thật sự có lỗi",
"Công nhân thích có nhiều báo động hơn để yên tâm, nên đổi như vậy sẽ làm họ mất động lực và sự tập trung",
"Giới hạn kỹ thuật quá hẹp nên biểu đồ sẽ báo động liên tục và làm chậm chuyền",
"Tín hiệu sẽ đến quá muộn; giá trị X̄ của nhóm mẫu hẹp hơn giá trị đơn lẻ, nên nhiều sự dịch chuyển sẽ bị bỏ sót cho đến khi đã có lỗi"
],
"a": 3,
"e": "Mục đích SPC là <b>phòng ngừa</b>: phản ứng khi quá trình thay đổi, trước khi tạo lỗi. Hơn nữa X̄ là trung bình nhóm, biến động nhỏ hơn giá trị đơn lẻ, nên so với spec là sai về thống kê.",
"w": [
"Mất khả năng phát hiện sớm.",
"Không liên quan.",
"Thường rộng hơn control limits của X̄.",
""
]
},
{
"q": "Câu nào báo cáo kết quả SPC hôm nay tốt nhất?",
"o": [
"\"Mọi chi tiết hôm nay đều nằm trong thông số kỹ thuật, không có vấn đề gì về chất lượng. Một vài điểm trên biểu đồ vượt UCL nhưng không ảnh hưởng đến khách hàng nên không cần xử lý.\"",
"\"Biểu đồ độ dày báo đỏ lúc 13h nên chúng tôi đã dừng mọi chuyền ép để kiểm tra toàn bộ máy móc. Sản xuất sẽ chạy lại khi có kết quả kiểm tra, dự kiến trong 2–3 ngày tới.\"",
"\"Biểu đồ độ dày có tín hiệu nguyên nhân đặc biệt lúc 13h sau khi nạp cuộn thép mới, tiếp theo là sự dịch chuyển kéo dài trên đường tâm. Chi tiết vẫn đạt thông số; các lô nghi ngờ đang được giữ lại để xác minh và đã gửi SCAR.\"",
"\"Công nhân ca chiều đã chỉnh máy sai sau giờ nghỉ trưa, làm độ dày tăng. Chúng tôi đã nhắc nhở ca chiều và sẽ đào tạo lại cách chỉnh máy trong tuần này để tránh lặp lại.\""
],
"a": 2,
"e": "Báo cáo SPC chuẩn: <b>tín hiệu → nguyên nhân khả dĩ → tình trạng sản phẩm → hành động khoanh vùng → hành động với nguồn gốc</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>The thickness chart showed a special-cause signal at 13h after a new steel coil was loaded, followed by a sustained shift above center. Parts remain in spec; suspect lots are on hold for verification and a SCAR has been issued.</i></span>",
"w": [
"Bỏ qua tín hiệu bất thường.",
"Thiếu thông tin và có thể phản ứng quá mức.",
"",
"Quy kết sai, nguyên nhân là vật liệu."
]
},
{
"q": "Tổng kết Mô-đun 2: các công cụ vận hành kết nối với nhau như thế nào?",
"o": [
"Chúng độc lập và mỗi phòng ban dùng riêng: QC dùng kiểm tra, lab dùng hiệu chuẩn, kỹ sư dùng biểu đồ, không cần kết nối với nhau vì mỗi công cụ đã đủ để ra quyết định trong phạm vi của nó",
"Biểu đồ kiểm soát thay thế hoàn toàn việc kiểm tra: khi mọi đặc tính đều có SPC thì bỏ được IQC, IPQC và OQC, còn hiệu chuẩn và phiếu kiểm tra chỉ cần làm mỗi năm một lần",
"Chỉ OQC là quan trọng với Client vì đó là bằng chứng cuối cùng; các công cụ khác chỉ phục vụ nội bộ nhà máy nên có thể dùng khi có thời gian, miễn OQC lấy mẫu đúng AQL",
"IQC/IPQC/OQC kiểm soát dòng chảy, hiệu chuẩn giúp dữ liệu đáng tin, phiếu kiểm tra thu thập dữ liệu, histogram và Cpk đánh giá năng lực, còn biểu đồ kiểm soát phát hiện thay đổi sớm để bảo vệ chất lượng và tiến độ giao hàng"
],
"a": 3,
"e": "Đây là \"hệ thống kiểm soát vận hành\" của Project Lotus. Mô-đun 3 sẽ dùng dữ liệu từ các công cụ này để <b>tìm nguyên nhân gốc</b> và <b>phòng ngừa rủi ro</b>.",
"w": [
"Chúng liên kết chặt.",
"Bổ sung, không thay thế hoàn toàn.",
"Client quan tâm cả hệ thống.",
""
]
}
]
},
{
"id": "qa3l1",
"module": "qa3",
"no": 1,
"title": "Problem Definition, Containment & 8D",
"summary": "Viết Problem Statement bằng 5W2H, khoanh vùng (containment) trước khi tìm nguyên nhân, phân biệt Correction và Corrective Action, khung 8D.",
"time": "25 phút",
"sections": [
{
"ic": "🎯",
"h": "Định nghĩa vấn đề đúng = giải được một nửa",
"html": "<p>Một <b>Problem Statement</b> tốt mô tả <b>sự việc</b> (fact), không chứa nguyên nhân giả định hay giải pháp. Dùng <b>5W2H</b>:</p>\n<ul>\n<li><b>What:</b> lỗi gì, trên sản phẩm nào?</li>\n<li><b>Where:</b> phát hiện ở đâu (khách hàng, OQC, chuyền nào)?</li>\n<li><b>When:</b> từ khi nào, lô nào?</li>\n<li><b>Who:</b> ai phát hiện, ai bị ảnh hưởng?</li>\n<li><b>Why it matters:</b> tác động (an toàn, chi phí, khách hàng).</li>\n<li><b>How:</b> lỗi biểu hiện như thế nào, phát hiện bằng cách nào?</li>\n<li><b>How many:</b> bao nhiêu, tỉ lệ, xu hướng?</li>\n</ul>\n<p>❌ <i>\"Operators are careless with heating plates.\"</i> (chứa nguyên nhân giả định)<br>✅ <i>\"Since 3 Nov, 46 RC-500 units from lots 2411–2414 were returned with error E3 (no heating) after 2–6 weeks of use, 0.9% of shipped units, vs 0.1% historical.\"</i></p>\n"
},
{
"ic": "🛡️",
"h": "Containment: bảo vệ khách hàng trước",
"html": "<p><b>Containment</b> (khoanh vùng) là hành động <b>tạm thời, ngay lập tức</b> để chặn lỗi tới khách hàng trong khi chưa biết nguyên nhân: hold hàng tồn kho, kiểm 100%, sort tại kho khách, đổi hàng.</p>\n<ul>\n<li><b>Correction:</b> sửa sự việc đã xảy ra (sửa/đổi sản phẩm lỗi).</li>\n<li><b>Corrective action:</b> loại bỏ <b>nguyên nhân gốc</b> để không tái diễn.</li>\n<li><b>Preventive action:</b> loại bỏ nguyên nhân <b>tiềm ẩn</b> trước khi lỗi xảy ra (nhân rộng sang sản phẩm/chuyền tương tự).</li>\n</ul>\n"
},
{
"ic": "🔢",
"h": "Khung 8D (Eight Disciplines)",
"html": "<ol class=\"steps\">\n<li><b>D1 – Team:</b> lập nhóm liên chức năng.</li>\n<li><b>D2 – Problem description:</b> 5W2H, is/is-not.</li>\n<li><b>D3 – Containment:</b> hành động tạm thời bảo vệ khách hàng.</li>\n<li><b>D4 – Root cause:</b> cả nguyên nhân <i>xảy ra</i> (occurrence) và nguyên nhân <i>lọt lưới</i> (escape/non-detection).</li>\n<li><b>D5 – Permanent corrective actions:</b> chọn và xác minh giải pháp.</li>\n<li><b>D6 – Implement &amp; validate:</b> triển khai, chứng minh hiệu quả bằng dữ liệu.</li>\n<li><b>D7 – Prevent recurrence:</b> cập nhật SOP, FMEA, nhân rộng (lessons learned).</li>\n<li><b>D8 – Recognize the team:</b> ghi nhận và đóng.</li>\n</ol>\n"
},
{
"ic": "🔍",
"h": "Is / Is-Not Analysis",
"html": "<p>So sánh nơi lỗi <b>có</b> và <b>không có</b> để thu hẹp: lỗi ở model RC-500 nhưng không ở RC-300; ở lô 2411–2414 nhưng không ở lô 2410; ở khách miền Bắc nhưng không ở miền Nam... Khác biệt giữa \"is\" và \"is-not\" thường chỉ thẳng đến nguyên nhân.</p>\n"
}
],
"caseStudy": "<p><b>Case: Field Complaint \"E3 – No Heating\".</b> Client châu Âu gửi email khẩn ngày 20/11:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Thông tin</th><th>Dữ liệu</th></tr>\n<tr><td>Số máy trả về lỗi E3</td><td>46 (trên 5.100 máy đã bán từ lô 2411–2414)</td></tr>\n<tr><td>Thời điểm hỏng</td><td>Sau 2–6 tuần sử dụng</td></tr>\n<tr><td>Lô 2401–2410</td><td>Tỉ lệ E3 0,1% (bình thường)</td></tr>\n<tr><td>Model RC-300 (cùng nhà máy)</td><td>Không có lỗi E3 tăng</td></tr>\n<tr><td>Thay đổi gần đây</td><td>Lô 2411 bắt đầu dùng thermal fuse từ nhà cung cấp mới B</td></tr>\n<tr><td>Tồn kho</td><td>2.400 máy lô 2413–2414 tại kho nhà máy; 1.800 máy tại kho Client</td></tr>\n</table></div>\n",
"recap": [
{
"q": "(Ôn bài) Giới hạn kiểm soát (control limits) được tính từ:",
"o": [
"Yêu cầu của khách hàng (tiếng nói của khách hàng) trong hợp đồng",
"Dữ liệu của chính quy trình (tiếng nói của quy trình)",
"Mục tiêu do quản lý đặt ra cho từng ca",
"Chứng chỉ chất lượng của nhà cung cấp"
],
"a": 1,
"e": "Control limits = <b>voice of the process</b>.",
"w": [
"Đó là spec limits.",
"",
"Không đúng.",
"Không đúng."
]
},
{
"q": "(Ôn bài) Phản ứng với biến động do nguyên nhân thông thường (common cause) bằng cách chỉnh máy được gọi là:",
"o": [
"Hiệu chuẩn (Calibration)",
"Khoanh vùng (Containment)",
"Can thiệp quá mức (Tampering)",
"Phân tầng dữ liệu (Stratification)"
],
"a": 2,
"e": "<b>Tampering</b> làm biến động tăng.",
"w": [
"Không đúng.",
"Không đúng.",
"",
"Không đúng."
]
},
{
"q": "(Ôn bài) 8 điểm liên tiếp nằm trên đường trung tâm cho thấy:",
"o": [
"Giá trị trung bình của quy trình đã dịch chuyển (shift)",
"Nhiễu ngẫu nhiên bình thường của quy trình",
"Một sự cải tiến nhờ công nhân quen tay",
"Dụng cụ đo đã đến hạn hiệu chuẩn lại"
],
"a": 0,
"e": "Vi phạm quy tắc <b>run</b> → trung bình đã dịch chuyển.",
"w": [
"",
"Xác suất rất thấp.",
"Không suy ra được.",
"Không liên quan."
]
},
{
"q": "(Ôn bài) Để theo dõi tỷ lệ sản phẩm lỗi, nên dùng:",
"o": [
"Biểu đồ p (p-chart)",
"Biểu đồ X̄–R",
"Biểu đồ tần suất (Histogram)",
"Biểu đồ phân tán (Scatter)"
],
"a": 0,
"e": "<b>p-chart</b> cho tỉ lệ lỗi.",
"w": [
"",
"Dữ liệu đo.",
"Không theo thời gian.",
"Quan hệ 2 biến."
]
},
{
"q": "(Ôn bài) Một quy trình có thể ổn định (in control) nhưng chưa đủ năng lực (not capable):",
"o": [
"Đúng",
"Sai",
"Chỉ đúng với dữ liệu thuộc tính",
"Chỉ đúng nếu Cp &gt; 2"
],
"a": 0,
"e": "Ổn định ≠ đạt yêu cầu.",
"w": [
"",
"Ổn định chưa chắc đạt yêu cầu.",
"Không phụ thuộc loại dữ liệu.",
"Không đúng."
]
}
],
"questions": [
{
"q": "Đâu là mô tả vấn đề (Problem Statement) tốt nhất cho lỗi E3?",
"o": [
"\"Nhà cung cấp B giao cầu chì kém chất lượng cho các lô 2411–2414, khiến nhiều nồi RC-500 bị lỗi E3 không nóng sau vài tuần sử dụng.\"",
"\"Khách hàng đang dùng nồi sai cách, nấu liên tục nhiều giờ nên nồi RC-500 báo lỗi E3 sau 2–6 tuần, cần hướng dẫn lại người dùng.\"",
"\"Dạo này chất lượng nồi RC-500 kém hẳn, khách trả về rất nhiều vì lỗi E3 không nóng, cần xử lý gấp trước Tết.\"",
"\"Từ ngày 3/11, 46 trên 5.100 nồi RC-500 thuộc lô 2411–2414 (0,9%) bị trả về với lỗi E3 không nóng sau 2–6 tuần sử dụng, so với 0,1% ở các lô 2401–2410.\""
],
"a": 3,
"e": "Problem statement tốt = <b>sự việc đo được</b>: sản phẩm, lỗi, phạm vi lô, thời điểm, số lượng, so sánh với mức bình thường. <b>Không</b> chứa nguyên nhân hay giải pháp, để nhóm không bị \"đóng khung\" tư duy.",
"w": [
"Chứa nguyên nhân giả định chưa được chứng minh.",
"Đổ lỗi không có dữ liệu.",
"Mơ hồ, không có số liệu.",
""
]
},
{
"q": "Tỷ lệ lỗi E3 của các lô 2411–2414 là bao nhiêu?",
"o": [
"Khoảng 0,1%",
"Khoảng 9%",
"Khoảng 4,6%",
"Khoảng 0,9%"
],
"a": 3,
"e": "46 ÷ 5.100 ≈ <b>0,9%</b>, gấp 9 lần mức bình thường 0,1%.",
"w": [
"Đó là mức lịch sử.",
"Sai.",
"Sai.",
""
]
},
{
"q": "Việc gì cần làm TRƯỚC khi phân tích nguyên nhân gốc rễ?",
"o": [
"Viết báo cáo 8D cuối cùng gửi khách hàng để cho thấy công ty phản ứng nhanh, rồi bổ sung số liệu sau",
"Khoanh vùng (Containment): giữ lại 2.400 sản phẩm tại nhà máy và thống nhất với khách hàng để cách ly, sàng lọc 1.800 sản phẩm trong kho của họ",
"Đổi nhà cung cấp cầu chì ngay lập tức, vì lỗi E3 nhiều khả năng đến từ linh kiện mua ngoài",
"Chờ thêm khiếu nại trong vài tuần để có đủ dữ liệu, tránh hành động vội khi chưa rõ nguyên nhân"
],
"a": 1,
"e": "<b>D3 Containment</b> bảo vệ khách hàng ngay, trong khi điều tra. Nguyên tắc: <i>\"Stop the bleeding first.\"</i> Lưu ý containment phải bao trùm mọi vị trí có hàng nghi ngờ: nhà máy, đang vận chuyển, kho Client.",
"w": [
"Chưa có dữ liệu.",
"",
"Chưa chứng minh nguyên nhân.",
"Để lỗi tiếp tục tới khách."
]
},
{
"q": "Đổi 46 sản phẩm bị trả về bằng sản phẩm mới là:",
"o": [
"Hành động khắc phục (Corrective Action)",
"Khắc phục tức thời (Correction)",
"Hành động phòng ngừa (Preventive Action)",
"Nguyên nhân gốc rễ (Root cause)"
],
"a": 1,
"e": "<b>Correction</b> = xử lý hậu quả đã xảy ra. Cần thiết cho khách hàng, nhưng không ngăn lỗi tái diễn.",
"w": [
"Corrective action loại bỏ nguyên nhân gốc.",
"",
"Preventive action xử lý nguyên nhân tiềm ẩn.",
"Không phải hành động."
]
},
{
"q": "Nếu phân tích chứng minh cầu chì của nhà cung cấp B ngắt sớm, đâu là hành động khắc phục (Corrective Action)?",
"o": [
"Đổi nồi mới cho tất cả khách hàng đã khiếu nại lỗi E3 trong lô 2411–2414 và kiểm tra lại toàn bộ hàng tồn",
"Gửi thư xin lỗi khách hàng kèm phiếu giảm giá cho lần mua sau",
"Yêu cầu nhà cung cấp B sửa thông số/quy trình làm cầu chì và xác nhận bằng kiểm tra đầu vào trước khi dùng lại",
"Giữ toàn bộ hàng tồn kho của các lô nghi ngờ lại tại nhà máy"
],
"a": 2,
"e": "<b>Corrective action</b> tấn công <b>nguyên nhân gốc</b>. Phải được xác minh hiệu quả (D6) bằng dữ liệu, không chỉ \"đã gửi yêu cầu\".",
"w": [
"Đó là correction.",
"Cần thiết nhưng không phải corrective action.",
"",
"Đó là containment."
]
},
{
"q": "Áp dụng cùng cách kiểm tra cầu chì cho dòng RC-300 (năm sau có thể dùng nhà cung cấp B) là ví dụ của:",
"o": [
"Khắc phục tức thời (Correction) cho dòng RC-300 năm sau",
"Khoanh vùng (Containment) cho sản phẩm tương tự",
"Nguyên nhân gốc rễ (Root cause) của lỗi E3",
"Hành động phòng ngừa (nhân rộng theo chiều ngang)"
],
"a": 3,
"e": "<b>Preventive action</b> / <b>horizontal deployment</b> (yokoten): nhân rộng bài học sang sản phẩm, chuyền tương tự <b>trước khi</b> lỗi xảy ra ở đó. Đây là D7 trong 8D.",
"w": [
"Không sửa lỗi đã xảy ra.",
"Không phải hành động tạm thời.",
"Không phải hành động.",
""
]
},
{
"q": "So sánh \"Là / Không phải là\" (Is / Is-Not) nào chỉ rõ nhất về loại cầu chì mới?",
"o": [
"Là: hàng bán ở châu Âu / Không phải: hàng bán ở châu Á và các thị trường khác",
"Là: lô 2411–2414 (cầu chì nhà cung cấp B) / Không phải: lô 2401–2410 (cầu chì cũ) và dòng RC-300",
"Là: nồi dùng vào ngày thường / Không phải: nồi dùng vào cuối tuần, ngày lễ",
"Là: nồi màu đỏ / Không phải: nồi màu trắng, cùng dòng RC-500 và cùng tháng"
],
"a": 1,
"e": "Ranh giới \"is / is-not\" trùng khớp với <b>thời điểm thay đổi nhà cung cấp</b>: đó là manh mối mạnh. Tuy nhiên vẫn phải <b>kiểm chứng</b> (phân tích fuse hỏng, test so sánh) trước khi kết luận.",
"w": [
"Có thể do môi trường, không chỉ ra rõ linh kiện.",
"",
"Không liên quan thời điểm sản xuất.",
"Không có dữ liệu."
]
},
{
"q": "Vì sao 8D yêu cầu hai nguyên nhân gốc ở bước D4: nguyên nhân phát sinh (occurrence) VÀ nguyên nhân lọt lỗi (escape)?",
"o": [
"Vì phải sửa cả lý do lỗi được tạo ra lẫn lý do các bước kiểm soát không phát hiện được lỗi trước khi giao hàng",
"Để tăng gấp đôi hồ sơ, giúp báo cáo 8D trông đầy đủ và thuyết phục khách hàng hơn",
"Vì ISO 9001 cấm báo cáo chỉ có một nguyên nhân gốc cho mỗi sự không phù hợp",
"Vì khách hàng trả phí xử lý khiếu nại theo số nguyên nhân gốc được tìm ra"
],
"a": 0,
"e": "<b>Occurrence root cause:</b> vì sao fuse ngắt sớm. <b>Escape root cause:</b> vì sao IQC/OQC không phát hiện (ví dụ không test nhiệt độ ngắt của fuse lô mới). Chỉ sửa một nửa thì lỗi tương tự sẽ lại lọt.",
"w": [
"",
"Không phải mục đích.",
"Không phải lý do.",
"Không liên quan."
]
},
{
"q": "Đội D1 nên gồm những ai?",
"o": [
"Chỉ Trưởng nhóm Chất lượng, để bảo đảm một đầu mối duy nhất chịu trách nhiệm và ra quyết định nhanh",
"Chỉ lãnh đạo cấp cao của các phòng ban, vì 8D cần người có thẩm quyền quyết định",
"Chỉ đại diện nhà cung cấp B, vì cầu chì là linh kiện của họ nên họ hiểu rõ nhất",
"Một đội liên phòng ban: chất lượng, kỹ thuật thiết kế, mua hàng/chất lượng nhà cung cấp, sản xuất, và một người bảo trợ có thẩm quyền"
],
"a": 3,
"e": "<b>Cross-functional team</b> + <b>champion/sponsor</b> có quyền phân bổ nguồn lực. Mỗi người mang một mảnh dữ liệu: purchasing biết thay đổi nhà cung cấp, kỹ thuật biết đặc tính fuse.",
"w": [
"Thiếu kiến thức thiết kế, mua hàng, sản xuất.",
"Thiếu người hiểu chi tiết kỹ thuật.",
"Thiếu góc nhìn nội bộ.",
""
]
},
{
"q": "Khách hàng yêu cầu phản hồi ban đầu trong 24 giờ. Phản hồi đó nên có gì?",
"o": [
"Toàn bộ nguyên nhân gốc đã được kiểm chứng và giải pháp lâu dài, kèm ngày áp dụng cho mọi lô hàng",
"Một lời xin lỗi chân thành và cam kết sẽ xử lý vấn đề sớm nhất có thể",
"Xác nhận vấn đề, thành phần đội xử lý, các biện pháp khoanh vùng kèm số lượng và vị trí, và mốc thời gian có nguyên nhân gốc",
"Đề nghị khách tạm ngừng gửi khiếu nại mới cho đến khi đội có kết luận"
],
"a": 2,
"e": "Thông lệ quốc tế: <b>24h</b> cho D1–D3 (containment), <b>khoảng 10 ngày</b> cho D4–D5, <b>30–60 ngày</b> để đóng 8D (tuỳ Client). Phản hồi nhanh, rõ ràng giữ niềm tin.",
"w": [
"Thường chưa thể có trong 24h.",
"Thiếu hành động.",
"",
"Không chuyên nghiệp."
]
},
{
"q": "Câu nào là phản hồi ban đầu chuyên nghiệp nhất?",
"o": [
"\"Chúng tôi đã nhận được thông tin về lỗi E3 và rất coi trọng vấn đề này. Đội kỹ thuật sẽ kiểm tra kỹ lưỡng và phản hồi lại quý vị sau khi có đầy đủ kết quả phân tích nguyên nhân.\"",
"\"Chúng tôi xác nhận lỗi E3 trên các lô 2411–2414. Một đội liên phòng ban đã được phân công. 2.400 sản phẩm đang bị giữ tại nhà máy, và chúng tôi đề xuất sàng lọc 1.800 sản phẩm tại kho của quý công ty từ ngày mai. Kết quả phân tích nguyên nhân gốc sẽ được gửi trước 30/11.\"",
"\"Qua kiểm tra sơ bộ, đây là lỗi cầu chì của nhà cung cấp B, không phải lỗi lắp ráp của chúng tôi. Chúng tôi đã yêu cầu nhà cung cấp B làm việc trực tiếp với quý vị để xử lý các sản phẩm bị ảnh hưởng.\"",
"\"Chỉ có 46 trên hơn 5.000 sản phẩm bị lỗi, tức dưới 1%, nằm trong mức chấp nhận thông thường của ngành. Chúng tôi sẽ đổi mới cho các khách hàng khiếu nại và tiếp tục theo dõi.\""
],
"a": 1,
"e": "Cấu trúc: <b>acknowledge → team → containment (số lượng, vị trí) → timeline</b>. Với Client, nhà cung cấp của bạn là trách nhiệm của bạn. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>We acknowledge the E3 issue on lots 2411–2414. A cross-functional team is assigned. 2,400 units are on hold at our plant, and we propose screening the 1,800 units at your warehouse from tomorrow. Root cause analysis will be shared by 30 Nov.</i></span>",
"w": [
"Không có hành động cụ thể.",
"",
"Đổ lỗi, Client chỉ làm việc với bạn.",
"Coi nhẹ vấn đề của Client."
]
},
{
"q": "Rủi ro của việc nhảy ngay đến \"đổi nhà cung cấp\" mà không phân tích là gì?",
"o": [
"Không có rủi ro, như vậy là quyết đoán và cho khách hàng thấy công ty hành động nhanh",
"Khách hàng sẽ không hài lòng vì họ thích công ty đổi nhà cung cấp ngay lập tức hơn",
"Không có rủi ro, vì lỗi linh kiện mua ngoài luôn do nhà cung cấp gây ra",
"Nếu nguyên nhân thật nằm ở chỗ khác (ví dụ quy trình lắp ráp hay biên độ thiết kế), vấn đề vẫn tiếp diễn và tốn tiền vô ích"
],
"a": 3,
"e": "\"Jumping to conclusions\" là lỗi phổ biến nhất trong giải quyết vấn đề. Có thể fuse tốt nhưng chuyền lắp ép quá lực làm hỏng nó. Phải <b>kiểm chứng</b> nguyên nhân.",
"w": [
"Quyết đoán nhưng có thể sai.",
"Client muốn vấn đề thật sự được giải quyết.",
"Không phải lúc nào cũng vậy.",
""
]
},
{
"q": "Các biện pháp khoanh vùng (Containment) cần:",
"o": [
"Mang tính lâu dài và không bao giờ gỡ bỏ, kể cả khi đã có hành động khắc phục",
"Chỉ áp dụng trong nhà máy, vì hàng đã giao thuộc trách nhiệm của khách hàng",
"Làm ngay, bảo vệ khách hàng hiệu quả, và giữ nguyên cho đến khi hành động khắc phục lâu dài được xác nhận",
"Không bắt buộc, chỉ làm khi khách hàng yêu cầu bằng văn bản"
],
"a": 2,
"e": "Containment thường tốn kém (kiểm 100%, sort), nên chỉ gỡ khi <b>D6 chứng minh</b> giải pháp lâu dài hiệu quả.",
"w": [
"Containment là tạm thời, thường tốn kém.",
"Phải bao trùm cả hàng đã giao.",
"",
"Bắt buộc khi có rủi ro tới khách."
]
},
{
"q": "Dữ liệu nào giúp xác nhận việc khoanh vùng có hiệu quả?",
"o": [
"Số cuộc họp đã tổ chức và số người tham gia của các phòng ban liên quan",
"Thư xin lỗi và cam kết cải tiến của nhà cung cấp B gửi cho LotusHome",
"Kết quả sàng lọc (số sản phẩm đã kiểm, số lỗi) và số hàng bị trả về mới từ các lô giao sau khi khoanh vùng",
"Số email đã gửi cho khách hàng và thời gian phản hồi trung bình"
],
"a": 2,
"e": "Containment hiệu quả khi <b>không còn lỗi mới tới khách</b> từ hàng đã qua sàng lọc. Theo dõi số liệu sàng lọc giúp ước tính tỉ lệ lỗi thật.",
"w": [
"Không đo hiệu quả.",
"Không phải dữ liệu.",
"",
"Không đo hiệu quả."
]
},
{
"q": "Sàng lọc 2.400 sản phẩm phát hiện 21 cái có cầu chì ngắt dưới thông số. Tỷ lệ lỗi trong mẫu này là bao nhiêu?",
"o": [
"Khoảng 0,21%",
"Khoảng 0,88%",
"Khoảng 2,1%",
"Khoảng 8,8%"
],
"a": 1,
"e": "21 ÷ 2.400 ≈ <b>0,88%</b>, khớp với tỉ lệ trả về từ thị trường (0,9%). Hai nguồn dữ liệu độc lập cùng chỉ một hướng → tăng độ tin cậy cho giả thuyết fuse.",
"w": [
"Sai.",
"",
"Sai.",
"Sai."
]
},
{
"q": "Trong 8D, khi nào đội cần cập nhật FMEA và các SOP?",
"o": [
"D7 – Ngăn tái diễn",
"D3 – Khoanh vùng tạm thời",
"D1 – Lập đội xử lý",
"Không bao giờ, FMEA chỉ lập một lần"
],
"a": 0,
"e": "<b>D7</b> \"khoá\" bài học vào hệ thống: FMEA, control plan, SOP, tiêu chí IQC, quy trình phê duyệt nhà cung cấp mới. Không có D7, tổ chức sẽ lặp lại lỗi tương tự với linh kiện khác.",
"w": [
"",
"Containment là tạm thời.",
"Quá sớm.",
"Mất bài học."
]
},
{
"q": "Bước D6 \"xác nhận hiệu lực\" (validate) nghĩa là gì?",
"o": [
"Cả đội thống nhất rằng hành động nghe có vẻ hợp lý và đủ để xử lý vấn đề, nên có thể đóng 8D và báo cáo cho khách hàng",
"Nhà cung cấp B ký một lá thư cam kết đã sửa quy trình làm cầu chì và sẽ không để lỗi lặp lại",
"Dữ liệu cho thấy hành động khắc phục có tác dụng: ví dụ cầu chì từ quy trình đã sửa đạt kiểm tra và tỷ lệ trả về E3 ngoài thị trường giảm về khoảng 0,1%",
"Báo cáo 8D được trình bày đẹp, đủ các bước D1–D8 và được khách hàng khen là chuyên nghiệp"
],
"a": 2,
"e": "<b>Validation</b> = bằng chứng dữ liệu, thường theo dõi 3 lô hoặc 1–3 tháng thị trường. Đây là bước Check của PDCA.",
"w": [
"Ý kiến không phải bằng chứng.",
"Không phải bằng chứng hiệu quả.",
"",
"Không liên quan."
]
},
{
"q": "Nhận định nào về việc đổ lỗi cho cá nhân trong 8D là đúng?",
"o": [
"8D tập trung vào nguyên nhân thuộc quy trình và hệ thống; chỉ ghi \"lỗi do người vận hành\" hiếm khi là nguyên nhân gốc chấp nhận được",
"Mục tiêu chính của 8D là nêu tên người chịu trách nhiệm để xử lý kỷ luật và làm gương cho người khác",
"Việc đổ lỗi cho cá nhân khiến mọi người cẩn thận và chủ động báo cáo vấn đề hơn trong tương lai",
"Nguyên nhân gốc luôn phải là con người, vì máy móc và quy trình đều do con người vận hành và thiết kế"
],
"a": 0,
"e": "Nếu kết luận \"operator error\", hỏi tiếp: vì sao hệ thống cho phép lỗi đó xảy ra và lọt qua? Văn hoá <b>blame-free</b> khuyến khích báo cáo sớm.",
"w": [
"",
"Sai tinh thần 8D.",
"Ngược lại, khiến người ta che giấu.",
"Phần lớn là hệ thống."
]
},
{
"q": "8D và PDCA có liên quan với nhau. Cách ghép nào hợp lý?",
"o": [
"D8 ≈ Plan, D1–D3 ≈ Do, D4–D7 ≈ Check",
"D1–D5 ≈ Plan, D6 ≈ Do/Check, D7 ≈ Act (chuẩn hoá)",
"8D không liên quan gì đến PDCA, hai phương pháp dùng riêng",
"D3 ≈ Act, D4–D8 ≈ Plan, D1–D2 ≈ Check"
],
"a": 1,
"e": "8D là một vòng <b>PDCA</b> chi tiết dành cho vấn đề khách hàng. Hiểu liên hệ giúp bạn dùng linh hoạt các khung.",
"w": [
"D8 là ghi nhận, kết thúc.",
"",
"Có liên hệ chặt chẽ.",
"D3 là containment tạm thời."
]
},
{
"q": "Lộ trình Mô-đun 3: bạn sẽ dùng công cụ nào ở bước D4 để tìm nguyên nhân gốc?",
"o": [
"Biểu đồ Gantt để lên lịch xử lý và bảng ngân sách để ước tính chi phí khắc phục cho từng phương án của dự án",
"Biểu đồ xương cá (Fishbone, 6M) để liệt kê nguyên nhân có thể, 5 Whys để đào sâu, và Pareto để xếp ưu tiên",
"Chỉ dựa vào trực giác và kinh nghiệm của kỹ sư lâu năm nhất trong đội để chốt nguyên nhân nhanh",
"Chỉ dựa vào ý kiến khách hàng, vì họ là người trực tiếp gặp lỗi E3 khi dùng nồi"
],
"a": 1,
"e": "Các bài tiếp theo: <b>Fishbone</b> (mở rộng), <b>5 Whys</b> (đào sâu), <b>Pareto</b> (ưu tiên), rồi <b>FMEA</b> để phòng ngừa rủi ro trước khi xảy ra.",
"w": [
"Công cụ quản lý dự án.",
"",
"Không dựa trên dữ liệu.",
"Client không có đủ dữ liệu nội bộ."
]
}
]
},
{
"id": "qa3l2",
"module": "qa3",
"no": 2,
"title": "Fishbone (Ishikawa) & 6M",
"summary": "Tổ chức brainstorming nguyên nhân theo 6M, phân biệt nguyên nhân tiềm năng và nguyên nhân đã xác minh, chọn nguyên nhân để kiểm chứng.",
"time": "25 phút",
"sections": [
{
"ic": "🐟",
"h": "Fishbone Diagram",
"html": "<p><b>Fishbone</b> (Ishikawa, Cause-and-Effect Diagram) đặt <b>vấn đề (effect)</b> ở \"đầu cá\", các nhóm nguyên nhân là \"xương lớn\", nguyên nhân cụ thể là \"xương nhỏ\".</p>\n<p>Nhóm phổ biến trong sản xuất là <b>6M</b>:</p>\n<ul>\n<li><b>Man (People):</b> kỹ năng, đào tạo, mệt mỏi, tuân thủ.</li>\n<li><b>Machine:</b> thiết bị, đồ gá, bảo trì, cài đặt.</li>\n<li><b>Method:</b> quy trình, SOP, trình tự, thông số.</li>\n<li><b>Material:</b> nguyên vật liệu, linh kiện, nhà cung cấp.</li>\n<li><b>Measurement:</b> thiết bị đo, phương pháp kiểm, tiêu chí.</li>\n<li><b>Mother Nature (Environment):</b> nhiệt độ, độ ẩm, bụi, ánh sáng.</li>\n</ul>\n<p>Với dịch vụ, có thể dùng <b>4P</b> (Policies, Procedures, People, Plant) hoặc tự đặt nhóm phù hợp.</p>\n"
},
{
"ic": "💡",
"h": "Cách chạy buổi Fishbone hiệu quả",
"html": "<ol class=\"steps\">\n<li>Ghi Problem Statement rõ ràng ở đầu cá (từ D2).</li>\n<li>Brainstorm theo từng M, <b>không phán xét</b> ý kiến.</li>\n<li>Hỏi \"Why?\" để đi sâu từng xương nhỏ.</li>\n<li>Đánh dấu nguyên nhân <b>khả nghi nhất</b> dựa trên dữ liệu (is/is-not, check sheet).</li>\n<li><b>Verify</b>: lập kế hoạch kiểm chứng từng nguyên nhân khả nghi (test, đo, thí nghiệm).</li>\n</ol>\n<div class=\"note warn\">⚠️ Fishbone chỉ liệt kê <b>nguyên nhân tiềm năng</b> (potential causes). Nó không chứng minh nguyên nhân nào đúng. Cần dữ liệu để xác minh.</div>\n"
}
],
"caseStudy": "<p><b>Case: Fishbone cho lỗi E3 – No Heating</b> (buổi brainstorm ngày 22/11)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>M</th><th>Ý kiến</th></tr>\n<tr><td>Man</td><td>Công nhân mới ở trạm lắp fuse; không đeo vòng chống tĩnh điện</td></tr>\n<tr><td>Machine</td><td>Máy ép fuse lực 50 N, chưa kiểm tra lực từ tháng 9</td></tr>\n<tr><td>Method</td><td>WI lắp fuse không ghi lực ép tối đa</td></tr>\n<tr><td>Material</td><td>Fuse nhà cung cấp B (từ lô 2411), nhiệt độ ngắt danh định 185 °C</td></tr>\n<tr><td>Measurement</td><td>IQC chỉ kiểm ngoại quan fuse, không test nhiệt độ ngắt</td></tr>\n<tr><td>Mother Nature</td><td>Mùa đông ở châu Âu, máy dùng trong bếp lạnh</td></tr>\n</table></div>\n<p class=\"small muted\">Kết quả test 30 fuse lô B: nhiệt độ ngắt thực tế 168–176 °C. Nhiệt độ vận hành tối đa của mâm nhiệt khi nấu: 172 °C. Fuse nhà cung cấp cũ: 183–188 °C.</p>\n",
"recap": [
{
"q": "(Ôn bài) Khi phát hiện lỗi ngoài thị trường, việc ưu tiên đầu tiên là:",
"o": [
"Chờ thêm dữ liệu khiếu nại để chắc chắn",
"Viết báo cáo 8D cuối cùng gửi khách hàng để kịp hạn",
"Đổi nhà cung cấp linh kiện nghi ngờ ngay",
"Khoanh vùng (Containment) để bảo vệ khách hàng"
],
"a": 3,
"e": "<b>Containment</b> trước.",
"w": [
"Để lỗi tiếp tục.",
"Chưa có dữ liệu.",
"Chưa chứng minh.",
""
]
},
{
"q": "(Ôn bài) Đổi sản phẩm lỗi cho khách hàng là:",
"o": [
"Hành động phòng ngừa (Preventive Action)",
"Hành động khắc phục (Corrective Action)",
"Khắc phục tức thời (Correction)",
"Nguyên nhân gốc rễ"
],
"a": 2,
"e": "<b>Correction</b> xử lý hậu quả.",
"w": [
"Nguyên nhân tiềm ẩn.",
"Loại bỏ nguyên nhân gốc.",
"",
"Không phải hành động."
]
},
{
"q": "(Ôn bài) Một mô tả vấn đề tốt cần có:",
"o": [
"Nguyên nhân gốc mà mình đoán được từ kinh nghiệm của đội",
"Dữ kiện đo được: cái gì, ở đâu, khi nào, bao nhiêu",
"Giải pháp dự kiến và người phụ trách",
"Tên người hoặc bộ phận cần bị đổ lỗi"
],
"a": 1,
"e": "Chỉ <b>sự việc đo được</b>.",
"w": [
"Không nên.",
"",
"Không nên.",
"Không nên."
]
},
{
"q": "(Ôn bài) Trong 8D, phân tích nguyên nhân gốc bao gồm:",
"o": [
"Cả nguyên nhân phát sinh và nguyên nhân lọt lỗi (vì sao không phát hiện)",
"Chỉ lý do lỗi xảy ra trong quá trình sản xuất",
"Chỉ việc xác định ai đã mắc lỗi và vì sao",
"Chỉ góc nhìn và báo cáo phân tích của nhà cung cấp"
],
"a": 0,
"e": "<b>Occurrence + Escape</b>.",
"w": [
"",
"Thiếu escape.",
"Không đúng.",
"Không đúng."
]
},
{
"q": "(Ôn bài) Việc cập nhật FMEA và SOP diễn ra ở bước:",
"o": [
"D2",
"D7",
"D3",
"D8"
],
"a": 1,
"e": "<b>D7</b> phòng ngừa tái diễn.",
"w": [
"Mô tả vấn đề.",
"",
"Containment.",
"Ghi nhận nhóm."
]
}
],
"questions": [
{
"q": "Phần \"đầu cá\" của biểu đồ xương cá ghi gì?",
"o": [
"Vấn đề (hệ quả) đúng như trong mô tả vấn đề",
"Giải pháp mà đội đề xuất cho vấn đề",
"Tên trưởng nhóm và ngày lập biểu đồ",
"Nguyên nhân có khả năng nhất theo đội sau buổi họp"
],
"a": 0,
"e": "Đầu cá = <b>effect</b>, ví dụ \"E3 no-heating 0.9% on lots 2411–2414\". Problem statement mơ hồ dẫn tới brainstorm lan man.",
"w": [
"",
"Giải pháp chưa có ở bước này.",
"Không liên quan.",
"Nguyên nhân nằm ở các xương."
]
},
{
"q": "\"IQC chỉ kiểm tra ngoại quan cầu chì, không kiểm tra nhiệt độ ngắt\" thuộc nhóm M nào?",
"o": [
"Con người (Man)",
"Vật liệu (Material) đầu vào",
"Đo lường (Measurement)",
"Máy móc (Machine)"
],
"a": 2,
"e": "<b>Measurement</b> gồm phương pháp kiểm tra, tiêu chí và thiết bị đo. Đây cũng chính là <b>escape cause</b>: vì sao lỗi không bị phát hiện ở IQC.",
"w": [
"Không phải vấn đề con người.",
"Bản thân vật liệu là M khác; đây là cách kiểm.",
"",
"Không phải thiết bị sản xuất."
]
},
{
"q": "\"Hướng dẫn công việc (WI) không quy định lực ép tối đa\" thuộc nhóm M nào?",
"o": [
"Máy móc (Machine)",
"Vật liệu (Material)",
"Môi trường (Mother Nature)",
"Phương pháp (Method)"
],
"a": 3,
"e": "<b>Method</b> = quy trình, SOP, WI, thông số. Thiếu thông số trong WI khiến mỗi người làm một kiểu.",
"w": [
"Máy là thiết bị; thiếu thông số trong tài liệu là phương pháp.",
"Vật liệu.",
"Môi trường.",
""
]
},
{
"q": "\"Bếp lạnh vào mùa đông châu Âu\" thuộc nhóm:",
"o": [
"Con người (Man)",
"Đo lường (Measurement) ngoài hiện trường",
"Môi trường (Mother Nature)",
"Phương pháp (Method)"
],
"a": 2,
"e": "<b>Mother Nature</b> = điều kiện môi trường: nhiệt độ, độ ẩm, bụi. Ý kiến này đáng ghi nhận nhưng cần kiểm chứng: lỗi có xuất hiện ở thị trường ấm không?",
"w": [
"Không.",
"Không.",
"",
"Không."
]
},
{
"q": "Nhận định nào về biểu đồ xương cá là đúng?",
"o": [
"Nó chứng minh được nguyên nhân gốc ngay khi cả đội đã điền đủ 6 nhóm",
"Nó chỉ dùng được cho sản xuất, không dùng cho dịch vụ hay dự án",
"Nó sắp xếp các nguyên nhân tiềm năng; mỗi nguyên nhân khả nghi phải được kiểm chứng bằng dữ liệu",
"Nó phải có đúng 6 nguyên nhân, mỗi nhóm M một nguyên nhân"
],
"a": 2,
"e": "Fishbone là công cụ <b>mở rộng tư duy</b> có cấu trúc. Bước kiểm chứng (verification) mới chuyển \"nghi ngờ\" thành \"nguyên nhân đã xác nhận\".",
"w": [
"Chỉ liệt kê nguyên nhân tiềm năng.",
"Dùng được cho dịch vụ, dự án.",
"",
"Số nguyên nhân không giới hạn."
]
},
{
"q": "Dữ liệu thử nghiệm: cầu chì nhà cung cấp B ngắt ở 168–176 °C; mâm nhiệt lên tới 172 °C khi nấu. Điều này cho thấy gì?",
"o": [
"Một số cầu chì ngắt ngay trong dải nhiệt hoạt động bình thường, giải thích lỗi E3 sau vài tuần sử dụng",
"Cầu chì vẫn ổn, vì nhiệt độ ngắt và nhiệt độ mâm gần như trùng nhau, chênh lệch vài độ là bình thường",
"Mâm nhiệt quá nguội nên cầu chì phải ngắt để bảo vệ nồi",
"Phép thử không hợp lệ vì nhiệt độ đo trong lab khác khi nấu thật"
],
"a": 0,
"e": "Fuse danh định 185 °C nhưng thực tế 168–176 °C, <b>chồng lấn</b> với nhiệt độ vận hành 172 °C → một số máy ngắt nhầm sau nhiều chu kỳ nấu. Đây là nguyên nhân <b>đã kiểm chứng bằng dữ liệu</b> (Material).",
"w": [
"",
"Ngắt dưới hoặc gần nhiệt độ vận hành là không ổn.",
"Ngược lại.",
"Chưa có lý do nghi ngờ."
]
},
{
"q": "Cầu chì của nhà cung cấp cũ ngắt ở 183–188 °C. Điều này củng cố kết luận thế nào?",
"o": [
"Không củng cố gì, vì đó là cầu chì của một nhà cung cấp khác",
"Chứng minh cầu chì của nhà cung cấp cũ đắt hơn nhưng bền hơn",
"Cho thấy khác biệt rõ giữa \"là\" (nhà cung cấp B) và \"không phải là\" (nhà cung cấp cũ), khớp với thời điểm các lô",
"Nghĩa là thông số danh định nên được hạ xuống 170 °C cho phù hợp để khớp với linh kiện đang dùng"
],
"a": 2,
"e": "So sánh hai nhóm, khác biệt rõ ràng, khớp thời điểm → bằng chứng mạnh. Nguyên tắc: kết luận khi <b>nhiều dữ liệu độc lập cùng chỉ một hướng</b>.",
"w": [
"Có giá trị so sánh lớn.",
"Không liên quan.",
"",
"Không đổi spec để hợp linh kiện lỗi."
]
},
{
"q": "Có ý kiến nêu người vận hành \"không đeo vòng chống tĩnh điện\". Đội nên xử lý thế nào?",
"o": [
"Kết luận đó là nguyên nhân gốc vì đây là vi phạm quy định an toàn tĩnh điện, rồi chuyển sang bước khắc phục",
"Ghi nhận như một nguyên nhân tiềm năng, xem nó có thể ảnh hưởng đến cầu chì nhiệt hay không, và hạ ưu tiên nếu dữ liệu không ủng hộ",
"Xoá ý đó khỏi biểu đồ vì không liên quan đến cầu chì nhiệt và làm buổi phân tích bị loãng",
"Phạt người vận hành ngay trong buổi họp để mọi người thấy quy định được thực thi nghiêm túc"
],
"a": 1,
"e": "Fuse nhiệt ít nhạy với tĩnh điện, nên khả năng thấp. Vẫn nên xử lý như một vấn đề tuân thủ riêng, nhưng <b>không nhầm</b> nó với nguyên nhân E3.",
"w": [
"Vi phạm quy định chưa chắc gây ra lỗi này.",
"",
"Vẫn là quan sát hợp lệ, có thể cần xử lý riêng.",
"Không phải mục đích buổi phân tích."
]
},
{
"q": "Khi brainstorming, một quản lý nói: \"Rõ ràng là lỗi của công nhân mới.\" Người điều phối nên làm gì?",
"o": [
"Ghi nhận đó là một ý trong nhóm \"Con người\" và tiếp tục thu thập ý tưởng ở cả 6M mà không phán xét",
"Đồng ý cho nhanh vì quản lý hiểu rõ chuyền, rồi tập trung phân tích nhóm \"Con người\"",
"Mời quản lý ra khỏi cuộc họp để những người khác thoải mái góp ý hơn",
"Dừng buổi họp và đề nghị quản lý tự đưa ra kết luận bằng văn bản"
],
"a": 0,
"e": "Nguyên tắc brainstorm: <b>tách giai đoạn tạo ý tưởng và đánh giá</b>. Ý kiến của sếp dễ làm cả nhóm im lặng. Facilitator giỏi giữ không gian an toàn để mọi người đóng góp.",
"w": [
"",
"Đóng khung tư duy sớm.",
"Không cần cực đoan.",
"Mất cơ hội phân tích."
]
},
{
"q": "Vì sao \"Máy móc: lực ép chưa được kiểm tra từ tháng 9\" đáng để kiểm chứng?",
"o": [
"Vì máy móc luôn là nguyên nhân khi lỗi xuất hiện sau một thời gian dài",
"Vì từ tháng 9 nhà máy đổi ca, nên mọi thứ liên quan tháng 9 đều đáng ngờ",
"Lực ép quá lớn có thể làm hỏng cầu chì và hạ nhiệt độ ngắt, nên đây là một cơ chế vật lý hợp lý",
"Không đáng để kiểm chứng, vì đã có nguyên nhân từ cầu chì rồi"
],
"a": 2,
"e": "Chọn nguyên nhân để kiểm chứng dựa trên <b>cơ chế hợp lý</b> + <b>dữ liệu</b>. Có thể test: đo nhiệt độ ngắt của fuse chưa ép vs đã ép. Nếu giống nhau, loại nguyên nhân máy ép.",
"w": [
"Không phải luôn luôn.",
"Không liên quan.",
"",
"Có cơ chế vật lý hợp lý."
]
},
{
"q": "Cầu chì nhà cung cấp B khi thử trước lúc lắp ráp cũng ngắt ở 168–176 °C. Điều này nói gì về máy ép?",
"o": [
"Máy ép vẫn là nguyên nhân gốc, vì lực ép làm nặng thêm lỗi của cầu chì đang có",
"Cả hai đều có lỗi như nhau, nên cần sửa cả cầu chì lẫn máy ép",
"Phép thử bị sai, vì cầu chì chưa lắp thì không thể ngắt đúng",
"Không cần máy ép để giải thích lỗi; vấn đề đã có sẵn trong vật liệu đầu vào"
],
"a": 3,
"e": "Kỹ thuật kiểm chứng: <b>loại trừ</b>. Fuse đã sai trước khi vào chuyền → nguyên nhân xảy ra nằm ở Material (nhà cung cấp B). Máy ép vẫn nên kiểm tra định kỳ, nhưng không phải root cause.",
"w": [
"Fuse đã lỗi từ trước khi ép.",
"Dữ liệu không ủng hộ.",
"Chưa có lý do.",
""
]
},
{
"q": "Nên dùng nhóm M nào để ghi \"Quy trình sản xuất cầu chì của nhà cung cấp B đã thay đổi\"?",
"o": [
"Vật liệu (Material)",
"Phương pháp (Method)",
"Con người (Man)",
"Đo lường (Measurement)"
],
"a": 0,
"e": "Vấn đề linh kiện đầu vào thuộc <b>Material</b>. Khi đi sâu (5 Whys), có thể dẫn tới quy trình của nhà cung cấp.",
"w": [
"",
"Đây là phương pháp nội bộ của bạn.",
"Không chính xác.",
"Không chính xác."
]
},
{
"q": "Với quy trình dịch vụ (ví dụ sửa chữa bảo hành chậm), bộ nhóm nào thường phù hợp hơn 6M?",
"o": [
"Không cần nhóm nào, chỉ cần liệt kê tự do mọi ý kiến",
"4P/8P (Chính sách, Thủ tục, Con người, Địa điểm/Nhà xưởng...) hoặc nhóm tự đặt",
"Chỉ nhóm Máy móc, vì chậm thường do thiết bị sửa chữa",
"Các cột Pareto theo loại khiếu nại của khách"
],
"a": 1,
"e": "Fishbone linh hoạt: chọn nhóm <b>phù hợp ngữ cảnh</b>. Với dịch vụ dùng Policies, Procedures, People, Place, Systems...",
"w": [
"Thiếu cấu trúc.",
"",
"Quá hẹp.",
"Không phải nhóm nguyên nhân."
]
},
{
"q": "Biểu đồ xương cá có 40 ý tưởng. Đội nên chọn ý nào để kiểm chứng trước bằng cách nào?",
"o": [
"Kiểm chứng cả 40 ý tưởng cùng lúc để chắc chắn không bỏ sót nguyên nhân nào, dù mất nhiều thời gian",
"Chọn ý của người cấp cao nhất trong đội, vì họ có nhiều kinh nghiệm nhất",
"Chọn ý rẻ nhất để kiểm chứng trước, vì tiết kiệm chi phí cho dự án",
"Dùng dữ liệu (là/không phải là, phiếu kiểm tra) và bỏ phiếu theo khả năng xảy ra để chọn vài ý hàng đầu, rồi kiểm chứng"
],
"a": 3,
"e": "Kết hợp <b>dữ liệu</b> và <b>đánh giá khả năng</b> (multi-voting) để chọn 3–5 nguyên nhân kiểm chứng trước.",
"w": [
"Tốn nguồn lực.",
"Không dựa trên dữ liệu.",
"Không dựa trên khả năng gây lỗi.",
""
]
},
{
"q": "Trong tình huống này, đâu là nguyên nhân lọt lỗi (escape cause)?",
"o": [
"Cầu chì của nhà cung cấp B ngắt dưới nhiệt độ danh định 185 °C khi nấu bình thường",
"Bếp lạnh vào mùa đông châu Âu làm nồi phải chạy lâu hơn mức bình thường",
"IQC không kiểm tra nhiệt độ ngắt với cầu chì của nhà cung cấp mới, nên sai lệch không bị phát hiện",
"Ca có nhiều công nhân mới chưa quen lắp cầu chì nhiệt"
],
"a": 2,
"e": "<b>Escape</b>: kiểm tra đầu vào không có phép thử phát hiện đặc tính quan trọng (trip temperature). Đặc biệt nghiêm trọng vì đây là <b>nhà cung cấp mới</b>, đáng lẽ cần PPAP/first article đầy đủ.",
"w": [
"Đó là occurrence cause.",
"Chưa được chứng minh.",
"",
"Không liên quan."
]
},
{
"q": "Hành động khắc phục nào xử lý nguyên nhân lọt lỗi?",
"o": [
"Nhắc công nhân lắp ráp cẩn thận hơn khi thao tác với cầu chì nhiệt trên chuyền",
"Đổi nồi mới cho tất cả khách hàng đã khiếu nại lỗi E3 trong các lô 2411–2414",
"Giữ toàn bộ hàng tồn kho của các lô nghi ngờ lại tại nhà máy và kho khách hàng cho đến khi có kết quả phân tích",
"Bổ sung kiểm tra lấy mẫu nhiệt độ ngắt tại IQC cho cầu chì nhiệt, và yêu cầu đánh giá đầy đủ mọi nhà cung cấp mới của linh kiện liên quan an toàn"
],
"a": 3,
"e": "Sửa <b>hệ thống kiểm soát</b>: thêm phép thử vào IQC và quy trình phê duyệt nhà cung cấp mới cho linh kiện an toàn.",
"w": [
"Không cụ thể và không liên quan.",
"Correction.",
"Containment.",
""
]
},
{
"q": "Câu nào tóm tắt tốt nhất kết quả biểu đồ xương cá để báo cho khách hàng?",
"o": [
"\"Trong 6 nhóm nguyên nhân tiềm năng, thử nghiệm đã xác nhận nguyên nhân thuộc vật liệu: cầu chì nhà cung cấp B ngắt ở 168–176 °C so với danh định 185 °C, chồng lấn với đỉnh nhiệt hoạt động 172 °C. IQC không kiểm tra nhiệt độ ngắt, đó là nguyên nhân lọt lỗi.\"",
"\"Chúng tôi đã làm biểu đồ xương cá cùng đội liên phòng ban và thấy rất nhiều nguyên nhân có thể dẫn đến lỗi E3, từ vật liệu, máy móc đến con người và môi trường. Chúng tôi sẽ tiếp tục xem xét từng nguyên nhân.\"",
"\"Nguyên nhân chính là mùa đông châu Âu năm nay lạnh hơn bình thường, khiến người dùng nấu lâu hơn và cầu chì nhiệt phải làm việc nhiều hơn. Chúng tôi đề xuất bổ sung hướng dẫn sử dụng cho mùa lạnh.\"",
"\"Chuyền lắp ráp các lô 2411–2414 có nhiều công nhân mới, nên khả năng cao là lỗi do thao tác lắp cầu chì chưa đúng. Chúng tôi đã đào tạo lại toàn bộ công nhân mới trong tuần này.\""
],
"a": 0,
"e": "Câu tóm tắt chuẩn: <b>phạm vi phân tích → nguyên nhân đã xác minh + dữ liệu → nguyên nhân lọt lưới</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Of 6 potential cause categories, testing confirmed a material cause: supplier B fuses trip at 168–176 °C vs 185 °C nominal, overlapping the 172 °C operating peak. IQC did not test trip temperature, which is the escape cause.</i></span>",
"w": [
"",
"Không có kết luận.",
"Không có bằng chứng.",
"Không có bằng chứng."
]
},
{
"q": "Hạn chế chính của phân tích xương cá là gì?",
"o": [
"Quá nặng về toán học và thống kê, khó dùng cho đội tuyến đầu nếu không có chuyên gia hỗ trợ",
"Phụ thuộc vào hiểu biết của đội và tự nó không kiểm chứng nguyên nhân hay cho thấy mức ảnh hưởng tương đối",
"Chỉ thể hiện được tối đa 3 nguyên nhân cho mỗi nhóm M",
"Cần phần mềm chuyên dụng mới vẽ và lưu trữ được"
],
"a": 1,
"e": "Fishbone cần đi kèm <b>dữ liệu kiểm chứng</b> và <b>Pareto</b> để biết nguyên nhân nào ảnh hưởng nhiều nhất.",
"w": [
"Ngược lại, không cần toán.",
"",
"Không giới hạn.",
"Giấy bút là đủ."
]
},
{
"q": "Khi nào nên xem lại biểu đồ xương cá?",
"o": [
"Không bao giờ, vẽ xong là chốt để giữ nhất quán trong suốt dự án và tránh tranh cãi trong đội",
"Mỗi giờ một lần trong suốt thời gian xử lý sự cố",
"Chỉ khi có đánh giá ISO hoặc khi khách hàng yêu cầu xem lại",
"Khi việc kiểm chứng loại bỏ hết các nguyên nhân khả nghi, hoặc khi có dữ liệu mới (ví dụ kiểu hỏng mới)"
],
"a": 3,
"e": "Fishbone là <b>tài liệu sống</b> trong quá trình điều tra. Nếu kiểm chứng loại hết các nguyên nhân nghi ngờ, quay lại mở rộng tư duy.",
"w": [
"Phân tích cần cập nhật khi có dữ liệu mới.",
"Không cần thiết.",
"Không liên quan.",
""
]
},
{
"q": "Sau khi tìm ra nguyên nhân thuộc vật liệu, công cụ nào giúp đào sâu VÌ SAO cầu chì của nhà cung cấp B thay đổi?",
"o": [
"Biểu đồ tần suất (Histogram)",
"5 Whys",
"Biểu đồ Gantt",
"Ma trận RACI"
],
"a": 1,
"e": "Fishbone cho <b>bề rộng</b>, 5 Whys cho <b>chiều sâu</b>. Bài tiếp theo sẽ đi sâu vì sao fuse của nhà cung cấp B ngắt sớm.",
"w": [
"Thể hiện phân phối.",
"",
"Tiến độ.",
"Vai trò."
]
}
]
},
{
"id": "qa3l3",
"module": "qa3",
"no": 3,
"title": "5 Whys Analysis",
"summary": "Đào sâu đến nguyên nhân gốc mang tính hệ thống, tránh dừng ở triệu chứng hay đổ lỗi cá nhân, và kiểm tra chuỗi logic ngược lại.",
"time": "25 phút",
"sections": [
{
"ic": "❓",
"h": "5 Whys là gì?",
"html": "<p><b>5 Whys</b> (Toyota) là kỹ thuật hỏi \"Why?\" liên tục cho đến khi đến <b>nguyên nhân gốc</b> có thể hành động được ở cấp hệ thống. \"5\" là con số kinh nghiệm: có khi 3, có khi 7.</p>\n<p>Ví dụ kinh điển:</p>\n<ol class=\"steps\">\n<li>Why did the machine stop? → Overload, the fuse blew.</li>\n<li>Why overload? → Bearing was not lubricated enough.</li>\n<li>Why not enough lubrication? → The lubrication pump was not pumping well.</li>\n<li>Why? → The pump shaft was worn.</li>\n<li>Why? → No strainer, so metal scrap got in. → <b>Root cause: missing strainer.</b></li>\n</ol>\n"
},
{
"ic": "✅",
"h": "Quy tắc dùng 5 Whys đúng",
"html": "<ul>\n<li>Bắt đầu từ problem statement rõ ràng, dựa trên <b>sự việc</b>.</li>\n<li>Mỗi câu trả lời phải <b>kiểm chứng được</b> bằng dữ liệu hoặc quan sát tại hiện trường (Gemba).</li>\n<li>Dừng khi tới nguyên nhân mà <b>sửa nó sẽ ngăn lỗi tái diễn</b> và nằm trong tầm kiểm soát.</li>\n<li>Không dừng ở \"human error\"; hỏi tiếp vì sao hệ thống cho phép lỗi đó.</li>\n<li>Kiểm tra ngược bằng \"<b>Therefore</b>\": đọc từ dưới lên, mỗi bước phải logic (\"No strainer, therefore scrap entered, therefore...\").</li>\n</ul>\n"
},
{
"ic": "🌿",
"h": "Nhiều nhánh",
"html": "<p>Một vấn đề có thể có nhiều chuỗi Why song song. Trong 8D thường làm <b>2 chuỗi</b>: Why did it occur? và Why was it not detected? Mỗi chuỗi kết thúc ở một nguyên nhân gốc và một corrective action riêng.</p>\n"
}
],
"caseStudy": "<p><b>Case: 5 Whys – Fuse nhà cung cấp B ngắt sớm.</b> Kết quả làm việc tại nhà máy nhà cung cấp B (Gemba visit):</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Quan sát</th><th>Dữ liệu</th></tr>\n<tr><td>Hợp kim nóng chảy của fuse</td><td>Từ tháng 10 đổi sang nhà cung cấp hợp kim mới (rẻ hơn 12%)</td></tr>\n<tr><td>Thông báo thay đổi cho LotusHome</td><td>Không có (không gửi PCN)</td></tr>\n<tr><td>Hợp đồng/Quality Agreement với B</td><td>Không có điều khoản bắt buộc thông báo thay đổi</td></tr>\n<tr><td>Kiểm tra cuối tại B</td><td>Chỉ test 2 mẫu/lô ở nhiệt độ 185 °C (xác nhận có ngắt), không đo ngưỡng thấp</td></tr>\n<tr><td>Quy trình duyệt nhà cung cấp mới của LotusHome</td><td>Purchasing tự duyệt dựa trên giá và mẫu chào hàng</td></tr>\n</table></div>\n",
"recap": [
{
"q": "(Ôn bài) Biểu đồ xương cá:",
"o": [
"Chứng minh được nguyên nhân gốc của vấn đề",
"Sắp xếp các nguyên nhân tiềm năng, sau đó cần được kiểm chứng",
"Xếp hạng nguyên nhân theo tần suất xảy ra",
"Thể hiện xu hướng của lỗi theo thời gian"
],
"a": 1,
"e": "Fishbone liệt kê nguyên nhân tiềm năng.",
"w": [
"Không.",
"",
"Đó là Pareto.",
"Đó là control chart."
]
},
{
"q": "(Ôn bài) \"IQC không kiểm tra nhiệt độ ngắt\" thuộc nhóm M nào?",
"o": [
"Con người (Man)",
"Máy móc (Machine)",
"Đo lường (Measurement)",
"Vật liệu (Material) đầu vào"
],
"a": 2,
"e": "Phương pháp kiểm tra → <b>Measurement</b>.",
"w": [
"Không.",
"Không.",
"",
"Không."
]
},
{
"q": "(Ôn bài) 6M gồm:",
"o": [
"Tiền, Marketing, Truyền thông, Quản lý, Máy móc, Con người",
"Con người, Máy móc, Phương pháp, Vật liệu, Đo lường, Môi trường",
"Quản lý, Cuộc họp, Bản ghi nhớ, Mục tiêu, Đo lường, Môi trường của dự án",
"Chỉ Con người và Máy móc, các nhóm khác là phụ"
],
"a": 1,
"e": "<b>6M</b> chuẩn.",
"w": [
"Không.",
"",
"Không.",
"Thiếu."
]
},
{
"q": "(Ôn bài) Khi brainstorming, người điều phối nên:",
"o": [
"Đánh giá ngay từng ý khi được nêu ra",
"Giới hạn mỗi người chỉ nêu tối đa ba ý",
"Để người cấp cao nhất quyết định ý nào được ghi",
"Tách bước nêu ý tưởng khỏi bước đánh giá"
],
"a": 3,
"e": "Tạo ý tưởng trước, đánh giá sau.",
"w": [
"Làm mọi người ngại góp ý.",
"Hạn chế tư duy.",
"Không dựa trên dữ liệu.",
""
]
},
{
"q": "(Ôn bài) Biểu đồ xương cá cho độ rộng; công cụ nào cho độ sâu?",
"o": [
"Biểu đồ Gantt",
"Biểu đồ tần suất (Histogram)",
"Phiếu kiểm tra (Check Sheet)",
"5 Whys"
],
"a": 3,
"e": "<b>5 Whys</b> đào sâu.",
"w": [
"Không.",
"Không.",
"Không.",
""
]
}
],
"questions": [
{
"q": "Why 1: \"Vì sao nồi RC-500 báo lỗi E3?\" Câu trả lời nào là dữ kiện đã được kiểm chứng?",
"o": [
"Vì cầu chì nhiệt ngắt khi nấu bình thường (đã thử: nhiệt độ ngắt 168–176 °C so với đỉnh hoạt động 172 °C)",
"Vì châu Âu lạnh nên người dùng nấu lâu hơn bình thường, làm nồi quá tải",
"Vì người vận hành cẩu thả khi lắp cầu chì nhiệt trên chuyền lắp ráp",
"Vì xui xẻo, các lô 2411–2414 trùng vào giai đoạn nhiều sự cố"
],
"a": 0,
"e": "Mỗi câu trả lời phải dựa trên <b>dữ liệu đã kiểm chứng</b>. Đây là cầu nối giữa kết quả fishbone và chuỗi 5 Whys.",
"w": [
"",
"Chưa kiểm chứng.",
"Không có bằng chứng.",
"Không phải nguyên nhân."
]
},
{
"q": "Why 2: \"Vì sao cầu chì ngắt dưới mức danh định 185 °C?\"",
"o": [
"Vì từ tháng 10 nhà cung cấp B đổi sang hợp kim nóng chảy mới có điểm nóng chảy thấp hơn",
"Vì máy ép của LotusHome ép quá mạnh làm hỏng cầu chì khi lắp ráp",
"Vì khách hàng dùng sai cách, nấu nhiều lần liên tục không nghỉ",
"Vì nhiệt độ ngắt của cầu chì lúc nào cũng dao động tự nhiên"
],
"a": 0,
"e": "Gemba visit tại nhà cung cấp xác nhận <b>đổi hợp kim</b>. Đây là sự việc có bằng chứng, không phải phỏng đoán.",
"w": [
"",
"Đã loại trừ bằng test fuse chưa ép.",
"Không có bằng chứng.",
"Có biến động nhưng không lệch hệ thống 10–15 °C như vậy."
]
},
{
"q": "Why 3: \"Vì sao nhà cung cấp B đổi hợp kim mà LotusHome không biết?\"",
"o": [
"Vì hợp kim mới rẻ hơn nên B chủ động đổi để giảm giá thành",
"Vì email thông báo của B gửi đến LotusHome bị lỗi",
"Vì không có yêu cầu bắt buộc B gửi Thông báo thay đổi sản phẩm (PCN)",
"Vì nhà cung cấp không bao giờ thông báo khi đổi vật liệu"
],
"a": 2,
"e": "Câu hỏi tập trung vào <b>vì sao thay đổi không được kiểm soát</b>. Thiếu yêu cầu PCN = lỗ hổng hệ thống.",
"w": [
"Đó là lý do họ đổi, chưa giải thích vì sao bạn không biết.",
"Không có bằng chứng.",
"",
"Khái quát sai."
]
},
{
"q": "Why 4: \"Vì sao không có yêu cầu về PCN?\"",
"o": [
"Vì nhà cung cấp B không trung thực và cố tình giấu thay đổi để giữ đơn hàng",
"Vì yêu cầu nhà cung cấp gửi PCN là trái với quy định pháp luật hiện hành",
"Vì không có Thoả thuận chất lượng (Quality Agreement) với B; bộ phận mua hàng duyệt B chỉ dựa trên giá và mẫu",
"Vì khách hàng châu Âu không yêu cầu LotusHome quản lý thay đổi của nhà cung cấp"
],
"a": 2,
"e": "Đi tới <b>quy trình nội bộ</b> của LotusHome: phê duyệt nhà cung cấp chỉ dựa trên giá và mẫu, không có Quality Agreement.",
"w": [
"Quy kết, không hệ thống.",
"Không đúng.",
"",
"Trách nhiệm quản lý nhà cung cấp là của bạn."
]
},
{
"q": "Why 5: \"Vì sao bộ phận mua hàng duyệt B chỉ dựa trên giá và mẫu?\"",
"o": [
"Vì cầu chì là linh kiện rẻ tiền, giá trị nhỏ trong tổng giá thành, nên không đáng tốn công đánh giá kỹ",
"Vì người mua hàng muốn đạt thưởng tiết kiệm chi phí nên cố tình chọn nhà cung cấp rẻ nhất, bất chấp rủi ro chất lượng",
"Vì Tổng giám đốc đã chỉ đạo chuyển sang nhà cung cấp B, nên phòng mua hàng chỉ làm theo mà không cần xem xét thêm",
"Vì thủ tục phê duyệt nhà cung cấp không yêu cầu đánh giá chất lượng (ví dụ audit, PPAP, thoả thuận chất lượng) cho linh kiện an toàn trọng yếu"
],
"a": 3,
"e": "<b>Root cause (occurrence, hệ thống)</b>: quy trình phê duyệt nhà cung cấp không phân loại linh kiện an toàn và không yêu cầu đánh giá chất lượng. Sửa điều này sẽ ngăn lỗi tương tự với <b>mọi</b> linh kiện, không chỉ fuse.",
"w": [
"Không giải thích lỗ hổng quy trình.",
"Quy kết cá nhân, không có bằng chứng.",
"Không có bằng chứng.",
""
]
},
{
"q": "Hành động khắc phục nào khớp với nguyên nhân gốc tìm được ở Why 5?",
"o": [
"Yêu cầu nhà cung cấp B gửi thư xin lỗi chính thức và cam kết bằng văn bản sẽ không tự ý đổi hợp kim lần nào nữa",
"Sa thải người mua hàng đã duyệt nhà cung cấp B, rồi giao việc phê duyệt nhà cung cấp cho một nhân viên có kinh nghiệm hơn",
"Sửa thủ tục phê duyệt nhà cung cấp: phân loại linh kiện an toàn trọng yếu và yêu cầu audit, PPAP/thử mẫu đầu tiên và thoả thuận chất lượng có điều khoản PCN trước khi phê duyệt",
"Từ nay chỉ mua cầu chì loại đắt tiền nhất trên thị trường, vì linh kiện an toàn không nên tiết kiệm chi phí"
],
"a": 2,
"e": "Corrective action phải <b>khớp</b> với root cause. Đây là hành động <b>hệ thống</b>, có tác dụng phòng ngừa rộng.",
"w": [
"Không sửa hệ thống.",
"Không sửa hệ thống, người mới sẽ lặp lại.",
"",
"Giá không bảo đảm chất lượng."
]
},
{
"q": "Kiểm tra ngược bằng \"Vì vậy\" từ dưới lên. Chuỗi nào hợp logic?",
"o": [
"Không có thoả thuận chất lượng → vì vậy nồi nóng quá nhanh → vì vậy cầu chì ngắt → vì vậy lỗi E3",
"Hợp kim rẻ → vì vậy giá nồi giảm → vì vậy khách hàng phàn nàn về giá → vì vậy lỗi E3 bị báo nhiều",
"Lỗi E3 → vì vậy cầu chì ngắt sớm → vì vậy đổi hợp kim → vì vậy không có thoả thuận chất lượng",
"Không đánh giá chất lượng → vì vậy không có điều khoản PCN → vì vậy việc đổi hợp kim không ai biết → vì vậy cầu chì ngắt sớm → vì vậy lỗi E3"
],
"a": 3,
"e": "Đọc ngược bằng \"<b>therefore</b>\" giúp phát hiện bước nhảy cóc. Nếu chuỗi đọc ngược nghe hợp lý, phân tích có khả năng đúng.",
"w": [
"Bỏ qua các bước trung gian, không logic.",
"Không liên quan.",
"Ngược chiều nhân quả.",
""
]
},
{
"q": "Một thành viên muốn dừng ở Why 2: \"Nhà cung cấp đã đổi hợp kim.\" Rủi ro là gì?",
"o": [
"Không có rủi ro, vì việc đổi hợp kim chính là nguyên nhân gốc; hỏi thêm chỉ làm mất thời gian của đội",
"Hành động chỉ sửa được nhà cung cấp này và linh kiện này; lỗ hổng hệ thống cho phép thay đổi không kiểm soát vẫn còn nguyên",
"Khách hàng sẽ quá hài lòng vì có kết luận sớm, rồi bỏ qua bước xác nhận hiệu lực của hành động",
"Phương pháp bị dùng sai, vì 5 Whys lúc nào cũng phải đi đủ đúng 5 tầng thì mới được chấp nhận"
],
"a": 1,
"e": "Dừng sớm = sửa <b>triệu chứng</b>. Câu hỏi kiểm tra: <i>\"If we fix this, would a similar problem be prevented elsewhere?\"</i> Nếu không, hỏi tiếp.",
"w": [
"Đó mới là nguyên nhân trực tiếp.",
"",
"Không phải rủi ro.",
"Số lần không cố định; vấn đề là chưa tới cấp hệ thống."
]
},
{
"q": "Chuỗi lọt lỗi: \"Vì sao lỗi không bị phát hiện?\" Nguyên nhân gốc nào mang tính hệ thống nhất?",
"o": [
"Nhân viên IQC bỏ sót trong lúc kiểm, vì cùng lúc phải xử lý quá nhiều lô hàng của nhiều nhà cung cấp khác nhau, dẫn đến kiểm vội",
"Khách hàng châu Âu kiểm tra quá kỹ nên phát hiện những lỗi mà các thị trường khác không để ý tới",
"Cầu chì của nhà cung cấp B trông vẫn hoàn toàn bình thường khi kiểm ngoại quan, nên không ai nghi ngờ",
"Kế hoạch kiểm tra IQC không có phép thử chức năng nhiệt độ ngắt cho cầu chì nhiệt, và kiểm tra xuất xưởng của nhà cung cấp B chỉ thử ngắt ở 185 °C, không thử ngưỡng dưới"
],
"a": 3,
"e": "Chuỗi escape: không có phép thử đúng ở cả nhà cung cấp lẫn IQC. Lưu ý thú vị: test \"có ngắt ở 185 °C không?\" không phát hiện fuse ngắt <b>quá sớm</b>. Thiết kế phép thử cần kiểm <b>cả hai phía</b> của dung sai.",
"w": [
"Đổ cho cá nhân; phép thử không tồn tại.",
"Không liên quan.",
"Đó là lý do không thấy bằng mắt, chưa tới gốc.",
""
]
},
{
"q": "\"Gemba\" là gì và vì sao nó quan trọng trong 5 Whys?",
"o": [
"Một phần mềm quản lý chất lượng của Nhật, giúp ghi lại từng câu trả lời \"Vì sao\"",
"Là nơi công việc thực sự diễn ra; đến tận nơi giúp kiểm chứng câu trả lời bằng dữ kiện thay vì phỏng đoán",
"Một loại cầu chì nhiệt tiêu chuẩn của Nhật dùng để so sánh khi kiểm chứng",
"Phòng họp chung nơi cả đội ngồi lại để đặt câu hỏi \"Vì sao\" cùng nhau"
],
"a": 1,
"e": "<b>Go to Gemba</b>: phần lớn câu trả lời \"why\" sai khi được đoán trong phòng họp. Chuyến thăm nhà cung cấp B là ví dụ: phát hiện đổi hợp kim mà không có trong tài liệu.",
"w": [
"Không phải.",
"",
"Không phải.",
"Ngược lại, Gemba là hiện trường."
]
},
{
"q": "Câu trả lời \"Vì sao\" nào là kém?",
"o": [
"\"Điểm nóng chảy của hợp kim thấp hơn 12 °C (báo cáo phòng thí nghiệm #L-221).\"",
"\"Vì mọi người không quan tâm đến chất lượng.\"",
"\"Thủ tục phê duyệt SP-PUR-02 không có tiêu chí chất lượng.\"",
"\"Hợp đồng không có điều khoản PCN.\""
],
"a": 1,
"e": "Câu trả lời <b>mơ hồ, quy kết thái độ</b> không hành động được và không kiểm chứng được. Mỗi \"Why\" cần cụ thể, có bằng chứng.",
"w": [
"Đây là câu trả lời tốt, có bằng chứng.",
"",
"Câu trả lời tốt, cụ thể.",
"Câu trả lời tốt, kiểm chứng được."
]
},
{
"q": "Khi nào thì nên dừng hỏi \"Vì sao\"?",
"o": [
"Sau đúng 5 câu hỏi, vì phương pháp quy định cố định 5 tầng",
"Khi cả đội đã mệt hoặc hết thời gian dành cho buổi họp",
"Khi đến một nguyên nhân nằm trong tầm kiểm soát của mình và nếu sửa được thì sẽ ngăn lỗi tái diễn",
"Khi câu trả lời đã lên đến cấp Tổng giám đốc hoặc Hội đồng quản trị"
],
"a": 2,
"e": "Dừng ở nguyên nhân <b>actionable</b> (hành động được) và <b>preventive</b> (ngăn tái diễn). Đi quá xa (\"vì kinh tế toàn cầu\") cũng không hữu ích.",
"w": [
"Số 5 chỉ là quy ước.",
"Không phải tiêu chí.",
"",
"Không phải tiêu chí."
]
},
{
"q": "Điểm yếu thường gặp của 5 Whys là gì?",
"o": [
"Quá phức tạp với các đội tuyến đầu vì cần nhiều bước tính toán",
"Luôn tìm ra đáp án đúng nên dễ làm đội chủ quan, bỏ bước kiểm chứng và đóng hồ sơ quá sớm",
"Có thể chỉ đi theo một nhánh và bỏ sót nguyên nhân góp phần khác nếu không kết hợp dữ liệu và công cụ khác",
"Cần có chuyên gia thống kê dẫn dắt thì kết quả mới đáng tin"
],
"a": 2,
"e": "5 Whys dễ <b>đi theo một nhánh</b> theo thiên kiến của người dẫn dắt. Kết hợp với fishbone (bề rộng) và dữ liệu (kiểm chứng) để tránh.",
"w": [
"Ngược lại, rất đơn giản.",
"Không phải lúc nào cũng vậy.",
"",
"Không cần."
]
},
{
"q": "Câu trả lời ở một tầng là \"Vì người vận hành quên.\" Câu \"Vì sao\" tiếp theo nên là gì?",
"o": [
"Không cần hỏi tiếp, vì đã tìm ra nguyên nhân gốc là lỗi của con người; chỉ cần nhắc nhở người đó",
"\"Vì sao lại có thể quên? Điều gì trong quy trình khiến bước này dễ bị bỏ sót (không có checklist, không có poka-yoke)?\"",
"\"Ai đã tuyển và đào tạo người vận hành này, và người đó có đủ năng lực cho vị trí này không?\"",
"\"Vì sao người vận hành lại lười và thiếu tập trung trong ca làm việc hôm đó?\""
],
"a": 1,
"e": "Hỏi tiếp về <b>hệ thống</b>: thiếu checklist, thiếu cơ chế chống sai (poka-yoke), thiết kế khiến dễ quên. Hành động hệ thống bền vững hơn nhắc nhở cá nhân.",
"w": [
"Human error hiếm khi là root cause cuối cùng.",
"",
"Hướng tới đổ lỗi.",
"Quy kết thái độ."
]
},
{
"q": "\"Poka-yoke\" là gì?",
"o": [
"Một giải thưởng chất lượng của Nhật trao cho nhà máy không có lỗi trong năm",
"Một loại đánh giá (audit) nội bộ theo tiêu chuẩn Nhật Bản",
"Thiết bị hoặc cách làm chống sai lỗi, ngăn chặn hoặc phát hiện ngay lỗi",
"Một video đào tạo an toàn cho công nhân mới vào nghề"
],
"a": 2,
"e": "<b>Poka-yoke</b>: ví dụ đồ gá chỉ cho lắp fuse đúng chiều, cảm biến báo khi thiếu vít. Đây là corrective action mạnh hơn \"đào tạo lại\" hay \"nhắc nhở\".",
"w": [
"Không phải.",
"Không phải.",
"",
"Không phải."
]
},
{
"q": "Xếp các hành động khắc phục từ yếu nhất đến mạnh nhất.",
"o": [
"Loại bỏ nguyên nhân bằng thay đổi thiết kế/hệ thống → poka-yoke phát hiện → đào tạo → biển cảnh báo/nhắc nhở tại chuyền",
"Đào tạo luôn là hành động mạnh nhất, rồi đến biển cảnh báo, poka-yoke và thay đổi thiết kế là yếu nhất",
"Biển cảnh báo/nhắc nhở → đào tạo → poka-yoke phát hiện → loại bỏ nguyên nhân bằng thay đổi thiết kế/hệ thống",
"Mọi hành động đều hiệu quả như nhau, miễn là có người phụ trách và hạn hoàn thành rõ ràng"
],
"a": 2,
"e": "Thứ tự hiệu quả (hierarchy of controls): <b>loại bỏ nguyên nhân</b> &gt; <b>ngăn chặn tự động</b> &gt; <b>phát hiện tự động</b> &gt; đào tạo &gt; cảnh báo. Khi viết 8D cho Client, họ đánh giá cao hành động ở các cấp mạnh.",
"w": [
"Ngược thứ tự.",
"Đào tạo dễ bị quên.",
"",
"Hiệu quả khác nhau rất lớn."
]
},
{
"q": "Nên ghi lại kết quả 5 Whys trong báo cáo 8D gửi khách hàng thế nào?",
"o": [
"Toàn bộ chuỗi phát sinh và chuỗi lọt lỗi, mỗi câu trả lời kèm bằng chứng, các nguyên nhân gốc, và hành động khắc phục tương ứng có người phụ trách và hạn chót",
"Chỉ ghi nguyên nhân gốc cuối cùng và hành động khắc phục, để báo cáo ngắn gọn, dễ đọc cho khách hàng và tập trung vào kết quả",
"Chỉ đính kèm ảnh chụp bảng trắng của buổi họp 5 Whys, vì đó là bản gốc trung thực nhất",
"Không cần đưa vào báo cáo, vì 5 Whys là việc phân tích nội bộ và khách hàng chỉ quan tâm kết quả"
],
"a": 0,
"e": "Client muốn thấy <b>chuỗi lập luận có bằng chứng</b>. Một 8D mạnh có 2 chuỗi Why (occurrence/escape), mỗi chuỗi dẫn tới root cause + action.",
"w": [
"",
"Thiếu logic để Client đánh giá.",
"Khó đọc, thiếu bằng chứng.",
"Client cần thấy lập luận."
]
},
{
"q": "Câu nào nêu tốt nhất nguyên nhân gốc mang tính hệ thống?",
"o": [
"\"Cầu chì nhiệt trong các lô 2411–2414 bị hỏng, ngắt ở 168–176 °C thay vì 185 °C. Chúng tôi đã thay toàn bộ cầu chì lỗi trong kho và sẽ kiểm tra kỹ hơn các lô tiếp theo.\"",
"\"Nhà cung cấp B đã lừa chúng tôi khi tự ý đổi hợp kim mà không báo trước. Chúng tôi đang xem xét chấm dứt hợp đồng và chuyển sang nhà cung cấp khác có uy tín hơn trong tháng tới.\"",
"\"Quy trình phê duyệt nhà cung cấp của chúng tôi không yêu cầu đánh giá chất lượng hay kiểm soát thông báo thay đổi đối với linh kiện an toàn trọng yếu, khiến một thay đổi hợp kim không được báo trước lọt vào sản xuất.\"",
"\"Chất lượng là việc của tất cả mọi người. Sự cố lần này cho thấy toàn công ty cần nâng cao ý thức chất lượng, từ phòng mua hàng đến sản xuất và kiểm tra đầu vào.\""
],
"a": 2,
"e": "Root cause viết chuẩn: <b>khuyết điểm của quy trình</b> + <b>hậu quả cụ thể</b>. Nhận trách nhiệm hệ thống của mình khiến Client tin bạn sẽ sửa tận gốc. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Our supplier approval process did not require quality qualification or change-notification controls for safety-critical parts, allowing an unannounced alloy change to reach production.</i></span>",
"w": [
"Chỉ là triệu chứng.",
"Quy kết, không hệ thống.",
"",
"Khẩu hiệu, không phải root cause."
]
},
{
"q": "Làm sao kiểm chứng nguyên nhân gốc trước khi triển khai rộng?",
"o": [
"Cứ coi là đúng vì cả đội đã thống nhất, rồi triển khai rộng và theo dõi phản hồi của khách hàng",
"Bật/tắt nguyên nhân: cầu chì hợp kim cũ đạt thử nghiệm ngắt, cầu chì hợp kim mới không đạt; và hàng trả về giảm sau khi quay lại hợp kim cũ",
"Hỏi nhà cung cấp B có đồng ý với kết luận không, nếu họ xác nhận thì coi như đã kiểm chứng",
"Chờ đến kỳ đánh giá nội bộ sau để chuyên gia đánh giá xem xét lại toàn bộ phân tích"
],
"a": 1,
"e": "Phép thử \"<b>bật/tắt nguyên nhân</b>\": nếu đưa nguyên nhân vào thì lỗi xuất hiện, bỏ ra thì lỗi biến mất → nhân quả được xác nhận.",
"w": [
"Không có bằng chứng.",
"",
"Ý kiến không thay thế dữ liệu.",
"Quá chậm."
]
},
{
"q": "5 Whys liên quan thế nào đến công cụ tiếp theo là Pareto?",
"o": [
"Không liên quan, hai công cụ dùng cho hai loại vấn đề hoàn toàn khác nhau",
"5 Whys dùng để xếp hạng vấn đề, còn Pareto dùng để tìm nguyên nhân gốc",
"Pareto thay thế 5 Whys khi có nhiều hơn một vấn đề cần phân tích",
"Khi có nhiều vấn đề cùng cần xử lý, Pareto giúp quyết định nên chạy 5 Whys cho vấn đề nào trước"
],
"a": 3,
"e": "Nguồn lực có hạn: <b>Pareto</b> chọn vấn đề lớn nhất, <b>5 Whys</b> đào sâu vấn đề đó.",
"w": [
"Có liên hệ.",
"Đó là việc của Pareto.",
"Không thay thế, bổ sung.",
""
]
}
]
},
{
"id": "qa3l4",
"module": "qa3",
"no": 4,
"title": "Pareto Analysis (80/20)",
"summary": "Xếp hạng vấn đề theo tần suất và chi phí, đọc đường tích luỹ, chọn \"vital few\" để tập trung nguồn lực.",
"time": "25 phút",
"sections": [
{
"ic": "📊",
"h": "Nguyên lý Pareto",
"html": "<p><b>Pareto principle</b> (80/20): khoảng 80% hậu quả đến từ khoảng 20% nguyên nhân. Trong chất lượng: phần lớn lỗi đến từ số ít loại lỗi (<b>vital few</b>), phần còn lại là <b>useful many</b> (trivial many).</p>\n<p>80/20 là <b>quy luật kinh nghiệm</b>, không phải con số chính xác: có thể là 70/30 hoặc 90/10.</p>\n"
},
{
"ic": "🛠️",
"h": "Vẽ Pareto Chart",
"html": "<ol class=\"steps\">\n<li>Chọn chỉ số: tần suất (số lần), chi phí, thời gian ngừng máy...</li>\n<li>Xếp hạng các nhóm từ lớn tới nhỏ; nhóm \"Other\" luôn để cuối.</li>\n<li>Vẽ cột (trục trái) và đường <b>tỉ lệ tích luỹ (cumulative %)</b> (trục phải).</li>\n<li>Xác định các nhóm nằm trong khoảng 80% tích luỹ đầu tiên → ưu tiên.</li>\n</ol>\n"
},
{
"ic": "💰",
"h": "Tần suất hay chi phí?",
"html": "<p>Loại lỗi xuất hiện nhiều nhất chưa chắc gây thiệt hại lớn nhất. Nên vẽ cả <b>Pareto theo tần suất</b> và <b>Pareto theo chi phí/tác động</b>, đặc biệt khi có lỗi an toàn (luôn ưu tiên dù tần suất thấp).</p>\n<p><b>Nested Pareto</b> (Pareto lồng nhau): sau khi chọn nhóm lớn nhất, vẽ tiếp Pareto bên trong nhóm đó (theo chuyền, theo nguyên nhân) để thu hẹp hơn nữa.</p>\n"
}
],
"caseStudy": "<p><b>Case: Warranty claims Q4</b> (trung tâm bảo hành LotusHome, 400 claims)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Failure mode</th><th class=\"num\">Claims</th><th class=\"num\">Chi phí/claim (USD)</th></tr>\n<tr><td>Inner pot coating peeling</td><td class=\"num\">140</td><td class=\"num\">8</td></tr>\n<tr><td>Lid hinge broken</td><td class=\"num\">100</td><td class=\"num\">12</td></tr>\n<tr><td>Display not lit</td><td class=\"num\">60</td><td class=\"num\">25</td></tr>\n<tr><td>E3 no heating</td><td class=\"num\">46</td><td class=\"num\">60</td></tr>\n<tr><td>Power cord damage</td><td class=\"num\">30</td><td class=\"num\">10</td></tr>\n<tr><td>Other</td><td class=\"num\">24</td><td class=\"num\">15</td></tr>\n<tr><th>Total</th><th class=\"num\">400</th><th></th></tr>\n</table></div>\n",
"recap": [
{
"q": "(Ôn bài) Nên dừng 5 Whys khi:",
"o": [
"Cuộc họp kết thúc hoặc cả đội đã đồng ý",
"Đã hỏi đúng năm câu \"Vì sao\" theo quy định",
"Đã tìm được người hoặc bộ phận để đổ lỗi",
"Đến một nguyên nhân kiểm soát được mà nếu sửa sẽ ngăn tái diễn"
],
"a": 3,
"e": "Dừng ở nguyên nhân <b>actionable</b> và <b>preventive</b>.",
"w": [
"Không phải tiêu chí.",
"Không cố định.",
"Không phải mục tiêu.",
""
]
},
{
"q": "(Ôn bài) Câu \"Người vận hành quên\" nên dẫn đến:",
"o": [
"Kết thúc phân tích vì đã có nguyên nhân",
"Hỏi tiếp vì sao quy trình lại để chuyện đó xảy ra",
"Sa thải hoặc kỷ luật người vận hành đó",
"Bỏ qua và chuyển sang nhánh nguyên nhân khác cho nhanh hơn"
],
"a": 1,
"e": "Hỏi tiếp về <b>hệ thống</b>.",
"w": [
"Chưa tới gốc.",
"",
"Không sửa hệ thống.",
"Bỏ sót."
]
},
{
"q": "(Ôn bài) Thiết bị chống sai lỗi được gọi là:",
"o": [
"Kaizen (cải tiến liên tục)",
"Kanban",
"Gemba",
"Poka-yoke"
],
"a": 3,
"e": "<b>Poka-yoke</b> chống sai.",
"w": [
"Cải tiến liên tục.",
"Tín hiệu kéo.",
"Hiện trường.",
""
]
},
{
"q": "(Ôn bài) Hành động khắc phục mạnh nhất thường là:",
"o": [
"Một biển cảnh báo đặt ngay tại vị trí làm việc",
"Loại bỏ nguyên nhân bằng thay đổi thiết kế hoặc hệ thống",
"Đào tạo lại toàn bộ công nhân liên quan",
"Một email nhắc nhở gửi cho các trưởng ca"
],
"a": 1,
"e": "<b>Loại bỏ nguyên nhân</b> là mạnh nhất.",
"w": [
"Yếu nhất.",
"",
"Dễ quên.",
"Yếu."
]
},
{
"q": "(Ôn bài) Đọc chuỗi từ dưới lên bằng \"vì vậy\" giúp:",
"o": [
"Thay cho việc thu thập dữ liệu ở hiện trường",
"Làm báo cáo dài và đầy đủ hơn",
"Kiểm tra chuỗi nhân quả có hợp logic không",
"Tìm ra người cần chịu trách nhiệm"
],
"a": 2,
"e": "Kiểm tra logic nhân quả.",
"w": [
"Không thay thế.",
"Không phải mục đích.",
"",
"Không phải mục đích."
]
}
],
"questions": [
{
"q": "Xếp theo số khiếu nại, kiểu hỏng nào đứng đầu?",
"o": [
"Gãy bản lề nắp (100)",
"Bong lớp chống dính lòng nồi (140)",
"E3 không nóng (46)",
"Màn hình không sáng (60)"
],
"a": 1,
"e": "Xếp theo tần suất: Coating 140 → Hinge 100 → Display 60 → E3 46 → Cord 30 → Other 24.",
"w": [
"100, đứng thứ 2.",
"",
"46.",
"60."
]
},
{
"q": "Tỷ lệ tích luỹ của hai kiểu hỏng đứng đầu theo tần suất là bao nhiêu?",
"o": [
"60%",
"35%",
"75%",
"80%"
],
"a": 0,
"e": "(140 + 100) ÷ 400 = 240 ÷ 400 = <b>60%</b>.",
"w": [
"",
"Chỉ là coating.",
"Gồm cả display.",
"Chưa tới."
]
},
{
"q": "Cần bao nhiêu nhóm đứng đầu để vượt 75% số khiếu nại theo tần suất?",
"o": [
"1 (chỉ lớp chống dính)",
"3 (lớp chống dính, bản lề, màn hình = 75%)",
"2 (lớp chống dính và bản lề)",
"5 (tất cả trừ nhóm Khác)"
],
"a": 1,
"e": "(140 + 100 + 60) ÷ 400 = 300 ÷ 400 = <b>75%</b>. 3 trên 6 nhóm (50% số nhóm) chiếm 75%: không đúng chính xác 80/20, nhưng vẫn là sự tập trung rõ rệt.",
"w": [
"35%.",
"",
"60%.",
"Thừa."
]
},
{
"q": "Nhóm \"Khác\" (Other) nên đặt ở đâu trên biểu đồ Pareto?",
"o": [
"Luôn ở cuối, bất kể lớn hay nhỏ",
"Ở giữa, theo đúng độ lớn của nó trên trục",
"Đầu tiên, vì nó gom nhiều lỗi",
"Nên xoá đi cho biểu đồ gọn hơn"
],
"a": 0,
"e": "Quy ước: \"<b>Other</b>\" ở cuối. Nếu Other quá lớn (ví dụ thành cột cao nhất), cần tách nhỏ thành các loại cụ thể.",
"w": [
"",
"Quy ước là để cuối.",
"Other luôn để cuối.",
"Không xoá dữ liệu."
]
},
{
"q": "Tính tổng chi phí của các khiếu nại E3.",
"o": [
"46 USD",
"600 USD",
"2.760 USD",
"4.600 USD"
],
"a": 2,
"e": "46 × 60 = <b>2.760 USD</b>.",
"w": [
"Đó là số claims.",
"Sai.",
"",
"Sai."
]
},
{
"q": "Kiểu hỏng nào có tổng chi phí bảo hành cao nhất?",
"o": [
"Bong lớp chống dính (1.120 USD)",
"Bản lề nắp (1.200 USD)",
"E3 không nóng (2.760 USD)",
"Màn hình (1.500 USD)"
],
"a": 2,
"e": "Theo chi phí: E3 2.760 → Display 1.500 → Hinge 1.200 → Coating 1.120 → Other 360 → Cord 300. Thứ hạng <b>thay đổi hoàn toàn</b> so với Pareto tần suất.",
"w": [
"Thấp hơn E3.",
"Thấp hơn E3.",
"",
"Thấp hơn E3."
]
},
{
"q": "So sánh Pareto theo tần suất và theo chi phí cho ta bài học gì?",
"o": [
"Tần suất luôn là thước đo đúng, vì lỗi xảy ra nhiều nhất là lỗi khách hàng gặp nhiều nhất",
"Biểu đồ Pareto không đáng tin, vì hai cách xếp hạng cho ra kết quả mâu thuẫn",
"Chi phí luôn là thước đo đúng, vì mọi vấn đề cuối cùng đều quy về tiền",
"Thứ tự ưu tiên tuỳ vào thước đo; tần suất, chi phí và mức nghiêm trọng (an toàn) có thể xếp hạng vấn đề khác nhau"
],
"a": 3,
"e": "Chọn chỉ số phù hợp <b>mục tiêu</b>: giảm khiếu nại (tần suất), giảm chi phí bảo hành (chi phí), bảo vệ an toàn (severity). Trình bày cả hai giúp Management ra quyết định đầy đủ.",
"w": [
"Có thể bỏ sót vấn đề tốn kém.",
"Công cụ đúng, chỉ cần chọn chỉ số phù hợp.",
"Bỏ qua trải nghiệm khách hàng ở lỗi thường gặp.",
""
]
},
{
"q": "E3 còn là vấn đề có thể liên quan đến an toàn (bảo vệ nhiệt). Nên ưu tiên nó thế nào?",
"o": [
"Ưu tiên cao nhất bất kể tần suất, vì ảnh hưởng về an toàn và chi phí là lớn nhất",
"Ưu tiên thấp vì chỉ chiếm 11,5% khiếu nại, xử lý sau các lỗi phổ biến hơn trong danh sách",
"Ưu tiên trung bình, xếp sau lớp chống dính và bản lề theo tần suất",
"Bỏ qua cho đến khi số khiếu nại vượt 100 thì mới đưa vào danh sách"
],
"a": 0,
"e": "<b>Safety first</b>: vấn đề an toàn luôn được ưu tiên dù tần suất thấp. Pareto là công cụ hỗ trợ, không thay thế phán đoán rủi ro.",
"w": [
"",
"Bỏ qua yếu tố an toàn.",
"An toàn luôn ưu tiên.",
"Không chấp nhận được."
]
},
{
"q": "Tổng chi phí bảo hành quý 4 của tất cả kiểu hỏng là:",
"o": [
"4.000 USD",
"9.600 USD",
"7.240 USD",
"2.760 USD"
],
"a": 2,
"e": "1.120 + 1.200 + 1.500 + 2.760 + 300 + 360 = <b>7.240 USD</b>.",
"w": [
"Sai.",
"Sai.",
"",
"Chỉ là E3."
]
},
{
"q": "E3 và Màn hình cộng lại chiếm bao nhiêu phần trăm tổng chi phí bảo hành?",
"o": [
"Khoảng 21%",
"Khoảng 59%",
"Khoảng 38%",
"Khoảng 80%"
],
"a": 1,
"e": "(2.760 + 1.500) ÷ 7.240 = 4.260 ÷ 7.240 ≈ <b>59%</b>. 2 trên 6 nhóm chiếm gần 60% chi phí.",
"w": [
"Sai.",
"",
"Chỉ là E3.",
"Chưa tới."
]
},
{
"q": "Với lỗi bong lớp chống dính (140 khiếu nại), Pareto lồng (nested Pareto) trông thế nào?",
"o": [
"Vẽ lại đúng biểu đồ Pareto cũ nhưng chỉ giữ cột lỗi chống dính",
"Một biểu đồ tròn của tất cả khiếu nại, tách riêng phần lỗi chống dính để thấy tỉ trọng",
"Một biểu đồ Gantt của các ngày sửa chữa lỗi chống dính theo từng trung tâm bảo hành",
"Một biểu đồ Pareto thứ hai bên trong nhóm lỗi chống dính, ví dụ theo nhà cung cấp lòng nồi, lô sản xuất hoặc điều kiện sử dụng"
],
"a": 3,
"e": "<b>Nested Pareto</b> đi sâu vào nhóm lớn nhất. Ví dụ phát hiện 85% coating peeling từ pot của Supplier A (đã bị reject IQC ở Mô-đun 2) → hành động tập trung.",
"w": [
"Không thêm thông tin.",
"Không phải nested Pareto.",
"Không liên quan.",
""
]
},
{
"q": "Đường tích luỹ trên biểu đồ Pareto thể hiện gì?",
"o": [
"Xu hướng số khiếu nại theo thời gian trong quý",
"Tổng phần trăm cộng dồn khi thêm lần lượt các nhóm từ lớn đến nhỏ",
"Giới hạn kiểm soát trên của số khiếu nại",
"Giá trị trung bình của từng cột trong biểu đồ"
],
"a": 1,
"e": "Đường tích luỹ giúp xác định nhanh <b>\"vital few\"</b>: các nhóm trước điểm 80%.",
"w": [
"Pareto không theo thời gian.",
"",
"Không có trong Pareto.",
"Không đúng."
]
},
{
"q": "Sau khi giải quyết triệt để lỗi bong lớp chống dính, biểu đồ Pareto sẽ ra sao?",
"o": [
"Giữ nguyên thứ hạng, chỉ cột chống dính thấp đi",
"Mọi vấn đề còn lại cũng biến mất theo",
"Xuất hiện thứ hạng mới; vấn đề lớn tiếp theo (ví dụ bản lề) trở thành trọng tâm mới",
"Không dùng Pareto được nữa vì đã hết vấn đề chính, cần chuyển sang công cụ khác như FMEA"
],
"a": 2,
"e": "Pareto là công cụ <b>lặp lại</b>: giải quyết vấn đề lớn nhất, vẽ lại, chọn vấn đề tiếp theo. Đó là cải tiến liên tục.",
"w": [
"Dữ liệu sẽ thay đổi.",
"Không đúng.",
"",
"Vẫn dùng được."
]
},
{
"q": "Làm sao dùng Pareto để xác nhận một cải tiến đã có hiệu quả?",
"o": [
"Vẽ một lần lúc bắt đầu dự án và lưu làm tài liệu tham khảo",
"Chỉ đếm chiều cao cột cao nhất trước và sau cải tiến",
"Đổi nhóm phân loại sau khi cải tiến cho phù hợp với tình hình mới",
"So sánh biểu đồ Pareto trước và sau, dùng cùng thang đo và cùng độ dài khoảng thời gian"
],
"a": 3,
"e": "<b>Before/after Pareto</b> trên cùng thang đo: cột mục tiêu phải giảm rõ, các cột khác không tăng (không có tác dụng phụ).",
"w": [
"Không có so sánh.",
"Thiếu bức tranh tổng thể.",
"Không so sánh được.",
""
]
},
{
"q": "Nhận định nào về quy tắc 80/20 là đúng?",
"o": [
"Đó là một định luật toán học chính xác: luôn đúng 80% hệ quả từ 20% nguyên nhân",
"Đó là quy tắc kinh nghiệm cho thấy thường chỉ một số ít nguyên nhân tạo ra phần lớn hệ quả",
"Nghĩa là 80% nhân viên đóng góp rất ít cho kết quả của công ty",
"Chỉ áp dụng cho bán hàng và doanh thu, không dùng cho chất lượng"
],
"a": 1,
"e": "80/20 là <b>heuristic</b>. Giá trị thật: buộc ta tập trung nguồn lực vào số ít vấn đề quan trọng.",
"w": [
"Chỉ là quy luật kinh nghiệm.",
"",
"Hiểu sai.",
"Áp dụng rộng."
]
},
{
"q": "Đội muốn xử lý cùng lúc cả 6 kiểu hỏng. Lời khuyên của bạn là gì?",
"o": [
"Tốt, càng xử lý nhiều kiểu hỏng cùng lúc thì khiếu nại càng giảm nhanh, nên chia đều nguồn lực cho cả 6 nhóm",
"Chờ sang năm khi có thêm ngân sách và nhân sự để xử lý đồng thời cả 6 kiểu hỏng",
"Chỉ xử lý nhóm \"Khác\" trước, vì đó là nhóm gom nhiều lỗi chưa rõ nguyên nhân nhất",
"Tập trung vào số ít quan trọng (vital few): E3 vì an toàn/chi phí, rồi lớp chống dính và bản lề vì tần suất, để đạt tác động lớn nhất với nguồn lực có hạn"
],
"a": 3,
"e": "Nguồn lực có hạn: <b>focus</b> là nguyên tắc của Pareto. Dự án tập trung hoàn thành tốt hơn nhiều dự án dang dở.",
"w": [
"Phân tán nguồn lực.",
"Chậm trễ.",
"Nhỏ nhất.",
""
]
},
{
"q": "Nguồn dữ liệu nào KHÔNG phù hợp để làm Pareto đáng tin cậy?",
"o": [
"Khiếu nại bảo hành đã mã hoá theo kiểu hỏng được định nghĩa rõ từ hệ thống bảo hành",
"Phiếu kiểm tra có cấu trúc",
"Khiếu nại dạng văn bản tự do chưa phân loại, đếm theo cảm tính",
"Cơ sở dữ liệu NCR"
],
"a": 2,
"e": "Pareto đáng tin cần <b>dữ liệu đã phân loại nhất quán</b>. Free-text phải được mã hoá (coding) theo danh mục rõ ràng trước.",
"w": [
"Nguồn tốt.",
"Nguồn tốt.",
"",
"Nguồn tốt."
]
},
{
"q": "Câu nào trình bày tốt nhất kết quả Pareto?",
"o": [
"\"Lỗi bong lớp chống dính chiếm nhiều khiếu nại nhất (140), nên chúng tôi sẽ dồn toàn bộ nguồn lực vào lỗi này. E3 chỉ có 46 khiếu nại nên tạm thời chưa ưu tiên.\"",
"\"Chúng tôi có nhiều loại khiếu nại trong quý 4, gồm lớp chống dính, bản lề, màn hình, E3 và một số lỗi khác. Chúng tôi sẽ cố gắng giảm tất cả các loại khiếu nại trong quý tới.\"",
"\"Theo tần suất, lớp chống dính, bản lề và màn hình chiếm 75% khiếu nại quý 4. Theo chi phí, riêng E3 chiếm 38% chi phí bảo hành và liên quan đến an toàn, nên đây là ưu tiên số một, tiếp theo là lớp chống dính và bản lề.\"",
"\"Mọi vấn đề đều quan trọng như nhau với khách hàng, nên chúng tôi không xếp hạng mà sẽ xử lý tất cả 6 kiểu hỏng cùng lúc, mỗi kiểu một nhóm phụ trách riêng.\""
],
"a": 2,
"e": "Trình bày cả <b>hai góc nhìn</b> và kết luận ưu tiên rõ ràng. 2.760 ÷ 7.240 ≈ 38%. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>By frequency, coating, hinge and display account for 75% of Q4 claims. By cost, E3 alone is 38% of warranty spend and is safety-related, so it is our first priority, followed by coating and hinge.</i></span>",
"w": [
"Bỏ qua chi phí và an toàn.",
"Không có insight.",
"",
"Trái với nguyên lý Pareto."
]
},
{
"q": "Pareto và biểu đồ xương cá thường được dùng cùng nhau. Theo thứ tự nào?",
"o": [
"Xương cá trước để xếp hạng vấn đề theo tần suất, rồi Pareto để liệt kê nguyên nhân tiềm năng theo 6M",
"Pareto để chọn vấn đề lớn nhất, rồi xương cá/5 Whys để tìm nguyên nhân, rồi Pareto lần nữa trên các nguyên nhân đã kiểm chứng nếu cần",
"Không bao giờ được kết hợp, vì hai công cụ cho ra kết luận khác nhau",
"Chỉ dùng một trong hai, tuỳ theo dữ liệu có sẵn"
],
"a": 1,
"e": "Pareto (chọn vấn đề) → Fishbone (liệt kê nguyên nhân) → 5 Whys (đào sâu) → Pareto nguyên nhân (nếu nhiều nguyên nhân cùng góp phần).",
"w": [
"Vai trò bị đảo ngược.",
"",
"Kết hợp rất hiệu quả.",
"Hạn chế khả năng phân tích."
]
},
{
"q": "So với Pareto, mục đích chính của công cụ tiếp theo là FMEA là gì?",
"o": [
"FMEA lường trước các lỗi có thể xảy ra và xếp ưu tiên phòng ngừa theo mức rủi ro",
"FMEA xếp hạng các lỗi đã xảy ra theo tần suất và chi phí bảo hành",
"FMEA là một loại biểu đồ kiểm soát dùng để theo dõi lỗi theo thời gian",
"FMEA thay thế 8D khi lỗi đã xảy ra ngoài thị trường"
],
"a": 0,
"e": "Pareto nhìn <b>quá khứ</b> (lỗi đã xảy ra). FMEA nhìn <b>tương lai</b> (lỗi có thể xảy ra). Kết hợp cả hai là phòng ngừa toàn diện.",
"w": [
"",
"Đó là Pareto.",
"Không đúng.",
"Không thay thế."
]
}
]
},
{
"id": "qa3l5",
"module": "qa3",
"no": 5,
"title": "FMEA – Failure Mode & Effects Analysis",
"summary": "Phân tích rủi ro trước khi xảy ra: Severity, Occurrence, Detection, RPN và Action Priority, cập nhật FMEA sau sự cố.",
"time": "30 phút",
"sections": [
{
"ic": "⚠️",
"h": "FMEA là gì?",
"html": "<p><b>FMEA</b> là phương pháp có cấu trúc để nhận diện <b>các cách sản phẩm/quá trình có thể hỏng</b> (failure modes), hậu quả (effects), nguyên nhân (causes) và kiểm soát hiện có, rồi ưu tiên hành động phòng ngừa.</p>\n<ul>\n<li><b>DFMEA</b> (Design FMEA): rủi ro từ thiết kế sản phẩm.</li>\n<li><b>PFMEA</b> (Process FMEA): rủi ro từ quá trình sản xuất/dịch vụ.</li>\n</ul>\n"
},
{
"ic": "🔢",
"h": "S – O – D và RPN",
"html": "<ul>\n<li><b>Severity (S, 1–10):</b> mức nghiêm trọng của hậu quả với khách hàng. 9–10: ảnh hưởng an toàn/pháp luật.</li>\n<li><b>Occurrence (O, 1–10):</b> khả năng nguyên nhân xảy ra.</li>\n<li><b>Detection (D, 1–10):</b> khả năng kiểm soát hiện có phát hiện lỗi trước khi tới khách. <b>10 = gần như không phát hiện được</b>; 1 = chắc chắn phát hiện.</li>\n<li><b>RPN = S × O × D</b> (1–1.000).</li>\n</ul>\n<div class=\"note warn\">⚠️ RPN có hạn chế: S=10, O=2, D=2 (RPN 40) nguy hiểm hơn S=4, O=5, D=5 (RPN 100). Chuẩn AIAG–VDA FMEA (2019) dùng <b>Action Priority (AP: High / Medium / Low)</b> ưu tiên Severity trước, rồi Occurrence, rồi Detection.</div>\n"
},
{
"ic": "🛡️",
"h": "Hành động và cập nhật",
"html": "<ul>\n<li>Giảm <b>Severity</b>: chỉ bằng thay đổi thiết kế.</li>\n<li>Giảm <b>Occurrence</b>: loại bỏ/giảm nguyên nhân (poka-yoke phòng ngừa, đổi vật liệu, kiểm soát nhà cung cấp).</li>\n<li>Giảm <b>Detection</b> rating: thêm/cải thiện kiểm soát phát hiện (test tự động, SPC).</li>\n</ul>\n<p>Sau mỗi hành động, đánh giá lại S, O, D. FMEA là <b>tài liệu sống</b>: cập nhật khi có thay đổi thiết kế, quá trình, nhà cung cấp, và sau mỗi sự cố thực tế (lessons learned từ 8D).</p>\n"
}
],
"caseStudy": "<p><b>Case: PFMEA – RC-500 Assembly (trích)</b></p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>#</th><th>Failure mode</th><th>Effect</th><th>Cause</th><th class=\"num\">S</th><th class=\"num\">O</th><th class=\"num\">D</th></tr>\n<tr><td>1</td><td>Thermal fuse trips too early</td><td>No heating (E3)</td><td>Supplier alloy change</td><td class=\"num\">7</td><td class=\"num\">6</td><td class=\"num\">8</td></tr>\n<tr><td>2</td><td>Thermal fuse does not trip</td><td>Overheating, fire risk</td><td>Wrong fuse rating installed</td><td class=\"num\">10</td><td class=\"num\">2</td><td class=\"num\">4</td></tr>\n<tr><td>3</td><td>Lid screw loose</td><td>Lid rattles</td><td>Torque not applied</td><td class=\"num\">4</td><td class=\"num\">5</td><td class=\"num\">5</td></tr>\n<tr><td>4</td><td>Power cord pinched</td><td>Insulation damage, shock risk</td><td>Cord routing not guided</td><td class=\"num\">9</td><td class=\"num\">3</td><td class=\"num\">6</td></tr>\n<tr><td>5</td><td>Label misprint</td><td>Cosmetic complaint</td><td>Printer misalignment</td><td class=\"num\">2</td><td class=\"num\">4</td><td class=\"num\">3</td></tr>\n</table></div>\n<p class=\"small muted\">Lưu ý: dòng #1 được bổ sung sau sự cố E3 (trước đó FMEA không có).</p>\n",
"recap": [
{
"q": "(Ôn bài) Nguyên lý Pareto cho thấy:",
"o": [
"Nên giải quyết vấn đề theo thứ tự bảng chữ cái",
"Mọi nguyên nhân đều như nhau",
"80% nhân viên làm việc kém hiệu quả",
"Một số ít nguyên nhân tạo ra phần lớn hệ quả"
],
"a": 3,
"e": "Tập trung vào <b>vital few</b>.",
"w": [
"Không.",
"Ngược lại.",
"Hiểu sai.",
""
]
},
{
"q": "(Ôn bài) Trên biểu đồ Pareto, nhóm \"Khác\" đặt ở:",
"o": [
"Cuối cùng",
"Ở giữa",
"Đầu tiên",
"Không đặt đâu cả"
],
"a": 0,
"e": "\"Other\" luôn ở cuối.",
"w": [
"",
"Không.",
"Không.",
"Không xoá."
]
},
{
"q": "(Ôn bài) Pareto theo tần suất và theo chi phí có thể xếp hạng vấn đề khác nhau:",
"o": [
"Sai",
"Đúng",
"Chỉ với dịch vụ",
"Chỉ khi có 3 nhóm"
],
"a": 1,
"e": "Chọn chỉ số theo mục tiêu.",
"w": [
"Ví dụ E3 đứng thứ 4 theo tần suất nhưng thứ 1 theo chi phí.",
"",
"Không.",
"Không."
]
},
{
"q": "(Ôn bài) Một lỗi liên quan an toàn nhưng tần suất thấp nên được:",
"o": [
"Bỏ qua",
"Xem xét vào năm sau",
"Gộp vào nhóm \"Khác\"",
"Ưu tiên xử lý"
],
"a": 3,
"e": "<b>Safety first</b>.",
"w": [
"Không.",
"Không.",
"Không.",
""
]
},
{
"q": "(Ôn bài) Pareto nhìn về quá khứ; công cụ nào lường trước lỗi trong tương lai?",
"o": [
"Phiếu kiểm tra (Check Sheet)",
"Biểu đồ tần suất (Histogram)",
"FMEA",
"5 Whys"
],
"a": 2,
"e": "<b>FMEA</b> phòng ngừa trước.",
"w": [
"Thu thập dữ liệu.",
"Phân phối.",
"",
"Phân tích nguyên nhân lỗi đã xảy ra."
]
}
],
"questions": [
{
"q": "Mục tiêu chính của FMEA là gì?",
"o": [
"Phân tích các lỗi đã xảy ra ngoài thị trường để tìm nguyên nhân gốc và lập báo cáo cho khách hàng",
"Nhận diện các lỗi tiềm ẩn và xếp ưu tiên hành động để ngăn ngừa hoặc phát hiện chúng trước khi đến tay khách hàng",
"Tính chi phí bảo hành dự kiến cho từng kiểu lỗi để lập ngân sách năm sau",
"Lập lịch sản xuất và phân bổ nguồn lực cho các chuyền theo mức rủi ro"
],
"a": 1,
"e": "FMEA là công cụ <b>proactive</b> (chủ động). Lý tưởng là làm từ giai đoạn thiết kế, trước Gate G1–G2.",
"w": [
"Đó là 8D/RCA, dù FMEA được cập nhật từ chúng.",
"",
"Không phải mục tiêu chính.",
"Không liên quan."
]
},
{
"q": "Tính RPN cho dòng #1 (S7, O6, D8).",
"o": [
"21",
"168",
"336",
"480"
],
"a": 2,
"e": "RPN = 7 × 6 × 8 = <b>336</b>.",
"w": [
"Đó là tổng.",
"Sai.",
"",
"Sai."
]
},
{
"q": "Tính RPN cho dòng #2 (S10, O2, D4).",
"o": [
"80",
"16",
"40",
"200"
],
"a": 0,
"e": "RPN = 10 × 2 × 4 = <b>80</b>.",
"w": [
"",
"Tổng.",
"Sai.",
"Sai."
]
},
{
"q": "Tính RPN cho dòng #3 (S4, O5, D5).",
"o": [
"45 (S × O + D)",
"14 (S + O + D)",
"25 (O × D)",
"100"
],
"a": 3,
"e": "RPN = 4 × 5 × 5 = <b>100</b>.",
"w": [
"Sai.",
"Tổng.",
"Chỉ O × D.",
""
]
},
{
"q": "Dòng #2 (RPN 80) có RPN thấp hơn dòng #3 (RPN 100). Dòng #3 có nên được ưu tiên hơn không?",
"o": [
"Không; dòng #2 có mức nghiêm trọng (Severity) 10 (nguy cơ cháy), nên cần ưu tiên cao dù RPN thấp hơn",
"Có, luôn làm theo thứ tự RPN từ cao xuống thấp, vì RPN đã tính đủ cả ba yếu tố S, O và D",
"Bỏ qua cả hai, vì RPN đều dưới 120 là ngưỡng hành động thường dùng",
"Chỉ khi khách hàng yêu cầu xử lý dòng #2 trước thì mới đổi thứ tự ưu tiên"
],
"a": 0,
"e": "Đây là hạn chế lớn của <b>RPN</b>. Theo <b>AIAG–VDA Action Priority</b>, Severity 9–10 kết hợp Occurrence/Detection không thấp thường là <b>High</b>. Nguyên tắc: <i>\"Severity first.\"</i>",
"w": [
"",
"RPN có thể đánh lừa.",
"Không chấp nhận được.",
"Trách nhiệm an toàn là của nhà sản xuất."
]
},
{
"q": "Điểm phát hiện (Detection) bằng 8 ở dòng #1 nghĩa là gì?",
"o": [
"Lỗi rất dễ phát hiện bằng các biện pháp kiểm tra hiện tại",
"Các biện pháp kiểm soát hiện tại khó phát hiện lỗi trước khi đến tay khách hàng",
"Có 8 người kiểm tra cầu chì ở các công đoạn khác nhau",
"Điểm phát hiện không liên quan đến mức ưu tiên của dòng này"
],
"a": 1,
"e": "Thang D ngược: <b>10 = gần như không phát hiện</b>. D = 8 phản ánh đúng thực tế: IQC chỉ kiểm ngoại quan fuse.",
"w": [
"Ngược lại.",
"",
"Không phải ý nghĩa.",
"Rất quan trọng."
]
},
{
"q": "Hành động nào giúp giảm điểm khả năng xảy ra (Occurrence) của dòng #1?",
"o": [
"Thiết kế lại sản phẩm để không cần dùng cầu chì nhiệt nữa",
"Bổ sung thử nhiệt độ ngắt theo mẫu tại IQC cho từng lô cầu chì nhận về trước khi đưa vào sản xuất",
"Thoả thuận chất lượng với nhà cung cấp có yêu cầu PCN, đánh giá nhà cung cấp, và thông số hợp kim được phê duyệt",
"Ghi cảnh báo trong sách hướng dẫn để người dùng không nấu quá lâu"
],
"a": 2,
"e": "<b>Occurrence</b> giảm khi <b>nguyên nhân</b> ít khả năng xảy ra: kiểm soát thay đổi ở nhà cung cấp. Đây chính là corrective action từ 5 Whys.",
"w": [
"Thay đổi thiết kế, có thể ảnh hưởng S; và fuse là bảo vệ an toàn.",
"Đó là cải thiện Detection.",
"",
"Không giảm khả năng xảy ra."
]
},
{
"q": "Hành động nào giúp cải thiện (hạ) điểm phát hiện (Detection) của dòng #1?",
"o": [
"Yêu cầu nhà cung cấp quay lại hợp kim cũ có điểm nóng chảy cao hơn",
"Giảm giá bán nồi để bù cho khách hàng gặp lỗi",
"Bổ sung thử nhiệt độ ngắt theo mẫu tại IQC cho từng lô cầu chì",
"Đào tạo nhân viên bán hàng cách giải thích lỗi E3"
],
"a": 2,
"e": "Thêm phép thử chức năng tại IQC giúp <b>phát hiện</b> lô fuse sai trước khi lắp ráp → D có thể giảm từ 8 xuống khoảng 3–4.",
"w": [
"Đó là Occurrence.",
"Không liên quan.",
"",
"Không liên quan."
]
},
{
"q": "Sau cả hai hành động, dòng #1 được chấm lại: S7, O2, D3. RPN mới là bao nhiêu?",
"o": [
"336",
"12",
"21",
"42"
],
"a": 3,
"e": "7 × 2 × 3 = <b>42</b>, giảm 87,5% so với 336. Severity không đổi vì hậu quả (không nấu được) vẫn như cũ nếu lỗi xảy ra.",
"w": [
"RPN cũ.",
"Tổng, không phải tích.",
"Sai.",
""
]
},
{
"q": "Làm sao giảm mức nghiêm trọng (Severity) của một kiểu lỗi?",
"o": [
"Chỉ bằng cách thay đổi thiết kế để hậu quả bớt nghiêm trọng",
"Bằng cách kiểm soát nhà cung cấp linh kiện tốt hơn",
"Bằng cách kiểm tra nhiều hơn ở mọi công đoạn",
"Thương lượng với khách hàng để hạ mức nghiêm trọng"
],
"a": 0,
"e": "<b>Severity</b> gắn với <b>hậu quả</b>. Chỉ thay đổi thiết kế mới đổi được hậu quả, ví dụ thêm lớp bảo vệ thứ hai để tránh cháy nếu fuse không ngắt.",
"w": [
"",
"Ảnh hưởng Occurrence.",
"Ảnh hưởng Detection.",
"Không phải cách giảm rủi ro thật."
]
},
{
"q": "Dòng #1 chưa có trong FMEA trước sự cố E3. Điều này cho thấy gì?",
"o": [
"FMEA chưa đầy đủ; lỗi ngoài thị trường và bài học từ 8D phải được đưa ngược vào để cập nhật FMEA",
"FMEA vô dụng và nên thay bằng phân tích 8D sau mỗi sự cố",
"Sự cố này không thể lường trước được, nên FMEA không có lỗi gì và không cần cập nhật",
"FMEA chỉ nên làm một lần khi phát triển sản phẩm mới"
],
"a": 0,
"e": "Vòng phản hồi: <b>8D (D7) → cập nhật FMEA</b>. Câu hỏi audit hay gặp: <i>\"Was this failure mode in your FMEA? If not, why not?\"</i>",
"w": [
"",
"Công cụ đúng, cách làm chưa tốt.",
"Thay đổi nhà cung cấp là rủi ro có thể dự đoán.",
"FMEA là tài liệu sống."
]
},
{
"q": "Giữa dòng #2 và #4, kiểu lỗi nào cần xử lý ngay vì mức nghiêm trọng về an toàn?",
"o": [
"Không dòng nào, vì RPN đều chưa vượt ngưỡng",
"Cả #2 (S10, nguy cơ cháy) và #4 (S9, nguy cơ điện giật)",
"Chỉ dòng #4 (S9, nguy cơ điện giật)",
"Chỉ dòng #2 (S10, nguy cơ cháy)"
],
"a": 1,
"e": "Severity 9–10 = an toàn/pháp lý. Cả hai cần đánh giá kiểm soát hiện có và hành động. #4 có RPN = 9 × 3 × 6 = 162, D6 cho thấy kiểm soát phát hiện yếu.",
"w": [
"Cả hai đều có rủi ro an toàn.",
"",
"#2 có S10.",
"#4 cũng có S9."
]
},
{
"q": "Với dòng #4 (dây điện bị kẹp, nguyên nhân: đi dây không có dẫn hướng), hành động nào mạnh nhất?",
"o": [
"Thêm kẹp/dẫn hướng dây cố định trong thiết kế hoặc đồ gá để dây chỉ có thể đi đúng (poka-yoke), cộng với kiểm tra cao áp (hi-pot) 100%",
"Thêm bước kiểm tra ngoại quan dây điện ở cuối chuyền do nhân viên QC có kinh nghiệm thực hiện",
"Nhắc công nhân đi dây cẩn thận hơn và dán hình hướng dẫn đi dây ở mỗi vị trí làm việc trên chuyền",
"Hạ mức nghiêm trọng xuống 5 vì lỗi hiếm khi xảy ra, để dồn nguồn lực cho dòng #2"
],
"a": 0,
"e": "<b>Poka-yoke</b> giảm Occurrence tận gốc, hi-pot 100% giữ Detection mạnh. Kết hợp phòng ngừa + phát hiện cho đặc tính an toàn.",
"w": [
"",
"Cải thiện D nhưng vẫn phụ thuộc người.",
"Hành động yếu.",
"Không được hạ rating tuỳ tiện."
]
},
{
"q": "Dòng #5 (in sai nhãn) có RPN 24. Cách tiếp cận hợp lý là gì?",
"o": [
"Khởi động ngay một dự án cải tiến lớn với đội riêng để đưa lỗi in nhãn về 0",
"Chấm lại S10 cho chắc để dòng này được ưu tiên ngang dòng #2",
"Xoá dòng này khỏi FMEA vì RPN quá thấp để cần quan tâm",
"Tiếp tục theo dõi; hành động nếu khiếu nại tăng, trong khi dồn nguồn lực vào các dòng ưu tiên cao"
],
"a": 3,
"e": "FMEA giúp <b>phân bổ nguồn lực</b> theo rủi ro. Rủi ro thấp: theo dõi; rủi ro cao: hành động ngay.",
"w": [
"Không tương xứng với rủi ro.",
"Đánh giá sai làm nhiễu ưu tiên.",
"FMEA nên giữ để chứng minh đã xem xét.",
""
]
},
{
"q": "Ai nên tham gia một buổi làm FMEA?",
"o": [
"Một đội liên phòng ban: thiết kế, kỹ thuật quy trình, sản xuất, chất lượng, và chất lượng nhà cung cấp khi cần",
"Chỉ Trưởng nhóm Chất lượng, vì đây là tài liệu của phòng chất lượng và chịu trách nhiệm ký duyệt",
"Chỉ khách hàng, vì họ là người chịu ảnh hưởng của mọi lỗi",
"Chỉ nhân viên mới, để họ học về sản phẩm"
],
"a": 0,
"e": "FMEA cần <b>nhiều góc nhìn</b> để không bỏ sót failure mode. Thường mất vài buổi workshop 2–3 giờ.",
"w": [
"",
"Thiếu kiến thức đa chiều.",
"Client không biết chi tiết quá trình nội bộ.",
"Thiếu kinh nghiệm."
]
},
{
"q": "Khi nào cần cập nhật PFMEA?",
"o": [
"Chỉ khi khách hàng yêu cầu hoặc khi chuẩn bị cho kỳ đánh giá của khách hàng",
"Mỗi 10 năm một lần, hoặc khi ra mắt dòng sản phẩm mới",
"Mỗi khi quy trình, vật liệu, nhà cung cấp hoặc thiết kế thay đổi, và sau các lỗi ngoài thị trường hoặc sự không phù hợp đáng kể",
"Không bao giờ sau khi đã duyệt, để giữ nguyên làm hồ sơ gốc cho dự án khi đánh giá"
],
"a": 2,
"e": "Kích hoạt cập nhật: <b>thay đổi</b> (4M change) và <b>bài học sự cố</b>. Nếu quy trình đổi nhà cung cấp fuse đã kích hoạt cập nhật FMEA, sự cố E3 có thể được ngăn chặn.",
"w": [
"Quá thụ động.",
"Quá thưa.",
"",
"FMEA là tài liệu sống."
]
},
{
"q": "Mối quan hệ giữa FMEA và Kế hoạch kiểm soát (Control Plan) là gì?",
"o": [
"Control Plan thay thế FMEA khi sản phẩm đã vào sản xuất hàng loạt, nên FMEA có thể lưu trữ",
"Hai tài liệu không liên quan: FMEA do phòng thiết kế giữ, Control Plan do phòng sản xuất tự lập theo kinh nghiệm cho từng công đoạn",
"FMEA nhận diện rủi ro và biện pháp kiểm soát; Control Plan ghi lại cách các biện pháp đó được thực hiện trong sản xuất (kiểm cái gì, bằng cách nào, tần suất, kế hoạch phản ứng)",
"FMEA chỉ dành cho nhà cung cấp linh kiện, còn Control Plan dành cho nhà máy lắp ráp"
],
"a": 2,
"e": "Chuỗi tài liệu chuẩn: <b>Process flow → PFMEA → Control Plan → SOP/WI</b>. FMEA nói \"cần kiểm soát gì\", Control Plan nói \"kiểm soát thế nào trên chuyền\".",
"w": [
"Không thay thế.",
"Liên kết chặt chẽ.",
"",
"Không đúng."
]
},
{
"q": "Nhận định nào mô tả đúng nhất Mức ưu tiên hành động (Action Priority, AP) trong FMEA theo AIAG–VDA?",
"o": [
"Giống hệt RPN, chỉ đổi tên gọi: vẫn nhân S × O × D rồi xếp hạng từ cao xuống thấp",
"Chỉ dùng cho FMEA phần mềm, còn sản xuất phần cứng vẫn bắt buộc dùng RPN",
"Bỏ qua mức nghiêm trọng, chỉ xét khả năng xảy ra và khả năng phát hiện để chọn hành động",
"Dùng các bảng ưu tiên mức nghiêm trọng trước, rồi khả năng xảy ra, rồi khả năng phát hiện, để xếp hành động mức Cao/Trung bình/Thấp"
],
"a": 3,
"e": "AP khắc phục điểm yếu của RPN: hai dòng có cùng RPN nhưng mức rủi ro rất khác nhau. Nhiều Client ô tô/điện tử hiện yêu cầu AP.",
"w": [
"AP thay thế RPN bằng logic khác.",
"Không đúng.",
"Ngược lại, ưu tiên Severity.",
""
]
},
{
"q": "Câu nào tóm tắt tốt nhất việc cập nhật FMEA để báo cho khách hàng?",
"o": [
"\"Chúng tôi đã cập nhật FMEA sau sự cố E3 và rà soát lại toàn bộ các dòng liên quan đến cầu chì nhiệt. Tài liệu mới đã được ban hành nội bộ và lưu trên hệ thống quản lý tài liệu của nhà máy.\"",
"\"Chúng tôi đã thêm 'cầu chì nhiệt ngắt sớm' vào PFMEA (S7/O6/D8, RPN 336). Sau khi kiểm soát thay đổi của nhà cung cấp và thử nhiệt độ ngắt tại IQC, dòng này được chấm lại O2/D3 (RPN 42). Các hạng mục an toàn #2 và #4 được xếp ưu tiên Cao với hành động poka-yoke và kiểm tra hi-pot 100%.\"",
"\"FMEA không hữu ích cho vấn đề này vì lỗi E3 đến từ nhà cung cấp, nằm ngoài phạm vi kiểm soát của nhà máy. Chúng tôi xử lý bằng 8D và báo cáo khắc phục của nhà cung cấp B là đủ.\"",
"\"Mọi RPN trong PFMEA hiện đều dưới 1.000, tức là thấp hơn mức tối đa của thang điểm, nên quá trình của chúng tôi được đánh giá là an toàn và không cần thêm hành động nào. Chúng tôi sẽ tiếp tục theo dõi như thường lệ.\""
],
"a": 1,
"e": "Báo cáo FMEA chuẩn: <b>failure mode mới → rating trước → hành động → rating sau → các mục an toàn</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>We added 'thermal fuse trips early' to the PFMEA (S7/O6/D8, RPN 336). After supplier change control and IQC trip testing, it is re-rated O2/D3 (RPN 42). Safety items #2 and #4 are rated High priority with poka-yoke and 100% hi-pot actions.</i></span>",
"w": [
"Thiếu nội dung.",
"",
"Sai.",
"Hiểu sai thang điểm."
]
},
{
"q": "Tổng kết Mô-đun 3: trình tự nào thể hiện đúng nhất việc phân tích nguyên nhân gốc rễ (RCA) và phòng ngừa rủi ro?",
"o": [
"Xác định vấn đề và khoanh vùng (8D D1–D3) → Pareto để xếp ưu tiên → Xương cá + 5 Whys để tìm và kiểm chứng nguyên nhân gốc → hành động khắc phục/phòng ngừa → cập nhật FMEA và Control Plan để ngăn tái diễn",
"Đổ lỗi cho người hoặc nhà cung cấp liên quan → sửa nhanh sản phẩm lỗi → đóng hồ sơ → quên đi cho đến khi lỗi quay lại ở lô sau",
"Chỉ làm FMEA thật kỹ một lần khi phát triển sản phẩm, không bao giờ phân tích lỗi thực tế ngoài thị trường",
"Chỉ dùng Pareto để xếp hạng lỗi mỗi tháng rồi giao cho từng bộ phận tự xử lý lỗi lớn nhất của mình"
],
"a": 0,
"e": "Đây là \"bộ máy học hỏi\" của tổ chức. Mô-đun 4 sẽ đo lường hiệu quả dự án bằng KPI/SLA, quản lý CAPA và lập Action Plan 5W1H với vai trò RACI.",
"w": [
"",
"Không có hệ thống.",
"Thiếu vòng phản hồi.",
"Thiếu phân tích nguyên nhân."
]
}
]
},
{
"id": "qa4l1",
"module": "qa4",
"no": 1,
"title": "Leading vs Lagging KPIs",
"summary": "Thiết kế bộ KPI cân bằng giữa chỉ số kết quả (lagging) và chỉ số sớm (leading), cây KPI và cách đặt target có ý nghĩa.",
"time": "25 phút",
"sections": [
{
"ic": "📈",
"h": "KPI là gì trong quản trị dự án/vận hành?",
"html": "<p><b>KPI (Key Performance Indicator)</b> là số ít chỉ số quan trọng nhất cho biết mục tiêu có đang đạt được hay không. Không phải mọi chỉ số đều là KPI: một dashboard 50 chỉ số thường che mất 5 chỉ số thực sự quan trọng.</p>\n<ul>\n<li><b>Lagging KPI (chỉ số kết quả):</b> đo kết quả đã xảy ra, khó thay đổi ngay. Ví dụ: tỉ lệ khiếu nại, chi phí bảo hành, On-Time Delivery tháng trước.</li>\n<li><b>Leading KPI (chỉ số sớm):</b> đo hoạt động/điều kiện <b>dự báo</b> kết quả tương lai, có thể tác động ngay. Ví dụ: % công nhân được đào tạo, % FAI đạt lần đầu, % nhà cung cấp được audit đúng hạn.</li>\n</ul>\n<div class=\"note\">💡 Ví dụ dễ nhớ: giảm cân. <b>Lagging</b> = cân nặng (kết quả). <b>Leading</b> = calo nạp vào mỗi ngày, số buổi tập mỗi tuần (hành vi dẫn tới kết quả).</div>\n"
},
{
"ic": "🌳",
"h": "KPI Tree",
"html": "<p><b>KPI tree</b> phân rã một chỉ số kết quả cấp cao thành các chỉ số con có thể tác động. Ví dụ: <b>Cost of Poor Quality (COPQ)</b> = Internal failure (scrap, rework) + External failure (warranty, returns) + Appraisal + Prevention. Mỗi nhánh có leading KPI riêng.</p>\n"
},
{
"ic": "🎯",
"h": "KPI tốt cần gì?",
"html": "<ul>\n<li><b>Definition rõ:</b> công thức, nguồn dữ liệu, tần suất, owner.</li>\n<li><b>Baseline + Target + Deadline</b> (SMART).</li>\n<li><b>Actionable:</b> owner có thể tác động.</li>\n<li><b>Cân bằng:</b> tránh tối ưu một chỉ số làm hỏng chỉ số khác (ví dụ tăng tốc giao hàng làm tăng lỗi).</li>\n</ul>\n<p><b>Goodhart's law:</b> \"Khi một chỉ số trở thành mục tiêu, nó không còn là chỉ số tốt\" – người ta sẽ \"làm đẹp số\" thay vì cải thiện thật. Ví dụ: KPI \"số NCR ít\" khiến nhân viên ngại ghi NCR.</p>\n"
},
{
"ic": "📊",
"h": "Đọc KPI theo xu hướng",
"html": "<p>Đừng phản ứng với một điểm dữ liệu. Nhìn <b>xu hướng</b> (trend) và so với target, dùng màu RAG (Red/Amber/Green) có định nghĩa rõ ràng. Kết hợp tư duy control chart ở Mô-đun 2: phân biệt biến động thường và tín hiệu thật.</p>\n"
}
],
"caseStudy": "<p><b>Case: Project Lotus – Monthly Quality Dashboard</b> (tháng 11)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Chỉ số</th><th>Target</th><th>Sep</th><th>Oct</th><th>Nov</th></tr>\n<tr><td>Customer complaints (per 10k units)</td><td>≤ 5</td><td>6,1</td><td>7,4</td><td class=\"hl-bad\">9,0</td></tr>\n<tr><td>Warranty cost (USD)</td><td>≤ 5.000</td><td>4.200</td><td>5.900</td><td class=\"hl-bad\">7.240</td></tr>\n<tr><td>On-Time Delivery (OTD)</td><td>≥ 95%</td><td>97%</td><td>94%</td><td>96%</td></tr>\n<tr><td>% new suppliers qualified before first order</td><td>100%</td><td>50%</td><td>50%</td><td>60%</td></tr>\n<tr><td>% operators trained on current SOP</td><td>100%</td><td>92%</td><td>86%</td><td>85%</td></tr>\n<tr><td>FAI first-pass rate</td><td>≥ 98%</td><td>97%</td><td>95%</td><td>94%</td></tr>\n</table></div>\n",
"recap": [
{
"q": "(Ôn bài) RPN được tính bằng:",
"o": [
"S + O + D (cộng ba điểm)",
"O × D",
"S × O",
"S × O × D"
],
"a": 3,
"e": "<b>RPN = S × O × D</b>.",
"w": [
"Đó là tổng.",
"Thiếu S.",
"Thiếu D.",
""
]
},
{
"q": "(Ôn bài) So sánh dòng S10, O2, D4 (RPN 80) với dòng S4, O5, D5 (RPN 100):",
"o": [
"Không dòng nào cần hành động ngay lúc này",
"Chỉ RPN là quan trọng, nên làm dòng 100 trước",
"Cả hai đều ưu tiên thấp vì RPN dưới 120",
"Dòng S10 cần ưu tiên cao vì mức nghiêm trọng"
],
"a": 3,
"e": "<b>Severity first</b>.",
"w": [
"Không đúng.",
"RPN có thể đánh lừa.",
"Không đúng.",
""
]
},
{
"q": "(Ôn bài) Mức nghiêm trọng (Severity) chỉ có thể giảm bằng:",
"o": [
"Kiểm tra",
"Thay đổi thiết kế",
"Kiểm soát nhà cung cấp",
"Thương lượng"
],
"a": 1,
"e": "Chỉ <b>thay đổi thiết kế</b> đổi được hậu quả.",
"w": [
"Ảnh hưởng D.",
"",
"Ảnh hưởng O.",
"Không."
]
},
{
"q": "(Ôn bài) Điểm phát hiện (Detection) bằng 10 nghĩa là:",
"o": [
"Luôn phát hiện được bằng kiểm tra hiện tại",
"Có 10 người kiểm tra ở các công đoạn",
"Gần như không thể phát hiện với các biện pháp kiểm soát hiện tại",
"Không cần phát hiện vì lỗi không nghiêm trọng"
],
"a": 2,
"e": "D10 = gần như không phát hiện được.",
"w": [
"Ngược lại.",
"Không.",
"",
"Không."
]
},
{
"q": "(Ôn bài) Sau một lỗi ngoài thị trường, FMEA cần được:",
"o": [
"Chỉ đưa cho đánh giá viên xem khi được hỏi trong kỳ đánh giá",
"Giữ nguyên vì đã được phê duyệt",
"Xoá đi và lập lại từ đầu",
"Cập nhật thêm kiểu lỗi mới và bài học kinh nghiệm"
],
"a": 3,
"e": "FMEA là <b>tài liệu sống</b>.",
"w": [
"Không.",
"Bỏ lỡ bài học.",
"Không.",
""
]
}
],
"questions": [
{
"q": "Chỉ số nào trên dashboard là KPI trễ (lagging KPI)?",
"o": [
"% nhà cung cấp mới được đánh giá trước đơn hàng đầu tiên",
"% công nhân được đào tạo theo SOP hiện hành",
"Chi phí bảo hành (USD)",
"Tỷ lệ đạt ngay lần đầu của kiểm tra mẫu đầu (FAI)"
],
"a": 2,
"e": "<b>Warranty cost</b> phản ánh lỗi đã tới khách hàng: kết quả cuối cùng, xuất hiện trễ vài tuần đến vài tháng sau khi sản xuất.",
"w": [
"Đây là leading.",
"Đây là leading.",
"",
"Có thể xem là leading cho chất lượng đầu ra."
]
},
{
"q": "Chỉ số nào là chỉ báo sớm (leading indicator) cho khiếu nại trong tương lai?",
"o": [
"Số khiếu nại của khách hàng trên 10.000 sản phẩm đã giao trong tháng",
"Chi phí bảo hành của quý trước theo từng dòng sản phẩm",
"Doanh thu tháng trước so với kế hoạch kinh doanh",
"% nhà cung cấp mới được đánh giá trước đơn hàng đầu tiên"
],
"a": 3,
"e": "Nhà cung cấp chưa được đánh giá (như sự cố fuse) → rủi ro lỗi tương lai. Chỉ số 60% hôm nay <b>dự báo</b> vấn đề vài tháng sau.",
"w": [
"Lagging.",
"Lagging.",
"Không phải chỉ số sớm về chất lượng.",
""
]
},
{
"q": "Nhìn giai đoạn tháng 9–11, các KPI sớm (leading KPI) đang có xu hướng thế nào?",
"o": [
"Tất cả đều cải thiện: tỷ lệ đào tạo, FAI lần đầu và đánh giá nhà cung cấp đều tăng đều qua từng tháng, nên chưa có gì đáng lo",
"Chúng không liên quan đến chất lượng, vì KPI sớm chỉ đo hoạt động nội bộ chứ không đo kết quả mà khách hàng nhận được",
"Tỷ lệ đào tạo và tỷ lệ đạt FAI lần đầu đang giảm, và tỷ lệ đánh giá nhà cung cấp thấp xa so với mục tiêu, báo hiệu rủi ro chất lượng sắp tới",
"Chúng khớp chính xác với số khiếu nại cùng tháng, nên chỉ cần theo dõi một trong hai loại là đủ"
],
"a": 2,
"e": "Leading KPIs xấu đi từ tháng 9 → lagging KPIs (complaints, warranty) tăng sau đó. Đây là bằng chứng cho Management thấy <b>nên quản lý từ leading</b> để phòng ngừa.",
"w": [
"Training và FAI đang giảm.",
"Rất liên quan.",
"",
"Không cần trùng khớp, chúng đi trước."
]
},
{
"q": "Tỷ lệ giao hàng đúng hạn (OTD) đi từ 97% → 94% → 96%. Cách hiểu hợp lý nhất là gì?",
"o": [
"Giao hàng đang khủng hoảng, cần họp khẩn và thay đổi ngay quy trình lập kế hoạch sản xuất",
"OTD hoàn hảo, vì trung bình 3 tháng vẫn trên 95%",
"Tháng 10 không đạt mục tiêu, tháng 11 đã hồi phục; nên theo dõi xu hướng thay vì phản ứng với một tháng đơn lẻ",
"Mục tiêu quá cao, nên hạ xuống 90% cho sát với thực tế"
],
"a": 2,
"e": "Đọc <b>xu hướng + so target</b>. Một tháng trượt rồi phục hồi: ghi nhận nguyên nhân tháng 10, tiếp tục theo dõi, không phản ứng quá mức.",
"w": [
"Tháng 11 đã về trên target.",
"Tháng 10 không đạt.",
"",
"Không có lý do."
]
},
{
"q": "Số khiếu nại trên 10.000 sản phẩm tăng từ 6,1 lên 9,0. Mức tăng tương đối là bao nhiêu?",
"o": [
"Khoảng 2,9%",
"Khoảng 48%",
"Khoảng 32%",
"Khoảng 148%"
],
"a": 1,
"e": "(9,0 − 6,1) ÷ 6,1 = 2,9 ÷ 6,1 ≈ <b>48%</b>.",
"w": [
"Đó là mức tăng tuyệt đối.",
"",
"Sai.",
"Đó là tỉ lệ so với ban đầu."
]
},
{
"q": "Vì sao định nghĩa KPI cần có công thức, nguồn dữ liệu, tần suất và người phụ trách?",
"o": [
"Để dashboard trông chuyên nghiệp và đầy đủ thông tin hơn khi trình bày",
"Để mọi người tính theo cùng một cách, tin vào con số, và biết ai chịu trách nhiệm",
"Vì ISO 9001 yêu cầu mỗi KPI phải có đủ đúng 4 trường thông tin này",
"Chỉ để phục vụ đánh giá viên bên ngoài khi họ kiểm tra hệ thống KPI"
],
"a": 1,
"e": "Hai phòng ban tính \"complaint rate\" theo hai cách khác nhau → tranh cãi số liệu thay vì giải quyết vấn đề. <b>KPI definition sheet</b> là bước bắt buộc của dự án đo lường.",
"w": [
"Không phải mục đích.",
"",
"Không có yêu cầu cụ thể như vậy.",
"Phục vụ quản trị nội bộ trước tiên."
]
},
{
"q": "Một quản lý đặt KPI \"Số phiếu NCR được mở\" với mục tiêu \"càng thấp càng tốt\". Rủi ro là gì?",
"o": [
"Phiếu NCR sẽ trở nên quá chi tiết và tốn thời gian của đội chất lượng",
"Không có rủi ro, vì ít NCR hơn luôn nghĩa là chất lượng tốt hơn và quá trình ổn định hơn",
"Nhân viên có thể ngừng báo cáo sự không phù hợp để con số trông đẹp (định luật Goodhart)",
"Đánh giá viên không thích thấy nhiều NCR, nên dễ bị đánh giá thấp"
],
"a": 2,
"e": "<b>Goodhart's law</b>: KPI sai khuyến khích hành vi sai. Thay bằng KPI kết quả thật (lỗi tới khách) và KPI quá trình (% NCR đóng đúng hạn).",
"w": [
"Không phải rủi ro chính.",
"Có thể là che giấu.",
"",
"Auditor đánh giá cao việc phát hiện và xử lý."
]
},
{
"q": "Cặp KPI nào cân bằng để tránh tối ưu cục bộ?",
"o": [
"Chỉ OTD, vì giao đúng hạn là cam kết quan trọng nhất với khách",
"Giao hàng đúng hạn (OTD) đi cùng chất lượng xuất xưởng (ví dụ tỷ lệ lô bị loại ở OQC)",
"Chỉ tỷ lệ đạt ngay lần đầu (First Pass Yield) của từng chuyền",
"Số cuộc họp chất lượng và số email trao đổi với khách hàng"
],
"a": 1,
"e": "KPI <b>cân bằng</b> giữa tốc độ và chất lượng. Nếu chỉ thưởng OTD, chuyền có thể bỏ qua kiểm tra để kịp giao.",
"w": [
"Có thể giao nhanh hàng lỗi.",
"",
"Có thể chậm giao hàng.",
"Không phải KPI kết quả."
]
},
{
"q": "Tổng giám đốc muốn một dashboard có 45 KPI. Lời khuyên của bạn là gì?",
"o": [
"Đồng ý, càng nhiều KPI càng tốt để không bỏ sót vấn đề nào, chỉ cần sắp xếp theo phòng ban",
"Không dùng dashboard, gửi báo cáo Excel chi tiết mỗi tuần thay thế",
"Chỉ hiển thị một KPI tổng hợp duy nhất để lãnh đạo dễ nhớ",
"Giữ 5–8 KPI chính ở cấp quản lý, các chỉ số hỗ trợ để xem chi tiết khi cần (drill-down)"
],
"a": 3,
"e": "\"<b>Key</b>\" nghĩa là số ít quan trọng nhất. Dashboard cấp quản lý: 5–8 KPI; các chỉ số chi tiết đặt ở cấp vận hành.",
"w": [
"Quá tải thông tin.",
"Mất khả năng theo dõi.",
"Thiếu bức tranh.",
""
]
},
{
"q": "Đâu là một KPI được định nghĩa tốt?",
"o": [
"\"Sớm cải thiện chất lượng sản phẩm và dịch vụ hậu mãi, giảm khiếu nại của khách hàng xuống mức thấp nhất có thể trong năm tới; người phụ trách: phòng Chất lượng cùng các bộ phận liên quan.\"",
"\"Ít vấn đề hơn so với năm ngoái ở tất cả các dòng sản phẩm, được theo dõi thường xuyên bởi các trưởng bộ phận và báo cáo khi có thay đổi lớn.\"",
"\"Số khiếu nại của khách hàng trên 10.000 sản phẩm đã giao, theo tháng, lấy từ CRM; mức nền 9,0, mục tiêu ≤ 5,0 vào cuối quý 2; người phụ trách: Trưởng nhóm Chất lượng\"",
"\"Khách hàng vui vẻ và hài lòng hơn sau mỗi lần mua hàng hoặc bảo hành, thể hiện qua phản hồi tích cực trên các kênh bán hàng và mạng xã hội.\""
],
"a": 2,
"e": "Đủ thành phần: <b>công thức, chuẩn hoá theo sản lượng, tần suất, nguồn, baseline, target, deadline, owner</b>.",
"w": [
"Không đo được.",
"Mơ hồ.",
"",
"Không đo được trực tiếp."
]
},
{
"q": "Vì sao quy đổi khiếu nại \"trên 10.000 sản phẩm\" thay vì dùng số đếm thô?",
"o": [
"Để con số nhỏ hơn, dễ đọc hơn trên dashboard",
"Vì khách hàng thích nhìn thấy số lớn và chi tiết theo từng ngày giao hàng",
"Số đếm thô tăng theo sản lượng; tỷ lệ giúp so sánh công bằng giữa các tháng có lượng giao hàng khác nhau",
"Để che giấu bớt các tháng có nhiều khiếu nại"
],
"a": 2,
"e": "Tháng bán gấp đôi thì khiếu nại tuyệt đối tăng dù chất lượng không đổi. <b>Normalization</b> là kỹ năng cơ bản khi thiết kế KPI.",
"w": [
"Không phải mục đích.",
"Không liên quan.",
"",
"Ngược lại, giúp nhìn đúng."
]
},
{
"q": "Trong cây KPI về Chi phí chất lượng kém (COPQ), khoản nào là chi phí sai hỏng bên ngoài?",
"o": [
"Phế phẩm và làm lại tại chuyền do lỗi nội bộ",
"Sửa chữa bảo hành và hàng khách trả về",
"Chi phí hiệu chuẩn thiết bị đo",
"Chi phí đào tạo công nhân mới"
],
"a": 1,
"e": "<b>External failure</b> = chi phí khi lỗi tới khách: bảo hành, đổi trả, recall, mất uy tín. Thường đắt nhất.",
"w": [
"Internal failure.",
"",
"Appraisal cost.",
"Prevention cost."
]
},
{
"q": "Trong mô hình chi phí chất lượng, \"đánh giá năng lực nhà cung cấp\" thuộc nhóm nào?",
"o": [
"Chi phí thẩm định (kiểm tra)",
"Chi phí sai hỏng bên trong",
"Chi phí sai hỏng bên ngoài",
"Chi phí phòng ngừa"
],
"a": 3,
"e": "Mô hình <b>PAF</b> (Prevention – Appraisal – Failure): đầu tư vào <b>Prevention</b> thường giảm mạnh Failure costs. Sự cố fuse là ví dụ: tiết kiệm chi phí audit nhà cung cấp dẫn tới 2.760 USD bảo hành và rủi ro uy tín.",
"w": [
"Đó là kiểm tra, đo lường.",
"Đó là phế phẩm, làm lại.",
"Đó là bảo hành.",
""
]
},
{
"q": "Quy tắc màu RAG nào rõ ràng nhất cho chỉ số \"Khiếu nại trên 10.000 sản phẩm (mục tiêu ≤ 5)\"?",
"o": [
"Xanh ≤ 5,0; Vàng 5,1–6,0; Đỏ &gt; 6,0",
"Xanh nếu quản lý thấy ổn",
"Đỏ mỗi khi có bất kỳ khiếu nại nào trong tháng đó",
"Mỗi tháng chọn màu ngẫu nhiên"
],
"a": 0,
"e": "<b>RAG</b> phải có ngưỡng định nghĩa trước. Với ngưỡng này, Sep–Nov đều Red: thông điệp rõ ràng cho Management.",
"w": [
"",
"Chủ quan.",
"Quá khắt khe, mất ý nghĩa.",
"Không nhất quán."
]
},
{
"q": "Tỷ lệ tuân thủ đào tạo giảm còn 85%. Hành động tốt nhất dựa trên KPI sớm là gì?",
"o": [
"Chờ xem khiếu nại có tăng thêm không rồi mới quyết định hành động",
"Bỏ KPI này khỏi dashboard vì nó không ảnh hưởng trực tiếp đến khách hàng và chỉ giữ các chỉ số trễ",
"Tìm hiểu lý do (người mới, SOP sửa đổi mà chưa đào tạo), lập kế hoạch khôi phục có người phụ trách, và theo dõi hằng tuần cho đến khi về lại 100%",
"Đổi mục tiêu thành 85% cho khớp với thực tế hiện tại của nhà máy"
],
"a": 2,
"e": "Giá trị của leading KPI là <b>hành động sớm</b>. Theo dõi hằng tuần giúp phản ứng nhanh hơn chu kỳ tháng.",
"w": [
"Phản ứng muộn.",
"Che giấu vấn đề.",
"",
"Hạ chuẩn không giải quyết rủi ro."
]
},
{
"q": "Câu nào trình bày dashboard cho ban lãnh đạo tốt nhất?",
"o": [
"\"Chất lượng kém là do nhà máy chưa làm tốt khâu sản xuất. Chúng tôi đề nghị nhà máy tăng cường kiểm tra cuối chuyền và báo cáo lại số lỗi mỗi tuần.\"",
"\"Trên dashboard tháng này có số màu đỏ và có số màu xanh. Các phòng ban có chỉ số đỏ sẽ tự xem xét và báo cáo lại trong cuộc họp tháng sau.\"",
"\"Các chỉ số trễ đang ở mức đỏ: khiếu nại tăng 48% lên 9,0 trên 10.000 sản phẩm và chi phí bảo hành lên tới 7.240 USD. Các chỉ số sớm giải thích lý do: tỷ lệ đánh giá nhà cung cấp chỉ đạt 60% và đào tạo đạt 85%. Chúng tôi đề xuất kế hoạch khôi phục cho cả hai, xem xét hằng tuần.\"",
"\"Mọi thứ đều ổn trừ số khiếu nại tăng nhẹ. Các chỉ số nội bộ như đào tạo hay FAI chỉ là việc của từng bộ phận nên không cần trình bày ở cấp lãnh đạo. Chúng tôi sẽ theo dõi thêm một tháng.\""
],
"a": 2,
"e": "Cấu trúc kể chuyện bằng KPI: <b>lagging (chuyện gì xảy ra) → leading (vì sao) → hành động</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Lagging indicators are red: complaints rose 48% to 9.0 per 10k and warranty cost hit 7,240 USD. Leading indicators explain why: supplier qualification is at 60% and training at 85%. We propose recovery plans on both, reviewed weekly.</i></span>",
"w": [
"Không dựa trên dữ liệu.",
"Không có insight.",
"",
"Bỏ qua tín hiệu báo trước."
]
},
{
"q": "Quan hệ thời gian thường thấy giữa KPI sớm và KPI trễ là gì?",
"o": [
"KPI trễ thay đổi trước, KPI sớm chạy theo sau",
"Chỉ báo sớm thay đổi trước; chỉ báo trễ phản ánh kết quả sau đó",
"Chúng luôn thay đổi cùng lúc trong cùng một tháng",
"Không có quan hệ gì về thời gian giữa hai loại"
],
"a": 1,
"e": "Đó là lý do chúng được gọi là \"<b>leading</b>\" (đi trước). Chọn leading KPI tốt cần hiểu <b>chuỗi nhân quả</b> (từ RCA ở Mô-đun 3).",
"w": [
"Ngược lại.",
"",
"Thường có độ trễ.",
"Có quan hệ nhân quả (nếu chọn đúng)."
]
},
{
"q": "Làm sao kiểm chứng một KPI sớm thật sự dự báo được kết quả trễ?",
"o": [
"Cứ coi là có, vì về logic thì KPI sớm luôn dự báo được kết quả trong mọi trường hợp",
"Phân tích dữ liệu lịch sử để xem thay đổi của KPI sớm có kéo theo thay đổi của KPI trễ hay không",
"Hỏi khách hàng xem họ có thấy hai chỉ số liên quan không",
"Chỉ cần so sánh dữ liệu của một tháng gần nhất là đủ"
],
"a": 1,
"e": "Kiểm tra mối quan hệ bằng dữ liệu lịch sử (ví dụ scatter diagram có độ trễ). Leading KPI không có quan hệ thật chỉ là \"activity tracking\" vô ích.",
"w": [
"Không có bằng chứng.",
"",
"Client không có dữ liệu nội bộ.",
"Quá ít."
]
},
{
"q": "Đâu là KPI sớm cho dịch vụ sửa chữa bảo hành?",
"o": [
"Mức hài lòng trung bình của khách hàng quý trước sau khi sửa chữa xong",
"% trong 10 loại linh kiện thay thế dùng nhiều nhất có sẵn trong kho trung tâm sửa chữa mỗi ngày",
"Số khiếu nại về sửa chữa của tháng trước",
"Tổng chi phí bảo hành năm ngoái của trung tâm"
],
"a": 1,
"e": "Tồn kho linh kiện hôm nay <b>dự báo</b> thời gian sửa chữa tuần tới (bài SIPOC ở Mô-đun 1). Đây là leading KPI cho SLA dịch vụ ở bài tiếp theo.",
"w": [
"Lagging.",
"",
"Lagging.",
"Lagging."
]
},
{
"q": "Tổng kết: điều gì làm hệ thống KPI của Dự án Lotus hiệu quả?",
"o": [
"Một bộ nhỏ, cân bằng gồm KPI trễ và KPI sớm được định nghĩa rõ, có người phụ trách, mục tiêu và được xem xét định kỳ để kích hoạt hành động",
"Thật nhiều KPI ở mọi phòng ban, mọi công đoạn, cập nhật mỗi năm một lần vào kỳ đánh giá để không bỏ sót vấn đề",
"Chỉ báo cáo KPI trễ cho khách hàng và ban lãnh đạo, vì đó là kết quả cuối cùng mà mọi người quan tâm",
"Chỉ dùng KPI sớm, vì chúng dự báo được mọi thứ nên không cần đo kết quả cuối cùng nữa"
],
"a": 0,
"e": "Hệ thống KPI tốt = <b>đo kết quả</b> + <b>quản lý nguyên nhân</b> + <b>chu kỳ review dẫn tới hành động</b>.",
"w": [
"",
"Quá nhiều, quá chậm.",
"Thiếu khả năng phòng ngừa.",
"Thiếu đo lường kết quả."
]
}
]
},
{
"id": "qa4l2",
"module": "qa4",
"no": 2,
"title": "SLA Management",
"summary": "SLA, SLO, SLI, OLA; response time và resolution time; đo lường, cảnh báo sớm, escalation và service credits khi vi phạm.",
"time": "25 phút",
"sections": [
{
"ic": "🤝",
"h": "SLA là gì?",
"html": "<p><b>SLA (Service Level Agreement)</b> là cam kết <b>chính thức</b> (thường trong hợp đồng) giữa nhà cung cấp dịch vụ và khách hàng về mức dịch vụ đo được, kèm hậu quả khi không đạt.</p>\n<ul>\n<li><b>SLI (Service Level Indicator):</b> chỉ số đo thực tế. Ví dụ: % ticket được phản hồi trong 4 giờ.</li>\n<li><b>SLO (Service Level Objective):</b> mục tiêu nội bộ cho SLI, thường <b>chặt hơn</b> SLA để có vùng đệm. Ví dụ SLO 97% khi SLA 95%.</li>\n<li><b>SLA:</b> cam kết với khách, có penalty/service credit.</li>\n<li><b>OLA (Operational Level Agreement):</b> thoả thuận <b>nội bộ</b> giữa các bộ phận để cùng đạt SLA (ví dụ kho cam kết giao linh kiện cho kỹ thuật trong 24 giờ).</li>\n</ul>\n"
},
{
"ic": "⏱️",
"h": "Các chỉ số SLA hay gặp",
"html": "<ul>\n<li><b>Response time:</b> từ khi nhận yêu cầu tới phản hồi đầu tiên.</li>\n<li><b>Resolution time:</b> từ khi nhận tới khi giải quyết xong.</li>\n<li><b>Availability/Uptime:</b> % thời gian dịch vụ hoạt động.</li>\n<li><b>First Contact Resolution (FCR):</b> % yêu cầu giải quyết ngay lần đầu.</li>\n<li><b>Priority levels:</b> P1 (khẩn cấp/an toàn) có SLA chặt nhất.</li>\n</ul>\n"
},
{
"ic": "🚨",
"h": "Quản lý vi phạm",
"html": "<ul>\n<li><b>Breach:</b> không đạt SLA trong kỳ đo.</li>\n<li><b>Service credits / penalties:</b> giảm phí hoặc bồi thường theo hợp đồng.</li>\n<li><b>Escalation matrix:</b> khi nào báo lên cấp nào (ví dụ 75% thời gian SLA trôi qua chưa xử lý → báo Team Lead).</li>\n<li><b>Exclusions:</b> trường hợp không tính (khách cung cấp thiếu thông tin, bất khả kháng), phải ghi rõ trong hợp đồng.</li>\n</ul>\n<div class=\"note\">💡 Quản lý SLA giỏi là <b>dự báo vi phạm trước khi xảy ra</b> (leading), không phải đếm vi phạm cuối tháng (lagging).</div>\n"
}
],
"caseStudy": "<p><b>Case: Warranty Service SLA với Client châu Âu</b></p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>SLA</th><th>Cam kết</th><th>Tháng 11 (thực tế)</th></tr>\n<tr><td>P1 (safety) response</td><td>≤ 4 giờ, 100% ticket</td><td>18/19 ticket (1 ticket 6 giờ)</td></tr>\n<tr><td>Standard repair resolution</td><td>≤ 7 ngày làm việc, ≥ 95% ticket</td><td>340/380 ticket</td></tr>\n<tr><td>FCR (hotline)</td><td>≥ 70%</td><td>74%</td></tr>\n<tr><td>Service credit</td><td colspan=\"2\">2% phí dịch vụ tháng cho mỗi SLA bị vi phạm (phí tháng: 50.000 USD)</td></tr>\n</table></div>\n<p class=\"small muted\">OLA nội bộ: Kho cam kết giao linh kiện cho kỹ thuật trong 1 ngày; thực tế trung bình 3,5 ngày. 22 ticket trễ có lý do \"khách gửi thiếu phiếu bảo hành 5 ngày\" (exclusion theo hợp đồng).</p>\n",
"recap": [
{
"q": "(Ôn bài) Chi phí bảo hành là:",
"o": [
"OLA",
"KPI sớm (leading indicator)",
"SLA",
"KPI trễ (lagging)"
],
"a": 3,
"e": "Kết quả đã xảy ra → <b>lagging</b>.",
"w": [
"Không.",
"Đo kết quả đã xảy ra.",
"Không.",
""
]
},
{
"q": "(Ôn bài) % nhà cung cấp được đánh giá trước đơn hàng đầu tiên là:",
"o": [
"KPI trễ (lagging indicator)",
"KPI sớm (leading)",
"Một khoản phạt",
"Một khoản chi phí"
],
"a": 1,
"e": "Dự báo rủi ro tương lai → <b>leading</b>.",
"w": [
"Không.",
"",
"Không.",
"Không."
]
},
{
"q": "(Ôn bài) Định luật Goodhart cảnh báo rằng:",
"o": [
"Mục tiêu nên được giữ bí mật với nhân viên",
"Mọi KPI đều vô dụng nếu không đo hằng ngày và công khai",
"Khi một thước đo trở thành mục tiêu, người ta có thể \"lách\" để đạt số",
"KPI phải đo hằng ngày thì mới đáng tin cậy và so sánh với đối thủ cùng ngành"
],
"a": 2,
"e": "KPI sai khuyến khích hành vi sai.",
"w": [
"Không.",
"Không.",
"",
"Không."
]
},
{
"q": "(Ôn bài) Vì sao quy đổi khiếu nại trên 10.000 sản phẩm?",
"o": [
"Để che giấu dữ liệu của các tháng xấu",
"Để con số lớn hơn, dễ thấy hơn",
"Để so sánh công bằng giữa các mức sản lượng khác nhau",
"Vì khách hàng yêu cầu trong hợp đồng"
],
"a": 2,
"e": "Chuẩn hoá theo sản lượng.",
"w": [
"Không.",
"Không.",
"",
"Không phải lý do chính."
]
},
{
"q": "(Ôn bài) Đánh giá nhà cung cấp thuộc nhóm chi phí chất lượng nào?",
"o": [
"Sai hỏng bên trong",
"Phòng ngừa",
"Thẩm định (kiểm tra)",
"Sai hỏng bên ngoài"
],
"a": 1,
"e": "<b>Prevention</b> cost.",
"w": [
"Không.",
"",
"Không.",
"Không."
]
}
],
"questions": [
{
"q": "Khác biệt chính giữa SLA và KPI là gì?",
"o": [
"Hai thứ giống nhau, chỉ khác cách gọi giữa bộ phận kinh doanh và vận hành",
"SLA là cam kết theo hợp đồng với khách hàng và có hệ quả kèm theo; KPI là thước đo hiệu suất nội bộ",
"KPI luôn nằm trong hợp đồng; SLA là mục tiêu nội bộ không ràng buộc",
"SLA chỉ dùng nội bộ giữa các phòng ban; KPI dùng để báo cáo khách hàng"
],
"a": 1,
"e": "Mọi SLA có thể được theo dõi như KPI, nhưng không phải KPI nào cũng là SLA. SLA có <b>tính pháp lý</b> và <b>hậu quả tài chính</b>.",
"w": [
"Khác về tính ràng buộc.",
"",
"Không đúng.",
"SLA hướng tới khách hàng."
]
},
{
"q": "SLA phản hồi sự cố P1 có đạt trong tháng 11 không?",
"o": [
"Không, cam kết là 100% trong vòng 4 giờ và có một ticket mất 6 giờ",
"Có, 18 trên 19 ticket là khoảng 95%, đạt mức thông thường",
"Có, vì chỉ có một ticket trễ nên không tính là vi phạm",
"Không xác định được vì thiếu dữ liệu thời gian xử lý"
],
"a": 0,
"e": "Với SLA 100%, <b>một</b> ticket trễ là breach. P1 liên quan an toàn nên càng nghiêm trọng.",
"w": [
"",
"Cam kết là 100%.",
"Một ticket vẫn là vi phạm.",
"Đủ dữ liệu."
]
},
{
"q": "Hiệu suất xử lý sửa chữa tiêu chuẩn trước khi trừ các trường hợp loại trừ là bao nhiêu?",
"o": [
"Đúng 95%",
"Khoảng 112%",
"Khoảng 34%",
"Khoảng 89,5%"
],
"a": 3,
"e": "340 ÷ 380 ≈ <b>89,5%</b> &lt; 95% → nếu không có exclusion thì breach.",
"w": [
"Đó là target.",
"Sai.",
"Sai.",
""
]
},
{
"q": "22 ticket trễ thuộc diện loại trừ theo hợp đồng. Hiệu suất sau điều chỉnh là bao nhiêu?",
"o": [
"Khoảng 89,5%, chưa đạt so với cam kết",
"Khoảng 98%, đạt",
"100%, đạt tuyệt đối",
"Khoảng 94,9%, vẫn dưới 95%"
],
"a": 3,
"e": "Loại 22 ticket khỏi mẫu: 340 ÷ (380 − 22) = 340 ÷ 358 ≈ <b>94,97%</b> → vẫn dưới 95%, <b>vẫn breach</b>. Bài học: exclusions giúp nhưng không thay thế cải tiến thật.",
"w": [
"Chưa loại trừ.",
"Sai.",
"Sai.",
""
]
},
{
"q": "Nếu cả SLA phản hồi P1 và SLA xử lý sửa chữa đều bị vi phạm, phải trả bao nhiêu tiền bồi hoàn dịch vụ (service credit) cho tháng 11?",
"o": [
"1.000 USD",
"4.000 USD",
"2.000 USD",
"0 USD"
],
"a": 2,
"e": "2 SLA × 2% × 50.000 = <b>2.000 USD</b>. FCR 74% ≥ 70% không vi phạm.",
"w": [
"Chỉ 1 SLA.",
"Sai.",
"",
"Có vi phạm."
]
},
{
"q": "Vấn đề nội bộ nào là nguyên nhân chính gây vi phạm SLA xử lý sửa chữa?",
"o": [
"Tỷ lệ giải quyết ngay lần đầu (FCR) của tổng đài thấp",
"OLA của kho: linh kiện giao mất 3,5 ngày so với cam kết 1 ngày",
"Khách hàng khiếu nại quá nhiều trong tháng",
"Thời gian phản hồi sự cố P1 quá chậm"
],
"a": 1,
"e": "Không đạt <b>OLA</b> nội bộ (kho → kỹ thuật) làm vỡ <b>SLA</b> bên ngoài. Đây là lý do OLA phải được thiết kế để \"nâng đỡ\" SLA.",
"w": [
"FCR đang đạt.",
"",
"Không phải nguyên nhân nội bộ.",
"Chỉ số khác."
]
},
{
"q": "OLA là gì?",
"o": [
"Thoả thuận dịch vụ với khách hàng cuối, có điều khoản bồi hoàn",
"Một quy định của nhà nước về chất lượng dịch vụ bảo hành",
"Thoả thuận nội bộ giữa các phòng ban nhằm hỗ trợ đáp ứng SLA với bên ngoài",
"Một loại đánh giá (audit) định kỳ của khách hàng"
],
"a": 2,
"e": "<b>OLA</b> biến SLA thành cam kết nội bộ cho từng bộ phận. Ví dụ: SLA 7 ngày = tiếp nhận 0,5 + chẩn đoán 1 + linh kiện 1 + sửa &amp; test 1 + trả hàng 2 + đệm 1,5.",
"w": [
"Đó là SLA.",
"Không.",
"",
"Không."
]
},
{
"q": "Vì sao mục tiêu nội bộ (SLO) nên chặt hơn SLA (ví dụ 97% so với 95%)?",
"o": [
"Để có cơ sở phạt nhân viên khi không đạt mục tiêu hoặc cắt thưởng",
"Để tạo vùng đệm, tránh việc biến động bình thường dẫn tới vi phạm hợp đồng",
"Vì khách hàng yêu cầu trong hợp đồng dịch vụ",
"Ngược lại, SLO nên lỏng hơn SLA để đội đỡ áp lực"
],
"a": 1,
"e": "<b>SLO</b> là \"vạch cảnh báo\" bên trong. Khi SLI rơi dưới SLO, đội có thời gian phản ứng trước khi chạm SLA.",
"w": [
"Không phải mục đích.",
"",
"Thường là quyết định nội bộ.",
"Ngược lại, sẽ thường xuyên vi phạm."
]
},
{
"q": "Đâu là chỉ báo sớm cho SLA xử lý sửa chữa?",
"o": [
"Tổng tiền bồi hoàn đã trả cho khách trong năm",
"Kết quả SLA xử lý sửa chữa của tháng trước",
"Số ticket đang mở quá 5 ngày (độ tồn đọng) tính đến hôm nay",
"Điểm hài lòng của khách hàng trong quý trước"
],
"a": 2,
"e": "<b>Ticket aging</b> cho biết ticket nào sắp vi phạm để ưu tiên xử lý. Đây là cách quản lý SLA chủ động.",
"w": [
"Lagging.",
"Lagging.",
"",
"Lagging."
]
},
{
"q": "Quy tắc báo lên cấp trên (escalation) nào hữu ích nhất?",
"o": [
"Báo lên trưởng nhóm và quản lý dịch vụ sau khi SLA đã bị vi phạm, kèm báo cáo nguyên nhân",
"Báo trưởng nhóm khi đã hết 75% thời gian SLA mà chưa xử lý xong, và báo quản lý dịch vụ khi hết 90%",
"Không bao giờ báo lên cấp trên, để mỗi kỹ thuật viên tự chịu trách nhiệm ticket của mình",
"Báo lên cấp trên mọi ticket ngay lập tức khi vừa nhận, để quản lý nắm được toàn bộ"
],
"a": 1,
"e": "<b>Time-based escalation</b> trước khi vi phạm cho phép can thiệp kịp thời: ưu tiên linh kiện, điều thêm người.",
"w": [
"Quá muộn.",
"",
"Mất kiểm soát.",
"Quá tải, mất ý nghĩa."
]
},
{
"q": "Ticket P1 mất 6 giờ. Ngoài việc trả tiền bồi hoàn, cần làm gì thêm?",
"o": [
"Phân tích nguyên nhân gốc (vì sao mất 6 giờ?), thực hiện hành động khắc phục, rồi báo cáo cho khách hàng",
"Không cần làm gì thêm, vì trả tiền bồi hoàn đúng hợp đồng là đã hoàn thành nghĩa vụ với khách",
"Xoá ticket đó khỏi hệ thống để không ảnh hưởng đến kết quả SLA tháng này",
"Phân loại lại ticket đó thành P2 sau khi đã xảy ra, vì sự cố thực tế không nghiêm trọng"
],
"a": 0,
"e": "Mỗi vi phạm SLA nghiêm trọng là một <b>nonconformity</b> → RCA → CAPA (bài tiếp theo). Client đánh giá cao nhà cung cấp tự phân tích và minh bạch.",
"w": [
"",
"Tiền không giải quyết nguyên nhân.",
"Làm giả dữ liệu.",
"Thao túng phân loại."
]
},
{
"q": "Đội đề xuất phân loại lại một số ticket P1 thành P2 để tránh vi phạm. Vấn đề là gì?",
"o": [
"Đó là \"lách\" chỉ số, che giấu rủi ro an toàn và làm mất lòng tin của khách hàng; việc phân loại phải theo tiêu chí đã thống nhất",
"Không sao cả, số liệu SLA sẽ đẹp hơn và khách hàng cũng không bị ảnh hưởng gì nhiều, vì P1 và P2 đều được xử lý",
"Không có vấn đề, vì P2 lúc nào cũng là cách phân loại an toàn hơn cho đội",
"Không có vấn đề lớn, vì khách hàng sẽ không nhận ra sự khác biệt"
],
"a": 0,
"e": "Đây là ví dụ <b>Goodhart's law</b> trong SLA. Phân loại ưu tiên phải theo <b>tiêu chí định nghĩa sẵn</b> và có kiểm tra (audit) định kỳ.",
"w": [
"",
"Thao túng số liệu.",
"Không đúng.",
"Rủi ro uy tín rất lớn khi bị phát hiện."
]
},
{
"q": "Định nghĩa SLA nào chính xác nhất?",
"o": [
"\"Sửa chữa sẽ được thực hiện nhanh chóng, chuyên nghiệp và đúng quy trình của hãng, bảo đảm khách hàng hài lòng sau mỗi lần bảo hành.\"",
"\"Chúng tôi sẽ cố gắng hết sức để xử lý mọi yêu cầu sửa chữa trong thời gian sớm nhất, ưu tiên các trường hợp khẩn cấp.\"",
"\"95% ticket sửa chữa tiêu chuẩn được xử lý xong trong 7 ngày làm việc kể từ khi nhận đủ hồ sơ bảo hành, đo theo tháng; các trường hợp loại trừ theo Phụ lục B.\"",
"\"Mọi ticket sửa chữa sẽ được xử lý xong trong vòng một tuần, trừ các trường hợp đặc biệt do hai bên thống nhất.\""
],
"a": 2,
"e": "SLA rõ ràng cần: <b>phạm vi, ngưỡng %, thời gian, điểm bắt đầu/kết thúc, chu kỳ đo, exclusions</b>. Thiếu \"điểm bắt đầu\" là nguyên nhân tranh chấp phổ biến nhất.",
"w": [
"Không đo được.",
"Không cam kết.",
"",
"Thiếu điểm bắt đầu, % và cách đo."
]
},
{
"q": "Tỷ lệ giải quyết ngay lần đầu (FCR) đo điều gì?",
"o": [
"Tỷ lệ yêu cầu được giải quyết ngay trong lần liên hệ đầu tiên, không cần liên hệ lại",
"Tốc độ gửi phản hồi đầu tiên cho khách sau khi nhận yêu cầu",
"Số lần khách liên hệ tổng đài trung bình mỗi ngày",
"Mức hài lòng của khách hàng sau lần liên hệ đầu tiên"
],
"a": 0,
"e": "FCR cao giảm tải cho kỹ thuật và tăng hài lòng. 74% nghĩa là 3/4 cuộc gọi được giải quyết ngay.",
"w": [
"",
"Đó là response time.",
"Không.",
"Liên quan nhưng không phải định nghĩa."
]
},
{
"q": "Khách hàng muốn siết SLA xử lý xuống 5 ngày. Bạn nên làm gì trước khi đồng ý?",
"o": [
"Đồng ý ngay để giữ quan hệ tốt, rồi nội bộ tự tìm cách đáp ứng",
"Phân tích năng lực: hiệu suất hiện tại, thời gian OLA và nguồn lực cần có; đề xuất một SLA khả thi kèm điều kiện hoặc tác động về giá nếu có",
"Từ chối mà không cần phân tích, vì 7 ngày đã là mức tốt nhất có thể và đội đang quá tải",
"Đồng ý rồi cầu may, nếu vi phạm thì trả tiền bồi hoàn"
],
"a": 1,
"e": "Chỉ cam kết những gì quá trình <b>có năng lực</b> đạt được (tương tự Cpk ở Mô-đun 2). Đề xuất có điều kiện: ví dụ 5 ngày khi kho đạt OLA 1 ngày, triển khai từ quý sau.",
"w": [
"Có thể không đạt và chịu phạt.",
"",
"Thiếu hợp tác.",
"Không chuyên nghiệp."
]
},
{
"q": "Cấu trúc báo cáo nào tốt nhất cho buổi rà soát SLA hằng tháng với khách hàng?",
"o": [
"Chỉ tổng tiền bồi hoàn dịch vụ đã trả trong tháng và dự kiến cho tháng tới",
"Chỉ các kết quả màu xanh, để buổi rà soát tập trung vào điểm mạnh và giữ quan hệ tốt với khách hàng",
"Danh sách toàn bộ ticket trong tháng kèm thời gian xử lý của từng ticket để khách tự xem",
"Kết quả từng SLA so với mục tiêu, các vi phạm kèm nguyên nhân gốc và hành động, xu hướng 3–6 tháng, và rủi ro cho tháng tới"
],
"a": 3,
"e": "<b>Monthly Service Review</b> chuẩn: kết quả, vi phạm + RCA + hành động, xu hướng, rủi ro sắp tới.",
"w": [
"Thiếu bối cảnh.",
"Thiếu minh bạch.",
"Quá chi tiết.",
""
]
},
{
"q": "Câu nào báo cáo tốt nhất tình trạng SLA tháng 11?",
"o": [
"\"Trong tháng 11 chúng tôi có vài lần chậm trễ nhỏ ở cả phản hồi P1 lẫn sửa chữa tiêu chuẩn, nhưng nhìn chung dịch vụ vẫn ổn định. Đội đang cố gắng cải thiện trong tháng 12.\"",
"\"Hai SLA bị vi phạm trong tháng 11, nhưng nguyên nhân nằm ở kho linh kiện giao chậm, không phải ở đội dịch vụ của chúng tôi. Chúng tôi đã yêu cầu kho cải thiện thời gian giao. Mong quý khách thông cảm vì đây là yếu tố ngoài tầm kiểm soát của đội.\"",
"\"Hai SLA bị vi phạm trong tháng 11: phản hồi P1 (18/19 trong 4 giờ) và sửa chữa tiêu chuẩn (94,97% sau loại trừ so với 95%). Nguyên nhân là thời gian giao linh kiện 3,5 ngày so với OLA nội bộ 1 ngày. Áp dụng bồi hoàn dịch vụ 2.000 USD; CAPA về tồn kho đệm linh kiện đang được triển khai.\"",
"\"Về cơ bản mọi SLA đều đạt trong tháng 11: phản hồi P1 đạt 95% và sửa chữa tiêu chuẩn đạt gần 95%. Chỉ có một vài ticket lẻ bị trễ do yếu tố khách quan.\""
],
"a": 2,
"e": "Minh bạch, số liệu chính xác, chỉ ra nguyên nhân và hành động. Nhận trách nhiệm thay vì đổ cho bộ phận nội bộ. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Two SLAs were breached in November: P1 response (18/19 within 4h) and standard repair (94.97% after exclusions vs 95%). The driver is parts lead time of 3.5 days vs a 1-day internal OLA. Service credit of 2,000 USD applies; a parts-buffer CAPA is in progress.</i></span>",
"w": [
"Mơ hồ.",
"Client chỉ làm việc với bạn.",
"",
"Sai sự thật."
]
},
{
"q": "Hành động nào xử lý tốt nhất nguyên nhân gốc của vi phạm SLA sửa chữa?",
"o": [
"Tuyển thêm nhân viên tổng đài để tiếp nhận và phân loại ticket nhanh hơn ngay từ đầu",
"Đơn phương kéo SLA lên 14 ngày cho phù hợp với thời gian giao linh kiện thực tế",
"Tháng nào cũng trả tiền bồi hoàn đầy đủ và đúng hạn để giữ uy tín với khách hàng",
"Lập tồn kho đệm cho các linh kiện thay thế xoay vòng nhanh nhất và biến OLA 1 ngày của kho thành KPI được theo dõi"
],
"a": 3,
"e": "Tấn công <b>bottleneck</b> (thời gian chờ linh kiện) – trùng với phân tích SIPOC ở Mô-đun 1. Các công cụ của khoá học kết nối với nhau.",
"w": [
"FCR đang đạt.",
"Không thể đơn phương đổi hợp đồng.",
"Chấp nhận vi phạm.",
""
]
},
{
"q": "Vì sao các trường hợp loại trừ được định nghĩa rõ lại quan trọng trong SLA?",
"o": [
"Để loại trừ công bằng các trường hợp ngoài tầm kiểm soát của bên cung cấp và tránh tranh chấp",
"Để tránh được mọi khoản phạt khi không đạt cam kết dù nguyên nhân do bên mình",
"Để hợp đồng dài và đầy đủ điều khoản hơn",
"Không quan trọng, vì SLA không được phép có loại trừ"
],
"a": 0,
"e": "Exclusion rõ ràng (khách gửi thiếu thông tin, bất khả kháng) giúp đo <b>công bằng</b>. Nhưng phải có bằng chứng cho từng trường hợp loại trừ.",
"w": [
"",
"Không phải mục đích chính đáng.",
"Không phải mục đích.",
"Rất phổ biến."
]
},
{
"q": "Tổng kết: điều gì giúp quản lý SLA chủ động thay vì bị động?",
"o": [
"Đếm số vi phạm vào cuối tháng rồi phân tích nguyên nhân cho từng ticket trễ để báo cáo khách hàng",
"Tránh bàn về SLA với khách hàng trừ khi họ hỏi trực tiếp",
"Trả tiền bồi hoàn đúng hạn mỗi khi có vi phạm để giữ uy tín",
"SLO nội bộ có vùng đệm, OLA hỗ trợ SLA, chỉ báo sớm như độ tồn đọng ticket, và báo lên cấp trên theo mốc thời gian trước khi vi phạm"
],
"a": 3,
"e": "SLA chủ động = <b>đo sớm, cảnh báo sớm, hành động sớm</b>. Khi có vi phạm, dùng CAPA để không lặp lại.",
"w": [
"Phản ứng.",
"Không minh bạch.",
"Không phòng ngừa.",
""
]
}
]
},
{
"id": "qa4l3",
"module": "qa4",
"no": 3,
"title": "CAPA – Corrective & Preventive Action",
"summary": "Quy trình CAPA từ phát hiện đến xác minh hiệu quả, phân biệt correction / corrective / preventive, đóng CAPA đúng cách và theo dõi bằng KPI.",
"time": "25 phút",
"sections": [
{
"ic": "🔁",
"h": "CAPA là gì?",
"html": "<p><b>CAPA</b> (Corrective And Preventive Action) là hệ thống quản lý các hành động nhằm:</p>\n<ul>\n<li><b>Corrective Action:</b> loại bỏ nguyên nhân gốc của vấn đề <b>đã xảy ra</b> để không tái diễn.</li>\n<li><b>Preventive Action:</b> loại bỏ nguyên nhân của vấn đề <b>tiềm ẩn</b> trước khi xảy ra.</li>\n</ul>\n<p>Nguồn kích hoạt CAPA: khiếu nại khách hàng, vi phạm SLA, NCR lặp lại, phát hiện audit, xu hướng xấu trên control chart, FMEA rủi ro cao.</p>\n<div class=\"note\">💡 ISO 9001:2015 không còn điều khoản \"preventive action\" riêng; tư duy phòng ngừa được thay bằng <b>risk-based thinking</b>. Tuy nhiên nhiều ngành (thiết bị y tế ISO 13485, FDA) và Client vẫn dùng thuật ngữ CAPA đầy đủ.</div>\n"
},
{
"ic": "🔢",
"h": "Quy trình CAPA chuẩn",
"html": "<ol class=\"steps\">\n<li><b>Identify &amp; log:</b> ghi nhận vấn đề, đánh giá mức độ để quyết định có mở CAPA không (không phải lỗi nhỏ nào cũng cần CAPA).</li>\n<li><b>Contain / Correct:</b> hành động tức thời.</li>\n<li><b>Investigate root cause:</b> Fishbone, 5 Whys, dữ liệu.</li>\n<li><b>Action plan:</b> hành động khắc phục/phòng ngừa, owner, deadline (5W1H).</li>\n<li><b>Implement:</b> thực hiện, cập nhật tài liệu.</li>\n<li><b>Verify effectiveness:</b> dữ liệu chứng minh vấn đề không tái diễn trong một khoảng thời gian đã định.</li>\n<li><b>Close:</b> chỉ đóng khi xác minh hiệu quả, có phê duyệt.</li>\n</ol>\n"
},
{
"ic": "📏",
"h": "KPI của hệ thống CAPA",
"html": "<ul>\n<li>% CAPA đóng đúng hạn (on-time closure).</li>\n<li>Số CAPA quá hạn và tuổi trung bình (aging).</li>\n<li>% CAPA hiệu quả (không tái diễn trong 3–6 tháng).</li>\n<li>Tỉ lệ tái mở (reopen rate).</li>\n</ul>\n<div class=\"note warn\">⚠️ Lỗi phổ biến nhất: đóng CAPA ngay khi \"đã thực hiện hành động\" mà chưa <b>xác minh hiệu quả</b>.</div>\n"
}
],
"caseStudy": "<p><b>Case: CAPA Log – Project Lotus</b> (ngày 15/12)</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>CAPA</th><th>Nguồn</th><th>Root cause</th><th>Action</th><th>Status</th></tr>\n<tr><td>C-031</td><td>E3 field complaint</td><td>Supplier approval lacks quality qualification</td><td>Revise SP-PUR-02, audit all safety-part suppliers</td><td>Implemented 30/11, effectiveness check pending</td></tr>\n<tr><td>C-032</td><td>SLA breach repair</td><td>Parts lead time 3,5 days</td><td>Buffer stock top 10 parts</td><td>Open, due 20/12</td></tr>\n<tr><td>C-027</td><td>Lid scratches</td><td>\"Operator error\"</td><td>Retrain operators</td><td>Closed 01/10; scratches recurred in Nov</td></tr>\n<tr><td>C-020</td><td>Audit minor NC</td><td>Missing calibration records</td><td>Calibration reminder system</td><td>Overdue 45 days</td></tr>\n</table></div>\n",
"recap": [
{
"q": "(Ôn bài) SLA là:",
"o": [
"Cam kết dịch vụ theo hợp đồng với khách hàng, có hệ quả kèm theo",
"Chỉ là một KPI nội bộ để đo hiệu suất đội dịch vụ",
"Thoả thuận nội bộ giữa các phòng ban trong công ty",
"Một loại đánh giá (audit) định kỳ của khách hàng"
],
"a": 0,
"e": "<b>SLA</b> = cam kết với khách.",
"w": [
"",
"Không.",
"Đó là OLA.",
"Không."
]
},
{
"q": "(Ôn bài) Thoả thuận nội bộ hỗ trợ cho SLA gọi là:",
"o": [
"OLA",
"SLO",
"SLI (chỉ số đo dịch vụ)",
"NCR"
],
"a": 0,
"e": "<b>OLA</b> giữa các bộ phận.",
"w": [
"",
"Mục tiêu nội bộ.",
"Chỉ số đo.",
"Báo cáo không phù hợp."
]
},
{
"q": "(Ôn bài) Mục tiêu nội bộ (SLO) nên:",
"o": [
"Lỏng hơn SLA cho đỡ áp lực",
"Bằng 0, không cần đặt riêng cho dịch vụ nội bộ",
"Chặt hơn SLA để tạo vùng đệm",
"Giữ bí mật với đội vận hành"
],
"a": 2,
"e": "SLO chặt hơn SLA.",
"w": [
"Không có vùng đệm.",
"Không.",
"",
"Không."
]
},
{
"q": "(Ôn bài) 340 ticket xử lý đúng hạn trên 358 ticket đủ điều kiện là khoảng:",
"o": [
"89,5% (chưa loại trừ)",
"100% (đạt tuyệt đối)",
"95,0% (94,97%)",
"85% (dưới mức yêu cầu)"
],
"a": 2,
"e": "340 ÷ 358 ≈ 94,97%.",
"w": [
"Chưa loại exclusions.",
"Sai.",
"",
"Sai."
]
},
{
"q": "(Ôn bài) Chỉ báo sớm cho SLA xử lý là:",
"o": [
"Số vi phạm tháng trước",
"Tiền bồi hoàn đã trả trong năm",
"Độ tồn đọng ticket hôm nay",
"Điểm hài lòng (CSAT) năm ngoái"
],
"a": 2,
"e": "<b>Ticket aging</b> dự báo vi phạm.",
"w": [
"Lagging.",
"Lagging.",
"",
"Lagging."
]
}
],
"questions": [
{
"q": "Khác biệt chính giữa hành động khắc phục và hành động phòng ngừa là gì?",
"o": [
"Hai thứ giống hệt nhau, chỉ khác cách gọi trong các tiêu chuẩn khác nhau",
"Hành động khắc phục rẻ hơn và làm nhanh hơn hành động phòng ngừa",
"Phòng ngừa được làm sau khi vấn đề xảy ra; khắc phục được làm trước để tránh lỗi",
"Khắc phục xử lý nguyên nhân của vấn đề đã xảy ra; phòng ngừa xử lý nguyên nhân của vấn đề có thể xảy ra"
],
"a": 3,
"e": "<b>Corrective</b>: vấn đề đã xảy ra. <b>Preventive</b>: vấn đề chưa xảy ra. Ví dụ: sửa quy trình duyệt nhà cung cấp sau sự cố fuse (corrective); áp dụng cho nhà cung cấp linh kiện an toàn khác (preventive).",
"w": [
"Khác nhau về thời điểm.",
"Không phải định nghĩa.",
"Ngược lại.",
""
]
},
{
"q": "Phiếu C-027 ghi nguyên nhân gốc là \"Lỗi người vận hành\" và hành động là \"Đào tạo lại công nhân\"; vết xước vẫn tái diễn. Sai ở đâu?",
"o": [
"Công nhân không tham gia đầy đủ buổi đào tạo lại, nên kỹ năng thao tác với nắp vẫn chưa được cải thiện như kỳ vọng",
"CAPA được đóng quá muộn so với hạn chót, khiến hành động đào tạo không còn tác dụng khi được thực hiện",
"Vết xước là đặc điểm không thể ngăn được hoàn toàn của dòng nắp này, nên CAPA cần chấp nhận một tỉ lệ tái diễn",
"Phân tích nguyên nhân gốc dừng lại ở lỗi con người; đào tạo là hành động yếu, không xử lý được nguyên nhân hệ thống (ví dụ điểm tiếp xúc của đồ gá)"
],
"a": 3,
"e": "\"Operator error + retrain\" là cặp đôi kinh điển của CAPA <b>không hiệu quả</b>. Phải hỏi tiếp 5 Whys tới nguyên nhân hệ thống và chọn hành động mạnh (poka-yoke, đổi đồ gá).",
"w": [
"Có thể, nhưng vấn đề gốc là phân tích.",
"Ngược lại, đóng quá sớm.",
"Ở Mô-đun 1, đệm cao su đã giảm 60%.",
""
]
},
{
"q": "Bây giờ nên xử lý C-027 thế nào?",
"o": [
"Để nguyên trạng thái đã đóng của C-027, mở một CAPA mới với số khác và không cần liên kết hai phiếu",
"Đào tạo lại công nhân lần nữa với thời lượng dài hơn và có bài kiểm tra cuối khoá",
"Mở lại (hoặc liên kết một CAPA mới với nó), làm lại phân tích nguyên nhân gốc và ghi nhận là không hiệu quả trong các KPI về CAPA",
"Xoá phiếu C-027 khỏi hệ thống vì hành động đã không hiệu quả"
],
"a": 2,
"e": "Ghi nhận <b>tái diễn</b> là dữ liệu quý cho reopen rate. Minh bạch giúp cải thiện hệ thống CAPA chứ không chỉ một vấn đề.",
"w": [
"Mất liên kết lịch sử, che giấu tái diễn.",
"Lặp lại hành động đã thất bại.",
"",
"Làm giả hồ sơ."
]
},
{
"q": "C-031 đã thực hiện xong ngày 30/11. Hôm nay (15/12) đóng được chưa?",
"o": [
"Được, vì hành động đã thực hiện xong đúng hạn 30/11 và có biên bản hoàn thành của người phụ trách, kèm ảnh chụp hiện trường",
"Chưa; phải xác nhận hiệu quả bằng dữ liệu trong khoảng thời gian đã thống nhất (ví dụ 3 lô cầu chì đạt thử nhiệt độ ngắt và tỷ lệ trả về E3 ngoài thị trường giảm về mức nền)",
"Được, nếu nhà cung cấp B xác nhận bằng văn bản rằng hợp kim đã được đổi lại như cũ",
"Không, CAPA liên quan đến an toàn không bao giờ được đóng, phải để mở vĩnh viễn để theo dõi"
],
"a": 1,
"e": "Quy tắc vàng: <b>\"Implemented\" ≠ \"Effective\"</b>. Xác định trước tiêu chí và thời gian kiểm chứng ngay khi lập CAPA.",
"w": [
"Chưa xác minh hiệu quả.",
"",
"Không phải tiêu chí.",
"Có thể đóng sau xác minh."
]
},
{
"q": "Đâu là tiêu chí hiệu quả tốt cho C-031?",
"o": [
"\"Thủ tục phê duyệt nhà cung cấp đã được cập nhật và ban hành; toàn bộ nhân viên mua hàng đã được đào tạo về thủ tục mới và ký xác nhận.\"",
"\"Ban lãnh đạo và khách hàng hài lòng với các hành động đã thực hiện, không còn ý kiến phản đối nào trong buổi họp rà soát tháng 12.\"",
"\"Tất cả nhà cung cấp linh kiện an toàn đã được đánh giá; 3 lô cầu chì tiếp theo đạt thử nhiệt độ ngắt; tỷ lệ E3 ngoài thị trường ≤ 0,1% trong 3 tháng liên tiếp\"",
"\"Tuần này không ai phàn nàn về lỗi E3, và nhà cung cấp B đã gửi thư cam kết chất lượng cho các lô hàng tiếp theo.\""
],
"a": 2,
"e": "Tiêu chí hiệu quả cần <b>đo được, có thời hạn, gắn với vấn đề gốc</b>.",
"w": [
"Đó là bằng chứng thực hiện, chưa phải hiệu quả.",
"Chủ quan.",
"",
"Quá ngắn và thiếu tiêu chí."
]
},
{
"q": "C-020 đã quá hạn 45 ngày. Vì sao đây là điều đáng lo khi đánh giá ISO 9001?",
"o": [
"Không đáng lo, CAPA quá hạn là chuyện bình thường ở mọi nhà máy, đánh giá viên chỉ ghi nhận như một cơ hội cải tiến",
"Không đáng lo, vì đánh giá viên chỉ kiểm tra các CAPA đã đóng, không xem các CAPA còn mở",
"Không đáng lo, vì C-020 liên quan đến hiệu chuẩn, mà hiệu chuẩn không thuộc phạm vi ISO 9001",
"CAPA quá hạn cho thấy hệ thống cải tiến không hiệu quả và sự không phù hợp ban đầu có thể bị nâng thành điểm không phù hợp nặng (major) ở kỳ đánh giá sau"
],
"a": 3,
"e": "CAPA từ audit thường có deadline cam kết với tổ chức chứng nhận. Quá hạn có thể nâng thành <b>major nonconformity</b>. Cần escalate để có nguồn lực.",
"w": [
"Auditor sẽ đánh giá hệ thống CAPA kém.",
"Auditor xem cả CAPA mở.",
"Có, Clause 7.1.5.",
""
]
},
{
"q": "Mọi lỗi nhỏ có nên kích hoạt một CAPA chính thức không?",
"o": [
"Có, luôn luôn; mọi lỗi dù nhỏ đều phải có CAPA chính thức để bảo đảm không bỏ sót bất kỳ vấn đề nào trong hệ thống",
"Chỉ khi khách hàng yêu cầu bằng văn bản, còn lỗi nội bộ thì để từng bộ phận tự xử lý",
"Không, CAPA chỉ dành cho các điểm không phù hợp phát hiện trong đánh giá nội bộ hoặc bên ngoài",
"Không; dùng tiêu chí dựa trên rủi ro (mức nghiêm trọng, khả năng tái diễn, ảnh hưởng đến khách hàng) để quyết định, còn lỗi nhỏ đơn lẻ thì khắc phục tức thời đơn giản"
],
"a": 3,
"e": "Hệ thống CAPA tốt có <b>tiêu chí mở CAPA</b> rõ ràng. Quá nhiều CAPA làm loãng nguồn lực và giảm chất lượng phân tích.",
"w": [
"Hệ thống quá tải, CAPA quan trọng bị chìm.",
"Thiếu chủ động.",
"Nhiều nguồn kích hoạt khác.",
""
]
},
{
"q": "KPI nào về CAPA sẽ phát hiện được kiểu vấn đề như C-027?",
"o": [
"Tỷ lệ hiệu quả / tỷ lệ mở lại (% CAPA mà vấn đề tái diễn)",
"Số CAPA được mở mỗi tháng",
"Độ dài trung bình của báo cáo CAPA (số trang, số phụ lục)",
"Số cuộc họp rà soát CAPA mỗi quý"
],
"a": 0,
"e": "<b>Reopen/recurrence rate</b> đo chất lượng phân tích nguyên nhân. Đội có tỉ lệ đóng đúng hạn cao nhưng tái diễn nhiều là đang \"đóng cho đẹp\".",
"w": [
"",
"Không phản ánh hiệu quả.",
"Không liên quan.",
"Không liên quan."
]
},
{
"q": "Dashboard CAPA cho thấy 92% đóng đúng hạn nhưng tỷ lệ mở lại là 30%. Điều này cho thấy gì?",
"o": [
"Hệ thống CAPA rất tốt, vì 92% đóng đúng hạn là cao hơn mức trung bình và gần đạt mục tiêu 95%",
"Tỷ lệ mở lại không quan trọng bằng tỷ lệ đóng đúng hạn",
"CAPA được đóng đúng hạn nhưng nhiều cái không hiệu quả; cần tăng độ sâu phân tích nguyên nhân gốc và kiểm tra hiệu quả",
"Người phụ trách làm quá chậm nên vấn đề kịp tái diễn"
],
"a": 2,
"e": "Hai KPI phải đọc <b>cùng nhau</b>: on-time closure đo tốc độ, reopen rate đo chất lượng. 30% tái diễn nghĩa là gần 1/3 CAPA \"đóng cho kịp\" mà chưa giải quyết tận gốc. Giống bài học Goodhart's law ở bài KPI.",
"w": [
"Đóng đúng hạn nhưng tái diễn nhiều là dấu hiệu xấu.",
"Đây là chỉ số chất lượng quan trọng nhất của CAPA.",
"",
"Đúng hạn 92% cho thấy không chậm."
]
},
{
"q": "Nguồn kích hoạt nào dẫn đến hành động phòng ngừa chứ không phải hành động khắc phục?",
"o": [
"Khiếu nại của khách hàng về lỗi E3 không nóng ở thị trường châu Âu, phát sinh từ lô 2411",
"Một dòng FMEA ưu tiên Cao nhưng chưa xảy ra lỗi, hoặc một xu hướng xấu trên biểu đồ kiểm soát dù vẫn trong thông số",
"Một điểm không phù hợp phát hiện trong kỳ đánh giá nội bộ",
"Một lần vi phạm SLA phản hồi P1 trong tháng 11"
],
"a": 1,
"e": "<b>Preventive</b> xuất phát từ dữ liệu rủi ro/xu hướng <b>trước khi</b> lỗi xảy ra: FMEA, SPC trend, bài học từ sản phẩm khác.",
"w": [
"Corrective.",
"",
"Corrective.",
"Corrective."
]
},
{
"q": "Ai nên phụ trách một CAPA?",
"o": [
"Luôn là phòng Chất lượng, vì CAPA là thủ tục của hệ thống chất lượng và chịu trách nhiệm toàn bộ hành động",
"Người phụ trách quy trình (process owner) có thẩm quyền thực hiện thay đổi, với sự hỗ trợ của Chất lượng",
"Khách hàng đã khiếu nại hoặc phát hiện vấn đề",
"Không cần ai cụ thể, cả đội cùng chịu trách nhiệm chung"
],
"a": 1,
"e": "Owner phải có <b>quyền thay đổi quá trình</b>. Ví dụ C-031 thuộc Purchasing Manager; C-032 thuộc Service Manager. Quality điều phối, hướng dẫn phương pháp và xác minh.",
"w": [
"QA điều phối, nhưng owner nên là người kiểm soát quá trình.",
"",
"Không phải.",
"Không có trách nhiệm giải trình."
]
},
{
"q": "Thứ tự đúng của quy trình CAPA là gì?",
"o": [
"Đóng → thực hiện → điều tra nguyên nhân → nhận diện → xác nhận hiệu quả → khoanh vùng → lập kế hoạch",
"Điều tra nguyên nhân → đóng → khoanh vùng → thực hiện → nhận diện",
"Thực hiện ngay → nhận diện vấn đề → lập kế hoạch → đóng → khoanh vùng",
"Nhận diện → khoanh vùng/khắc phục tức thời → điều tra nguyên nhân gốc → lập kế hoạch → thực hiện → xác nhận hiệu quả → đóng"
],
"a": 3,
"e": "Ghi nhớ: <b>Contain trước, Verify trước khi Close</b>. Hai điểm này là nơi hay bị bỏ qua nhất.",
"w": [
"Sai thứ tự.",
"Sai thứ tự.",
"Bỏ qua phân tích.",
""
]
},
{
"q": "C-032 (tồn kho đệm) có hạn 20/12. Cách theo dõi tốt nhất là gì?",
"o": [
"Chờ đến ngày 20/12 rồi hỏi người phụ trách xem đã xong chưa, nếu chưa thì gia hạn thêm một tháng",
"Bỏ hạn chót để người phụ trách linh hoạt sắp xếp theo khối lượng công việc thực tế",
"Chia thành các mốc (danh sách linh kiện, đơn đặt hàng, hàng đã vào kho, bắt đầu theo dõi OLA) có người phụ trách và kiểm tra tiến độ hằng tuần",
"Cứ cho là sẽ đúng hạn vì người phụ trách có kinh nghiệm và đã cam kết trong cuộc họp"
],
"a": 2,
"e": "CAPA lớn nên được chia thành <b>milestones</b>. Đây là cầu nối sang Action Plan 5W1H ở bài tiếp theo.",
"w": [
"Quá muộn để can thiệp.",
"Mất kiểm soát.",
"",
"Không có cơ chế."
]
},
{
"q": "CAPA liên quan đến PDCA như thế nào?",
"o": [
"Không liên quan, CAPA là thủ tục ISO còn PDCA là phương pháp cải tiến riêng và không dùng chung",
"CAPA chính là một vòng PDCA: Plan (nguyên nhân gốc, hành động), Do (thực hiện), Check (xác nhận hiệu quả), Act (chuẩn hoá và đóng, hoặc làm lại)",
"CAPA thay thế PDCA trong hệ thống chất lượng hiện đại",
"PDCA chỉ dùng cho sản xuất, còn CAPA dùng cho mọi quá trình"
],
"a": 1,
"e": "Mọi công cụ cải tiến đều là biến thể của <b>PDCA</b>. Bước Check (verify effectiveness) là \"linh hồn\" của CAPA.",
"w": [
"Liên quan chặt chẽ.",
"",
"Không thay thế.",
"Áp dụng mọi nơi."
]
},
{
"q": "Một CAPA đã đóng cần kèm hồ sơ gì?",
"o": [
"Mô tả vấn đề, khoanh vùng, bằng chứng nguyên nhân gốc, các hành động, tài liệu đã cập nhật (SOP/FMEA), dữ liệu hiệu quả, và phê duyệt",
"Chỉ cần ngày đóng và mã CAPA để tra cứu, các chi tiết khác đã nằm trong email trao đổi giữa các bộ phận",
"Chữ ký của người phụ trách CAPA và của trưởng bộ phận là đủ, vì chữ ký đã thể hiện việc xác nhận hoàn tất",
"Không cần lưu gì thêm, vì CAPA đã đóng nghĩa là vấn đề đã được giải quyết xong và không cần xem lại nữa"
],
"a": 0,
"e": "Hồ sơ CAPA đầy đủ là <b>bằng chứng</b> cho auditor và Client, và là <b>kho bài học</b> cho dự án sau.",
"w": [
"",
"Không đủ bằng chứng.",
"Thiếu nội dung.",
"Mất truy vết."
]
},
{
"q": "Số CAPA tồn đọng đang tăng. Hành động quản lý nào hiệu quả nhất?",
"o": [
"Rà soát CAPA trong cuộc họp quản lý định kỳ, xếp ưu tiên theo rủi ro, báo lên cấp trên các mục quá hạn và phân bổ nguồn lực",
"Đóng hàng loạt các CAPA đã mở quá 90 ngày mà không cần xác nhận hiệu quả, để số tồn đọng về mức chấp nhận được",
"Tạm ngừng mở CAPA mới trong một quý để đội tập trung giải quyết hết các CAPA đang tồn, sau đó mới mở lại",
"Công bố danh sách người phụ trách có CAPA quá hạn trong cuộc họp toàn nhà máy để tạo áp lực hoàn thành nhanh"
],
"a": 0,
"e": "ISO 9001 Management review (Clause 9.3) yêu cầu xem xét tình trạng hành động khắc phục. Lãnh đạo tham gia giúp CAPA có nguồn lực.",
"w": [
"",
"Làm giả hiệu quả.",
"Che giấu vấn đề.",
"Tạo văn hoá sợ hãi."
]
},
{
"q": "Câu nào báo cáo tình trạng CAPA cho khách hàng tốt nhất?",
"o": [
"\"Mọi CAPA đều đang tiến triển tốt và đúng kế hoạch. Chúng tôi sẽ gửi báo cáo chi tiết khi tất cả các CAPA được đóng, dự kiến trong quý tới, để quý khách có bức tranh đầy đủ nhất.\"",
"\"Trong 4 CAPA đang mở, C-031 (E3) đã thực hiện và đang trong giai đoạn kiểm tra hiệu quả 3 tháng; C-032 (tồn kho đệm linh kiện) đúng tiến độ cho hạn 20/12; C-027 đã được mở lại sau khi lỗi tái diễn, kèm phân tích nguyên nhân gốc mới; C-020 quá hạn và đã được báo lên Giám đốc nhà máy.\"",
"\"Chúng tôi đã đóng gần hết các CAPA liên quan đến quý khách. Phần còn lại đang được các bộ phận xử lý tích cực và sẽ hoàn tất sớm, nên quý khách không cần lo lắng về tình trạng hiện tại.\"",
"\"CAPA là quy trình nội bộ của nhà máy. Chúng tôi cam kết xử lý đầy đủ theo hệ thống quản lý chất lượng, và sẽ chỉ báo cáo cho quý khách những thay đổi ảnh hưởng trực tiếp đến sản phẩm giao.\""
],
"a": 1,
"e": "Báo cáo CAPA chuẩn: <b>tình trạng từng CAPA + bước tiếp theo + vấn đề cần lãnh đạo hỗ trợ</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Of 4 active CAPAs, C-031 (E3) is implemented and under a 3-month effectiveness check; C-032 (parts buffer) is on track for 20 Dec; C-027 has been reopened after recurrence with a new root cause analysis; C-020 is overdue and escalated to the plant manager.</i></span>",
"w": [
"Không trung thực.",
"",
"Không có chi tiết.",
"Client thường có quyền theo dõi CAPA liên quan đến họ."
]
},
{
"q": "CAPA cho vấn đề hiệu chuẩn máy hi-pot (Mô-đun 2) có hành động \"xác minh hằng ngày bằng mẫu chuẩn (golden sample)\". Hành động này chủ yếu cải thiện:",
"o": [
"Khả năng phát hiện trôi lệch, thu hẹp khoảng thời gian sản phẩm bị nghi ngờ",
"Khả năng xảy ra trôi lệch, vì máy được kiểm tra hằng ngày sẽ ít bị lệch chuẩn hơn",
"Mức nghiêm trọng của lỗi cách điện, vì sản phẩm bị lỗi sẽ ít nguy hiểm hơn cho người dùng",
"Giá bán sản phẩm, vì khách hàng sẵn sàng trả thêm cho quy trình kiểm tra chặt hơn"
],
"a": 0,
"e": "Kiểm tra hằng ngày là <b>detection control</b>. Kết hợp với FMEA: hành động này giảm D-rating của failure mode \"hi-pot tester drift\".",
"w": [
"",
"Không ngăn trôi thiết bị.",
"Không đổi hậu quả.",
"Không liên quan."
]
},
{
"q": "Vì sao tiêu chí \"kiểm tra hiệu quả\" nên được xác định ngay khi mở CAPA, chứ không phải lúc đóng?",
"o": [
"Để tránh \"dời cột gôn\" và bảo đảm việc kiểm tra là khách quan",
"Để tiết kiệm giấy tờ và thời gian, vì chỉ phải điền biểu mẫu CAPA một lần duy nhất",
"Vì khách hàng luôn yêu cầu nộp tiêu chí ngay trong báo cáo CAPA ban đầu",
"Thời điểm nào cũng được, miễn là tiêu chí được ghi trước khi CAPA đóng lại"
],
"a": 0,
"e": "Định nghĩa tiêu chí từ đầu tránh tình trạng \"<b>vẽ bia sau khi bắn</b>\", giống nguyên tắc acceptance criteria ở Mô-đun 1.",
"w": [
"",
"Không phải lý do.",
"Có thể, nhưng lý do chính là khách quan.",
"Rất quan trọng."
]
},
{
"q": "Tổng kết: điều gì làm nên một hệ thống CAPA mạnh?",
"o": [
"Kích hoạt dựa trên rủi ro, nguyên nhân gốc được kiểm chứng, hành động mạnh ở cấp hệ thống, xác nhận hiệu quả trước khi đóng, và ban lãnh đạo rà soát độ tồn đọng và tái diễn",
"Đóng được thật nhiều CAPA trong thời gian ngắn, với tỷ lệ đóng đúng hạn cao, vì đó là chỉ số được ban lãnh đạo theo dõi sát nhất",
"Tập trung vào hành động khoanh vùng thật nhanh và chặt để chặn lỗi đến khách hàng, vì đó là phần khách hàng quan tâm nhất trong CAPA",
"Mặc định đào tạo lại người vận hành cho mọi CAPA và ký xác nhận đầy đủ, vì con người là yếu tố gây ra phần lớn lỗi trong sản xuất"
],
"a": 0,
"e": "CAPA mạnh = <b>phân tích đúng + hành động mạnh + xác minh hiệu quả + lãnh đạo theo dõi</b>. Tiếp theo: biến hành động thành kế hoạch rõ ràng với 5W1H.",
"w": [
"",
"Có thể là đóng cho đẹp.",
"Thiếu khắc phục gốc.",
"Hành động yếu."
]
}
]
},
{
"id": "qa4l4",
"module": "qa4",
"no": 4,
"title": "5W1H Action Plan",
"summary": "Viết kế hoạch hành động rõ ràng: What, Why, Where, When, Who, How (và How much), theo dõi tiến độ, trạng thái RAG và cập nhật kế hoạch.",
"time": "25 phút",
"sections": [
{
"ic": "🗒️",
"h": "5W1H là gì?",
"html": "<p><b>5W1H</b> là khung đặt câu hỏi để biến ý tưởng thành hành động cụ thể:</p>\n<ul>\n<li><b>What:</b> làm gì? (hành động cụ thể, bắt đầu bằng động từ, có sản phẩm đầu ra)</li>\n<li><b>Why:</b> vì sao? (liên kết với root cause/KPI/rủi ro)</li>\n<li><b>Where:</b> ở đâu? (chuyền, bộ phận, nhà cung cấp)</li>\n<li><b>When:</b> khi nào bắt đầu/hoàn thành? (ngày cụ thể)</li>\n<li><b>Who:</b> ai chịu trách nhiệm chính? (<b>một</b> người, không phải \"team\")</li>\n<li><b>How:</b> làm như thế nào? (phương pháp, nguồn lực, bước chính)</li>\n</ul>\n<p><b>5W2H</b> thêm <b>How much</b>: chi phí/nguồn lực cần thiết.</p>\n"
},
{
"ic": "✅",
"h": "Một Action Plan tốt",
"html": "<ul>\n<li>Mỗi dòng là <b>một hành động</b> có <b>deliverable</b> kiểm chứng được.</li>\n<li>Owner là <b>một cá nhân</b> có tên.</li>\n<li>Deadline là <b>ngày cụ thể</b>, không phải \"ASAP\" hay \"Q1\".</li>\n<li>Có cột <b>Status (RAG)</b> và <b>% hoàn thành</b> hoặc milestone.</li>\n<li>Có cột <b>Expected result / KPI</b> để biết hành động có tác dụng không.</li>\n<li>Được review định kỳ (weekly) và cập nhật.</li>\n</ul>\n"
},
{
"ic": "🚦",
"h": "Theo dõi và cập nhật",
"html": "<p>Trạng thái chuẩn: <b>Not started / On track (Green) / At risk (Amber) / Off track (Red) / Done / Verified</b>. Khi trễ hạn: không âm thầm đổi ngày, mà ghi lý do, ngày mới được phê duyệt (re-baseline) và hành động hỗ trợ.</p>\n"
}
],
"caseStudy": "<p><b>Case: Draft Action Plan – Reduce complaints from 9.0 to ≤ 5.0 per 10k by 30/06</b></p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>#</th><th>What</th><th>Who</th><th>When</th><th>Status</th></tr>\n<tr><td>1</td><td>Improve supplier quality</td><td>Purchasing team</td><td>ASAP</td><td>—</td></tr>\n<tr><td>2</td><td>Audit 8 safety-part suppliers using checklist QA-F-21</td><td>Ms. Lan (SQE)</td><td>28/02</td><td>On track (3/8)</td></tr>\n<tr><td>3</td><td>Install rubber pads on Lines 1–6 and update WI-L2-05</td><td>Mr. Hung (Prod. Eng.)</td><td>15/01</td><td>Red: pads delayed by supplier</td></tr>\n<tr><td>4</td><td>Train all shifts on SOP-PRD-012 Rev 02</td><td>Ms. Mai (Training)</td><td>10/01</td><td>Done</td></tr>\n<tr><td>5</td><td>Be more careful with quality</td><td>Everyone</td><td>Always</td><td>—</td></tr>\n</table></div>\n<p class=\"small muted\">Ngân sách được duyệt: 15.000 USD. Chi phí ước tính: audit 4.000, pads 2.500, buffer stock 6.000, đào tạo 1.000.</p>\n",
"recap": [
{
"q": "(Ôn bài) Một CAPA được đóng khi:",
"o": [
"Mọi hành động trong CAPA đã thực hiện xong",
"Người phụ trách bận việc khác cần ưu tiên",
"Hiệu quả đã được xác nhận bằng dữ liệu",
"Khách hàng không còn hỏi về vấn đề đó nữa"
],
"a": 2,
"e": "<b>Implemented ≠ Effective</b>.",
"w": [
"Chưa đủ.",
"Không.",
"",
"Không."
]
},
{
"q": "(Ôn bài) \"Lỗi người vận hành → đào tạo lại\" thường cho thấy:",
"o": [
"Một CAPA mạnh, vì đã xác định rõ người gây lỗi",
"Nguyên nhân gốc còn nông và hành động yếu",
"Một hành động phòng ngừa đúng nghĩa cho tương lai",
"Một bước kiểm tra hiệu quả tốt sau khi khắc phục"
],
"a": 1,
"e": "Phải đào sâu tới nguyên nhân hệ thống.",
"w": [
"Không.",
"",
"Không.",
"Không."
]
},
{
"q": "(Ôn bài) Ai nên phụ trách một CAPA?",
"o": [
"Luôn là bộ phận QA, vì QA quản lý toàn bộ hệ thống CAPA",
"Không cần ai cụ thể, cả nhóm cùng chịu trách nhiệm chung",
"Khách hàng đã khiếu nại, vì họ là bên phát hiện ra vấn đề đầu tiên",
"Người phụ trách quy trình có thẩm quyền thay đổi quy trình"
],
"a": 3,
"e": "Owner = <b>process owner</b>.",
"w": [
"QA điều phối.",
"Không.",
"Không.",
""
]
},
{
"q": "(Ôn bài) Đâu là nguồn kích hoạt hành động phòng ngừa?",
"o": [
"Một khiếu nại của khách hàng về lỗi đã giao",
"Một điểm không phù hợp khi đánh giá",
"Một lần vi phạm SLA giao hàng trong tháng trước với khách hàng lớn",
"Một rủi ro FMEA ưu tiên cao nhưng chưa xảy ra lỗi"
],
"a": 3,
"e": "Rủi ro tiềm ẩn → <b>preventive</b>.",
"w": [
"Corrective.",
"Corrective.",
"Corrective.",
""
]
},
{
"q": "(Ôn bài) Tiêu chí hiệu quả nên được đặt:",
"o": [
"Chỉ khi có đánh giá",
"Khi đóng CAPA",
"Không bao giờ",
"Khi mở CAPA"
],
"a": 3,
"e": "Xác định từ đầu để khách quan.",
"w": [
"Không.",
"Dễ \"vẽ bia sau khi bắn\".",
"Không.",
""
]
}
],
"questions": [
{
"q": "Dòng #1 \"Cải thiện chất lượng nhà cung cấp / Đội mua hàng / Càng sớm càng tốt\" sai ở đâu?",
"o": [
"Không sai gì, dòng này đã nêu rõ việc cần làm, đội phụ trách và mong muốn làm nhanh",
"\"What\" mơ hồ, không có sản phẩm đầu ra; \"Who\" là một đội chứ không phải một người; \"When\" không phải một ngày cụ thể",
"Chỉ thiếu cột trạng thái, còn nội dung, người phụ trách và thời hạn đều đã đủ dùng",
"Không nên giao cho đội mua hàng mà nên giao cho khách hàng tự cải thiện nhà cung cấp"
],
"a": 1,
"e": "Ba lỗi kinh điển: <b>What mơ hồ</b>, <b>Who tập thể</b> (\"ai cũng chịu trách nhiệm = không ai chịu\"), <b>When không cụ thể</b>.",
"w": [
"Rất mơ hồ.",
"",
"Còn nhiều vấn đề khác.",
"Không."
]
},
{
"q": "Viết lại dòng #1. Cách nào tốt nhất?",
"o": [
"\"Bổ sung điều khoản PCN và yêu cầu chất lượng vào hợp đồng của cả 8 nhà cung cấp linh kiện an toàn – Phụ trách: anh Tuấn (Trưởng phòng Mua hàng) – Hạn 31/01 – Kết quả mong đợi: 100% hợp đồng được ký\"",
"\"Cải thiện chất lượng của tất cả nhà cung cấp linh kiện thật nhiều và thật toàn diện – Phụ trách: Phòng Mua hàng – Hạn: càng sớm càng tốt – Kết quả: nhà cung cấp tốt hơn\"",
"\"Nhà cung cấp phải tốt hơn về chất lượng, giao hàng và giá cả – Phụ trách: mọi người trong nhà máy cùng tham gia – Hạn: trong Quý 1 – Kết quả: ít khiếu nại hơn\"",
"\"Nói chuyện với 8 nhà cung cấp về các vấn đề chất lượng gần đây – Phụ trách: Đội Mua hàng và Đội Chất lượng – Hạn: chưa xác định, tuỳ lịch nhà cung cấp\""
],
"a": 0,
"e": "Hành động tốt có <b>động từ + đối tượng + phạm vi</b>, owner cá nhân, ngày cụ thể và kết quả kỳ vọng đo được.",
"w": [
"",
"Vẫn mơ hồ.",
"Không có owner, không có deliverable.",
"Không cụ thể."
]
},
{
"q": "Dòng #5 \"Cẩn thận hơn với chất lượng / Mọi người / Luôn luôn\" nên được:",
"o": [
"Giữ lại như một lời nhắc truyền động lực, vì nó nhắc mọi người luôn đặt chất lượng lên hàng đầu",
"Giao cho Tổng giám đốc phụ trách để dòng này có người chịu trách nhiệm cao nhất trong nhà máy",
"Bỏ đi hoặc thay bằng một hành động cụ thể, vì đây là khẩu hiệu, không có sản phẩm đầu ra, người phụ trách hay ngày hạn",
"Đánh dấu Hoàn thành ngay, vì mọi người đã được nhắc nhở cẩn thận trong buổi họp đầu tuần"
],
"a": 2,
"e": "Khẩu hiệu không thuộc về action plan. Nếu muốn tăng nhận thức, viết thành hành động: \"Run 15-minute quality huddles at shift start on Lines 1–6 – Owner: Line leaders' supervisor – from 06/01\".",
"w": [
"Không phải hành động.",
"Vẫn không phải hành động cụ thể.",
"",
"Không thể đánh giá."
]
},
{
"q": "Trong 5W1H, \"Why\" bổ sung điều gì cho mỗi hành động?",
"o": [
"Mối liên kết với nguyên nhân gốc, KPI hoặc rủi ro mà hành động xử lý",
"Chi phí và ngân sách cần để thực hiện hành động",
"Địa điểm, chuyền hoặc khu vực áp dụng hành động",
"Người phụ trách thực hiện và báo cáo hành động"
],
"a": 0,
"e": "\"<b>Why</b>\" giúp ưu tiên và tránh hành động thừa. Nếu không trả lời được \"why\", hành động có thể không cần thiết.",
"w": [
"",
"Đó là How much.",
"Đó là Where.",
"Đó là Who."
]
},
{
"q": "Dòng #3 đang Đỏ vì nhà cung cấp đệm cao su giao trễ. Cách phản hồi đúng là gì?",
"o": [
"Lặng lẽ đổi hạn thành 15/02 trên bảng theo dõi để dòng này chuyển lại sang Xanh, rồi giải thích sau nếu khách hàng hỏi",
"Ghi lại lý do, thống nhất kế hoạch khôi phục (nhà cung cấp thay thế hoặc triển khai từng phần), đề xuất ngày mới để phê duyệt, và nêu rõ ảnh hưởng đến KPI khiếu nại",
"Đánh dấu Hoàn thành vì phần việc của nhà máy đã xong, chỉ còn chờ nhà cung cấp giao đệm, để kế hoạch vẫn xanh",
"Huỷ hành động lắp đệm cao su và tìm một giải pháp khác không phụ thuộc vào nhà cung cấp, để tránh trễ thêm"
],
"a": 1,
"e": "Quản lý kế hoạch chuyên nghiệp: <b>minh bạch trễ hạn + kế hoạch khôi phục + re-baseline có phê duyệt</b>. \"Watermelon reporting\" (xanh ngoài đỏ trong) là điều Management ghét nhất.",
"w": [
"Che giấu trễ hạn.",
"",
"Làm giả trạng thái.",
"Đã chứng minh hiệu quả ở pilot."
]
},
{
"q": "Dòng #4 đang ở trạng thái \"Hoàn thành\". Thêm trạng thái nào sẽ có giá trị?",
"o": [
"Không cần thêm gì, vì \"Hoàn thành\" đã nghĩa là mọi người đã được đào tạo đầy đủ và đã ký danh sách",
"\"Đã lưu trữ\": chuyển hồ sơ đào tạo vào kho tài liệu ngay",
"\"Đã quên\": đánh dấu những người chưa nhớ nội dung đào tạo",
"\"Đã xác nhận\": đã kiểm tra hiệu quả đào tạo (ví dụ kết quả bài kiểm tra, quan sát việc tuân thủ, KPI đào tạo về lại 100%)"
],
"a": 3,
"e": "Phân biệt <b>Done</b> (đã làm) và <b>Verified</b> (đã chứng minh hiệu quả), giống CAPA. Training KPI từ 85% lên 100% là bằng chứng.",
"w": [
"Có thể thêm bước kiểm chứng.",
"Chưa cần.",
"Không.",
""
]
},
{
"q": "Tổng chi phí ước tính của các hành động trong kế hoạch là bao nhiêu?",
"o": [
"13.500 USD",
"12.500 USD",
"15.000 USD",
"9.500 USD"
],
"a": 0,
"e": "4.000 + 2.500 + 6.000 + 1.000 = <b>13.500 USD</b>, trong ngân sách 15.000 USD (dư 1.500 USD, 10%).",
"w": [
"",
"Thiếu một khoản.",
"Đó là ngân sách.",
"Sai."
]
},
{
"q": "Phân tích chi phí trả lời cho yếu tố nào trong 5W2H?",
"o": [
"How much (Bao nhiêu)",
"Where (Ở đâu làm)",
"Why (Vì sao làm)",
"Who (Ai chịu trách nhiệm)"
],
"a": 0,
"e": "<b>How much</b> giúp Management phê duyệt nguồn lực và so sánh với lợi ích (ví dụ warranty cost giảm).",
"w": [
"",
"Địa điểm.",
"Lý do.",
"Người chịu trách nhiệm."
]
},
{
"q": "Chi phí bảo hành tháng 11 là 7.240 USD. Nếu các hành động giảm xuống còn 4.000 USD/tháng, khoản đầu tư 13.500 USD sẽ hoàn vốn trong bao lâu?",
"o": [
"Khoảng 4–5 tháng",
"Khoảng 1 tháng",
"Khoảng 12 tháng",
"Không bao giờ"
],
"a": 0,
"e": "Tiết kiệm/tháng = 7.240 − 4.000 = 3.240 USD. 13.500 ÷ 3.240 ≈ <b>4,2 tháng</b>. Chưa tính lợi ích tránh service credits và uy tín. Đây là cách \"bán\" action plan cho Management.",
"w": [
"",
"Sai.",
"Sai.",
"Có hoàn vốn."
]
},
{
"q": "Cách ghi \"When\" nào tốt nhất cho kế hoạch hành động?",
"o": [
"\"Càng sớm càng tốt, ưu tiên cao nhất\"",
"\"Bắt đầu 06/01, hoàn thành 31/01\"",
"\"Trong Quý 1, khi có nguồn lực\"",
"\"Khi có thể, sau khi họp xong\""
],
"a": 1,
"e": "Ngày cụ thể giúp theo dõi và phát hiện trễ hạn. Với hành động dài, thêm milestone giữa chừng.",
"w": [
"Không phải ngày.",
"",
"Quá rộng.",
"Không cam kết."
]
},
{
"q": "Vì sao mỗi hành động nên có đúng một người chịu trách nhiệm?",
"o": [
"Để giảm số nhân sự cần cho dự án, vì càng ít người tham gia thì chi phí càng thấp",
"Trách nhiệm chung làm mờ trách nhiệm giải trình; một người được nêu tên bảo đảm có người thúc đẩy và báo cáo tiến độ",
"Vì theo quy tắc, những người khác không được phép giúp đỡ hay tham gia vào hành động đó",
"Vì đó là yêu cầu pháp lý bắt buộc của ISO 9001 với mọi kế hoạch hành động"
],
"a": 1,
"e": "Một owner (Accountable) + nhiều người hỗ trợ (Responsible/Consulted). Bài tiếp theo RACI sẽ làm rõ.",
"w": [
"Không liên quan.",
"",
"Người khác vẫn hỗ trợ.",
"Không phải."
]
},
{
"q": "Với chương trình cải tiến 6 tháng, nên rà soát kế hoạch hành động bao lâu một lần?",
"o": [
"Hằng tuần ở cấp thực hiện và hằng tháng với ban lãnh đạo/khách hàng",
"Một lần duy nhất vào cuối chương trình để tổng kết",
"Mỗi ngày cùng khách hàng, kể cả những việc nhỏ nhất",
"Không cần rà soát nếu người phụ trách đã nhận việc"
],
"a": 0,
"e": "Nhịp <b>weekly</b> (team) + <b>monthly</b> (steering) là thông lệ phổ biến cho dự án cải tiến.",
"w": [
"",
"Quá muộn để điều chỉnh.",
"Quá dày, tốn thời gian.",
"Mất kiểm soát."
]
},
{
"q": "Cột nào giúp xác nhận kế hoạch hành động đạt mục tiêu (≤ 5 khiếu nại trên 10.000 sản phẩm)?",
"o": [
"Số điện thoại và email của người phụ trách hành động",
"Màu chữ và định dạng của từng dòng trong bảng",
"Kết quả mong đợi / KPI liên kết có mục tiêu, theo dõi so với thực tế",
"Số tệp đính kèm và ngày tạo của mỗi hành động"
],
"a": 2,
"e": "Hành động xong mà KPI không cải thiện → cần xem lại root cause. Cột <b>Expected result</b> giữ kế hoạch gắn với mục tiêu.",
"w": [
"Không đo kết quả.",
"Không.",
"",
"Không."
]
},
{
"q": "Dòng #2 cho thấy đến giữa tháng 12 đã đánh giá \"3/8\" nhà cung cấp, hạn là 28/02. Nên nhận định thế nào?",
"o": [
"Đỏ, vì mới hoàn thành 3/8 (khoảng 38%) nên chắc chắn sẽ trễ hạn; cần báo ngay lên cấp trên",
"Có thể coi là Hoàn thành, vì 3 nhà cung cấp quan trọng nhất đã được đánh giá xong",
"Nhiều khả năng đúng tiến độ nếu lịch đánh giá cho thấy 5 nhà cung cấp còn lại được lên lịch trước 28/02; cần đối chiếu với lịch",
"Nên huỷ hành động này và thay bằng việc yêu cầu nhà cung cấp tự đánh giá"
],
"a": 2,
"e": "Đánh giá RAG dựa trên <b>tiến độ so với kế hoạch</b>, không chỉ % hoàn thành. Có lịch audit cụ thể cho 5 nhà cung cấp còn lại thì Green.",
"w": [
"Cần xét tiến độ so với thời gian.",
"Chưa xong.",
"",
"Không có lý do."
]
},
{
"q": "Đâu là cách ghi \"How\" tốt nhất cho dòng #3 (triển khai đệm cao su)?",
"o": [
"\"Làm cho tốt việc lắp đệm cao su trên tất cả các chuyền, bảo đảm sản phẩm không còn bị trầy xước khi đóng gói\"",
"\"Hỏi nhà cung cấp đệm cao su cách lắp phù hợp nhất rồi làm theo hướng dẫn của họ trên các chuyền\"",
"\"Lắp đệm theo bản vẽ D-PAD-02 lần lượt từng chuyền (L1–L6), kiểm tra tỷ lệ trầy xước 1 tuần cho mỗi chuyền, cập nhật WI-L2-05 bản sửa 03 và đào tạo công nhân\"",
"\"Lắp đệm như cách đã làm trước đây với các dự án tương tự, công nhân đã quen nên không cần hướng dẫn\""
],
"a": 2,
"e": "\"<b>How</b>\" nêu phương pháp, thứ tự triển khai và cách kiểm chứng, giúp người khác hiểu và tiếp quản nếu cần.",
"w": [
"Không có phương pháp.",
"Không đủ.",
"",
"Mơ hồ."
]
},
{
"q": "Khách hàng yêu cầu kế hoạch hành động trong 2 ngày. Hình thức nào phù hợp nhất?",
"o": [
"Một email ngắn báo \"chúng tôi đang xử lý và sẽ cập nhật sớm\" để giữ liên lạc với khách hàng",
"Một báo cáo 40 trang trình bày toàn bộ dữ liệu, phân tích nguyên nhân và mọi phương án đã cân nhắc",
"Một cuộc gọi điện thoại hứa với khách hàng rằng mọi việc sẽ được xử lý đúng hạn",
"Một bảng một trang: hành động, lý do (nguyên nhân gốc/KPI), người phụ trách, hạn, trạng thái, kết quả mong đợi, kèm tóm tắt mục tiêu và ngân sách"
],
"a": 3,
"e": "Client và Management thích <b>một trang</b> rõ ràng. Chi tiết đặt ở phụ lục.",
"w": [
"Không có nội dung.",
"Quá dài cho Client bận rộn.",
"Không có cam kết bằng văn bản.",
""
]
},
{
"q": "Người phụ trách một hành động nghỉ việc. Cần làm gì?",
"o": [
"Giao ngay cho một người cụ thể, bàn giao bối cảnh, và xác nhận lại hạn",
"Hành động tiếp tục mà không có người phụ trách",
"Đóng hành động đó lại, vì không còn người thực hiện",
"Tạm dừng hành động và chờ tuyển được người thay thế vào vị trí đó trong công ty"
],
"a": 0,
"e": "Action plan là tài liệu sống: <b>owner thay đổi → cập nhật ngay</b>. Review hằng tuần giúp phát hiện sớm.",
"w": [
"",
"Mất trách nhiệm giải trình.",
"Mục tiêu chưa đạt.",
"Có thể mất nhiều tháng."
]
},
{
"q": "Câu nào tóm tắt kế hoạch hành động cho khách hàng tốt nhất?",
"o": [
"\"Chúng tôi đã có một kế hoạch hành động đầy đủ để giảm khiếu nại. Kế hoạch gồm nhiều hành động do các phòng ban liên quan thực hiện và đang được triển khai tích cực trên toàn nhà máy.\"",
"\"Chúng tôi sẽ cố gắng hết sức để giảm khiếu nại xuống mức thấp nhất có thể. Toàn bộ đội ngũ đều cam kết với chất lượng và sẽ báo cáo kết quả cho quý khách khi dự án kết thúc.\"",
"\"Mọi hành động trong kế hoạch đều đang ở trạng thái Xanh. Đào tạo đã xong, đánh giá nhà cung cấp đang tiến hành, lắp đệm cũng sắp hoàn tất. Chúng tôi tin chắc sẽ đạt mục tiêu trước thời hạn. Báo cáo chi tiết sẽ gửi khi dự án kết thúc.\"",
"\"Kế hoạch giảm khiếu nại từ 9,0 xuống ≤ 5,0 trên 10.000 sản phẩm trước 30/6 gồm 6 hành động có người phụ trách cụ thể. Đào tạo đã hoàn thành và được xác nhận; đánh giá nhà cung cấp đúng tiến độ (3/8); việc lắp đệm đang Đỏ do nhà cung cấp chậm, có kế hoạch khôi phục đến 31/01. Ngân sách: 13.500 trên 15.000 USD.\""
],
"a": 3,
"e": "Tóm tắt chuẩn: <b>mục tiêu → số hành động + owner → trạng thái nổi bật (cả xanh và đỏ) → ngân sách</b>. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Our plan to cut complaints from 9.0 to ≤ 5.0 per 10k by 30 June has 6 actions with named owners. Training is done and verified; supplier audits are on track (3/8); the pad rollout is red due to a supplier delay, with a recovery plan to 31 Jan. Budget: 13,500 of 15,000 USD.</i></span>",
"w": [
"Không có nội dung.",
"Không cam kết.",
"Không trung thực.",
""
]
},
{
"q": "Kế hoạch hành động 5W1H liên kết với CAPA thế nào?",
"o": [
"Không liên kết gì, vì CAPA là quy trình chất lượng còn 5W1H là công cụ quản lý dự án riêng biệt",
"Các hành động CAPA được viết và theo dõi bằng 5W1H để mỗi hành động khắc phục/phòng ngừa đều cụ thể, có người phụ trách và có ngày hạn",
"CAPA thay thế hoàn toàn kế hoạch hành động, nên khi đã có CAPA thì không cần lập bảng 5W1H nữa",
"5W1H chỉ dùng cho marketing và truyền thông, không phù hợp để theo dõi hành động khắc phục"
],
"a": 1,
"e": "5W1H là \"ngôn ngữ chung\" của mọi kế hoạch hành động: CAPA, 8D D5–D7, kế hoạch sau audit, kế hoạch khôi phục SLA.",
"w": [
"Có liên kết chặt.",
"",
"Không thay thế.",
"Không đúng."
]
},
{
"q": "Tổng kết: nhận định nào mô tả đúng nhất một kế hoạch hành động hiệu quả?",
"o": [
"Một kế hoạch được duyệt một lần và giữ nguyên đến cuối, không bao giờ thay đổi ngày hay hành động, để thể hiện tính kỷ luật và cam kết của đội",
"Một danh sách dài nhiều ý tưởng cải tiến từ mọi phòng ban, càng nhiều càng tốt, để ai rảnh thì làm, không cần gán người phụ trách hay hạn cụ thể",
"Hành động cụ thể có sản phẩm đầu ra, một người phụ trách, ngày hạn chắc chắn, cách làm và chi phí rõ ràng, gắn với KPI, được rà soát định kỳ với trạng thái RAG trung thực",
"Một kế hoạch chi tiết được giữ nội bộ và chỉ chia sẻ với lãnh đạo, khách hàng khi tất cả hành động đã xong, để tránh bị hỏi về các mục còn dang dở"
],
"a": 2,
"e": "Kế hoạch tốt = <b>cụ thể + có chủ + có hạn + đo được + minh bạch</b>. Bài cuối: phân vai RACI và tổng hợp toàn bộ dự án.",
"w": [
"Không thích ứng.",
"Không thực thi được.",
"",
"Thiếu minh bạch."
]
}
]
},
{
"id": "qa4l5",
"module": "qa4",
"no": 5,
"title": "RACI Matrix & Project Performance Review",
"summary": "Phân vai Responsible, Accountable, Consulted, Informed; tránh chồng chéo; tổng hợp toàn bộ công cụ trong buổi Project Performance Review cuối dự án.",
"time": "30 phút",
"sections": [
{
"ic": "👥",
"h": "RACI là gì?",
"html": "<p><b>RACI Matrix</b> là bảng phân vai cho từng hoạt động/sản phẩm đầu ra:</p>\n<ul>\n<li><b>R – Responsible:</b> người <b>thực hiện</b> công việc. Có thể nhiều người.</li>\n<li><b>A – Accountable:</b> người <b>chịu trách nhiệm cuối cùng</b>, phê duyệt, \"the one who signs off\". <b>Chỉ một người</b> cho mỗi hoạt động.</li>\n<li><b>C – Consulted:</b> người được <b>hỏi ý kiến trước</b> (giao tiếp 2 chiều).</li>\n<li><b>I – Informed:</b> người được <b>thông báo sau</b> (giao tiếp 1 chiều).</li>\n</ul>\n"
},
{
"ic": "✅",
"h": "Quy tắc kiểm tra RACI",
"html": "<ul>\n<li>Mỗi dòng có <b>đúng một A</b>.</li>\n<li>Mỗi dòng có <b>ít nhất một R</b>.</li>\n<li>Quá nhiều C làm chậm quyết định; quá nhiều I gây spam thông tin.</li>\n<li>Một người có quá nhiều A/R → nguy cơ quá tải (bottleneck).</li>\n<li>Một cột không có chữ nào → người đó có thể không cần trong dự án.</li>\n</ul>\n"
},
{
"ic": "📋",
"h": "Project Performance Review",
"html": "<p>Buổi review hiệu quả dự án (cuối giai đoạn hoặc cuối dự án) thường gồm:</p>\n<ol class=\"steps\">\n<li><b>Objectives vs results:</b> KPI lagging/leading so với target.</li>\n<li><b>Delivery &amp; SLA:</b> OTD, vi phạm SLA, service credits.</li>\n<li><b>Quality:</b> Cpk, FPY, complaints, CAPA status.</li>\n<li><b>Risks:</b> FMEA High items, rủi ro mở.</li>\n<li><b>Action Plan:</b> 5W1H cho giai đoạn tiếp theo, RACI.</li>\n<li><b>Lessons learned:</b> điều làm tốt, điều cần cải thiện, chuẩn hoá vào hệ thống.</li>\n</ol>\n"
}
],
"caseStudy": "<p><b>Case: RACI draft – \"Supplier change control\" (sau sự cố E3)</b></p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Activity</th><th>Purchasing Mgr</th><th>SQE (Ms. Lan)</th><th>Quality Lead</th><th>Plant Mgr</th><th>Client</th></tr>\n<tr><td>Receive supplier PCN</td><td>R</td><td>I</td><td></td><td></td><td></td></tr>\n<tr><td>Assess risk &amp; test plan</td><td>C</td><td>R</td><td>A</td><td>I</td><td></td></tr>\n<tr><td>Approve change</td><td>A</td><td>R</td><td>A</td><td>A</td><td>C</td></tr>\n<tr><td>Update FMEA &amp; Control Plan</td><td></td><td>C</td><td></td><td></td><td></td></tr>\n<tr><td>Notify client of change</td><td>I</td><td>C</td><td>R/A</td><td>I</td><td>I</td></tr>\n</table></div>\n<p class=\"small muted\">Kết quả 6 tháng Project Lotus (tháng 6): complaints 4,6/10k (target ≤ 5); warranty cost 3.900 USD/tháng; OTD 97%; Cpk lid gap Line 2 = 1,9; SLA đạt 6/6 tháng gần nhất; CAPA on-time 92%, reopen 5%; training 100%; supplier qualification 100%.</p>\n",
"recap": [
{
"q": "(Ôn bài) \"Cải thiện chất lượng / Đội / Càng sớm càng tốt\" là yếu vì:",
"o": [
"Có ngân sách",
"Quá chi tiết",
"Nêu tên quá nhiều người phụ trách",
"What, Who và When đều mơ hồ"
],
"a": 3,
"e": "Thiếu deliverable, owner cá nhân, ngày cụ thể.",
"w": [
"Không có.",
"Ngược lại.",
"Không có tên ai.",
""
]
},
{
"q": "(Ôn bài) \"How much\" trong 5W2H nói về:",
"o": [
"Chi phí hoặc nguồn lực",
"Địa điểm thực hiện",
"Lý do cần làm việc đó ngay bây giờ",
"Hạn chót phải xong"
],
"a": 0,
"e": "<b>How much</b> = chi phí.",
"w": [
"",
"Where.",
"Why.",
"When."
]
},
{
"q": "(Ôn bài) Khi một hành động bị trễ, bạn nên:",
"o": [
"Lặng lẽ đổi sang ngày mới trên bảng theo dõi",
"Báo cáo lý do, kế hoạch khôi phục và ngày mới được phê duyệt",
"Đánh dấu Hoàn thành để giữ trạng thái xanh",
"Xoá hành động đó khỏi kế hoạch cho gọn"
],
"a": 1,
"e": "Minh bạch + khôi phục + re-baseline.",
"w": [
"Che giấu.",
"",
"Giả mạo.",
"Mất dữ liệu."
]
},
{
"q": "(Ôn bài) Khoản đầu tư 13.500 USD giúp tiết kiệm 3.240 USD/tháng sẽ hoàn vốn trong khoảng:",
"o": [
"1 tháng",
"24 tháng",
"12 tháng",
"4 tháng"
],
"a": 3,
"e": "13.500 ÷ 3.240 ≈ 4,2 tháng.",
"w": [
"Sai.",
"Sai.",
"Sai.",
""
]
},
{
"q": "(Ôn bài) \"Hoàn thành\" (Done) khác \"Đã xác nhận\" (Verified) ở chỗ:",
"o": [
"Hai trạng thái giống nhau, chỉ khác cách gọi tuỳ từng công ty",
"Hoàn thành = đã làm xong hành động; Đã xác nhận = đã chứng minh được hiệu quả",
"Đã xác nhận là bước làm trước, sau đó mới đến Hoàn thành",
"Hoàn thành cần khách hàng phê duyệt, còn Đã xác nhận do QA tự ký"
],
"a": 1,
"e": "Hoàn thành ≠ hiệu quả.",
"w": [
"Khác nhau.",
"",
"Không.",
"Không bắt buộc."
]
}
],
"questions": [
{
"q": "Trong RACI, \"A – Accountable\" nghĩa là gì?",
"o": [
"Người duy nhất chịu trách nhiệm cuối cùng về kết quả, là người phê duyệt hoặc ký duyệt",
"Người trực tiếp thực hiện công việc hằng ngày và báo cáo tiến độ",
"Bất kỳ ai cần được thông báo về kết quả sau khi công việc xong",
"Người chuyên môn được hỏi ý kiến và đưa ra lời khuyên trước khi làm"
],
"a": 0,
"e": "<b>Accountable</b> = \"the buck stops here\". Mỗi hoạt động chỉ có <b>một A</b> để tránh đùn đẩy.",
"w": [
"",
"Đó là R.",
"Đó là I.",
"Đó là C."
]
},
{
"q": "Dòng \"Phê duyệt thay đổi\" sai ở đâu?",
"o": [
"Có ba chữ A (Trưởng phòng Mua hàng, Trưởng nhóm Chất lượng, Giám đốc nhà máy); phải có đúng một người Accountable",
"Không có ai là R, nên không có người thực hiện việc phê duyệt thay đổi",
"Khách hàng nên là Accountable vì thay đổi ảnh hưởng đến sản phẩm của họ và có quyền ký duyệt cuối cùng",
"Không sai gì, nhiều người phê duyệt thì quyết định càng chắc chắn"
],
"a": 0,
"e": "Ba người cùng A → không ai thực sự chịu trách nhiệm, hoặc quyết định bị kẹt. Chọn một A (ví dụ Quality Lead cho linh kiện an toàn), những người khác là C.",
"w": [
"",
"Có R (SQE).",
"Client không quyết định thay bạn.",
"Có lỗi rõ ràng."
]
},
{
"q": "Dòng \"Cập nhật FMEA &amp; Control Plan\" sai ở đâu?",
"o": [
"Có quá nhiều chữ A nên không rõ ai quyết định cuối cùng",
"Khách hàng phải là R vì họ nắm rõ yêu cầu sản phẩm nhất",
"Không có R cũng không có A, nên không ai làm và không ai chịu trách nhiệm",
"Không cần cập nhật FMEA và Control Plan cho thay đổi này"
],
"a": 2,
"e": "Dòng thiếu R và A = <b>việc mồ côi</b>. Chính lỗ hổng này từng khiến FMEA không có failure mode \"fuse trips early\". Gán: SQE = R, Quality Lead = A, Process Eng = C.",
"w": [
"Không có A nào.",
"Không.",
"",
"Bắt buộc sau thay đổi."
]
},
{
"q": "Consulted (được hỏi ý kiến) khác Informed (được thông báo) thế nào?",
"o": [
"Không khác gì nhau, cả hai đều chỉ cần nhận email về kết quả cuối cùng",
"Consulted chỉ dành cho chuyên gia bên ngoài, còn Informed dành cho người trong công ty",
"Người Informed phê duyệt; người Consulted làm việc",
"Consulted góp ý trước khi ra quyết định (hai chiều); Informed được báo sau khi đã quyết định (một chiều)"
],
"a": 3,
"e": "<b>C</b> = hỏi trước, đối thoại. <b>I</b> = thông báo sau. Phân biệt đúng giúp họp hiệu quả hơn.",
"w": [
"Khác nhau.",
"Không.",
"Sai.",
""
]
},
{
"q": "Ở dòng \"Thông báo thay đổi cho khách hàng\", Trưởng nhóm Chất lượng là \"R/A\". Như vậy có được không?",
"o": [
"Được; một người có thể vừa là Responsible vừa là Accountable cho cùng một việc",
"Không được; R và A luôn phải là hai người khác nhau để kiểm soát chéo",
"Không được; ở dòng thông báo cho khách hàng thì khách hàng phải là A",
"Không được; quy tắc RACI cấm ghi hai chữ trong cùng một ô"
],
"a": 0,
"e": "Một người vừa làm vừa chịu trách nhiệm cuối là bình thường với hoạt động nhỏ. Điều cần tránh là <b>nhiều A</b>.",
"w": [
"",
"Không bắt buộc.",
"Không.",
"Không bị cấm."
]
},
{
"q": "Vì sao khách hàng được ghi là \"C\" ở dòng \"Phê duyệt thay đổi\"?",
"o": [
"Vì theo nguyên tắc, khách hàng phải phê duyệt mọi thay đổi nội bộ của nhà máy, kể cả thay đổi không liên quan sản phẩm của khách",
"Vì thay đổi linh kiện liên quan an toàn thường phải hỏi ý kiến hoặc thông báo cho khách hàng theo thoả thuận chất lượng",
"Vì khách hàng là người Responsible trực tiếp thực hiện việc đánh giá và phê duyệt linh kiện thay thế",
"Đó là một sai sót khi lập bảng, vì khách hàng là bên ngoài nên không nên xuất hiện trong RACI nội bộ"
],
"a": 1,
"e": "Nhiều Client quốc tế yêu cầu <b>PCN</b> và quyền góp ý với thay đổi ảnh hưởng an toàn/hình thức/chức năng. Ghi rõ trong RACI giúp không quên bước này.",
"w": [
"Thường không, trừ khi hợp đồng yêu cầu.",
"",
"Không thực hiện.",
"Hợp lý với linh kiện an toàn."
]
},
{
"q": "Một người là R ở 14 trên 20 công việc. Rủi ro là gì?",
"o": [
"Không có rủi ro gì, vì điều đó cho thấy người đó làm việc năng suất và nắm việc tốt",
"Nên loại người đó ra khỏi dự án để những người khác buộc phải nhận thêm việc",
"Nên giao luôn vai trò A cho người đó ở tất cả 20 việc để thống nhất đầu mối",
"Quá tải và trở thành điểm nghẽn duy nhất; cần phân bổ lại công việc"
],
"a": 3,
"e": "Phân tích <b>theo cột</b> giúp phát hiện quá tải. Cân bằng lại hoặc bổ sung nguồn lực trước khi họ thành bottleneck.",
"w": [
"Rủi ro quá tải.",
"Không phải cách xử lý.",
"Làm vấn đề tệ hơn.",
""
]
},
{
"q": "Những bước kiểm tra RACI nào là chuẩn? (Chọn bộ tốt nhất)",
"o": [
"Mỗi dòng nên có nhiều A để chia sẻ trách nhiệm; không cần R vì A sẽ tự giao việc",
"Điền một chữ R, A, C hoặc I vào mọi ô để bảng không còn ô trống nào",
"Chỉ cần kiểm tra Tổng giám đốc có mặt ở mọi dòng với vai trò A hoặc I là đủ chuẩn",
"Mỗi dòng có đúng một A, ít nhất một R; tránh quá nhiều C; rà theo cột để phát hiện quá tải hoặc thiếu vai trò"
],
"a": 3,
"e": "Bộ kiểm tra RACI: <b>1 A / ≥1 R / ít C / cân bằng tải</b>.",
"w": [
"Sai.",
"Không cần thiết.",
"Sai.",
""
]
},
{
"q": "Kết quả Dự án Lotus: khiếu nại 4,6 trên 10.000 sản phẩm so với mục tiêu ≤ 5. Mức giảm tổng thể so với đỉnh 9,0 là bao nhiêu?",
"o": [
"4,4%",
"96%",
"Khoảng 49%",
"5%"
],
"a": 2,
"e": "(9,0 − 4,6) ÷ 9,0 = 4,4 ÷ 9,0 ≈ <b>49%</b>. Target đạt.",
"w": [
"Mức giảm tuyệt đối tính sai đơn vị.",
"Sai.",
"",
"Sai."
]
},
{
"q": "Chi phí bảo hành giảm từ 7.240 xuống 3.900 USD/tháng. Mỗi tháng tiết kiệm được bao nhiêu?",
"o": [
"3.900 USD",
"11.140 USD",
"3.340 USD",
"7.240 USD"
],
"a": 2,
"e": "7.240 − 3.900 = <b>3.340 USD/tháng</b>, tức khoảng 40.000 USD/năm, so với đầu tư 13.500 USD.",
"w": [
"Đó là mức mới.",
"Cộng thay vì trừ.",
"",
"Mức cũ."
]
},
{
"q": "Cặp KPI trễ và KPI sớm nào cùng nhau chứng minh tốt nhất sự cải tiến bền vững?",
"o": [
"Trễ: khiếu nại 4,6/10.000, chi phí bảo hành giảm; Sớm: đánh giá nhà cung cấp và đào tạo đạt 100%, tỷ lệ mở lại CAPA 5%",
"Chỉ số khiếu nại của tháng này so với mục tiêu ≤ 5",
"Số cuộc họp đã tổ chức và số người tham dự mỗi buổi",
"Chỉ dùng KPI sớm: đánh giá nhà cung cấp và đào tạo đạt 100%, không cần số khiếu nại"
],
"a": 0,
"e": "Bền vững = <b>kết quả tốt</b> + <b>các chỉ số sớm được duy trì</b>. Nếu leading KPI tụt, kết quả sẽ xấu lại vài tháng sau.",
"w": [
"",
"Một điểm dữ liệu.",
"Không đo kết quả.",
"Thiếu bằng chứng kết quả."
]
},
{
"q": "Mục đích của buổi rút kinh nghiệm (lessons learned) cuối dự án là gì?",
"o": [
"Tìm ra người hoặc bộ phận đã gây ra các lỗi trong dự án để rút kinh nghiệm và xử lý trách nhiệm",
"Để tổng hợp và đóng vĩnh viễn mọi tài liệu của dự án, vì dự án đã kết thúc và không cần dùng lại nữa",
"Chủ yếu để ăn mừng thành công, ghi nhận đóng góp của đội và kết thúc dự án trong không khí tích cực",
"Ghi lại điều gì hiệu quả, điều gì không, và chuẩn hoá các cải tiến vào thủ tục, FMEA và biểu mẫu cho các dự án sau"
],
"a": 3,
"e": "Lessons learned chỉ có giá trị khi được <b>chuẩn hoá vào hệ thống</b> (Act trong PDCA). Ví dụ: quy trình duyệt nhà cung cấp mới cho mọi dự án.",
"w": [
"Không phải mục đích.",
"Tài liệu cần được dùng lại.",
"Ghi nhận là một phần (D8), nhưng chưa đủ.",
""
]
},
{
"q": "Bài học nào từ Dự án Lotus đáng chuẩn hoá nhất?",
"o": [
"Mọi thay đổi nhà cung cấp hoặc vật liệu với linh kiện an toàn trọng yếu phải kích hoạt PCN, đánh giá rủi ro, cập nhật FMEA và thử nghiệm phê duyệt trước khi sử dụng",
"\"Cầu chì nhiệt là linh kiện rủi ro cao, nên mọi dự án sau cần đặc biệt cẩn thận khi làm việc với loại linh kiện này.\"",
"\"Nhà cung cấp B có chất lượng kém, nên ngừng hợp tác và đưa họ vào danh sách hạn chế cho các dự án sau.\"",
"\"Lần sau cả đội cần làm việc chăm chỉ và cẩn thận hơn ngay từ đầu để không phải xử lý khủng hoảng như lần này.\""
],
"a": 0,
"e": "Bài học tốt là <b>quy tắc hệ thống</b>, áp dụng được cho mọi dự án và linh kiện. Đây chính là preventive action ở cấp tổ chức.",
"w": [
"",
"Quá chung.",
"Không hệ thống.",
"Không hành động được."
]
},
{
"q": "Bạn dùng công cụ nào để làm rõ ai phê duyệt thay đổi SOP sau khi dự án kết thúc?",
"o": [
"Biểu đồ Pareto",
"Biểu đồ kiểm soát",
"Ma trận RACI",
"Biểu đồ tần suất (Histogram)"
],
"a": 2,
"e": "<b>RACI</b> làm rõ vai trò cho từng hoạt động, bao gồm quy trình kiểm soát tài liệu (Mô-đun 1).",
"w": [
"Xếp hạng vấn đề.",
"Theo dõi biến động.",
"",
"Phân phối."
]
},
{
"q": "Cpk của Chuyền 2 tăng từ 0,8 lên 1,9. Hành động nào nhiều khả năng đã tạo ra kết quả này (từ Mô-đun 2)?",
"o": [
"Nới rộng giới hạn thông số kỹ thuật cho phù hợp với biến động thực tế của chuyền",
"Đổi độ rộng cột của biểu đồ tần suất để phân bố trông hẹp hơn",
"Kiểm tra 100% sản phẩm đầu ra và loại bỏ hết hàng ngoài thông số",
"Đưa giá trị trung bình của quy trình về gần giá trị danh định"
],
"a": 3,
"e": "Cp đã là 2,0 → chỉnh về tâm đưa Cpk gần Cp. Kết quả 1,9 cho thấy trung bình gần như đã về tâm.",
"w": [
"Không được tự ý.",
"Không ảnh hưởng.",
"Không cải thiện Cpk.",
""
]
},
{
"q": "Cấu trúc nào tốt nhất cho bộ slide Đánh giá hiệu suất dự án cuối cùng?",
"o": [
"60 slide dữ liệu thô gồm toàn bộ bảng số liệu hằng ngày của 6 tháng, để khách hàng tự xem và đánh giá",
"Liệt kê mọi vấn đề đã gặp trong dự án theo thứ tự thời gian, không cần đưa kết quả KPI hay so với mục tiêu hay rủi ro",
"Chủ yếu là ảnh chụp cả đội, các buổi đào tạo và hoạt động tại chuyền, kèm lời cảm ơn khách hàng",
"Tóm tắt điều hành → kết quả KPI so với mục tiêu → giao hàng &amp; SLA → chất lượng &amp; CAPA → rủi ro → kế hoạch hành động giai đoạn sau kèm RACI → bài học kinh nghiệm"
],
"a": 3,
"e": "Cấu trúc review chuẩn giúp Management đọc nhanh: <b>summary trước, chi tiết sau, kết thúc bằng hành động</b>.",
"w": [
"Quá tải.",
"Thiếu cân bằng.",
"Thiếu nội dung.",
""
]
},
{
"q": "Câu tóm tắt điều hành nào là tốt nhất?",
"o": [
"\"Dự án Lotus đã giải quyết dứt điểm vấn đề khiếu nại. Với các hành động đã triển khai, chúng tôi cam kết lỗi E3 sẽ không bao giờ tái diễn, nên quý khách có thể yên tâm và không cần theo dõi thêm chỉ số này.\"",
"\"Dự án Lotus đã diễn ra tốt đẹp. Đội dự án phối hợp chặt chẽ với khách hàng và nhà cung cấp, triển khai đầy đủ các hoạt động như kế hoạch. Chúng tôi rất hài lòng với kết quả và mong tiếp tục hợp tác ở giai đoạn sau.\"",
"\"Trong 6 tháng qua, toàn bộ đội ngũ đã làm việc rất chăm chỉ, nhiều tuần làm thêm giờ để xử lý khiếu nại, đánh giá nhà cung cấp và đào tạo công nhân. Sự tận tâm này là yếu tố then chốt giúp dự án đi đến ngày hôm nay. Chúng tôi xin cảm ơn quý khách đã tin tưởng đồng hành cùng đội.\"",
"\"Dự án Lotus đạt mọi mục tiêu chất lượng: khiếu nại giảm 49% xuống 4,6 trên 10.000 sản phẩm, chi phí bảo hành giảm còn 3.900 USD/tháng, OTD đạt 97% và mọi SLA đều đạt trong 6 tháng. Yếu tố then chốt là kiểm soát thay đổi nhà cung cấp và tuân thủ đào tạo. Giai đoạn tiếp theo: duy trì bằng rà soát KPI hằng tháng và mở rộng kiểm soát thay đổi cho mọi dòng sản phẩm.\""
],
"a": 3,
"e": "Executive summary: <b>kết quả bằng số → yếu tố thành công → bước tiếp theo</b>. 3 câu, đọc trong 30 giây. <br><span class=\"small muted\">🇬🇧 Mẫu câu tiếng Anh tương ứng: <i>Project Lotus met all quality targets: complaints fell 49% to 4.6 per 10k, warranty cost dropped to 3,900 USD/month, OTD reached 97% and all SLAs were met for 6 months. Key enablers were supplier change control and training compliance. Next phase: sustain via monthly KPI reviews and extend change control to all product lines.</i></span>",
"w": [
"Hứa hẹn quá mức.",
"Không có số liệu.",
"Nói về nỗ lực, không về kết quả.",
""
]
},
{
"q": "Sau khi dự án kết thúc, làm sao ngăn hiệu suất tụt trở lại?",
"o": [
"Ngừng đo các KPI chất lượng sau khi dự án đóng để đỡ tốn công, vì kết quả đã đạt và quy trình đã ổn định",
"Lên kế hoạch chạy lại đúng dự án đó vào năm sau để rà soát và cải thiện lại các chỉ số nếu chúng tụt xuống",
"Dựa vào kinh nghiệm và trí nhớ của đội dự án, vì họ đã hiểu rõ nguyên nhân và cách xử lý các vấn đề cũ",
"Giữ các KPI trong buổi xem xét của lãnh đạo định kỳ, duy trì SOP và kế hoạch kiểm soát (SDCA), và tiếp tục vận hành CAPA và đánh giá nội bộ"
],
"a": 3,
"e": "Đây là <b>SDCA</b> (Mô-đun 1): duy trì chuẩn bằng hệ thống, không phụ thuộc vào người.",
"w": [
"Mất khả năng phát hiện sớm.",
"Không bền vững.",
"Người sẽ thay đổi.",
""
]
},
{
"q": "Trình tự nào thể hiện đúng nhất toàn bộ vòng đời dự án trong khoá học này?",
"o": [
"Thiết kế quy trình &amp; tiêu chuẩn (ISO 9001, SIPOC, SOP, cổng chất lượng) → kiểm soát vận hành (IQC/IPQC/OQC, SPC) → phân tích &amp; phòng ngừa (8D, Xương cá, 5 Whys, Pareto, FMEA) → đo lường &amp; hành động (KPI, SLA, CAPA, 5W1H, RACI)",
"Kiểm tra thật kỹ sản phẩm cuối → hy vọng không có lỗi lọt ra → khi có khiếu nại thì tìm người đổ lỗi → sửa nhanh rồi lặp lại vòng đó cho dự án sau",
"Chỉ đo KPI vào cuối dự án (khiếu nại, OTD, chi phí bảo hành) → so với mục tiêu → báo cáo cho khách hàng, không cần thiết kế quy trình hay kiểm soát vận hành",
"Chỉ viết SOP và hướng dẫn công việc thật đầy đủ cho mọi công đoạn → đào tạo công nhân → tin rằng làm đúng SOP thì không cần đo lường hay cải tiến"
],
"a": 0,
"e": "Đây là toàn bộ \"bản đồ\" của kỹ năng <b>Quality &amp; Process Management</b>: từ khởi tạo dự án, vận hành, tới ra sản phẩm và lập Action Plan.",
"w": [
"",
"Không phải hệ thống.",
"Thiếu thiết kế và kiểm soát.",
"Thiếu đo lường và cải tiến."
]
},
{
"q": "Tư duy quan trọng nhất của một Quản lý Quy trình &amp; Chất lượng là gì?",
"o": [
"Nhanh chóng tìm ra người gây lỗi và xử lý nghiêm, để mọi người hiểu rằng sai sót sẽ bị truy cứu trách nhiệm",
"Hạn chế làm tài liệu và biểu mẫu tối đa, tập trung xử lý vấn đề trực tiếp tại chuyền cho nhanh",
"Luôn nói có với mọi yêu cầu của khách hàng, kể cả khi chưa chắc làm được, để giữ quan hệ và đơn hàng",
"Quản lý bằng dữ kiện và hệ thống: phòng ngừa thay vì kiểm tra, sửa nguyên nhân gốc ở cấp quy trình, và cải tiến liên tục"
],
"a": 3,
"e": "Tư duy cốt lõi: <b>dữ liệu + hệ thống + phòng ngừa + cải tiến liên tục</b>. Chúc mừng bạn đã hoàn thành lộ trình 4 mô-đun!",
"w": [
"Văn hoá đổ lỗi phá huỷ cải tiến.",
"Thiếu bằng chứng và chuẩn hoá.",
"Có thể dẫn tới cam kết không thực hiện được.",
""
]
}
]
}
];
/* Khung ghim phía trên câu hỏi: tình huống (Case) của từng bài */
LESSONS.forEach(L => { L.pins = [{key:'data', label:'📋 Case', html:L.caseStudy}]; });

/* Thuật ngữ Quality & Process Management: tự nạp vào Từ điển chung.
   (Bản giống hệt cũng có trong glossary.js → GLOSSARY_QA; nạp 2 lần không sao.) */
const QA_TERMS = {
"ISO 9001": {
"full": "ISO 9001 Quality Management Systems – Requirements",
"vi": "Tiêu chuẩn quốc tế về hệ thống quản lý chất lượng",
"note": "Chứng nhận HỆ THỐNG quản lý (QMS), không chứng nhận từng sản phẩm. Cấu trúc điều khoản 4–10 bám theo PDCA; chu kỳ chứng nhận 3 năm, có đánh giá giám sát hằng năm.",
"ex": "Client châu Âu yêu cầu nhà cung cấp nồi cơm điện có ISO 9001 với phạm vi \"Design and manufacture of household rice cookers\" trước khi ký hợp đồng.",
"cat": "Quy trình & Tiêu chuẩn"
},
"QMS": {
"full": "Quality Management System",
"vi": "Hệ thống quản lý chất lượng",
"note": "Toàn bộ chính sách, quy trình, hồ sơ, trách nhiệm giúp tổ chức quản lý chất lượng một cách hệ thống.",
"ex": "QMS của nhà máy gồm Quality Policy, 25 quy trình (SOP), biểu mẫu, chương trình đánh giá nội bộ và họp xem xét của lãnh đạo.",
"cat": "Quy trình & Tiêu chuẩn"
},
"QA": {
"full": "Quality Assurance",
"vi": "Đảm bảo chất lượng",
"note": "Hướng vào QUÁ TRÌNH và PHÒNG NGỪA: xây quy trình, đào tạo, kiểm soát đầu vào để lỗi không xảy ra.",
"ex": "Viết SOP lắp nắp có thông số lực siết và đào tạo công nhân là hoạt động QA.",
"cat": "Quy trình & Tiêu chuẩn"
},
"QC": {
"full": "Quality Control",
"vi": "Kiểm soát chất lượng",
"note": "Hướng vào SẢN PHẨM và PHÁT HIỆN: kiểm tra, đo, thử để lỗi không lọt ra ngoài. (Trong kỹ năng Data Analyst, QC là viết tắt của Quảng cáo.)",
"ex": "Nhân viên kiểm cuối chuyền lấy 80 mẫu theo AQL để quyết định nhận hay trả lô là hoạt động QC.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Quality Policy": {
"full": "Quality Policy",
"vi": "Chính sách chất lượng",
"note": "Tuyên bố định hướng và cam kết chất lượng do lãnh đạo cao nhất ban hành (ISO 9001 Clause 5).",
"ex": "\"LotusHome cam kết giao sản phẩm an toàn, đúng yêu cầu khách hàng và cải tiến liên tục\" – CEO ký, dán ở sảnh và phổ biến cho mọi nhân viên.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Quality Objective": {
"full": "Quality Objective",
"vi": "Mục tiêu chất lượng",
"note": "Mục tiêu đo được, có hạn, có người chịu trách nhiệm (ISO 9001 Clause 6.2).",
"ex": "Giảm tỉ lệ lỗi cuối chuyền từ 4,2% xuống 2,0% trước Q4 – owner: Production Manager.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Nonconformity": {
"full": "Nonconformity (NC)",
"vi": "Sự không phù hợp",
"note": "Không đáp ứng một yêu cầu. Trong audit chia thành Major (hệ thống hỏng) và Minor (sai sót đơn lẻ).",
"ex": "Thiếu hồ sơ hiệu chuẩn của 2 trên 40 thiết bị đo → Minor nonconformity.",
"cat": "Quy trình & Tiêu chuẩn"
},
"OFI": {
"full": "Opportunity for Improvement",
"vi": "Cơ hội cải tiến",
"note": "Gợi ý của auditor, không phải vi phạm, không bắt buộc xử lý nhưng nên cân nhắc.",
"ex": "\"Consider digitalizing the complaint log to improve trend analysis.\"",
"cat": "Quy trình & Tiêu chuẩn"
},
"Audit": {
"full": "Audit",
"vi": "Đánh giá",
"note": "Kiểm tra có hệ thống, độc lập. 1st party: nội bộ; 2nd party: khách hàng đánh giá nhà cung cấp; 3rd party: tổ chức chứng nhận.",
"ex": "Client châu Âu cử đoàn sang nhà máy đánh giá QMS trước khi ký hợp đồng = second-party audit.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Management Review": {
"full": "Management Review",
"vi": "Họp xem xét của lãnh đạo",
"note": "Cuộc họp định kỳ của lãnh đạo xem xét hiệu lực QMS: KPI, kết quả audit, CAPA, khiếu nại, rủi ro (ISO 9001 Clause 9.3).",
"ex": "Họp quý: CEO xem dashboard chất lượng, quyết định ngân sách 15.000 USD cho kế hoạch giảm khiếu nại.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Risk-based thinking": {
"full": "Risk-based thinking",
"vi": "Tư duy dựa trên rủi ro",
"note": "Nghĩ trước điều gì có thể sai (và cơ hội) để lên kế hoạch phòng ngừa, xuyên suốt ISO 9001.",
"ex": "Linh kiện chỉ có 1 nhà cung cấp → rủi ro đứt hàng → chuẩn bị nhà cung cấp thứ 2.",
"cat": "Quy trình & Tiêu chuẩn"
},
"PDCA": {
"full": "Plan – Do – Check – Act",
"vi": "Vòng cải tiến Kế hoạch – Thực hiện – Kiểm tra – Hành động",
"note": "Chu trình cải tiến liên tục (vòng Deming): đo baseline, thử nhỏ, so sánh kết quả, chuẩn hoá hoặc điều chỉnh.",
"ex": "Pilot đệm cao su ở ca A giảm trầy nắp từ 3,0% xuống 1,2% (Check) → cập nhật SOP cho cả 3 ca (Act).",
"cat": "Quy trình & Tiêu chuẩn"
},
"SDCA": {
"full": "Standardize – Do – Check – Act",
"vi": "Vòng duy trì chuẩn",
"note": "Giữ chuẩn mới ổn định sau cải tiến, như cái chặn giữ quả bóng không lăn ngược dốc.",
"ex": "Sau khi lắp đệm cao su, kiểm tra hằng tuần tỉ lệ trầy và việc tuân thủ WI để không quay lại thói quen cũ.",
"cat": "Quy trình & Tiêu chuẩn"
},
"DMAIC": {
"full": "Define – Measure – Analyze – Improve – Control",
"vi": "Chu trình cải tiến Six Sigma",
"note": "Phiên bản chi tiết của cải tiến cho vấn đề phức tạp, nhiều dữ liệu. Control tương ứng bước Act/chuẩn hoá của PDCA.",
"ex": "Dự án 6 tháng giảm biến động nhiệt độ nồi dùng DMAIC với phân tích thống kê sâu.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Kaizen": {
"full": "Kaizen (改善)",
"vi": "Cải tiến liên tục từng bước nhỏ",
"note": "Triết lý cải tiến nhỏ, liên tục, mọi người cùng tham gia. Mỗi Kaizen là một vòng PDCA nhỏ.",
"ex": "Công nhân đề xuất dời khay vít gần hơn 30 cm, tiết kiệm 2 giây mỗi sản phẩm.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Baseline": {
"full": "Baseline",
"vi": "Số liệu hiện trạng làm mốc so sánh",
"note": "Mức hiệu suất trước khi cải tiến, dùng để so sánh ở bước Check.",
"ex": "Tỉ lệ trầy nắp 8 tuần trước dự án = 3,0% là baseline.",
"cat": "Quy trình & Tiêu chuẩn"
},
"SIPOC": {
"full": "Suppliers – Inputs – Process – Outputs – Customers",
"vi": "Bảng mô tả quá trình tổng quan 5 cột",
"note": "Dùng đầu dự án để thống nhất phạm vi: ai cung cấp, đầu vào, 4–7 bước chính, đầu ra, ai nhận. Thường làm từ cột P trước.",
"ex": "Quy trình bảo hành: S = Khách, Kho linh kiện | I = Nồi lỗi, linh kiện | P = Tiếp nhận → Chẩn đoán → Sửa → Test → Trả | O = Nồi đã sửa | C = Khách, đại lý.",
"cat": "Quy trình & Tiêu chuẩn"
},
"CTQ": {
"full": "Critical to Quality",
"vi": "Yêu cầu then chốt về chất lượng",
"note": "Chuyển tiếng nói khách hàng thành yêu cầu đo được.",
"ex": "\"Trả máy trong 5 ngày làm việc và đạt test cách điện 1.500 V\" là CTQ của dịch vụ bảo hành.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Swimlane": {
"full": "Swimlane diagram",
"vi": "Sơ đồ quy trình theo làn bộ phận",
"note": "Chia sơ đồ thành làn theo bộ phận để thấy các điểm bàn giao (handoff), nơi hay chậm trễ.",
"ex": "Làn Kỹ thuật → Kho mất 4 ngày chờ linh kiện, lộ rõ trên swimlane.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Value-added": {
"full": "Value-added (VA) / Non-value-added (NVA)",
"vi": "Bước tạo giá trị và không tạo giá trị",
"note": "VA: thay đổi sản phẩm theo cách khách sẵn sàng trả tiền. NVA (chờ, di chuyển, kiểm tra lặp) là lãng phí.",
"ex": "Trong 12 ngày sửa chữa chỉ 1,5 ngày là VA (chẩn đoán + sửa), còn lại là chờ đợi.",
"cat": "Quy trình & Tiêu chuẩn"
},
"SOP": {
"full": "Standard Operating Procedure (trong dự án sản xuất đôi khi là Start of Production)",
"vi": "Quy trình thao tác chuẩn",
"note": "Tài liệu mô tả các bước của một quá trình, ai làm, khi nào, kèm tiêu chí. Gồm Purpose, Scope, Responsibilities, Procedure, Records, Revision history.",
"ex": "SOP-PRD-012 Rev 02 \"RC-500 Lid Assembly\", có số hiệu, phiên bản, người phê duyệt.",
"cat": "Quy trình & Tiêu chuẩn"
},
"WI": {
"full": "Work Instruction",
"vi": "Hướng dẫn công việc chi tiết",
"note": "Hướng dẫn \"How\" từng thao tác tại một vị trí, thường có hình OK/NG, chi tiết hơn SOP.",
"ex": "WI-L2-05: \"Siết 4 vít M3 theo hình chữ X tới 1,2 ± 0,1 N·m bằng tô vít lực TD-03\".",
"cat": "Quy trình & Tiêu chuẩn"
},
"Records": {
"full": "Records",
"vi": "Hồ sơ làm bằng chứng",
"note": "Biểu mẫu đã điền dữ liệu và ký, là bằng chứng khách quan; phải bảo vệ khỏi sửa đổi và lưu theo thời hạn.",
"ex": "Phiếu kiểm lô 2412 có chữ ký QC là record; phiếu trắng chưa điền là form.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Document Control": {
"full": "Document Control",
"vi": "Kiểm soát tài liệu",
"note": "Tài liệu được duyệt trước khi ban hành, có phiên bản, chỉ bản hiện hành có ở nơi làm việc, bản cũ bị thu hồi (ISO 9001 Clause 7.5).",
"ex": "Thu hồi SOP Rev 01 ở chuyền, dán Rev 02 và đào tạo ca đêm có ký nhận.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Quality Gate": {
"full": "Quality Gate / Stage Gate",
"vi": "Cổng kiểm soát chất lượng theo giai đoạn",
"note": "Điểm kiểm soát cuối mỗi giai đoạn dự án; chỉ đi tiếp khi đạt tiêu chí đã thống nhất. Kết quả: Go / No-Go / Conditional Go.",
"ex": "Gate G2 Pilot run: FPY 93,4% < 95% → Conditional Go, thay đồ gá trong 5 ngày rồi kiểm lại.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Acceptance Criteria": {
"full": "Acceptance Criteria",
"vi": "Tiêu chí nghiệm thu",
"note": "Điều kiện đo được, thống nhất trước, cho phép trả lời Pass/Fail rõ ràng. Hay viết dạng Given – When – Then.",
"ex": "\"Given 1,8 L nước 25 °C, when chạy chế độ Cook, then sôi trong ≤ 18 phút ở 5/5 mẫu.\"",
"cat": "Quy trình & Tiêu chuẩn"
},
"Conditional Go": {
"full": "Conditional Go",
"vi": "Cho đi tiếp có điều kiện",
"note": "Đi tiếp với rủi ro đã chấp nhận, kèm điều kiện, owner, hạn và cách kiểm chứng. Không áp dụng cho lỗi an toàn.",
"ex": "Cho sản xuất hàng loạt với điều kiện thay đồ gá mòn và đào tạo 100% công nhân trong 5 ngày.",
"cat": "Quy trình & Tiêu chuẩn"
},
"DoD": {
"full": "Definition of Done",
"vi": "Định nghĩa hoàn thành",
"note": "Danh sách điều kiện chung mọi hạng mục phải đạt; Acceptance Criteria thì riêng cho từng hạng mục.",
"ex": "DoD: đã test, đã cập nhật SOP, đã đào tạo, đã lưu hồ sơ.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Sign-off": {
"full": "Sign-off",
"vi": "Xác nhận nghiệm thu chính thức",
"note": "Phê duyệt bằng văn bản bởi người có thẩm quyền rằng sản phẩm/giai đoạn đạt tiêu chí; thường gắn với thanh toán.",
"ex": "Client ký biên bản nghiệm thu Pilot run sau khi xem đủ 6 tiêu chí.",
"cat": "Quy trình & Tiêu chuẩn"
},
"FPY": {
"full": "First Pass Yield",
"vi": "Tỉ lệ đạt ngay lần đầu",
"note": "Số sản phẩm đạt mọi kiểm tra ngay lần đầu, không cần làm lại ÷ tổng số.",
"ex": "500 sản phẩm, 467 đạt ngay → FPY = 93,4%; 33 phải sửa hoặc loại.",
"cat": "Quy trình & Tiêu chuẩn"
},
"Change Request": {
"full": "Change Request",
"vi": "Yêu cầu thay đổi",
"note": "Đề nghị thay đổi chính thức sau khi đã chốt (design freeze, SOP), được đánh giá tác động chi phí, tiến độ, chất lượng trước khi duyệt.",
"ex": "Client muốn thêm chế độ giữ ấm 24h sau Design Freeze → lập Change Request.",
"cat": "Quy trình & Tiêu chuẩn"
},
"IQC": {
"full": "Incoming Quality Control",
"vi": "Kiểm soát chất lượng đầu vào",
"note": "Kiểm nguyên vật liệu, linh kiện từ nhà cung cấp trước khi nhập kho/đưa vào sản xuất.",
"ex": "Lấy 125 nồi lõi từ lô 3.000 của Supplier A; 9 lỗi > Re 8 → trả cả lô.",
"cat": "Kiểm soát vận hành"
},
"IPQC": {
"full": "In-Process Quality Control",
"vi": "Kiểm soát chất lượng trong quá trình",
"note": "Kiểm trong lúc sản xuất: FAI đầu ca, tuần tra theo tần suất, giám sát thông số máy.",
"ex": "Mỗi giờ IPQC đo độ dày mâm nhiệt 5 mẫu và ghi lên control chart.",
"cat": "Kiểm soát vận hành"
},
"OQC": {
"full": "Outgoing Quality Control",
"vi": "Kiểm soát chất lượng xuất hàng",
"note": "Kiểm thành phẩm trước khi giao khách, thường lấy mẫu theo AQL.",
"ex": "Lô 1.200 nồi, lấy 80 mẫu, 2 lỗi minor ≤ Ac 7 → cho xuất.",
"cat": "Kiểm soát vận hành"
},
"FAI": {
"full": "First Article Inspection",
"vi": "Kiểm tra sản phẩm đầu tiên",
"note": "Kiểm toàn diện sản phẩm đầu tiên sau setup, đổi ca, đổi model, sửa khuôn; không đạt thì không chạy hàng loạt.",
"ex": "FAI đầu ca B: đường kính lệch 0,4 mm (dung sai ±0,2) → dừng, chỉnh máy ép, làm lại FAI.",
"cat": "Kiểm soát vận hành"
},
"AQL": {
"full": "Acceptance Quality Limit",
"vi": "Giới hạn chất lượng chấp nhận khi lấy mẫu",
"note": "Mức % lỗi tệ nhất vẫn chấp nhận được trong lấy mẫu theo ISO 2859-1. Thông lệ: Critical 0, Major 1.0–2.5, Minor 4.0. Tra bảng ra cỡ mẫu n, Ac, Re.",
"ex": "Lô 3.000, mức II → mã K, n = 125; AQL 2.5 → Ac 7, Re 8.",
"cat": "Kiểm soát vận hành"
},
"NCR": {
"full": "Nonconformance Report",
"vi": "Báo cáo sự không phù hợp",
"note": "Ghi nhận sản phẩm/quá trình không đạt: mô tả, số lượng, lô, cách cách ly, quyết định xử lý.",
"ex": "NCR-0412: 9/125 nồi lõi bong lớp chống dính, lô 3.000 cách ly chờ MRB quyết định.",
"cat": "Kiểm soát vận hành"
},
"MRB": {
"full": "Material Review Board",
"vi": "Hội đồng xem xét hàng không phù hợp",
"note": "Nhóm (chất lượng, kỹ thuật, sản xuất, mua hàng) quyết định xử lý: trả nhà cung cấp, sửa lại, dùng nguyên trạng (cần duyệt), huỷ.",
"ex": "MRB chọn trả lô nồi lõi cho Supplier A và yêu cầu phân loại 100% tại chỗ.",
"cat": "Kiểm soát vận hành"
},
"Use-as-is": {
"full": "Use-as-is (Deviation / Concession)",
"vi": "Dùng nguyên trạng, chấp nhận sai lệch",
"note": "Giao/dùng sản phẩm không đúng spec; cần phê duyệt chặt, có thể cần Client đồng ý; không bao giờ áp dụng cho lỗi an toàn.",
"ex": "Vỏ hộp lệch màu nhẹ, Client đồng ý bằng văn bản cho dùng nguyên trạng 500 hộp.",
"cat": "Kiểm soát vận hành"
},
"SCAR": {
"full": "Supplier Corrective Action Request",
"vi": "Yêu cầu nhà cung cấp hành động khắc phục",
"note": "Yêu cầu nhà cung cấp phân tích nguyên nhân (thường theo 8D) và khắc phục khi họ giao hàng lỗi.",
"ex": "Gửi SCAR cho Supplier A kèm hạn 10 ngày nộp báo cáo 8D; tăng kiểm IQC đến khi 3 lô liên tiếp đạt.",
"cat": "Kiểm soát vận hành"
},
"Calibration": {
"full": "Calibration",
"vi": "Hiệu chuẩn",
"note": "So sánh thiết bị đo với chuẩn tham chiếu đã biết giá trị, ghi sai lệch và hiệu chỉnh nếu cần (ISO 9001 Clause 7.1.5).",
"ex": "Thước cặp CAL-07 quá hạn hiệu chuẩn → dán nhãn \"Do not use\", gửi đi hiệu chuẩn.",
"cat": "Kiểm soát vận hành"
},
"Traceability": {
"full": "Metrological traceability",
"vi": "Liên kết chuẩn đo lường",
"note": "Chuỗi hiệu chuẩn không đứt từ thiết bị của bạn tới chuẩn quốc gia/quốc tế; lab nên đạt ISO/IEC 17025.",
"ex": "Chứng chỉ hiệu chuẩn của máy đo lực ghi rõ chuẩn tham chiếu truy xuất tới viện đo lường quốc gia.",
"cat": "Kiểm soát vận hành"
},
"ISO/IEC 17025": {
"full": "ISO/IEC 17025",
"vi": "Chuẩn năng lực phòng thử nghiệm & hiệu chuẩn",
"note": "Chứng nhận phòng lab có năng lực kỹ thuật và kết quả đo đáng tin, truy xuất được.",
"ex": "Chọn lab hiệu chuẩn có công nhận ISO/IEC 17025 để Client châu Âu chấp nhận kết quả.",
"cat": "Kiểm soát vận hành"
},
"OOT": {
"full": "Out of Tolerance",
"vi": "Thiết bị đo lệch ngoài dung sai",
"note": "Thiết bị đo bị phát hiện lệch quá dung sai khi hiệu chuẩn → phải đánh giá tác động lên sản phẩm đã đo từ lần đạt gần nhất.",
"ex": "Máy hi-pot lệch −8% (dung sai ±3%) → 12 lô đã test từ 05/07 bị nghi ngờ.",
"cat": "Kiểm soát vận hành"
},
"MSA": {
"full": "Measurement System Analysis",
"vi": "Phân tích hệ thống đo",
"note": "Đánh giá thiết bị + người + phương pháp đo có đủ tin cậy không, gồm bias, độ ổn định, Gage R&R.",
"ex": "Trước khi tính Cpk khe hở nắp, làm MSA để chắc chắn sai số đo nhỏ.",
"cat": "Kiểm soát vận hành"
},
"Gage R&R": {
"full": "Gage Repeatability & Reproducibility",
"vi": "Độ lặp lại và độ tái lập của phép đo",
"note": "Repeatability: cùng người đo lặp lại; Reproducibility: người khác nhau đo cùng mẫu. %GRR < 10% tốt, 10–30% tuỳ ứng dụng, > 30% không chấp nhận.",
"ex": "3 người đo 10 mẫu, %GRR = 35% → làm đồ gá cố định vị trí đo và đào tạo lại phương pháp.",
"cat": "Kiểm soát vận hành"
},
"Accuracy": {
"full": "Accuracy vs Precision",
"vi": "Độ chính xác và độ chụm",
"note": "Accuracy: trung bình gần giá trị thật (bias nhỏ). Precision: các lần đo gần nhau.",
"ex": "Đo chuẩn 10,00 mm được 10,21 / 10,22 / 10,21 → chụm nhưng không chính xác.",
"cat": "Kiểm soát vận hành"
},
"7 QC Tools": {
"full": "Seven Basic Quality Tools",
"vi": "Bộ 7 công cụ QC",
"note": "Check Sheet, Histogram, Pareto, Fishbone, Scatter, Control Chart, Stratification (hoặc Flowchart). Giải quyết phần lớn vấn đề chất lượng hằng ngày.",
"ex": "Tổ chuyền dùng Check Sheet thu thập lỗi, Pareto chọn lỗi lớn nhất, Fishbone tìm nguyên nhân.",
"cat": "Kiểm soát vận hành"
},
"Check Sheet": {
"full": "Check Sheet",
"vi": "Phiếu kiểm tra, thu thập dữ liệu",
"note": "Biểu mẫu ghi dữ liệu tại nguồn: tally (đếm), defect location (vị trí lỗi), checklist. Nên có sẵn cột ca, chuyền, ngày để phân tầng.",
"ex": "Phiếu ghi lỗi chuyền 3 theo ca A/B/C cho thấy ca đêm 1,6% so với 0,48% ca A.",
"cat": "Kiểm soát vận hành"
},
"Stratification": {
"full": "Stratification",
"vi": "Phân tầng dữ liệu",
"note": "Tách dữ liệu theo ca, máy, nhà cung cấp, model… để tìm nhóm khác biệt mà số tổng che giấu.",
"ex": "Tổng lỗi 0,87% nhưng phân tầng theo ca thấy ca C gấp 3 lần ca A.",
"cat": "Kiểm soát vận hành"
},
"Histogram": {
"full": "Histogram",
"vi": "Biểu đồ phân phối tần suất",
"note": "Chia dữ liệu đo thành các khoảng và đếm, cho thấy tâm, độ rộng, hình dạng (chuông, lệch, 2 đỉnh, cụt).",
"ex": "Histogram khe hở nắp có 2 đỉnh 1,38 và 1,62 mm → dữ liệu trộn từ 2 máy ép.",
"cat": "Kiểm soát vận hành"
},
"LSL": {
"full": "Lower Specification Limit",
"vi": "Giới hạn kỹ thuật dưới",
"note": "Giới hạn nhỏ nhất cho phép do khách hàng/thiết kế quy định (voice of the customer).",
"ex": "Khe hở nắp 1,50 ± 0,30 mm → LSL = 1,20 mm.",
"cat": "Kiểm soát vận hành"
},
"USL": {
"full": "Upper Specification Limit",
"vi": "Giới hạn kỹ thuật trên",
"note": "Giới hạn lớn nhất cho phép do khách hàng/thiết kế quy định.",
"ex": "Khe hở nắp 1,50 ± 0,30 mm → USL = 1,80 mm.",
"cat": "Kiểm soát vận hành"
},
"Cp": {
"full": "Process Capability index",
"vi": "Chỉ số năng lực quá trình, chưa xét vị trí tâm",
"note": "Cp = (USL − LSL) ÷ 6σ: so độ rộng dung sai với độ rộng biến động.",
"ex": "Dung sai 0,60 mm, σ = 0,05 → Cp = 0,60 ÷ 0,30 = 2,0.",
"cat": "Kiểm soát vận hành"
},
"Cpk": {
"full": "Process Capability index (adjusted for centering)",
"vi": "Chỉ số năng lực quá trình có xét vị trí tâm",
"note": "Cpk = min(USL − μ, μ − LSL) ÷ 3σ; luôn ≤ Cp. Thông lệ ≥ 1.33 là đạt (ô tô thường ≥ 1.67).",
"ex": "Line 2: μ = 1,68, σ = 0,05 → Cpk = 0,12 ÷ 0,15 = 0,8 dù Cp = 2,0 → cần chỉnh về tâm.",
"cat": "Kiểm soát vận hành"
},
"SPC": {
"full": "Statistical Process Control",
"vi": "Kiểm soát quá trình bằng thống kê",
"note": "Dùng control chart để theo dõi quá trình, phân biệt biến động thông thường và bất thường, phản ứng trước khi ra hàng lỗi.",
"ex": "Biểu đồ X̄–R độ dày mâm nhiệt cập nhật mỗi giờ tại chuyền.",
"cat": "Kiểm soát vận hành"
},
"Control Chart": {
"full": "Control Chart",
"vi": "Biểu đồ kiểm soát",
"note": "Vẽ dữ liệu theo thời gian với đường tâm CL và giới hạn kiểm soát UCL/LCL (± 3σ) tính từ dữ liệu quá trình. Loại: X̄–R, I-MR, p-chart, c-chart.",
"ex": "Điểm 3,08 mm vượt UCL 3,06 ngay sau khi nạp cuộn thép mới → tín hiệu special cause.",
"cat": "Kiểm soát vận hành"
},
"UCL": {
"full": "Upper Control Limit",
"vi": "Giới hạn kiểm soát trên",
"note": "Đường tâm + 3σ của đại lượng được vẽ; là \"tiếng nói của quá trình\", khác với USL.",
"ex": "X̄ chart độ dày: CL 3,00, UCL 3,06 mm, trong khi USL = 3,15 mm.",
"cat": "Kiểm soát vận hành"
},
"LCL": {
"full": "Lower Control Limit",
"vi": "Giới hạn kiểm soát dưới",
"note": "Đường tâm − 3σ của đại lượng được vẽ.",
"ex": "X̄ chart độ dày: LCL 2,94 mm.",
"cat": "Kiểm soát vận hành"
},
"Common cause": {
"full": "Common cause variation",
"vi": "Biến động do nguyên nhân thông thường",
"note": "Biến động ngẫu nhiên vốn có của hệ thống; muốn giảm phải thay đổi hệ thống (trách nhiệm của quản lý).",
"ex": "p-chart dao động 0,6–1,9% quanh 1,0%, không vi phạm quy tắc nào.",
"cat": "Kiểm soát vận hành"
},
"Special cause": {
"full": "Special (assignable) cause variation",
"vi": "Biến động do nguyên nhân đặc biệt",
"note": "Sự kiện bất thường xác định được (dao mòn, vật liệu lô mới); phải tìm và loại bỏ ngay.",
"ex": "8 điểm liên tiếp trên đường tâm sau khi đổi cuộn thép → special cause.",
"cat": "Kiểm soát vận hành"
},
"Tampering": {
"full": "Tampering / Over-adjustment",
"vi": "Chỉnh máy quá mức",
"note": "Điều chỉnh quá trình ổn định theo từng biến động ngẫu nhiên, làm biến động tăng thêm.",
"ex": "Trưởng ca muốn chỉnh máy vì p-chart lên 1,9% (vẫn dưới UCL 2,2%) → đó là tampering.",
"cat": "Kiểm soát vận hành"
},
"OCAP": {
"full": "Out-of-Control Action Plan",
"vi": "Kế hoạch phản ứng khi mất kiểm soát",
"note": "Quy định ai làm gì khi control chart có tín hiệu: dừng hay không, kiểm tra gì, cách ly hàng từ lúc nào, ghi nhận ở đâu.",
"ex": "Điểm vượt UCL → trưởng chuyền kiểm vật liệu, giữ hàng từ lần đo tốt gần nhất, báo QA trong 30 phút.",
"cat": "Kiểm soát vận hành"
},
"OTD": {
"full": "On-Time Delivery",
"vi": "Tỉ lệ giao hàng đúng hạn",
"note": "Số đơn/sản phẩm giao đúng hạn ÷ tổng; chịu ảnh hưởng trực tiếp từ FPY và sự cố chất lượng.",
"ex": "Tháng 10 OTD 94% < target 95% do phải làm lại một lô.",
"cat": "Kiểm soát vận hành"
},
"8D": {
"full": "Eight Disciplines problem solving",
"vi": "Phương pháp giải quyết vấn đề 8 bước",
"note": "D1 lập nhóm, D2 mô tả vấn đề, D3 khoanh vùng, D4 nguyên nhân gốc (xảy ra + lọt lưới), D5 chọn giải pháp, D6 triển khai & xác nhận, D7 phòng ngừa tái diễn, D8 ghi nhận nhóm.",
"ex": "Client yêu cầu báo cáo 8D cho lỗi E3: D3 trong 24h, D4–D5 trong 10 ngày, đóng trong 60 ngày.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"5W2H": {
"full": "What, Where, When, Who, Why, How, How many/much",
"vi": "Khung 7 câu hỏi mô tả vấn đề",
"note": "Dùng viết problem statement chỉ chứa sự việc đo được, không chứa nguyên nhân giả định.",
"ex": "\"Từ 3/11, 46/5.100 nồi RC-500 lô 2411–2414 (0,9%) bị trả về lỗi E3 sau 2–6 tuần, so với 0,1% các lô trước.\"",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Containment": {
"full": "Containment action",
"vi": "Hành động khoanh vùng",
"note": "Hành động tạm thời, ngay lập tức để chặn lỗi tới khách trong khi điều tra: hold hàng, kiểm 100%, sàng lọc tại kho khách.",
"ex": "Giữ 2.400 máy tại nhà máy và sàng lọc 1.800 máy ở kho Client.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Correction": {
"full": "Correction",
"vi": "Sửa chữa, xử lý hậu quả",
"note": "Xử lý sự việc đã xảy ra, không loại bỏ nguyên nhân.",
"ex": "Đổi 46 máy lỗi cho khách.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Corrective Action": {
"full": "Corrective Action",
"vi": "Hành động khắc phục",
"note": "Loại bỏ nguyên nhân gốc của vấn đề đã xảy ra để không tái diễn; phải xác minh hiệu quả.",
"ex": "Sửa quy trình duyệt nhà cung cấp để bắt buộc đánh giá chất lượng và điều khoản PCN.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Preventive Action": {
"full": "Preventive Action",
"vi": "Hành động phòng ngừa",
"note": "Loại bỏ nguyên nhân của vấn đề tiềm ẩn trước khi xảy ra, gồm nhân rộng bài học (horizontal deployment).",
"ex": "Áp dụng kiểm nhiệt độ ngắt fuse cho chuyền RC-300 trước khi chuyền này dùng nhà cung cấp mới.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Is/Is-Not": {
"full": "Is / Is-Not analysis",
"vi": "Phân tích Có / Không có",
"note": "So sánh nơi lỗi xuất hiện và không xuất hiện (sản phẩm, lô, thời gian, khu vực) để thu hẹp nguyên nhân.",
"ex": "Lỗi có ở lô 2411–2414 (fuse nhà cung cấp B), không có ở lô 2401–2410 và model RC-300.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Escape": {
"full": "Escape / Non-detection root cause",
"vi": "Nguyên nhân lọt lỗi",
"note": "Vì sao hệ thống kiểm soát không phát hiện lỗi trước khi tới khách; 8D yêu cầu tìm cả nguyên nhân xảy ra và nguyên nhân lọt lưới.",
"ex": "IQC chỉ kiểm ngoại quan fuse, không test nhiệt độ ngắt.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"RCA": {
"full": "Root Cause Analysis",
"vi": "Phân tích nguyên nhân gốc",
"note": "Quá trình tìm nguyên nhân sâu xa có thể hành động được ở cấp hệ thống, dùng Fishbone, 5 Whys, dữ liệu kiểm chứng.",
"ex": "RCA lỗi E3 dẫn tới quy trình duyệt nhà cung cấp, không dừng ở \"fuse hỏng\".",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Root Cause": {
"full": "Root Cause",
"vi": "Nguyên nhân gốc",
"note": "Nguyên nhân mà nếu loại bỏ thì vấn đề không tái diễn; thường nằm ở hệ thống/quy trình, hiếm khi chỉ là lỗi cá nhân.",
"ex": "Root cause: quy trình phê duyệt nhà cung cấp không yêu cầu đánh giá chất lượng cho linh kiện an toàn.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Fishbone": {
"full": "Fishbone / Ishikawa / Cause-and-Effect Diagram",
"vi": "Biểu đồ xương cá",
"note": "Đặt vấn đề ở đầu cá, các nhóm nguyên nhân (6M) là xương lớn. Chỉ liệt kê nguyên nhân tiềm năng, cần dữ liệu để kiểm chứng.",
"ex": "Xương Measurement: \"IQC không test nhiệt độ ngắt\"; xương Material: \"fuse nhà cung cấp B\".",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Ishikawa": {
"full": "Ishikawa diagram (Kaoru Ishikawa)",
"vi": "Biểu đồ Ishikawa, tên khác của Fishbone",
"note": "Đặt theo tên GS Kaoru Ishikawa, người phổ biến 7 QC Tools.",
"ex": "\"Let's run an Ishikawa session on the E3 issue tomorrow at 9:00.\"",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"6M": {
"full": "Man, Machine, Method, Material, Measurement, Mother Nature",
"vi": "6 nhóm nguyên nhân trong sản xuất",
"note": "Con người, Máy móc, Phương pháp, Vật liệu, Đo lường, Môi trường. Dịch vụ có thể dùng 4P/8P.",
"ex": "\"WI không ghi lực ép tối đa\" thuộc Method; \"bếp lạnh mùa đông\" thuộc Mother Nature.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"5 Whys": {
"full": "5 Whys",
"vi": "Kỹ thuật hỏi \"Tại sao\" 5 lần",
"note": "Hỏi Why liên tục tới nguyên nhân gốc hành động được; mỗi câu trả lời phải kiểm chứng; kiểm tra ngược bằng \"therefore\".",
"ex": "Fuse ngắt sớm → đổi hợp kim → không có PCN → không có Quality Agreement → quy trình duyệt nhà cung cấp chỉ xét giá.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Gemba": {
"full": "Gemba (現場)",
"vi": "Hiện trường thực tế",
"note": "Nơi công việc thực sự diễn ra. \"Go to Gemba\" để kiểm chứng bằng quan sát thay vì đoán trong phòng họp.",
"ex": "Đến nhà máy nhà cung cấp B mới phát hiện họ đổi hợp kim từ tháng 10.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Poka-yoke": {
"full": "Poka-yoke (ポカヨケ)",
"vi": "Cơ cấu chống sai",
"note": "Thiết bị/phương pháp ngăn lỗi xảy ra hoặc phát hiện ngay lập tức; mạnh hơn đào tạo hay nhắc nhở.",
"ex": "Kẹp dẫn dây nguồn chỉ cho đi dây đúng đường, tránh dây bị kẹp.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"PCN": {
"full": "Product/Process Change Notification",
"vi": "Thông báo thay đổi sản phẩm/quá trình",
"note": "Nhà cung cấp phải báo trước khi thay đổi vật liệu, quy trình, địa điểm; nên ghi trong Quality Agreement.",
"ex": "Nếu có điều khoản PCN, việc đổi hợp kim fuse đã được báo trước và kiểm tra.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Pareto": {
"full": "Pareto Chart / Pareto principle (80/20)",
"vi": "Biểu đồ Pareto, nguyên lý 80/20",
"note": "Xếp hạng vấn đề từ lớn tới nhỏ kèm đường tích luỹ; số ít nguyên nhân (vital few) gây phần lớn hậu quả. \"Other\" luôn để cuối.",
"ex": "Theo tần suất: bong chống dính, gãy bản lề, màn hình chiếm 75% claims; theo chi phí: E3 chiếm 38%.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Vital few": {
"full": "Vital few vs useful many",
"vi": "Số ít quan trọng",
"note": "Nhóm ít nguyên nhân/loại lỗi chiếm phần lớn tác động, cần tập trung nguồn lực.",
"ex": "2/6 loại lỗi chiếm gần 60% chi phí bảo hành.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"FMEA": {
"full": "Failure Mode and Effects Analysis",
"vi": "Phân tích dạng hỏng và tác động",
"note": "Nhận diện cách sản phẩm/quá trình có thể hỏng, hậu quả, nguyên nhân, kiểm soát hiện có; ưu tiên hành động bằng RPN hoặc Action Priority. DFMEA cho thiết kế, PFMEA cho quá trình.",
"ex": "Dòng \"Thermal fuse trips too early\" S7/O6/D8 được thêm vào PFMEA sau sự cố E3.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"RPN": {
"full": "Risk Priority Number",
"vi": "Chỉ số ưu tiên rủi ro",
"note": "RPN = Severity × Occurrence × Detection (1–1.000). Hạn chế: có thể đánh giá thấp rủi ro có Severity 9–10.",
"ex": "7 × 6 × 8 = 336; sau hành động 7 × 2 × 3 = 42.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Severity": {
"full": "Severity (S)",
"vi": "Mức nghiêm trọng",
"note": "Mức độ hậu quả với khách hàng (1–10); 9–10 là an toàn/pháp lý. Chỉ giảm được bằng thay đổi thiết kế.",
"ex": "Fuse không ngắt → nguy cơ cháy → S = 10.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Occurrence": {
"full": "Occurrence (O)",
"vi": "Khả năng xảy ra",
"note": "Khả năng nguyên nhân xảy ra (1–10); giảm bằng loại bỏ/giảm nguyên nhân.",
"ex": "Có điều khoản PCN và audit nhà cung cấp → O giảm từ 6 xuống 2.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Detection": {
"full": "Detection (D)",
"vi": "Khả năng phát hiện",
"note": "Khả năng kiểm soát hiện có phát hiện lỗi trước khi tới khách (1–10); 10 = gần như không phát hiện được.",
"ex": "Thêm test nhiệt độ ngắt tại IQC → D giảm từ 8 xuống 3.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Action Priority": {
"full": "Action Priority (AP) – AIAG-VDA FMEA",
"vi": "Mức ưu tiên hành động",
"note": "Thay RPN bằng bảng xét Severity trước, rồi Occurrence, rồi Detection, cho kết quả High / Medium / Low.",
"ex": "S10/O2/D4 có RPN chỉ 80 nhưng AP = High vì nguy cơ cháy.",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"Control Plan": {
"full": "Control Plan",
"vi": "Kế hoạch kiểm soát",
"note": "Tài liệu mô tả cách kiểm soát các đặc tính trên chuyền: kiểm gì, phương pháp, tần suất, cỡ mẫu, kế hoạch phản ứng; đi sau PFMEA.",
"ex": "Control Plan thêm dòng: \"Fuse trip temperature – 5 mẫu/lô tại IQC – reaction: hold lô, báo SQE\".",
"cat": "Phân tích nguyên nhân & Rủi ro"
},
"KPI": {
"full": "Key Performance Indicator",
"vi": "Chỉ số đo lường hiệu quả chính",
"note": "Số ít chỉ số quan trọng nhất cho biết mục tiêu có đạt không; cần công thức, nguồn dữ liệu, tần suất, owner, baseline, target.",
"ex": "Complaints per 10.000 units: baseline 9,0, target ≤ 5,0 trước 30/06, owner: Quality Lead.",
"cat": "Hiệu suất & Hành động"
},
"Leading KPI": {
"full": "Leading Indicator",
"vi": "Chỉ số sớm, báo trước kết quả",
"note": "Đo hoạt động/điều kiện dự báo kết quả tương lai, có thể tác động ngay.",
"ex": "% nhà cung cấp được đánh giá trước đơn hàng đầu tiên; % công nhân được đào tạo SOP hiện hành.",
"cat": "Hiệu suất & Hành động"
},
"Lagging KPI": {
"full": "Lagging Indicator",
"vi": "Chỉ số kết quả, đi sau",
"note": "Đo kết quả đã xảy ra, khó thay đổi ngay.",
"ex": "Chi phí bảo hành tháng 11: 7.240 USD; số khiếu nại trên 10.000 sản phẩm.",
"cat": "Hiệu suất & Hành động"
},
"COPQ": {
"full": "Cost of Poor Quality",
"vi": "Chi phí chất lượng kém",
"note": "Chi phí do lỗi gây ra: Internal failure (phế phẩm, làm lại) + External failure (bảo hành, đổi trả). Mô hình PAF còn có Prevention và Appraisal.",
"ex": "Bảo hành 7.240 USD/tháng là external failure cost; audit nhà cung cấp là prevention cost.",
"cat": "Hiệu suất & Hành động"
},
"RAG": {
"full": "Red – Amber – Green",
"vi": "Trạng thái Đỏ – Vàng – Xanh",
"note": "Mã màu trạng thái KPI hoặc hành động với ngưỡng định nghĩa trước.",
"ex": "Complaints ≤ 5,0 Green; 5,1–6,0 Amber; > 6,0 Red.",
"cat": "Hiệu suất & Hành động"
},
"Goodhart's law": {
"full": "Goodhart's law",
"vi": "Định luật Goodhart",
"note": "Khi một chỉ số trở thành mục tiêu, người ta có xu hướng \"làm đẹp số\" thay vì cải thiện thật.",
"ex": "KPI \"càng ít NCR càng tốt\" khiến nhân viên ngại ghi NCR.",
"cat": "Hiệu suất & Hành động"
},
"SLA": {
"full": "Service Level Agreement",
"vi": "Cam kết mức dịch vụ",
"note": "Cam kết chính thức với khách về mức dịch vụ đo được (thời gian phản hồi, xử lý, uptime), kèm hậu quả khi vi phạm.",
"ex": "95% ticket sửa chữa tiêu chuẩn hoàn tất trong 7 ngày làm việc; vi phạm → service credit 2% phí tháng.",
"cat": "Hiệu suất & Hành động"
},
"SLO": {
"full": "Service Level Objective",
"vi": "Mục tiêu mức dịch vụ nội bộ",
"note": "Mục tiêu nội bộ cho chỉ số dịch vụ, thường chặt hơn SLA để có vùng đệm.",
"ex": "SLA 95% nhưng SLO nội bộ 97%.",
"cat": "Hiệu suất & Hành động"
},
"SLI": {
"full": "Service Level Indicator",
"vi": "Chỉ số đo mức dịch vụ thực tế",
"note": "Giá trị đo thực tế dùng để đối chiếu với SLO/SLA.",
"ex": "Tháng 11: 340/358 ticket đúng hạn = 94,97%.",
"cat": "Hiệu suất & Hành động"
},
"OLA": {
"full": "Operational Level Agreement",
"vi": "Thoả thuận mức vận hành nội bộ",
"note": "Cam kết giữa các bộ phận nội bộ để cùng đạt SLA với khách.",
"ex": "Kho cam kết giao linh kiện cho kỹ thuật trong 1 ngày; thực tế 3,5 ngày làm vỡ SLA.",
"cat": "Hiệu suất & Hành động"
},
"FCR": {
"full": "First Contact Resolution",
"vi": "Tỉ lệ giải quyết ngay lần liên hệ đầu",
"note": "Phần trăm yêu cầu được giải quyết trong lần liên hệ đầu tiên, không cần liên hệ lại.",
"ex": "Hotline FCR 74% so với cam kết ≥ 70%.",
"cat": "Hiệu suất & Hành động"
},
"Service Credit": {
"full": "Service Credit / Penalty",
"vi": "Khoản bồi hoàn khi vi phạm SLA",
"note": "Giảm phí hoặc bồi thường theo hợp đồng khi không đạt SLA.",
"ex": "2 SLA vi phạm × 2% × 50.000 USD = 2.000 USD.",
"cat": "Hiệu suất & Hành động"
},
"Escalation": {
"full": "Escalation",
"vi": "Báo lên cấp trên",
"note": "Đưa vấn đề lên cấp cao hơn theo quy tắc định trước (thời gian, mức độ) để có quyết định/nguồn lực kịp thời.",
"ex": "Ticket chưa xử lý khi đã trôi 75% thời gian SLA → báo Team Lead; 90% → Service Manager.",
"cat": "Hiệu suất & Hành động"
},
"CAPA": {
"full": "Corrective And Preventive Action",
"vi": "Hành động khắc phục và phòng ngừa",
"note": "Hệ thống quản lý hành động: ghi nhận → khoanh vùng → tìm nguyên nhân gốc → kế hoạch → thực hiện → xác minh hiệu quả → đóng. Chỉ đóng khi đã chứng minh hiệu quả.",
"ex": "C-031: sửa quy trình duyệt nhà cung cấp; đóng sau khi E3 về ≤ 0,1% trong 3 tháng.",
"cat": "Hiệu suất & Hành động"
},
"Effectiveness Check": {
"full": "Effectiveness Check / Verification",
"vi": "Xác minh hiệu quả",
"note": "Dùng dữ liệu chứng minh hành động đã ngăn vấn đề tái diễn trong khoảng thời gian định trước.",
"ex": "3 lô fuse tiếp theo đạt test nhiệt độ ngắt và tỉ lệ E3 thị trường về 0,1%.",
"cat": "Hiệu suất & Hành động"
},
"5W1H": {
"full": "What, Why, Where, When, Who, How",
"vi": "Khung kế hoạch hành động 6 câu hỏi",
"note": "Biến ý tưởng thành hành động cụ thể: việc gì, vì sao, ở đâu, khi nào, ai (một người), làm thế nào. 5W2H thêm How much (chi phí).",
"ex": "\"Audit 8 nhà cung cấp linh kiện an toàn theo checklist QA-F-21 – Ms. Lan – hạn 28/02 – để giảm rủi ro thay đổi không kiểm soát.\"",
"cat": "Hiệu suất & Hành động"
},
"Action Plan": {
"full": "Action Plan",
"vi": "Kế hoạch hành động",
"note": "Danh sách hành động có deliverable, owner, hạn, phương pháp, chi phí, trạng thái RAG và KPI kỳ vọng; review định kỳ.",
"ex": "Kế hoạch 6 hành động giảm khiếu nại từ 9,0 xuống ≤ 5,0/10k trước 30/06, ngân sách 13.500 USD.",
"cat": "Hiệu suất & Hành động"
},
"RACI": {
"full": "Responsible – Accountable – Consulted – Informed",
"vi": "Ma trận phân vai trách nhiệm",
"note": "R: người làm; A: người chịu trách nhiệm cuối (chỉ một người); C: được hỏi ý kiến trước; I: được thông báo sau.",
"ex": "Approve change: SQE = R, Quality Lead = A, Purchasing và Plant Manager = C, Client = C.",
"cat": "Hiệu suất & Hành động"
},
"Lessons Learned": {
"full": "Lessons Learned",
"vi": "Bài học kinh nghiệm",
"note": "Ghi nhận điều làm tốt/chưa tốt và chuẩn hoá vào quy trình, FMEA, mẫu biểu cho dự án sau.",
"ex": "Mọi thay đổi vật liệu linh kiện an toàn phải có PCN, đánh giá rủi ro và test trước khi dùng.",
"cat": "Hiệu suất & Hành động"
}
};
const QA_ALIAS = {
"Quality Gates": "Quality Gate",
"quality gate": "Quality Gate",
"quality gates": "Quality Gate",
"Stage Gate": "Quality Gate",
"acceptance criteria": "Acceptance Criteria",
"Acceptance criteria": "Acceptance Criteria",
"Check sheet": "Check Sheet",
"check sheet": "Check Sheet",
"Check Sheets": "Check Sheet",
"check sheets": "Check Sheet",
"Control chart": "Control Chart",
"control chart": "Control Chart",
"Control Charts": "Control Chart",
"control charts": "Control Chart",
"calibration": "Calibration",
"effectiveness check": "Effectiveness Check",
"Effectiveness check": "Effectiveness Check",
"containment": "Containment",
"Root cause": "Root Cause",
"root cause": "Root Cause",
"root causes": "Root Cause",
"corrective action": "Corrective Action",
"Corrective action": "Corrective Action",
"corrective actions": "Corrective Action",
"preventive action": "Preventive Action",
"Preventive action": "Preventive Action",
"leading KPI": "Leading KPI",
"leading KPIs": "Leading KPI",
"Leading KPIs": "Leading KPI",
"leading indicators": "Leading KPI",
"Leading indicators": "Leading KPI",
"lagging KPI": "Lagging KPI",
"lagging KPIs": "Lagging KPI",
"Lagging KPIs": "Lagging KPI",
"lagging indicators": "Lagging KPI",
"Lagging indicators": "Lagging KPI",
"nonconformity": "Nonconformity",
"nonconformities": "Nonconformity",
"sign-off": "Sign-off",
"poka-yoke": "Poka-yoke",
"stratification": "Stratification",
"tampering": "Tampering",
"Ishikawa diagram": "Ishikawa",
"fishbone": "Fishbone",
"Pareto Chart": "Pareto",
"Pareto chart": "Pareto",
"common cause": "Common cause",
"special cause": "Special cause",
"Special-cause": "Special cause",
"special-cause": "Special cause",
"Work Instruction": "WI",
"Work Instructions": "WI",
"baseline": "Baseline",
"action plan": "Action Plan",
"lessons learned": "Lessons Learned",
"Lessons learned": "Lessons Learned",
"service credit": "Service Credit",
"Service credits": "Service Credit",
"service credits": "Service Credit",
"escalation": "Escalation",
"Gage R&amp;R": "Gage R&R",
"Value-added (VA)": "Value-added",
"DFMEA": "FMEA",
"PFMEA": "FMEA",
"Action Priority (AP)": "Action Priority"
};
if (typeof GLOSSARY_QA !== 'undefined') Object.assign(GLOSSARY_QA, QA_TERMS);
if (typeof GLOSSARY_ALIAS !== 'undefined') Object.keys(QA_ALIAS).forEach(k => { if (!GLOSSARY_ALIAS[k]) GLOSSARY_ALIAS[k] = QA_ALIAS[k]; });

window.SKILLS = window.SKILLS || {};
window.SKILLS.qa = {
  id:'qa', name:'Quality & Process Management', tagName:'Quality & Process',
  vi:'Quản lý Quy trình, Chất lượng & Hiệu suất Dự án', logo:'QP', icon:'🏭', color:'#a78bfa',
  tagline:'Chuẩn ISO 9001, PDCA, SIPOC, SOP, 7 QC Tools, Fishbone, 5 Whys, FMEA, KPI/SLA, CAPA, 5W1H và RACI: từ khởi tạo dự án, vận hành đến ra sản phẩm và lập Action Plan.',
  modules:MODULES, lessons:LESSONS, charts:null, viz:{}, sqlSeed:null, sqlNames:[]
};
})();
