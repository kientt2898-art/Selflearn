/* =========================================================
   DỮ LIỆU KỸ NĂNG: QUALITY & PROCESS MANAGEMENT
   (Quản lý Quy trình, Chất lượng & Hiệu suất Dự án)
   4 mô-đun · 20 bài · 400 câu tình huống + 95 câu ôn bài trước
   Câu hỏi & đáp án: tiếng Anh chuyên ngành · Giải thích: tiếng Việt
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
"q": "The European client asks: \"Is your company ISO 9001 certified?\" What does ISO 9001 certify?",
"o": [
"That the product meets EU electrical safety law",
"That every RC-500 rice cooker is defect-free",
"That the organization operates a Quality Management System meeting the standard's requirements",
"That the factory uses the latest automation technology"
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
"q": "Currently LotusHome only inspects products at the end of the line. Which statement best describes this situation?",
"o": [
"The company has strong Quality Assurance",
"The company has no quality activities at all",
"The company relies on Quality Control (detection) and lacks Quality Assurance (prevention)",
"End-of-line inspection is the core requirement of ISO 9001"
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
"q": "Your plant manager says: \"QA and QC are the same thing.\" What is the most accurate reply in a management meeting?",
"o": [
"\"Yes, both mean inspecting finished goods.\"",
"\"QA is process-oriented and preventive; QC is product-oriented and detective.\"",
"\"QC is done by management; QA is done by operators.\"",
"\"QA is only needed for software projects.\""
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
"q": "Which ISO 9001 principle is violated when each shift \"does it their own way\" with no defined sequence of steps?",
"o": [
"Customer focus",
"Relationship management",
"Leadership",
"Process approach"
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
"q": "The CEO wants to decide which product line to improve first \"based on gut feeling\". Which principle should you remind him of?",
"o": [
"Evidence-based decision making",
"Engagement of people",
"Improvement",
"Process approach"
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
"q": "Which ISO 9001 clause covers internal audits and management review?",
"o": [
"Clause 6 – Planning",
"Clause 8 – Operation",
"Clause 10 – Improvement",
"Clause 9 – Performance evaluation"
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
"q": "The clauses of ISO 9001 map to the PDCA cycle. Which mapping is correct?",
"o": [
"Plan = Clauses 4–6, Do = 7–8, Check = 9, Act = 10",
"Plan = Clause 8, Check = Clause 7",
"Plan = Clause 9, Do = Clause 10",
"ISO 9001 does not relate to PDCA"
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
"q": "LotusHome has no Quality Policy. Who is responsible for establishing it according to ISO 9001?",
"o": [
"Top management",
"The external certification body",
"The QC inspectors",
"The client"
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
"q": "During the certification audit, the auditor finds that the calibration records for 2 of 40 gauges are missing. How is this most likely classified?",
"o": [
"Minor nonconformity",
"Major nonconformity",
"Observation only, no action needed",
"Automatic certificate cancellation"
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
"q": "The client's quality team plans to visit your plant to evaluate your QMS before signing. What type of audit is this?",
"o": [
"Second-party audit",
"First-party audit",
"Third-party audit",
"Compliance audit by the government"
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
"q": "Which of the following is a well-written Quality Objective?",
"o": [
"\"Improve quality.\"",
"\"Be the best rice cooker brand in the world.\"",
"\"Inspect more products every day.\"",
"\"Reduce the end-of-line defect rate from 4.2% to 2.0% by Q4.\""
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
"q": "What does \"risk-based thinking\" mean in ISO 9001?",
"o": [
"Avoiding all risky projects",
"Hiring a risk manager for every department",
"Buying insurance for all products",
"Identifying what could go wrong (and opportunities) in advance and planning actions to address them"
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
"q": "An operator asks: \"Why do we need to keep records of every inspection?\" What is the best answer?",
"o": [
"\"Records are objective evidence that the process was performed and results met requirements.\"",
"\"Because auditors like paperwork.\"",
"\"Records are only needed if a customer complains.\"",
"\"ISO 9001 requires every document to be on paper.\""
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
"q": "A minor customer complaint about a scratched lid is received. In QMS terms, the scratched lid is a:",
"o": [
"Risk",
"Nonconformity",
"Opportunity for improvement",
"Quality objective"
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
"q": "Which interested party is NOT typically considered when defining the context of LotusHome's QMS?",
"o": [
"Customers and end users",
"A competitor's internal staff party schedule",
"Regulators on electrical safety",
"Suppliers of heating plates"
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
"q": "The certificate is issued. How does the certification body ensure the QMS remains effective over the 3-year cycle?",
"o": [
"It does nothing until renewal",
"By conducting periodic surveillance audits, typically annually",
"By requiring monthly reports from the CEO",
"By installing cameras in the factory"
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
"q": "Your team sees ISO 9001 as \"extra paperwork\". Which approach best increases engagement?",
"o": [
"Threaten penalties for anyone who skips documentation",
"Let the consultant write everything alone",
"Involve operators in mapping their own processes and show how data reduces rework",
"Postpone ISO until the team is more motivated"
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
"q": "Which document best describes the scope of LotusHome's QMS?",
"o": [
"\"We do quality.\"",
"\"Design, manufacture and after-sales service of household rice cookers at the Binh Duong plant.\"",
"\"All products of all companies in Vietnam.\"",
"\"Only the finance department.\""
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
"q": "After the audit, the auditor writes: \"Consider digitalizing the complaint log to improve trend analysis.\" This is a(n):",
"o": [
"Major nonconformity",
"Minor nonconformity",
"Opportunity for improvement (OFI)",
"Customer complaint"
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
"q": "Which sentence is the most professional way to report audit results to the client?",
"o": [
"\"We were recommended for certification with 0 major and 2 minor nonconformities; corrective actions will be closed by 30 June.\"",
"\"We passed, no problem at all.\"",
"\"The auditor was strict, but we argued and won.\"",
"\"Some issues were found, details are confidential.\""
],
"a": 0,
"e": "Báo cáo cho Client nên <b>có số liệu, minh bạch và kèm cam kết hành động</b>: số lỗi theo loại + hạn đóng hành động khắc phục. Đây là văn phong chuẩn khi làm việc với Management quốc tế.",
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
"html": "<p><b>DMAIC</b> (Define – Measure – Analyze – Improve – Control) là phiên bản chi tiết của Six Sigma cho các dự án lớn, nhiều dữ liệu. Có thể ánh xạ: Define + Measure + Analyze ≈ Plan; Improve ≈ Do + Check; Control ≈ Act.</p>\n<p>Dự án nhỏ, cần nhanh → PDCA. Vấn đề phức tạp, biến động lớn → DMAIC.</p>\n"
}
],
"caseStudy": "<p><b>Case: Line 2 – Lid scratches.</b> Tỉ lệ nắp nồi RC-500 bị trầy xước ở chuyền 2 cao bất thường. Bạn thu thập dữ liệu 8 tuần:</p>\n<div class=\"tbl-wrap\"><table>\n<tr><th>Giai đoạn</th><th class=\"num\">Sản lượng</th><th class=\"num\">Nắp trầy</th><th class=\"num\">Tỉ lệ</th></tr>\n<tr><td>Tuần 1–8 (baseline)</td><td class=\"num\">40.000</td><td class=\"num\">1.200</td><td class=\"num\">3,0%</td></tr>\n<tr><td>Pilot đệm cao su (tuần 9–10, chỉ ca A)</td><td class=\"num\">5.000</td><td class=\"num\">60</td><td class=\"num\">1,2%</td></tr>\n<tr><td>Ca B, C cùng tuần 9–10 (chưa áp dụng)</td><td class=\"num\">10.000</td><td class=\"num\">290</td><td class=\"num\">2,9%</td></tr>\n</table></div>\n<p class=\"small muted\">Nguyên nhân giả định: nắp va vào khung thép khi đặt lên băng tải. Target: ≤ 1,5% trước cuối quý.</p>\n",
"recap": [
{
"q": "(Recap) What does ISO 9001 certify?",
"o": [
"Each individual product is defect-free",
"An organization's Quality Management System",
"The company's financial health",
"Electrical safety of products"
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
"q": "(Recap) \"Product-oriented and detective\" describes:",
"o": [
"Quality Assurance",
"Quality Control",
"Quality Policy",
"Internal audit"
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
"q": "(Recap) The client auditing your factory before signing is a:",
"o": [
"First-party audit",
"Second-party audit",
"Third-party audit",
"Management review"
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
"q": "(Recap) Which is a measurable Quality Objective?",
"o": [
"\"Do our best on quality.\"",
"\"Customers should be happy.\"",
"\"Cut complaints from 38 to 20 per quarter by December.\"",
"\"Train staff sometimes.\""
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
"q": "(Recap) A single missing record in an otherwise working system is usually a:",
"o": [
"Major nonconformity",
"Minor nonconformity",
"Opportunity for improvement",
"Certification refusal"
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
"q": "In which PDCA phase do you measure the baseline (3.0% scratch rate) and set the target (≤1.5%)?",
"o": [
"Do",
"Plan",
"Check",
"Act"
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
"q": "Installing rubber pads on Line 2 only for shift A during weeks 9–10 belongs to which phase?",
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
"q": "Comparing shift A (1.2%) with shifts B/C (2.9%) and the baseline (3.0%) is the:",
"o": [
"Plan phase",
"Do phase",
"Check phase",
"Act phase"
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
"q": "Why is the shifts B/C data (2.9%) during weeks 9–10 so valuable?",
"o": [
"It acts as a control group, showing the improvement is caused by the pads rather than other changes that week",
"It proves shifts B and C are lazy",
"It should be deleted because it is not part of the pilot",
"It means the target is impossible"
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
"q": "The pilot met the target (1.2% ≤ 1.5%). What should happen in the Act phase?",
"o": [
"Stop monitoring because the problem is solved",
"Run the same pilot again for another 2 months",
"Standardize: update the SOP, train all shifts, roll out the pads to every line, and keep monitoring",
"Reward shift A and keep the solution only there"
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
"q": "If the pilot had shown no improvement (still 3.0%), what is the correct PDCA response?",
"o": [
"Act by revisiting the root cause hypothesis and start a new Plan with a different countermeasure",
"Roll out anyway since money was spent",
"Declare PDCA a failure and stop",
"Hide the results from management"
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
"q": "Which statement best expresses the purpose of PDCA to a manager?",
"o": [
"\"It is a one-time project management template.\"",
"\"It is a repeatable loop for testing improvements on a small scale before standardizing them.\"",
"\"It is a tool to assign blame for defects.\"",
"\"It is only used in Japanese companies.\""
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
"q": "The plant manager wants to skip the pilot and install pads on all 6 lines tomorrow. What is the main risk?",
"o": [
"None, faster is always better",
"The ISO certificate will be cancelled",
"Operators will be too happy",
"If the countermeasure fails or causes side effects, the cost and disruption are multiplied across all lines, and there is no comparison group"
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
"q": "What is \"Kaizen\"?",
"o": [
"Continuous, incremental improvement involving everyone",
"A large, expensive transformation project",
"A Japanese inspection standard",
"A type of control chart"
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
"q": "After the improvement is standardized, which cycle keeps the new standard stable?",
"o": [
"DMAIC",
"SDCA (Standardize – Do – Check – Act)",
"SIPOC",
"RACI"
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
"q": "Which DMAIC phase is closest to PDCA's \"Act\" (standardize and sustain)?",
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
"q": "For a quick, small problem like lid scratches on one line, which approach is usually more practical?",
"o": [
"Replacing the whole production line",
"A full 6-month DMAIC Six Sigma project",
"Waiting for the annual management review",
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
"q": "Calculate the improvement: from a 3.0% baseline to 1.2%, what is the relative reduction?",
"o": [
"1.8%",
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
"q": "Which is the best \"Check\" question to ask after the pilot?",
"o": [
"\"Did operators like the pads?\"",
"\"Did the scratch rate meet the target, and did the pads cause any side effects such as slower cycle time?\"",
"\"Who suggested the idea?\"",
"\"How much did the pads cost per piece?\""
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
"q": "In the Plan phase, which item is missing from this plan: \"Problem: lid scratches. Countermeasure: rubber pads. Owner: Line 2 leader.\"",
"o": [
"An owner",
"A countermeasure",
"A baseline, a measurable target and a timeline",
"A logo"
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
"q": "Where does PDCA appear in ISO 9001?",
"o": [
"Only in Clause 8",
"It is not mentioned",
"It underpins the whole structure: Plan (4–6), Do (7–8), Check (9), Act (10)",
"Only in the annex for software companies"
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
"q": "The rubber pads reduced scratches but new data shows lids now occasionally tilt. What should you do?",
"o": [
"Ignore it, the target was met",
"Remove the pads immediately and go back to 3.0%",
"Treat it as a new problem: run a new PDCA loop to adjust the pad design",
"Blame the pad supplier publicly"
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
"q": "Which English phrase best announces a successful Check result to the client?",
"o": [
"\"We think it is better now.\"",
"\"The pilot reduced the scratch rate from 3.0% to 1.2% against a 1.5% target; we will standardize it across all shifts by week 12.\"",
"\"Shift A worked harder.\"",
"\"We fixed it forever.\""
],
"a": 1,
"e": "Báo cáo chuẩn có: <b>baseline → result → target → next step + deadline</b>. Đây là mẫu câu nên dùng cho mọi báo cáo cải tiến.",
"w": [
"Thiếu số liệu, thiếu tự tin.",
"",
"Quy kết cho con người, không phải quá trình.",
"Hứa hẹn không có cơ sở."
]
},
{
"q": "Who should be involved in the PDCA for Line 2?",
"o": [
"A cross-functional team: line operators, line leader, maintenance and quality",
"Only top management",
"Only the Quality Lead",
"Only the client"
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
"q": "What is the biggest benefit of running many small PDCA cycles rather than one big change per year?",
"o": [
"No need for data",
"Fewer meetings",
"Faster learning with lower risk, and improvements accumulate continuously",
"Auditors prefer fewer changes"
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
"q": "(Recap) In which PDCA phase do you run a small pilot?",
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
"q": "(Recap) The pilot met the target. The Act phase should:",
"o": [
"Stop measuring",
"Standardize the solution, update SOPs and train everyone",
"Repeat the pilot indefinitely",
"Cancel the project"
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
"q": "(Recap) From 5.0% to 2.0% defects, the relative reduction is:",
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
"q": "(Recap) Which cycle keeps a new standard stable?",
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
"q": "(Recap) \"Kaizen\" means:",
"o": [
"Small, continuous improvement by everyone",
"A one-time big change",
"A safety regulation",
"An audit type"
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
"q": "In a SIPOC for the warranty repair process, the \"Parts Warehouse\" belongs in which column?",
"o": [
"Suppliers",
"Inputs",
"Process",
"Customers"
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
"q": "Which item is an Output of the warranty repair process?",
"o": [
"Faulty rice cooker received from customer",
"A repaired and safety-tested rice cooker returned to the customer",
"Spare parts",
"The technician"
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
"q": "How many high-level steps should the \"P\" column of a SIPOC typically contain?",
"o": [
"About 4 to 7",
"1",
"25 to 30",
"As many as possible"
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
"q": "Why is SIPOC usually created at the start of an improvement project?",
"o": [
"To calculate the project budget",
"To assign blame for delays",
"To replace the SOP",
"To align stakeholders on scope: where the process starts and ends, and who supplies and receives"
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
"q": "Which recommended order is commonly used to build a SIPOC?",
"o": [
"Start with Process, then Outputs and Customers, then Inputs and Suppliers",
"S → I → P → O → C strictly left to right",
"Customers only",
"Random order"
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
"q": "Which steps in the case are clearly non-value-added waiting time?",
"o": [
"Step 3 Diagnose and Step 5 Repair",
"Step 1 and Step 7 only",
"Step 2 Wait for technician and most of Step 4 waiting for parts",
"None, all steps add value"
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
"q": "What is the total lead time of the current process?",
"o": [
"7 days",
"12 days",
"10 days",
"14 days"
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
"q": "How much of the 12-day lead time is truly value-added work (diagnose + repair & test)?",
"o": [
"8 days",
"4 days",
"1.5 days",
"12 days"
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
"q": "Step 6 re-inspects the same safety test already done in step 5. How should it be classified?",
"o": [
"Value-added",
"Customer-required",
"Business-required, never remove",
"Non-value-added (duplicate inspection) and a candidate for elimination"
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
"q": "Which diagram best shows the handoffs between Front desk, Technician, Warehouse and Logistics?",
"o": [
"Pie chart",
"Swimlane (cross-functional) process map",
"Histogram",
"Gantt chart only"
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
"q": "In a process map, which symbol represents a decision such as \"Parts in stock? Yes/No\"?",
"o": [
"Oval",
"Rectangle",
"Diamond",
"Arrow"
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
"q": "The assembly line receives components from the internal warehouse. For the warehouse, the assembly line is a(n):",
"o": [
"Supplier",
"Regulator",
"Internal customer",
"Competitor"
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
"q": "Which is a good CTQ (Critical to Quality) requirement for the output \"repaired cooker\"?",
"o": [
"\"Repair it nicely\"",
"\"Technician is friendly\"",
"\"Returned within 5 working days and passes the 1,500 V insulation test\"",
"\"Use expensive parts\""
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
"q": "The project scope says: \"From ticket creation to product return.\" Which activity is OUT of scope?",
"o": [
"Diagnosing the fault",
"Waiting for parts",
"Returning the product",
"Redesigning the RC-500 heating plate"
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
"q": "Which improvement attacks the biggest waste in the current flow?",
"o": [
"Train technicians to repair 20% faster",
"Buy a nicer front desk",
"Keep a stock of the top 10 fast-moving spare parts at the repair center",
"Add a third inspection"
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
"q": "Which SIPOC row is correctly written?",
"o": [
"S: Spare parts | I: Warehouse",
"S: Customer | I: Faulty cooker + warranty card | P: Receive &amp; log | O: Ticket | C: Technician",
"S: Technician | I: Happiness | P: Work | O: Money | C: Bank",
"S: Repair | I: Return | P: Customer"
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
"q": "The business-required step \"1,500 V insulation test\" is not valued directly by customers. What should you do with it?",
"o": [
"Eliminate it to save time",
"Do it twice for extra safety",
"Keep it, but make it as efficient as possible",
"Outsource it to the customer"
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
"q": "What is the best English summary of your process analysis for management?",
"o": [
"\"Only 1.5 of 12 days are value-added; 7 days are waiting for technicians and parts. We propose a parts buffer and removing the duplicate inspection.\"",
"\"The process is bad.\"",
"\"Technicians are slow.\"",
"\"We need a new building.\""
],
"a": 0,
"e": "Câu tóm tắt chuẩn: <b>insight bằng số liệu → nguyên nhân chính → đề xuất hành động</b>. Management bận rộn cần đọc 2 câu là hiểu.",
"w": [
"",
"Không có dữ liệu, không hướng hành động.",
"Quy kết cá nhân, trái với dữ liệu.",
"Không xuất phát từ phân tích."
]
},
{
"q": "After removing step 6 and reducing parts wait from 4 to 1 day, what is the new lead time?",
"o": [
"10 days",
"5 days",
"9 days",
"8 days"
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
"q": "SIPOC, process map and SOP are related. Which sequence reflects increasing level of detail?",
"o": [
"SOP → SIPOC → Process map",
"SIPOC → Process map → SOP / Work Instruction",
"Process map → SOP → SIPOC",
"They all have the same detail"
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
"q": "(Recap) In a SIPOC, the parts warehouse supplying spare parts is a:",
"o": [
"Input",
"Supplier",
"Output",
"Customer"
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
"q": "(Recap) The \"P\" column of a SIPOC usually has:",
"o": [
"1 step",
"50 detailed steps",
"4–7 high-level steps",
"No steps"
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
"q": "(Recap) Waiting for spare parts is an example of:",
"o": [
"Non-value-added waste",
"Value-added time",
"Business-required activity",
"An output"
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
"q": "(Recap) Which diagram highlights handoffs between departments?",
"o": [
"Histogram",
"Control chart",
"Pie chart",
"Swimlane diagram"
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
"q": "(Recap) Which sequence goes from least to most detailed?",
"o": [
"SOP → SIPOC → Process map",
"SIPOC → Process map → SOP",
"Process map → SIPOC → SOP",
"SOP → Process map → SIPOC"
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
"q": "Which document level answers \"How exactly do I tighten the lid screws at workstation 4?\"",
"o": [
"Work Instruction",
"Procedure (SOP)",
"Quality Policy",
"Record"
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
"q": "A completed inspection checklist with signatures for batch 2412 is a:",
"o": [
"Procedure",
"Record",
"Form",
"Policy"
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
"q": "What is the biggest problem with the draft header \"Lid SOP\" (no number, no revision, no approver)?",
"o": [
"It cannot be controlled: nobody can tell which version is current or whether it was approved",
"It is too short",
"It should be written in Vietnamese only",
"Headers are optional in ISO 9001"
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
"q": "Rewrite step 3 \"Tighten screws properly.\" Which version is best?",
"o": [
"\"Tighten screws very carefully.\"",
"\"Tighten screws as tight as possible.\"",
"\"Tighten the 4 M3 screws in a cross pattern to 1.2 ± 0.1 N·m using torque driver TD-03.\"",
"\"Ask the leader how tight.\""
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
"q": "Rewrite step 4 \"Check the lid looks OK.\" Which version adds a clear acceptance criterion?",
"o": [
"\"Check the lid looks very good.\"",
"\"Visually inspect the lid under 1,000 lux light at 30 cm: no scratches longer than 2 mm, no dents. Compare with boundary sample BS-L-01.\"",
"\"Check the lid quickly.\"",
"\"Make sure the customer will like it.\""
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
"q": "Rewrite step 5 \"If there is a problem, tell someone.\" Which is best?",
"o": [
"\"Fix it yourself.\"",
"\"Throw the lid away.\"",
"\"Tell someone later.\"",
"\"If a defect is found, place the lid in the red NG bin, record it on form F-PRD-012-01 and notify the line leader immediately.\""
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
"q": "Night shift still uses Rev 01. What is the correct document control action?",
"o": [
"Remove and destroy (or stamp \"OBSOLETE\") all Rev 01 copies, post Rev 02 and train night shift with a training record",
"Keep both, operators will choose",
"Only email Rev 02 to managers",
"Wait for the next audit"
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
"q": "Which SOP section states \"This SOP applies to lid assembly on Lines 1–6 of the Binh Duong plant\"?",
"o": [
"Scope",
"Purpose",
"Responsibilities",
"Records"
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
"q": "Which is a good \"Purpose\" statement?",
"o": [
"\"To do lid assembly.\"",
"\"To ensure RC-500 lids are assembled consistently, meeting torque and cosmetic requirements, to prevent loose lids and scratches.\"",
"\"Because the auditor asked.\"",
"\"See section 5.\""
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
"q": "Who should approve SOP-PRD-012 before release?",
"o": [
"Any operator",
"An authorized person defined in the document control procedure (e.g., Production Manager and Quality Lead)",
"The client",
"Nobody, it is just a draft"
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
"q": "What is the best way to validate a new SOP before release?",
"o": [
"Send it by email and assume everyone reads it",
"Translate it into 5 languages",
"Let the consultant approve it",
"Do a walk-through on the line with operators and check that someone new can follow it without help"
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
"q": "A record of lid torque measurements must be kept for 3 years. Which SOP section should state this?",
"o": [
"Purpose",
"Records (record retention)",
"Scope",
"Definitions"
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
"q": "Why should SOP steps be written in imperative form (\"Place\", \"Tighten\", \"Record\")?",
"o": [
"It sounds more polite",
"ISO 9001 forbids other forms",
"It makes each action clear and unambiguous for the operator",
"It shortens the document by 90%"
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
"q": "An engineer edits the torque value directly on the printed SOP with a pen. What is wrong?",
"o": [
"Nothing, it is faster",
"Pens are not allowed in factories",
"It bypasses review, approval and revision control; changes must go through a formal change request",
"He should have used a pencil"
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
"q": "Which item belongs in \"Revision history\"?",
"o": [
"\"Operators: An, Binh, Chi.\"",
"\"The lid is blue.\"",
"\"Rev 02 – 15 Nov – Torque changed from 1.0 to 1.2 N·m due to loose lid complaints – Approved by Q. Lead\"",
"\"Lunch at 11:30.\""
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
"q": "What is the difference between a \"Form\" and a \"Record\"?",
"o": [
"No difference",
"Forms are digital; records are paper",
"A record is blank; a form is filled",
"A form is a blank template (controlled as a document); a record is the completed form (evidence)"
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
"q": "Which practice makes an SOP easier to follow on the shop floor?",
"o": [
"Long paragraphs with legal language",
"Writing it only in English for Vietnamese operators",
"Hiding the SOP in the manager's office",
"Short numbered steps with photos of correct and incorrect examples"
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
"q": "The client asks: \"How do you ensure operators follow the latest SOP?\" Best answer:",
"o": [
"\"We trust them.\"",
"\"Only the current revision is available at workstations, obsolete copies are withdrawn, and operators are trained with signed training records before each change.\"",
"\"We have many SOPs.\"",
"\"We will check next year.\""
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
"q": "In the \"Responsibilities\" section, which statement is clearest?",
"o": [
"\"Everyone is responsible for quality.\"",
"\"Line Leader: trains operators and verifies torque hourly. QC Inspector: performs final visual check. Quality Lead: maintains this SOP.\"",
"\"Management handles problems.\"",
"\"TBD\""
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
"q": "Which statement best describes the overall value of SOPs in a project?",
"o": [
"They should never change once written",
"They replace the need for training",
"They are only needed for ISO audits",
"They reduce variation by making the best-known method repeatable, and they are the baseline for future improvement"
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
"html": "<ul>\n<li><b>Go:</b> mọi tiêu chí đạt.</li>\n<li><b>No-Go:</b> tiêu chí quan trọng không đạt → dừng, khắc phục, đánh giá lại.</li>\n<li><b>Conditional Go:</b> đi tiếp với rủi ro đã được chấp nhận, kèm điều kiện, chủ sở hữu và hạn đóng cụ thể.</li>\n</ul>\n<p><b>Gatekeeper</b> là người/nhóm có quyền quyết định tại cổng (thường là Steering Committee hoặc Project Sponsor), không phải người đang chịu áp lực tiến độ.</p>\n"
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
"q": "(Recap) \"How exactly to perform the task at one workstation\" is described in a:",
"o": [
"Quality Policy",
"Work Instruction",
"Record",
"SIPOC"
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
"q": "(Recap) A completed, signed checklist is a:",
"o": [
"Form",
"Procedure",
"Record",
"Policy"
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
"q": "(Recap) Obsolete SOP copies at workstations should be:",
"o": [
"Withdrawn or clearly marked OBSOLETE",
"Kept as backup next to the new one",
"Given to new operators",
"Ignored"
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
"q": "(Recap) Which SOP step is best written?",
"o": [
"\"Tighten properly.\"",
"\"Ask someone.\"",
"\"Be careful.\"",
"\"Tighten 4 screws to 1.2 ± 0.1 N·m with driver TD-03.\""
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
"q": "(Recap) Changes to an SOP should go through:",
"o": [
"A formal change request, review and approval, then a new revision",
"A pen on the printed copy",
"A verbal agreement",
"Nothing, SOPs never change"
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
"q": "What is the main purpose of a Quality Gate?",
"o": [
"To ensure predefined criteria are met before the project moves to the next phase",
"To slow the project down",
"To replace project management",
"To evaluate individual employees"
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
"q": "Based on the G2 table, which criteria are NOT met?",
"o": [
"Boil time and Cpk",
"All criteria are met",
"Safety and cosmetic defects",
"First Pass Yield and operator training records"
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
"q": "Sales insists on \"Go\" to meet the Tet season. What is the most appropriate recommendation?",
"o": [
"Go, because sales targets are more important",
"Conditional Go: proceed only after the worn fixture is replaced and 100% training is completed, with owners and a 5-day deadline, and re-verify FPY on the first lots",
"No-Go and cancel the project",
"Hide the FPY result from the client"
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
"q": "If the safety test had shown 2 failures out of 500, what should the gate decision be?",
"o": [
"Go, 2 out of 500 is only 0.4%",
"Conditional Go",
"No-Go until the root cause is fixed and the safety test passes",
"Let the client decide later"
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
"q": "Which is a well-written acceptance criterion?",
"o": [
"\"Given 1.8 L of water at 25 °C, when Cook mode starts, then boiling is reached within 18 minutes in 5 of 5 samples.\"",
"\"The rice cooker should cook well.\"",
"\"Customers will be happy with the boil time.\"",
"\"Boil time as fast as competitors.\""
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
"q": "Who should make the decision at a Quality Gate?",
"o": [
"A designated gatekeeper or steering committee, based on objective evidence",
"The person who did the work",
"Whoever shouts loudest",
"The newest team member"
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
"q": "When should acceptance criteria be agreed with the client?",
"o": [
"After production, based on what was achieved",
"Never, the client trusts us",
"Before the work starts, and documented with sign-off",
"Only when there is a dispute"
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
"q": "FPY stands for First Pass Yield. What does 93.4% mean in this pilot?",
"o": [
"93.4% of units passed all tests the first time without rework",
"93.4% of units were sold",
"93.4% of operators were trained",
"6.6% of units were scrapped"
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
"q": "How many of the 500 pilot units did not pass first time?",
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
"q": "What is the difference between a Definition of Done (DoD) and Acceptance Criteria?",
"o": [
"DoD is for the client; Acceptance Criteria are internal",
"They are identical",
"DoD is a common checklist for all items; Acceptance Criteria are specific to each item",
"Acceptance Criteria are optional"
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
"q": "A Conditional Go is approved. What must be documented?",
"o": [
"The open conditions, owners, deadlines, the accepted risk and how closure will be verified",
"Nothing, it was a verbal agreement",
"Only the sales forecast",
"The names of people who disagreed"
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
"q": "Why are training records part of the G2 gate?",
"o": [
"They are not relevant to quality",
"To calculate salaries",
"Because HR requires it",
"Untrained operators are a major source of variation and defects in mass production"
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
"q": "Which statement is the most professional way to present the G2 result to the steering committee?",
"o": [
"\"Everything is fine, let's go.\"",
"\"Production failed the gate, it is the operators' fault.\"",
"\"4 of 6 criteria met. FPY is 93.4% vs 95% due to a worn fixture; training is 85%. Recommendation: Conditional Go, fixture replacement and full training within 5 days, FPY re-check on the first 3 lots.\"",
"\"We need more time, maybe a month.\""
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
"q": "What does \"Design Freeze\" at G1 mean?",
"o": [
"Designers stop working forever",
"The design is baselined; further changes require formal change control",
"The product is stored in a freezer",
"Production can start immediately"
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
"q": "The client wants to add a new \"keep warm 24h\" feature after Design Freeze. What is the right response?",
"o": [
"Raise a change request, assess impact on cost, schedule and quality, and agree before implementing",
"Refuse without discussion",
"Accept immediately to please the client",
"Implement secretly"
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
"q": "Which criterion is \"binary\" (clear pass/fail)?",
"o": [
"\"Mostly safe\"",
"\"Good insulation\"",
"\"0 failures in the 1,500 V insulation test on 500 units\"",
"\"Insulation similar to last year\""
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
"q": "Cpk of lid gap is 1.41 vs target 1.33. What does this tell you (detail in Module 2)?",
"o": [
"The process is out of control",
"Every lid gap is exactly the same",
"The process is capable of producing lid gaps within specification with margin",
"The lid gap specification is wrong"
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
"q": "A project has no quality gates and discovers a design flaw after 50,000 units are produced. What principle does this illustrate?",
"o": [
"The cost of fixing defects increases sharply the later they are found",
"Gates are unnecessary",
"Production is always at fault",
"Clients do not care about design"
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
"q": "What is a \"sign-off\" in project acceptance?",
"o": [
"A casual \"OK\" in a chat message",
"The end of the working day",
"A formal, documented approval by an authorized person that a deliverable meets the acceptance criteria",
"Removing a team member"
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
"q": "Module 1 summary: which sequence best reflects building a quality system for Project Lotus?",
"o": [
"Inspect harder → hope for the best",
"Write SOPs → skip mapping → certify → stop improving",
"Define QMS scope &amp; policy (ISO 9001) → map processes (SIPOC) → standardize (SOP) → control phases with gates &amp; acceptance criteria → improve with PDCA",
"Buy software → done"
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
"q": "(Recap) What is the main purpose of a Quality Gate?",
"o": [
"To delay production for extra safety",
"To evaluate individual staff performance",
"To ensure agreed criteria are met before moving to the next phase",
"To replace acceptance criteria"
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
"q": "(Recap) A safety test fails at a gate. The decision should be:",
"o": [
"Conditional Go",
"Postpone the decision",
"Go with a discount",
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
"q": "(Recap) A Conditional Go must document:",
"o": [
"Only the date",
"Nothing",
"Sales forecast only",
"Conditions, owners, deadlines, accepted risks and verification"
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
"q": "(Recap) FPY 93.4% on 500 units means how many units failed first time?",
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
"q": "(Recap) Which acceptance criterion is binary?",
"o": [
"\"Boils quickly\"",
"\"Customer satisfied\"",
"\"Better than before\"",
"\"Boils within 18 minutes in 5 of 5 samples\""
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
"q": "Inspecting inner pots from Supplier A before they enter the warehouse is called:",
"o": [
"OQC",
"IPQC",
"IQC",
"FAI"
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
"q": "The IQC sample of 125 inner pots shows 9 defects. With Ac 7 / Re 8, what is the decision?",
"o": [
"Reject the lot",
"Accept the lot",
"Accept but inspect 10 more pots",
"Accept because 9/3,000 is only 0.3%"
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
"q": "What should happen next to the rejected lot of inner pots?",
"o": [
"Use them anyway to keep production running",
"Hide the result to avoid conflict with the supplier",
"Throw them away immediately without records",
"Tag and quarantine the lot, raise an NCR, and let MRB decide disposition (e.g., return to vendor or 100% sorting)"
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
"q": "Why is the FAI at the start of shift B so important here?",
"o": [
"It caught a setup error (diameter off by 0.4 mm) before hundreds of bad plates were pressed",
"It counts how many workers arrived",
"It replaces OQC",
"It is only needed for new products"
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
"q": "The FAI failed. What is the correct action?",
"o": [
"Continue production and inspect 100% at OQC",
"Approve the deviation verbally",
"Ask the next shift to fix it",
"Stop, adjust the press setup, and repeat the FAI until it passes before releasing the run"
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
"q": "OQC found 2 minor defects in a sample of 80 (Ac 7 / Re 8). Decision?",
"o": [
"Hold for client approval",
"Reject the lot",
"Re-inspect 100%",
"Accept the lot"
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
"q": "For Critical defects (e.g., electric shock risk), what AQL is normally used?",
"o": [
"4.0",
"0 (zero acceptance)",
"2.5",
"10"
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
"q": "What does AQL 2.5 mean in plain English?",
"o": [
"The process average of up to 2.5% defective is considered acceptable for sampling purposes",
"2.5% of every lot must be defective",
"The sample size is 2.5% of the lot",
"2.5 inspectors are required"
],
"a": 0,
"e": "AQL là <b>chất lượng tệ nhất vẫn chấp nhận được</b> theo trung bình quá trình. Lưu ý với Client: AQL 2.5 không có nghĩa bạn \"được phép\" giao 2,5% lỗi; mục tiêu vẫn là 0 lỗi.",
"w": [
"",
"Hiểu sai: AQL là ngưỡng chấp nhận, không phải yêu cầu có lỗi.",
"Cỡ mẫu tra từ bảng, không phải 2,5%.",
"Không liên quan."
]
},
{
"q": "Lot size is 3,000 with General Inspection Level II. Which sample size applies (code K)?",
"o": [
"80",
"3,000",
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
"q": "Which is a typical IPQC activity?",
"o": [
"Checking supplier certificates at the warehouse gate",
"Handling customer complaints",
"Final carton drop test before shipment",
"Hourly patrol inspection of critical dimensions and machine parameters on the line"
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
"q": "Where should a Critical-to-Quality check ideally happen to minimize cost?",
"o": [
"Only at OQC",
"As early as possible: IQC and IPQC, with OQC as the final safety net",
"Only at the customer site",
"Nowhere, rely on the supplier"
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
"q": "What does NCR stand for, and what is it for?",
"o": [
"Nonconformance Report – to document a nonconforming product or process and its disposition",
"New Customer Request – to record new orders",
"Normal Control Range – to define control limits",
"No Change Required – to approve a design"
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
"q": "Which disposition requires the strongest approval, possibly including the client's consent?",
"o": [
"Scrap",
"Return to vendor",
"Use-as-is (accepting a product that deviates from specification)",
"Rework to specification"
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
"q": "Supplier A's lot was rejected. Which follow-up best prevents recurrence?",
"o": [
"Switch suppliers immediately without discussion",
"Call the supplier and shout",
"Accept the next lot without inspection to rebuild trust",
"Issue a Supplier Corrective Action Request (SCAR) asking for root cause and corrective actions, and increase IQC sampling until 3 good lots"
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
"q": "An inspector passes a lot because \"the defects look small\". What is the systemic weakness?",
"o": [
"The inspector is careless",
"There is no clear defect classification and boundary samples, so judgments are subjective",
"AQL tables are wrong",
"Too many inspectors"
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
"q": "The client asks why you don't inspect 100% of every lot. Best answer?",
"o": [
"\"It's too much work.\"",
"\"We trust our operators.\"",
"\"Sampling is always better than 100% inspection.\"",
"\"We apply ISO 2859-1 sampling for non-critical characteristics, and 100% testing for safety-critical ones, balancing risk and cost.\""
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
"q": "What is the key difference between IPQC and OQC?",
"o": [
"IPQC is done by the client",
"There is no difference",
"OQC happens before production",
"IPQC monitors the process while producing; OQC verifies finished goods before shipment"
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
"q": "OQC rejection rate jumps from 1% to 6% this week. Where should you look first?",
"o": [
"Upstream: IQC results for new material lots and IPQC records (setups, FAI, parameter changes) for that week",
"Only at the OQC inspectors",
"At the shipping company",
"At last year's data only"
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
"q": "Which English phrase best describes your inspection system to a client?",
"o": [
"\"We check things.\"",
"\"We operate three control points: IQC for incoming materials, IPQC with FAI and hourly patrols, and OQC with AQL sampling per ISO 2859-1.\"",
"\"Our inspectors are very experienced.\"",
"\"We never have defects.\""
],
"a": 1,
"e": "Mô tả theo <b>cấu trúc + tiêu chuẩn tham chiếu</b> giúp Client tin tưởng hệ thống, không phụ thuộc vào cá nhân.",
"w": [
"Quá chung.",
"",
"Không mô tả hệ thống.",
"Không đáng tin."
]
},
{
"q": "Which statement about inspection is TRUE?",
"o": [
"Inspection improves quality by itself",
"OQC makes IQC unnecessary",
"More inspectors always means fewer defects produced",
"Inspection detects and contains defects; quality is built into the process"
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
"q": "(Recap) Inspection of materials from suppliers before use is:",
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
"q": "(Recap) Sample 125, Ac 7 / Re 8, 9 defects found. Decision:",
"o": [
"Accept",
"Accept with warning",
"Reject",
"Inspect 1 more"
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
"q": "(Recap) The first piece after setup is checked in a:",
"o": [
"Final audit",
"Supplier audit",
"First Article Inspection",
"OQC"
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
"q": "(Recap) AQL for Critical (safety) defects is usually:",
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
"q": "(Recap) \"You cannot inspect quality into a product\" means:",
"o": [
"Inspection is useless",
"Quality must be built into the process; inspection only detects",
"Only clients can inspect",
"Quality is impossible"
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
"q": "Caliper CAL-07 is past its calibration due date. What is the correct immediate action?",
"o": [
"Keep using it, it looked fine yesterday",
"Use it only for important parts",
"Remove it from use, tag it \"Do not use – calibration overdue\", and send it for calibration",
"Extend the due date by writing a new label"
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
"q": "What does \"metrological traceability\" mean?",
"o": [
"An unbroken chain of calibrations linking the measurement to national or international standards",
"Tracking who borrowed the gauge",
"Using a GPS tracker on equipment",
"Recording the purchase invoice"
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
"q": "The hi-pot tester HP-01 reads −8%, outside its ±3% tolerance. Why is this especially serious?",
"o": [
"It is a safety test; a lower actual voltage may have passed units that would fail a true 1,500 V test",
"It only affects cosmetic quality",
"The tester is new",
"It reads higher than true, so it is safer"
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
"q": "What is the first step of the impact assessment for HP-01?",
"o": [
"Identify all lots tested since the last good calibration (05/07): 18,000 units in 12 lots",
"Recalibrate it and forget the past",
"Test only tomorrow's production",
"Ask operators if they noticed anything"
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
"q": "8 lots are still in the warehouse and 4 lots were shipped. What is the appropriate action?",
"o": [
"Hold and re-test the 8 lots with a calibrated tester; assess risk for the 4 shipped lots and notify the client transparently",
"Ship the 8 lots as planned",
"Recall everything ever produced",
"Do nothing as no complaints received"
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
"q": "Accuracy versus precision: a gauge gives readings 10.21, 10.22, 10.21 for a 10.00 mm standard. This gauge is:",
"o": [
"Accurate and precise",
"Precise but not accurate",
"Accurate but not precise",
"Neither"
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
"q": "The heating plate tolerance is ±0.20 mm (range 0.40 mm). Is a caliper with 0.01 mm resolution adequate by the 10:1 rule?",
"o": [
"Resolution does not matter",
"No, it needs 0.0001 mm",
"No, the resolution must equal the tolerance",
"Yes, 0.01 mm is well below 1/10 of the 0.40 mm tolerance range"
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
"q": "Thermometer TM-02 has 1 °C resolution for a 72 ± 2 °C spec (4 °C range). What is the issue?",
"o": [
"No issue",
"The spec should be ±20 °C",
"Resolution (1 °C) is 1/4 of the tolerance range, worse than the 10:1 guideline; a 0.1 °C thermometer is preferable",
"Thermometers cannot be calibrated"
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
"q": "What does Gage R&amp;R measure?",
"o": [
"The variation coming from the measurement system: repeatability (equipment) and reproducibility (appraisers)",
"The price of the gauge",
"The calibration due date",
"The number of parts produced"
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
"q": "A Gage R&amp;R study gives %GRR = 35%. According to common AIAG guidelines, this is:",
"o": [
"Unacceptable; the measurement system must be improved",
"Acceptable without conditions",
"Excellent",
"Irrelevant"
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
"q": "Three inspectors measure the same 10 parts and get systematically different results. This is a problem of:",
"o": [
"Reproducibility",
"Repeatability",
"Resolution",
"Calibration date"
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
"q": "What should a calibration label show?",
"o": [
"The operator's salary",
"Only the brand name",
"Equipment ID, calibration date, next due date and status",
"Nothing, labels are optional"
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
"q": "How should the calibration interval for TD-03 be determined?",
"o": [
"Based on manufacturer recommendation, usage frequency, criticality and historical stability",
"Always 5 years",
"Whenever someone remembers",
"Only when it breaks"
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
"q": "Why should the calibration lab be accredited to ISO/IEC 17025?",
"o": [
"It is cheaper",
"It replaces ISO 9001",
"It provides independent assurance of the lab's technical competence and traceable results",
"It is required for every ruler in the office"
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
"q": "What is the most likely root cause question after finding HP-01 out of tolerance?",
"o": [
"\"Why did it drift: damage, environment, or an interval that is too long, and how do we detect drift earlier?\"",
"\"Who is to blame?\"",
"\"Can we buy a cheaper tester?\"",
"\"Can we lower the spec?\""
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
"q": "A \"daily verification with a reference sample\" on the hi-pot tester is best described as:",
"o": [
"Full calibration",
"Unnecessary paperwork",
"A replacement for calibration",
"An intermediate check that detects drift between formal calibrations"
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
"q": "How much would the suspect scope shrink if daily verification had been in place and the drift was detected the next day?",
"o": [
"Not at all",
"From 12 lots (~18,000 units) to about one day of production",
"To zero units",
"It would double"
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
"q": "Which English sentence best notifies the client about the HP-01 issue?",
"o": [
"\"Our hi-pot tester was found 8% low during calibration. 4 shipped lots are potentially affected; we propose re-testing them at your warehouse within 48 hours. Root cause and CAPA will follow by Friday.\"",
"\"Small problem with a machine, don't worry.\"",
"\"The calibration company made a mistake.\"",
"\"We will tell you if a customer gets hurt.\""
],
"a": 0,
"e": "Thông báo chuẩn: <b>sự việc + phạm vi + hành động ngay + thời hạn + cam kết CAPA</b>. Minh bạch sớm giữ được niềm tin.",
"w": [
"",
"Che giấu mức độ.",
"Đổ lỗi, thiếu giải pháp.",
"Không chấp nhận được."
]
},
{
"q": "The torque driver TD-03 passed calibration. Which statement is still true?",
"o": [
"Its readings can never be wrong until the next calibration",
"It must still be handled carefully; if dropped or damaged, it should be checked before further use",
"It can be adjusted freely by operators",
"It no longer needs a label"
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
"q": "Summary: why does measurement matter for the whole QMS?",
"o": [
"Every gate decision, SPC chart and KPI depends on data; unreliable measurement leads to wrong decisions",
"It only matters to the lab team",
"Clients never ask about it",
"It is only needed for ISO certificates"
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
"q": "(Recap) A calibration-overdue caliper should be:",
"o": [
"Relabelled by the operator",
"Used carefully",
"Removed from use and tagged until calibrated",
"Used only for critical parts"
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
"q": "(Recap) Readings 10.21, 10.22, 10.21 for a 10.00 standard are:",
"o": [
"Accurate and precise",
"Accurate but not precise",
"Precise but not accurate",
"Random"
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
"q": "(Recap) %GRR = 35% means:",
"o": [
"Excellent",
"Unacceptable measurement system",
"Acceptable",
"Process is capable"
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
"q": "(Recap) Differences between appraisers measuring the same parts is:",
"o": [
"Repeatability",
"Resolution",
"Accuracy",
"Reproducibility"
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
"q": "(Recap) Suspect product scope after an out-of-tolerance finding starts from:",
"o": [
"Today",
"The last good calibration or verification",
"The purchase date",
"Next month"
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
"q": "Which QC tool is designed to collect data at the source in a structured, consistent way?",
"o": [
"Histogram",
"Check Sheet",
"Control Chart",
"Scatter Diagram"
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
"q": "What is the overall defect rate of Line 3 in week 2?",
"o": [
"1.3%",
"13%",
"8.7%",
"About 0.87%"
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
"q": "What is shift C's defect rate?",
"o": [
"0.53%",
"0.48%",
"1.6%",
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
"q": "What does stratification by shift reveal?",
"o": [
"All shifts perform similarly",
"The data is useless",
"Display defects are the main issue",
"Shift C has about 3× more defects, mostly lid scratches and loose screws"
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
"q": "Shift C has 40% new workers. Which conclusion is most appropriate at this stage?",
"o": [
"New workers are definitely the root cause",
"It is a strong hypothesis to verify, e.g., by comparing defect rates of new vs experienced operators within shift C",
"Fire the new workers",
"Ignore it"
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
"q": "85% of scratches occur at the front-right corner of the lid. Which tool captured this?",
"o": [
"Tally check sheet",
"Control chart",
"Pareto chart",
"Defect location (concentration) check sheet"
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
"q": "Based on the location data, which investigation is most promising?",
"o": [
"Retrain everyone on general quality awareness",
"Increase OQC sampling",
"Change the lid color",
"Inspect fixtures, conveyor guides and tools that touch the front-right corner of the lid"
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
"q": "Which column is most important to add to a well-designed check sheet so that stratification is possible later?",
"o": [
"The color of the pen used",
"The inspector's hobbies",
"Shift, line, date/time and operator or machine",
"Only the total"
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
"q": "Why does a check sheet need clear defect definitions?",
"o": [
"To make the form longer",
"So that different inspectors classify the same defect the same way",
"Because ISO requires 20 categories",
"To reduce the number of defects"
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
"q": "The \"Other\" category has 5 defects. When should it be reviewed?",
"o": [
"Never",
"Regularly; if \"Other\" grows large, split it into new defined categories",
"Only when it reaches 50%",
"Delete it to keep the form clean"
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
"q": "Which of the following is NOT one of the classic 7 QC Tools?",
"o": [
"Pareto Chart",
"Histogram",
"Gantt Chart",
"Scatter Diagram"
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
"q": "Which tool would you use to test whether ambient temperature is related to the number of loose screws?",
"o": [
"Check Sheet",
"Pareto Chart",
"Scatter Diagram",
"Fishbone"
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
"q": "Which tool best shows whether loose screws are stable or getting worse over the past 30 days?",
"o": [
"Control Chart",
"Pie chart",
"Check Sheet only",
"Fishbone"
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
"q": "Which tool would you use first to decide which defect type to attack first?",
"o": [
"Scatter Diagram",
"Histogram",
"Pareto Chart",
"Control Chart"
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
"q": "What percentage of all defects do lid scratches and loose screws represent together?",
"o": [
"51%",
"About 83%",
"65%",
"100%"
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
"q": "An operator fills the check sheet at the end of the shift from memory. What is the risk?",
"o": [
"None, memory is reliable",
"It saves too much time",
"The form will be too accurate",
"Recall bias and missing data; records should be made at the time of detection"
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
"q": "Why is \"Display not lit\" (12) relatively similar across shifts while scratches are not?",
"o": [
"It proves display defects are not important",
"It suggests display failures may come from a common source (e.g., a component lot) rather than shift-specific practices",
"It means shift C is better at displays",
"It is random noise and should be deleted"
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
"q": "Which English summary is best for the weekly quality meeting?",
"o": [
"\"Line 3 defect rate was 0.87%, but shift C ran at 1.6%, driven by lid scratches at the front-right corner and loose screws. We'll audit fixtures and new-operator training on shift C this week.\"",
"\"Line 3 had some defects.\"",
"\"Shift C is bad.\"",
"\"We need a new factory.\""
],
"a": 0,
"e": "Mẫu chuẩn: <b>tổng quan → phân tầng → điểm nóng → hành động tuần này</b>.",
"w": [
"",
"Không có số liệu.",
"Quy kết, không hướng hành động.",
"Không dựa trên dữ liệu."
]
},
{
"q": "What is the main benefit of the 7 QC Tools for operational teams?",
"o": [
"They require advanced statistics software",
"They replace management decisions",
"They are simple enough for front-line teams to use daily to find and solve most quality problems",
"They are only for auditors"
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
"q": "After implementing fixes, how will you verify that shift C improved?",
"o": [
"Ask the shift leader",
"Wait for customer complaints",
"Stop collecting data",
"Continue the same check sheet and compare shift C's rate against its 1.6% baseline and the other shifts"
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
"q": "(Recap) Which tool collects data at the source?",
"o": [
"Scatter",
"Pareto",
"Histogram",
"Check Sheet"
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
"q": "(Recap) Shift C: 80 defects out of 5,000 units. Rate?",
"o": [
"0.8%",
"8%",
"1.6%",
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
"q": "(Recap) Defects concentrated at one spot of the lid were found using a:",
"o": [
"Tally sheet",
"Control chart",
"Defect location check sheet",
"Gantt chart"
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
"q": "(Recap) Splitting data by shift, machine or supplier is called:",
"o": [
"Calibration",
"Stratification",
"Sampling",
"Escalation"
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
"q": "(Recap) To see if temperature relates to loose screws, use a:",
"o": [
"Pareto chart",
"Fishbone",
"Check sheet",
"Scatter diagram"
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
"q": "What does a histogram primarily show?",
"o": [
"The trend of measurements over time",
"The shape, center and spread of a set of measurements",
"The ranking of defect types",
"The relationship between two variables"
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
"q": "Line 3's histogram has two peaks at 1.38 and 1.62 mm. What is the most likely explanation?",
"o": [
"Data from two different sources (presses M1 and M2) with different settings are mixed together",
"The process is perfectly normal",
"The specification is wrong",
"The measuring device has too fine a resolution"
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
"q": "Calculate Cp for Line 1 (USL 1.80, LSL 1.20, σ = 0.05).",
"o": [
"1.0",
"1.33",
"2.0",
"6.0"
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
"q": "Calculate Cpk for Line 1 (μ = 1.50).",
"o": [
"2.0",
"1.33",
"1.0",
"0.8"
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
"q": "Calculate Cpk for Line 2 (μ = 1.68, σ = 0.05).",
"o": [
"2.0",
"3.2",
"0.8",
"1.33"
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
"q": "Line 2 has Cp = 2.0 but Cpk = 0.8. What does this mean?",
"o": [
"The measuring device is broken",
"Variation is too large",
"The process is perfect",
"Variation is small enough, but the process is off-center toward the USL"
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
"q": "What action will most improve Line 2's Cpk?",
"o": [
"Re-center the process mean from 1.68 mm to the nominal 1.50 mm",
"Buy a new, more precise machine",
"Widen the specification",
"Inspect 100% forever"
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
"q": "What is the typical minimum Cpk considered \"capable\" by many clients?",
"o": [
"0.5",
"1.0",
"1.33",
"3.0"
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
"q": "Why should capability only be calculated for a stable (in-control) process?",
"o": [
"Because the formula fails mathematically otherwise",
"Because histograms cannot be drawn",
"Because clients forbid it",
"Because an unstable process is unpredictable, so today's Cpk does not predict future performance"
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
"q": "What is the difference between specification limits and the process spread?",
"o": [
"Spec limits are set by the customer/design (voice of the customer); process spread is what the process actually produces (voice of the process)",
"They are the same thing",
"Spec limits are calculated from data",
"Process spread is set by management"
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
"q": "A histogram looks \"cut off\" sharply at the USL with no values beyond it. What does this often indicate?",
"o": [
"The process is excellent",
"The USL is too wide",
"Out-of-spec parts were sorted out before data collection, hiding the real process performance",
"The data is normally distributed"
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
"q": "If σ doubles on Line 1 (from 0.05 to 0.10) while staying centered, what is the new Cpk?",
"o": [
"2.0",
"4.0",
"1.0",
"0.5"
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
"q": "Which statement about Cp and Cpk is always true?",
"o": [
"Cpk ≤ Cp",
"Cpk ≥ Cp",
"Cpk = Cp",
"Cp can be negative"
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
"q": "Which bin width choice makes a histogram most useful?",
"o": [
"One single bar",
"500 bars for 125 data points",
"Bin width doesn't matter",
"Roughly 7–12 bins for about 100–125 data points"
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
"q": "The client asks: \"What's your Cpk on lid gap?\" You have Line 1 = 2.0, Line 2 = 0.8. Best answer?",
"o": [
"\"Line 1 is 2.0. Line 2 is 0.8 due to an off-center setting; we are re-centering it this week and will share the updated study.\"",
"\"About 1.4 on average.\"",
"\"Our Cpk is 2.0.\"",
"\"We don't measure that.\""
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
"q": "Line 2's mean is 1.68 mm with σ 0.05. Roughly how far is the mean from the USL in sigma units?",
"o": [
"1.2σ",
"0.12σ",
"6σ",
"2.4σ"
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
"q": "Which histogram shape suggests you should stratify the data before drawing conclusions?",
"o": [
"A single symmetric bell",
"A narrow bell centered on target",
"Two or more peaks (bimodal/multimodal)",
"Any histogram with more than 100 points"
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
"q": "Is Cpk = 1.33 the same as \"zero defects\"?",
"o": [
"Yes",
"Yes, if the client agrees",
"No, it means 1.33% defects",
"No; it means a very low expected defect rate (roughly 32 ppm beyond the nearest limit, about 63 ppm in total if centered), not zero"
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
"q": "Which English phrase correctly explains Cpk to a non-technical manager?",
"o": [
"\"Cpk is the cost per kilogram.\"",
"\"Cpk is the number of defects per day.\"",
"\"Cpk tells us how comfortably our process fits within the customer's limits, considering both spread and centering. Above 1.33 is good.\"",
"\"Cpk is a calibration certificate.\""
],
"a": 2,
"e": "Giải thích cho người không chuyên: \"<b>how comfortably</b> the process fits within limits\". Hình ảnh hay dùng: chiếc xe (process) đi trong gara (spec): xe nhỏ và đỗ giữa thì an toàn.",
"w": [
"Sai hoàn toàn.",
"Sai định nghĩa.",
"",
"Không liên quan."
]
},
{
"q": "Summary: what is the right order of actions for a new characteristic?",
"o": [
"Calculate Cpk → check stability → validate measurement",
"Only calculate Cp",
"Validate the measurement system → confirm stability with a control chart → study capability (Cp/Cpk) → improve centering/variation",
"Skip measurement validation"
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
"q": "(Recap) Cp = (USL − LSL) ÷ ?",
"o": [
"3σ",
"6σ",
"σ",
"Mean"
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
"q": "(Recap) Cp = 2.0 and Cpk = 0.8 indicates:",
"o": [
"Perfect process",
"High variation",
"Low variation but off-center",
"Broken gauge"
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
"q": "(Recap) A typical \"capable\" threshold for Cpk is:",
"o": [
"0.5",
"1.0",
"1.33",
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
"q": "(Recap) A two-peak histogram suggests:",
"o": [
"Mixed data from two sources; stratify",
"A stable single process",
"Wrong spec",
"Perfect normality"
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
"q": "(Recap) Capability should be calculated:",
"o": [
"Only when the client is visiting",
"Before collecting any data",
"After confirming the process is stable",
"Instead of calibration"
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
"q": "What is the key difference between control limits and specification limits?",
"o": [
"Control limits come from process data (voice of the process); spec limits come from customer/design requirements (voice of the customer)",
"They are always identical",
"Control limits are set by the client",
"Spec limits are calculated as mean ± 3σ"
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
"q": "At 13h, X̄ = 3.08 mm (UCL 3.06) but within spec (3.15). What does it mean?",
"o": [
"An out-of-control signal (special cause) that should be investigated, even though parts are still in spec",
"Nothing, it is within spec",
"The spec must be changed",
"The chart is wrong"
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
"q": "From 14h to 21h, 8 consecutive points are above the CL but within limits. What does this indicate?",
"o": [
"Normal random variation",
"A shift in the process mean (a \"run\" rule violation), likely linked to the new steel coil",
"The process is improving",
"The control limits are too wide"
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
"q": "Yesterday's p-chart value was 1.9% (CL 1.0%, UCL 2.2%), and the shift leader wants to adjust the machine. What is your advice?",
"o": [
"Adjust immediately, 1.9% is high",
"Change the UCL to 1.5%",
"Stop the line",
"Do not adjust based on one in-control point; it is within common-cause variation. Keep monitoring for rule violations"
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
"q": "What is \"tampering\"?",
"o": [
"Stealing products",
"Calibrating a gauge",
"Adjusting a stable process in response to common-cause variation, which increases variation",
"Recording data on a check sheet"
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
"q": "Who usually owns the reduction of common-cause variation?",
"o": [
"The operator during the shift",
"Nobody, it cannot be reduced",
"The client",
"Management, through system changes (equipment, materials, methods, training)"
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
"q": "Which control chart fits the OQC defect proportion data (defective units / units inspected)?",
"o": [
"X̄–R chart",
"Gantt chart",
"I-MR chart",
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
"q": "Heating plate thickness is measured in subgroups of 5 parts every hour. Which chart fits best?",
"o": [
"X̄–R chart",
"p-chart",
"c-chart",
"Pie chart"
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
"q": "How are UCL and LCL typically calculated?",
"o": [
"Center line ± 3 standard deviations of the plotted statistic, based on stable process data",
"Set by the client in the contract",
"Mean ± 1σ",
"Mean ± 10%"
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
"q": "What should an Out-of-Control Action Plan (OCAP) specify?",
"o": [
"Only the operator's name",
"The annual budget",
"Who reacts, what to check, whether to stop, how to contain suspect product, and how to record the event",
"Only the UCL value"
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
"q": "After the 13h signal, which products are suspect and should be checked?",
"o": [
"None, they are within spec",
"Everything produced this year",
"Products made since the last in-control subgroup (12h) until the cause is fixed",
"Only the 5 parts in the subgroup"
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
"q": "The new steel coil is confirmed as the special cause. What is the best permanent action?",
"o": [
"Keep adjusting the press every hour",
"Widen the control limits",
"Feed back to IQC and the supplier: add coil thickness to incoming inspection and request a SCAR; adjust press settings per coil if justified",
"Ignore it, it is within spec"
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
"q": "Can a process be \"in control\" but not \"capable\"?",
"o": [
"No, in control always means capable",
"Yes: stable and predictable, but consistently producing too much out-of-spec product",
"No, capable always means in control",
"Only for p-charts"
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
"q": "Delivery control: the order is 20,000 units, capacity 1,500/day, 14 production days left. Is the plan feasible with 0% loss?",
"o": [
"Yes, 21,000 units can be produced, a buffer of 1,000 units (5%)",
"No, capacity is 15,000",
"Yes, with a 10,000-unit buffer",
"Cannot be calculated"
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
"q": "If the first-pass yield drops to 93% and rejected units cannot be reworked in time, how many good units can be delivered?",
"o": [
"21,000",
"14,000",
"20,000 exactly",
"About 19,530, which is short of the 20,000 order"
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
"q": "What should you communicate to the client given this delivery risk?",
"o": [
"An early warning with the risk, the recovery plan (e.g., overtime on Saturday, FPY actions) and the confidence level of on-time delivery",
"Nothing until the due date",
"Promise 100% on time without a plan",
"Ask the client to accept defective units"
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
"q": "Which chart pattern indicates a trend (e.g., tool wear)?",
"o": [
"Points randomly scattered around the CL",
"6–7 consecutive points steadily increasing or decreasing",
"One point near the CL",
"Alternating points up and down"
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
"q": "A manager asks to replace control limits with spec limits on the X̄ chart \"so operators only react to real defects\". What is the problem?",
"o": [
"No problem, it simplifies the chart",
"Operators prefer more alarms",
"Spec limits are too narrow",
"Signals would come too late; X̄ values of subgroups are narrower than individual values, so many shifts would be missed until defects appear"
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
"q": "Which English sentence best reports the SPC findings for today?",
"o": [
"\"Everything is in spec, no issues.\"",
"\"The chart is red, we stopped everything.\"",
"\"The thickness chart showed a special-cause signal at 13h after a new steel coil was loaded, followed by a sustained shift above center. Parts remain in spec; suspect lots are on hold for verification and a SCAR has been issued.\"",
"\"Operators made mistakes.\""
],
"a": 2,
"e": "Báo cáo SPC chuẩn: <b>tín hiệu → nguyên nhân khả dĩ → tình trạng sản phẩm → hành động khoanh vùng → hành động với nguồn gốc</b>.",
"w": [
"Bỏ qua tín hiệu bất thường.",
"Thiếu thông tin và có thể phản ứng quá mức.",
"",
"Quy kết sai, nguyên nhân là vật liệu."
]
},
{
"q": "Module 2 summary: how do the operational tools connect?",
"o": [
"They are independent and used by different departments only",
"Control charts replace inspection entirely",
"Only OQC matters to the client",
"IQC/IPQC/OQC control the flow, calibration makes data trustworthy, check sheets collect data, histograms and Cpk judge capability, and control charts detect changes early to protect quality and delivery"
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
"q": "(Recap) Control limits are derived from:",
"o": [
"Customer requirements",
"Process data (voice of the process)",
"Management targets",
"Supplier certificates"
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
"q": "(Recap) Reacting to common-cause variation by adjusting the machine is called:",
"o": [
"Calibration",
"Containment",
"Tampering",
"Stratification"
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
"q": "(Recap) 8 consecutive points above the center line indicate:",
"o": [
"A shift in the process mean",
"Random noise",
"An improvement",
"A calibration due date"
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
"q": "(Recap) For the proportion of defective units, use a:",
"o": [
"p-chart",
"X̄–R chart",
"Histogram",
"Scatter"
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
"q": "(Recap) A process can be in control but not capable:",
"o": [
"True",
"False",
"Only for attribute data",
"Only if Cp &gt; 2"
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
"q": "Which is the best problem statement for the E3 issue?",
"o": [
"\"Supplier B sent bad fuses.\"",
"\"Customers are misusing the cooker.\"",
"\"Quality is bad recently.\"",
"\"Since 3 Nov, 46 of 5,100 RC-500 units from lots 2411–2414 (0.9%) returned with E3 no-heating after 2–6 weeks, vs 0.1% for lots 2401–2410.\""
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
"q": "What is the E3 rate for lots 2411–2414?",
"o": [
"0.1%",
"9%",
"4.6%",
"About 0.9%"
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
"q": "What should be done FIRST, before root cause analysis?",
"o": [
"Write the final 8D report",
"Containment: hold the 2,400 units in the factory and agree with the client to quarantine and screen the 1,800 units in their warehouse",
"Change the supplier immediately",
"Wait for more complaints to get better data"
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
"q": "Replacing the 46 returned units with new ones is a:",
"o": [
"Corrective action",
"Correction",
"Preventive action",
"Root cause"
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
"q": "If analysis proves supplier B's fuses trip early, which action is a corrective action?",
"o": [
"Replacing the customer's unit",
"Apologizing to the client",
"Requiring supplier B to fix the fuse specification/process and verifying with incoming tests before resuming use",
"Holding inventory"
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
"q": "Applying the same fuse checks to the RC-300 line, which may adopt supplier B next year, is an example of:",
"o": [
"Correction",
"Containment",
"Root cause",
"Preventive action (horizontal deployment)"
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
"q": "Which \"Is / Is-Not\" comparison points most strongly to the new fuse?",
"o": [
"Is: Europe / Is-not: Asia",
"Is: lots 2411–2414 (supplier B fuse) / Is-not: lots 2401–2410 (old fuse) and RC-300",
"Is: weekdays / Is-not: weekends",
"Is: red color / Is-not: white color"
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
"q": "Why does 8D require two root causes in D4: occurrence AND escape?",
"o": [
"Because we must fix both why the defect was created and why our controls did not detect it before shipment",
"To double the paperwork",
"Because ISO 9001 forbids single causes",
"Because the client pays per root cause"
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
"q": "Who should be on the D1 team?",
"o": [
"Only the Quality Lead",
"Only senior management",
"Only the supplier",
"A cross-functional team: quality, design engineering, purchasing/supplier quality, production, and a sponsor with authority"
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
"q": "The client asks for an initial response within 24 hours. What should it include?",
"o": [
"The full root cause and permanent fix",
"Only an apology",
"Problem acknowledgement, the team, containment actions with quantities and locations, and a timeline for root cause",
"A request to stop sending complaints"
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
"q": "Which sentence is the most professional initial response?",
"o": [
"\"We will check and get back to you.\"",
"\"We acknowledge the E3 issue on lots 2411–2414. A cross-functional team is assigned. 2,400 units are on hold at our plant, and we propose screening the 1,800 units at your warehouse from tomorrow. Root cause analysis will be shared by 30 Nov.\"",
"\"This is the supplier's fault, not ours.\"",
"\"Only 46 units failed, that is not much.\""
],
"a": 1,
"e": "Cấu trúc: <b>acknowledge → team → containment (số lượng, vị trí) → timeline</b>. Với Client, nhà cung cấp của bạn là trách nhiệm của bạn.",
"w": [
"Không có hành động cụ thể.",
"",
"Đổ lỗi, Client chỉ làm việc với bạn.",
"Coi nhẹ vấn đề của Client."
]
},
{
"q": "What is the risk of jumping directly to \"change the supplier\" without analysis?",
"o": [
"None, it is decisive",
"Clients prefer quick supplier changes",
"It is always the supplier",
"If the true cause is elsewhere (e.g., assembly process or design margin), the problem continues and money is wasted"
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
"q": "Containment actions should be:",
"o": [
"Permanent and never removed",
"Only applied in the factory",
"Immediate, effective in protecting the customer, and kept in place until the permanent corrective action is verified",
"Optional"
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
"q": "Which data helps verify whether containment is effective?",
"o": [
"Number of meetings held",
"The supplier's apology letter",
"Results of screening (units checked, units failed) and new field returns from lots shipped after containment",
"The number of emails sent"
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
"q": "Screening 2,400 units found 21 with fuses tripping below spec. What is the defect rate in this sample?",
"o": [
"0.21%",
"About 0.88%",
"2.1%",
"8.8%"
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
"q": "In 8D, when should the team update FMEA and SOPs?",
"o": [
"D7 – Prevent recurrence",
"D3",
"D1",
"Never"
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
"q": "What does D6 \"validate\" mean?",
"o": [
"The team agrees the action sounds good",
"The supplier signs a letter",
"Data shows the corrective action works: e.g., fuses from the fixed process pass tests and field E3 returns fall back to ~0.1%",
"The 8D report is formatted nicely"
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
"q": "Which statement about blaming individuals in 8D is correct?",
"o": [
"8D focuses on process and system causes; \"operator error\" alone is rarely an acceptable root cause",
"Naming the responsible person is the main goal",
"Blame motivates people to report problems",
"Root causes must always be human"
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
"q": "The 8D and PDCA are related. Which mapping is reasonable?",
"o": [
"D8 = Plan",
"D1–D5 ≈ Plan, D6 ≈ Do/Check, D7 ≈ Act (standardize)",
"8D has no relation to PDCA",
"D3 = Act"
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
"q": "Module 3 roadmap: which tools will you use in D4 to find the root cause?",
"o": [
"Gantt chart and budget sheet",
"Fishbone (6M) to list possible causes, 5 Whys to drill down, and Pareto to prioritize",
"Only intuition",
"Only the client's opinion"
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
"q": "(Recap) The first priority when a field defect appears is:",
"o": [
"Waiting for more data",
"Writing the final report",
"Changing suppliers immediately",
"Containment to protect the customer"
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
"q": "(Recap) Replacing a customer's defective unit is a:",
"o": [
"Preventive action",
"Corrective action",
"Correction",
"Root cause"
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
"q": "(Recap) A good problem statement contains:",
"o": [
"The assumed root cause",
"Measurable facts: what, where, when, how many",
"The solution",
"The name of the person to blame"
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
"q": "(Recap) In 8D, root cause analysis covers:",
"o": [
"Both occurrence and escape (why not detected)",
"Only why the defect occurred",
"Only who made the mistake",
"Only the supplier's view"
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
"q": "(Recap) Updating FMEA and SOPs happens in:",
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
"q": "What goes in the \"head\" of the fishbone?",
"o": [
"The problem (effect) as defined in the problem statement",
"The solution",
"The name of the team leader",
"The most likely cause"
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
"q": "\"IQC only checks fuse appearance, not trip temperature\" belongs to which M?",
"o": [
"Man",
"Material",
"Measurement",
"Machine"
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
"q": "\"The WI does not specify maximum pressing force\" belongs to which M?",
"o": [
"Machine",
"Material",
"Mother Nature",
"Method"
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
"q": "\"Cold kitchens in European winter\" belongs to:",
"o": [
"Man",
"Measurement",
"Mother Nature (Environment)",
"Machine"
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
"q": "Which statement about a fishbone diagram is correct?",
"o": [
"It proves the root cause",
"It is only for manufacturing",
"It organizes potential causes; each likely cause must be verified with data",
"It must have exactly 6 causes"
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
"q": "Test data: supplier B fuses trip at 168–176 °C; the heating plate reaches up to 172 °C during cooking. What does this show?",
"o": [
"Some fuses trip within the normal operating range, which explains E3 after weeks of use",
"Fuses are fine",
"The heating plate is too cold",
"The test is invalid"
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
"q": "Old supplier fuses tripped at 183–188 °C. How does this strengthen the conclusion?",
"o": [
"It does not",
"It proves the old supplier was more expensive",
"It shows a clear difference between \"is\" (supplier B) and \"is-not\" (old supplier), consistent with the lot timing",
"It means the spec should be 170 °C"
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
"q": "The operator \"not wearing an anti-static wrist strap\" was raised. How should the team treat it?",
"o": [
"Conclude it is the root cause because it is a rule violation",
"Record it as a potential cause, check if it plausibly affects a thermal fuse, and deprioritize it if the data does not support it",
"Delete it from the diagram",
"Punish the operator"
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
"q": "During brainstorming, a manager says: \"This is obviously the new worker's fault.\" What should the facilitator do?",
"o": [
"Acknowledge it as one idea under \"Man\" and continue collecting ideas under all 6M without judging",
"Agree to save time",
"Remove the manager from the meeting",
"Stop the session"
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
"q": "Why is \"Machine: press force not checked since September\" worth verifying?",
"o": [
"Because machines are always the cause",
"Because September is a bad month",
"Excessive pressing force could damage the fuse and lower its trip point, so it is a plausible physical mechanism",
"It isn't worth verifying"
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
"q": "Fuses from supplier B tested before assembly also trip at 168–176 °C. What does this tell you about the press?",
"o": [
"The press is the root cause",
"Both are equally guilty",
"The test is wrong",
"The press is not needed to explain the defect; the issue exists in incoming material"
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
"q": "Which M should be used to capture \"Supplier B's fuse production process changed\"?",
"o": [
"Material",
"Method",
"Man",
"Measurement"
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
"q": "For a service process (e.g., slow warranty repair), which category set is often more suitable than 6M?",
"o": [
"No categories",
"4P/8P (Policies, Procedures, People, Place/Plant, etc.) or custom categories",
"Only Machine",
"Pareto bars"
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
"q": "The fishbone has 40 ideas. How should the team prioritize which to verify?",
"o": [
"Verify all 40 at once",
"Pick the ideas from the most senior person",
"Pick the cheapest ones",
"Use data (is/is-not, check sheets) and team voting on likelihood to select the top few, then verify them"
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
"q": "Which is the escape cause in this case?",
"o": [
"Fuse trips below nominal temperature",
"Cold winter kitchens",
"IQC did not test trip temperature for a new supplier's fuse, so the deviation was not detected",
"New operators"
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
"q": "Which corrective action addresses the escape cause?",
"o": [
"Ask operators to be more careful",
"Replace the customer's units",
"Hold inventory",
"Add trip-temperature sampling tests to IQC for thermal fuses, and require full qualification for any new supplier of safety-related parts"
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
"q": "Which English sentence best summarizes the fishbone outcome to the client?",
"o": [
"\"Of 6 potential cause categories, testing confirmed a material cause: supplier B fuses trip at 168–176 °C vs 185 °C nominal, overlapping the 172 °C operating peak. IQC did not test trip temperature, which is the escape cause.\"",
"\"We did a fishbone and found many causes.\"",
"\"It was the winter.\"",
"\"Our operators are new.\""
],
"a": 0,
"e": "Câu tóm tắt chuẩn: <b>phạm vi phân tích → nguyên nhân đã xác minh + dữ liệu → nguyên nhân lọt lưới</b>.",
"w": [
"",
"Không có kết luận.",
"Không có bằng chứng.",
"Không có bằng chứng."
]
},
{
"q": "What is the main limitation of fishbone analysis?",
"o": [
"It is too mathematical",
"It relies on the team's knowledge and does not by itself verify causes or show their relative impact",
"It can only show 3 causes",
"It requires special software"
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
"q": "When should a fishbone be revisited?",
"o": [
"Never, once drawn it is final",
"Every hour",
"Only during ISO audits",
"When verification rejects all likely causes, or new data (e.g., new failure modes) appears"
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
"q": "After finding the material cause, which tool helps drill down to WHY supplier B's fuses changed?",
"o": [
"Histogram",
"5 Whys",
"Gantt chart",
"RACI"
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
"q": "(Recap) A fishbone diagram:",
"o": [
"Proves the root cause",
"Organizes potential causes, which then need verification",
"Ranks causes by frequency",
"Shows trends over time"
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
"q": "(Recap) \"IQC does not test trip temperature\" is in which M?",
"o": [
"Man",
"Machine",
"Measurement",
"Material"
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
"q": "(Recap) The 6M includes:",
"o": [
"Money, Marketing, Media",
"Man, Machine, Method, Material, Measurement, Mother Nature",
"Manager, Meeting, Memo",
"Only Man and Machine"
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
"q": "(Recap) In brainstorming, the facilitator should:",
"o": [
"Judge each idea immediately",
"Limit ideas to three",
"Let the most senior person decide",
"Separate idea generation from evaluation"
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
"q": "(Recap) Fishbone gives breadth; which tool gives depth?",
"o": [
"Gantt",
"Histogram",
"Check Sheet",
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
"q": "Why 1: \"Why did RC-500 units show E3?\" Which answer is factual and verified?",
"o": [
"Because the thermal fuse tripped during normal cooking (tested: trip points 168–176 °C vs 172 °C operating peak)",
"Because Europe is cold",
"Because the operator was careless",
"Because of bad luck"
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
"q": "Why 2: \"Why did the fuse trip below its 185 °C nominal?\"",
"o": [
"Because supplier B changed to a new melting alloy in October with a lower melting point",
"Because LotusHome's press was too strong",
"Because the client used it wrongly",
"Because fuses always vary"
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
"q": "Why 3: \"Why did supplier B change the alloy without LotusHome knowing?\"",
"o": [
"Because the alloy was cheaper",
"Because LotusHome's email was down",
"Because there was no requirement for B to send a Product Change Notification (PCN)",
"Because suppliers never notify"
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
"q": "Why 4: \"Why was there no PCN requirement?\"",
"o": [
"Because B is dishonest",
"Because PCNs are illegal",
"Because there was no Quality Agreement with B; purchasing approved B based on price and samples only",
"Because the client did not ask for it"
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
"q": "Why 5: \"Why did purchasing approve B on price and samples alone?\"",
"o": [
"Because fuses are cheap",
"Because the purchaser wanted a bonus",
"Because the CEO said so",
"Because the supplier approval procedure did not require quality qualification (e.g., audit, PPAP, quality agreement) for safety-critical parts"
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
"q": "Which corrective action matches the root cause found at Why 5?",
"o": [
"Ask supplier B to apologize",
"Fire the purchaser",
"Revise the supplier approval procedure: classify safety-critical parts and require audit, PPAP/first-article testing and a quality agreement with PCN clause before approval",
"Buy only expensive fuses"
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
"q": "Do the \"Therefore\" check from the bottom up. Which chain is logical?",
"o": [
"No quality agreement → therefore the cooker heats too fast",
"Cheap alloy → therefore the client complains about price",
"E3 → therefore no quality agreement",
"No quality qualification → therefore no PCN clause → therefore the alloy change was unnoticed → therefore fuses trip early → therefore E3"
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
"q": "A team member wants to stop at Why 2: \"The supplier changed the alloy.\" What is the risk?",
"o": [
"None, it is the root cause",
"The action would only fix this supplier and this part; the system gap allowing uncontrolled changes would remain",
"The client will be too happy",
"5 Whys always needs exactly 5 levels"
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
"q": "Escape chain: \"Why was the defect not detected?\" Which root cause is most systemic?",
"o": [
"The IQC inspector missed it",
"The client tested too much",
"The fuses looked normal",
"The IQC inspection plan did not include a functional trip-temperature test for thermal fuses, and supplier B's outgoing test only checked trip at 185 °C, not the lower threshold"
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
"q": "What is \"Gemba\" and why does it matter in 5 Whys?",
"o": [
"A Japanese software tool",
"The actual place where work happens; going there lets you verify answers with facts instead of assumptions",
"A type of fuse",
"The meeting room"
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
"q": "Which answer is a poor \"Why\" response?",
"o": [
"\"The alloy's melting point is 12 °C lower (lab report #L-221).\"",
"\"Because people don't care about quality.\"",
"\"The approval procedure SP-PUR-02 has no quality criteria.\"",
"\"No PCN clause exists in the contract.\""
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
"q": "When is it appropriate to stop asking \"Why\"?",
"o": [
"After exactly 5 questions",
"When the team is tired",
"When you reach a cause that is within your control and, if fixed, would prevent recurrence",
"When you reach the CEO"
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
"q": "Which is a common weakness of 5 Whys?",
"o": [
"It is too complex for teams",
"It always finds the right answer",
"It can follow a single path and miss other contributing causes if not combined with data and other tools",
"It requires a statistician"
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
"q": "The answer at one level is \"Because the operator forgot.\" What should the next Why be?",
"o": [
"None, the root cause is found",
"\"Why was it possible to forget? What in the process made the step easy to miss (no checklist, no poka-yoke)?\"",
"\"Who hired this operator?\"",
"\"Why is the operator lazy?\""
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
"q": "What is a \"poka-yoke\"?",
"o": [
"A Japanese quality award",
"A type of audit",
"A mistake-proofing device or method that prevents or immediately detects errors",
"A training video"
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
"q": "Rank corrective actions from weakest to strongest.",
"o": [
"Eliminate the cause by design → poka-yoke → training → warning sign",
"Training is always the strongest",
"Warning sign/reminder → training → detection poka-yoke → eliminate the cause by design/system change",
"All actions are equally effective"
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
"q": "How should the 5 Whys results be documented for the client's 8D?",
"o": [
"The full chains for occurrence and escape, each answer with evidence, the root causes, and matching corrective actions with owners and dates",
"Only the final root cause",
"A photo of the whiteboard only",
"Nothing, it is internal"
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
"q": "Which English sentence best states the systemic root cause?",
"o": [
"\"The fuse was bad.\"",
"\"Supplier B cheated us.\"",
"\"Our supplier approval process did not require quality qualification or change-notification controls for safety-critical parts, allowing an unannounced alloy change to reach production.\"",
"\"Quality is everyone's job.\""
],
"a": 2,
"e": "Root cause viết chuẩn: <b>khuyết điểm của quy trình</b> + <b>hậu quả cụ thể</b>. Nhận trách nhiệm hệ thống của mình khiến Client tin bạn sẽ sửa tận gốc.",
"w": [
"Chỉ là triệu chứng.",
"Quy kết, không hệ thống.",
"",
"Khẩu hiệu, không phải root cause."
]
},
{
"q": "How can you verify the root cause before full rollout?",
"o": [
"Assume it is correct",
"Turn the cause on and off: fuses with the old alloy pass trip tests, fuses with the new alloy fail; and field returns drop after switching back",
"Ask the supplier if they agree",
"Wait for the next audit"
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
"q": "What is the link between 5 Whys and the next tool, Pareto?",
"o": [
"None",
"5 Whys ranks problems",
"Pareto replaces 5 Whys",
"When many problems compete for attention, Pareto helps decide which problem to run 5 Whys on first"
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
"q": "(Recap) 5 Whys should stop when:",
"o": [
"The meeting ends",
"Exactly five questions are asked",
"Someone is blamed",
"You reach a controllable cause that, if fixed, prevents recurrence"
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
"q": "(Recap) \"The operator forgot\" should lead to:",
"o": [
"Ending the analysis",
"Asking why the process allowed it",
"Firing the operator",
"Ignoring it"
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
"q": "(Recap) A mistake-proofing device is called:",
"o": [
"Kaizen",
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
"q": "(Recap) The strongest corrective action is usually:",
"o": [
"A warning sign",
"Eliminating the cause through design or system change",
"Retraining",
"An email reminder"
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
"q": "(Recap) Reading the chain bottom-up with \"therefore\" helps to:",
"o": [
"Replace data collection",
"Make the report longer",
"Check that the causal logic holds",
"Find who to blame"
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
"q": "Ranked by number of claims, which failure mode comes first?",
"o": [
"Lid hinge broken",
"Inner pot coating peeling (140)",
"E3 no heating",
"Display not lit"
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
"q": "What is the cumulative percentage of the top two failure modes by frequency?",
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
"q": "How many top categories are needed to exceed 75% of claims by frequency?",
"o": [
"1",
"3 (coating, hinge, display = 75%)",
"2",
"5"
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
"q": "Where should \"Other\" be placed on a Pareto chart?",
"o": [
"Always last, regardless of its size",
"In the middle according to its size",
"First, because it is important",
"It should be deleted"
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
"q": "Calculate the total cost of E3 claims.",
"o": [
"46 USD",
"600 USD",
"2,760 USD",
"4,600 USD"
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
"q": "Which failure mode has the highest total warranty cost?",
"o": [
"Coating peeling (1,120 USD)",
"Lid hinge (1,200 USD)",
"E3 no heating (2,760 USD)",
"Display (1,500 USD)"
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
"q": "What lesson does comparing the frequency and cost Paretos teach?",
"o": [
"Frequency is always the right measure",
"Pareto charts are unreliable",
"Cost is always the right measure",
"The priority depends on the metric; frequency, cost and severity (safety) can rank problems differently"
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
"q": "E3 is also a potential safety-related issue (thermal protection). How should it be prioritized?",
"o": [
"Top priority regardless of frequency, because safety and cost impact are highest",
"Low priority because it is only 11.5% of claims",
"Medium priority after coating and hinge",
"Ignore until claims exceed 100"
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
"q": "Total warranty cost for Q4 across all failure modes is:",
"o": [
"4,000 USD",
"9,600 USD",
"7,240 USD",
"2,760 USD"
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
"q": "What share of total warranty cost do E3 and Display together represent?",
"o": [
"21%",
"About 59%",
"38%",
"80%"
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
"q": "For coating peeling (140 claims), what would a nested Pareto look like?",
"o": [
"The same chart redrawn",
"A pie chart of all claims",
"A Gantt chart of repair dates",
"A second Pareto within coating claims, e.g., by pot supplier, production lot or usage condition"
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
"q": "What does the cumulative line on a Pareto chart show?",
"o": [
"The trend over time",
"The running total percentage as categories are added from largest to smallest",
"The control limits",
"The average of each bar"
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
"q": "After solving coating peeling completely, what happens to the Pareto?",
"o": [
"It stays the same",
"All problems disappear",
"A new ranking emerges; the next biggest issue (e.g., hinge) becomes the new focus",
"Pareto can no longer be used"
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
"q": "How do you verify that an improvement worked using Pareto?",
"o": [
"Draw it once at the start",
"Only count the top bar",
"Change categories after the improvement",
"Compare before-and-after Pareto charts using the same scale and time period length"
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
"q": "Which statement about the 80/20 rule is correct?",
"o": [
"It is an exact mathematical law",
"It is a rule of thumb indicating that a few causes usually drive most of the effect",
"It means 80% of staff are useless",
"It only applies to sales"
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
"q": "The team wants to work on all 6 failure modes at once. What is your advice?",
"o": [
"Good, more is better",
"Wait until next year",
"Only work on \"Other\"",
"Focus on the vital few (E3 for safety/cost, then coating and hinge for frequency) to get maximum impact with limited resources"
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
"q": "Which data source is NOT suitable for a reliable Pareto?",
"o": [
"Coded warranty claims with defined failure modes",
"Structured check sheets",
"Unclassified free-text complaints counted by gut feeling",
"NCR database"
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
"q": "Which English sentence best presents the Pareto results?",
"o": [
"\"Coating is the biggest, so we ignore E3.\"",
"\"We have many types of claims.\"",
"\"By frequency, coating, hinge and display account for 75% of Q4 claims. By cost, E3 alone is 38% of warranty spend and is safety-related, so it is our first priority, followed by coating and hinge.\"",
"\"All issues are equally important.\""
],
"a": 2,
"e": "Trình bày cả <b>hai góc nhìn</b> và kết luận ưu tiên rõ ràng. 2.760 ÷ 7.240 ≈ 38%.",
"w": [
"Bỏ qua chi phí và an toàn.",
"Không có insight.",
"",
"Trái với nguyên lý Pareto."
]
},
{
"q": "Pareto and Fishbone are often used together. In which order?",
"o": [
"Fishbone first to rank, then Pareto to list causes",
"Pareto to choose the biggest problem, then Fishbone/5 Whys to find its causes, then Pareto again on verified causes if needed",
"They should never be combined",
"Only use one of them"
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
"q": "What is the main purpose of the next tool, FMEA, compared with Pareto?",
"o": [
"FMEA anticipates potential failures before they happen and prioritizes prevention by risk",
"FMEA ranks past failures by frequency",
"FMEA is a type of control chart",
"FMEA replaces 8D"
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
"q": "(Recap) The Pareto principle suggests:",
"o": [
"Problems should be solved in alphabetical order",
"All causes are equal",
"80% of staff are unproductive",
"A few causes drive most of the effect"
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
"q": "(Recap) On a Pareto chart, \"Other\" goes:",
"o": [
"Last",
"In the middle",
"First",
"Nowhere"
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
"q": "(Recap) The frequency and cost Paretos can rank issues differently:",
"o": [
"False",
"True",
"Only for services",
"Only when there are 3 categories"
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
"q": "(Recap) A safety-related failure with low frequency should be:",
"o": [
"Ignored",
"Reviewed next year",
"Merged into \"Other\"",
"Prioritized"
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
"q": "(Recap) Pareto looks at the past; which tool anticipates future failures?",
"o": [
"Check Sheet",
"Histogram",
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
"q": "What does FMEA primarily aim to do?",
"o": [
"Analyze failures that already occurred",
"Identify potential failures and prioritize actions to prevent or detect them before they reach the customer",
"Calculate warranty costs",
"Schedule production"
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
"q": "Calculate the RPN for row #1 (S7, O6, D8).",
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
"q": "Calculate the RPN for row #2 (S10, O2, D4).",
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
"q": "Calculate the RPN for row #3 (S4, O5, D5).",
"o": [
"45",
"14",
"25",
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
"q": "Row #2 (RPN 80) has a lower RPN than row #3 (RPN 100). Should #3 get higher priority?",
"o": [
"No; row #2 has Severity 10 (fire risk), so it needs high priority regardless of a lower RPN",
"Yes, always follow RPN",
"Both should be ignored",
"Only if the client asks"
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
"q": "What does a Detection rating of 8 mean for row #1?",
"o": [
"The failure is very easy to detect",
"Current controls are unlikely to detect the failure before it reaches the customer",
"8 inspectors check the fuse",
"Detection is not relevant"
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
"q": "Which action would reduce the Occurrence rating of row #1?",
"o": [
"Redesigning the product to not need a fuse",
"Adding trip-temperature tests at IQC",
"Supplier quality agreement with PCN requirement, supplier audit, and approved alloy specification",
"Writing a warning in the manual"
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
"q": "Which action would improve (lower) the Detection rating of row #1?",
"o": [
"Changing the supplier's alloy",
"Reducing the cooker's price",
"Adding sampled trip-temperature testing at IQC for each fuse lot",
"Training sales staff"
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
"q": "After both actions, row #1 is re-rated: S7, O2, D3. What is the new RPN?",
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
"q": "How can the Severity of a failure mode be reduced?",
"o": [
"Only by changing the design so the effect is less severe",
"By better supplier control",
"By inspecting more",
"Severity can be negotiated with the client"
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
"q": "Row #1 did not exist in the FMEA before the E3 incident. What does this reveal?",
"o": [
"The FMEA was incomplete; field failures and 8D lessons must be fed back to update the FMEA",
"FMEA is useless",
"The incident was impossible to predict",
"FMEA should only be done once"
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
"q": "Which failure mode among #2 and #4 needs immediate attention due to safety severity?",
"o": [
"Neither",
"Both #2 (S10, fire risk) and #4 (S9, shock risk)",
"Only #4",
"Only #2"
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
"q": "For row #4 (cord pinched, cause: routing not guided), which is the strongest action?",
"o": [
"Add a fixed cord guide/clip in the design or fixture so the cord can only be routed correctly (poka-yoke), plus a 100% hi-pot test",
"Add a visual inspection at the end of the line",
"Remind operators to route cords carefully",
"Lower the Severity to 5"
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
"q": "Row #5 (label misprint) has RPN 24. What is a sensible approach?",
"o": [
"Launch a big project immediately",
"Rate it S10 to be safe",
"Delete the row",
"Keep monitoring; act if complaints increase, while focusing resources on high-priority rows"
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
"q": "Who should participate in an FMEA session?",
"o": [
"A cross-functional team: design, process engineering, production, quality, and supplier quality when relevant",
"Only the Quality Lead",
"Only the client",
"Only new employees"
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
"q": "When should a PFMEA be updated?",
"o": [
"Only when the client requests",
"Every 10 years",
"Whenever processes, materials, suppliers or designs change, and after field failures or significant nonconformities",
"Never after approval"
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
"q": "What is the relationship between FMEA and the Control Plan?",
"o": [
"The Control Plan replaces FMEA",
"They are unrelated",
"The FMEA identifies risks and controls; the Control Plan documents how those controls are executed in production (what, how, frequency, reaction plan)",
"FMEA is only for suppliers"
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
"q": "Which statement best describes Action Priority (AP) in AIAG–VDA FMEA?",
"o": [
"It is identical to RPN",
"It is only for software",
"It ignores Severity",
"It uses tables that weigh Severity first, then Occurrence, then Detection, to rate actions High/Medium/Low"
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
"q": "Which English sentence best summarizes the FMEA update for the client?",
"o": [
"\"We updated the FMEA.\"",
"\"We added 'thermal fuse trips early' to the PFMEA (S7/O6/D8, RPN 336). After supplier change control and IQC trip testing, it is re-rated O2/D3 (RPN 42). Safety items #2 and #4 are rated High priority with poka-yoke and 100% hi-pot actions.\"",
"\"FMEA is not useful for this problem.\"",
"\"All RPNs are below 1,000, so we are safe.\""
],
"a": 1,
"e": "Báo cáo FMEA chuẩn: <b>failure mode mới → rating trước → hành động → rating sau → các mục an toàn</b>.",
"w": [
"Thiếu nội dung.",
"",
"Sai.",
"Hiểu sai thang điểm."
]
},
{
"q": "Module 3 summary: which flow best represents RCA and risk prevention?",
"o": [
"Define the problem &amp; contain (8D D1–D3) → Pareto to prioritize → Fishbone + 5 Whys to find and verify root causes → corrective/preventive actions → update FMEA &amp; Control Plan to prevent recurrence",
"Blame → fix → forget",
"FMEA only, never analyze failures",
"Pareto only"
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
"summary": "Thiết kế bộ KPI cân bằng giữa chỉ số kết quả (lagging) và chỉ số dẫn dắt (leading), cây KPI và cách đặt target có ý nghĩa.",
"time": "25 phút",
"sections": [
{
"ic": "📈",
"h": "KPI là gì trong quản trị dự án/vận hành?",
"html": "<p><b>KPI (Key Performance Indicator)</b> là số ít chỉ số quan trọng nhất cho biết mục tiêu có đang đạt được hay không. Không phải mọi chỉ số đều là KPI: một dashboard 50 chỉ số thường che mất 5 chỉ số thực sự quan trọng.</p>\n<ul>\n<li><b>Lagging KPI (chỉ số kết quả):</b> đo kết quả đã xảy ra, khó thay đổi ngay. Ví dụ: tỉ lệ khiếu nại, chi phí bảo hành, On-Time Delivery tháng trước.</li>\n<li><b>Leading KPI (chỉ số dẫn dắt):</b> đo hoạt động/điều kiện <b>dự báo</b> kết quả tương lai, có thể tác động ngay. Ví dụ: % công nhân được đào tạo, % FAI đạt lần đầu, % nhà cung cấp được audit đúng hạn.</li>\n</ul>\n<div class=\"note\">💡 Ví dụ dễ nhớ: giảm cân. <b>Lagging</b> = cân nặng (kết quả). <b>Leading</b> = calo nạp vào mỗi ngày, số buổi tập mỗi tuần (hành vi dẫn tới kết quả).</div>\n"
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
"q": "(Recap) RPN is calculated as:",
"o": [
"S + O + D",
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
"q": "(Recap) A row with S10, O2, D4 (RPN 80) vs S4, O5, D5 (RPN 100):",
"o": [
"Neither needs action",
"Only RPN matters",
"Both are low priority",
"The S10 row deserves high priority due to severity"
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
"q": "(Recap) Severity can only be reduced by:",
"o": [
"Inspection",
"Design change",
"Supplier control",
"Negotiation"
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
"q": "(Recap) A Detection rating of 10 means:",
"o": [
"Always detected",
"10 inspectors",
"Almost impossible to detect with current controls",
"Detection not needed"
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
"q": "(Recap) After a field failure, the FMEA should be:",
"o": [
"Only shown to auditors",
"Left unchanged",
"Deleted",
"Updated with the new failure mode and lessons learned"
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
"q": "Which metric on the dashboard is a lagging KPI?",
"o": [
"% new suppliers qualified before first order",
"% operators trained on current SOP",
"Warranty cost (USD)",
"FAI first-pass rate"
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
"q": "Which metric is a leading indicator for future complaints?",
"o": [
"Customer complaints per 10k units",
"Warranty cost",
"Last month's revenue",
"% new suppliers qualified before first order"
],
"a": 3,
"e": "Nhà cung cấp chưa được đánh giá (như sự cố fuse) → rủi ro lỗi tương lai. Chỉ số 60% hôm nay <b>dự báo</b> vấn đề vài tháng sau.",
"w": [
"Lagging.",
"Lagging.",
"Không phải chỉ số chất lượng dẫn dắt.",
""
]
},
{
"q": "Looking at Sep–Nov, how are the leading KPIs trending?",
"o": [
"All improving",
"They are irrelevant",
"Training and FAI first-pass rate are declining, and supplier qualification is far below target, signalling future quality risk",
"They exactly match complaints"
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
"q": "OTD went 97% → 94% → 96%. What is the most reasonable reading?",
"o": [
"Delivery is in crisis",
"OTD is perfect",
"October missed the target, November recovered; watch the trend rather than react to a single month",
"The target should be lowered to 90%"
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
"q": "Complaints per 10k units rose from 6.1 to 9.0. What is the relative increase?",
"o": [
"2.9%",
"About 48%",
"32%",
"148%"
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
"q": "Why should a KPI definition include formula, data source, frequency and owner?",
"o": [
"To make the dashboard look complex",
"So that everyone calculates it the same way, trusts the number, and knows who is accountable",
"Because ISO requires 4 fields",
"Only for external auditors"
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
"q": "A manager sets the KPI \"Number of NCRs raised\" with target \"as low as possible\". What is the risk?",
"o": [
"NCRs will become too detailed",
"None, fewer NCRs always means better quality",
"Staff may stop reporting nonconformities to make the number look good (Goodhart's law)",
"Auditors dislike NCRs"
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
"q": "Which pair of KPIs is balanced to avoid sub-optimization?",
"o": [
"OTD only",
"On-Time Delivery together with outgoing quality (e.g., OQC lot rejection rate)",
"First Pass Yield only",
"Number of meetings and emails"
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
"q": "The CEO wants a dashboard with 45 KPIs. What is your advice?",
"o": [
"Agree, more data is better",
"Avoid dashboards entirely",
"Show only one KPI",
"Keep 5–8 key KPIs at management level, with supporting metrics available in drill-down"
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
"q": "Which is a well-defined KPI?",
"o": [
"\"Improve quality soon\"",
"\"Fewer problems\"",
"\"Customer complaints per 10,000 units shipped, monthly, from the CRM; baseline 9.0, target ≤ 5.0 by end of Q2; owner: Quality Lead\"",
"\"Happy clients\""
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
"q": "Why normalize complaints \"per 10,000 units\" instead of using the raw count?",
"o": [
"It makes the number smaller",
"Clients prefer large numbers",
"Raw counts rise with volume; a rate allows fair comparison across months with different shipments",
"It hides problems"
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
"q": "In a KPI tree for Cost of Poor Quality (COPQ), which item is an external failure cost?",
"o": [
"Scrap at the line",
"Warranty repairs and customer returns",
"Calibration costs",
"Training costs"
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
"q": "Which category does \"supplier qualification audits\" belong to in the cost of quality model?",
"o": [
"Appraisal cost",
"Internal failure cost",
"External failure cost",
"Prevention cost"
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
"q": "Which RAG rule is clearest for \"Complaints per 10k (target ≤ 5)\"?",
"o": [
"Green ≤ 5.0; Amber 5.1–6.0; Red &gt; 6.0",
"Green if the manager feels good",
"Red whenever any complaint occurs",
"Colors chosen randomly each month"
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
"q": "Training compliance fell to 85%. What is the best leading-KPI-driven action?",
"o": [
"Wait for complaints to rise further",
"Remove the KPI from the dashboard",
"Investigate why (new hires, SOP revisions without training), set a recovery plan with owners, and track weekly until back to 100%",
"Change the target to 85%"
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
"q": "Which English sentence best presents the dashboard to management?",
"o": [
"\"Quality is bad because of the factory.\"",
"\"Some numbers are red, some are green.\"",
"\"Lagging indicators are red: complaints rose 48% to 9.0 per 10k and warranty cost hit 7,240 USD. Leading indicators explain why: supplier qualification is at 60% and training at 85%. We propose recovery plans on both, reviewed weekly.\"",
"\"Everything is fine except complaints.\""
],
"a": 2,
"e": "Cấu trúc kể chuyện bằng KPI: <b>lagging (chuyện gì xảy ra) → leading (vì sao) → hành động</b>.",
"w": [
"Không dựa trên dữ liệu.",
"Không có insight.",
"",
"Bỏ qua tín hiệu dẫn dắt."
]
},
{
"q": "What is the typical time relationship between leading and lagging KPIs?",
"o": [
"Lagging changes first",
"Leading indicators move first; lagging indicators reflect the effect later",
"They always move at the same time",
"There is no relationship"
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
"q": "How can you validate that a leading KPI really predicts the lagging result?",
"o": [
"Assume it does",
"Analyze historical data to check that changes in the leading KPI are followed by changes in the lagging KPI",
"Ask the client",
"Use only one month of data"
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
"q": "Which is a leading KPI for the warranty repair service?",
"o": [
"Average customer satisfaction last quarter",
"% of top-10 spare parts in stock at the repair center each day",
"Number of complaints last month",
"Total warranty cost last year"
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
"q": "Summary: what makes a KPI system effective for Project Lotus?",
"o": [
"A small, balanced set of well-defined lagging and leading KPIs with owners, targets and regular review that triggers action",
"Many KPIs, updated yearly",
"Only lagging KPIs reported to the client",
"Only leading KPIs"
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
"q": "(Recap) Warranty cost is a:",
"o": [
"OLA",
"Leading KPI",
"SLA",
"Lagging KPI"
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
"q": "(Recap) % suppliers qualified before first order is a:",
"o": [
"Lagging KPI",
"Leading KPI",
"Penalty",
"Cost"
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
"q": "(Recap) Goodhart's law warns that:",
"o": [
"Targets should be secret",
"All KPIs are useless",
"When a measure becomes a target, people may game it",
"KPIs must be daily"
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
"q": "(Recap) Why normalize complaints per 10,000 units?",
"o": [
"To hide data",
"To make numbers larger",
"To compare fairly across different volumes",
"Because clients require it"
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
"q": "(Recap) Supplier audits belong to which cost of quality category?",
"o": [
"Internal failure",
"Prevention",
"Appraisal",
"External failure"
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
"q": "What is the key difference between an SLA and a KPI?",
"o": [
"They are the same",
"An SLA is a contractual commitment to a customer with consequences; a KPI is an internal performance measure",
"KPIs are always contractual",
"SLAs are internal only"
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
"q": "Was the P1 response SLA met in November?",
"o": [
"No, the commitment is 100% within 4 hours and one ticket took 6 hours",
"Yes, 18 of 19 is 95%",
"Yes, because it was only one ticket",
"Cannot be determined"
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
"q": "What is the standard repair resolution performance before exclusions?",
"o": [
"95%",
"112%",
"34%",
"About 89.5%"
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
"q": "22 late tickets fall under the contractual exclusion. What is the adjusted performance?",
"o": [
"89.5%",
"98%",
"100%",
"About 94.9%, still below 95%"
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
"q": "How much service credit is owed for November if both P1 response and repair resolution are breached?",
"o": [
"1,000 USD",
"4,000 USD",
"2,000 USD",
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
"q": "Which internal issue is the main driver of repair resolution breaches?",
"o": [
"The hotline FCR",
"The warehouse OLA: parts delivered in 3.5 days vs a 1-day commitment",
"The client's complaints",
"P1 response time"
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
"q": "What is an OLA?",
"o": [
"An agreement with the end customer",
"A government regulation",
"An internal agreement between departments that supports meeting the external SLA",
"A type of audit"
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
"q": "Why should the internal SLO be tighter than the SLA (e.g., 97% vs 95%)?",
"o": [
"To punish staff",
"To create a buffer so that normal variation does not cause contractual breaches",
"Because clients ask for it",
"It should be looser"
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
"q": "Which is a leading indicator for the repair resolution SLA?",
"o": [
"Total service credits paid this year",
"Last month's SLA result",
"Number of open tickets older than 5 days (aging) today",
"Customer satisfaction score last quarter"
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
"q": "Which escalation rule is most useful?",
"o": [
"Escalate after the SLA is breached",
"Alert the team lead when 75% of the SLA time has elapsed without resolution, and the service manager at 90%",
"Never escalate",
"Escalate every ticket immediately"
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
"q": "The P1 ticket took 6 hours. What should be done beyond paying the credit?",
"o": [
"Perform a root cause analysis (why was it 6 hours?) and implement a corrective action, then report it to the client",
"Nothing, the credit settles it",
"Delete the ticket",
"Reclassify it as P2 after the fact"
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
"q": "The team proposes reclassifying some P1 tickets as P2 to avoid breaches. What is the issue?",
"o": [
"It games the metric, hides safety risk and damages client trust; classification must follow agreed criteria",
"No issue, it improves the numbers",
"P2 is always better",
"The client will not notice"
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
"q": "Which SLA definition is the most precise?",
"o": [
"\"Repairs will be done quickly.\"",
"\"We will try our best.\"",
"\"95% of standard repair tickets resolved within 7 working days from receipt of a complete warranty claim, measured monthly; exclusions per Annex B.\"",
"\"Repairs within a week.\""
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
"q": "What does First Contact Resolution (FCR) measure?",
"o": [
"The share of requests resolved during the first contact without follow-up",
"How fast the first reply is sent",
"The number of contacts per day",
"Customer satisfaction"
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
"q": "The client wants to tighten the resolution SLA to 5 days. What should you do before agreeing?",
"o": [
"Agree immediately",
"Analyze capability: current performance, OLA lead times and required resources; propose a feasible SLA with any conditions or price impact",
"Refuse without analysis",
"Agree and hope"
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
"q": "Which report structure is best for the monthly SLA review with the client?",
"o": [
"Only service credits",
"Only green results",
"A list of all tickets",
"SLA-by-SLA results vs target, breaches with root cause and actions, trend over 3–6 months, and risks for next month"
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
"q": "Which English sentence best reports the November SLA status?",
"o": [
"\"We had a few delays.\"",
"\"The warehouse is the problem, not us.\"",
"\"Two SLAs were breached in November: P1 response (18/19 within 4h) and standard repair (94.97% after exclusions vs 95%). The driver is parts lead time of 3.5 days vs a 1-day internal OLA. Service credit of 2,000 USD applies; a parts-buffer CAPA is in progress.\"",
"\"All SLAs were basically met.\""
],
"a": 2,
"e": "Minh bạch, số liệu chính xác, chỉ ra nguyên nhân và hành động. Nhận trách nhiệm thay vì đổ cho bộ phận nội bộ.",
"w": [
"Mơ hồ.",
"Client chỉ làm việc với bạn.",
"",
"Sai sự thật."
]
},
{
"q": "Which action best attacks the root cause of the repair SLA breaches?",
"o": [
"Hire more hotline staff",
"Extend the SLA to 14 days unilaterally",
"Pay the service credit every month",
"Implement a buffer stock for the top fast-moving spare parts and make the 1-day warehouse OLA a tracked KPI"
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
"q": "Why are clearly defined exclusions important in an SLA?",
"o": [
"To fairly exclude cases outside the provider's control and prevent disputes",
"To avoid all penalties",
"To make the contract longer",
"Exclusions are not allowed"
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
"q": "Summary: what makes SLA management proactive rather than reactive?",
"o": [
"Counting breaches at month-end",
"Avoiding SLA discussions with the client",
"Paying service credits promptly",
"Internal SLOs with buffer, OLAs supporting SLAs, leading indicators like ticket aging, and time-based escalation before breach"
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
"q": "(Recap) An SLA is:",
"o": [
"A contractual service commitment to a customer with consequences",
"An internal KPI only",
"An internal department agreement",
"A type of audit"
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
"q": "(Recap) An internal agreement supporting an SLA is an:",
"o": [
"OLA",
"SLO",
"SLI",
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
"q": "(Recap) The internal SLO should be:",
"o": [
"Looser than the SLA",
"Equal to zero",
"Tighter than the SLA to create a buffer",
"Secret from the team"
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
"q": "(Recap) 340 resolved on time out of 358 eligible tickets is about:",
"o": [
"89.5%",
"100%",
"95.0% (94.97%)",
"85%"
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
"q": "(Recap) A leading indicator for resolution SLA is:",
"o": [
"Last month's breach count",
"Annual credits paid",
"Ticket aging today",
"Last year's CSAT"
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
"q": "What is the main difference between corrective and preventive action?",
"o": [
"They are identical",
"Corrective is cheaper",
"Preventive is done after the problem occurs",
"Corrective addresses the cause of an existing problem; preventive addresses the cause of a potential problem"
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
"q": "C-027 lists \"Operator error\" as root cause and \"Retrain operators\" as action; scratches recurred. What went wrong?",
"o": [
"The operators did not attend training",
"The CAPA was closed too late",
"Scratches cannot be prevented",
"The root cause analysis stopped at human error; training is a weak action that did not address the system cause (e.g., fixture contact point)"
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
"q": "What should happen to C-027 now?",
"o": [
"Leave it closed, open a new CAPA with a different number",
"Retrain operators again",
"Reopen it (or link a new CAPA to it), redo the root cause analysis and record it as ineffective in the CAPA KPIs",
"Delete it"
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
"q": "C-031 was implemented on 30/11. Can it be closed today (15/12)?",
"o": [
"Yes, the action is done",
"Not yet; effectiveness must be verified with data over the agreed period (e.g., 3 fuse lots pass trip tests and field E3 returns fall to baseline)",
"Yes, if the supplier agrees",
"No, CAPAs can never be closed"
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
"q": "Which is a good effectiveness criterion for C-031?",
"o": [
"\"The procedure was updated.\"",
"\"Management is satisfied.\"",
"\"All safety-part suppliers audited; next 3 fuse lots pass trip tests; E3 field rate ≤ 0.1% for 3 consecutive months\"",
"\"No one complained this week.\""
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
"q": "C-020 is 45 days overdue. Why is this a concern for an ISO 9001 audit?",
"o": [
"It isn't, overdue CAPAs are normal",
"The auditor only checks closed CAPAs",
"Calibration is not part of ISO",
"Overdue CAPAs suggest the improvement system is not effective and the original nonconformity may escalate to major at the next audit"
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
"q": "Should every minor defect trigger a formal CAPA?",
"o": [
"Yes, always",
"Only if the client asks",
"No, CAPA is only for audits",
"No; use risk-based criteria (severity, recurrence, customer impact) to decide, and handle minor one-offs with simple corrections"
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
"q": "Which CAPA KPI would reveal the C-027 type of problem?",
"o": [
"Effectiveness rate / reopen rate (% of CAPAs where the problem recurred)",
"Number of CAPAs opened",
"Average length of CAPA reports",
"Number of meetings"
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
"q": "The CAPA dashboard shows 92% on-time closure but a 30% reopen rate. What does this suggest?",
"o": [
"The CAPA system is excellent",
"The reopen rate is irrelevant",
"CAPAs are being closed on time but many are ineffective; root cause depth and effectiveness checks must be strengthened",
"Owners are working too slowly"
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
"q": "Which trigger is a source of preventive action rather than corrective action?",
"o": [
"A customer complaint about E3",
"A High-priority FMEA row with no failure yet, or an adverse trend on a control chart still within spec",
"An audit nonconformity",
"An SLA breach"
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
"q": "Who should own a CAPA?",
"o": [
"The Quality department always",
"The process owner with authority to implement the change, supported by Quality",
"The client",
"Nobody specific"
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
"q": "What is the correct order of the CAPA process?",
"o": [
"Close → implement → investigate",
"Investigate → close → contain",
"Implement → identify → close",
"Identify → contain/correct → investigate root cause → plan → implement → verify effectiveness → close"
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
"q": "C-032 (buffer stock) is due 20/12. What is the best way to track it?",
"o": [
"Wait and ask on 20/12",
"Remove the deadline",
"Break it into milestones (parts list, purchase order, stock in place, OLA tracking started) with owners and check progress weekly",
"Assume it will be on time"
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
"q": "How does CAPA relate to PDCA?",
"o": [
"They are unrelated",
"CAPA is a PDCA loop: plan (root cause, actions), do (implement), check (verify effectiveness), act (standardize and close or rework)",
"CAPA replaces PDCA",
"PDCA is only for production"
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
"q": "Which documentation should accompany a closed CAPA?",
"o": [
"Problem description, containment, root cause evidence, actions, updated documents (SOP/FMEA), effectiveness data, and approval",
"Only the closing date",
"Only the owner's signature",
"Nothing, it is closed"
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
"q": "The CAPA backlog is growing. Which management action is most effective?",
"o": [
"Review CAPAs in a regular management meeting, prioritize by risk, escalate overdue items and allocate resources",
"Close old CAPAs without verification",
"Stop opening new CAPAs",
"Blame CAPA owners in public"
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
"q": "Which English sentence best reports CAPA status to the client?",
"o": [
"\"All CAPAs are progressing well.\"",
"\"Of 4 active CAPAs, C-031 (E3) is implemented and under a 3-month effectiveness check; C-032 (parts buffer) is on track for 20 Dec; C-027 has been reopened after recurrence with a new root cause analysis; C-020 is overdue and escalated to the plant manager.\"",
"\"We closed most of them.\"",
"\"CAPA is an internal matter.\""
],
"a": 1,
"e": "Báo cáo CAPA chuẩn: <b>tình trạng từng CAPA + bước tiếp theo + vấn đề cần lãnh đạo hỗ trợ</b>.",
"w": [
"Không trung thực.",
"",
"Không có chi tiết.",
"Client thường có quyền theo dõi CAPA liên quan đến họ."
]
},
{
"q": "The CAPA for the hi-pot calibration issue (Module 2) included \"daily verification with a golden sample\". This action mainly improves:",
"o": [
"Detection of drift, shrinking the suspect product window",
"Occurrence of drift",
"Severity",
"Price"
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
"q": "Why should \"effectiveness check\" criteria be defined when the CAPA is opened, not at closure?",
"o": [
"To avoid moving the goalposts and ensure the check is objective",
"To save paper",
"Because the client requires it",
"It doesn't matter when"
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
"q": "Summary: what distinguishes a strong CAPA system?",
"o": [
"Risk-based triggers, verified root causes, strong system-level actions, effectiveness verification before closure, and management review of aging and recurrence",
"Many CAPAs closed quickly",
"Only containment actions",
"Training as the default action"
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
"q": "(Recap) A CAPA can be closed when:",
"o": [
"The action is implemented",
"The owner is busy",
"Effectiveness has been verified with data",
"The client stops asking"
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
"q": "(Recap) \"Operator error → retrain\" usually indicates:",
"o": [
"A strong CAPA",
"A shallow root cause and weak action",
"A preventive action",
"A good effectiveness check"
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
"q": "(Recap) Who should own a CAPA?",
"o": [
"Always QA",
"No one",
"The client",
"The process owner with authority to change the process"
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
"q": "(Recap) Which is a preventive action trigger?",
"o": [
"A customer complaint",
"An audit NC",
"An SLA breach",
"A high-priority FMEA risk with no failure yet"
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
"q": "(Recap) Effectiveness criteria should be set:",
"o": [
"Only for audits",
"At closure",
"Never",
"When the CAPA is opened"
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
"q": "What is wrong with row #1 \"Improve supplier quality / Purchasing team / ASAP\"?",
"o": [
"Nothing, it is clear",
"\"What\" is vague with no deliverable, \"Who\" is a team rather than one person, and \"When\" is not a date",
"Only the status is missing",
"It should be assigned to the client"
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
"q": "Rewrite row #1. Which is best?",
"o": [
"\"Add PCN clause and quality requirements to contracts of all 8 safety-part suppliers – Owner: Mr. Tuan (Purchasing Mgr) – Due 31/01 – Expected: 100% contracts signed\"",
"\"Improve suppliers a lot – Purchasing – Soon\"",
"\"Suppliers must be better – Everyone – Q1\"",
"\"Talk to suppliers – Team – TBD\""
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
"q": "Row #5 \"Be more careful with quality / Everyone / Always\" should be:",
"o": [
"Kept as a motivational reminder",
"Assigned to the CEO",
"Removed or replaced by a specific action, because it is a slogan with no deliverable, owner or date",
"Marked Done"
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
"q": "In 5W1H, what does \"Why\" add to each action?",
"o": [
"The link to the root cause, KPI or risk the action addresses",
"The cost",
"The location",
"The owner"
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
"q": "Row #3 is Red because the pad supplier is late. What is the right response?",
"o": [
"Silently change the date to 15/02",
"Record the reason, agree a recovery plan (alternative supplier or partial rollout), propose a new approved date, and flag the impact on the complaint KPI",
"Mark it Done to keep the plan green",
"Cancel the action"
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
"q": "Row #4 is \"Done\". What additional status would add value?",
"o": [
"Nothing more is needed",
"\"Archived\"",
"\"Forgotten\"",
"\"Verified\": training effectiveness checked (e.g., quiz results, observed compliance, training KPI back to 100%)"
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
"q": "What is the total estimated cost of the planned actions?",
"o": [
"13,500 USD",
"12,500 USD",
"15,000 USD",
"9,500 USD"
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
"q": "Which 5W2H element does the cost analysis answer?",
"o": [
"How much",
"Where",
"Why",
"Who"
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
"q": "Warranty cost was 7,240 USD in November. If actions cut it to 4,000 USD/month, how fast is the 13,500 USD investment paid back?",
"o": [
"About 4–5 months",
"About 1 month",
"About 12 months",
"Never"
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
"q": "Which \"When\" is best for an action plan?",
"o": [
"\"ASAP\"",
"\"Start 06/01, complete 31/01\"",
"\"Q1\"",
"\"When possible\""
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
"q": "Why should each action have exactly one accountable owner?",
"o": [
"To reduce headcount",
"Shared ownership blurs accountability; one named person ensures someone drives and reports progress",
"Because others are not allowed to help",
"It is a legal requirement"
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
"q": "How often should the action plan be reviewed for a 6-month improvement program?",
"o": [
"Weekly at working level and monthly with management/client",
"Once at the end",
"Every day with the client",
"Never"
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
"q": "Which column helps confirm that the action plan achieves the goal (≤ 5 complaints per 10k)?",
"o": [
"Owner's phone number",
"Font color",
"Expected result / linked KPI with a target, tracked against actual",
"Number of attachments"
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
"q": "Row #2 shows \"3/8\" suppliers audited by mid-December with a due date of 28/02. How should it be assessed?",
"o": [
"Red, because only 38% is done",
"Done",
"Likely on track if the audit schedule shows the remaining 5 planned before 28/02; verify against the schedule",
"Cancelled"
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
"q": "Which is the best \"How\" for row #3 (rubber pads rollout)?",
"o": [
"\"Do it well\"",
"\"Ask the supplier\"",
"\"Install pads per drawing D-PAD-02 line by line (L1–L6), verify scratch rate for 1 week per line, update WI-L2-05 Rev 03 and train operators\"",
"\"Same as before\""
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
"q": "The client asks for an action plan within 2 days. Which format is most appropriate?",
"o": [
"An email saying \"we are working on it\"",
"A 40-page report",
"A verbal promise in a call",
"A one-page table: action, why (root cause/KPI), owner, due date, status, expected result, with a summary of the goal and budget"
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
"q": "An action's owner leaves the company. What should happen?",
"o": [
"Reassign it to a named person immediately, hand over context, and confirm the due date",
"The action continues without an owner",
"Close the action",
"Wait for the replacement hire"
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
"q": "Which English sentence best summarizes the action plan to the client?",
"o": [
"\"We have a plan.\"",
"\"We will do our best.\"",
"\"Everything is green.\"",
"\"Our plan to cut complaints from 9.0 to ≤ 5.0 per 10k by 30 June has 6 actions with named owners. Training is done and verified; supplier audits are on track (3/8); the pad rollout is red due to a supplier delay, with a recovery plan to 31 Jan. Budget: 13,500 of 15,000 USD.\""
],
"a": 3,
"e": "Tóm tắt chuẩn: <b>mục tiêu → số hành động + owner → trạng thái nổi bật (cả xanh và đỏ) → ngân sách</b>.",
"w": [
"Không có nội dung.",
"Không cam kết.",
"Không trung thực.",
""
]
},
{
"q": "How does a 5W1H Action Plan connect to CAPA?",
"o": [
"It doesn't",
"CAPA actions are written and tracked using 5W1H so that each corrective/preventive action is specific, owned and dated",
"CAPA replaces the action plan",
"5W1H is only for marketing"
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
"q": "Summary: which statement best describes an effective action plan?",
"o": [
"A plan that never changes",
"A long list of ideas without owners",
"Specific actions with a deliverable, one owner, a firm date, a clear method and cost, linked to a KPI, reviewed regularly with honest RAG status",
"A plan only shared when finished"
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
"q": "(Recap) \"Improve quality / Team / ASAP\" is weak because:",
"o": [
"It has a budget",
"It is too detailed",
"It has too many owners named",
"What, Who and When are all vague"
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
"q": "(Recap) \"How much\" in 5W2H refers to:",
"o": [
"Cost or resources",
"Location",
"Reason",
"Deadline"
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
"q": "(Recap) When an action is late, you should:",
"o": [
"Silently change the date",
"Report the reason, a recovery plan and an approved new date",
"Mark it Done",
"Delete it"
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
"q": "(Recap) 13,500 USD investment saving 3,240 USD/month pays back in about:",
"o": [
"1 month",
"24 months",
"12 months",
"4 months"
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
"q": "(Recap) \"Done\" versus \"Verified\" means:",
"o": [
"They are the same",
"Done = action completed; Verified = effectiveness proven",
"Verified comes before Done",
"Done needs client approval"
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
"q": "In RACI, what does \"A – Accountable\" mean?",
"o": [
"The single person ultimately answerable for the outcome, who approves or signs off",
"The person doing the work",
"Anyone who should be informed",
"A person who gives advice"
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
"q": "What is wrong with the \"Approve change\" row?",
"o": [
"It has three A's (Purchasing Mgr, Quality Lead, Plant Mgr); there must be exactly one Accountable",
"It has no R",
"The client should be Accountable",
"Nothing is wrong"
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
"q": "What is wrong with the \"Update FMEA &amp; Control Plan\" row?",
"o": [
"It has too many A's",
"The client must be R",
"It has no R and no A, so nobody will do or own it",
"FMEA does not need updating"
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
"q": "Which is the difference between Consulted and Informed?",
"o": [
"There is no difference",
"Consulted is only for external parties",
"Informed people approve; Consulted do the work",
"Consulted gives input before the decision (two-way); Informed is told after the decision (one-way)"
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
"q": "In the row \"Notify client of change\", the Quality Lead is \"R/A\". Is this acceptable?",
"o": [
"Yes; one person can be both Responsible and Accountable for the same activity",
"No, R and A must always be different people",
"No, the client must be A",
"No, R/A is forbidden in RACI"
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
"q": "Why is the client listed as \"C\" for \"Approve change\"?",
"o": [
"Because the client approves all internal changes",
"Because changes to safety-related parts often require client consultation or notification per the quality agreement",
"Because the client is Responsible",
"It is a mistake"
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
"q": "A person appears as R in 14 of 20 activities. What is the risk?",
"o": [
"None, they are productive",
"They should be removed",
"They should also be A for all",
"Overload and a single point of failure; work should be rebalanced"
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
"q": "Which RACI checks are standard? (Choose the best set)",
"o": [
"Each row has many A's; no R is needed",
"Fill every cell with a letter",
"Only check that the CEO appears everywhere",
"Each row has exactly one A, at least one R; avoid excessive C's; review columns for overload or missing roles"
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
"q": "Project Lotus result: complaints 4.6 per 10k vs target ≤ 5. What was the overall reduction from the 9.0 peak?",
"o": [
"4.4%",
"96%",
"About 49%",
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
"q": "Warranty cost fell from 7,240 to 3,900 USD/month. What is the monthly saving?",
"o": [
"3,900 USD",
"11,140 USD",
"3,340 USD",
"7,240 USD"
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
"q": "Which lagging and leading KPIs together best demonstrate sustained improvement?",
"o": [
"Lagging: complaints 4.6/10k, warranty cost down; Leading: supplier qualification and training at 100%, CAPA reopen rate 5%",
"Only complaints this month",
"Only the number of meetings held",
"Only leading KPIs"
],
"a": 0,
"e": "Bền vững = <b>kết quả tốt</b> + <b>các yếu tố dẫn dắt được duy trì</b>. Nếu leading KPI tụt, kết quả sẽ xấu lại vài tháng sau.",
"w": [
"",
"Một điểm dữ liệu.",
"Không đo kết quả.",
"Thiếu bằng chứng kết quả."
]
},
{
"q": "What is the purpose of a \"lessons learned\" session at the end of the project?",
"o": [
"To find who to blame for failures",
"To close all documents permanently",
"To celebrate only",
"To capture what worked and what didn't, and standardize improvements into procedures, FMEAs and templates for future projects"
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
"q": "Which lesson learned from Project Lotus is most valuable to standardize?",
"o": [
"Any supplier or material change for safety-critical parts must trigger PCN, risk assessment, FMEA update and qualification testing before use",
"\"Fuses are risky.\"",
"\"Supplier B is bad.\"",
"\"Work harder next time.\""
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
"q": "Which tool would you use to clarify who approves changes to SOPs after the project?",
"o": [
"Pareto chart",
"Control chart",
"RACI matrix",
"Histogram"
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
"q": "The Cpk of Line 2 improved from 0.8 to 1.9. What action most likely achieved this (from Module 2)?",
"o": [
"Widening the specification",
"Changing the histogram bin width",
"Inspecting 100%",
"Re-centering the process mean toward the nominal value"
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
"q": "Which structure is best for the final Project Performance Review deck?",
"o": [
"60 slides of raw data",
"Only problems, no results",
"Only photos of the team",
"Executive summary → KPI results vs targets → delivery &amp; SLA → quality &amp; CAPA → risks → next-phase action plan with RACI → lessons learned"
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
"q": "Which English executive summary sentence is best?",
"o": [
"\"Problems are solved forever.\"",
"\"The project went well.\"",
"\"We worked very hard.\"",
"\"Project Lotus met all quality targets: complaints fell 49% to 4.6 per 10k, warranty cost dropped to 3,900 USD/month, OTD reached 97% and all SLAs were met for 6 months. Key enablers were supplier change control and training compliance. Next phase: sustain via monthly KPI reviews and extend change control to all product lines.\""
],
"a": 3,
"e": "Executive summary: <b>kết quả bằng số → yếu tố thành công → bước tiếp theo</b>. 3 câu, đọc trong 30 giây.",
"w": [
"Hứa hẹn quá mức.",
"Không có số liệu.",
"Nói về nỗ lực, không về kết quả.",
""
]
},
{
"q": "After the project closes, how do you prevent performance from sliding back?",
"o": [
"Stop measuring to save effort",
"Run the same project again next year",
"Rely on the project team's memory",
"Keep the KPIs in the regular management review, maintain SOPs and control plans (SDCA), and keep CAPA and internal audits running"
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
"q": "Which sequence best represents the full project lifecycle covered in this course?",
"o": [
"Design processes &amp; standards (ISO 9001, SIPOC, SOP, gates) → control operations (IQC/IPQC/OQC, SPC) → analyze &amp; prevent (8D, Fishbone, 5 Whys, Pareto, FMEA) → measure &amp; act (KPI, SLA, CAPA, 5W1H, RACI)",
"Inspect → hope → blame → repeat",
"Only measure KPIs at the end",
"Only write SOPs"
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
"q": "What is the single most important mindset of a Quality &amp; Process Manager?",
"o": [
"Find people to blame quickly",
"Avoid documentation",
"Always say yes to clients",
"Manage by facts and systems: prevent rather than inspect, fix root causes at process level, and keep improving continuously"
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
"vi": "Truy xuất chuẩn đo lường",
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
"vi": "Nguyên nhân lọt lưới",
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
"vi": "Chỉ số dẫn dắt, đi trước",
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
"vi": "Báo cáo vượt cấp",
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
