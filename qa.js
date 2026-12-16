/* =========================================================
   DỮ LIỆU KỸ NĂNG: QUALITY ANALYST (Kiểm thử & Đảm bảo chất lượng phần mềm)
   Trạng thái: ĐANG CẬP NHẬT – khung 4 mô-đun đã sẵn sàng, chờ nạp bài học.

   CÁCH THÊM BÀI HỌC (giống hệt định dạng của da.js):
   LESSONS.push({
     id:'qa1l1', module:'qa1', no:1,             // id bài phải KHÁC mọi id bên Data Analyst
     title:'…', summary:'…', time:'30 phút',
     sections:[{ic:'🧪', h:'Tiêu đề phần', html:'<p>Lý thuyết…</p>'}],
     caseStudy:'<p>Tình huống / dữ liệu được ghim khi làm bài</p>',
     recap:[ {q:'…', o:['A','B','C','D'], a:0, e:'Giải thích'} ],   // ~5 câu ôn bài trước (tuỳ chọn)
     questions:[                                                    // 20 câu tình huống
       {q:'Câu hỏi', o:['A','B','C','D'], a:1, e:'Giải thích đáp án đúng', w:['Vì sao A sai','','Vì sao C sai','Vì sao D sai']}
     ]
   });
   Khi đã có bài, xoá dòng status:'soon' ở cuối file để bỏ nhãn "Đang cập nhật".
   Thuật ngữ QA thêm vào GLOSSARY_QA trong glossary.js.
   ========================================================= */
(function(){
const MODULES = [
  {id:'qa1', name:'Nền tảng kiểm thử', short:'Nền tảng', icon:'🧭', color:'#a78bfa', locked:false,
   kicker:'Mô-đun 1 · Nền tảng', title:'Nền tảng kiểm thử phần mềm',
   desc:'Hiểu vai trò của QA, quy trình phát triển phần mềm và các loại kiểm thử cơ bản.',
   road:['Vai trò QA/QC/Tester trong dự án','Quy trình SDLC & STLC','7 nguyên tắc kiểm thử','Các cấp độ kiểm thử: Unit, Integration, System, UAT','Black-box, White-box, Functional & Non-functional']},
  {id:'qa2', name:'Thiết kế Test Case', short:'Test Case', icon:'📝', color:'#f472b6', locked:false,
   kicker:'Mô-đun 2 · Thiết kế', title:'Thiết kế Test Case thực chiến',
   desc:'Viết test case rõ ràng và chọn dữ liệu kiểm thử thông minh để tìm lỗi nhanh nhất.',
   road:['Cấu trúc một test case chuẩn','Phân vùng tương đương','Phân tích giá trị biên','Bảng quyết định','Chuyển trạng thái & Use case']},
  {id:'qa3', name:'Quản lý lỗi & quy trình', short:'Bug & Quy trình', icon:'🐞', color:'#fb923c', locked:false,
   kicker:'Mô-đun 3 · Quy trình', title:'Quản lý lỗi & quy trình Agile',
   desc:'Viết báo cáo lỗi chuyên nghiệp, phân loại mức độ và làm việc trong đội Agile/Scrum.',
   road:['Vòng đời của một lỗi (Bug Life Cycle)','Severity và Priority','Viết Bug Report rõ ràng','QA trong Agile/Scrum','Theo dõi công việc với Jira']},
  {id:'qa4', name:'API, SQL & Tự động hoá', short:'API & Auto', icon:'🤖', color:'#22d3ee', locked:false,
   kicker:'Mô-đun 4 · Kỹ thuật', title:'Kiểm thử API, SQL & Tự động hoá',
   desc:'Kiểm thử API, kiểm tra dữ liệu bằng SQL và làm quen kiểm thử tự động.',
   road:['HTTP & REST API cơ bản','Kiểm thử API với Postman','SQL cho Tester','Tự động hoá giao diện (Selenium/Playwright)','Regression Test & CI']}
];
const LESSONS = [];   // ← nạp bài học Quality Analyst vào đây ở bước sau

window.SKILLS = window.SKILLS || {};
window.SKILLS.qa = {
  id:'qa', name:'Quality Analyst', vi:'Kiểm thử & Đảm bảo chất lượng phần mềm', logo:'QA', icon:'🧪', color:'#a78bfa',
  tagline:'Tìm lỗi trước khi khách hàng tìm thấy: test case, bug report, API và tự động hoá.',
  status:'soon',
  modules:MODULES, lessons:LESSONS, charts:null, viz:{}, sqlSeed:null, sqlNames:[]
};
})();
