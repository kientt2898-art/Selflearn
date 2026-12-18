/* =========================================================
   DỮ LIỆU KỸ NĂNG: DATA ANALYST (Phân tích dữ liệu)
   4 mô-đun · 20 bài · 400 câu tình huống + 95 câu ôn bài trước
   File này chỉ chứa nội dung; giao diện và bộ chấm điểm nằm trong index.html.
   Đăng ký vào window.SKILLS.da
   ========================================================= */
(function(){
/* =========================================================
   NỘI DUNG HỌC – Mô-đun 1: Tư duy phân tích & Thống kê cơ bản
   Mỗi bài: sections (lý thuyết), chart (minh hoạ), caseStudy, questions (20 câu)
   q: câu hỏi | o: 4 lựa chọn | a: vị trí đáp án đúng (0-3) | e: giải thích
   ========================================================= */
const MODULES = [
  {id:'m1', name:'Tư duy & Thống kê', short:'Thống kê', icon:'🧠', color:'#2dd4bf', locked:false,
   kicker:'Mô-đun 1 · Nền tảng', title:'Tư duy phân tích & Thống kê cơ bản',
   desc:'Nền móng của mọi Data Analyst: biết đặt đúng câu hỏi, hiểu dữ liệu và đọc vị các con số bằng thống kê.'},
  {id:'m2', name:'Excel / Google Sheets', short:'Excel/Sheets', icon:'📊', color:'#22c55e', locked:false,
   kicker:'Mô-đun 2 · Bảng tính', title:'Excel & Google Sheets thực chiến',
   desc:'Làm sạch dữ liệu, hàm thống kê có điều kiện, dò tìm, phân nhóm bằng IF và tổng hợp bằng Pivot Table.',
   road:['Làm sạch dữ liệu: TRIM, PROPER, Remove duplicates','Hàm điều kiện: IF, COUNTIFS, SUMIFS, AVERAGEIFS','Tra cứu: XLOOKUP, INDEX–MATCH','PivotTable & Slicer','Dashboard KPI một trang']},
  {id:'m3', name:'SQL thực chiến', short:'SQL', icon:'🗄️', color:'#38bdf8', locked:false,
   kicker:'Mô-đun 3 · Cơ sở dữ liệu', title:'SQL thực chiến cho Data Analyst',
   desc:'Tự gõ câu lệnh SQL trên 3 bảng users, orders, products: lọc, tổng hợp, JOIN, Subquery, CTE và Window Function. App chạy thật và chấm theo kết quả.',
   road:['SELECT, WHERE, ORDER BY, LIMIT','GROUP BY, HAVING & hàm tổng hợp','JOIN nhiều bảng','Subquery & CTE (WITH)','Window functions: ROW_NUMBER, LAG, SUM OVER']},
  {id:'m4', name:'Trực quan hoá dữ liệu', short:'Biểu đồ', icon:'📈', color:'#f59e0b', locked:false,
   kicker:'Mô-đun 4 · Trực quan hoá', title:'Trực quan hoá & Kể chuyện bằng dữ liệu',
   desc:'Chọn đúng biểu đồ, thiết kế Dashboard gọn gàng, phát hiện biểu đồ lừa dối, kể chuyện bằng dữ liệu và ra quyết định kinh doanh từ Dashboard thật.',
   road:['Chọn biểu đồ đúng mục đích','Màu sắc, nhấn mạnh & loại bỏ nhiễu','Kể chuyện bằng dữ liệu (Data Storytelling)','Thiết kế dashboard','Dự án cuối khoá']}
];

const LESSONS = [
/* ============================ BÀI 1 ============================ */
{
id:'m1l1', module:'m1', no:1,
title:'Tư duy phân tích & quy trình 6 bước',
summary:'Đặt câu hỏi đúng, phân rã vấn đề, quy trình làm việc của một DA.',
time:'15 phút',
sections:[
{ic:'🎯', h:'Data Analyst thực sự làm gì?', html:`
<p>Data Analyst (DA) <b>biến dữ liệu thành quyết định</b>. Sếp không cần một bảng 10.000 dòng, họ cần câu trả lời: <i>"Chuyện gì đang xảy ra, vì sao, và nên làm gì?"</i></p>
<p>4 cấp độ phân tích, từ dễ đến khó:</p>
<ul>
<li><b>Mô tả (Descriptive):</b> Chuyện gì đã xảy ra? <span class="muted">– Doanh thu tháng 3 giảm 15%.</span></li>
<li><b>Chẩn đoán (Diagnostic):</b> Vì sao xảy ra? <span class="muted">– Do chi nhánh C mất khách.</span></li>
<li><b>Dự đoán (Predictive):</b> Sắp tới sẽ ra sao? <span class="muted">– Tháng 4 có thể giảm tiếp 5%.</span></li>
<li><b>Đề xuất (Prescriptive):</b> Nên làm gì? <span class="muted">– Đẩy giao hàng tận nơi cho chi nhánh C.</span></li>
</ul>`},
{ic:'🔁', h:'Quy trình 6 bước', html:`
<ol class="steps">
<li><b>Hỏi (Ask):</b> Làm rõ vấn đề, mục tiêu, ai ra quyết định, thành công trông như thế nào.</li>
<li><b>Chuẩn bị (Prepare):</b> Xác định cần dữ liệu gì, lấy ở đâu, có đáng tin không.</li>
<li><b>Xử lý (Process):</b> Làm sạch: xoá trùng, sửa sai định dạng, xử lý ô trống.</li>
<li><b>Phân tích (Analyze):</b> Tính toán, so sánh, tìm xu hướng, kiểm chứng giả thuyết.</li>
<li><b>Chia sẻ (Share):</b> Trình bày kết luận bằng biểu đồ và câu chuyện dễ hiểu.</li>
<li><b>Hành động (Act):</b> Đưa ra đề xuất cụ thể và theo dõi kết quả.</li>
</ol>
<div class="note">💡 Thực tế, DA dành khoảng <b>60–80% thời gian</b> cho bước Chuẩn bị và Xử lý dữ liệu. Đừng nản khi thấy việc "dọn dữ liệu" mất nhiều công!</div>`},
{ic:'❓', h:'Câu hỏi SMART', html:`
<p>Một câu hỏi phân tích tốt cần <b>SMART</b>:</p>
<ul>
<li><b>S</b>pecific – Cụ thể (nói rõ đối tượng nào)</li>
<li><b>M</b>easurable – Đo được bằng con số</li>
<li><b>A</b>ction-oriented – Dẫn tới hành động</li>
<li><b>R</b>elevant – Liên quan đến mục tiêu kinh doanh</li>
<li><b>T</b>ime-bound – Có mốc thời gian</li>
</ul>
<p>❌ <i>"Làm sao bán được nhiều hơn?"</i><br>✅ <i>"Vì sao số đơn chi nhánh C tháng 3 giảm so với tháng 2, và cần làm gì để đạt lại 3.500 đơn/tháng trước 31/5?"</i></p>`},
{ic:'🧩', h:'Chỉ số, chiều & phân rã vấn đề', html:`
<p><b>Chỉ số (Metric)</b> là thứ đo được, cộng trừ được: doanh thu, số đơn, tỉ lệ chuyển đổi. Chỉ số quan trọng nhất gắn với mục tiêu gọi là <b>KPI</b>.</p>
<p><b>Chiều (Dimension)</b> là "góc nhìn" để chia nhỏ chỉ số: theo chi nhánh, theo tháng, theo kênh bán.</p>
<p>Kỹ thuật mạnh nhất của DA là <b>phân rã chỉ số</b> thành các thành phần nhỏ:</p>
<div class="formula">Doanh thu = Số đơn × Giá trị đơn trung bình (AOV)<br>Số đơn = Lượt khách × Tỉ lệ mua hàng</div>
<p>Khi doanh thu giảm, bạn lần lượt hỏi: giảm vì ít đơn hay vì đơn nhỏ đi? Ít đơn vì ít khách hay vì khách ít mua? Rồi chia theo từng chiều (chi nhánh, ngày…) để khoanh vùng.</p>
<div class="note warn">⚠️ <b>Thiên kiến xác nhận:</b> chỉ đi tìm dữ liệu ủng hộ điều mình đã tin. Hãy luôn tìm cả bằng chứng <b>phản bác</b> giả thuyết của chính mình.</div>`},
{ic:'📊', h:'Ví dụ minh hoạ: khoanh vùng nguyên nhân', chart:'l1', html:`
<p>Chuỗi trà sữa có 3 chi nhánh. Doanh thu tháng 3 giảm 15%. Chỉ cần chia số đơn theo chiều <b>chi nhánh</b>, nguyên nhân hiện ra ngay:</p>`, after:`<p class="chart-cap">Số đơn theo chi nhánh: tháng 2 và tháng 3</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Bạn là DA của chuỗi <b>"Trà Sữa Nhà Làm"</b>. Giám đốc nhắn: <i>"Doanh thu tháng 3 tụt mạnh, em xem giúp anh!"</i>. Bạn lấy được bảng dữ liệu sau:</p>
<div class="tbl-wrap"><table>
<tr><th>Chi nhánh</th><th class="num">Số đơn tháng 2</th><th class="num">Số đơn tháng 3</th><th class="num">AOV tháng 2</th><th class="num">AOV tháng 3</th></tr>
<tr><td>A – Quận 1</td><td class="num">4.000</td><td class="num">4.000</td><td class="num">50.000đ</td><td class="num">50.000đ</td></tr>
<tr><td>B – Quận 3</td><td class="num">4.000</td><td class="num">3.900</td><td class="num">50.000đ</td><td class="num">50.000đ</td></tr>
<tr><td>C – Thủ Đức</td><td class="num">4.000</td><td class="num hl-bad">2.300</td><td class="num">50.000đ</td><td class="num">50.000đ</td></tr>
<tr><th>Tổng</th><th class="num">12.000</th><th class="num">10.200</th><th class="num">50.000đ</th><th class="num">50.000đ</th></tr>
</table></div>
<p class="small muted">Ghi chú thêm: từ ngày 5/3, đoạn đường trước cửa chi nhánh C bị rào lại để sửa chữa.</p>`,
questions:[
{q:'Giám đốc nói "doanh thu tụt mạnh, xem giúp anh". Việc ĐẦU TIÊN bạn nên làm là gì?',
 o:['Mở ngay file dữ liệu và vẽ thật nhiều biểu đồ để xem chỗ nào có vấn đề','Hỏi lại để làm rõ: giảm so với kỳ nào, mức nào, anh cần quyết định gì từ kết quả','Đề xuất giảm giá 20% để kéo khách quay lại ngay trong tuần này','Gửi báo cáo doanh thu 12 tháng gần nhất để anh tự xem và nhận xét'],
 a:1, e:'Bước 1 của quy trình là <b>Hỏi (Ask)</b>: làm rõ vấn đề và mục tiêu trước khi đụng vào dữ liệu. Nhảy vào vẽ biểu đồ hay đề xuất giảm giá khi chưa hiểu vấn đề rất dễ tốn công sai hướng.'},
{q:'Câu hỏi phân tích nào dưới đây đạt chuẩn SMART nhất?',
 o:['Làm sao để bán được nhiều trà sữa hơn ở tất cả các chi nhánh trong năm nay?','Khách hàng có thích trà sữa của mình không, và mình nên làm gì để họ thích hơn nữa?','Vì sao số đơn chi nhánh C tháng 3 giảm so với tháng 2, và cần làm gì để đạt lại 3.500 đơn/tháng trước 31/5?','Chi nhánh nào tốt nhất, chi nhánh nào kém nhất và vì sao lại như vậy trong thời gian qua?'],
 a:2, e:'Câu này <b>cụ thể</b> (chi nhánh C), <b>đo được</b> (số đơn, 3.500 đơn), <b>hướng hành động</b> (cần làm gì), <b>liên quan</b> mục tiêu doanh thu và <b>có thời hạn</b> (trước 31/5). Các câu khác quá chung chung.'},
{q:'Doanh thu toàn chuỗi tháng 2 là bao nhiêu?',
 o:['500 triệu đồng','600 triệu đồng','510 triệu đồng','650 triệu đồng'],
 a:1, e:'Doanh thu = Số đơn × AOV = 12.000 × 50.000đ = <b>600.000.000đ (600 triệu)</b>.'},
{q:'Doanh thu tháng 3 giảm bao nhiêu phần trăm so với tháng 2?',
 o:['10%','18%','12%','15%'],
 a:3, e:'Tháng 3: 10.200 × 50.000đ = 510 triệu. Mức giảm = (600 − 510) / 600 = 90/600 = <b>15%</b>.'},
{q:'Dựa vào công thức Doanh thu = Số đơn × AOV, nguyên nhân doanh thu giảm nằm ở đâu?',
 o:['Ở số đơn, vì AOV không đổi','Ở AOV, vì khách mua ít món hơn','Ở cả hai thành phần như nhau','Không thể biết từ dữ liệu này'],
 a:0, e:'AOV giữ nguyên 50.000đ ở cả hai tháng, nên toàn bộ mức giảm đến từ <b>số đơn</b> (12.000 → 10.200). Đây chính là sức mạnh của việc phân rã chỉ số.'},
{q:'Tổng số đơn của chuỗi giảm bao nhiêu đơn?',
 o:['1.700 đơn','1.200 đơn','1.800 đơn','2.300 đơn'],
 a:2, e:'12.000 − 10.200 = <b>1.800 đơn</b>.'},
{q:'Chi nhánh C đóng góp khoảng bao nhiêu phần trăm vào mức giảm số đơn của cả chuỗi?',
 o:['33%','94%','57%','75%'],
 a:1, e:'Chi nhánh C giảm 4.000 − 2.300 = 1.700 đơn. Tỉ trọng = 1.700 / 1.800 ≈ <b>94%</b>. Gần như toàn bộ vấn đề nằm ở C, nên đây là nơi cần tập trung điều tra.'},
{q:'Trong bảng dữ liệu, cột "Chi nhánh" đóng vai trò gì?',
 o:['Chỉ số (Metric)','KPI','Chiều (Dimension)','Giả thuyết'],
 a:2, e:'"Chi nhánh" là <b>chiều (dimension)</b>: một góc nhìn để chia nhỏ dữ liệu. Ta không cộng trừ được "chi nhánh", mà dùng nó để nhóm các chỉ số.'},
{q:'"Số đơn" trong bảng được gọi là gì?',
 o:['Chiều (Dimension)','Chỉ số (Metric)','Khoá chính','Biến định danh'],
 a:1, e:'"Số đơn" là <b>chỉ số (metric)</b>: đo được và tính toán được (cộng, trung bình, so sánh %).'},
{q:'Sau khi biết chi nhánh C giảm mạnh nhất, bước tiếp theo hợp lý nhất là gì?',
 o:['Kết luận ngay quản lý chi nhánh C làm việc kém và đề xuất thay người quản lý mới, vì chi nhánh nào giảm thì người quản lý ở đó chịu trách nhiệm chính','Đóng cửa chi nhánh C để dồn nhân sự và ngân sách sang các chi nhánh đang tăng trưởng trong quý tới, rồi theo dõi xem doanh thu toàn chuỗi có cải thiện không','Đặt các giả thuyết (sửa đường, đối thủ mới, nhân sự, chất lượng…) rồi dùng dữ liệu chi tiết theo ngày để kiểm chứng','Tăng giá ở chi nhánh A và B để bù phần doanh thu chi nhánh C bị hụt trong tháng'],
 a:2, e:'Phân tích chẩn đoán cần <b>đặt nhiều giả thuyết rồi kiểm chứng bằng dữ liệu</b>. Kết luận vội hay hành động khi chưa rõ nguyên nhân đều rủi ro.'},
{q:'Dữ liệu theo ngày cho thấy số đơn của C bắt đầu giảm từ 5/3, đúng ngày rào đường. Kết luận nào chuẩn xác nhất?',
 o:['Chắc chắn 100% do sửa đường vì trùng đúng ngày, nên không cần kiểm tra thêm gì nữa','Sửa đường nhiều khả năng là nguyên nhân chính, nhưng nên kiểm chứng thêm (ví dụ đơn mua tại quán giảm mạnh còn đơn giao hàng ổn định)','Sửa đường không liên quan vì chỉ là trùng hợp; nên tìm nguyên nhân ở nhân sự hoặc menu; số liệu giảm chỉ là dao động bình thường theo mùa','Không thể rút ra kết luận gì vì dữ liệu theo ngày chưa bao giờ đủ để chỉ ra nguyên nhân, nên tạm gác lại và chờ cuối quý xem tổng thể'],
 a:1, e:'Trùng thời điểm là <b>bằng chứng mạnh nhưng chưa phải chứng minh nhân quả</b>. Một kiểm chứng hay: nếu do rào đường thì khách đến quán giảm mạnh, còn đơn giao qua app ít bị ảnh hưởng.'},
{q:'Công việc nào thuộc bước "Xử lý (Process)"?',
 o:['Phỏng vấn giám đốc để làm rõ mục tiêu và câu hỏi cần trả lời','Xoá dòng trùng, sửa sai định dạng ngày, xử lý ô trống','Thuyết trình kết quả cho ban lãnh đạo kèm biểu đồ và đề xuất','Chọn chi nhánh để chạy khuyến mãi dựa trên kết quả phân tích'],
 a:1, e:'Bước <b>Process</b> là làm sạch và chuẩn hoá dữ liệu để đảm bảo phân tích chính xác.'},
{q:'Giả sử bạn phát hiện 150 đơn ở chi nhánh A tháng 3 bị ghi trùng. Sau khi làm sạch, số đơn thực của A tháng 3 là bao nhiêu?',
 o:['4.150 đơn','3.850 đơn','4.000 đơn','3.700 đơn'],
 a:1, e:'4.000 − 150 = <b>3.850 đơn</b>. Bài học: dữ liệu bẩn có thể che giấu vấn đề, ở đây A cũng giảm nhẹ chứ không đứng yên.'},
{q:'KPI phù hợp nhất để theo dõi việc khôi phục chi nhánh C hằng tuần là gì?',
 o:['Số lượng nhân viên đang làm việc tại chi nhánh C','Số đơn trung bình mỗi ngày của chi nhánh C','Tổng doanh thu cả năm của toàn chuỗi cửa hàng','Số món trong menu đang bán tại chi nhánh C'],
 a:1, e:'KPI phải gắn trực tiếp với mục tiêu (khôi phục số đơn ở C) và cập nhật được thường xuyên. <b>Số đơn/ngày của C</b> đáp ứng cả hai.'},
{q:'Khi trình bày cho Giám đốc (bước Chia sẻ), cách nào hiệu quả nhất?',
 o:['Gửi toàn bộ file Excel thô kèm ghi chú để anh tự xem và tự rút ra kết luận','Kể theo trình tự thời gian mọi việc bạn đã làm, từ lúc lấy dữ liệu đến khi ra kết quả','Mở đầu bằng kết luận chính và đề xuất, kèm 1 biểu đồ rõ ràng; chi tiết đưa vào phụ lục','Dùng càng nhiều thuật ngữ thống kê càng tốt để bài trình bày trông chuyên nghiệp hơn'],
 a:2, e:'Người ra quyết định bận rộn: hãy <b>nói kết luận trước</b> ("Doanh thu giảm 15%, 94% do chi nhánh C bị rào đường"), rồi đề xuất, rồi mới đến bằng chứng.'},
{q:'"Thiên kiến xác nhận" trong phân tích là gì?',
 o:['Xác nhận lại dữ liệu với phòng IT trước khi bắt đầu phân tích','Chỉ tìm và tin vào dữ liệu ủng hộ giả thuyết mình đã có sẵn','Dùng mẫu quá nhỏ nên kết quả không đại diện cho toàn bộ khách','Làm tròn số liệu khiến kết quả lệch đi so với con số thực tế'],
 a:1, e:'Ví dụ: bạn tin "do sửa đường" nên chỉ nhìn số liệu sau ngày 5/3 mà bỏ qua việc kiểm tra đối thủ mới mở. Cách chống: <b>chủ động tìm bằng chứng phản bác</b>.'},
{q:'Biết Số đơn = Lượt khách × Tỉ lệ mua. Tháng 3, chi nhánh C có tỉ lệ mua 50%. Vậy lượt khách vào quán tháng 3 là bao nhiêu?',
 o:['1.150 lượt','4.600 lượt','2.300 lượt','8.000 lượt'],
 a:1, e:'Lượt khách = Số đơn / Tỉ lệ mua = 2.300 / 0,5 = <b>4.600 lượt</b>.'},
{q:'Đề xuất hành động (Act) nào hợp lý nhất cho chi nhánh C?',
 o:['Sa thải quản lý chi nhánh C và tuyển người mới có kinh nghiệm hơn để vực lại doanh số','Đẩy mạnh giao hàng qua app + biển chỉ đường lối vào trong thời gian sửa đường, theo dõi số đơn/ngày mỗi tuần','Giảm giá toàn chuỗi 30% trong 2 tháng để kéo khách quay lại tất cả các chi nhánh','Không làm gì, chờ hết sửa đường rồi số đơn sẽ tự hồi phục như trước, khỏi tốn chi phí'],
 a:1, e:'Đề xuất tốt <b>nhắm đúng nguyên nhân</b> (khách khó đến quán), <b>khả thi</b>, và <b>đo lường được</b> bằng KPI đã chọn.'},
{q:'Câu hỏi "Vì sao doanh thu tháng 3 giảm?" thuộc loại phân tích nào?',
 o:['Mô tả (Descriptive)','Chẩn đoán (Diagnostic)','Dự đoán (Predictive)','Đề xuất (Prescriptive)'],
 a:1, e:'Trả lời câu hỏi <b>"Vì sao?"</b> là phân tích <b>chẩn đoán</b>.'},
{q:'"Ước tính số đơn tháng 4 của chi nhánh C nếu đường sửa xong vào ngày 15/4" thuộc loại phân tích nào?',
 o:['Mô tả','Chẩn đoán','Dự đoán','Không phải phân tích dữ liệu'],
 a:2, e:'Ước tính điều <b>sẽ xảy ra</b> trong tương lai là phân tích <b>dự đoán (predictive)</b>.'}
]},

/* ============================ BÀI 2 ============================ */
{
id:'m1l2', module:'m1', no:2,
title:'Hiểu dữ liệu: loại biến & chất lượng dữ liệu',
summary:'Định tính, định lượng, thang đo, mẫu – tổng thể và 5 lỗi dữ liệu bẩn.',
time:'15 phút',
sections:[
{ic:'🧱', h:'Cấu trúc một bảng dữ liệu', html:`
<p>Hầu hết dữ liệu DA làm việc ở dạng <b>bảng</b>:</p>
<ul>
<li><b>Mỗi hàng</b> = một <b>quan sát / bản ghi</b> (một khách hàng, một đơn hàng…)</li>
<li><b>Mỗi cột</b> = một <b>biến / trường</b> (tuổi, thành phố, chi tiêu…)</li>
<li><b>Khoá chính</b> = cột định danh duy nhất mỗi hàng (Mã KH, Mã đơn)</li>
</ul>`},
{ic:'🏷️', h:'Các loại biến', html:`
<div class="tbl-wrap"><table>
<tr><th>Nhóm</th><th>Loại</th><th>Ví dụ</th></tr>
<tr><td rowspan="2">Định tính<br><span class="muted small">(phân loại)</span></td><td>Danh nghĩa</td><td>Thành phố, giới tính, màu</td></tr>
<tr><td>Thứ bậc</td><td>Hạng thành viên, mức hài lòng 1–5</td></tr>
<tr><td rowspan="2">Định lượng<br><span class="muted small">(con số)</span></td><td>Rời rạc</td><td>Số đơn, số con (đếm được)</td></tr>
<tr><td>Liên tục</td><td>Chi tiêu, cân nặng, thời gian</td></tr>
</table></div>
<p><b>4 thang đo (NOIR):</b></p>
<ul>
<li><b>Định danh (Nominal):</b> chỉ là nhãn, không có thứ tự.</li>
<li><b>Thứ bậc (Ordinal):</b> có thứ tự nhưng khoảng cách giữa các mức không chắc bằng nhau.</li>
<li><b>Khoảng (Interval):</b> khoảng cách đều, nhưng <b>không có số 0 tuyệt đối</b> (nhiệt độ °C: 20°C không "nóng gấp đôi" 10°C).</li>
<li><b>Tỉ lệ (Ratio):</b> có số 0 thật, nhân chia có nghĩa (doanh thu 0đ là không có doanh thu; 200k gấp đôi 100k).</li>
</ul>
<div class="note">💡 Loại biến quyết định phép tính được dùng: biến danh nghĩa chỉ <b>đếm tần suất</b> và tìm <b>mode</b>, không tính trung bình được.</div>`},
{ic:'👥', h:'Tổng thể, mẫu & nguồn dữ liệu', html:`
<ul>
<li><b>Tổng thể:</b> toàn bộ đối tượng cần nghiên cứu (10.000 khách hàng).</li>
<li><b>Mẫu:</b> một phần được chọn ra để khảo sát (200 khách). Mẫu tốt phải <b>ngẫu nhiên và đại diện</b>.</li>
<li><b>Dữ liệu sơ cấp:</b> tự mình thu thập (khảo sát, phỏng vấn). <b>Thứ cấp:</b> lấy từ nguồn có sẵn (báo cáo ngành, Tổng cục Thống kê).</li>
<li><b>Có cấu trúc:</b> bảng hàng – cột rõ ràng. <b>Phi cấu trúc:</b> văn bản bình luận, ảnh, video.</li>
</ul>`},
{ic:'🧹', h:'5 lỗi "dữ liệu bẩn" thường gặp', html:`
<ol>
<li><b>Trùng lặp:</b> một bản ghi xuất hiện nhiều lần → thổi phồng số liệu.</li>
<li><b>Thiếu giá trị:</b> ô trống → cần quyết định loại bỏ, đánh dấu hay điền (trung vị…) và <b>ghi rõ giả định</b>.</li>
<li><b>Không nhất quán:</b> "Hà Nội", "hà nội", "HN" → máy hiểu là 3 thành phố khác nhau.</li>
<li><b>Giá trị bất hợp lý:</b> tuổi 250, giá âm → thường do nhập sai.</li>
<li><b>Sai kiểu dữ liệu:</b> số lưu dạng chữ, ngày tháng lẫn định dạng dd/mm và mm/dd.</li>
</ol>
<div class="note warn">⚠️ "Rác vào, rác ra" (Garbage in, garbage out): phân tích hay đến đâu mà dữ liệu bẩn thì kết luận vẫn sai.</div>`},
{ic:'📊', h:'Ví dụ: biến định tính thì đếm tần suất', chart:'l2', html:`
<p>Với biến thứ bậc "Hạng thành viên", ta không tính trung bình mà <b>đếm số khách mỗi hạng</b> (sau khi đã làm sạch dữ liệu ở case study bên dưới):</p>`, after:`<p class="chart-cap">Số khách hàng theo hạng thành viên (7 khách sau làm sạch)</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Shop thời trang online <b>"Áo Đẹp"</b> gửi bạn bảng khách hàng xuất từ phần mềm bán hàng. Nhiệm vụ: kiểm tra chất lượng và hiểu dữ liệu trước khi phân tích.</p>
<div class="tbl-wrap"><table>
<tr><th>Mã KH</th><th>Giới tính</th><th class="num">Tuổi</th><th>Thành phố</th><th>Hạng</th><th class="num">Số đơn</th><th class="num">Chi tiêu (nghìn đ)</th><th class="num">Hài lòng (1–5)</th></tr>
<tr><td>KH01</td><td>Nữ</td><td class="num">25</td><td>Hà Nội</td><td>Vàng</td><td class="num">5</td><td class="num">1.200</td><td class="num">4</td></tr>
<tr><td>KH02</td><td>Nam</td><td class="num">31</td><td>TP.HCM</td><td>Bạc</td><td class="num">2</td><td class="num">450</td><td class="num">3</td></tr>
<tr><td>KH03</td><td>Nữ</td><td class="num">22</td><td class="hl-bad">hà nội</td><td>Đồng</td><td class="num">1</td><td class="num">150</td><td class="num">5</td></tr>
<tr><td>KH04</td><td>Nữ</td><td class="num">28</td><td>Đà Nẵng</td><td>Vàng</td><td class="num">6</td><td class="num">1.500</td><td class="num">4</td></tr>
<tr><td>KH05</td><td>Nam</td><td class="num hl-bad">(trống)</td><td>TP.HCM</td><td>Bạc</td><td class="num">3</td><td class="num">600</td><td class="num">2</td></tr>
<tr><td>KH06</td><td>Nữ</td><td class="num hl-bad">250</td><td>Hà Nội</td><td>Đồng</td><td class="num">1</td><td class="num">200</td><td class="num">4</td></tr>
<tr><td class="hl-bad">KH04</td><td>Nữ</td><td class="num">28</td><td>Đà Nẵng</td><td>Vàng</td><td class="num">6</td><td class="num">1.500</td><td class="num">4</td></tr>
<tr><td>KH08</td><td>Nam</td><td class="num">35</td><td class="hl-bad">Tp HCM</td><td>Kim cương</td><td class="num">12</td><td class="num">4.800</td><td class="num">5</td></tr>
</table></div>
<p class="small muted">Thứ tự hạng: Đồng &lt; Bạc &lt; Vàng &lt; Kim cương. Các ô tô đỏ là chỗ nghi có vấn đề.</p>`,
questions:[
{q:'Trong bảng, mỗi HÀNG đại diện cho điều gì?',
 o:['Một biến (một thuộc tính được đo)','Một quan sát (một khách hàng)','Một thành phố (nơi khách sống)','Một chỉ số tổng hợp của cả bảng'],
 a:1, e:'Mỗi hàng là <b>một quan sát / bản ghi</b>, ở đây là một khách hàng. Mỗi cột mới là một biến.'},
{q:'Cột "Thành phố" thuộc loại biến nào?',
 o:['Định lượng liên tục','Định tính thứ bậc','Định tính danh nghĩa','Định lượng rời rạc'],
 a:2, e:'Thành phố chỉ là nhãn phân loại, <b>không có thứ tự</b> (Hà Nội không "lớn hơn" Đà Nẵng) → <b>định tính danh nghĩa</b>.'},
{q:'Cột "Hạng" (Đồng, Bạc, Vàng, Kim cương) thuộc loại biến nào?',
 o:['Định tính thứ bậc','Định tính danh nghĩa','Định lượng liên tục','Thang khoảng'],
 a:0, e:'Các hạng <b>có thứ tự rõ ràng</b> nhưng không phải con số đo được → <b>định tính thứ bậc (ordinal)</b>.'},
{q:'Cột "Số đơn" thuộc loại biến nào?',
 o:['Định lượng liên tục','Định lượng rời rạc','Định tính danh nghĩa','Định tính thứ bậc'],
 a:1, e:'Số đơn là con số <b>đếm được</b> (1, 2, 3… không có 2,5 đơn) → <b>định lượng rời rạc</b>.'},
{q:'Cột "Chi tiêu" thuộc loại biến và thang đo nào?',
 o:['Định tính, thang định danh (chỉ để gọi tên)','Định lượng, thang khoảng (không có số 0 thật)','Định lượng liên tục, thang tỉ lệ','Định tính, thang thứ bậc (chỉ để xếp hạng)'],
 a:2, e:'Chi tiêu là số đo được, có <b>số 0 tuyệt đối</b> (0đ = không chi), và "1.200 gấp đôi 600" có nghĩa → <b>định lượng, thang tỉ lệ</b>.'},
{q:'"Hài lòng (1–5)" nên được xếp vào thang đo nào cho chính xác nhất?',
 o:['Thang tỉ lệ','Thang thứ bậc','Thang định danh','Biến liên tục'],
 a:1, e:'Dù ghi bằng số, mức 1–5 chỉ thể hiện <b>thứ tự</b>; khoảng cách từ "2" lên "3" chưa chắc bằng từ "4" lên "5" → <b>thứ bậc</b>. (Trong thực tế vẫn hay tính điểm trung bình, nhưng cần hiểu đó là một giả định.)'},
{q:'Nhiệt độ đo bằng °C thuộc thang đo nào?',
 o:['Định danh','Thứ bậc','Khoảng','Tỉ lệ'],
 a:2, e:'Khoảng cách giữa các độ đều nhau nhưng 0°C <b>không phải "không có nhiệt"</b>, nên 20°C không nóng gấp đôi 10°C → <b>thang khoảng</b>.'},
{q:'Tuổi "250" của KH06 là lỗi gì?',
 o:['Dữ liệu trùng lặp (một khách bị nhập 2 lần)','Giá trị bất hợp lý (nhiều khả năng nhập sai)','Không nhất quán định dạng giữa các dòng','Dữ liệu phi cấu trúc, không đưa vào bảng được'],
 a:1, e:'Không ai 250 tuổi → <b>giá trị bất hợp lý</b>. Có thể là gõ thừa số 0 (25). Cần xác minh lại thay vì tự sửa theo cảm tính.'},
{q:'"hà nội" (KH03) và "Tp HCM" (KH08) là loại lỗi gì?',
 o:['Thiếu giá trị (ô bị bỏ trống)','Ngoại lai (giá trị bất thường)','Không nhất quán / chưa chuẩn hoá','Sai khoá chính (trùng mã khách)'],
 a:2, e:'Cùng một thành phố nhưng viết khác nhau → máy sẽ đếm thành nhiều nhóm riêng. Cần <b>chuẩn hoá</b> về "Hà Nội", "TP.HCM".'},
{q:'Mã KH04 xuất hiện 2 lần với dữ liệu giống hệt nhau. Xử lý thế nào?',
 o:['Giữ cả hai vì khách đã mua 2 lần riêng biệt','Xoá một dòng vì là bản ghi trùng lặp','Cộng dồn chi tiêu thành 3.000 rồi giữ lại 1 dòng','Xoá cả hai dòng vì không biết dòng nào đúng'],
 a:1, e:'Mã KH là <b>khoá chính</b>, phải duy nhất. Hai dòng giống hệt là <b>trùng lặp</b> → giữ lại 1 dòng.'},
{q:'Sau khi xoá dòng trùng, bảng còn bao nhiêu khách hàng?',
 o:['8','6','7','5'],
 a:2, e:'8 dòng − 1 dòng trùng = <b>7 khách hàng</b>.'},
{q:'Tuổi của KH05 bị trống. Cách xử lý chuyên nghiệp nhất là gì?',
 o:['Tự điền 30 tuổi cho tròn vì đó là độ tuổi phổ biến của khách hàng trong bảng','Xoá cả khách KH05 khỏi mọi phân tích, kể cả các phép tính không liên quan đến tuổi','Đánh dấu là thiếu: loại khỏi các phép tính về tuổi (hoặc điền trung vị) và ghi rõ giả định trong báo cáo','Điền 0 vào ô trống để công thức không báo lỗi, rồi cứ tính trung bình như bình thường'],
 a:2, e:'Không bịa số và không xoá vội cả bản ghi (chi tiêu của KH05 vẫn có ích). Hãy <b>xử lý có chủ đích và ghi rõ giả định</b>. Điền 0 là sai vì sẽ kéo tuổi trung bình xuống.'},
{q:'Sau khi xoá dòng trùng, tổng chi tiêu của 7 khách hàng là bao nhiêu (nghìn đồng)?',
 o:['10.400','8.900','8.700','9.100'],
 a:1, e:'1.200 + 450 + 150 + 1.500 + 600 + 200 + 4.800 = <b>8.900 nghìn đồng</b>. Nếu quên xoá trùng, bạn sẽ báo sai thành 10.400.'},
{q:'Chi tiêu trung bình mỗi khách (sau làm sạch) xấp xỉ bao nhiêu?',
 o:['1.113 nghìn đ','1.300 nghìn đ','1.271 nghìn đ','1.483 nghìn đ'],
 a:2, e:'8.900 / 7 ≈ <b>1.271 nghìn đồng</b>. (1.300 là kết quả sai nếu dùng 10.400 / 8 do quên xoá trùng.)'},
{q:'Với cột "Thành phố", phép tính nào có ý nghĩa?',
 o:['Tính trung bình cộng của cột để biết thành phố trung bình','Đếm số khách mỗi thành phố và tìm thành phố xuất hiện nhiều nhất (mode)','Tính độ lệch chuẩn để xem thành phố phân tán thế nào','Cộng tổng cả cột để biết quy mô khách hàng theo thành phố'],
 a:1, e:'Biến danh nghĩa chỉ có thể <b>đếm tần suất, tính tỉ lệ %</b> và tìm <b>mode</b>.'},
{q:'Sau khi chuẩn hoá tên thành phố, có bao nhiêu khách ở Hà Nội?',
 o:['2','3','4','1'],
 a:1, e:'KH01 (Hà Nội), KH03 (hà nội → Hà Nội), KH06 (Hà Nội) = <b>3 khách</b>. Nếu chưa chuẩn hoá, bạn sẽ đếm nhầm là 2.'},
{q:'Tỉ lệ khách nam trong 7 khách hàng (sau làm sạch) xấp xỉ bao nhiêu?',
 o:['37,5%','50%','42,9%','33,3%'],
 a:2, e:'Khách nam: KH02, KH05, KH08 = 3 người. 3/7 ≈ <b>42,9%</b>.'},
{q:'Shop có 10.000 khách hàng và khảo sát ngẫu nhiên 200 người. Nhận định nào đúng?',
 o:['10.000 khách là mẫu, 200 người là tổng thể','200 người là mẫu, 10.000 khách là tổng thể','Cả hai đều là tổng thể','Khảo sát 200 người là vô nghĩa'],
 a:1, e:'<b>Tổng thể</b> là toàn bộ đối tượng (10.000). <b>Mẫu</b> là phần được chọn ra (200). Mẫu ngẫu nhiên giúp ước lượng tổng thể với chi phí thấp.'},
{q:'Dữ liệu shop tự thu thập qua phiếu khảo sát khách hàng là loại dữ liệu gì?',
 o:['Dữ liệu thứ cấp','Dữ liệu sơ cấp','Dữ liệu ngoại lai','Dữ liệu tổng thể'],
 a:1, e:'Tự mình thu thập trực tiếp cho mục đích nghiên cứu → <b>sơ cấp</b>. Số liệu lấy từ báo cáo có sẵn của người khác là <b>thứ cấp</b>.'},
{q:'Các bình luận đánh giá sản phẩm dạng văn bản tự do ("Áo đẹp, giao hơi chậm…") là loại dữ liệu gì?',
 o:['Có cấu trúc, định lượng','Phi cấu trúc','Thang tỉ lệ','Khoá chính'],
 a:1, e:'Văn bản tự do không có hàng – cột cố định → <b>dữ liệu phi cấu trúc</b>. Muốn phân tích phải xử lý thêm (gắn nhãn cảm xúc, tách từ khoá…).'}
]},

/* ============================ BÀI 3 ============================ */
{
id:'m1l3', module:'m1', no:3,
title:'Thống kê mô tả: Trung bình, Trung vị, Mode',
summary:'Đo "giá trị điển hình" và tránh bẫy số trung bình.',
time:'20 phút',
sections:[
{ic:'📍', h:'3 thước đo xu hướng trung tâm', html:`
<ul>
<li><b>Trung bình (Mean):</b> tổng chia số lượng. <div class="formula">Mean = (x₁ + x₂ + … + xₙ) / n</div></li>
<li><b>Trung vị (Median):</b> giá trị <b>đứng giữa</b> sau khi sắp xếp tăng dần. Nếu n chẵn, lấy trung bình 2 số giữa.</li>
<li><b>Mode (Yếu vị):</b> giá trị <b>xuất hiện nhiều nhất</b>. Dùng được cả cho biến định tính (size áo, màu sắc).</li>
</ul>
<p><b>Ví dụ:</b> 2, 3, 3, 5, 12 → Mean = 25/5 = 5; Median = 3; Mode = 3.</p>`},
{ic:'⚠️', h:'Bẫy số trung bình & ngoại lai', html:`
<p>Trung bình rất <b>nhạy với ngoại lai</b> (giá trị quá lớn/nhỏ bất thường). Trung vị thì gần như không bị ảnh hưởng.</p>
<ul>
<li><b>Phân phối lệch phải</b> (đuôi dài bên phải, ví dụ thu nhập, giá nhà): Mean &gt; Median.</li>
<li><b>Phân phối lệch trái</b>: Mean &lt; Median.</li>
<li><b>Đối xứng</b>: Mean ≈ Median.</li>
</ul>
<div class="note">💡 Quy tắc thực chiến: dữ liệu có ngoại lai hoặc bị lệch (lương, giá nhà, thời gian giao hàng) → báo cáo <b>trung vị</b>, hoặc báo cả hai.</div>`},
{ic:'⚖️', h:'Trung bình có trọng số', html:`
<p>Khi các phần tử có "độ quan trọng" khác nhau, dùng <b>trung bình có trọng số</b>:</p>
<div class="formula">Mean_w = Σ(giá trị × trọng số) / Σ(trọng số)</div>
<p><b>Ví dụ:</b> Cửa hàng A có 100 đơn, giá trị TB 200k; cửa hàng B có 300 đơn, TB 100k. AOV chung <b>không phải</b> (200+100)/2 = 150k, mà là:</p>
<div class="formula">(100×200 + 300×100) / 400 = 50.000 / 400 = 125k</div>
<div class="note warn">⚠️ Lấy "trung bình của các trung bình" là lỗi rất phổ biến trong báo cáo!</div>`},
{ic:'📊', h:'Biểu đồ minh hoạ: 1 ngoại lai kéo lệch trung bình', chart:'l3', html:`
<p>Lương (triệu đồng/tháng) của 9 nhân viên một startup, trong đó có CEO. Đường cam là trung bình, đường xanh là trung vị:</p>`, after:`<p class="chart-cap">Chỉ 1 người lương 75 triệu đã kéo trung bình lên 18 triệu, trong khi 8/9 người nhận ≤ 15 triệu (NV = Nhân viên)</p>`},
{ic:'🧮', h:'Tự thực hành: máy tính thống kê', calc:true, html:`
<p>Nhập dãy số cách nhau bởi dấu phẩy hoặc khoảng trắng. Thử thêm một số rất lớn để xem trung bình thay đổi ra sao!</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Startup <b>"DataViet"</b> chuẩn bị đăng tin tuyển dụng. Phòng nhân sự đưa bạn bảng lương tháng (triệu đồng) của 9 nhân sự hiện tại để viết câu "mức lương tại công ty":</p>
<div class="tbl-wrap"><table>
<tr><th>Nhân sự</th><th>NV1</th><th>NV2</th><th>NV3</th><th>NV4</th><th>NV5</th><th>NV6</th><th>NV7</th><th>NV8</th><th>CEO</th></tr>
<tr><td>Lương</td><td class="num">8</td><td class="num">9</td><td class="num">10</td><td class="num">10</td><td class="num">10</td><td class="num">12</td><td class="num">13</td><td class="num">15</td><td class="num hl-bad">75</td></tr>
</table></div>
<p class="small muted">NV = Nhân viên. Dữ liệu đã được sắp xếp tăng dần. Tổng quỹ lương = 162 triệu.</p>`,
questions:[
{q:'Lương trung bình (mean) của 9 người là bao nhiêu?',
 o:['10 triệu','15 triệu','18 triệu','20 triệu'],
 a:2, e:'Tổng = 8+9+10+10+10+12+13+15+75 = 162. Mean = 162 / 9 = <b>18 triệu</b>.'},
{q:'Trung vị (median) của lương là bao nhiêu?',
 o:['10 triệu','12 triệu','18 triệu','11 triệu'],
 a:0, e:'9 giá trị đã sắp xếp → trung vị là giá trị thứ (9+1)/2 = <b>thứ 5</b>, tức <b>10 triệu</b>.'},
{q:'Mode (giá trị xuất hiện nhiều nhất) là bao nhiêu?',
 o:['8 triệu','10 triệu','75 triệu','Không có mode'],
 a:1, e:'10 xuất hiện 3 lần, nhiều nhất → <b>Mode = 10 triệu</b>.'},
{q:'Vì sao trung bình (18) cao hơn hẳn trung vị (10)?',
 o:['Do tính toán sai ở bước cộng tổng quỹ lương của cả công ty','Do lương CEO 75 triệu là ngoại lai kéo trung bình lên; phân phối bị lệch phải','Do có quá nhiều người lương 10 triệu nên trung bình bị đẩy lên','Vì trung bình luôn lớn hơn trung vị với mọi bộ dữ liệu về lương'],
 a:1, e:'Trung bình dùng mọi giá trị nên bị <b>ngoại lai 75</b> kéo mạnh. Đây là <b>phân phối lệch phải</b> (đuôi dài phía giá trị lớn) → Mean &gt; Median.'},
{q:'Để mô tả "mức lương điển hình" cho ứng viên một cách trung thực, nên dùng chỉ số nào?',
 o:['Trung bình 18 triệu (đã tính cả 9 người)','Lương cao nhất 75 triệu (để thu hút ứng viên)','Trung vị 10 triệu (có thể kèm khoảng 8–15 triệu)','Tổng quỹ lương 162 triệu chia cho số phòng ban'],
 a:2, e:'8/9 người nhận ≤ 15 triệu, nên <b>trung vị</b> phản ánh "người điển hình" tốt hơn nhiều so với trung bình bị ngoại lai làm sai lệch.'},
{q:'Nếu bỏ CEO ra (còn 8 nhân viên), lương trung bình là bao nhiêu?',
 o:['10,875 triệu','10 triệu (bằng trung vị)','11,5 triệu (bỏ thêm người thấp nhất)','12 triệu (lấy 96 chia 8)'],
 a:0, e:'Tổng 8 người = 162 − 75 = 87. Mean = 87 / 8 = <b>10,875 triệu</b>. Bỏ 1 người thôi mà trung bình giảm hơn 7 triệu!'},
{q:'Trung vị của 8 nhân viên (đã bỏ CEO) là bao nhiêu?',
 o:['10 triệu','10,5 triệu','11 triệu','12 triệu'],
 a:0, e:'8 giá trị: 8, 9, 10, <b>10, 10</b>, 12, 13, 15. n chẵn → trung bình 2 giá trị thứ 4 và 5 = (10+10)/2 = <b>10 triệu</b>. Trung vị gần như không đổi.'},
{q:'Công ty tuyển thêm 1 người lương 11 triệu (tổng 10 người, có CEO). Trung vị mới là bao nhiêu?',
 o:['10 triệu (giữ nguyên)','11 triệu (lương người mới)','10,5 triệu','12 triệu (trung bình mới)'],
 a:2, e:'Dãy mới: 8, 9, 10, 10, <b>10, 11</b>, 12, 13, 15, 75. n = 10 → trung vị = (10 + 11)/2 = <b>10,5 triệu</b>.'},
{q:'Với phân phối LỆCH PHẢI, quan hệ thường gặp là:',
 o:['Mean < Median','Mean = Median','Mean > Median','Không xác định được'],
 a:2, e:'Đuôi dài về phía giá trị lớn kéo trung bình lên cao → <b>Mean &gt; Median</b>.'},
{q:'Một shop bán 6 áo với size: S, M, M, L, M, XL. Thước đo trung tâm nào dùng được?',
 o:['Trung bình','Trung vị là "M,5"','Mode = M','Không thước đo nào dùng được'],
 a:2, e:'Size là biến định tính → không tính trung bình. <b>Mode = M</b> (xuất hiện 3 lần) cho biết size bán chạy nhất để nhập hàng.'},
{q:'Điểm giữa kỳ 7 (trọng số 40%), cuối kỳ 9 (trọng số 60%). Điểm tổng kết là bao nhiêu?',
 o:['8,0','8,2','8,4','7,8'],
 a:1, e:'Trung bình có trọng số = 7×0,4 + 9×0,6 = 2,8 + 5,4 = <b>8,2</b>.'},
{q:'Cửa hàng A: 100 đơn, AOV 200k. Cửa hàng B: 300 đơn, AOV 100k. AOV chung của cả hai là bao nhiêu?',
 o:['150k','125k','175k','100k'],
 a:1, e:'Tổng doanh thu = 100×200k + 300×100k = 50.000k. Tổng đơn = 400. AOV = 50.000k/400 = <b>125k</b>. Đáp án 150k là bẫy "trung bình của các trung bình".'},
{q:'Nếu MỌI nhân sự được tăng thêm 2 triệu, lương trung bình mới là bao nhiêu?',
 o:['18 triệu','19,8 triệu','20 triệu','36 triệu'],
 a:2, e:'Cộng cùng một hằng số vào mọi giá trị thì trung bình cũng tăng đúng hằng số đó: 18 + 2 = <b>20 triệu</b>. (Trung vị cũng tăng 2, thành 12.)'},
{q:'Nếu MỌI nhân sự được tăng 10% lương, trung vị mới là bao nhiêu?',
 o:['10 triệu','11 triệu','12 triệu','10,1 triệu'],
 a:1, e:'Nhân mọi giá trị với 1,1 thì thứ tự không đổi, trung vị cũng nhân 1,1: 10 × 1,1 = <b>11 triệu</b>.'},
{q:'Tin tuyển dụng ghi "Lương trung bình tại công ty: 18 triệu". Vấn đề là gì?',
 o:['Không có vấn đề gì, số liệu tính đúng nên ghi như vậy là trung thực','Đúng về toán học nhưng gây hiểu lầm, vì 8/9 người nhận ít hơn 18 triệu','Sai vì phải ghi 75 triệu là mức lương cao nhất mà ứng viên có thể đạt','Sai vì trung bình phải là 10 triệu, công ty đã cộng nhầm quỹ lương'],
 a:1, e:'Con số đúng nhưng <b>gây hiểu lầm</b>: ứng viên sẽ kỳ vọng sai. DA có trách nhiệm chọn thước đo trung thực, ở đây là trung vị hoặc khoảng lương.'},
{q:'Thời gian giao 5 đơn (phút): 30, 35, 40, 45, 200. Trung vị là bao nhiêu?',
 o:['40 phút','70 phút','35 phút','45 phút'],
 a:0, e:'Đã sắp xếp, giá trị giữa (thứ 3) là <b>40 phút</b>.'},
{q:'Cũng dữ liệu trên (30, 35, 40, 45, 200), thời gian giao trung bình là bao nhiêu?',
 o:['40 phút','50 phút','70 phút','60 phút'],
 a:2, e:'Tổng = 350, chia 5 = <b>70 phút</b>. Một đơn kẹt 200 phút làm trung bình gần gấp đôi trung vị.'},
{q:'Dữ liệu chiều cao khách đến cửa hàng có HAI đỉnh rõ rệt (hai mode). Điều này thường gợi ý gì?',
 o:['Dữ liệu chắc chắn bị lỗi nhập liệu, nên xoá một trong hai đỉnh đi','Có thể đang trộn hai nhóm khác nhau (ví dụ nam và nữ), nên tách nhóm để phân tích','Đây là phân phối chuẩn, chỉ là có hai đỉnh do làm tròn số đo','Trung bình luôn bằng mode, nên chỉ cần báo cáo giá trị trung bình'],
 a:1, e:'Phân phối <b>hai đỉnh (bimodal)</b> thường là dấu hiệu có <b>hai nhóm con</b> trộn lẫn. Tách theo nhóm sẽ cho kết luận chính xác hơn.'},
{q:'Một quán có doanh thu trung bình 12 triệu/ngày trong 30 ngày. Tổng doanh thu tháng là bao nhiêu?',
 o:['42 triệu','360 triệu','400 triệu','12 triệu'],
 a:1, e:'Tổng = Trung bình × Số lượng = 12 × 30 = <b>360 triệu</b>. Đây là cách "suy ngược" rất hay dùng để kiểm tra nhanh báo cáo.'},
{q:'Nếu lương CEO tăng từ 75 lên 120 triệu (8 người còn lại giữ nguyên), điều gì xảy ra?',
 o:['Trung bình tăng 5 triệu (lên 23), trung vị giữ nguyên 10','Cả trung bình và trung vị đều tăng thêm 5 triệu','Trung vị tăng theo CEO, còn trung bình giữ nguyên','Không chỉ số nào thay đổi vì chỉ có 1 người tăng lương'],
 a:0, e:'Tổng tăng 45 → trung bình tăng 45/9 = 5 (lên <b>23</b>). Người đứng giữa vẫn là 10 → <b>trung vị không đổi</b>. Minh chứng rõ nhất cho việc trung vị "miễn nhiễm" với ngoại lai.'}
]},

/* ============================ BÀI 4 ============================ */
{
id:'m1l4', module:'m1', no:4,
title:'Độ phân tán & Phân phối chuẩn',
summary:'Khoảng biến thiên, IQR, độ lệch chuẩn, z-score, quy tắc 68-95-99,7 và ngoại lai.',
time:'20 phút',
sections:[
{ic:'↔️', h:'Vì sao trung bình thôi là chưa đủ?', html:`
<p>Hai hãng giao hàng cùng có thời gian giao <b>trung bình 30 phút</b>:</p>
<ul>
<li>Giao Nhanh: 28, 29, 30, 31, 32 phút</li>
<li>Giao Rẻ: 10, 20, 30, 40, 50 phút</li>
</ul>
<p>Rõ ràng Giao Nhanh <b>ổn định</b> hơn nhiều. Thước đo <b>độ phân tán</b> cho biết dữ liệu "trải rộng" đến đâu quanh giá trị trung tâm.</p>`},
{ic:'📏', h:'Các thước đo độ phân tán', html:`
<ul>
<li><b>Khoảng biến thiên (Range)</b> = Max − Min. Đơn giản nhưng nhạy với ngoại lai.</li>
<li><b>Phương sai (Variance)</b> = trung bình bình phương độ lệch so với mean.
<div class="formula">σ² = Σ(x − mean)² / n</div>
<span class="small muted">(Khi tính trên mẫu, chia cho n − 1. Trong bài này ta chia cho n cho dễ tính.)</span></li>
<li><b>Độ lệch chuẩn (SD, σ)</b> = √phương sai. Cùng đơn vị với dữ liệu nên dễ hiểu hơn phương sai (phương sai có đơn vị "phút²").</li>
<li><b>Hệ số biến thiên (CV)</b> = SD / Mean. Dùng để so sánh độ biến động giữa các nhóm có quy mô khác nhau.</li>
</ul>`},
{ic:'📦', h:'Tứ phân vị, IQR & Box plot', html:`
<p>Sắp xếp dữ liệu rồi chia làm 4 phần bằng nhau:</p>
<ul>
<li><b>Q1</b> (phân vị 25%): trung vị của nửa dưới</li>
<li><b>Q2</b> = Trung vị</li>
<li><b>Q3</b> (phân vị 75%): trung vị của nửa trên</li>
<li><b>IQR = Q3 − Q1</b>: độ rộng của 50% dữ liệu ở giữa</li>
</ul>
<p><b>Quy tắc 1,5×IQR</b> để phát hiện ngoại lai:</p>
<div class="formula">Ngưỡng dưới = Q1 − 1,5×IQR<br>Ngưỡng trên = Q3 + 1,5×IQR</div>
<p><b>Box plot</b> vẽ hộp từ Q1 đến Q3, vạch giữa hộp là trung vị, "râu" kéo đến giá trị xa nhất còn trong ngưỡng; điểm nằm ngoài là ngoại lai.</p>
<div class="note warn">⚠️ Gặp ngoại lai: <b>điều tra trước, xử lý sau</b>. Nó có thể là lỗi nhập liệu, nhưng cũng có thể là ngày siêu sale, một thông tin kinh doanh rất giá trị!</div>
<p class="small muted">Lưu ý: Excel/Sheets có vài cách tính tứ phân vị hơi khác nhau, kết quả có thể lệch chút ít. Trong bài này ta dùng cách "trung vị của nửa dưới/nửa trên" (không tính trung vị chung).</p>`},
{ic:'🔔', h:'Phân phối chuẩn & quy tắc 68-95-99,7', chart:'l4', html:`
<p>Nhiều dữ liệu tự nhiên (chiều cao, sai số đo, điểm thi lớn) có dạng <b>hình chuông đối xứng</b>, gọi là phân phối chuẩn. Khi đó:</p>
<ul>
<li>≈ <b>68%</b> dữ liệu nằm trong mean ± 1 SD</li>
<li>≈ <b>95%</b> nằm trong mean ± 2 SD</li>
<li>≈ <b>99,7%</b> nằm trong mean ± 3 SD</li>
</ul>
<p>Kéo thanh trượt để xem SD thay đổi hình dạng chuông thế nào (mean = 168 cm):</p>
<input type="range" id="sdSlider" min="3" max="12" step="1" value="6" aria-label="Độ lệch chuẩn">
<p class="small muted" style="text-align:center">SD = <b id="sdVal">6</b> cm → 68% người cao từ <b id="sdRange">162–174</b> cm</p>`, after:`<p class="chart-cap">Chiều cao nam giới: phân phối chuẩn, mean 168 cm</p>`},
{ic:'🎚️', h:'Điểm chuẩn hoá (z-score)', html:`
<div class="formula">z = (x − mean) / SD</div>
<p>z cho biết một giá trị cách trung bình <b>bao nhiêu lần độ lệch chuẩn</b>. z = 2 nghĩa là cao hơn trung bình 2 SD (thuộc nhóm ~2,5% cao nhất nếu phân phối chuẩn). z giúp <b>so sánh công bằng</b> giữa các thang đo khác nhau.</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Bạn là DA của chuỗi bán lẻ <b>"Mart24"</b>, được giao 2 việc:</p>
<p><b>Việc 1 – Chọn đối tác giao hàng.</b> Thời gian giao 5 đơn thử nghiệm (phút):</p>
<div class="tbl-wrap"><table>
<tr><th>Hãng</th><th class="num">Đơn 1</th><th class="num">Đơn 2</th><th class="num">Đơn 3</th><th class="num">Đơn 4</th><th class="num">Đơn 5</th></tr>
<tr><td>Giao Nhanh</td><td class="num">28</td><td class="num">29</td><td class="num">30</td><td class="num">31</td><td class="num">32</td></tr>
<tr><td>Giao Rẻ</td><td class="num">10</td><td class="num">20</td><td class="num">30</td><td class="num">40</td><td class="num">50</td></tr>
</table></div>
<p><b>Việc 2 – Soát doanh số.</b> Doanh số 9 ngày của một cửa hàng (triệu đồng, đã sắp xếp):</p>
<div class="tbl-wrap"><table><tr><td class="num">12</td><td class="num">15</td><td class="num">17</td><td class="num">18</td><td class="num">20</td><td class="num">21</td><td class="num">23</td><td class="num">25</td><td class="num hl-bad">60</td></tr></table></div>
<p class="small muted">Phương sai tính theo cách chia cho n. Tứ phân vị tính theo cách trung vị của nửa dưới/nửa trên.</p>`,
questions:[
{q:'Thời gian giao trung bình của hai hãng lần lượt là?',
 o:['30 và 30 phút','30 và 35 phút','28 và 30 phút','32 và 50 phút'],
 a:0, e:'Giao Nhanh: 150/5 = 30. Giao Rẻ: 150/5 = 30. <b>Bằng nhau</b>, nên phải nhìn vào độ phân tán mới thấy sự khác biệt.'},
{q:'Khoảng biến thiên (Range) của Giao Rẻ là bao nhiêu?',
 o:['4 phút','20 phút','40 phút','50 phút'],
 a:2, e:'Range = Max − Min = 50 − 10 = <b>40 phút</b>. Giao Nhanh chỉ có range = 32 − 28 = 4 phút.'},
{q:'Phương sai (chia cho n) của Giao Nhanh là bao nhiêu?',
 o:['1','2','2,5','10'],
 a:1, e:'Độ lệch so với 30: −2, −1, 0, 1, 2. Bình phương: 4, 1, 0, 1, 4 → tổng 10. Phương sai = 10/5 = <b>2</b> (phút²).'},
{q:'Độ lệch chuẩn (chia cho n) của Giao Rẻ xấp xỉ bao nhiêu?',
 o:['10 phút','14,1 phút','20 phút','200 phút'],
 a:1, e:'Độ lệch: −20, −10, 0, 10, 20 → bình phương: 400, 100, 0, 100, 400 = 1.000. Phương sai = 1.000/5 = 200. SD = √200 ≈ <b>14,1 phút</b>.'},
{q:'Mart24 cam kết "giao trong 35 phút". Nên chọn hãng nào và vì sao?',
 o:['Giao Rẻ, vì có những đơn chỉ mất 10 phút, nhanh hơn hẳn Giao Nhanh','Giao Nhanh, vì độ lệch chuẩn nhỏ, thời gian giao ổn định và luôn dưới 35 phút','Hai hãng như nhau vì cùng trung bình, nên chọn hãng nào cũng được','Không đủ dữ liệu để chọn, cần thu thêm vài tháng rồi mới quyết định'],
 a:1, e:'Cam kết dịch vụ cần <b>sự ổn định</b>. Giao Nhanh có SD ≈ 1,4 phút, mọi đơn ≤ 32 phút; Giao Rẻ có 2/5 đơn vượt 35 phút.'},
{q:'Phương sai của thời gian giao hàng có đơn vị là gì?',
 o:['phút','phút²','%','Không có đơn vị'],
 a:1, e:'Phương sai là bình phương độ lệch → đơn vị <b>phút²</b>, rất khó hình dung. Vì thế ta lấy căn để có độ lệch chuẩn cùng đơn vị "phút".'},
{q:'Độ lệch chuẩn bằng 0 có nghĩa là gì?',
 o:['Dữ liệu bị lỗi khi tính toán','Mọi giá trị đều bằng nhau','Trung bình của dữ liệu bằng 0','Dữ liệu có ít nhất một ngoại lai'],
 a:1, e:'SD = 0 khi <b>không có giá trị nào lệch khỏi trung bình</b>, tức tất cả giá trị giống hệt nhau.'},
{q:'Với doanh số 9 ngày, Q1 (tứ phân vị thứ nhất) là bao nhiêu?',
 o:['15','16','17','18'],
 a:1, e:'Trung vị là 20 (giá trị thứ 5). Nửa dưới: 12, 15, 17, 18 → Q1 = (15 + 17)/2 = <b>16</b>.'},
{q:'IQR của doanh số 9 ngày là bao nhiêu?',
 o:['8','4','48','12'],
 a:0, e:'Nửa trên: 21, 23, 25, 60 → Q3 = (23 + 25)/2 = 24. IQR = Q3 − Q1 = 24 − 16 = <b>8</b>.'},
{q:'Ngưỡng trên để xác định ngoại lai (theo quy tắc 1,5×IQR) là bao nhiêu?',
 o:['32','36','40','48'],
 a:1, e:'Ngưỡng trên = Q3 + 1,5 × IQR = 24 + 1,5 × 8 = 24 + 12 = <b>36</b>.'},
{q:'Giá trị nào trong doanh số 9 ngày là ngoại lai?',
 o:['12','25','60','Không có ngoại lai'],
 a:2, e:'60 &gt; 36 → <b>60 là ngoại lai</b>. Ngưỡng dưới = 16 − 12 = 4, không giá trị nào nhỏ hơn 4.'},
{q:'Phát hiện ngày doanh số 60 triệu là ngoại lai. Bạn nên làm gì?',
 o:['Xoá ngay khỏi dữ liệu để trung bình không bị kéo lệch lên và tính lại mọi chỉ số','Điều tra nguyên nhân trước: lỗi nhập liệu hay sự kiện thật (siêu sale, đơn sỉ lớn)','Thay bằng trung bình của các ngày còn lại cho số liệu đẹp hơn (giữ nguyên số dòng)','Nhân đôi mọi ngày khác cho cân đối với ngày có doanh số cao'],
 a:1, e:'Ngoại lai có thể là lỗi, nhưng cũng có thể là <b>tín hiệu kinh doanh quý giá</b> (vì sao hôm đó bán gấp 3?). Luôn <b>điều tra trước khi xử lý</b>.'},
{q:'Trên biểu đồ hộp (box plot), vạch kẻ bên trong hộp biểu diễn gì?',
 o:['Trung bình','Trung vị','Mode','Giá trị lớn nhất'],
 a:1, e:'Vạch giữa hộp là <b>trung vị</b>; hai cạnh hộp là Q1 và Q3.'},
{q:'Chiều cao nam giới phân phối chuẩn với mean 168 cm, SD 6 cm. Khoảng 68% nam giới cao trong khoảng nào?',
 o:['156–180 cm','162–174 cm','165–171 cm','150–186 cm'],
 a:1, e:'68% nằm trong mean ± 1 SD = 168 ± 6 → <b>162–174 cm</b>.'},
{q:'Cũng phân phối trên, khoảng 95% nam giới cao trong khoảng nào?',
 o:['162–174 cm','156–180 cm','150–186 cm','160–176 cm'],
 a:1, e:'95% nằm trong mean ± 2 SD = 168 ± 12 → <b>156–180 cm</b>.'},
{q:'z-score của một người cao 180 cm (mean 168, SD 6) là bao nhiêu?',
 o:['1','1,5','2','12'],
 a:2, e:'z = (180 − 168)/6 = 12/6 = <b>2</b>. Người này cao hơn trung bình 2 độ lệch chuẩn.'},
{q:'Một giá trị có z = −1,5 nghĩa là gì?',
 o:['Thấp hơn trung bình đúng 1,5 đơn vị đo','Thấp hơn trung bình 1,5 lần độ lệch chuẩn','Là một giá trị âm, nhỏ hơn số 0','Chắc chắn là ngoại lai, cần loại bỏ'],
 a:1, e:'z đo khoảng cách theo <b>đơn vị độ lệch chuẩn</b>. Dấu âm nghĩa là <b>nhỏ hơn</b> trung bình.'},
{q:'An thi đề X (mean 70, SD 10) được 85. Bình thi đề Y (mean 60, SD 5) được 70. Xét theo z-score, ai làm bài tốt hơn so với mặt bằng chung?',
 o:['An, vì điểm 85 cao hơn hẳn điểm 70 của Bình','Bình, vì z của Bình = 2 > z của An = 1,5','Bằng nhau, vì cả hai đều cao hơn trung bình','Không so sánh được vì hai đề có độ khó khác nhau'],
 a:1, e:'z(An) = (85 − 70)/10 = 1,5. z(Bình) = (70 − 60)/5 = <b>2</b>. So với mặt bằng đề của mình, <b>Bình nổi trội hơn</b>.'},
{q:'Sản phẩm A bán TB 200 cái/ngày, SD 20. Sản phẩm B bán TB 50 cái/ngày, SD 10. Sản phẩm nào biến động TƯƠNG ĐỐI nhiều hơn?',
 o:['A, vì độ lệch chuẩn 20 lớn gấp đôi của B','B, vì hệ số biến thiên CV = 20% so với 10% của A','Như nhau, vì SD đều bằng 10% trung bình','Không thể so sánh vì hai sản phẩm bán ở mức khác nhau'],
 a:1, e:'CV(A) = 20/200 = 10%. CV(B) = 10/50 = <b>20%</b>. Khi quy mô khác nhau, dùng <b>CV</b> để so sánh độ biến động tương đối.'},
{q:'Thời gian giao hàng tuân theo phân phối chuẩn. Khoảng bao nhiêu % đơn giao CHẬM hơn mean + 2 SD?',
 o:['5%','2,5%','16%','0,3%'],
 a:1, e:'95% nằm trong ± 2 SD → 5% nằm ngoài, chia đều 2 đuôi → mỗi đuôi ≈ <b>2,5%</b>. Phía chậm hơn chỉ là đuôi phải.'}
]},

/* ============================ BÀI 5 ============================ */
{
id:'m1l5', module:'m1', no:5,
title:'Tương quan, Xác suất & A/B Testing',
summary:'Đọc biểu đồ phân tán, tương quan ≠ nhân quả, tỉ lệ chuyển đổi và kiểm định A/B.',
time:'25 phút',
sections:[
{ic:'🔗', h:'Tương quan (Correlation)', html:`
<p><b>Hệ số tương quan r</b> đo mức độ hai biến định lượng <b>cùng biến đổi theo đường thẳng</b>, nằm trong khoảng −1 đến +1:</p>
<ul>
<li><b>r ≈ +1:</b> tương quan dương mạnh (cái này tăng, cái kia tăng)</li>
<li><b>r ≈ −1:</b> tương quan âm mạnh (cái này tăng, cái kia giảm)</li>
<li><b>r ≈ 0:</b> không có quan hệ tuyến tính</li>
</ul>
<p>Mức tham khảo: |r| &lt; 0,3 yếu; 0,3–0,7 trung bình; &gt; 0,7 mạnh. Công cụ trực quan là <b>biểu đồ phân tán (scatter plot)</b>.</p>`},
{ic:'🚫', h:'Tương quan KHÔNG phải nhân quả', html:`
<p>Doanh số kem và số vụ đuối nước tăng cùng nhau vào mùa hè. Kem không gây đuối nước! Cả hai cùng bị một <b>biến gây nhiễu</b> tác động: <b>thời tiết nóng</b>.</p>
<p>Muốn chứng minh <b>nhân quả</b>, cách đáng tin nhất là <b>thí nghiệm có đối chứng ngẫu nhiên</b>, trong kinh doanh gọi là <b>A/B testing</b>.</p>
<div class="note warn">⚠️ Cẩn thận khi <b>ngoại suy</b>: đường xu hướng chỉ đáng tin trong phạm vi dữ liệu đã quan sát.</div>`},
{ic:'📈', h:'Biểu đồ minh hoạ: chi phí quảng cáo và doanh thu', chart:'l5', html:`
<p>Dữ liệu 8 tuần của một shop online. Mỗi chấm là một tuần; đường cam là xu hướng <span class="mono">y = 3,5x + 25</span>:</p>`, after:`<p class="chart-cap">Trục ngang: chi phí quảng cáo (triệu đồng). Trục dọc: doanh thu (triệu đồng)</p>`},
{ic:'🎲', h:'Xác suất & tỉ lệ chuyển đổi', html:`
<ul>
<li><b>Xác suất</b> = số trường hợp thuận lợi / tổng số trường hợp (0 đến 1, hay 0–100%).</li>
<li><b>Tỉ lệ chuyển đổi (CR)</b> = số người mua / số lượt truy cập.</li>
<li>Hai bước nối tiếp thì <b>nhân</b> xác suất: 30% mở email × 10% trong số đó mua = 3% tổng số người nhận mua.</li>
<li>Phân biệt: tăng từ 4% lên 5% là tăng <b>1 điểm phần trăm</b> (tuyệt đối), nhưng tăng <b>25%</b> (tương đối).</li>
</ul>`},
{ic:'🧪', h:'A/B Testing từng bước', html:`
<ol class="steps">
<li>Đặt giả thuyết: "Nút cam sẽ tăng tỉ lệ mua so với nút xanh".</li>
<li>Chia khách <b>ngẫu nhiên</b> thành nhóm A (đối chứng, giữ nguyên) và B (thử nghiệm). Chỉ thay đổi <b>một yếu tố</b>.</li>
<li>Xác định trước cỡ mẫu và thời gian chạy; không "nhìn trộm" rồi dừng sớm.</li>
<li>So sánh kết quả và kiểm tra <b>ý nghĩa thống kê</b> (p-value).</li>
</ol>
<p><b>p-value</b>: nếu thực ra hai phiên bản <i>không khác gì nhau</i>, thì xác suất ta vẫn thấy chênh lệch lớn như vậy (hoặc hơn) chỉ do ngẫu nhiên là bao nhiêu. Quy ước phổ biến: <b>p &lt; 0,05</b> → khác biệt có ý nghĩa thống kê.</p>
<div class="note">💡 p-value <b>không phải</b> "xác suất giả thuyết đúng". Và "có ý nghĩa thống kê" chưa chắc đã "đáng giá về kinh doanh": hãy tính thêm lợi ích bằng tiền.</div>`}
],
caseStudy:`
<p><b>Tình huống:</b> Shop online <b>"Nhà Xinh"</b> muốn biết (1) quảng cáo có hiệu quả không và (2) nên đổi nút "Mua ngay" từ màu xanh sang màu cam không.</p>
<p><b>Dữ liệu 1 – Quảng cáo 8 tuần (triệu đồng):</b></p>
<div class="tbl-wrap"><table>
<tr><th>Tuần</th><th class="num">1</th><th class="num">2</th><th class="num">3</th><th class="num">4</th><th class="num">5</th><th class="num">6</th><th class="num">7</th><th class="num">8</th></tr>
<tr><td>Chi QC</td><td class="num">5</td><td class="num">8</td><td class="num">10</td><td class="num">12</td><td class="num">15</td><td class="num">18</td><td class="num">20</td><td class="num">25</td></tr>
<tr><td>Doanh thu</td><td class="num">40</td><td class="num">52</td><td class="num">60</td><td class="num">66</td><td class="num">80</td><td class="num">88</td><td class="num">95</td><td class="num">110</td></tr>
</table></div>
<p class="small muted">Đường xu hướng ước lượng: Doanh thu ≈ 3,5 × Chi QC + 25</p>
<p><b>Dữ liệu 2 – A/B test nút "Mua ngay" (chia ngẫu nhiên, chạy 14 ngày):</b></p>
<div class="tbl-wrap"><table>
<tr><th>Nhóm</th><th class="num">Lượt truy cập</th><th class="num">Số đơn</th></tr>
<tr><td>A – Nút xanh (cũ)</td><td class="num">5.000</td><td class="num">200</td></tr>
<tr><td>B – Nút cam (mới)</td><td class="num">5.000</td><td class="num">250</td></tr>
</table></div>
<p class="small muted">Kiểm định cho kết quả p-value ≈ 0,016. Giá trị đơn trung bình (AOV) = 300.000đ.</p>`,
questions:[
{q:'Nhìn dữ liệu quảng cáo 8 tuần, mối quan hệ giữa chi phí QC và doanh thu là gì?',
 o:['Tương quan âm mạnh','Không có tương quan','Tương quan dương mạnh','Tương quan dương yếu'],
 a:2, e:'Chi QC tăng thì doanh thu tăng đều đặn, các điểm gần như nằm trên một đường thẳng đi lên → <b>tương quan dương mạnh</b>.'},
{q:'Hệ số tương quan r của dữ liệu này gần với giá trị nào nhất?',
 o:['−0,9','0','0,3','0,99'],
 a:3, e:'Các điểm bám rất sát đường thẳng đi lên → r rất gần +1, khoảng <b>0,99</b>.'},
{q:'Hệ số tương quan r = −0,8 giữa "giá bán" và "số lượng bán" có nghĩa là gì?',
 o:['Giá tăng thì số lượng bán có xu hướng giảm, quan hệ khá mạnh','Giá không ảnh hưởng gì đến số lượng bán vì r nhỏ hơn 0','Giá tăng 1% thì số lượng bán giảm đúng 0,8%','Dữ liệu bị lỗi vì hệ số tương quan không thể âm'],
 a:0, e:'r âm = <b>ngược chiều</b>, |r| = 0,8 là <b>mạnh</b>. Lưu ý r không cho biết "giảm bao nhiêu %", đó là việc của hệ số hồi quy/độ co giãn.'},
{q:'Doanh số kem và số vụ đuối nước có tương quan dương. Giải thích hợp lý nhất?',
 o:['Ăn kem gây đuối nước vì người ta xuống nước ngay sau khi ăn','Đuối nước làm người ta ăn kem nhiều hơn để giải toả căng thẳng','Cả hai cùng tăng do một biến gây nhiễu: thời tiết nóng (mùa hè)','Đây là trùng hợp hoàn toàn, hai số liệu không có liên hệ gì'],
 a:2, e:'Đây là ví dụ kinh điển của <b>biến gây nhiễu (confounder)</b>. Tương quan ≠ nhân quả.'},
{q:'Theo đường xu hướng (Doanh thu ≈ 3,5 × Chi QC + 25), nếu chi 30 triệu thì doanh thu dự kiến là bao nhiêu?',
 o:['105 triệu','130 triệu','115 triệu','135 triệu'],
 a:1, e:'3,5 × 30 + 25 = 105 + 25 = <b>130 triệu</b>. Lưu ý 30 hơi vượt phạm vi dữ liệu (5–25), nên chỉ coi là ước tính tham khảo.'},
{q:'Sếp hỏi: "Vậy chi 100 triệu sẽ thu 375 triệu đúng không?". Câu trả lời đúng nhất?',
 o:['Đúng, vì quan hệ tuyến tính nên cứ thế nhân lên: chi gấp 4 lần thì doanh thu cũng gấp khoảng 4 lần','Chưa chắc: 100 triệu nằm xa ngoài phạm vi dữ liệu (5–25 triệu); hiệu quả quảng cáo thường bão hoà, nên cần thử tăng dần và đo lại','Sai, doanh thu chắc chắn sẽ giảm vì chi quá nhiều cho quảng cáo luôn làm khách khó chịu','Không thể dự đoán gì từ dữ liệu này, vì hồi quy chỉ dùng để mô tả quá khứ chứ không dùng để ước lượng'],
 a:1, e:'<b>Ngoại suy</b> quá xa phạm vi dữ liệu rất rủi ro. Thực tế, mỗi đồng quảng cáo thêm thường mang lại ít hơn (lợi ích cận biên giảm dần).'},
{q:'Tỉ lệ chuyển đổi (CR) của nhóm A là bao nhiêu?',
 o:['2%','4%','5%','40%'],
 a:1, e:'CR = Số đơn / Lượt truy cập = 200 / 5.000 = <b>4%</b>.'},
{q:'Tỉ lệ chuyển đổi của nhóm B là bao nhiêu?',
 o:['5%','4,5%','25%','2,5%'],
 a:0, e:'250 / 5.000 = <b>5%</b>.'},
{q:'Nút cam (B) tăng tỉ lệ chuyển đổi TƯƠNG ĐỐI bao nhiêu % so với nút xanh (A)?',
 o:['1%','5%','20%','25%'],
 a:3, e:'Mức tăng tương đối = (5% − 4%) / 4% = <b>25%</b>.'},
{q:'Mức tăng TUYỆT ĐỐI của tỉ lệ chuyển đổi là bao nhiêu?',
 o:['1 điểm phần trăm','25 điểm phần trăm','5 điểm phần trăm','0,25 điểm phần trăm'],
 a:0, e:'5% − 4% = <b>1 điểm phần trăm</b>. Báo cáo cần nói rõ "tuyệt đối" hay "tương đối" để tránh hiểu lầm.'},
{q:'Vì sao phải chia khách vào nhóm A và B một cách NGẪU NHIÊN?',
 o:['Để tiết kiệm chi phí vì không phải chọn lọc khách cho từng nhóm','Để hai nhóm tương đồng về mọi mặt, nhờ đó khác biệt kết quả là do màu nút chứ không do đặc điểm khách','Để nhóm B có nhiều khách VIP hơn, giúp nút mới có kết quả tốt hơn','Không cần thiết, chia theo ngày truy cập hoặc theo thành phố cũng cho kết quả như nhau'],
 a:1, e:'Ngẫu nhiên hoá loại bỏ các biến gây nhiễu (khách cũ/mới, thiết bị, thời gian…). Đây là lý do A/B test chứng minh được <b>nhân quả</b>.'},
{q:'Nhóm A (giữ nguyên nút xanh) được gọi là gì?',
 o:['Nhóm thử nghiệm (treatment)','Nhóm đối chứng (control)','Nhóm ngoại lai (outlier)','Tổng thể (population)'],
 a:1, e:'Nhóm giữ nguyên hiện trạng để so sánh gọi là <b>nhóm đối chứng (control)</b>; nhóm B là <b>nhóm thử nghiệm (treatment)</b>.'},
{q:'p-value ≈ 0,016, ngưỡng ý nghĩa 0,05. Kết luận đúng là gì?',
 o:['Khác biệt có ý nghĩa thống kê; nhiều khả năng nút cam thực sự hiệu quả hơn','Không có khác biệt vì p-value nhỏ hơn 0,05','Nút cam chắc chắn tốt hơn 100%, không cần theo dõi thêm hay điều chỉnh gì','Cần p-value lớn hơn 0,05 mới đủ cơ sở để kết luận được về hiệu quả của nút cam'],
 a:0, e:'p = 0,016 &lt; 0,05 → bác bỏ giả thuyết "không khác biệt". Kết quả <b>có ý nghĩa thống kê</b>, nhưng thống kê không bao giờ cho sự chắc chắn 100%.'},
{q:'Cách hiểu nào về p-value = 0,016 là ĐÚNG?',
 o:['Có 1,6% khả năng nút cam tốt hơn nút xanh, nên gần như chắc chắn nút cam không hiệu quả','Có 98,4% khả năng nút cam tốt hơn nút xanh, vì lấy 100% trừ đi p-value là ra xác suất đó','Nếu thực sự hai nút như nhau, chỉ có khoảng 1,6% khả năng thấy chênh lệch lớn như vậy (hoặc hơn) do ngẫu nhiên','Nút cam làm tăng 1,6% doanh thu so với nút xanh trong suốt thời gian chạy thử nghiệm'],
 a:2, e:'p-value là xác suất quan sát được kết quả "cực đoan" như vậy <b>với giả định không có khác biệt</b>. Nó không phải xác suất giả thuyết đúng/sai.'},
{q:'Giả sử mỗi nhóm chỉ có 50 lượt truy cập: A có 2 đơn, B có 3 đơn. Kết luận thế nào?',
 o:['B tốt hơn A 50% (3 so với 2 đơn), nên đổi sang B ngay','Mẫu quá nhỏ, chênh lệch 1 đơn có thể hoàn toàn do ngẫu nhiên; chưa đủ bằng chứng','A tốt hơn B vì nhóm A ổn định hơn, chưa nên đổi','Dừng test vì vô ích, A/B test không dùng được cho cửa hàng nhỏ'],
 a:1, e:'Với mẫu nhỏ, chỉ 1 đơn chênh lệch đã tạo ra "+50%" ảo. <b>Cỡ mẫu</b> quyết định độ tin cậy của kết luận.'},
{q:'Nếu áp dụng nút cam cho 20.000 lượt truy cập/tháng, shop có thêm khoảng bao nhiêu đơn so với nút xanh?',
 o:['100 đơn','200 đơn','250 đơn','1.000 đơn'],
 a:1, e:'Nút xanh: 20.000 × 4% = 800 đơn. Nút cam: 20.000 × 5% = 1.000 đơn. Chênh lệch = <b>200 đơn/tháng</b>.'},
{q:'Với AOV 300.000đ, doanh thu tăng thêm mỗi tháng nhờ nút cam là bao nhiêu?',
 o:['6 triệu','30 triệu','60 triệu','300 triệu'],
 a:2, e:'200 đơn × 300.000đ = <b>60 triệu đồng/tháng</b>. Quy ra tiền giúp sếp thấy rõ giá trị kinh doanh của kết quả thống kê.'},
{q:'Chiến dịch email: 30% người nhận mở email, và 10% người mở email bấm mua. Tỉ lệ mua trên TỔNG số người nhận là bao nhiêu?',
 o:['40%','10%','3%','20%'],
 a:2, e:'Hai bước nối tiếp → nhân xác suất: 30% × 10% = 0,3 × 0,1 = <b>3%</b>.'},
{q:'Ngày đầu tiên của test, B dẫn trước rõ rệt. Đồng nghiệp đề nghị dừng test luôn và áp dụng B. Vấn đề là gì?',
 o:['Không có vấn đề, càng sớm áp dụng B càng tốt vì mỗi ngày chờ thêm là mất thêm đơn hàng; nếu sau này kết quả đổi thì đổi lại','"Nhìn trộm" và dừng sớm khiến kết quả dễ sai do dao động ngẫu nhiên và khác biệt giữa các ngày trong tuần; nên chạy đủ thời gian/cỡ mẫu đã định','Nên chạy thêm 1 giờ là đủ để xác nhận, vì xu hướng ngày đầu thường giữ nguyên đến cuối','Phải đổi sang test C với một màu khác, vì kết quả chênh quá rõ thì thường là do lỗi đo lường hoặc do lỗi chia nhóm ngày đầu'],
 a:1, e:'Dữ liệu sớm dao động mạnh, và hành vi khách khác nhau theo ngày trong tuần. Dừng sớm khi thấy kết quả "đẹp" làm tăng mạnh khả năng <b>kết luận sai</b>.'},
{q:'Nếu nhóm B vừa đổi màu nút, vừa GIẢM GIÁ 10% so với nhóm A, vấn đề là gì?',
 o:['Không sao, càng nhiều thay đổi càng nhanh có kết quả','Không thể biết hiệu quả đến từ màu nút hay từ việc giảm giá','Test sẽ cho p-value âm','Nhóm A sẽ bị thiệt'],
 a:1, e:'A/B test chuẩn chỉ thay đổi <b>một yếu tố</b> mỗi lần. Thay hai thứ cùng lúc thì hiệu ứng bị <b>trộn lẫn</b>, không tách được nguyên nhân.'}
]}
];
/* =========================================================
   NỘI DUNG HỌC – Mô-đun 2: Excel & Google Sheets thực chiến
   Mỗi bài: sections, caseStudy (bảng tính mẫu được ghim khi làm bài),
   recap (5 câu ôn bài trước), questions (20 câu)
   w: (tuỳ chọn) lý do từng phương án sai, hiện khi bạn chọn sai
   ========================================================= */

/* Vẽ bảng tính kiểu Excel: hàng chữ cột (A, B, C…) + cột số dòng (1, 2, 3…) */
function XL(headers, rows, opt={}){
  const start = (opt.col || 'A').charCodeAt(0), r0 = opt.row || 1;
  const letters = headers.map((_,i) => String.fromCharCode(start+i));
  const cell = v => {
    if (typeof v === 'number') return `<td class="num">${v.toLocaleString('vi-VN')}</td>`;
    if (v && typeof v === 'object') return `<td class="${v.c||''}">${v.v}</td>`;
    return `<td>${v}</td>`;
  };
  return `<div class="tbl-wrap xlw">${opt.title?`<div class="xl-title">${opt.title}</div>`:''}<table class="xl">
    <tr><th class="rn"></th>${letters.map(l=>`<th class="cl">${l}</th>`).join('')}</tr>
    <tr><th class="rn">${r0}</th>${headers.map(h=>`<th>${h}</th>`).join('')}</tr>
    ${rows.map((r,i)=>`<tr><th class="rn">${r0+1+i}</th>${r.map(cell).join('')}</tr>`).join('')}
  </table></div>`;
}
const bad = v => ({v, c:'hl-bad'});
const fx = s => `<code class="fx">${s.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code>`;
const SEP_NOTE = `<div class="note small">💡 Máy dùng cài đặt Việt Nam (dấu phẩy thập phân) thì Excel/Sheets ngăn cách tham số bằng dấu <b>;</b> thay cho dấu <b>,</b>. Ví dụ ${fx('=SUMIFS(E2:E11; B2:B11; "Hà Nội")')}.</div>`;

/* Dữ liệu bán hàng dùng chung cho Bài 2 và Bài 5 */
const SALES = [
  ['01/03/2026','Hà Nội','Áo thun',10,1500],
  ['01/03/2026','TP.HCM','Quần jean',5,2000],
  ['02/03/2026','Hà Nội','Quần jean',3,1200],
  ['02/03/2026','Đà Nẵng','Áo thun',8,1200],
  ['03/03/2026','TP.HCM','Áo thun',12,1800],
  ['03/03/2026','Hà Nội','Áo khoác',2,1000],
  ['04/03/2026','TP.HCM','Áo khoác',4,2000],
  ['04/03/2026','Đà Nẵng','Quần jean',6,2400],
  ['05/03/2026','Hà Nội','Áo thun',6,900],
  ['05/03/2026','TP.HCM','Quần jean',7,2800]
];
const SALES_TBL = XL(['Ngày','Chi nhánh','Sản phẩm','Số lượng','Doanh thu'], SALES);

LESSONS.push(
/* ============================ M2 · BÀI 1 ============================ */
{
id:'m2l1', module:'m2', no:1,
title:'Làm sạch dữ liệu bẩn & tách/gộp chuỗi',
summary:'TRIM, CLEAN, PROPER, TEXTSPLIT, LEFT/RIGHT, SUBSTITUTE, & , TEXTJOIN và xoá trùng lặp.',
time:'25 phút',
sections:[
{ic:'🧽', h:'Nguyên tắc làm sạch trên bảng tính', html:`
<ol class="steps">
<li><b>Giữ bản gốc:</b> sao chép sheet dữ liệu thô, không sửa trực tiếp.</li>
<li><b>Làm ở cột phụ:</b> viết công thức làm sạch ở cột mới, kiểm tra kết quả.</li>
<li><b>Dán giá trị (Paste values):</b> khi đã đúng, chép cột phụ và dán dạng giá trị để bỏ công thức.</li>
<li><b>Kiểm tra lại:</b> đếm số dòng, tìm trùng, lọc ô trống.</li>
</ol>
${SEP_NOTE}`},
{ic:'✂️', h:'Xoá khoảng trắng & ký tự lạ', html:`
<ul>
<li>${fx('=TRIM(A2)')}: xoá khoảng trắng ở <b>đầu, cuối</b> và rút nhiều khoảng trắng <b>ở giữa</b> còn 1.</li>
<li>${fx('=CLEAN(A2)')}: xoá ký tự <b>không in được</b> (dấu xuống dòng ẩn, ký tự điều khiển) thường dính vào khi xuất từ phần mềm.</li>
<li>${fx('=PROPER(A2)')}: viết hoa chữ cái đầu mỗi từ. ${fx('UPPER')} viết hoa tất cả, ${fx('LOWER')} viết thường tất cả.</li>
<li>${fx('=SUBSTITUTE(A2, " ", "")')}: thay thế chuỗi: ở đây thay mọi dấu cách bằng rỗng.</li>
</ul>
<div class="note warn">⚠️ Dữ liệu copy từ web hay có khoảng trắng đặc biệt CHAR(160) mà TRIM không xoá được. Dùng: ${fx('=TRIM(SUBSTITUTE(A2, CHAR(160), " "))')}</div>
<p>Kết hợp hay dùng nhất: ${fx('=PROPER(TRIM(CLEAN(A2)))')}: làm sạch ký tự lạ → bỏ khoảng trắng thừa → viết hoa chuẩn.</p>`},
{ic:'🔪', h:'Tách chuỗi', html:`
<ul>
<li>${fx('=TEXTSPLIT(A2, ", ")')} (Excel 365): tách chuỗi theo dấu phân cách, kết quả <b>tràn (spill)</b> sang các ô bên phải. Nếu các ô đó đang có dữ liệu → lỗi <b>#SPILL!</b>.</li>
<li>Google Sheets: ${fx('=SPLIT(A2, ",")')}. Excel đời cũ: <b>Data → Text to Columns</b>.</li>
<li>${fx('=LEFT(A2, 2)')}: lấy 2 ký tự bên trái. ${fx('=RIGHT(A2, 3)')}: lấy 3 ký tự bên phải. ${fx('=MID(A2, 3, 2)')}: lấy 2 ký tự bắt đầu từ vị trí 3.</li>
<li>${fx('=LEN(A2)')}: đếm số ký tự (tính cả khoảng trắng).</li>
</ul>`},
{ic:'🔗', h:'Gộp chuỗi', html:`
<ul>
<li>Toán tử ${fx('&')}: ${fx('=A2 & " - " & B2')} → "DH001 - Nguyễn Văn An".</li>
<li>${fx('=CONCAT(A2, B2)')}: nối các ô liền nhau, không có dấu phân cách.</li>
<li>${fx('=TEXTJOIN(", ", TRUE, A2:C2)')}: nối cả vùng với dấu phân cách; tham số <b>TRUE</b> = bỏ qua ô trống.</li>
</ul>`},
{ic:'👯', h:'Xử lý trùng lặp', html:`
<ul>
<li><b>Excel:</b> Data → <b>Remove Duplicates</b> → chọn cột khoá (ví dụ Mã đơn).</li>
<li><b>Google Sheets:</b> Dữ liệu → Dọn dẹp dữ liệu → <b>Xoá bản sao</b>.</li>
<li>Đánh dấu trước khi xoá: ${fx('=COUNTIF($A$2:$A$7, A2) > 1')} → TRUE nếu mã bị lặp.</li>
<li>${fx('=UNIQUE(A2:A7)')}: trả về danh sách giá trị không trùng (không làm mất dữ liệu gốc).</li>
</ul>
<div class="note">💡 Dấu <b>$</b> trong ${fx('$A$2:$A$7')} là <b>tham chiếu tuyệt đối</b>: khi kéo công thức xuống, vùng này đứng yên, chỉ ô A2 đổi thành A3, A4…</div>`}
],
caseStudy:`
<p><b>Tình huống:</b> Bạn nhận file đơn hàng xuất từ phần mềm CRM của shop <b>"Gia Dụng Xanh"</b>. Dữ liệu rất bẩn (dấu ␣ là khoảng trắng để bạn dễ nhìn):</p>
${XL(['Mã đơn','Họ tên KH','Địa chỉ','SĐT','Doanh thu'],[
 ['DH001', bad('␣␣nguyễn văn an␣'), '12 Lê Lợi, Quận 1, TP.HCM', bad('0901 234 567'), bad('1.500.000 (dạng chữ)')],
 ['DH002', bad('TRẦN THỊ BÌNH'), '45 Trần Phú, Hải Châu, Đà Nẵng', '0912345678', 2300000],
 ['DH003', bad('lê␣␣␣hoàng␣␣cường'), '8 Kim Mã, Ba Đình, Hà Nội', '0987654321', 800000],
 [bad('DH001'), '␣␣nguyễn văn an␣', '12 Lê Lợi, Quận 1, TP.HCM', '0901 234 567', '1.500.000 (dạng chữ)'],
 ['DH004', 'Phạm Minh Đức', '3 Nguyễn Huệ, Quận 1, TP.HCM', '0935111222', 1200000],
 ['DH005', 'Võ Thu Hà', '20 Hùng Vương, Ninh Kiều, Cần Thơ', '0868222333', 650000]
])}
<p class="small muted">Dữ liệu ở vùng A1:E7. Dòng 5 là bản ghi trùng của dòng 2.</p>`,
recap:[
{q:'(Ôn Mô-đun 1) Dãy số 3, 5, 7, 100 có trung vị (Median) là bao nhiêu?',
 o:['5','6','28,75','7'], a:1, e:'4 số (chẵn) → trung vị = trung bình 2 số giữa = (5 + 7) / 2 = <b>6</b>. 28,75 là trung bình cộng, bị số 100 kéo lên.'},
{q:'(Ôn Mô-đun 1) Doanh thu = Số đơn × ?',
 o:['Số khách','AOV','KPI','Tỉ lệ chuyển đổi'], a:1, e:'Doanh thu = Số đơn × <b>AOV</b> (giá trị trung bình mỗi đơn hàng).'},
{q:'(Ôn Mô-đun 1) Cột Thành phố có "Hà Nội", "hà nội", "HN". Đây là lỗi gì?',
 o:['Thiếu giá trị (ô bỏ trống)','Không nhất quán / chưa chuẩn hoá','Ngoại lai (giá trị bất thường)','Trùng lặp (cùng một dòng nhập 2 lần)'], a:1, e:'Cùng một giá trị nhưng viết nhiều kiểu → máy hiểu là 3 nhóm khác nhau. Cần <b>chuẩn hoá</b>.'},
{q:'(Ôn Mô-đun 1) Nếu quên xoá dòng trùng lặp, tổng doanh thu báo cáo sẽ:',
 o:['Thấp hơn thực tế vì bị trừ đi','Bị thổi phồng, cao hơn thực tế','Không đổi vì SUM tự bỏ dòng trùng','Bằng 0 do công thức báo lỗi'], a:1, e:'Mỗi dòng trùng được cộng thêm một lần → số liệu <b>bị thổi phồng</b>.'},
{q:'(Ôn Mô-đun 1) Bước nào trong quy trình 6 bước bao gồm việc làm sạch dữ liệu?',
 o:['Hỏi (Ask)','Xử lý (Process)','Chia sẻ (Share)','Hành động (Act)'], a:1, e:'Làm sạch, chuẩn hoá dữ liệu thuộc bước <b>Xử lý (Process)</b>.'}
],
questions:[
{q:`Công thức ${fx('=TRIM(B2)')} trả về kết quả gì?`,
 o:['"nguyễn văn an" (đã bỏ khoảng trắng đầu và cuối)','"Nguyễn Văn An" (bỏ khoảng trắng và viết hoa chữ đầu)','"nguyễnvănan" (bỏ mọi khoảng trắng, kể cả giữa các từ)','"␣nguyễn văn an" (chỉ bỏ khoảng trắng ở cuối)'],
 a:0, e:`${fx('TRIM(B2)')}: tham số duy nhất là ô cần làm sạch <b>B2</b>. TRIM xoá 2 khoảng trắng đầu và 1 khoảng trắng cuối, <b>không đổi chữ hoa/thường</b>.`,
 w:['','TRIM không viết hoa chữ cái đầu, đó là việc của PROPER.','TRIM giữ lại 1 khoảng trắng giữa các từ, không xoá hết.','TRIM xoá toàn bộ khoảng trắng ở đầu, không chừa lại 1.']},
{q:`Ô B4 là "lê␣␣␣hoàng␣␣cường". Kết quả của ${fx('=TRIM(B4)')} là?`,
 o:['"lê␣␣␣hoàng␣␣cường" (không đổi)','"lê hoàng cường"','"lêhoàngcường"','"Lê Hoàng Cường"'],
 a:1, e:'TRIM không chỉ xử lý 2 đầu mà còn <b>rút nhiều khoảng trắng liên tiếp ở giữa còn 1</b>.',
 w:['TRIM có xử lý khoảng trắng thừa ở giữa chuỗi.','','TRIM luôn giữ 1 khoảng trắng giữa các từ.','TRIM không đổi chữ hoa/thường.']},
{q:'Công thức nào biến B2 "␣␣nguyễn văn an␣" thành "Nguyễn Văn An" chuẩn?',
 o:[fx('=PROPER(TRIM(B2))'), fx('=UPPER(TRIM(B2))'), fx('=TRIM(B2)'), fx('=PROPER(B2, TRIM)')],
 a:0, e:`Hàm lồng nhau chạy từ trong ra ngoài: <b>TRIM(B2)</b> bỏ khoảng trắng thừa → kết quả đưa vào <b>PROPER(…)</b> để viết hoa chữ cái đầu mỗi từ.`,
 w:['','UPPER viết hoa toàn bộ → "NGUYỄN VĂN AN".','Chỉ bỏ khoảng trắng, vẫn là chữ thường.','PROPER chỉ nhận 1 tham số là chuỗi; "TRIM" không phải tham số hợp lệ → lỗi.']},
{q:'Ô B3 là "TRẦN THỊ BÌNH". Hàm nào cho ra "Trần Thị Bình"?',
 o:[fx('=LOWER(B3)'), fx('=PROPER(B3)'), fx('=TRIM(B3)'), fx('=UPPER(B3)')],
 a:1, e:`${fx('PROPER(B3)')} viết hoa chữ cái đầu mỗi từ, các chữ còn lại viết thường.`,
 w:['LOWER cho ra "trần thị bình", toàn chữ thường.','','TRIM không đổi kiểu chữ, vẫn là "TRẦN THỊ BÌNH".','UPPER giữ nguyên chữ in hoa.']},
{q:'Hàm CLEAN dùng để làm gì?',
 o:['Xoá dòng trùng lặp trong bảng dữ liệu','Xoá ký tự không in được như dấu xuống dòng ẩn','Xoá toàn bộ khoảng trắng, kể cả giữa các từ','Xoá ô trống và dồn dữ liệu lên trên'],
 a:1, e:`${fx('CLEAN(text)')} xoá các <b>ký tự điều khiển không in được</b> (mã ASCII 0–31), hay gặp khi xuất dữ liệu từ phần mềm. Nó không xoá khoảng trắng thường.`},
{q:'Sau khi dùng TRIM, ô tên vẫn còn khoảng trắng ở cuối (dữ liệu copy từ web). Công thức khắc phục đúng là?',
 o:[fx('=IFERROR(TRIM(TRIM(B2)), B2)'), fx('=TRIM(SUBSTITUTE(B2, CHAR(160), " "))'), fx('=CLEAN(TRIM(B2))'), fx('=SUBSTITUTE(TRIM(B2), " ", "")')],
 a:1, e:`Đó là khoảng trắng đặc biệt <b>CHAR(160)</b> mà TRIM bỏ qua. ${fx('SUBSTITUTE(B2, CHAR(160), " ")')}: tham số 1 <b>B2</b> = chuỗi gốc; tham số 2 <b>CHAR(160)</b> = thứ cần tìm; tham số 3 <b>" "</b> = thay bằng dấu cách thường. Sau đó TRIM mới xoá được.`,
 w:['TRIM 2 lần vẫn không nhận ra CHAR(160).','','CLEAN chỉ xoá ký tự mã 0–31, không xoá CHAR(160).','Công thức này xoá luôn cả khoảng trắng giữa các từ → "nguyễnvănan".']},
{q:`${fx('=TEXTSPLIT(C2, ", ")')} với C2 = "12 Lê Lợi, Quận 1, TP.HCM" cho kết quả gì?`,
 o:['Một ô chứa "12 Lê Lợi Quận 1 TP.HCM" (đã bỏ dấu phẩy)','3 ô liền nhau: "12 Lê Lợi" | "Quận 1" | "TP.HCM"','Số 3 (số phần sau khi tách)','Lỗi #N/A vì chuỗi có dấu chấm'],
 a:1, e:`${fx('TEXTSPLIT(C2, ", ")')}: tham số 1 <b>C2</b> = chuỗi cần tách; tham số 2 <b>", "</b> = dấu phân cách cột (dấu phẩy + dấu cách). Kết quả <b>tràn sang 3 ô</b> bên phải.`,
 w:['TEXTSPLIT tách ra nhiều ô, không gộp lại.','','TEXTSPLIT trả về các phần đã tách, không đếm số phần.','Chuỗi có dấu phân cách hợp lệ nên không lỗi.']},
{q:'TEXTSPLIT báo lỗi #SPILL!. Nguyên nhân thường gặp nhất là gì?',
 o:['Sai tên hàm hoặc phiên bản Excel quá cũ nên Excel không nhận ra','Các ô bên phải mà kết quả cần tràn sang đang có dữ liệu','Chuỗi cần tách quá dài so với độ rộng cột nên kết quả không hiện hết được','Thiếu dấu $ nên vùng kết quả bị trượt'],
 a:1, e:'Hàm trả về mảng cần các ô trống để "tràn" kết quả. Ô nào chắn đường → <b>#SPILL!</b>. Xoá hoặc dời dữ liệu đang chắn là hết lỗi.'},
{q:'Trên Google Sheets, hàm tương đương TEXTSPLIT phổ biến là?',
 o:[fx('SPLIT'), fx('SEPARATE'), fx('CUT'), fx('MID')],
 a:0, e:`Google Sheets dùng ${fx('=SPLIT(C2, ",")')}: tham số 1 là chuỗi, tham số 2 là dấu phân cách. Kết hợp TRIM để bỏ khoảng trắng sau dấu phẩy.`},
{q:`Mã đơn A2 = "DH001". ${fx('=RIGHT(A2, 3)')} trả về?`,
 o:['"DH0"','"001"','"DH"','"1"'],
 a:1, e:`${fx('RIGHT(A2, 3)')}: tham số 1 <b>A2</b> = chuỗi gốc; tham số 2 <b>3</b> = số ký tự lấy từ <b>bên phải</b> → "001".`,
 w:['Đó là kết quả của LEFT(A2, 3), lấy từ bên trái.','','"DH" là LEFT(A2, 2).','Số ký tự là 3 nên lấy 3 ký tự, không phải 1.']},
{q:'Để lấy tiền tố loại đơn "DH" từ A2 = "DH001", dùng công thức nào?',
 o:[fx('=RIGHT(A2, 2)'), fx('=LEFT(A2, 2)'), fx('=MID(A2, 2, 2)'), fx('=LEN(A2, 2)')],
 a:1, e:`${fx('LEFT(A2, 2)')}: lấy <b>2</b> ký tự từ <b>bên trái</b> của <b>A2</b> → "DH".`,
 w:['RIGHT lấy từ bên phải → "01".','','MID(A2, 2, 2) bắt đầu từ ký tự thứ 2 → "H0".','LEN chỉ nhận 1 tham số và trả về độ dài chuỗi.']},
{q:'SĐT D2 = "0901 234 567". Công thức nào cho ra "0901234567"?',
 o:[fx('=TRIM(D2)'), fx('=SUBSTITUTE(D2, " ", "")'), fx('=CLEAN(D2)'), fx('=SUBSTITUTE(D2, "", " ")')],
 a:1, e:`${fx('SUBSTITUTE(D2, " ", "")')}: <b>D2</b> = chuỗi gốc; <b>" "</b> = tìm dấu cách; <b>""</b> = thay bằng rỗng → xoá mọi dấu cách.`,
 w:['TRIM vẫn giữ 1 dấu cách giữa các cụm số.','','CLEAN không xoá dấu cách thường.','Đảo ngược tham số: tìm chuỗi rỗng là vô nghĩa, kết quả giữ nguyên.']},
{q:'Cột Doanh thu dòng 2 là "1.500.000" dạng chữ. Dấu hiệu nào giúp bạn nhận ra?',
 o:['Số được căn phải như mọi ô số khác và SUM vẫn cộng bình thường','Giá trị căn lề trái và hàm SUM bỏ qua nó (tổng bị thiếu)','Ô tự chuyển sang màu đỏ để cảnh báo khi mở file lần đầu','Ô hiện lỗi #N/A khi bấm vào xem'],
 a:1, e:'Số thật mặc định <b>căn phải</b>; chữ căn trái. SUM bỏ qua ô chữ nên tổng bị thiếu mà không báo lỗi, rất nguy hiểm. Sửa bằng cách xoá dấu chấm rồi chuyển sang số, ví dụ VALUE(SUBSTITUTE(…)).'},
{q:'Muốn tạo nhãn "DH002 - TRẦN THỊ BÌNH" từ A3 và B3, công thức đúng là?',
 o:[fx('=A3 & " - " & B3'), fx('=A3 + " - " + B3'), fx('=A3 & - & B3'), fx('=SUM(A3, B3)')],
 a:0, e:'Toán tử <b>&</b> nối chuỗi. Chuỗi cố định (dấu gạch có 2 khoảng trắng) phải nằm trong <b>ngoặc kép</b>: " - ".',
 w:['','Dấu + là phép cộng số, gặp chữ sẽ báo lỗi #VALUE!.','Thiếu ngoặc kép quanh " - " nên Excel hiểu sai cú pháp.','SUM cộng số, không nối chữ.']},
{q:`Trong ${fx('=TEXTJOIN(", ", TRUE, A2:C2)')}, tham số TRUE có ý nghĩa gì?`,
 o:['Viết hoa toàn bộ kết quả nối','Bỏ qua các ô trống khi nối','Xoá các giá trị trùng lặp','Đảo ngược thứ tự các ô được nối'],
 a:1, e:`${fx('TEXTJOIN(delimiter, ignore_empty, text…)')}: <b>", "</b> = dấu phân cách; <b>TRUE</b> = ignore_empty (bỏ qua ô trống, tránh ra ", , "); <b>A2:C2</b> = vùng cần nối.`},
{q:'Dòng 5 trùng hoàn toàn dòng 2 (DH001). Cách xử lý chuẩn trên Excel là gì?',
 o:['Xoá tay từng dòng nhìn thấy bị trùng trên màn hình','Data → Remove Duplicates, chọn cột khoá Mã đơn','Tô màu dòng trùng rồi để nguyên trong bảng','Sắp xếp lại theo Mã đơn là dòng trùng tự biến mất'],
 a:1, e:'<b>Remove Duplicates</b> theo cột khoá (Mã đơn) xoá chính xác các bản ghi lặp, kể cả khi dữ liệu có hàng nghìn dòng. Nên sao lưu trước khi xoá.'},
{q:`Ở F2 nhập ${fx('=COUNTIF($A$2:$A$7, A2) > 1')} rồi kéo xuống F7. Những dòng nào hiện TRUE?`,
 o:['Chỉ dòng 5','Dòng 2 và dòng 5','Tất cả các dòng','Không dòng nào'],
 a:1, e:`${fx('COUNTIF($A$2:$A$7, A2)')}: <b>$A$2:$A$7</b> = vùng đếm cố định; <b>A2</b> = giá trị cần đếm (đổi theo từng dòng). DH001 xuất hiện 2 lần → cả <b>dòng 2 và dòng 5</b> đều cho 2 &gt; 1 = TRUE.`,
 w:['Công thức đếm số lần xuất hiện nên bản gốc ở dòng 2 cũng được đánh dấu.','','Các mã khác chỉ xuất hiện 1 lần → FALSE.','DH001 xuất hiện 2 lần nên có TRUE.']},
{q:`${fx('=UNIQUE(A2:A7)')} trả về bao nhiêu giá trị?`,
 o:['6','5','4','1'],
 a:1, e:`Vùng A2:A7 có 6 ô nhưng DH001 lặp lại → <b>UNIQUE</b> trả về 5 mã: DH001, DH002, DH003, DH004, DH005.`},
{q:`B2 = "␣␣nguyễn văn an␣" (13 ký tự chữ và dấu cách giữa từ). ${fx('=LEN(B2) - LEN(TRIM(B2))')} bằng bao nhiêu?`,
 o:['0','3','2','16'],
 a:1, e:`LEN(B2) = 2 + 13 + 1 = 16; LEN(TRIM(B2)) = 13. Hiệu = <b>3</b> khoảng trắng thừa. Đây là mẹo kiểm tra nhanh ô nào còn "bẩn".`},
{q:'Bạn đã viết công thức làm sạch ở cột phụ F. Bước tiếp theo đúng chuẩn là gì?',
 o:['Xoá cột B gốc ngay lập tức để bảng gọn hơn, công thức ở F vẫn giữ kết quả','Copy cột F → Paste Values (dán giá trị) vào nơi cần dùng, giữ bản gốc ở sheet sao lưu','Để nguyên công thức ở cột F mãi mãi để lúc nào cũng tự cập nhật theo cột gốc','In cột F ra giấy để kiểm tra bằng mắt rồi nhập lại tay vào cột gốc'],
 a:1, e:'<b>Dán giá trị</b> giúp kết quả không còn phụ thuộc cột gốc (xoá cột B cũng không lỗi #REF!). Luôn giữ một bản dữ liệu thô để đối chiếu.'}
]},

/* ============================ M2 · BÀI 2 ============================ */
{
id:'m2l2', module:'m2', no:2,
title:'Hàm thống kê có điều kiện: SUMIFS, COUNTIFS, AVERAGEIFS',
summary:'Cộng, đếm, tính trung bình theo một hay nhiều điều kiện: chữ, số, ngày, ký tự đại diện.',
time:'25 phút',
sections:[
{ic:'🧮', h:'Cú pháp 3 hàm "IFS"', html:`
<div class="formula">=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], …)</div>
<ul>
<li><b>sum_range</b>: vùng cần <b>cộng</b> (đứng <b>đầu tiên</b>).</li>
<li><b>criteria_range1</b>: vùng để kiểm tra điều kiện 1.</li>
<li><b>criteria1</b>: điều kiện 1, ví dụ "Hà Nội", "&gt;1500".</li>
</ul>
<div class="formula">=COUNTIFS(criteria_range1, criteria1, …)<br>=AVERAGEIFS(average_range, criteria_range1, criteria1, …)</div>
<p>COUNTIFS chỉ <b>đếm</b> nên không có vùng cần tính. AVERAGEIFS có cấu trúc giống SUMIFS.</p>
<div class="note">💡 Nhiều cặp điều kiện = <b>VÀ (AND)</b>: dòng phải thoả <b>tất cả</b>. Muốn <b>HOẶC (OR)</b> thì cộng 2 công thức: ${fx('=SUMIFS(…,"Hà Nội") + SUMIFS(…,"Đà Nẵng")')}.</div>
${SEP_NOTE}`},
{ic:'🎯', h:'Cách viết điều kiện', html:`
<div class="tbl-wrap"><table>
<tr><th>Muốn lọc</th><th>Điều kiện</th></tr>
<tr><td>Bằng chữ</td><td>${fx('"Hà Nội"')} (không phân biệt hoa/thường)</td></tr>
<tr><td>Khác</td><td>${fx('"&lt;&gt;Hà Nội"')}</td></tr>
<tr><td>Lớn hơn số</td><td>${fx('"&gt;1500"')}</td></tr>
<tr><td>Theo ô G1</td><td>${fx('"&gt;" &amp; G1')}</td></tr>
<tr><td>Bắt đầu bằng "Áo"</td><td>${fx('"Áo*"')} (* = chuỗi bất kỳ)</td></tr>
<tr><td>Từ ngày 3/3</td><td>${fx('"&gt;=" &amp; DATE(2026,3,3)')}</td></tr>
</table></div>
<div class="note warn">⚠️ Các vùng trong một công thức phải <b>cùng kích thước</b> (cùng số dòng), nếu không sẽ báo lỗi #VALUE!. Và dữ liệu có khoảng trắng thừa ("Hà Nội␣") sẽ không khớp điều kiện, nên phải TRIM trước!</div>`},
{ic:'📌', h:'Tham chiếu tuyệt đối khi kéo công thức', html:`
<p>Lập bảng tổng hợp: G2:G4 chứa tên chi nhánh, H2 viết ${fx('=SUMIFS($E$2:$E$11, $B$2:$B$11, G2)')} rồi kéo xuống. Vùng dữ liệu có <b>$</b> nên đứng yên; G2 tự đổi thành G3, G4.</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Chuỗi thời trang <b>"Mặc Đẹp"</b> có dữ liệu bán hàng 5 ngày đầu tháng 3 (Doanh thu tính bằng nghìn đồng), nằm ở vùng A1:E11:</p>
${SALES_TBL}`,
recap:[
{q:`(Ôn Bài 1) ${fx('=TRIM("␣␣An␣␣Bình␣")')} trả về?`,
 o:['"An Bình"','"AnBình"','"␣An Bình"','"AN BÌNH"'], a:0, e:'TRIM bỏ khoảng trắng đầu/cuối và rút khoảng trắng giữa còn 1 → "An Bình".'},
{q:'(Ôn Bài 1) Hàm nào viết hoa chữ cái đầu mỗi từ?',
 o:[fx('UPPER'),fx('PROPER'),fx('LOWER'),fx('CLEAN')], a:1, e:`${fx('PROPER')} → "Nguyễn Văn An".`},
{q:`(Ôn Bài 1) ${fx('=LEFT("SP2026", 2)')} trả về?`,
 o:['"26"','"SP"','"S"','"2026"'], a:1, e:'LEFT lấy 2 ký tự từ bên trái → "SP".'},
{q:'(Ôn Bài 1) Lỗi #SPILL! xuất hiện khi dùng TEXTSPLIT nghĩa là gì?',
 o:['Sai dấu phân cách nên không tách được chuỗi','Ô bên cạnh đang có dữ liệu chắn chỗ tràn kết quả','Hết bộ nhớ, file quá nặng để tính toán','Thiếu ngoặc kép quanh dấu phân cách'], a:1, e:'Kết quả mảng cần ô trống để tràn; ô nào chắn → #SPILL!.'},
{q:'(Ôn Bài 1) Trong TEXTJOIN(", ", TRUE, A2:C2), TRUE nghĩa là?',
 o:['Bỏ qua ô trống','Viết hoa kết quả','Xoá giá trị trùng','Đảo chiều thứ tự nối'], a:0, e:'Tham số thứ 2 là ignore_empty: TRUE = bỏ qua ô trống.'}
],
questions:[
{q:'Công thức nào tính đúng tổng doanh thu của chi nhánh Hà Nội?',
 o:[fx('=SUMIFS(B2:B11, E2:E11, "Hà Nội")'), fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội")'), fx('=SUMIFS("Hà Nội", B2:B11, E2:E11)'), fx('=COUNTIFS(B2:B11, "Hà Nội")')],
 a:1, e:`${fx('SUMIFS(E2:E11, B2:B11, "Hà Nội")')}:<ul><li><b>E2:E11</b> = sum_range, vùng cần cộng (Doanh thu)</li><li><b>B2:B11</b> = criteria_range1, vùng kiểm tra (Chi nhánh)</li><li><b>"Hà Nội"</b> = criteria1, điều kiện</li></ul>`,
 w:['Đảo vị trí: đang cộng cột Chi nhánh (chữ) và kiểm tra điều kiện trên cột Doanh thu → kết quả 0.','','Tham số đầu phải là vùng cần cộng, không phải điều kiện.','COUNTIFS đếm số đơn (4), không cộng doanh thu.']},
{q:'Kết quả tổng doanh thu Hà Nội là bao nhiêu (nghìn đ)?',
 o:['4.600','4.000','8.600','3.600'],
 a:0, e:'Hà Nội ở dòng 2, 4, 7, 10: 1.500 + 1.200 + 1.000 + 900 = <b>4.600</b>.'},
{q:`${fx('=COUNTIFS(B2:B11, "TP.HCM")')} trả về?`,
 o:['3','4','5','8.600'],
 a:1, e:`<b>B2:B11</b> = vùng kiểm tra; <b>"TP.HCM"</b> = điều kiện. Có 4 dòng (3, 6, 8, 11) → <b>4</b> đơn.`},
{q:'Tổng doanh thu Áo thun bán tại Hà Nội, công thức và kết quả đúng là?',
 o:[`${fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội", C2:C11, "Áo thun")')} → 2.400`, `${fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội")')} → 4.600`, `${fx('=SUMIFS(E2:E11, C2:C11, "Áo thun")')} → 5.400`, `${fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội", "Áo thun")')} → 2.400`],
 a:0, e:'Hai cặp (vùng, điều kiện) = điều kiện <b>VÀ</b>: <b>B2:B11 = "Hà Nội"</b> và <b>C2:C11 = "Áo thun"</b>. Khớp dòng 2 (1.500) và dòng 10 (900) → <b>2.400</b>.',
 w:['','Thiếu điều kiện sản phẩm nên cộng mọi sản phẩm ở Hà Nội.','Thiếu điều kiện chi nhánh nên cộng Áo thun ở mọi nơi.','Điều kiện "Áo thun" phải đi kèm vùng kiểm tra C2:C11; thiếu vùng → công thức sai cú pháp.']},
{q:`${fx('=COUNTIFS(E2:E11, ">1500")')} trả về?`,
 o:['6','5','4','3'],
 a:1, e:'Doanh thu <b>lớn hơn hẳn</b> 1.500: 2.000; 1.800; 2.000; 2.400; 2.800 → <b>5</b>. Dòng 2 (đúng 1.500) không được tính vì "&gt;" không gồm dấu bằng.'},
{q:`Đổi thành ${fx('=COUNTIFS(E2:E11, ">=1500")')} thì kết quả là?`,
 o:['5','6','7','4'],
 a:1, e:'"&gt;=" gồm cả giá trị bằng 1.500 → thêm dòng 2 → <b>6</b>.'},
{q:`${fx('=SUMIFS(E2:E11, C2:C11, "Áo*")')} trả về?`,
 o:['5.400','8.400','3.000','16.800'],
 a:1, e:'Ký tự đại diện <b>*</b> = chuỗi bất kỳ → "Áo*" khớp cả "Áo thun" (5.400) và "Áo khoác" (3.000) → <b>8.400</b>.',
 w:['5.400 chỉ là Áo thun; "Áo*" còn khớp cả Áo khoác.','','3.000 chỉ là Áo khoác.','16.800 là tổng toàn bộ, gồm cả Quần jean.']},
{q:'Doanh thu trung bình mỗi đơn của TP.HCM là?',
 o:['2.000','2.150','8.600','1.800'],
 a:1, e:`${fx('=AVERAGEIFS(E2:E11, B2:B11, "TP.HCM")')}: <b>E2:E11</b> = average_range; <b>B2:B11</b> + <b>"TP.HCM"</b> = điều kiện. (2.000 + 1.800 + 2.000 + 2.800) / 4 = <b>2.150</b>.`},
{q:`${fx('=SUMIF(B2:B11, "Hà Nội", E2:E11)')} (không có chữ S) cho kết quả thế nào so với SUMIFS ở câu 1?`,
 o:['Giống hệt: 4.600','Báo lỗi #NAME? vì thiếu chữ S','Ra 0 vì thứ tự tham số khác','Ra 4 (đếm số dòng Hà Nội)'],
 a:0, e:`SUMIF (1 điều kiện) có thứ tự khác: <b>(range, criteria, sum_range)</b>, vùng cần cộng đứng <b>cuối</b>. Viết đúng thứ tự thì vẫn ra <b>4.600</b>. Nên quen dùng SUMIFS để thống nhất.`},
{q:'Ô G1 chứa số 1500. Điều kiện nào đúng để đếm đơn có doanh thu lớn hơn G1?',
 o:[fx('">G1"'), fx('">" & G1'), fx('>G1'), fx('"G1>"')],
 a:1, e:'Phải <b>nối</b> toán tử dạng chữ "&gt;" với <b>giá trị</b> của G1 bằng &amp; → thành "&gt;1500".',
 w:['Viết trong ngoặc kép thì Excel hiểu là so sánh với chữ "G1", không phải giá trị trong ô.','','Thiếu ngoặc kép quanh toán tử → lỗi cú pháp.','Sai thứ tự và vẫn là chữ cố định.']},
{q:`${fx('=SUMIFS(E2:E11, A2:A11, ">="&DATE(2026,3,3), A2:A11, "<="&DATE(2026,3,4))')} trả về?`,
 o:['7.200','3.800','4.400','16.800'],
 a:0, e:'Hai điều kiện trên cùng cột Ngày tạo thành <b>khoảng</b> từ 03/03 đến 04/03: dòng 6, 7, 8, 9 = 1.800 + 1.000 + 2.000 + 2.400 = <b>7.200</b>. <b>DATE(năm, tháng, ngày)</b> tạo ngày chuẩn, tránh nhầm định dạng dd/mm và mm/dd.'},
{q:'Tổng doanh thu Hà Nội HOẶC Đà Nẵng, công thức đúng là?',
 o:[fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội", B2:B11, "Đà Nẵng")'), fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội") + SUMIFS(E2:E11, B2:B11, "Đà Nẵng")'), fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội OR Đà Nẵng")'), fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội, Đà Nẵng")')],
 a:1, e:'SUMIFS chỉ hiểu điều kiện <b>VÀ</b>. Muốn <b>HOẶC</b> thì cộng 2 công thức: 4.600 + 3.600 = <b>8.200</b>.',
 w:['Hai điều kiện trên cùng cột là VÀ: không dòng nào vừa là Hà Nội vừa là Đà Nẵng → 0.','','Excel tìm đúng chuỗi "Hà Nội OR Đà Nẵng" → không khớp → 0.','Excel tìm đúng chuỗi có dấu phẩy → 0.']},
{q:`${fx('=SUMIFS(E2:E11, B2:B10, "Hà Nội")')} báo lỗi. Vì sao?`,
 o:['Sai tên hàm, phải dùng SUMIF','sum_range (10 dòng) và criteria_range (9 dòng) không cùng kích thước → #VALUE!','Thiếu dấu $ ở cả hai vùng dữ liệu nên vùng bị trượt khi kéo công thức','Chữ "Hà Nội" trong điều kiện phải viết hoa toàn bộ như trong dữ liệu gốc'],
 a:1, e:'Mọi vùng trong SUMIFS phải có <b>cùng số dòng</b>. E2:E11 có 10 dòng, B2:B10 chỉ 9 dòng → <b>#VALUE!</b>.'},
{q:`${fx('=COUNTIFS(B2:B11, "<>Hà Nội")')} trả về?`,
 o:['4','6','10','0'],
 a:1, e:'"&lt;&gt;" là <b>khác</b>. 10 dòng trừ 4 dòng Hà Nội = <b>6</b>.'},
{q:'G2:G4 chứa tên 3 chi nhánh. Công thức ở H2 nào kéo xuống H4 vẫn đúng?',
 o:[fx('=SUMIFS(E2:E11, B2:B11, G2)'), fx('=SUMIFS($E$2:$E$11, $B$2:$B$11, G2)'), fx('=SUMIFS($E$2:$E$11, $B$2:$B$11, $G$2)'), fx('=SUMIFS(E$2, B$2, G2)')],
 a:1, e:'Vùng dữ liệu cần <b>khoá $</b> để không trượt khi kéo; ô điều kiện <b>G2</b> để tương đối để tự đổi thành G3, G4.',
 w:['Không có $ → kéo xuống H3 thành E3:E12, B3:B12, bị lệch vùng và mất dòng 2.','','Khoá cả $G$2 → dòng nào cũng tính cho chi nhánh ở G2.','Vùng chỉ còn 1 ô, sai hoàn toàn.']},
{q:'Số lượng trung bình mỗi đơn Áo thun là?',
 o:['9','8','36','12'],
 a:0, e:`${fx('=AVERAGEIFS(D2:D11, C2:C11, "Áo thun")')}: average_range là cột <b>Số lượng D</b>. (10 + 8 + 12 + 6) / 4 = <b>9</b>.`},
{q:'TP.HCM chiếm khoảng bao nhiêu % tổng doanh thu?',
 o:['40%','51,2%','25%','60,5%'],
 a:1, e:'Tổng = 16.800 (=SUM(E2:E11)). TP.HCM = 8.600. Tỉ trọng = 8.600 / 16.800 ≈ <b>51,2%</b>.'},
{q:`${fx('=AVERAGEIFS(E2:E11, B2:B11, "Huế")')} trả về gì?`,
 o:['0','#DIV/0!','#N/A','Bỏ trống'],
 a:1, e:'Không có dòng nào thoả điều kiện → chia cho 0 → <b>#DIV/0!</b>. (COUNTIFS/SUMIFS trong trường hợp này trả về 0.) Bọc IFERROR(…, 0) nếu muốn hiện 0.'},
{q:'Một dòng Hà Nội bị nhập thành "Hà Nội␣" (thừa khoảng trắng). Tổng SUMIFS(…,"Hà Nội") sẽ:',
 o:['Vẫn đủ vì SUMIFS tự bỏ khoảng trắng thừa khi so khớp','Thiếu dòng đó vì "Hà Nội␣" không khớp "Hà Nội"','Báo lỗi #VALUE! vì có ký tự lạ trong vùng điều kiện','Gấp đôi dòng đó vì được tính cho cả hai giá trị'],
 a:1, e:'SUMIFS so khớp chính xác ký tự (chỉ không phân biệt hoa/thường). Khoảng trắng thừa làm <b>mất dòng</b> âm thầm, vì thế phải <b>TRIM ở Bài 1</b> trước khi tổng hợp.'},
{q:`${fx('=COUNTIFS(C2:C11, "Quần jean", D2:D11, ">=5")')} trả về?`,
 o:['4','3','2','21'],
 a:1, e:'Quần jean ở dòng 3 (5), 4 (3), 9 (6), 11 (7). Điều kiện số lượng ≥5 loại dòng 4 → <b>3</b>.'}
]},

/* ============================ M2 · BÀI 3 ============================ */
{
id:'m2l3', module:'m2', no:3,
title:'Hàm dò tìm: VLOOKUP, XLOOKUP, INDEX–MATCH',
summary:'Ghép dữ liệu giữa các bảng như một DA thực thụ, xử lý #N/A.',
time:'25 phút',
sections:[
{ic:'🔎', h:'VLOOKUP: dò tìm theo cột', html:`
<div class="formula">=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])</div>
<ul>
<li><b>lookup_value</b>: giá trị cần tìm (Mã SP).</li>
<li><b>table_array</b>: bảng tra, <b>cột đầu tiên</b> phải chứa giá trị cần tìm.</li>
<li><b>col_index_num</b>: lấy kết quả ở cột thứ mấy của bảng tra (đếm từ 1).</li>
<li><b>range_lookup</b>: <b>FALSE</b> = tìm chính xác (dùng 95% trường hợp); TRUE = tìm gần đúng (bảng phải sắp xếp tăng dần).</li>
</ul>
<div class="note warn">⚠️ Hạn chế: chỉ tìm được <b>sang phải</b>; chèn thêm cột vào bảng tra là số thứ tự cột bị lệch; chỉ trả về dòng khớp <b>đầu tiên</b>.</div>`},
{ic:'⚡', h:'XLOOKUP: thế hệ mới (Excel 365, Google Sheets)', html:`
<div class="formula">=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])</div>
<ul>
<li><b>lookup_array</b>: cột chứa giá trị cần tìm.</li>
<li><b>return_array</b>: cột chứa kết quả, có thể nằm <b>bên trái</b> hay bên phải đều được.</li>
<li><b>if_not_found</b>: nội dung hiện khi không tìm thấy, thay cho #N/A.</li>
</ul>`},
{ic:'🧩', h:'INDEX–MATCH: bộ đôi linh hoạt', html:`
<ul>
<li>${fx('=MATCH(lookup_value, lookup_array, 0)')}: trả về <b>vị trí</b> (số thứ tự) của giá trị; số <b>0</b> = khớp chính xác.</li>
<li>${fx('=INDEX(array, row_num)')}: lấy giá trị ở <b>vị trí thứ row_num</b> trong vùng.</li>
<li>Ghép lại: ${fx('=INDEX($I$2:$I$5, MATCH(B2, $F$2:$F$5, 0))')}: MATCH tìm vị trí của mã, INDEX lấy đơn giá ở đúng vị trí đó.</li>
</ul>
<p>Lỗi <b>#N/A</b> = không tìm thấy. Nguyên nhân hay gặp: mã không tồn tại, khoảng trắng thừa, số lưu dạng chữ. Bọc ${fx('IFERROR(công_thức, "Không tìm thấy")')} để hiện thông báo dễ hiểu.</p>
${SEP_NOTE}`}
],
caseStudy:`
<p><b>Tình huống:</b> Shop đồ công nghệ <b>"TechNhà"</b> có bảng Đơn hàng và bảng Sản phẩm nằm cạnh nhau trên cùng sheet. Bạn cần ghép tên, nhóm, đơn giá (nghìn đ) vào đơn hàng.</p>
${XL(['Mã đơn','Mã SP','Số lượng'],[['DH01','SP03',2],['DH02','SP01',5],['DH03','SP04',1],['DH04','SP02',3],['DH05',bad('SP09'),4]],{title:'Bảng Đơn hàng (A1:C6)'})}
${XL(['Mã SP','Tên SP','Nhóm','Đơn giá'],[['SP01','Bàn phím','Phụ kiện',300],['SP02','Chuột','Phụ kiện',150],['SP03','Màn hình','Thiết bị',2500],['SP04','Tai nghe','Phụ kiện',600]],{col:'F',title:'Bảng Sản phẩm (F1:I5)'})}
${XL(['Doanh số từ','Thưởng'],[[0,'0%'],[5000,'2%'],[10000,'5%']],{col:'K',title:'Bảng thưởng (K1:L4), sắp xếp tăng dần'})}`,
recap:[
{q:`(Ôn Bài 2) Trong ${fx('=SUMIFS(E2:E11, B2:B11, "Hà Nội")')}, E2:E11 là gì?`,
 o:['Vùng điều kiện (criteria_range)','Vùng cần cộng (sum_range)','Điều kiện cần so khớp','Ô hiện kết quả'], a:1, e:'Trong SUMIFS, tham số đầu tiên luôn là <b>sum_range</b>, vùng cần cộng.'},
{q:'(Ôn Bài 2) Đếm số đơn có doanh thu từ 2.000 trở lên, điều kiện viết thế nào?',
 o:[fx('">2000"'),fx('">=2000"'),fx('>=2000'),fx('"=>2000"')], a:1, e:'Điều kiện so sánh đặt trong ngoặc kép, "&gt;=" nghĩa là lớn hơn hoặc bằng.'},
{q:'(Ôn Bài 2) SUMIFS với 2 cặp điều kiện hoạt động theo logic nào?',
 o:['HOẶC (OR)','VÀ (AND)','KHÔNG (NOT)','Ngẫu nhiên'], a:1, e:'Nhiều cặp điều kiện = <b>VÀ</b>: dòng phải thoả tất cả.'},
{q:`(Ôn Bài 2) ${fx('=AVERAGEIFS(E2:E11, B2:B11, "Huế")')} khi không có dòng Huế trả về?`,
 o:['0 (không có gì để cộng)','#DIV/0!','#N/A (không tìm thấy Huế)','Trống (không hiện gì)'], a:1, e:'Không có dòng nào → chia cho 0 → #DIV/0!.'},
{q:'(Ôn Bài 2) Ký tự * trong điều kiện "Áo*" nghĩa là?',
 o:['Phép nhân','Chuỗi ký tự bất kỳ','Chỉ 1 ký tự','Bắt buộc viết hoa'], a:1, e:'* là ký tự đại diện cho chuỗi bất kỳ → khớp "Áo thun", "Áo khoác"…'}
],
questions:[
{q:`${fx('=VLOOKUP(B2, $F$2:$I$5, 2, FALSE)')} ở dòng đơn DH01 trả về?`,
 o:['"SP03"','"Màn hình"','2.500','"Thiết bị"'],
 a:1, e:`<ul><li><b>B2</b> = "SP03", giá trị cần tìm</li><li><b>$F$2:$I$5</b> = bảng tra, cột đầu (F) chứa Mã SP</li><li><b>2</b> = lấy cột thứ 2 của bảng tra (cột G, Tên SP)</li><li><b>FALSE</b> = tìm chính xác</li></ul>→ "<b>Màn hình</b>".`,
 w:['Cột 1 mới là Mã SP; ở đây lấy cột 2.','','2.500 nằm ở cột thứ 4 (Đơn giá).','"Thiết bị" nằm ở cột thứ 3 (Nhóm).']},
{q:'Muốn VLOOKUP lấy Đơn giá, col_index_num phải là bao nhiêu?',
 o:['9','4','3','1'],
 a:1, e:'Đếm cột <b>trong bảng tra F:I</b>, không đếm theo cả sheet: F=1, G=2, H=3, <b>I=4</b>.',
 w:['9 là vị trí cột I trên toàn sheet; VLOOKUP đếm trong bảng tra.','','3 là cột Nhóm.','1 là chính cột Mã SP.']},
{q:'Tham số FALSE ở cuối VLOOKUP nghĩa là gì?',
 o:['Tìm gần đúng','Tìm chính xác (exact match)','Không phân biệt hoa thường','Trả về lỗi nếu trùng'],
 a:1, e:'<b>range_lookup = FALSE</b> (hoặc 0) → chỉ trả kết quả khi khớp chính xác. Bỏ trống tham số này thì Excel mặc định TRUE (gần đúng), rất dễ ra kết quả sai!'},
{q:'Đơn DH05 có Mã SP "SP09". VLOOKUP chính xác trả về gì?',
 o:['0','#N/A','"Không có"','Giá trị của dòng gần nhất'],
 a:1, e:'SP09 không có trong bảng tra → <b>#N/A</b> (Not Available = không tìm thấy).'},
{q:'Cách nào hiện "Không tìm thấy" thay cho #N/A?',
 o:[fx('=IFERROR(VLOOKUP(B6,$F$2:$I$5,4,FALSE), "Không tìm thấy")'), fx('=VLOOKUP(B6,$F$2:$I$5,4,"Không tìm thấy")'), fx('=IF(VLOOKUP(B6,$F$2:$I$5,4,FALSE))'), fx('=VLOOKUP("Không tìm thấy",$F$2:$I$5,4,FALSE)')],
 a:0, e:`${fx('IFERROR(value, value_if_error)')}: tham số 1 là công thức gốc; nếu nó lỗi thì trả về tham số 2 <b>"Không tìm thấy"</b>.`,
 w:['','Tham số 4 của VLOOKUP chỉ nhận TRUE/FALSE.','IF cần điều kiện và 2 giá trị, viết thế này là sai cú pháp.','Lại đi tìm chữ "Không tìm thấy" trong bảng → vẫn #N/A.']},
{q:'XLOOKUP tương đương để lấy Đơn giá cho đơn ở dòng 2 là?',
 o:[fx('=XLOOKUP(B2, $F$2:$F$5, $I$2:$I$5)'), fx('=XLOOKUP(B2, $F$2:$I$5, 4)'), fx('=XLOOKUP($F$2:$F$5, B2, $I$2:$I$5)'), fx('=XLOOKUP(B2, $I$2:$I$5, $F$2:$F$5)')],
 a:0, e:`<ul><li><b>B2</b> = giá trị cần tìm</li><li><b>$F$2:$F$5</b> = lookup_array, cột Mã SP</li><li><b>$I$2:$I$5</b> = return_array, cột Đơn giá</li></ul>Không cần đếm số cột.`,
 w:['','XLOOKUP không dùng số thứ tự cột; tham số 2 và 3 là hai cột riêng.','Đảo vị trí: giá trị cần tìm phải đứng đầu.','Đảo cột: đang tìm mã trong cột Đơn giá.']},
{q:`${fx('=XLOOKUP(B6, $F$2:$F$5, $I$2:$I$5, "Không có")')} với B6 = "SP09" trả về?`,
 o:['#N/A (vì SP09 không có)','"Không có"','0 (ô trống trả về 0)','150 (giá của dòng cuối)'],
 a:1, e:'Tham số thứ 4 <b>if_not_found</b> = "Không có" được trả về khi không tìm thấy, không cần IFERROR.'},
{q:'Biết tên "Chuột", muốn tìm Mã SP (cột F nằm BÊN TRÁI cột Tên G). Cách nào làm được?',
 o:[fx('=VLOOKUP("Chuột", $F$2:$I$5, 1, FALSE)'), fx('=XLOOKUP("Chuột", $G$2:$G$5, $F$2:$F$5)'), fx('=VLOOKUP("Chuột", $G$2:$I$5, -1, FALSE)'), 'Không thể làm được trong Excel'],
 a:1, e:'XLOOKUP tìm trong cột G và trả về cột F, <b>sang trái thoải mái</b> → "SP02". VLOOKUP chỉ tìm ở cột đầu tiên và trả kết quả sang phải.',
 w:['VLOOKUP tìm "Chuột" trong cột đầu F (cột mã) → không thấy → #N/A.','','col_index_num không nhận số âm → lỗi #VALUE!.','XLOOKUP hoặc INDEX–MATCH làm được.']},
{q:`${fx('=INDEX($I$2:$I$5, MATCH(B3, $F$2:$F$5, 0))')} cho đơn DH02 (SP01) trả về?`,
 o:['1','300','"Bàn phím"','150'],
 a:1, e:`<b>MATCH(B3, $F$2:$F$5, 0)</b>: tìm "SP01" trong F2:F5, khớp chính xác (0) → vị trí <b>1</b>. <b>INDEX($I$2:$I$5, 1)</b>: lấy phần tử thứ 1 của cột Đơn giá → <b>300</b>.`,
 w:['1 chỉ là kết quả của MATCH (vị trí), INDEX còn lấy giá trị.','','Vùng INDEX là cột Đơn giá I, không phải cột Tên G.','150 là đơn giá của SP02.']},
{q:`${fx('=MATCH("SP04", F2:F5, 0)')} trả về?`,
 o:['"Tai nghe"','4','600','5'],
 a:1, e:'MATCH trả về <b>vị trí</b> trong vùng (không phải giá trị): SP04 là ô thứ <b>4</b> của F2:F5. (Dòng 5 của sheet là vị trí thứ 4 trong vùng bắt đầu từ dòng 2.)'},
{q:`${fx('=INDEX(G2:G5, 3)')} trả về?`,
 o:['"Chuột"','"Màn hình"','"Tai nghe"','"SP03"'],
 a:1, e:'Phần tử thứ <b>3</b> của vùng G2:G5 (Bàn phím, Chuột, <b>Màn hình</b>, Tai nghe).'},
{q:`Thành tiền đơn DH04: ${fx('=C5 * XLOOKUP(B5, $F$2:$F$5, $I$2:$I$5)')} bằng?`,
 o:['450','150','3','300'],
 a:0, e:'B5 = SP02 → XLOOKUP trả về đơn giá 150. C5 = 3. Thành tiền = 3 × 150 = <b>450</b> (nghìn đ).'},
{q:'Thành tiền đơn DH01 (2 cái SP03) là bao nhiêu nghìn đồng?',
 o:['2.500','5.000','600','4.500'],
 a:1, e:'SP03 = Màn hình, đơn giá 2.500. 2 × 2.500 = <b>5.000</b>.'},
{q:'Vì sao bảng tra viết là $F$2:$I$5 chứ không phải F2:I5?',
 o:['Cho đẹp và dễ đọc hơn khi in bảng','Để khi kéo công thức xuống các dòng dưới, bảng tra không bị trượt xuống','Để VLOOKUP chuyển sang chế độ tìm gần đúng','Bắt buộc với mọi hàm tham chiếu vùng, nếu không sẽ báo lỗi'],
 a:1, e:'Không có $ thì kéo xuống dòng 3 sẽ thành F3:I6, mất SP01 → một số đơn ra #N/A. <b>$ khoá vùng</b> cố định.'},
{q:'Nếu chèn thêm 1 cột "Màu sắc" vào giữa cột G và H của bảng Sản phẩm, công thức VLOOKUP(…, 4, FALSE) lấy Đơn giá sẽ:',
 o:['Tự cập nhật số cột, nên vẫn lấy đúng Đơn giá','Trả về cột Nhóm thay vì Đơn giá vì số 4 không tự đổi','Báo lỗi #REF! vì bảng tra bị thay đổi','Trả về 0 cho mọi dòng vì cột mới trống'],
 a:1, e:'Số <b>4</b> là con số cố định. Sau khi chèn, cột thứ 4 của bảng là Nhóm → kết quả sai mà <b>không báo lỗi</b>. XLOOKUP và INDEX–MATCH tham chiếu thẳng vào cột nên tự điều chỉnh.'},
{q:`Thưởng cho nhân viên có doanh số 7.500: ${fx('=VLOOKUP(7500, $K$2:$L$4, 2, TRUE)')} trả về?`,
 o:['0%','2%','5%','#N/A'],
 a:1, e:'<b>TRUE</b> = tìm gần đúng: lấy mốc <b>lớn nhất nhưng không vượt quá</b> 7.500 trong cột K, đó là 5.000 → thưởng <b>2%</b>. Rất hợp để tra bậc thang thưởng, thuế, xếp hạng.'},
{q:'Điều kiện bắt buộc để VLOOKUP với TRUE (gần đúng) cho kết quả đúng là gì?',
 o:['Cột đầu bảng tra phải sắp xếp tăng dần','Bảng phải có dòng tiêu đề in đậm ở trên cùng','Bảng tra phải nằm ở một sheet khác','Không có điều kiện gì, TRUE luôn cho kết quả đúng'],
 a:0, e:'Tìm gần đúng dựa trên thứ tự, nên cột đầu phải <b>sắp xếp tăng dần</b>, nếu không kết quả sẽ sai âm thầm.'},
{q:'Nếu bảng tra có 2 dòng cùng mã SP01, VLOOKUP chính xác trả về?',
 o:['Dòng cuối cùng khớp','Dòng đầu tiên khớp','Tổng của cả hai dòng','#N/A vì mã bị trùng'],
 a:1, e:'VLOOKUP (và XLOOKUP mặc định) trả về <b>dòng khớp đầu tiên</b>. Đây là lý do cần xoá trùng lặp ở bảng tra trước.'},
{q:'Ô mã trong bảng đơn hàng là "SP01␣" (thừa khoảng trắng). VLOOKUP chính xác trả về gì và sửa thế nào?',
 o:['Vẫn đúng, VLOOKUP tự bỏ khoảng trắng','#N/A; sửa bằng VLOOKUP(TRIM(B3), …)','#DIV/0!; sửa bằng IFERROR(…, 0)','0; sửa bằng SUM bọc ngoài VLOOKUP'],
 a:1, e:'"SP01␣" ≠ "SP01" → <b>#N/A</b>. Bọc <b>TRIM(B3)</b> ở tham số lookup_value để làm sạch trước khi tìm. Bài 1 và Bài 3 luôn đi cùng nhau!'},
{q:'Mã ở bảng A là số 101, còn ở bảng B lại là chữ "101". Dò tìm sẽ thế nào?',
 o:['Khớp bình thường vì nhìn giống nhau','#N/A vì khác kiểu dữ liệu (số và chữ)','Báo #VALUE! vì sai kiểu tham số','Trả về 101 ở bảng còn lại'],
 a:1, e:'Excel coi số 101 và chữ "101" là <b>khác nhau</b> → #N/A. Đồng bộ kiểu dữ liệu bằng VALUE() hoặc TEXT() trước khi dò.'}
]},

/* ============================ M2 · BÀI 4 ============================ */
{
id:'m2l4', module:'m2', no:4,
title:'Tư duy logic & phân nhóm khách hàng: IF lồng nhau, IFS',
summary:'IF, AND, OR, IF lồng nhau, IFS: phân hạng khách hàng tự động.',
time:'25 phút',
sections:[
{ic:'🔀', h:'Hàm IF: nếu… thì… không thì…', html:`
<div class="formula">=IF(logical_test, value_if_true, value_if_false)</div>
<ul>
<li><b>logical_test</b>: phép so sánh cho ra TRUE/FALSE, ví dụ ${fx('B2>=5000')}. Toán tử: = , &lt;&gt; (khác), &gt;, &lt;, &gt;=, &lt;=.</li>
<li><b>value_if_true</b>: kết quả nếu đúng. <b>value_if_false</b>: kết quả nếu sai.</li>
<li>Chữ phải đặt trong <b>ngoặc kép</b>: "VIP". Số thì <b>không</b>: 5000.</li>
</ul>`},
{ic:'🤝', h:'AND, OR: kết hợp nhiều điều kiện', html:`
<ul>
<li>${fx('AND(C2>=5, D2<=30)')}: TRUE khi <b>tất cả</b> điều kiện đúng.</li>
<li>${fx('OR(B2>=5000, E2="Hà Nội")')}: TRUE khi <b>ít nhất một</b> điều kiện đúng.</li>
<li>Dùng bên trong IF: ${fx('=IF(AND(C2>=5, D2<=30), "Trung thành", "")')}</li>
</ul>`},
{ic:'🪜', h:'IF lồng nhau & IFS: phân nhiều nhóm', html:`
<p>4 hạng khách theo chi tiêu (nghìn đ): ≥10.000 Kim cương, ≥5.000 Vàng, ≥2.000 Bạc, còn lại Đồng.</p>
<div class="formula">=IF(B2>=10000,"Kim cương",IF(B2>=5000,"Vàng",IF(B2>=2000,"Bạc","Đồng")))</div>
<div class="formula">=IFS(B2>=10000,"Kim cương", B2>=5000,"Vàng", B2>=2000,"Bạc", TRUE,"Đồng")</div>
<div class="note warn">⚠️ <b>Thứ tự quyết định tất cả:</b> Excel dừng ở điều kiện đúng <b>đầu tiên</b>. Với điều kiện "≥", phải xét mốc <b>cao nhất trước</b>. N nhóm cần N−1 hàm IF.</div>
<div class="note">💡 IFS không có "không thì", nên thêm cặp cuối <b>TRUE, "Đồng"</b> làm trường hợp mặc định, nếu không sẽ ra #N/A.</div>
${SEP_NOTE}`}
],
caseStudy:`
<p><b>Tình huống:</b> Shop mỹ phẩm <b>"Da Xinh"</b> muốn phân nhóm khách để chăm sóc. Chi tiêu tính bằng nghìn đồng. Quy tắc hạng: <b>≥10.000 Kim cương · ≥5.000 Vàng · ≥2.000 Bạc · còn lại Đồng</b>.</p>
${XL(['Mã KH','Chi tiêu','Số đơn','Số ngày từ lần mua cuối','Thành phố'],[
 ['KH01',12000,15,5,'Hà Nội'],['KH02',3500,4,40,'TP.HCM'],['KH03',800,1,200,'Đà Nẵng'],
 ['KH04',6000,8,95,'Hà Nội'],['KH05',10000,9,20,'TP.HCM'],['KH06',1500,2,15,'Cần Thơ']])}
<p class="small muted">Dữ liệu ở vùng A1:E7. Công thức viết ở dòng 2 rồi kéo xuống.</p>`,
recap:[
{q:`(Ôn Bài 3) Trong ${fx('=VLOOKUP(B2, $F$2:$I$5, 3, FALSE)')}, số 3 nghĩa là?`,
 o:['Dòng thứ 3 của bảng tra','Cột thứ 3 của bảng tra','Trả về 3 kết quả','Sai số cho phép 3%'], a:1, e:'col_index_num = cột thứ 3 tính trong bảng tra F:I (tức cột H).'},
{q:'(Ôn Bài 3) Lỗi #N/A trong hàm dò tìm nghĩa là?',
 o:['Chia cho 0','Không tìm thấy giá trị','Sai tên hàm','Vùng không cùng kích thước'], a:1, e:'#N/A = Not Available, không tìm thấy giá trị cần tìm.'},
{q:'(Ôn Bài 3) Ưu điểm của XLOOKUP so với VLOOKUP là?',
 o:['Chạy được trên mọi phiên bản, kể cả Excel 2007','Tìm được cả sang trái và có sẵn tham số khi không tìm thấy','Chỉ tìm gần đúng nên nhanh hơn với bảng lớn','Không cần nhập giá trị cần tìm, tự dò cả bảng'], a:1, e:'XLOOKUP dùng 2 cột riêng (tìm, trả về) nên trả được sang trái, và có if_not_found.'},
{q:`(Ôn Bài 3) ${fx('=MATCH("C", {"A","B","C","D"}, 0)')} trả về?`,
 o:['"C"','3','4','0'], a:1, e:'MATCH trả về vị trí: "C" ở vị trí thứ 3.'},
{q:'(Ôn Bài 3) VLOOKUP tìm gần đúng (TRUE) đòi hỏi điều gì?',
 o:['Cột đầu bảng tra sắp xếp tăng dần','Bảng tra phải được tô màu nền','Không có ô trống nào trong cả sheet','Mọi tham chiếu phải dùng dấu $'], a:0, e:'Tìm gần đúng cần cột đầu sắp xếp tăng dần.'}
],
questions:[
{q:`${fx('=IF(B3>=10000, "VIP", "Thường")')} cho KH02 (chi tiêu 3.500) trả về?`,
 o:['"VIP"','"Thường"','TRUE (điều kiện đúng)','3500 (giá trị ô B3)'],
 a:1, e:`<ul><li><b>B3>=10000</b> = logical_test: 3.500 ≥ 10.000 → FALSE</li><li><b>"VIP"</b> = value_if_true (bỏ qua)</li><li><b>"Thường"</b> = value_if_false → được trả về</li></ul>`},
{q:'Công thức nào phân 4 hạng ĐÚNG theo quy tắc của shop?',
 o:[fx('=IF(B2>=2000,"Bạc",IF(B2>=5000,"Vàng",IF(B2>=10000,"Kim cương","Đồng")))'), fx('=IF(B2>=10000,"Kim cương",IF(B2>=5000,"Vàng",IF(B2>=2000,"Bạc","Đồng")))'), fx('=IF(B2>=10000,"Kim cương","Vàng","Bạc","Đồng")'), fx('=IF(B2>=10000,"Kim cương",IF(B2>=5000,"Vàng","Bạc"))')],
 a:1, e:'Xét mốc <b>cao nhất trước</b>: ≥10.000 → Kim cương; nếu không, ≥5.000 → Vàng; nếu không, ≥2.000 → Bạc; còn lại → Đồng. 4 nhóm cần 3 hàm IF.',
 w:['Xét mốc thấp trước: ai ≥2.000 cũng dừng ở "Bạc", không ai lên được Vàng/Kim cương.','','IF chỉ nhận 3 tham số, không thể liệt kê 4 kết quả như vậy.','Thiếu nhóm Đồng: KH03 (800) bị xếp nhầm vào Bạc.']},
{q:`Với công thức sai thứ tự ${fx('=IF(B2>=2000,"Bạc",IF(B2>=5000,"Vàng",…))')}, KH01 (12.000) được xếp hạng gì?`,
 o:['Kim cương','Bạc','Vàng','Đồng'],
 a:1, e:'12.000 ≥ 2.000 đúng ngay ở điều kiện đầu → IF dừng và trả <b>"Bạc"</b>. Đây là lỗi logic phổ biến nhất khi viết IF lồng nhau.'},
{q:'Nếu viết điều kiện là B2>10000 (dấu > thay vì >=), KH05 (chi tiêu đúng 10.000) được xếp hạng gì?',
 o:['Kim cương','Vàng','Bạc','Lỗi'],
 a:1, e:'10.000 &gt; 10.000 là FALSE → chuyển sang điều kiện tiếp: 10.000 ≥ 5.000 → <b>Vàng</b>. Một ký tự "=" quyết định quyền lợi của khách!'},
{q:'Công thức IFS tương đương đúng là?',
 o:[fx('=IFS(B2>=10000,"Kim cương",B2>=5000,"Vàng",B2>=2000,"Bạc",TRUE,"Đồng")'), fx('=IFS(B2>=10000,"Kim cương",B2>=5000,"Vàng",B2>=2000,"Bạc","Đồng")'), fx('=IFS(B2,">=10000","Kim cương")'), fx('=IFS(TRUE,"Đồng",B2>=10000,"Kim cương",B2>=5000,"Vàng")')],
 a:0, e:'IFS nhận các cặp <b>(điều kiện, kết quả)</b> theo thứ tự. Cặp cuối <b>TRUE, "Đồng"</b> luôn đúng nên đóng vai trò "còn lại".',
 w:['','"Đồng" đứng lẻ không có điều kiện đi kèm → lỗi số tham số.','Sai cú pháp: điều kiện phải là phép so sánh hoàn chỉnh B2>=10000.','TRUE đứng đầu nên mọi khách đều thành "Đồng".']},
{q:`Nếu bỏ cặp TRUE,"Đồng" khỏi IFS, KH03 (800) sẽ nhận kết quả gì?`,
 o:['"Đồng"','#N/A','0','"Bạc"'],
 a:1, e:'Không điều kiện nào đúng với 800 và IFS không có "không thì" → <b>#N/A</b>.'},
{q:'Sau khi phân hạng đúng, có bao nhiêu khách hạng Kim cương?',
 o:['1','2','3','0'],
 a:1, e:'KH01 (12.000) và KH05 (10.000, vì ≥) → <b>2</b> khách. Có thể đếm bằng COUNTIF(F2:F7, "Kim cương").'},
{q:`Khách "Trung thành" khi số đơn ≥5 VÀ mua gần đây ≤30 ngày: ${fx('=IF(AND(C2>=5, D2<=30), "Trung thành", "")')}. KH04 (8 đơn, 95 ngày) nhận?`,
 o:['"Trung thành"','"" (trống)','FALSE','#N/A'],
 a:1, e:'<b>AND</b> cần cả hai đúng: C5=8 ≥5 ✓ nhưng D5=95 ≤30 ✗ → FALSE → trả về value_if_false là chuỗi rỗng <b>""</b>.'},
{q:`Gắn nhãn "Cần chăm sóc" nếu lâu hơn 90 ngày chưa mua HOẶC chỉ có ≤1 đơn: ${fx('=IF(OR(D2>90, C2<=1), "Cần chăm sóc", "")')}. Có bao nhiêu khách được gắn nhãn?`,
 o:['1','2','3','4'],
 a:1, e:'KH03 (200 ngày, 1 đơn) ✓ và KH04 (95 ngày) ✓. Các khách khác đều ≤90 ngày và >1 đơn → <b>2</b> khách. OR chỉ cần một điều kiện đúng.'},
{q:`${fx('=IF(E2=Hà Nội, "Nội thành", "Ngoại tỉnh")')} báo lỗi #NAME?. Vì sao?`,
 o:['Hàm IF không so sánh được chữ, chỉ so sánh được số','Chữ Hà Nội thiếu ngoặc kép nên Excel tưởng là tên hàm/tên vùng','Thiếu dấu $ trước E2 nên Excel không nhận ra ô','Ô E2 bị trống nên không có gì để so sánh'],
 a:1, e:'Giá trị chữ trong công thức luôn cần <b>ngoặc kép</b>: E2="Hà Nội". Không có ngoặc kép, Excel đi tìm một "tên" không tồn tại → <b>#NAME?</b>.'},
{q:'Freeship nếu chi tiêu ≥5.000 HOẶC ở Hà Nội. Bao nhiêu khách được freeship?',
 o:['2','3','4','5'],
 a:1, e:`${fx('=IF(OR(B2>=5000, E2="Hà Nội"), "Freeship", "Không")')}: KH01 ✓ (cả hai), KH04 ✓ (cả hai), KH05 ✓ (10.000). KH02, KH03, KH06 không thoả → <b>3</b> khách.`},
{q:'Muốn chia khách thành 5 nhóm bằng IF lồng nhau thì cần bao nhiêu hàm IF?',
 o:['5','4','3','6'],
 a:1, e:'Mỗi IF tách ra 1 nhóm, nhóm cuối là phần "còn lại" → N nhóm cần <b>N − 1 = 4</b> hàm IF.'},
{q:`Cột F chứa hạng đã phân. ${fx('=COUNTIF(F2:F7, "Vàng")')} trả về?`,
 o:['0','1','2','3'],
 a:1, e:'Chỉ KH04 (6.000) thuộc hạng Vàng → <b>1</b>. KH05 = 10.000 là Kim cương.'},
{q:`Giảm giá 5% cho khách chi tiêu ≥10.000: ${fx('=IF(B2>=10000, B2*5%, 0)')}. Kết quả với KH05?`,
 o:['0','500','10.500','50'],
 a:1, e:'10.000 ≥ 10.000 → TRUE → value_if_true = <b>B6*5%</b> = 10.000 × 0,05 = <b>500</b>. Giá trị trả về có thể là một phép tính.'},
{q:`Riêng phép so sánh ${fx('=B3>=5000')} (không có IF) với KH02 trả về?`,
 o:['3500','FALSE','TRUE','"Bạc"'],
 a:1, e:'Một phép so sánh luôn trả về <b>TRUE/FALSE</b>. 3.500 ≥ 5.000 → <b>FALSE</b>. Đây chính là phần logical_test của IF.'},
{q:`${fx('=IF(E2<>"Hà Nội", "Ngoại tỉnh", "Nội thành")')} với KH02 (TP.HCM) trả về?`,
 o:['"Nội thành"','"Ngoại tỉnh"','TRUE','#VALUE!'],
 a:1, e:'<b>&lt;&gt;</b> nghĩa là "khác". "TP.HCM" khác "Hà Nội" → TRUE → <b>"Ngoại tỉnh"</b>.'},
{q:`Phân nhóm theo thời gian mua cuối: ${fx('=IFS(D2<=30,"Hoạt động", D2<=90,"Ngủ đông", TRUE,"Rời bỏ")')}. KH02 (40 ngày) thuộc nhóm?`,
 o:['Hoạt động','Ngủ đông','Rời bỏ','#N/A'],
 a:1, e:'40 ≤ 30 sai → xét tiếp 40 ≤ 90 đúng → <b>"Ngủ đông"</b>. Với "≤" thì phải xét mốc <b>nhỏ nhất trước</b> (ngược với "≥").'},
{q:`Đồng nghiệp viết ${fx('=IFS(B2>=2000,"Bạc", B2>=5000,"Vàng", B2>=10000,"Kim cương", TRUE,"Đồng")')}. Lỗi ở đâu?`,
 o:['Thiếu ngoặc kép quanh các con số 2000, 5000, 10000','Sai thứ tự: mọi khách ≥2.000 đều dừng ở "Bạc"','IFS không dùng được với số, chỉ dùng với chữ','Thừa cặp TRUE,"Đồng" ở cuối, phải bỏ đi'],
 a:1, e:'IFS cũng dừng ở điều kiện đúng đầu tiên. Đảo lại: ≥10.000 → ≥5.000 → ≥2.000 → TRUE.'},
{q:`${fx('=IF(B2>="5000", "Vàng", "Khác")')}: vấn đề là gì?`,
 o:['Không có vấn đề, công thức chạy đúng với mọi giá trị vì Excel tự đổi chữ "5000" thành số','Số 5000 đặt trong ngoặc kép thành chữ, phép so sánh số với chữ cho kết quả sai','Thiếu AND để ghép thêm điều kiện cận trên của hạng Vàng','Phải dùng IFS thay cho IF thì so sánh mới đúng khi có nhiều hạng'],
 a:1, e:'"5000" là <b>chữ</b>. Excel coi chữ luôn "lớn hơn" mọi số, nên B2&gt;="5000" luôn FALSE → mọi khách là "Khác". Số trong công thức <b>không đặt ngoặc kép</b>.'},
{q:'Ngưỡng hạng hay thay đổi theo chính sách. Cách thiết kế bền vững nhất là?',
 o:['Viết cứng các số 10000, 5000, 2000 trong IF lồng nhau ở mọi nơi dùng, mỗi lần đổi thì sửa lại','Đặt bảng ngưỡng riêng (0 Đồng, 2.000 Bạc, 5.000 Vàng, 10.000 Kim cương) rồi dùng XLOOKUP/VLOOKUP tìm gần đúng','Nhập tay hạng cho từng khách theo danh sách mà phòng kinh doanh gửi mỗi tháng','Đổi màu ô theo hạng bằng định dạng có điều kiện để nhìn là biết khách thuộc hạng nào'],
 a:1, e:'Gom ngưỡng vào <b>một bảng tham số</b>: đổi chính sách chỉ cần sửa bảng, công thức không đổi. Kết hợp với VLOOKUP TRUE đã học ở Bài 3.'}
]},

/* ============================ M2 · BÀI 5 ============================ */
{
id:'m2l5', module:'m2', no:5,
title:'Tổng hợp & phân tích đa chiều với Pivot Table',
summary:'Kéo–thả Rows, Columns, Values, Filters để trả lời câu hỏi kinh doanh trong vài giây.',
time:'25 phút',
sections:[
{ic:'🧲', h:'Pivot Table là gì?', html:`
<p>Pivot Table (Bảng tổng hợp) là công cụ <b>kéo–thả</b> để tóm tắt hàng nghìn dòng dữ liệu theo nhiều chiều mà <b>không cần viết công thức</b>.</p>
<ul>
<li><b>Excel:</b> chọn bảng → Insert → PivotTable. <b>Google Sheets:</b> Chèn → Bảng tổng hợp.</li>
<li>4 vùng thả trường:
 <ul><li><b>Rows (Hàng):</b> chiều chia theo dòng, ví dụ Chi nhánh.</li>
 <li><b>Columns (Cột):</b> chiều chia theo cột, ví dụ Sản phẩm.</li>
 <li><b>Values (Giá trị):</b> chỉ số cần tính: Sum, Count, Average…</li>
 <li><b>Filters (Bộ lọc):</b> lọc toàn bảng, ví dụ chỉ xem Quần jean.</li></ul></li>
</ul>`},
{ic:'📐', h:'Dữ liệu nguồn chuẩn & các tuỳ chọn hay dùng', html:`
<ul>
<li>Dữ liệu nguồn dạng bảng: <b>1 dòng tiêu đề</b>, mỗi cột một loại dữ liệu, <b>không ô gộp (merge)</b>, không dòng trống, không dòng tổng xen giữa.</li>
<li>Biến dữ liệu thành <b>Table</b> (Ctrl + T) để Pivot tự nhận dòng mới.</li>
<li>Dữ liệu nguồn thay đổi → phải bấm <b>Refresh (Làm mới)</b>.</li>
<li><b>Summarize by</b>: đổi Sum ↔ Count ↔ Average. <b>Show values as → % of Grand Total</b>: hiện tỉ trọng.</li>
<li><b>Group</b>: gom ngày thành tháng/quý. <b>Slicer</b>: nút lọc trực quan. <b>Calculated Field</b>: tạo cột tính toán ngay trong Pivot.</li>
</ul>
<div class="note">💡 Pivot dùng để <b>khám phá nhanh</b>; SUMIFS dùng khi cần <b>báo cáo cố định</b> có bố cục riêng. DA giỏi dùng cả hai.</div>`},
{ic:'📊', h:'Ví dụ: Pivot doanh thu Chi nhánh × Sản phẩm', chart:'m2l5', html:`
${XL(['Chi nhánh','Áo khoác','Áo thun','Quần jean','Grand Total'],[
 ['Đà Nẵng','',1200,2400,{v:'<b>3.600</b>',c:'num'}],['Hà Nội',1000,2400,1200,{v:'<b>4.600</b>',c:'num'}],['TP.HCM',2000,1800,4800,{v:'<b>8.600</b>',c:'num'}],
 [{v:'<b>Grand Total</b>'},{v:'<b>3.000</b>',c:'num'},{v:'<b>5.400</b>',c:'num'},{v:'<b>8.400</b>',c:'num'},{v:'<b>16.800</b>',c:'num'}]],{title:'Rows = Chi nhánh · Columns = Sản phẩm · Values = Sum of Doanh thu'})}`, after:`<p class="chart-cap">Doanh thu (nghìn đồng) theo chi nhánh, chia theo sản phẩm</p>`}
],
caseStudy:`
<p><b>Tình huống:</b> Quay lại dữ liệu bán hàng của <b>"Mặc Đẹp"</b> (Bài 2). Sếp muốn xem nhanh nhiều góc nhìn khác nhau, bạn dùng Pivot Table thay vì viết hàng loạt SUMIFS. Doanh thu tính bằng nghìn đồng.</p>
${SALES_TBL}`,
recap:[
{q:`(Ôn Bài 4) ${fx('=IF(B2>=5000, "Vàng", "Khác")')} với B2 = 5000 trả về?`,
 o:['"Khác"','"Vàng"','TRUE','#N/A'], a:1, e:'5000 ≥ 5000 là TRUE → "Vàng".'},
{q:'(Ôn Bài 4) Khi phân hạng bằng IF lồng nhau với điều kiện "≥", phải xét mốc nào trước?',
 o:['Mốc thấp nhất','Mốc cao nhất','Mốc ở giữa','Thứ tự nào cũng được'], a:1, e:'IF dừng ở điều kiện đúng đầu tiên → xét mốc cao nhất trước.'},
{q:`(Ôn Bài 4) ${fx('=AND(3>1, 2>5)')} trả về?`,
 o:['TRUE','FALSE','#VALUE!','1'], a:1, e:'AND cần mọi điều kiện đúng; 2&gt;5 sai → FALSE.'},
{q:`(Ôn Bài 4) ${fx('=OR(3>1, 2>5)')} trả về?`,
 o:['TRUE','FALSE','#N/A','0'], a:0, e:'OR chỉ cần một điều kiện đúng; 3&gt;1 đúng → TRUE.'},
{q:'(Ôn Bài 4) Trong IFS, cặp cuối TRUE,"Khác" có tác dụng gì?',
 o:['Làm trường hợp mặc định "còn lại"','Viết hoa toàn bộ kết quả trả về','Bỏ qua các ô trống khi xét điều kiện','Không có tác dụng, chỉ để cho đủ cặp'], a:0, e:'TRUE luôn đúng → bắt mọi trường hợp chưa khớp, tránh #N/A.'}
],
questions:[
{q:'Muốn xem tổng doanh thu theo từng chi nhánh, bạn kéo trường nào vào đâu?',
 o:['Doanh thu → Rows; Chi nhánh → Values','Chi nhánh → Rows; Doanh thu → Values (Sum)','Chi nhánh → Filters; Doanh thu → Columns','Ngày → Values; Chi nhánh → Filters'],
 a:1, e:'<b>Rows</b> = chiều để chia nhóm (Chi nhánh). <b>Values</b> = chỉ số cần tính (Sum of Doanh thu).',
 w:['Đảo vai trò: chiều để chia nhóm phải ở Rows, chỉ số mới ở Values.','','Đưa chi nhánh vào Filters chỉ lọc, không chia nhóm.','Ngày đưa vào Values sẽ bị đếm/cộng vô nghĩa.']},
{q:'Pivot ở câu trên, dòng TP.HCM hiển thị bao nhiêu?',
 o:['4','8.600','2.150','4.600'],
 a:1, e:'Sum of Doanh thu TP.HCM = 2.000 + 1.800 + 2.000 + 2.800 = <b>8.600</b>. Pivot cho cùng kết quả như SUMIFS ở Bài 2 nhưng không cần gõ công thức.'},
{q:'Thêm Sản phẩm vào Columns. Ô giao giữa Hà Nội và Áo thun là bao nhiêu?',
 o:['2.400','1.500','5.400','4.600'],
 a:0, e:'Hà Nội × Áo thun gồm dòng 2 (1.500) và dòng 10 (900) = <b>2.400</b>.'},
{q:'Đổi Values sang "Count of Doanh thu", dòng Hà Nội hiển thị?',
 o:['4.600','4','2','1.150'],
 a:1, e:'<b>Count</b> đếm số dòng (số đơn): Hà Nội có <b>4</b> đơn.'},
{q:'Đổi sang "Average of Doanh thu", dòng Đà Nẵng hiển thị?',
 o:['1.800','3.600','1.200','2.400'],
 a:0, e:'Đà Nẵng có 2 đơn: (1.200 + 2.400) / 2 = <b>1.800</b>.'},
{q:'Chọn "Show values as → % of Grand Total". Dòng TP.HCM hiển thị khoảng?',
 o:['33,3%','51,2%','27,4%','8.600%'],
 a:1, e:'8.600 / 16.800 ≈ <b>51,2%</b>. Tuỳ chọn này giúp thấy ngay tỉ trọng.'},
{q:'Ô Grand Total (tổng cộng) của Pivot Sum of Doanh thu là?',
 o:['16.800','8.600','10','168.000'],
 a:0, e:'Tổng toàn bộ 10 dòng = <b>16.800</b> nghìn đồng.'},
{q:'Đưa Sản phẩm vào Filters và chọn "Quần jean". Dòng TP.HCM còn bao nhiêu?',
 o:['8.600','4.800','2.800','2.000'],
 a:1, e:'Chỉ giữ dòng Quần jean của TP.HCM: dòng 3 (2.000) + dòng 11 (2.800) = <b>4.800</b>.'},
{q:'Bạn thêm 5 dòng bán hàng mới vào cuối dữ liệu nguồn, nhưng Pivot không đổi. Vì sao?',
 o:['Pivot bị lỗi, cần khởi động lại file Excel rồi mở lại để Pivot tự nạp dữ liệu mới','Pivot không tự cập nhật: cần bấm Refresh (và vùng nguồn phải bao gồm dòng mới)','Phải xoá Pivot cũ rồi tạo lại từ đầu mỗi khi có dữ liệu mới và đặt lại toàn bộ bố cục','Dữ liệu mới sai định dạng nên Pivot tự bỏ qua các dòng đó'],
 a:1, e:'Pivot lưu bản chụp dữ liệu. Phải <b>Refresh</b>. Nếu vùng nguồn là A1:E11 cố định thì dòng 12+ còn nằm ngoài vùng → nên dùng Table.'},
{q:'Cách để Pivot luôn tự nhận các dòng dữ liệu mới thêm vào là?',
 o:['Chọn cả cột A:Z kể cả ô trống làm vùng nguồn cho Pivot','Định dạng dữ liệu nguồn thành Table (Ctrl + T) rồi tạo Pivot từ Table','Copy lại toàn bộ dữ liệu sang sheet mới mỗi ngày rồi tạo lại','Dùng màu nền khác cho dòng mới để Pivot tự nhận ra'],
 a:1, e:'<b>Table</b> tự mở rộng khi thêm dòng; Pivot dựa trên Table chỉ cần Refresh là đủ dữ liệu.'},
{q:'Dữ liệu nguồn nào PHÙ HỢP để tạo Pivot Table?',
 o:['Có ô gộp ở tiêu đề và dòng tổng cộng xen giữa các nhóm cho dễ đọc khi in ra','Một dòng tiêu đề, mỗi cột một loại dữ liệu, không dòng trống, không ô gộp','Mỗi tháng một bảng riêng nằm rải rác trên nhiều sheet cho từng phòng ban','Tiêu đề bị trống vài cột nhưng dữ liệu bên dưới vẫn đủ'],
 a:1, e:'Pivot cần dữ liệu <b>dạng bảng phẳng</b> (tidy): 1 dòng tiêu đề, mỗi dòng 1 bản ghi.'},
{q:'Kéo Sản phẩm vào Rows, Sum of Số lượng vào Values. Sản phẩm nào bán được nhiều cái nhất?',
 o:['Quần jean (21)','Áo thun (36)','Áo khoác (6)','Bằng nhau'],
 a:1, e:'Áo thun: 10 + 8 + 12 + 6 = <b>36</b> cái; Quần jean 21; Áo khoác 6.'},
{q:'Sản phẩm nào mang lại doanh thu cao nhất?',
 o:['Áo thun (5.400)','Quần jean (8.400)','Áo khoác (3.000)','Áo thun và Quần jean bằng nhau'],
 a:1, e:'<b>Quần jean 8.400</b>. Bán ít cái hơn Áo thun nhưng giá cao hơn → doanh thu cao hơn. Đây là insight quan trọng: số lượng nhiều ≠ doanh thu nhiều.'},
{q:'Cột Ngày có dữ liệu cả năm. Muốn xem doanh thu theo THÁNG, bạn làm gì?',
 o:['Thêm cột tháng bằng tay cho từng dòng','Đưa Ngày vào Rows rồi dùng Group → Months','Đưa Ngày vào Values','Không làm được'],
 a:1, e:'Pivot có tính năng <b>Group</b> (Nhóm) theo ngày/tháng/quý/năm. Lưu ý cột Ngày phải là ngày thật, không phải chữ.'},
{q:'Slicer dùng để làm gì?',
 o:['Cắt bảng dữ liệu thành nhiều sheet theo nhóm','Tạo nút bấm lọc trực quan cho Pivot/biểu đồ','Xoá các dòng trùng lặp trong vùng nguồn','Đổi màu và kiểu trình bày cho Pivot'],
 a:1, e:'<b>Slicer</b> là bộ lọc dạng nút bấm, rất hợp khi làm dashboard cho sếp tự bấm xem từng chi nhánh, sản phẩm.'},
{q:'Kéo Doanh thu vào Values nhưng Pivot hiện "Count of Doanh thu" thay vì Sum. Nguyên nhân thường gặp?',
 o:['Pivot luôn mặc định Count cho mọi cột, phải đổi tay sang Sum','Cột Doanh thu có ô dạng chữ hoặc ô trống nên Excel không coi là cột số','Do có quá nhiều dòng nên Pivot chuyển sang đếm cho nhẹ','Do chưa thêm Slicer nên Pivot chưa biết cách cộng'],
 a:1, e:'Khi cột có giá trị chữ (ví dụ "1.500.000" dạng chữ như Bài 1) hoặc ô trống, Excel mặc định <b>Count</b>. Làm sạch về số rồi đổi lại Sum.'},
{q:'Bạn cần báo cáo cố định hằng tuần, đúng mẫu của công ty, ô nào ở vị trí nào. Nên ưu tiên công cụ nào?',
 o:['Pivot Table vì kéo thả nhanh, mỗi tuần làm lại','Công thức SUMIFS/COUNTIFS trên mẫu báo cáo cố định','Tính nhẩm rồi gõ số vào mẫu cho nhanh','Chụp màn hình Pivot dán vào mẫu báo cáo'],
 a:1, e:'Pivot thay đổi bố cục khi dữ liệu đổi (thêm sản phẩm mới là thêm cột). Mẫu báo cáo cố định → dùng <b>SUMIFS</b>. Khám phá nhanh → dùng Pivot.'},
{q:'Tạo Calculated Field "Giá bình quân = Doanh thu / Số lượng". Giá bình quân của Áo khoác là?',
 o:['500','3.000','6','1.000'],
 a:0, e:'Calculated Field tính trên <b>tổng</b>: Áo khoác 3.000 / 6 cái = <b>500</b> nghìn đồng/cái.'},
{q:'Sắp xếp Pivot theo Sum of Doanh thu giảm dần. Dòng đầu tiên là?',
 o:['Hà Nội','TP.HCM','Đà Nẵng','Grand Total'],
 a:1, e:'TP.HCM 8.600 &gt; Hà Nội 4.600 &gt; Đà Nẵng 3.600.'},
{q:'Dùng Average of Doanh thu theo chi nhánh. Chi nhánh có giá trị trung bình mỗi đơn THẤP nhất là? (gợi ý hành động)',
 o:['TP.HCM (2.150)','Hà Nội (1.150)','Đà Nẵng (1.800)','Cả ba bằng nhau'],
 a:1, e:'Hà Nội: 4.600 / 4 = <b>1.150</b>, thấp nhất dù số đơn nhiều. Gợi ý: thử combo/bán kèm để tăng AOV (giá trị trung bình mỗi đơn hàng) ở Hà Nội.'}
]}
);
/* =========================================================
   NỘI DUNG HỌC – Mô-đun 3: SQL thực chiến
   Câu hỏi type:'sql' → người học tự gõ SQL, app chạy bằng sql.js và
   so khớp KẾT QUẢ với câu lệnh chuẩn (sql). ordered:true = thứ tự dòng phải khớp.
   ========================================================= */
const M3_SEED = `
CREATE TABLE users (user_id INTEGER PRIMARY KEY, name TEXT, city TEXT, signup_date TEXT);
INSERT INTO users VALUES
 (1,'An','Hà Nội','2025-01-10'),(2,'Bình','TP.HCM','2025-02-15'),(3,'Chi','Đà Nẵng','2025-03-20'),
 (4,'Dũng','Hà Nội','2025-04-05'),(5,'Hà','TP.HCM','2025-05-12'),(6,'Khoa','Cần Thơ','2025-06-30'),
 (7,'Lan','Hà Nội','2025-07-18'),(8,'Minh',NULL,'2025-08-01');
CREATE TABLE products (product_id INTEGER PRIMARY KEY, product_name TEXT, category TEXT, price INTEGER);
INSERT INTO products VALUES
 (1,'Áo thun','Thời trang',150000),(2,'Quần jean','Thời trang',400000),(3,'Tai nghe','Điện tử',600000),
 (4,'Chuột','Điện tử',200000),(5,'Bình nước','Gia dụng',100000),(6,'Nồi chiên','Gia dụng',1500000),
 (7,'Đèn bàn','Gia dụng',300000);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER, quantity INTEGER, order_date TEXT, status TEXT);
INSERT INTO orders VALUES
 (1,1,1,2,'2026-01-05','completed'),(2,1,3,1,'2026-01-20','completed'),(3,2,2,1,'2026-01-11','completed'),
 (4,2,6,1,'2026-02-02','completed'),(5,3,4,2,'2026-02-10','cancelled'),(6,3,1,3,'2026-02-14','completed'),
 (7,4,5,4,'2026-02-20','completed'),(8,5,3,2,'2026-03-01','completed'),(9,5,2,1,'2026-03-03','pending'),
 (10,1,4,1,'2026-03-08','completed'),(11,7,6,1,'2026-03-15','completed'),(12,2,1,5,'2026-03-20','completed'),
 (13,4,3,1,'2026-03-22','cancelled'),(14,7,5,2,'2026-03-28','completed');
`;
const SCHEMA_HTML = `
<div class="schema">
 <div class="tblc"><div class="tn">🧑 users <span>8 dòng</span></div>
  <div class="cols"><b>user_id</b> <i>số · khoá chính</i><br>name <i>chữ · tên</i><br>city <i>chữ · thành phố (có thể NULL)</i><br>signup_date <i>ngày đăng ký</i></div></div>
 <div class="tblc"><div class="tn">🧾 orders <span>14 dòng</span></div>
  <div class="cols"><b>order_id</b> <i>số · khoá chính</i><br>user_id <i>→ users.user_id</i><br>product_id <i>→ products.product_id</i><br>quantity <i>số lượng</i><br>order_date <i>'YYYY-MM-DD'</i><br>status <i>'completed' · 'cancelled' · 'pending'</i></div></div>
 <div class="tblc"><div class="tn">📦 products <span>7 dòng</span></div>
  <div class="cols"><b>product_id</b> <i>số · khoá chính</i><br>product_name <i>tên sản phẩm</i><br>category <i>'Thời trang' · 'Điện tử' · 'Gia dụng'</i><br>price <i>giá (đồng)</i></div></div>
</div>
<p class="small muted" style="margin:6px 0 0">💡 Doanh thu 1 đơn = <code class="fx">orders.quantity * products.price</code>. Chữ đặt trong dấu nháy đơn: <code class="fx">'Hà Nội'</code>.</p>`;
function sqlTable(name, cols, rows){
  return `<div class="tbl-wrap"><div class="xl-title">${name}</div><table class="xl"><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(v=>v===null?'<td class="muted">NULL</td>':typeof v==='number'?`<td class="num">${v}</td>`:`<td>${v}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
const SAMPLE_HTML =
  sqlTable('users',['user_id','name','city','signup_date'],[[1,'An','Hà Nội','2025-01-10'],[2,'Bình','TP.HCM','2025-02-15'],[3,'Chi','Đà Nẵng','2025-03-20'],[4,'Dũng','Hà Nội','2025-04-05'],[5,'Hà','TP.HCM','2025-05-12'],[6,'Khoa','Cần Thơ','2025-06-30'],[7,'Lan','Hà Nội','2025-07-18'],[8,'Minh',null,'2025-08-01']]) +
  sqlTable('products',['product_id','product_name','category','price'],[[1,'Áo thun','Thời trang',150000],[2,'Quần jean','Thời trang',400000],[3,'Tai nghe','Điện tử',600000],[4,'Chuột','Điện tử',200000],[5,'Bình nước','Gia dụng',100000],[6,'Nồi chiên','Gia dụng',1500000],[7,'Đèn bàn','Gia dụng',300000]]) +
  sqlTable('orders',['order_id','user_id','product_id','quantity','order_date','status'],[[1,1,1,2,'2026-01-05','completed'],[2,1,3,1,'2026-01-20','completed'],[3,2,2,1,'2026-01-11','completed'],[4,2,6,1,'2026-02-02','completed'],[5,3,4,2,'2026-02-10','cancelled'],[6,3,1,3,'2026-02-14','completed'],[7,4,5,4,'2026-02-20','completed'],[8,5,3,2,'2026-03-01','completed'],[9,5,2,1,'2026-03-03','pending'],[10,1,4,1,'2026-03-08','completed'],[11,7,6,1,'2026-03-15','completed'],[12,2,1,5,'2026-03-20','completed'],[13,4,3,1,'2026-03-22','cancelled'],[14,7,5,2,'2026-03-28','completed']]);
const M3_PINS = [
  {key:'schema', label:'🗺️ Schema', html:SCHEMA_HTML},
  {key:'sample', label:'🗂️ Dữ liệu', html:SAMPLE_HTML}
];
const code = s => `<pre class="sqlc">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</pre>`;
const M3_CASE = `<p><b>Tình huống:</b> Bạn là DA của sàn thương mại điện tử <b>"ShopVui"</b>. Cơ sở dữ liệu có 3 bảng <b>users</b>, <b>orders</b>, <b>products</b>. Mỗi câu hỏi, bạn tự gõ câu lệnh SQL, app sẽ chạy thật và so khớp kết quả với đáp án chuẩn.</p>${SCHEMA_HTML}`;
const SQLQ = (q, sql, e, opt={}) => Object.assign({type:'sql', q, sql, e, a:1}, opt);

LESSONS.push(
/* ============================ M3 · BÀI 1 ============================ */
{
id:'m3l1', module:'m3', no:1,
title:'Truy vấn cơ bản & lọc dữ liệu',
summary:'SELECT, WHERE, ORDER BY, LIMIT, DISTINCT, IN, BETWEEN, LIKE, IS NULL.',
time:'30 phút', pins:M3_PINS,
sections:[
{ic:'🗄️', h:'SQL là gì & cấu trúc câu lệnh', html:`
<p><b>SQL</b> là ngôn ngữ để "hỏi" cơ sở dữ liệu. Dữ liệu nằm trong các <b>bảng</b> (giống sheet Excel), mỗi bảng có các <b>cột</b> cố định.</p>
${code(`SELECT cot1, cot2      -- lấy những cột nào
FROM ten_bang           -- từ bảng nào
WHERE dieu_kien         -- lọc dòng
ORDER BY cot1 DESC      -- sắp xếp
LIMIT 10;               -- lấy tối đa 10 dòng`)}
<ul>
<li><b>SELECT *</b>: lấy tất cả các cột.</li>
<li>Từ khoá không phân biệt hoa thường, nhưng nên viết HOA cho dễ đọc. Kết thúc bằng dấu <b>;</b>.</li>
<li>Chữ đặt trong <b>nháy đơn</b> 'Hà Nội'; số thì không.</li>
</ul>`},
{ic:'🔍', h:'Lọc dòng với WHERE', html:`
<ul>
<li>So sánh: <code class="fx">=  &lt;&gt;  &gt;  &lt;  &gt;=  &lt;=</code></li>
<li>Kết hợp: <b>AND</b> (tất cả đúng), <b>OR</b> (một cái đúng), <b>NOT</b>.</li>
<li><code class="fx">city IN ('Hà Nội','Đà Nẵng')</code>: thuộc danh sách.</li>
<li><code class="fx">price BETWEEN 150000 AND 400000</code>: trong khoảng, <b>gồm cả 2 đầu</b>.</li>
<li><code class="fx">product_name LIKE 'T%'</code>: % = chuỗi bất kỳ, _ = đúng 1 ký tự.</li>
<li><code class="fx">city IS NULL</code>: ô trống. ⚠️ Không viết <code class="fx">= NULL</code>.</li>
</ul>`},
{ic:'↕️', h:'Sắp xếp, giới hạn, bỏ trùng, đặt tên cột', html:`
<ul>
<li><code class="fx">ORDER BY price DESC</code>: giảm dần (ASC: tăng dần, mặc định). Nhiều cột: <code class="fx">ORDER BY city, name</code>.</li>
<li><code class="fx">LIMIT 3</code>: lấy 3 dòng đầu; <code class="fx">LIMIT 1 OFFSET 1</code>: bỏ qua 1 dòng rồi lấy 1 dòng.</li>
<li><code class="fx">SELECT DISTINCT city</code>: danh sách không trùng.</li>
<li><code class="fx">price * 0.9 AS sale_price</code>: tính toán và đặt tên cột mới (alias).</li>
</ul>
<div class="note">💡 Ngày lưu dạng chữ 'YYYY-MM-DD' nên so sánh được trực tiếp: <code class="fx">order_date &gt;= '2026-03-01'</code>.</div>`}
],
caseStudy:M3_CASE,
recap:[
{q:'(Ôn Mô-đun 2) Trong Pivot Table, muốn chia doanh thu theo từng chi nhánh thì kéo Chi nhánh vào đâu?', o:['Values','Rows','Filters','Không cần'], a:1, e:'Chiều dùng để chia nhóm đặt ở <b>Rows</b>, chỉ số đặt ở Values.'},
{q:'(Ôn Mô-đun 2) SUMIFS(E2:E11, B2:B11, "Hà Nội") tương đương ý tưởng SQL nào sắp học?', o:['Lọc rồi cộng: SUM … WHERE city = \'Hà Nội\'','Sắp xếp: ORDER BY city','Xoá dữ liệu: DELETE … WHERE city','Tạo bảng mới: CREATE TABLE city'], a:0, e:'SUMIFS = cộng các dòng thoả điều kiện, giống <b>SUM(...) … WHERE</b> trong SQL.'},
{q:'(Ôn Mô-đun 2) XLOOKUP ghép thông tin từ bảng khác. Trong SQL việc này gọi là gì?', o:['JOIN','LIMIT','DISTINCT','ORDER BY'], a:0, e:'Ghép dữ liệu giữa các bảng theo khoá chung trong SQL là <b>JOIN</b> (Bài 3).'},
{q:'(Ôn Mô-đun 2) Lọc chỉ lấy đơn có doanh thu > 1.500 trong Excel giống mệnh đề SQL nào?', o:['SELECT','WHERE','FROM','LIMIT'], a:1, e:'Lọc dòng theo điều kiện là <b>WHERE</b>.'},
{q:'(Ôn Mô-đun 2) Remove Duplicates trên một cột giống từ khoá SQL nào khi chỉ cần danh sách giá trị không trùng?', o:['DISTINCT','DELETE','GROUP','UNION ALL'], a:0, e:'<b>SELECT DISTINCT</b> trả về các giá trị không trùng.'}
],
questions:[
SQLQ('Lấy <b>toàn bộ</b> các cột và các dòng của bảng <b>products</b>.', `SELECT * FROM products;`,
 '<b>SELECT *</b> = lấy mọi cột; <b>FROM products</b> = từ bảng products. Không có WHERE nên trả về cả 7 dòng.', {hint:'SELECT * FROM …'}),
SQLQ('Lấy 2 cột <b>name, city</b> của tất cả người dùng.', `SELECT name, city FROM users;`,
 'Liệt kê tên cột sau SELECT, cách nhau bởi dấu phẩy, đúng thứ tự cần hiển thị. Chỉ lấy cột cần thiết giúp truy vấn nhanh và dễ đọc hơn SELECT *.'),
SQLQ('Lấy toàn bộ thông tin (mọi cột) của người dùng ở <b>Hà Nội</b>.', `SELECT * FROM users WHERE city = 'Hà Nội';`,
 '<b>WHERE city = \'Hà Nội\'</b>: giữ các dòng có city bằng Hà Nội (An, Dũng, Lan). Chữ phải đặt trong <b>nháy đơn</b>.'),
SQLQ('Lấy <b>product_name, price</b> của các sản phẩm có giá <b>lớn hơn 300000</b>.', `SELECT product_name, price FROM products WHERE price > 300000;`,
 '<b>price > 300000</b>: số không cần nháy. Kết quả: Quần jean, Tai nghe, Nồi chiên. Đèn bàn giá đúng 300000 không thoả "lớn hơn".'),
SQLQ('Lấy <b>product_name, price</b> của mọi sản phẩm, sắp xếp <b>giá giảm dần</b>.', `SELECT product_name, price FROM products ORDER BY price DESC;`,
 '<b>ORDER BY price DESC</b>: sắp xếp giảm dần (DESC = descending). Câu này kiểm tra cả thứ tự dòng.', {ordered:true}),
SQLQ('Lấy <b>product_name, price</b> của <b>3 sản phẩm đắt nhất</b> (giá giảm dần).', `SELECT product_name, price FROM products ORDER BY price DESC LIMIT 3;`,
 'Sắp xếp giảm dần rồi <b>LIMIT 3</b> lấy 3 dòng đầu: Nồi chiên, Tai nghe, Quần jean. Mẫu "Top N" này dùng rất nhiều trong báo cáo.', {ordered:true}),
SQLQ('Lấy danh sách các <b>thành phố không trùng nhau</b> trong bảng users (1 cột city).', `SELECT DISTINCT city FROM users;`,
 '<b>DISTINCT</b> bỏ các giá trị lặp: Hà Nội, TP.HCM, Đà Nẵng, Cần Thơ và NULL (Minh chưa có thành phố).'),
SQLQ('Lấy <b>order_id</b> của các đơn có trạng thái <b>cancelled</b>.', `SELECT order_id FROM orders WHERE status = 'cancelled';`,
 'Lọc cột chữ status bằng nháy đơn. Kết quả: đơn 5 và đơn 13.'),
SQLQ('Lấy <b>order_id, quantity</b> của các đơn <b>completed</b> VÀ có <b>quantity từ 2 trở lên</b>.', `SELECT order_id, quantity FROM orders WHERE status = 'completed' AND quantity >= 2;`,
 '<b>AND</b>: phải thoả cả hai điều kiện. Kết quả: đơn 1, 6, 7, 8, 12, 14. Đơn 5 có quantity 2 nhưng bị huỷ nên loại.'),
SQLQ('Lấy <b>name</b> của người dùng ở <b>Hà Nội hoặc Đà Nẵng</b> (gợi ý: dùng IN).', `SELECT name FROM users WHERE city IN ('Hà Nội','Đà Nẵng');`,
 '<b>IN (…)</b> là cách viết gọn của city = \'Hà Nội\' OR city = \'Đà Nẵng\'. Kết quả: An, Chi, Dũng, Lan.'),
SQLQ('Lấy <b>product_name, price</b> của sản phẩm có giá <b>từ 150000 đến 400000</b> (gồm cả 2 mốc).', `SELECT product_name, price FROM products WHERE price BETWEEN 150000 AND 400000;`,
 '<b>BETWEEN a AND b</b> gồm cả 2 đầu mút: Áo thun (150000), Quần jean (400000), Chuột, Đèn bàn.'),
SQLQ('Lấy <b>product_name</b> của sản phẩm có tên <b>bắt đầu bằng chữ T</b>.', `SELECT product_name FROM products WHERE product_name LIKE 'T%';`,
 '<b>LIKE \'T%\'</b>: chữ T rồi theo sau là chuỗi bất kỳ (%). Kết quả: Tai nghe.'),
SQLQ('Lấy <b>name</b> của người dùng <b>chưa có thông tin thành phố</b> (city bị trống).', `SELECT name FROM users WHERE city IS NULL;`,
 'Ô trống trong SQL là <b>NULL</b>, phải kiểm tra bằng <b>IS NULL</b>. Viết city = NULL sẽ không trả về dòng nào vì NULL không "bằng" thứ gì. Kết quả: Minh.'),
SQLQ('Lấy <b>product_name</b> và <b>giá sau khi giảm 10%</b> đặt tên cột là <b>sale_price</b>.', `SELECT product_name, price * 0.9 AS sale_price FROM products;`,
 'Có thể tính toán ngay trong SELECT: <b>price * 0.9</b>; <b>AS sale_price</b> đặt tên (alias) cho cột kết quả.'),
SQLQ('Lấy <b>order_id</b> của các đơn đặt trong <b>tháng 3/2026</b>.', `SELECT order_id FROM orders WHERE order_date >= '2026-03-01' AND order_date < '2026-04-01';`,
 'Ngày dạng \'YYYY-MM-DD\' so sánh được như chữ: từ 2026-03-01 đến trước 2026-04-01. Kết quả 7 đơn: 8 → 14. Cũng có thể dùng BETWEEN \'2026-03-01\' AND \'2026-03-31\'.'),
SQLQ('Lấy <b>name, city</b> của mọi người dùng, sắp xếp theo <b>city tăng dần</b>, cùng city thì theo <b>name tăng dần</b>.', `SELECT name, city FROM users ORDER BY city, name;`,
 '<b>ORDER BY city, name</b>: sắp theo city trước, trùng city thì sắp theo name. Trong SQLite, NULL đứng đầu khi sắp tăng dần.', {ordered:true}),
SQLQ('Lấy <b>order_id, order_date</b> của <b>đơn hàng mới nhất</b> (1 dòng).', `SELECT order_id, order_date FROM orders ORDER BY order_date DESC LIMIT 1;`,
 'Sắp ngày giảm dần rồi lấy dòng đầu: đơn 14 ngày 2026-03-28.', {ordered:true}),
SQLQ('Lấy <b>order_id, status</b> của các đơn <b>chưa hoàn thành</b> (status khác completed).', `SELECT order_id, status FROM orders WHERE status <> 'completed';`,
 '<b>&lt;&gt;</b> (hoặc !=) nghĩa là "khác". Kết quả: đơn 5, 13 (cancelled) và 9 (pending).'),
SQLQ('Lấy <b>name, signup_date</b> của người dùng đăng ký <b>trước ngày 2025-04-01</b>.', `SELECT name, signup_date FROM users WHERE signup_date < '2025-04-01';`,
 'So sánh ngày dạng chữ chuẩn ISO: An, Bình, Chi.'),
SQLQ('Lấy <b>product_name, price</b> của sản phẩm <b>đắt thứ 2</b> (gợi ý: LIMIT … OFFSET).', `SELECT product_name, price FROM products ORDER BY price DESC LIMIT 1 OFFSET 1;`,
 '<b>OFFSET 1</b> bỏ qua dòng đắt nhất (Nồi chiên), <b>LIMIT 1</b> lấy dòng kế tiếp: Tai nghe 600000.', {ordered:true})
]},

/* ============================ M3 · BÀI 2 ============================ */
{
id:'m3l2', module:'m3', no:2,
title:'Tổng hợp & nhóm dữ liệu',
summary:'COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING: biến hàng nghìn dòng thành vài con số.',
time:'30 phút', pins:M3_PINS,
sections:[
{ic:'∑', h:'Hàm tổng hợp', html:`
<ul>
<li><code class="fx">COUNT(*)</code>: đếm số dòng. <code class="fx">COUNT(city)</code>: đếm dòng mà city <b>không NULL</b>. <code class="fx">COUNT(DISTINCT user_id)</code>: đếm giá trị khác nhau.</li>
<li><code class="fx">SUM(quantity)</code>, <code class="fx">AVG(price)</code>, <code class="fx">MIN(price)</code>, <code class="fx">MAX(price)</code>.</li>
<li><code class="fx">ROUND(AVG(quantity), 2)</code>: làm tròn 2 chữ số thập phân.</li>
</ul>`},
{ic:'🧺', h:'GROUP BY: tổng hợp theo nhóm', html:`
${code(`SELECT status, COUNT(*) AS so_don
FROM orders
GROUP BY status;`)}
<p>Mỗi giá trị status thành <b>một dòng</b> kết quả. Giống Pivot Table: GROUP BY = Rows, hàm tổng hợp = Values.</p>
<div class="note warn">⚠️ Quy tắc vàng: cột nào trong SELECT <b>không nằm trong hàm tổng hợp</b> thì phải có trong <b>GROUP BY</b>.</div>`},
{ic:'🚦', h:'WHERE và HAVING', html:`
<ul>
<li><b>WHERE</b> lọc <b>từng dòng</b> trước khi nhóm.</li>
<li><b>HAVING</b> lọc <b>các nhóm</b> sau khi tổng hợp, dùng được hàm tổng hợp.</li>
</ul>
${code(`SELECT user_id, COUNT(*) AS so_don
FROM orders
WHERE status = 'completed'   -- lọc dòng
GROUP BY user_id
HAVING COUNT(*) >= 2;        -- lọc nhóm`)}
<p>Thứ tự viết: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT.</p>`}
],
caseStudy:M3_CASE,
recap:[
{q:'(Ôn Bài 1) Kiểm tra ô city bị trống phải viết thế nào?', o:['city = NULL','city IS NULL',"city = ''",'city NULL'], a:1, e:'NULL chỉ kiểm tra được bằng <b>IS NULL</b>.'},
{q:'(Ôn Bài 1) Lấy 5 dòng đầu tiên dùng từ khoá nào?', o:['TOP 5','LIMIT 5','FIRST 5','ROWS 5'], a:1, e:'SQLite/MySQL/PostgreSQL dùng <b>LIMIT 5</b>.'},
{q:"(Ôn Bài 1) name LIKE '%an%' tìm gì?", o:['Tên bắt đầu bằng "an"','Tên chứa "an" ở bất kỳ đâu','Tên kết thúc bằng "an"','Tên đúng bằng "an", không hơn'], a:1, e:'% hai đầu = chuỗi bất kỳ trước và sau → chứa "an".'},
{q:'(Ôn Bài 1) ORDER BY price DESC sắp xếp thế nào?', o:['Tăng dần','Giảm dần','Ngẫu nhiên','Theo tên'], a:1, e:'DESC = descending = giảm dần.'},
{q:'(Ôn Bài 1) BETWEEN 10 AND 20 có gồm giá trị 20 không?', o:['Có','Không','Tuỳ hệ quản trị','Chỉ gồm 10'], a:0, e:'BETWEEN gồm cả hai đầu mút.'}
],
questions:[
SQLQ('Đếm <b>tổng số người dùng</b> trong bảng users (1 giá trị).', `SELECT COUNT(*) FROM users;`,
 '<b>COUNT(*)</b> đếm mọi dòng: 8 người dùng.'),
SQLQ('Đếm số người dùng <b>có thông tin thành phố</b> (city không trống). 1 giá trị.', `SELECT COUNT(city) FROM users;`,
 '<b>COUNT(city)</b> bỏ qua NULL → 7 (Minh không được đếm). Khác với COUNT(*) = 8.'),
SQLQ('Tính <b>tổng quantity</b> của tất cả đơn hàng (1 giá trị).', `SELECT SUM(quantity) FROM orders;`,
 '<b>SUM(quantity)</b> cộng cả 14 đơn = 27.'),
SQLQ('Tính <b>giá trung bình</b> của các sản phẩm (1 giá trị).', `SELECT AVG(price) FROM products;`,
 '<b>AVG(price)</b> = 3.250.000 / 7 ≈ 464.285,71.'),
SQLQ('Lấy <b>giá thấp nhất</b> và <b>giá cao nhất</b> của sản phẩm (2 cột, 1 dòng).', `SELECT MIN(price), MAX(price) FROM products;`,
 'Có thể dùng nhiều hàm tổng hợp trong cùng SELECT: MIN = 100000, MAX = 1500000.'),
SQLQ('Đếm <b>số đơn theo từng status</b>. Trả về: status, số đơn.', `SELECT status, COUNT(*) FROM orders GROUP BY status;`,
 '<b>GROUP BY status</b> tạo 1 dòng cho mỗi trạng thái: completed 11, cancelled 2, pending 1.'),
SQLQ('Đếm <b>số người dùng theo từng thành phố</b>. Trả về: city, số người.', `SELECT city, COUNT(*) FROM users GROUP BY city;`,
 'Hà Nội 3, TP.HCM 2, Đà Nẵng 1, Cần Thơ 1 và nhóm NULL 1 (GROUP BY gom các NULL vào một nhóm).'),
SQLQ('Đếm <b>số sản phẩm trong từng category</b>. Trả về: category, số sản phẩm.', `SELECT category, COUNT(*) FROM products GROUP BY category;`,
 'Gia dụng 3, Thời trang 2, Điện tử 2.'),
SQLQ('Với các đơn <b>completed</b>, tính <b>tổng quantity theo từng product_id</b>. Trả về: product_id, tổng quantity.', `SELECT product_id, SUM(quantity) FROM orders WHERE status = 'completed' GROUP BY product_id;`,
 '<b>WHERE</b> lọc đơn hoàn thành trước, rồi <b>GROUP BY product_id</b> cộng theo sản phẩm. Áo thun (id 1) dẫn đầu với 10.'),
SQLQ('Tìm người dùng có <b>từ 3 đơn trở lên</b> (mọi trạng thái). Trả về: user_id, số đơn.', `SELECT user_id, COUNT(*) FROM orders GROUP BY user_id HAVING COUNT(*) >= 3;`,
 'Điều kiện trên kết quả đếm phải dùng <b>HAVING</b>, không dùng WHERE. Kết quả: user 1 và user 2, mỗi người 3 đơn.'),
SQLQ('Tính <b>giá trung bình theo từng category</b>. Trả về: category, giá trung bình.', `SELECT category, AVG(price) FROM products GROUP BY category;`,
 'Điện tử 400.000; Thời trang 275.000; Gia dụng ≈ 633.333,33.'),
SQLQ('Liệt kê các category có <b>giá trung bình lớn hơn 300000</b>. Trả về: category, giá trung bình.', `SELECT category, AVG(price) FROM products GROUP BY category HAVING AVG(price) > 300000;`,
 '<b>HAVING AVG(price) > 300000</b> lọc nhóm: Điện tử và Gia dụng. Thời trang (275.000) bị loại.'),
SQLQ('Đếm <b>số người dùng khác nhau đã từng đặt hàng</b> (1 giá trị).', `SELECT COUNT(DISTINCT user_id) FROM orders;`,
 '<b>COUNT(DISTINCT user_id)</b> đếm mỗi người một lần dù họ đặt nhiều đơn → 6.'),
SQLQ('Đếm <b>số đơn theo tháng</b>. Trả về: tháng dạng \'YYYY-MM\', số đơn (gợi ý: substr(order_date, 1, 7) hoặc strftime(\'%Y-%m\', order_date)).', `SELECT substr(order_date, 1, 7) AS month, COUNT(*) FROM orders GROUP BY month;`,
 'Cắt 7 ký tự đầu của ngày → \'2026-01\'. Tháng 1: 3 đơn, tháng 2: 4 đơn, tháng 3: 7 đơn.'),
SQLQ('Đếm số đơn theo status, sắp xếp <b>số đơn giảm dần</b>. Trả về: status, số đơn.', `SELECT status, COUNT(*) AS n FROM orders GROUP BY status ORDER BY n DESC;`,
 'Có thể ORDER BY theo alias hoặc theo COUNT(*). Thứ tự: completed 11 → cancelled 2 → pending 1.', {ordered:true}),
SQLQ('Tìm người dùng có <b>từ 2 đơn completed trở lên</b>. Trả về: user_id, số đơn completed.', `SELECT user_id, COUNT(*) FROM orders WHERE status = 'completed' GROUP BY user_id HAVING COUNT(*) >= 2;`,
 'WHERE lọc dòng completed, HAVING lọc nhóm ≥ 2: user 1 (3), user 2 (3), user 7 (2).'),
SQLQ('Tính <b>quantity trung bình mỗi đơn</b>, làm tròn <b>2 chữ số</b> (1 giá trị).', `SELECT ROUND(AVG(quantity), 2) FROM orders;`,
 '27 / 14 = 1,9285… → <b>ROUND(…, 2)</b> = 1.93.'),
SQLQ('Tìm <b>user_id mua nhiều quantity nhất</b> (mọi trạng thái). Trả về: user_id, tổng quantity (1 dòng).', `SELECT user_id, SUM(quantity) AS total_qty FROM orders GROUP BY user_id ORDER BY total_qty DESC LIMIT 1;`,
 'Nhóm theo user, cộng quantity, sắp giảm dần, lấy 1: user 2 với 7 sản phẩm.', {ordered:true}),
SQLQ('Tính <b>tổng quantity đã bán thành công</b> (completed) của sản phẩm có <b>product_id = 1</b> (1 giá trị).', `SELECT SUM(quantity) FROM orders WHERE product_id = 1 AND status = 'completed';`,
 'Đơn 1 (2) + đơn 6 (3) + đơn 12 (5) = 10.'),
SQLQ('Đếm số đơn theo <b>từng người dùng và từng status</b>. Trả về: user_id, status, số đơn.', `SELECT user_id, status, COUNT(*) FROM orders GROUP BY user_id, status;`,
 'GROUP BY nhiều cột: mỗi cặp (user_id, status) là một nhóm. Ví dụ user 3 có 1 completed và 1 cancelled.')
]},

/* ============================ M3 · BÀI 3 ============================ */
{
id:'m3l3', module:'m3', no:3,
title:'Kết nối nhiều bảng: INNER JOIN, LEFT JOIN, UNION',
summary:'Ghép users, orders, products để tính doanh thu, tìm khách chưa mua hàng.',
time:'35 phút', pins:M3_PINS,
sections:[
{ic:'🔗', h:'INNER JOIN: chỉ giữ dòng khớp ở cả hai bảng', html:`
${code(`SELECT o.order_id, u.name
FROM orders o
JOIN users u ON o.user_id = u.user_id;`)}
<ul>
<li><b>o</b>, <b>u</b> là bí danh (alias) bảng cho gọn. Viết <b>o.user_id</b> để chỉ rõ cột của bảng nào.</li>
<li><b>ON</b>: điều kiện ghép, thường là khoá chính = khoá ngoại.</li>
<li><b>JOIN</b> = <b>INNER JOIN</b>.</li>
</ul>`},
{ic:'⬅️', h:'LEFT JOIN: giữ toàn bộ bảng bên trái', html:`
${code(`SELECT u.name, o.order_id
FROM users u
LEFT JOIN orders o ON u.user_id = o.user_id;`)}
<p>Người dùng chưa có đơn vẫn xuất hiện, cột của orders là <b>NULL</b>. Mẹo tìm "khách chưa mua": thêm <code class="fx">WHERE o.order_id IS NULL</code>.</p>
<div class="note warn">⚠️ Điều kiện trên bảng bên phải đặt trong <b>ON</b> sẽ giữ lại dòng bên trái; đặt trong <b>WHERE</b> sẽ biến LEFT JOIN thành INNER JOIN.</div>`},
{ic:'💰', h:'Ghép 3 bảng để tính doanh thu', html:`
${code(`SELECT p.category, SUM(o.quantity * p.price) AS revenue
FROM orders o
JOIN products p ON o.product_id = p.product_id
WHERE o.status = 'completed'
GROUP BY p.category;`)}`},
{ic:'➕', h:'UNION & UNION ALL: nối kết quả theo chiều dọc', html:`
<ul>
<li><b>UNION</b>: nối 2 truy vấn có cùng số cột, <b>bỏ dòng trùng</b>.</li>
<li><b>UNION ALL</b>: giữ nguyên mọi dòng (nhanh hơn).</li>
</ul>`}
],
caseStudy:M3_CASE,
recap:[
{q:'(Ôn Bài 2) COUNT(*) và COUNT(city) khác nhau thế nào?', o:['Giống hệt','COUNT(city) bỏ qua dòng city là NULL','COUNT(*) bỏ qua NULL','COUNT(city) đếm thành phố khác nhau'], a:1, e:'COUNT(cột) không đếm NULL.'},
{q:'(Ôn Bài 2) Lọc nhóm có tổng doanh thu > 1 triệu dùng gì?', o:['WHERE','HAVING','ORDER BY','LIMIT'], a:1, e:'Lọc sau khi tổng hợp → HAVING.'},
{q:'(Ôn Bài 2) SELECT city, name, COUNT(*) FROM users GROUP BY city có vấn đề gì?', o:['Không có vấn đề gì, câu lệnh chạy đúng','name không nằm trong GROUP BY hay hàm tổng hợp','Thiếu LIMIT nên trả về quá nhiều dòng','COUNT phải viết thường thì mới chạy được'], a:1, e:'Cột không tổng hợp phải nằm trong GROUP BY.'},
{q:'(Ôn Bài 2) Đếm số khách khác nhau đã mua hàng:', o:['COUNT(user_id) trên bảng orders','COUNT(DISTINCT user_id)','SUM(DISTINCT user_id)','MAX(user_id) - MIN(user_id)'], a:1, e:'DISTINCT để mỗi khách chỉ đếm 1 lần.'},
{q:'(Ôn Bài 2) Thứ tự viết đúng là:', o:['SELECT, WHERE, FROM, GROUP BY, ORDER BY','SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY','SELECT, FROM, HAVING, WHERE, GROUP BY','FROM, SELECT, ORDER BY, WHERE, GROUP BY'], a:1, e:'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT.'}
],
questions:[
SQLQ('Ghép orders với users. Trả về: <b>order_id, name</b> của người đặt, cho mọi đơn.', `SELECT o.order_id, u.name FROM orders o JOIN users u ON o.user_id = u.user_id;`,
 '<b>JOIN users u ON o.user_id = u.user_id</b>: mỗi đơn tìm người dùng có cùng user_id. 14 dòng.'),
SQLQ('Trả về <b>order_id, product_name</b> cho mọi đơn hàng.', `SELECT o.order_id, p.product_name FROM orders o JOIN products p ON o.product_id = p.product_id;`,
 'Ghép theo khoá product_id giữa orders và products.'),
SQLQ('Với các đơn <b>completed</b>, trả về <b>order_id</b> và <b>doanh thu đơn</b> (quantity × price).', `SELECT o.order_id, o.quantity * p.price AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed';`,
 'Cần price từ products nên phải JOIN. Ví dụ đơn 1: 2 × 150000 = 300000.'),
SQLQ('Tính <b>tổng doanh thu</b> của tất cả đơn completed (1 giá trị).', `SELECT SUM(o.quantity * p.price) FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed';`,
 'SUM của biểu thức quantity × price sau khi JOIN và lọc: 7.500.000 đồng.'),
SQLQ('Tính <b>doanh thu completed theo category</b>. Trả về: category, doanh thu.', `SELECT p.category, SUM(o.quantity * p.price) FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.category;`,
 'JOIN + WHERE + GROUP BY: Gia dụng 3.600.000, Điện tử 2.000.000, Thời trang 1.900.000.'),
SQLQ('Tìm <b>name</b> của người dùng <b>chưa từng đặt đơn nào</b> (gợi ý: LEFT JOIN … IS NULL).', `SELECT u.name FROM users u LEFT JOIN orders o ON u.user_id = o.user_id WHERE o.order_id IS NULL;`,
 '<b>LEFT JOIN</b> giữ mọi user; ai không có đơn thì o.order_id là NULL → Khoa, Minh. Cũng làm được bằng NOT IN ở Bài 4.'),
SQLQ('Tìm <b>product_name</b> của sản phẩm <b>chưa từng được đặt</b>.', `SELECT p.product_name FROM products p LEFT JOIN orders o ON p.product_id = o.product_id WHERE o.order_id IS NULL;`,
 'Cùng kỹ thuật, bảng bên trái là products: Đèn bàn.'),
SQLQ('Đếm <b>số đơn của từng người dùng, kể cả người có 0 đơn</b>. Trả về: name, số đơn.', `SELECT u.name, COUNT(o.order_id) FROM users u LEFT JOIN orders o ON u.user_id = o.user_id GROUP BY u.user_id, u.name;`,
 'Dùng <b>COUNT(o.order_id)</b> (không phải COUNT(*)) để người không có đơn ra 0 thay vì 1. Khoa và Minh = 0.'),
SQLQ('Trả về <b>order_id, name, product_name</b> của các đơn mà người đặt ở <b>Hà Nội</b>.', `SELECT o.order_id, u.name, p.product_name FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE u.city = 'Hà Nội';`,
 'Nối 3 bảng bằng 2 lần JOIN rồi lọc theo city của users. 7 đơn của An, Dũng, Lan.'),
SQLQ('Tính <b>doanh thu completed theo thành phố</b> của người mua. Trả về: city, doanh thu.', `SELECT u.city, SUM(o.quantity * p.price) FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY u.city;`,
 'TP.HCM 3.850.000; Hà Nội 3.200.000; Đà Nẵng 450.000.'),
SQLQ('Dùng <b>UNION</b>: lấy danh sách <b>user_id</b> (không trùng) đã đặt <b>product_id = 1</b> hoặc <b>product_id = 3</b>.', `SELECT user_id FROM orders WHERE product_id = 1 UNION SELECT user_id FROM orders WHERE product_id = 3;`,
 '<b>UNION</b> nối 2 kết quả và bỏ trùng: 1, 2, 3, 4, 5 (user 1 mua cả hai nhưng chỉ xuất hiện 1 lần).'),
SQLQ('Như câu trước nhưng dùng <b>UNION ALL</b> (giữ cả dòng trùng). Trả về cột user_id.', `SELECT user_id FROM orders WHERE product_id = 1 UNION ALL SELECT user_id FROM orders WHERE product_id = 3;`,
 '<b>UNION ALL</b> giữ nguyên 6 dòng, user 1 xuất hiện 2 lần.'),
SQLQ('Lấy <b>tên (không trùng)</b> của người dùng đã từng đặt sản phẩm thuộc category <b>Điện tử</b> (mọi trạng thái).', `SELECT DISTINCT u.name FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE p.category = 'Điện tử';`,
 'JOIN 3 bảng + DISTINCT: An, Chi, Hà, Dũng.'),
SQLQ('Tìm <b>sản phẩm bán được nhiều quantity nhất</b> (đơn completed). Trả về: product_name, tổng quantity (1 dòng).', `SELECT p.product_name, SUM(o.quantity) AS qty FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.product_name ORDER BY qty DESC LIMIT 1;`,
 'Áo thun: 2 + 3 + 5 = 10 cái.', {ordered:true}),
SQLQ('Đếm <b>số đơn của từng sản phẩm, kể cả sản phẩm 0 đơn</b>. Trả về: product_name, số đơn.', `SELECT p.product_name, COUNT(o.order_id) FROM products p LEFT JOIN orders o ON p.product_id = o.product_id GROUP BY p.product_id, p.product_name;`,
 'LEFT JOIN từ products, đếm order_id: Đèn bàn = 0.'),
SQLQ('Tìm <b>name</b> và <b>tổng doanh thu completed</b> của người dùng có tổng <b>lớn hơn 1.000.000</b>.', `SELECT u.name, SUM(o.quantity * p.price) AS total FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY u.user_id, u.name HAVING total > 1000000;`,
 'JOIN + GROUP BY + HAVING: Bình 2.650.000, Lan 1.700.000, Hà 1.200.000, An 1.100.000.'),
SQLQ('Đếm <b>số đơn cancelled của từng người dùng, kể cả người có 0</b>. Trả về: name, số đơn huỷ. (Gợi ý: đặt điều kiện status trong ON)', `SELECT u.name, COUNT(o.order_id) FROM users u LEFT JOIN orders o ON u.user_id = o.user_id AND o.status = 'cancelled' GROUP BY u.user_id, u.name;`,
 'Đặt <b>AND o.status = \'cancelled\'</b> trong <b>ON</b> để vẫn giữ đủ 8 người. Nếu đặt trong WHERE, chỉ còn Chi và Dũng.'),
SQLQ('Tính <b>doanh thu completed theo tháng</b>. Trả về: tháng \'YYYY-MM\', doanh thu.', `SELECT substr(o.order_date, 1, 7) AS month, SUM(o.quantity * p.price) FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY month;`,
 '2026-01: 1.300.000; 2026-02: 2.350.000; 2026-03: 3.850.000. Doanh thu tăng đều qua các tháng.'),
SQLQ('Liệt kê <b>product_name (không trùng)</b> mà người dùng tên <b>Bình</b> đã đặt.', `SELECT DISTINCT p.product_name FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE u.name = 'Bình';`,
 'Bình (user 2) đặt Quần jean, Nồi chiên, Áo thun.'),
SQLQ('Liệt kê các đơn completed có doanh thu <b>lớn hơn 1.000.000</b>. Trả về: order_id, name, product_name, doanh thu.', `SELECT o.order_id, u.name, p.product_name, o.quantity * p.price AS revenue FROM orders o JOIN users u ON o.user_id = u.user_id JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' AND o.quantity * p.price > 1000000;`,
 'Đơn 4 (Bình, Nồi chiên, 1.500.000), đơn 8 (Hà, Tai nghe, 1.200.000), đơn 11 (Lan, Nồi chiên, 1.500.000).')
]},

/* ============================ M3 · BÀI 4 ============================ */
{
id:'m3l4', module:'m3', no:4,
title:'Truy vấn lồng, bảng tạm CTE & CASE WHEN',
summary:'Subquery, WITH (CTE), CASE WHEN, EXISTS, COALESCE: viết truy vấn nhiều bước như một DA chuyên nghiệp.',
time:'35 phút', pins:M3_PINS,
sections:[
{ic:'🪆', h:'Subquery: truy vấn bên trong truy vấn', html:`
${code(`-- Sản phẩm đắt hơn giá trung bình
SELECT product_name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- Người dùng đã từng đặt hàng
SELECT name FROM users
WHERE user_id IN (SELECT user_id FROM orders);`)}
<p>Subquery có thể nằm trong WHERE, trong FROM (bảng dẫn xuất) hoặc trong SELECT. <b>EXISTS (…)</b> kiểm tra subquery có trả về dòng nào không.</p>`},
{ic:'🧱', h:'CTE (WITH): đặt tên cho từng bước', html:`
${code(`WITH revenue AS (
  SELECT o.user_id, SUM(o.quantity * p.price) AS total
  FROM orders o JOIN products p ON o.product_id = p.product_id
  WHERE o.status = 'completed'
  GROUP BY o.user_id
)
SELECT user_id, total FROM revenue WHERE total > 1000000;`)}
<p>CTE giống "bảng tạm" chỉ sống trong câu lệnh, giúp chia bài toán khó thành các bước dễ đọc. Nhiều CTE: <code class="fx">WITH a AS (…), b AS (…)</code>.</p>`},
{ic:'🔀', h:'CASE WHEN: IF của SQL', html:`
${code(`SELECT product_name,
  CASE WHEN price >= 1000000 THEN 'Cao'
       WHEN price >= 300000  THEN 'Trung'
       ELSE 'Thấp' END AS tier
FROM products;`)}
<ul>
<li>Giống IFS ở Mô-đun 2: dừng ở điều kiện đúng <b>đầu tiên</b>, ELSE là "còn lại".</li>
<li>Đếm có điều kiện: <code class="fx">SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>.</li>
<li><code class="fx">COALESCE(city, 'Chưa rõ')</code>: thay NULL bằng giá trị khác.</li>
</ul>`}
],
caseStudy:M3_CASE,
recap:[
{q:'(Ôn Bài 3) LEFT JOIN users với orders, người chưa có đơn sẽ thế nào?', o:['Bị loại khỏi kết quả hoàn toàn','Vẫn xuất hiện, cột của orders là NULL','Báo lỗi vì không tìm thấy đơn','Bị nhân đôi thành 2 dòng trống'], a:1, e:'LEFT JOIN giữ toàn bộ bảng bên trái.'},
{q:'(Ôn Bài 3) INNER JOIN giữ lại những dòng nào?', o:['Mọi dòng của bảng bên trái','Chỉ dòng khớp ở cả hai bảng','Mọi dòng của cả hai bảng','Chỉ những dòng không khớp'], a:1, e:'INNER JOIN chỉ giữ dòng có điều kiện ON đúng.'},
{q:'(Ôn Bài 3) UNION khác UNION ALL ở điểm nào?', o:['UNION bỏ dòng trùng','UNION ALL bỏ dòng trùng','Không khác','UNION chỉ dùng cho số'], a:0, e:'UNION loại trùng, UNION ALL giữ tất cả.'},
{q:'(Ôn Bài 3) Trong "orders o", chữ o là gì?', o:['Một cột của bảng orders','Bí danh (alias) của bảng orders','Một hàm viết tắt','Điều kiện lọc theo cột o'], a:1, e:'o là alias để viết gọn o.user_id.'},
{q:'(Ôn Bài 3) Để đếm cả người có 0 đơn sau LEFT JOIN, nên dùng:', o:['COUNT(*) trên cả kết quả','COUNT(o.order_id)','SUM(*) theo từng người','MAX(order_id) mỗi nhóm'], a:1, e:'COUNT(o.order_id) bỏ qua NULL nên ra 0.'}
],
questions:[
SQLQ('Lấy <b>product_name, price</b> của sản phẩm có giá <b>cao hơn giá trung bình</b> của tất cả sản phẩm (dùng subquery).', `SELECT product_name, price FROM products WHERE price > (SELECT AVG(price) FROM products);`,
 'Subquery tính trung bình ≈ 464.286 rồi so sánh từng dòng: Tai nghe, Nồi chiên.'),
SQLQ('Lấy <b>name</b> của người dùng <b>đã từng đặt hàng</b> (dùng IN + subquery).', `SELECT name FROM users WHERE user_id IN (SELECT user_id FROM orders);`,
 'Subquery trả về danh sách user_id có trong orders: An, Bình, Chi, Dũng, Hà, Lan.'),
SQLQ('Lấy <b>name</b> của người dùng <b>chưa từng đặt hàng</b> (dùng NOT IN).', `SELECT name FROM users WHERE user_id NOT IN (SELECT user_id FROM orders);`,
 '<b>NOT IN</b>: Khoa, Minh. Lưu ý: nếu subquery có NULL thì NOT IN trả về rỗng, khi đó nên dùng NOT EXISTS.'),
SQLQ('Lấy <b>product_name</b> của sản phẩm <b>đắt nhất</b> (dùng subquery với MAX).', `SELECT product_name FROM products WHERE price = (SELECT MAX(price) FROM products);`,
 'Cách này trả về <b>tất cả</b> sản phẩm cùng giá cao nhất nếu bị trùng, an toàn hơn ORDER BY … LIMIT 1. Kết quả: Nồi chiên.'),
SQLQ('Phân hạng giá: <b>≥ 1.000.000 → \'Cao\'</b>, <b>≥ 300.000 → \'Trung\'</b>, còn lại <b>\'Thấp\'</b>. Trả về: product_name, hạng.', `SELECT product_name, CASE WHEN price >= 1000000 THEN 'Cao' WHEN price >= 300000 THEN 'Trung' ELSE 'Thấp' END AS tier FROM products;`,
 'CASE xét từ mốc cao xuống. Cao: Nồi chiên; Trung: Quần jean, Tai nghe, Đèn bàn; Thấp: Áo thun, Chuột, Bình nước.'),
SQLQ('Đếm <b>số sản phẩm theo từng hạng giá</b> ở câu trước. Trả về: hạng, số sản phẩm.', `SELECT CASE WHEN price >= 1000000 THEN 'Cao' WHEN price >= 300000 THEN 'Trung' ELSE 'Thấp' END AS tier, COUNT(*) FROM products GROUP BY tier;`,
 'GROUP BY theo alias của CASE: Thấp 3, Trung 3, Cao 1.'),
SQLQ('Hiển thị <b>order_id</b> và trạng thái tiếng Việt: completed → \'Hoàn thành\', cancelled → \'Đã huỷ\', còn lại → \'Đang xử lý\'.', `SELECT order_id, CASE status WHEN 'completed' THEN 'Hoàn thành' WHEN 'cancelled' THEN 'Đã huỷ' ELSE 'Đang xử lý' END FROM orders;`,
 'Dạng <b>CASE cột WHEN giá_trị THEN …</b> gọn khi so sánh bằng. Lưu ý gõ đúng dấu tiếng Việt: \'Đã huỷ\'.'),
SQLQ('Trong 1 dòng, đếm <b>số đơn completed</b> và <b>số đơn cancelled</b> (2 cột) bằng SUM(CASE…).', `SELECT SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END), SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) FROM orders;`,
 '"Đếm có điều kiện": CASE trả 1 nếu đúng, 0 nếu sai, rồi SUM. Kết quả 11 và 2. Kỹ thuật này giúp xoay dữ liệu như Pivot.'),
SQLQ('Dùng <b>CTE</b> tính tổng doanh thu completed mỗi user, rồi lấy những user có tổng <b>> 1.000.000</b>. Trả về: user_id, tổng.', `WITH revenue AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id) SELECT user_id, total FROM revenue WHERE total > 1000000;`,
 'Bước 1 (CTE revenue): tổng theo user. Bước 2: lọc bằng WHERE vì total giờ là cột bình thường. Kết quả user 1, 2, 5, 7.'),
SQLQ('Tìm user có tổng doanh thu completed <b>cao hơn mức trung bình của các user</b>. Trả về: user_id, tổng.', `WITH revenue AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id) SELECT user_id, total FROM revenue WHERE total > (SELECT AVG(total) FROM revenue);`,
 'CTE + subquery: trung bình = 7.500.000 / 6 = 1.250.000 → user 2 (2.650.000) và user 7 (1.700.000).'),
SQLQ('Tính <b>số đơn trung bình mỗi người đã đặt hàng</b>, làm tròn 2 chữ số (1 giá trị). Gợi ý: subquery trong FROM.', `SELECT ROUND(AVG(cnt), 2) FROM (SELECT user_id, COUNT(*) AS cnt FROM orders GROUP BY user_id);`,
 'Bảng dẫn xuất đếm đơn từng người, rồi lấy trung bình: 14 / 6 = 2.33.'),
SQLQ('Với mỗi sản phẩm, trả về <b>product_name</b> và <b>số đơn</b> của nó bằng <b>subquery trong SELECT</b> (kể cả 0).', `SELECT p.product_name, (SELECT COUNT(*) FROM orders o WHERE o.product_id = p.product_id) AS n FROM products p;`,
 'Subquery tương quan: chạy lại cho từng sản phẩm. Áo thun 3, Tai nghe 3, … Đèn bàn 0.'),
SQLQ('Dùng <b>EXISTS</b>: lấy <b>name</b> của người dùng có <b>ít nhất 1 đơn cancelled</b>.', `SELECT name FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.user_id AND o.status = 'cancelled');`,
 'EXISTS đúng khi subquery có ít nhất 1 dòng: Chi, Dũng.'),
SQLQ('Phân khúc khách theo tổng doanh thu completed: <b>≥ 2.000.000 \'VIP\'</b>, <b>≥ 1.000.000 \'Thân thiết\'</b>, còn lại <b>\'Thường\'</b>. Trả về: name, phân khúc (chỉ người đã có đơn completed).', `WITH revenue AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id) SELECT u.name, CASE WHEN r.total >= 2000000 THEN 'VIP' WHEN r.total >= 1000000 THEN 'Thân thiết' ELSE 'Thường' END FROM revenue r JOIN users u ON r.user_id = u.user_id;`,
 'CTE + JOIN + CASE: Bình VIP; An, Hà, Lan Thân thiết; Chi, Dũng Thường.'),
SQLQ('Đếm <b>số khách mỗi phân khúc</b> (VIP / Thân thiết / Thường như câu trước). Trả về: phân khúc, số khách.', `WITH revenue AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id), seg AS (SELECT CASE WHEN total >= 2000000 THEN 'VIP' WHEN total >= 1000000 THEN 'Thân thiết' ELSE 'Thường' END AS segment FROM revenue) SELECT segment, COUNT(*) FROM seg GROUP BY segment;`,
 'Hai CTE nối tiếp: revenue → seg → đếm. VIP 1, Thân thiết 3, Thường 2.'),
SQLQ('Tìm <b>tháng có doanh thu completed cao nhất</b>. Trả về: tháng \'YYYY-MM\', doanh thu (1 dòng).', `WITH m AS (SELECT substr(o.order_date, 1, 7) AS month, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY month) SELECT month, revenue FROM m ORDER BY revenue DESC LIMIT 1;`,
 'CTE tính doanh thu theo tháng rồi lấy tháng cao nhất: 2026-03 với 3.850.000.', {ordered:true}),
SQLQ('Tính <b>tỉ trọng % doanh thu completed của từng category</b> trên tổng, làm tròn 1 chữ số. Trả về: category, %.', `WITH c AS (SELECT p.category, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.category) SELECT category, ROUND(100.0 * revenue / (SELECT SUM(revenue) FROM c), 1) FROM c;`,
 'Nhân <b>100.0</b> (số thực) để tránh phép chia số nguyên ra 0. Gia dụng 48.0%, Điện tử 26.7%, Thời trang 25.3%.'),
SQLQ('Hiển thị <b>name</b> và <b>city</b>, nếu city trống thì hiện <b>\'Chưa rõ\'</b>.', `SELECT name, COALESCE(city, 'Chưa rõ') FROM users;`,
 '<b>COALESCE(a, b)</b> trả về giá trị không NULL đầu tiên. Minh → \'Chưa rõ\'.'),
SQLQ('Với mỗi user, lấy <b>đơn gần nhất</b> của họ. Trả về: user_id, order_id (dùng subquery so với MAX(order_date) của chính user đó).', `SELECT o.user_id, o.order_id FROM orders o WHERE o.order_date = (SELECT MAX(o2.order_date) FROM orders o2 WHERE o2.user_id = o.user_id);`,
 'Subquery tương quan tìm ngày lớn nhất theo từng user: (1,10), (2,12), (3,6), (4,13), (5,9), (7,14).'),
SQLQ('Tìm <b>name</b> của người có <b>đơn đầu tiên</b> nằm trong <b>tháng 1/2026</b>.', `WITH f AS (SELECT user_id, MIN(order_date) AS first_date FROM orders GROUP BY user_id) SELECT u.name FROM f JOIN users u ON f.user_id = u.user_id WHERE f.first_date < '2026-02-01';`,
 'CTE tìm ngày mua đầu tiên (MIN) của từng người → lọc tháng 1: An, Bình. Đây là nền tảng của phân tích cohort.')
]},

/* ============================ M3 · BÀI 5 ============================ */
{
id:'m3l5', module:'m3', no:5,
title:'Hàm cửa sổ: ROW_NUMBER, RANK, LAG/LEAD',
summary:'Xếp hạng, top N mỗi nhóm, luỹ kế, so sánh với kỳ trước mà không làm mất dòng.',
time:'40 phút', pins:M3_PINS,
sections:[
{ic:'🪟', h:'Window Function là gì?', html:`
<p>Hàm tổng hợp + GROUP BY <b>gộp</b> nhiều dòng thành 1. Hàm cửa sổ tính toán trên một "khung" dòng nhưng <b>vẫn giữ nguyên từng dòng</b>.</p>
${code(`ham() OVER (
  PARTITION BY cot_nhom    -- chia nhóm (tuỳ chọn)
  ORDER BY cot_sap_xep     -- thứ tự trong nhóm
)`)}`},
{ic:'🏅', h:'Xếp hạng: ROW_NUMBER, RANK, DENSE_RANK', html:`
<div class="tbl-wrap"><table>
<tr><th>Giá trị</th><th>ROW_NUMBER</th><th>RANK</th><th>DENSE_RANK</th></tr>
<tr><td>5</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>3</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td>3</td><td>3</td><td>2</td><td>2</td></tr>
<tr><td>1</td><td>4</td><td>4</td><td>3</td></tr>
</table></div>
<p>Top N mỗi nhóm: đánh số bằng <code class="fx">ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC)</code> trong CTE, rồi lọc <code class="fx">WHERE rn = 1</code>.</p>`},
{ic:'⏮️', h:'LAG, LEAD & luỹ kế', html:`
<ul>
<li><code class="fx">LAG(revenue) OVER (ORDER BY month)</code>: giá trị của dòng <b>trước</b> (kỳ trước) → tính tăng trưởng MoM.</li>
<li><code class="fx">LEAD(order_date) OVER (…)</code>: giá trị của dòng <b>sau</b>.</li>
<li><code class="fx">SUM(revenue) OVER (ORDER BY order_date)</code>: tổng <b>luỹ kế</b> (running total).</li>
<li><code class="fx">SUM(revenue) OVER ()</code>: tổng toàn bộ, dùng tính tỉ trọng mà không cần subquery.</li>
<li><code class="fx">FIRST_VALUE(x) OVER (PARTITION BY … ORDER BY …)</code>: giá trị đầu tiên trong nhóm.</li>
</ul>
<div class="note">💡 Hàm cửa sổ không dùng được trong WHERE. Muốn lọc theo kết quả (như rn = 1) thì bọc trong CTE trước.</div>`}
],
caseStudy:M3_CASE,
recap:[
{q:'(Ôn Bài 4) CTE được khai báo bằng từ khoá nào?', o:['WITH','TEMP','VIEW','DECLARE'], a:0, e:'WITH ten AS (…).'},
{q:"(Ôn Bài 4) CASE WHEN price >= 1000000 THEN 'Cao' ELSE 'Thấp' END với price = 1000000 trả về?", o:["'Thấp'","'Cao'",'NULL','Lỗi'], a:1, e:'1000000 >= 1000000 đúng → Cao.'},
{q:'(Ôn Bài 4) COALESCE(city, \'Chưa rõ\') khi city là NULL trả về?', o:['NULL',"'Chưa rõ'",'0','Lỗi'], a:1, e:'COALESCE trả giá trị không NULL đầu tiên.'},
{q:'(Ôn Bài 4) Vì sao viết 100.0 * a / b thay vì 100 * a / b?', o:['Cho đẹp và dễ đọc hơn khi in kết quả','Tránh phép chia số nguyên làm mất phần thập phân','Bắt buộc khi dùng trong CASE WHEN để tính tỉ lệ','Để SQL tự làm tròn đến 1 chữ số sau dấu phẩy'], a:1, e:'Số thực 100.0 buộc phép chia là chia số thực.'},
{q:'(Ôn Bài 4) EXISTS (subquery) đúng khi nào?', o:['Subquery trả về ít nhất 1 dòng','Subquery trả về giá trị NULL','Luôn đúng với mọi subquery','Subquery chạy bị lỗi cú pháp'], a:0, e:'EXISTS chỉ quan tâm có dòng hay không.'}
],
questions:[
SQLQ('Đánh số thứ tự sản phẩm theo <b>giá giảm dần</b>. Trả về: product_name, price, số thứ tự (ROW_NUMBER).', `SELECT product_name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS rn FROM products;`,
 '<b>ROW_NUMBER() OVER (ORDER BY price DESC)</b>: Nồi chiên 1, Tai nghe 2, Quần jean 3, … Bình nước 7. Không gộp dòng như GROUP BY.'),
SQLQ('Xếp hạng giá <b>trong từng category</b> (đắt nhất = 1) bằng RANK. Trả về: category, product_name, hạng.', `SELECT category, product_name, RANK() OVER (PARTITION BY category ORDER BY price DESC) AS rnk FROM products;`,
 '<b>PARTITION BY category</b> đánh hạng lại từ 1 trong mỗi nhóm.'),
SQLQ('Lấy <b>sản phẩm đắt nhất của mỗi category</b>. Trả về: category, product_name.', `WITH r AS (SELECT category, product_name, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) SELECT category, product_name FROM r WHERE rn = 1;`,
 'Mẫu "Top 1 mỗi nhóm": đánh số trong CTE rồi lọc rn = 1. Thời trang: Quần jean; Điện tử: Tai nghe; Gia dụng: Nồi chiên.'),
SQLQ('Xếp hạng đơn theo <b>quantity giảm dần</b> bằng <b>RANK</b>. Trả về: order_id, quantity, hạng.', `SELECT order_id, quantity, RANK() OVER (ORDER BY quantity DESC) AS rnk FROM orders;`,
 'RANK để trùng hạng và nhảy cóc: 4 đơn quantity 2 cùng hạng 4, các đơn quantity 1 nhảy lên hạng 8.'),
SQLQ('Như câu trước nhưng dùng <b>DENSE_RANK</b>. Trả về: order_id, quantity, hạng.', `SELECT order_id, quantity, DENSE_RANK() OVER (ORDER BY quantity DESC) AS rnk FROM orders;`,
 'DENSE_RANK không nhảy cóc: quantity 1 nhận hạng 5.'),
SQLQ('Với các đơn completed, tính <b>doanh thu luỹ kế theo ngày</b>. Trả về: order_id, order_date, doanh thu luỹ kế.', `SELECT o.order_id, o.order_date, SUM(o.quantity * p.price) OVER (ORDER BY o.order_date) AS running FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed';`,
 '<b>SUM(…) OVER (ORDER BY order_date)</b> cộng dồn từ đầu đến dòng hiện tại. Dòng cuối (28/3) = 7.500.000.'),
SQLQ('Doanh thu completed theo tháng kèm <b>doanh thu tháng trước</b>. Trả về: tháng, doanh thu, doanh thu tháng trước (LAG).', `WITH m AS (SELECT substr(o.order_date, 1, 7) AS month, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY month) SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) FROM m;`,
 'LAG lấy giá trị dòng trước: tháng 1 không có tháng trước → NULL; tháng 2 → 1.300.000; tháng 3 → 2.350.000.'),
SQLQ('Tính <b>mức tăng tuyệt đối</b> doanh thu so với tháng trước. Trả về: tháng, chênh lệch (revenue − LAG(revenue)).', `WITH m AS (SELECT substr(o.order_date, 1, 7) AS month, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY month) SELECT month, revenue - LAG(revenue) OVER (ORDER BY month) FROM m;`,
 'Tháng 2: +1.050.000; tháng 3: +1.500.000; tháng 1: NULL.'),
SQLQ('Với mỗi đơn, lấy <b>ngày đặt đơn kế tiếp của cùng user</b>. Trả về: user_id, order_id, order_date, ngày đơn kế tiếp (LEAD).', `SELECT user_id, order_id, order_date, LEAD(order_date) OVER (PARTITION BY user_id ORDER BY order_date) FROM orders;`,
 '<b>LEAD</b> nhìn về dòng sau trong cùng user. Đơn cuối của mỗi người → NULL.'),
SQLQ('Lấy <b>đơn đầu tiên của mỗi user</b> bằng ROW_NUMBER. Trả về: user_id, order_id.', `WITH r AS (SELECT user_id, order_id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date) AS rn FROM orders) SELECT user_id, order_id FROM r WHERE rn = 1;`,
 'Đơn đầu tiên: user 1 → 1, 2 → 3, 3 → 5, 4 → 7, 5 → 8, 7 → 11.'),
SQLQ('Bên cạnh mỗi đơn, hiện <b>tổng số đơn của user đó</b>. Trả về: order_id, user_id, số đơn của user (COUNT OVER).', `SELECT order_id, user_id, COUNT(*) OVER (PARTITION BY user_id) FROM orders;`,
 'COUNT(*) OVER (PARTITION BY user_id) giữ nguyên 14 dòng nhưng mỗi dòng biết user có bao nhiêu đơn.'),
SQLQ('Tỉ trọng % doanh thu completed của mỗi category, dùng <b>SUM() OVER ()</b>, làm tròn 1 chữ số. Trả về: category, %.', `WITH c AS (SELECT p.category, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY p.category) SELECT category, ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) FROM c;`,
 '<b>OVER ()</b> rỗng = cửa sổ là toàn bộ bảng. Kết quả giống Bài 4 nhưng gọn hơn.'),
SQLQ('Với các đơn của <b>user_id = 1</b>, tính <b>số ngày kể từ đơn trước</b>. Trả về: order_id, số ngày (gợi ý: julianday(order_date) − julianday(LAG(order_date) …)).', `SELECT order_id, julianday(order_date) - julianday(LAG(order_date) OVER (ORDER BY order_date)) FROM orders WHERE user_id = 1;`,
 'Đơn 1: NULL; đơn 2: 15 ngày; đơn 10: 47 ngày. Khoảng cách giữa các lần mua là chỉ số quan trọng để dự đoán khách rời bỏ.'),
SQLQ('Xếp hạng người dùng theo <b>tổng doanh thu completed</b> (cao nhất = 1). Trả về: name, tổng, hạng (RANK).', `WITH r AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id) SELECT u.name, r.total, RANK() OVER (ORDER BY r.total DESC) FROM r JOIN users u ON r.user_id = u.user_id;`,
 'Bình 1, Lan 2, Hà 3, An 4, Chi 5, Dũng 6.'),
SQLQ('Số đơn theo tháng và <b>số đơn luỹ kế</b>. Trả về: tháng, số đơn, luỹ kế.', `SELECT substr(order_date, 1, 7) AS month, COUNT(*), SUM(COUNT(*)) OVER (ORDER BY substr(order_date, 1, 7)) FROM orders GROUP BY month;`,
 'Hàm cửa sổ chạy <b>sau</b> GROUP BY nên lồng được SUM(COUNT(*)) OVER. 3 → 7 → 14.'),
SQLQ('Với mỗi sản phẩm, hiện <b>tên sản phẩm rẻ nhất cùng category</b>. Trả về: product_name, category, sản phẩm rẻ nhất (FIRST_VALUE).', `SELECT product_name, category, FIRST_VALUE(product_name) OVER (PARTITION BY category ORDER BY price) FROM products;`,
 'FIRST_VALUE lấy dòng đầu sau khi sắp theo giá tăng: Thời trang → Áo thun; Điện tử → Chuột; Gia dụng → Bình nước.'),
SQLQ('So sánh giá mỗi sản phẩm với <b>giá trung bình category của nó</b>. Trả về: product_name, price − giá TB category.', `SELECT product_name, price - AVG(price) OVER (PARTITION BY category) FROM products;`,
 'AVG(…) OVER (PARTITION BY category) không gộp dòng nên trừ trực tiếp được. Ví dụ Tai nghe: 600.000 − 400.000 = +200.000.'),
SQLQ('Lấy <b>đơn gần nhất của mỗi user</b> bằng ROW_NUMBER (sắp ngày giảm dần). Trả về: user_id, order_id.', `WITH r AS (SELECT user_id, order_id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date DESC) AS rn FROM orders) SELECT user_id, order_id FROM r WHERE rn = 1;`,
 'Cùng bài toán ở Bài 4 nhưng gọn hơn và nhanh hơn subquery tương quan: (1,10), (2,12), (3,6), (4,13), (5,9), (7,14).'),
SQLQ('Lấy <b>top 3 người dùng</b> theo tổng doanh thu completed (dùng DENSE_RANK ≤ 3). Trả về: name, tổng.', `WITH r AS (SELECT o.user_id, SUM(o.quantity * p.price) AS total FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY o.user_id), k AS (SELECT user_id, total, DENSE_RANK() OVER (ORDER BY total DESC) AS dr FROM r) SELECT u.name, k.total FROM k JOIN users u ON k.user_id = u.user_id WHERE dr <= 3;`,
 'DENSE_RANK an toàn khi có đồng hạng. Top 3: Bình, Lan, Hà.'),
SQLQ('Tính <b>% tăng trưởng doanh thu so với tháng trước</b> (MoM), làm tròn 1 chữ số. Trả về: tháng, % tăng trưởng.', `WITH m AS (SELECT substr(o.order_date, 1, 7) AS month, SUM(o.quantity * p.price) AS revenue FROM orders o JOIN products p ON o.product_id = p.product_id WHERE o.status = 'completed' GROUP BY month) SELECT month, ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) FROM m;`,
 'MoM = (tháng này − tháng trước) / tháng trước. Tháng 2: +80.8%; tháng 3: +63.8%. Tốc độ tăng đang chậm lại, đáng để sếp chú ý.')
]}
);
/* =========================================================
   NỘI DUNG HỌC – Mô-đun 4: Trực quan hoá & Kể chuyện bằng dữ liệu
   VIZ: thư viện biểu đồ minh hoạ. Mỗi câu hỏi có q.viz → biểu đồ được
   ghim ở nửa trên màn hình làm bài. cfg() trả về cấu hình Chart.js;
   html dùng cho bản đồ nhiệt (heatmap) và thẻ KPI.
   ========================================================= */
const C4 = {teal:'#2dd4bf', sky:'#38bdf8', amber:'#f59e0b', rose:'#f43f5e', violet:'#a78bfa', lime:'#a3e635', pink:'#f472b6',
  gray:'rgba(148,160,191,.45)', grayL:'rgba(148,160,191,.35)'};
const vn = v => Number(v).toLocaleString('vi-VN');
const MONTHS = n => Array.from({length:n}, (_,i) => 'Tháng ' + (i+1));
function heatHTML(rows, cols, m, opt={}){
  const all = m.flat(), mx = Math.max(...all), mn = Math.min(...all);
  const rgb = opt.rgb || '244,63,94';
  return `<div class="tbl-wrap"><table class="xl heat"><tr><th>${opt.corner||''}</th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${
    rows.map((r,i)=>`<tr><th>${r}</th>${m[i].map(v=>{ const a = .08 + .82*(v-mn)/((mx-mn)||1);
      return `<td class="num" style="background:rgba(${rgb},${a.toFixed(2)});color:${a>.55?'#fff':'#e2e8f0'};font-weight:${a>.7?800:500}">${opt.f?opt.f(v):vn(v)}</td>`;}).join('')}</tr>`).join('')}</table></div>${opt.legend?`<p class="small muted" style="margin:4px 0 0">${opt.legend}</p>`:''}`;
}
function kpiHTML(cards){
  return `<div class="kpis">${cards.map(c=>`<div class="kpi ${c.tone||''}"><div class="kpi-l">${c.l}</div><div class="kpi-v">${c.v}</div><div class="kpi-d">${c.d}</div>${c.t?`<div class="kpi-t">${c.t}</div>`:''}</div>`).join('')}</div>`;
}
const yMoney = unit => ({beginAtZero:true, ticks:{callback:v=>vn(v)}, title:{display:!!unit, text:unit}});

const VIZ = {
/* ---------- Bài 1 ---------- */
a1_bar:{t:'Doanh thu theo kênh bán, tháng 9/2025 (triệu đồng)', cfg:()=>({type:'bar',
  data:{labels:['Sàn TMĐT A','Website','Mạng xã hội','Sàn TMĐT B','Cửa hàng'], datasets:[{label:'Doanh thu', data:[820,540,310,260,190], backgroundColor:C4.teal, borderRadius:6}]},
  options:{indexAxis:'y', plugins:{legend:{display:false}}, scales:{x:yMoney('triệu đồng')}}})},
a1_line:{t:'Doanh thu theo tháng, năm 2025 (triệu đồng)', cfg:()=>({type:'line',
  data:{labels:['1','2','3','4','5','6','7','8','9','10','11','12'], datasets:[{label:'Doanh thu', data:[620,380,510,540,580,600,590,640,700,760,980,1150], borderColor:C4.sky, backgroundColor:'rgba(56,189,248,.15)', fill:true, tension:.3, pointRadius:3}]},
  options:{plugins:{legend:{display:false}}, scales:{x:{title:{display:true,text:'Tháng'}}, y:yMoney('triệu đồng')}}})},
a1_pie:{t:'Tỉ trọng đơn hàng theo cách thanh toán (%)', cfg:()=>({type:'doughnut',
  data:{labels:['COD (trả tiền khi nhận) 45%','Ví điện tử 30%','Thẻ 15%','Chuyển khoản 10%'], datasets:[{data:[45,30,15,10], backgroundColor:[C4.teal,C4.sky,C4.violet,C4.amber], borderColor:'#0b1020', borderWidth:2}]},
  options:{plugins:{legend:{position:'right'}}, cutout:'55%'}})},
a1_pie_bad:{t:'Tỉ trọng doanh thu theo 9 danh mục (%)', cfg:()=>({type:'pie',
  data:{labels:['Thời trang','Điện tử','Gia dụng','Mỹ phẩm','Mẹ & bé','Sách','Thể thao','Thực phẩm','Đồ chơi'], datasets:[{data:[12,11,11,10,10,12,11,12,11],
    backgroundColor:[C4.teal,C4.sky,C4.violet,C4.amber,C4.rose,C4.lime,C4.pink,'#fb923c','#818cf8'], borderColor:'#0b1020', borderWidth:1}]},
  options:{plugins:{legend:{position:'right', labels:{font:{size:10}}}}}})},
a1_scatter:{t:'Thời gian giao hàng và điểm đánh giá của khách (mỗi chấm = 1 đơn)', cfg:()=>{
  const p=[[1,4.8],[1.5,4.7],[2,4.6],[2,4.4],[2.5,4.5],[3,4.2],[3,4.0],[3.5,3.9],[4,3.6],[4,3.8],[4.5,3.4],[5,3.1],[5,3.3],[5.5,2.9],[6,2.7],[6.5,2.6],[7,2.3]];
  return {type:'scatter', data:{datasets:[
    {label:'Đơn hàng', data:p.map(([x,y])=>({x,y})), backgroundColor:C4.teal, pointRadius:5},
    {label:'Đơn bất thường', data:[{x:2,y:1.5}], backgroundColor:C4.rose, pointRadius:7}]},
  options:{scales:{x:{title:{display:true,text:'Số ngày giao hàng'}, min:0, max:8}, y:{title:{display:true,text:'Điểm đánh giá (sao)'}, min:1, max:5}}}};}},
a1_heat:{t:'Bản đồ nhiệt: số đơn trung bình theo ngày và khung giờ', html:heatHTML(['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'],['0–6h','6–12h','12–18h','18–24h'],
  [[40,310,420,690],[35,290,400,650],[38,300,410,700],[42,320,430,720],[50,340,480,910],[85,420,620,1150],[90,460,650,1080]], {corner:'Ngày \\ Giờ', legend:'Ô càng đậm = càng nhiều đơn.'})},
a1_line_bad:{t:'Số đơn theo thành phố (vẽ bằng biểu đồ đường)', cfg:()=>({type:'line',
  data:{labels:['Hà Nội','Hải Phòng','Đà Nẵng','Cần Thơ','TP.HCM'], datasets:[{label:'Số đơn', data:[320,90,140,70,410], borderColor:C4.amber, tension:.3, pointRadius:4}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}})},
a1_stack:{t:'Tỉ trọng doanh thu theo kênh: 2024 và 2025 (cột chồng 100%)', cfg:()=>({type:'bar',
  data:{labels:['2024','2025'], datasets:[
    {label:'Sàn TMĐT A', data:[40,38], backgroundColor:C4.teal},{label:'Website', data:[25,24], backgroundColor:C4.sky},
    {label:'Mạng xã hội', data:[20,14], backgroundColor:C4.violet},{label:'Sàn TMĐT B', data:[5,14], backgroundColor:C4.rose},
    {label:'Cửa hàng', data:[10,10], backgroundColor:C4.amber}]},
  options:{indexAxis:'y', plugins:{tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${c.raw}%`}}}, scales:{x:{stacked:true, max:100, ticks:{callback:v=>v+'%'}}, y:{stacked:true}}}})},

/* ---------- Bài 2 ---------- */
b2_junk:{t:'Doanh thu theo chi nhánh (bản NHIỀU NHIỄU)', cfg:()=>({type:'bar',
  data:{labels:['Hà Nội','Đà Nẵng','TP.HCM','Hải Phòng','Cần Thơ'], datasets:[{label:'Doanh thu chi nhánh (triệu đồng)', data:[1250,520,1480,860,760],
    backgroundColor:[C4.rose,C4.amber,C4.lime,C4.sky,C4.violet], borderColor:'#fff', borderWidth:3}]},
  options:{plugins:{legend:{display:true, position:'bottom'}}, scales:{x:{grid:{color:'rgba(255,255,255,.35)', lineWidth:2}},
    y:{beginAtZero:true, grid:{color:'rgba(255,255,255,.35)', lineWidth:2}, ticks:{stepSize:100, callback:v=>vn(v)+',00'}}}}})},
b2_clean:{t:'Đà Nẵng là chi nhánh duy nhất dưới mục tiêu 700 triệu', cfg:()=>({type:'bar',
  data:{labels:['TP.HCM · 1.480','Hà Nội · 1.250','Hải Phòng · 860','Cần Thơ · 760','Đà Nẵng · 520'], datasets:[
    {label:'Doanh thu (triệu đồng)', data:[1480,1250,860,760,520], backgroundColor:[C4.gray,C4.gray,C4.gray,C4.gray,C4.rose], borderRadius:5}]},
  options:{indexAxis:'y', plugins:{legend:{display:false}}, scales:{x:{beginAtZero:true, grid:{display:false}, ticks:{callback:v=>vn(v)}}, y:{grid:{display:false}}}}})},
b2_rainbow:{t:'Doanh thu theo kênh, tháng 4–9 (triệu đồng)', cfg:()=>({type:'line',
  data:{labels:['Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9'], datasets:[
    {label:'Sàn TMĐT A', data:[800,810,790,820,815,830], borderColor:C4.teal},{label:'Website', data:[520,530,535,540,545,540], borderColor:C4.sky},
    {label:'Mạng xã hội', data:[330,320,315,310,305,300], borderColor:C4.violet},{label:'Sàn TMĐT B', data:[90,130,170,210,240,260], borderColor:C4.rose},
    {label:'Cửa hàng', data:[200,195,190,190,185,190], borderColor:C4.amber},{label:'Ứng dụng chat', data:[40,45,42,48,50,47], borderColor:C4.lime}].map(d=>Object.assign(d,{tension:.3, pointRadius:3}))},
  options:{plugins:{legend:{position:'bottom', labels:{font:{size:10}}}}, scales:{y:yMoney()}}})},
b2_focus:{t:'Sàn TMĐT B tăng gần gấp 3 trong 6 tháng, các kênh khác đi ngang', cfg:()=>({type:'line',
  data:{labels:['Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9'], datasets:[
    {label:'Sàn TMĐT B', data:[90,130,170,210,240,260], borderColor:C4.rose, borderWidth:4, pointRadius:4, tension:.3},
    ...[['Sàn TMĐT A',[800,810,790,820,815,830]],['Website',[520,530,535,540,545,540]],['Mạng xã hội',[330,320,315,310,305,300]],['Cửa hàng',[200,195,190,190,185,190]],['Ứng dụng chat',[40,45,42,48,50,47]]]
      .map(([l,d])=>({label:l, data:d, borderColor:C4.grayL, borderWidth:1.5, pointRadius:0, tension:.3}))]},
  options:{plugins:{legend:{display:false}}, scales:{y:yMoney('triệu đồng')}}})},
b2_kpi:{t:'Hàng thẻ KPI đầu dashboard tháng 9', html:kpiHTML([
  {l:'Doanh thu', v:'7,5 tỷ', d:'▲ 12% so với tháng trước', tone:'up'},
  {l:'Số đơn', v:'18.400', d:'▼ 3% so với tháng trước', tone:'warn'},
  {l:'AOV (giá trị TB mỗi đơn)', v:'408 nghìn', d:'▲ 15% so với tháng trước', tone:'up'},
  {l:'Tỉ lệ hoàn hàng', v:'6,2%', d:'▲ 1,1 điểm %', t:'Mục tiêu ≤ 5%', tone:'bad'}])},
b2_semantic:{t:'Tỉ lệ hoàn hàng theo kho (%)', cfg:()=>({type:'bar',
  data:{labels:['Kho Bắc','Kho Trung','Kho Nam'], datasets:[{label:'Tỉ lệ hoàn (%)', data:[3.2,3.8,7.9], backgroundColor:['#ef4444','#f59e0b','#22c55e'], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true, ticks:{callback:v=>v+'%'}}}}})},

/* ---------- Bài 3 ---------- */
c3_trunc:{t:'Tỉ lệ giao đúng hạn theo kho (%) · trục Y bắt đầu từ 96,8', cfg:()=>({type:'bar',
  data:{labels:['Kho A','Kho B'], datasets:[{label:'Giao đúng hạn (%)', data:[97.1,98.4], backgroundColor:[C4.gray,C4.teal], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{min:96.8, max:98.6, ticks:{callback:v=>v+'%'}}}}})},
c3_full:{t:'Cùng số liệu, trục Y bắt đầu từ 0', cfg:()=>({type:'bar',
  data:{labels:['Kho A','Kho B'], datasets:[{label:'Giao đúng hạn (%)', data:[97.1,98.4], backgroundColor:[C4.gray,C4.teal], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{min:0, max:100, ticks:{callback:v=>v+'%'}}}}})},
c3_cherry_short:{t:'Báo cáo gửi sếp: "Doanh thu tăng mạnh!" (tháng 4–6, triệu đồng)', cfg:()=>({type:'line',
  data:{labels:['Tháng 4','Tháng 5','Tháng 6'], datasets:[{label:'Doanh thu', data:[410,445,480], borderColor:C4.teal, backgroundColor:'rgba(45,212,191,.15)', fill:true, tension:.3, pointRadius:4}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{min:400, ticks:{callback:v=>vn(v)}}}}})},
c3_cherry_full:{t:'Toàn bộ năm 2025 (triệu đồng)', cfg:()=>({type:'line',
  data:{labels:MONTHS(12).map(s=>s.replace('Tháng ','')), datasets:[{label:'Doanh thu', data:[720,690,640,410,445,480,470,440,420,400,390,370],
    borderColor:C4.sky, tension:.3, pointRadius:3, pointBackgroundColor:(c)=>[3,4,5].includes(c.dataIndex)?C4.teal:C4.sky, pointRadius:(c)=>[3,4,5].includes(c.dataIndex)?6:3}]},
  options:{plugins:{legend:{display:false}}, scales:{x:{title:{display:true,text:'Tháng'}}, y:yMoney('triệu đồng')}}})},
c3_dual:{t:'Chi phí quảng cáo và doanh thu (2 trục Y khác nhau)', cfg:()=>({type:'line',
  data:{labels:['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6'], datasets:[
    {label:'Chi phí QC (trục trái, triệu)', data:[100,120,140,160,180,200], borderColor:C4.amber, yAxisID:'y', tension:.3},
    {label:'Doanh thu (trục phải, triệu)', data:[900,930,950,960,970,980], borderColor:C4.teal, yAxisID:'y1', tension:.3}]},
  options:{plugins:{legend:{position:'bottom'}}, scales:{y:{position:'left', min:80, max:220}, y1:{position:'right', min:890, max:990, grid:{drawOnChartArea:false}}}}})},
c3_spur:{t:'Doanh số quạt máy và số ly trà sữa bán ra theo tháng (nghìn)', cfg:()=>({type:'line',
  data:{labels:MONTHS(12).map(s=>s.replace('Tháng ','')), datasets:[
    {label:'Quạt máy (nghìn cái)', data:[12,14,22,35,48,55,52,47,33,22,15,12], borderColor:C4.sky, tension:.3},
    {label:'Trà sữa (nghìn ly)', data:[30,32,40,52,63,70,68,64,50,40,33,31], borderColor:C4.pink, tension:.3}]},
  options:{plugins:{legend:{position:'bottom'}}, scales:{x:{title:{display:true,text:'Tháng'}}, y:{beginAtZero:true}}}})},
c3_bubble:{t:'Doanh thu 2024 = 2 tỷ, 2025 = 4 tỷ (vẽ bằng hình tròn)', cfg:()=>({type:'bubble',
  data:{datasets:[{label:'2024: 2 tỷ', data:[{x:1,y:1,r:22}], backgroundColor:'rgba(148,160,191,.6)'},{label:'2025: 4 tỷ', data:[{x:3,y:1,r:44}], backgroundColor:'rgba(45,212,191,.7)'}]},
  options:{plugins:{legend:{position:'bottom'}, tooltip:{enabled:false}}, scales:{x:{display:false, min:0, max:4.2}, y:{display:false, min:0, max:2}}}})},
c3_cum:{t:'Tổng số người dùng LUỸ KẾ của ứng dụng', cfg:()=>({type:'line',
  data:{labels:['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8'], datasets:[{label:'Người dùng luỹ kế', data:[5000,9600,13700,17300,20400,23000,25200,27000], borderColor:C4.teal, backgroundColor:'rgba(45,212,191,.15)', fill:true, tension:.3}]},
  options:{plugins:{legend:{display:false}}, scales:{y:yMoney('người')}}})},
c3_pct:{t:'Tăng trưởng số đơn quý 3 so với quý 2 (%)', cfg:()=>({type:'bar',
  data:{labels:['Ứng dụng chat','Sàn TMĐT B','Website','Sàn TMĐT A'], datasets:[{label:'Tăng trưởng (%)', data:[300,45,12,10], backgroundColor:[C4.rose,C4.gray,C4.gray,C4.gray], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true, ticks:{callback:v=>v+'%'}}}}})},
c3_multi:{t:'Khảo sát "Vì sao bạn mua ở ShopVui?" (được chọn nhiều đáp án)', cfg:()=>({type:'pie',
  data:{labels:['Giá rẻ 55%','Giao nhanh 45%','Miễn phí giao hàng 30%'], datasets:[{data:[55,45,30], backgroundColor:[C4.teal,C4.sky,C4.amber], borderColor:'#0b1020', borderWidth:2}]},
  options:{plugins:{legend:{position:'right'}}}})},
c3_small:{t:'Điểm đánh giá trung bình theo sản phẩm (số lượt đánh giá)', cfg:()=>({type:'bar',
  data:{labels:['SP A (2 lượt)','SP B (850 lượt)','SP C (1.200 lượt)'], datasets:[{label:'Điểm TB', data:[5.0,4.6,4.4], backgroundColor:[C4.amber,C4.teal,C4.sky], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{min:0, max:5}}}})},

/* ---------- Bài 4 ---------- */
d4_ret:{t:'Tỉ lệ khách quay lại mua theo tháng, 2025 (%)', cfg:()=>({type:'line',
  data:{labels:MONTHS(12).map(s=>s.replace('Tháng ','')), datasets:[
    {label:'Tỉ lệ quay lại (%)', data:[42,43,41,42,41,42,37,34,32,31,31,31], borderColor:C4.sky, tension:.25, pointRadius:3},
    {label:'Mốc: đổi đơn vị vận chuyển (cuối tháng 6)', data:[null,null,null,null,null,42,null,null,null,null,null,null], borderColor:C4.rose, backgroundColor:C4.rose, pointRadius:9, pointStyle:'triangle', showLine:false}]},
  options:{plugins:{legend:{position:'bottom', labels:{font:{size:10}}}}, scales:{x:{title:{display:true,text:'Tháng'}}, y:{min:0, max:50, ticks:{callback:v=>v+'%'}}}}})},
d4_ship:{t:'Số ngày giao hàng trung bình theo tháng, 2025', cfg:()=>({type:'bar',
  data:{labels:MONTHS(12).map(s=>s.replace('Tháng ','')), datasets:[{label:'Ngày giao TB', data:[2.1,2.0,2.2,2.1,2.1,2.1,3.4,3.7,3.8,3.8,3.9,3.8],
    backgroundColor:(c)=>c.dataIndex>=6?C4.rose:C4.gray, borderRadius:4}]},
  options:{plugins:{legend:{display:false}}, scales:{x:{title:{display:true,text:'Tháng'}}, y:{beginAtZero:true, title:{display:true,text:'ngày'}}}}})},
d4_seg:{t:'Tỉ lệ khách quay lại theo thời gian giao đơn đầu tiên (%)', cfg:()=>({type:'bar',
  data:{labels:['≤ 2 ngày','3 ngày','4 ngày','≥ 5 ngày'], datasets:[{label:'Quay lại (%)', data:[48,41,27,18], backgroundColor:[C4.gray,C4.gray,C4.rose,C4.rose], borderRadius:6}]},
  options:{plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true, max:60, ticks:{callback:v=>v+'%'}}}}})},
d4_wf:{t:'Vì sao doanh thu giảm từ 5,0 tỷ (tháng 6) xuống 4,3 tỷ (tháng 9)? (biểu đồ thác nước)', cfg:()=>({type:'bar',
  data:{labels:['Tháng 6','Khách quay lại giảm','Khách mới tăng','AOV giảm','Tháng 9'], datasets:[{label:'tỷ đồng',
    data:[[0,5.0],[4.1,5.0],[4.1,4.4],[4.3,4.4],[0,4.3]], backgroundColor:[C4.sky,C4.rose,C4.teal,C4.rose,C4.sky], borderRadius:4}]},
  options:{plugins:{legend:{display:false}, tooltip:{callbacks:{label:c=>{const [a,b]=c.raw; const i=c.dataIndex; return i===0||i===4?`${b} tỷ`:(i===2?'+':'−')+(Math.round((b-a)*10)/10)+' tỷ';}}}},
    scales:{x:{ticks:{font:{size:10}}}, y:{beginAtZero:true, max:5.5, title:{display:true,text:'tỷ đồng'}}}}})},
d4_plan:{t:'Hai phương án đề xuất (ước tính mỗi tháng)', html:`<div class="tbl-wrap"><table class="xl"><tr><th>Phương án</th><th>Nội dung</th><th>Chi phí thêm</th><th>Doanh thu thu hồi</th></tr>
  <tr><td><b>A</b></td><td>Đổi sang đối tác giao nhanh ở 3 tỉnh giao chậm nhất</td><td class="num">0,15 tỷ</td><td class="num">0,6 tỷ</td></tr>
  <tr><td><b>B</b></td><td>Tặng mã giảm 50 nghìn cho mọi khách cũ</td><td class="num">0,5 tỷ</td><td class="num">0,3 tỷ</td></tr></table></div>`},

/* ---------- Bài 5 ---------- */
e5_kpi:{t:'Dashboard ShopVui quý 3/2025 · hàng KPI (so với quý 2)', html:kpiHTML([
  {l:'Doanh thu', v:'13,2 tỷ', d:'▼ 4%', tone:'warn'},
  {l:'Số đơn', v:'31.000', d:'▲ 6%', tone:'up'},
  {l:'AOV (giá trị TB mỗi đơn)', v:'426 nghìn', d:'▼ 9%', tone:'warn'},
  {l:'Biên lợi nhuận gộp', v:'18%', d:'▼ 3 điểm %', t:'Mục tiêu ≥ 20%', tone:'bad'},
  {l:'CAC (chi phí có 1 khách mới)', v:'95 nghìn', d:'▲ 25%', tone:'bad'},
  {l:'Tỉ lệ hoàn hàng', v:'4,1%', d:'▼ 0,2 điểm %', t:'Mục tiêu ≤ 5%', tone:'up'}])},
e5_cat:{t:'Doanh thu theo danh mục, tháng 4–9 (tỷ đồng)', cfg:()=>({type:'line',
  data:{labels:['Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9'], datasets:[
    {label:'Thời trang', data:[2.1,2.0,1.95,1.7,1.45,1.25], borderColor:C4.rose, borderWidth:3, tension:.3},
    {label:'Điện tử', data:[1.45,1.5,1.4,1.5,1.5,1.6], borderColor:C4.sky, tension:.3},
    {label:'Gia dụng', data:[1.05,1.1,1.2,1.3,1.4,1.5], borderColor:C4.teal, tension:.3}]},
  options:{plugins:{legend:{position:'bottom'}}, scales:{y:{beginAtZero:true, title:{display:true,text:'tỷ đồng'}}}}})},
e5_channel:{t:'Doanh thu và chi phí quảng cáo theo kênh, quý 3 (tỷ đồng)', cfg:()=>({type:'bar',
  data:{labels:['Sàn TMĐT A','Website','Sàn TMĐT B','Mạng xã hội'], datasets:[
    {label:'Doanh thu', data:[5.8,3.1,2.9,1.4], backgroundColor:C4.teal, borderRadius:5},
    {label:'Chi phí QC', data:[0.45,0.2,0.7,0.4], backgroundColor:C4.amber, borderRadius:5}]},
  options:{plugins:{legend:{position:'bottom'}, tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${vn(c.raw)} tỷ`}}}, scales:{y:{beginAtZero:true}}}}),
  note:'Chi phí QC: Sàn TMĐT A 0,45 · Website 0,2 · Sàn TMĐT B 0,7 · Mạng xã hội 0,4 (tỷ).'},
e5_funnel:{t:'Phễu chuyển đổi quý 3', cfg:()=>({type:'bar',
  data:{labels:['Xem sản phẩm · 1.200.000','Thêm vào giỏ · 96.000','Bắt đầu thanh toán · 38.400','Đơn thành công · 31.000'], datasets:[{label:'Lượt', data:[1200000,96000,38400,31000],
    backgroundColor:[C4.sky,C4.violet,C4.amber,C4.teal], borderRadius:4}]},
  options:{indexAxis:'y', plugins:{legend:{display:false}, tooltip:{callbacks:{label:c=>vn(c.raw)}}}, scales:{x:{type:'logarithmic', ticks:{callback:v=>[1000,10000,100000,1000000].includes(v)?vn(v):''}, title:{display:true,text:'thang logarit'}}, y:{ticks:{font:{size:10}}}}}})},
e5_heat:{t:'Bản đồ nhiệt: tỉ lệ hoàn hàng (%) theo danh mục và kênh', html:heatHTML(['Thời trang','Điện tử','Gia dụng'],['Sàn TMĐT A','Website','Sàn TMĐT B','Mạng xã hội'],
  [[5.2,4.1,9.8,6.5],[2.1,1.8,3.0,2.6],[1.5,1.2,2.4,2.0]], {corner:'Danh mục \\ Kênh', f:v=>String(v).replace('.',',')+'%', legend:'Trung bình toàn công ty: 4,1%. Ô càng đỏ = hoàn càng nhiều.'})},
e5_disc:{t:'Mức giảm giá và biên lợi nhuận gộp của 14 chiến dịch khuyến mãi', cfg:()=>{
  const p=[[5,31],[8,29],[10,27],[12,26],[15,22],[15,24],[18,19],[20,17],[22,13],[25,9],[28,6],[30,3],[35,-2],[40,-6]];
  return {type:'scatter', data:{datasets:[{label:'Chiến dịch', data:p.map(([x,y])=>({x,y})), backgroundColor:p.map(([x])=>x>20?C4.rose:C4.teal), pointRadius:6}]},
    options:{plugins:{legend:{display:false}}, scales:{x:{title:{display:true,text:'Mức giảm giá (%)'}, min:0, max:45}, y:{title:{display:true,text:'Biên lợi nhuận gộp (%)'}, min:-10, max:35}}}};}}
};

const M4_CASE = `<p><b>Bối cảnh:</b> Bạn là DA của sàn thương mại điện tử <b>ShopVui</b>. Ban giám đốc cần đọc nhanh số liệu trên điện thoại và ra quyết định. Mỗi câu hỏi có <b>biểu đồ riêng</b> ở tab 📊 Biểu đồ phía trên, hãy nhìn kỹ biểu đồ trước khi chọn.</p>`;
const VQ = (viz, q, o, a, e, w) => ({viz, q, o, a, e, w});

LESSONS.push(
/* ============================ M4 · BÀI 1 ============================ */
{
id:'m4l1', module:'m4', no:1, vizPin:true,
title:'Chọn đúng loại biểu đồ',
summary:'Cột, Đường, Tròn, Scatter, Heatmap: mỗi loại trả lời một kiểu câu hỏi khác nhau.',
time:'30 phút',
sections:[
{ic:'🧭', h:'Bắt đầu từ câu hỏi, không phải từ biểu đồ', html:`
<p>Trước khi vẽ, hãy hỏi: <b>"Người xem cần thấy điều gì?"</b>. Mỗi mục đích có một loại biểu đồ phù hợp:</p>
<div class="tbl-wrap"><table class="xl"><tr><th>Mục đích</th><th>Biểu đồ nên dùng</th></tr>
<tr><td>So sánh giữa các nhóm</td><td>Cột (dọc hoặc ngang)</td></tr>
<tr><td>Xu hướng theo thời gian</td><td>Đường</td></tr>
<tr><td>Tỉ trọng của một tổng (ít phần)</td><td>Tròn / Donut, cột chồng 100%</td></tr>
<tr><td>Quan hệ giữa 2 biến số</td><td>Scatter (biểu đồ phân tán)</td></tr>
<tr><td>Cường độ theo 2 chiều (ngày × giờ)</td><td>Heatmap (bản đồ nhiệt)</td></tr></table></div>`},
{ic:'📊', h:'Biểu đồ cột: so sánh giữa các nhóm', viz:'a1_bar', html:`
<ul><li>Độ dài cột thể hiện giá trị nên <b>trục phải bắt đầu từ 0</b>.</li>
<li>Nhãn dài (tên kênh, tên sản phẩm) → dùng <b>cột ngang</b>.</li>
<li><b>Sắp xếp giảm dần</b> để thấy ngay thứ hạng (trừ khi có thứ tự tự nhiên như tháng).</li></ul>`},
{ic:'📈', h:'Biểu đồ đường: xu hướng theo thời gian', viz:'a1_line', html:`
<ul><li>Trục ngang là thời gian liên tục: ngày, tuần, tháng.</li>
<li>Đường nối các điểm ngụ ý "có sự liên tục" nên <b>không dùng cho các nhóm rời rạc</b> như thành phố.</li>
<li>Tối đa khoảng 4–5 đường, nhiều hơn sẽ rối.</li></ul>`},
{ic:'🥧', h:'Biểu đồ tròn: tỉ trọng của một tổng', viz:'a1_pie', html:`
<ul><li>Chỉ dùng khi các phần cộng lại đúng <b>100%</b> và có <b>tối đa khoảng 5 phần</b>.</li>
<li>Mắt người so sánh góc/diện tích kém hơn so sánh độ dài, nên các lát gần bằng nhau rất khó phân biệt.</li>
<li>So sánh tỉ trọng giữa nhiều năm → dùng <b>cột chồng 100%</b>.</li></ul>`},
{ic:'✨', h:'Scatter: quan hệ giữa 2 biến số', viz:'a1_scatter', html:`
<p>Mỗi chấm là 1 đối tượng (1 đơn, 1 khách, 1 chiến dịch). Nhìn hình dạng đám chấm để thấy <b>tương quan</b> thuận/nghịch và <b>ngoại lệ</b> (Outlier).</p>`},
{ic:'🔥', h:'Heatmap: cường độ theo 2 chiều', viz:'a1_heat', html:`
<p>Bảng có màu: ô càng đậm, giá trị càng lớn. Rất hợp để tìm <b>khung giờ vàng</b>, mùa cao điểm hoặc nhóm có vấn đề.</p>`}
],
caseStudy:M4_CASE + `<p>Bài 1: bạn được giao chọn và đọc các biểu đồ cho báo cáo tháng của ShopVui.</p>`,
recap:[
{q:'(Ôn Mô-đun 3) Khi có 2 sản phẩm cùng giá, RANK() OVER (ORDER BY price DESC) cho kết quả thế nào?', o:['Hai sản phẩm cùng hạng, hạng kế tiếp bị nhảy cóc','Hai sản phẩm nhận số khác nhau 1 và 2','Báo lỗi vì giá bị trùng','Gộp 2 dòng thành 1 dòng chung hạng'], a:0, e:'<b>RANK</b> cho đồng hạng và nhảy cóc (1, 2, 2, 4). ROW_NUMBER luôn đánh số khác nhau; DENSE_RANK không nhảy cóc.'},
{q:'(Ôn Mô-đun 3) LAG(revenue) OVER (ORDER BY month) trả về gì?', o:['Doanh thu tháng sau','Doanh thu tháng trước','Tổng doanh thu','Doanh thu lớn nhất'], a:1, e:'<b>LAG</b> nhìn về dòng TRƯỚC, dùng để tính MoM (so với tháng trước).'},
{q:'(Ôn Mô-đun 3) Điểm khác biệt chính giữa PARTITION BY và GROUP BY?', o:['PARTITION BY chạy nhanh hơn GROUP BY vì không phải gộp dòng','PARTITION BY giữ nguyên số dòng, GROUP BY gộp mỗi nhóm thành 1 dòng','Không khác gì, chỉ khác cách viết','GROUP BY chỉ dùng được cho cột số, còn PARTITION BY dùng cho chữ'], a:1, e:'Hàm cửa sổ với <b>PARTITION BY</b> tính theo nhóm nhưng không gộp dòng.'},
{q:'(Ôn Mô-đun 3) Muốn lấy đơn gần nhất của mỗi khách, cách gọn nhất là?', o:['ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date DESC) trong CTE rồi lọc rn = 1','ORDER BY order_date DESC LIMIT 1 cho cả bảng orders rồi ghép lại theo user_id','GROUP BY order_id rồi lấy MAX(order_date) của từng đơn và lọc theo user_id','SUM() OVER () rồi lọc dòng có tổng lớn nhất'], a:0, e:'Mẫu "Top 1 mỗi nhóm": đánh số trong CTE rồi lọc <b>rn = 1</b>.'},
{q:'(Ôn Mô-đun 3) SUM(revenue) OVER (ORDER BY order_date) tính ra gì?', o:['Doanh thu trung bình mỗi ngày','Doanh thu luỹ kế đến từng ngày','Doanh thu lớn nhất đến ngày đó','Số đơn hàng của từng ngày'], a:1, e:'SUM có ORDER BY trong OVER cộng dồn từ đầu đến dòng hiện tại: <b>luỹ kế</b>. Bài này bạn sẽ thấy luỹ kế thường được vẽ bằng biểu đồ đường.'}
],
questions:[
VQ('a1_bar','Biểu đồ đang ghim phù hợp nhất để trả lời câu hỏi nào?',
 ['Doanh thu từng kênh thay đổi thế nào qua 12 tháng gần đây?','Kênh nào mang lại doanh thu cao nhất và các kênh chênh nhau bao nhiêu?','Mỗi kênh chiếm bao nhiêu % tổng doanh thu theo từng năm?','Chi phí quảng cáo của mỗi kênh có liên quan đến doanh thu không?'], 1,
 'Đây là biểu đồ <b>cột ngang</b> của 5 nhóm (kênh) tại 1 thời điểm. Cột sinh ra để <b>so sánh giữa các nhóm</b>: Sàn TMĐT A 820 triệu dài nhất, Cửa hàng 190 triệu ngắn nhất.',
 ['Xu hướng theo 12 tháng nên dùng biểu đồ đường, biểu đồ này chỉ có 1 tháng.','','Tỉ trọng nhiều năm nên dùng cột chồng 100%, biểu đồ này chỉ có 1 tháng và đơn vị là triệu đồng chứ không phải %.','Quan hệ giữa 2 biến số cần biểu đồ Scatter.']),
VQ('a1_bar','Vì sao biểu đồ này dùng cột NGANG và sắp xếp giảm dần?',
 ['Để trông lạ mắt hơn so với các biểu đồ cột thông thường','Vì cột ngang luôn chính xác hơn cột dọc khi đọc số liệu','Tên kênh dài đọc ngang dễ hơn, và sắp xếp giúp thấy ngay thứ hạng','Vì dữ liệu là theo thời gian, đọc từ trên xuống là từ cũ đến mới'], 2,
 'Nhãn như "Sàn TMĐT B", "Cửa hàng" đặt dọc trục bên trái sẽ không bị xoay chéo. Sắp giảm dần giúp mắt đọc từ trên xuống là biết <b>kênh mạnh nhất → yếu nhất</b>.',
 ['Hình thức đẹp không phải lý do; mỗi lựa chọn thiết kế phải giúp đọc nhanh hơn.','Độ chính xác như nhau; khác biệt nằm ở việc đọc nhãn.','','Dữ liệu theo thời gian thì giữ đúng thứ tự thời gian và thường dùng đường.']),
VQ('a1_bar','Doanh thu Sàn TMĐT A gấp khoảng bao nhiêu lần Cửa hàng?',
 ['Khoảng 2 lần','Khoảng 3 lần','Khoảng 4,3 lần','Khoảng 6 lần'], 2,
 '820 ÷ 190 ≈ <b>4,3 lần</b>. Vì trục bắt đầu từ 0 nên độ dài cột phản ánh đúng tỉ lệ này, mắt nhìn cũng thấy cột Sàn TMĐT A dài hơn 4 lần.',
 ['820 ÷ 190 lớn hơn nhiều so với 2.','820 ÷ 190 ≈ 4,3, không phải 3.','','190 × 6 = 1.140, lớn hơn 820.']),
VQ('a1_line','Biểu đồ đường đang ghim được dùng đúng vì sao?',
 ['Dữ liệu là 12 tháng liên tiếp, cần thấy xu hướng lên xuống theo thời gian','Vì có nhiều nhóm cần so sánh tỉ trọng trong cùng một tháng','Vì muốn xem quan hệ giữa 2 biến là tháng và doanh thu','Vì đường luôn đẹp và dễ nhìn hơn cột trong mọi trường hợp'], 0,
 'Trục ngang là <b>thời gian liên tục</b> (tháng 1 → 12). Đường nối các điểm giúp thấy ngay nhịp: giảm sâu tháng 2, tăng mạnh cuối năm.',
 ['','Tỉ trọng dùng tròn hoặc cột chồng 100%.','Quan hệ 2 biến dùng Scatter.','Chọn biểu đồ theo mục đích, không theo cảm giác đẹp.']),
VQ('a1_line','Điều đáng chú ý nhất trên biểu đồ doanh thu 2025 là gì?',
 ['Doanh thu đều nhau cả năm, không có tháng nào nổi bật','Doanh thu tụt mạnh ở tháng 2 rồi tăng tốc rõ rệt ở tháng 11–12','Doanh thu giảm dần đều từ đầu năm đến cuối năm','Tháng 6 cao nhất năm nhờ chương trình giữa năm'], 1,
 'Tháng 2 chỉ còn 380 triệu (thường do nghỉ Tết), tháng 11 lên 980 và tháng 12 đạt đỉnh 1.150 triệu (mùa mua sắm cuối năm). Đọc đường là tìm <b>điểm gãy và đỉnh/đáy</b>.',
 ['Đường có biến động rõ, không đi ngang.','','Xu hướng chung là tăng, từ 620 lên 1.150.','Tháng 6 chỉ 600 triệu, đỉnh là tháng 12.']),
VQ('a1_line','Tháng nào có mức tăng so với tháng trước (MoM) cao nhất?',
 ['Tháng 3','Tháng 11','Tháng 12','Tháng 10'], 0,
 'MoM = (tháng này − tháng trước) ÷ tháng trước. Tháng 3: (510 − 380) ÷ 380 ≈ <b>+34%</b>; tháng 11: (980 − 760) ÷ 760 ≈ +29%; tháng 12: +17%; tháng 10: +9%. Bài học: đoạn dốc nhất về <b>%</b> không phải lúc nào cũng là đoạn cao nhất trên hình, vì nền tháng 2 rất thấp.',
 ['','Tháng 11 tăng +29%, thấp hơn tháng 3.','Tháng 12 tăng mạnh về tiền (+170 triệu) nhưng chỉ +17% vì nền đã cao.','Tháng 10 chỉ +9%.']),
VQ('a1_pie','Vì sao biểu đồ donut (tròn rỗng) này dùng hợp lý?',
 ['Vì có rất nhiều phần nhỏ cần thể hiện cùng lúc trên cùng một biểu đồ','Chỉ có 4 phần, cộng lại đúng 100%, câu hỏi là "mỗi cách chiếm bao nhiêu phần"','Vì dữ liệu theo tháng, mỗi lát là một tháng trong năm của năm 2025','Vì muốn so sánh tỉ trọng giữa 2 năm liên tiếp trên cùng một hình'], 1,
 'Tròn/Donut chỉ hợp khi: <b>tổng = 100%</b>, <b>ít phần</b> (≤ 5) và các phần chênh nhau rõ. Ở đây 45% / 30% / 15% / 10% rất dễ phân biệt.',
 ['Nhiều phần chính là lúc KHÔNG nên dùng tròn.','','Dữ liệu theo thời gian dùng đường.','So sánh 2 năm nên dùng cột chồng 100%.']),
VQ('a1_pie','Từ biểu đồ, kết luận nào đúng và hữu ích nhất?',
 ['Ví điện tử chiếm đa số đơn hàng, nên tập trung khuyến mãi cho ví điện tử','Gần một nửa số đơn (45%) trả tiền khi nhận (COD), nên rủi ro bom hàng và hoàn tiền cần được theo dõi','Chuyển khoản là cách phổ biến nhất, nên bỏ hình thức trả tiền khi nhận hàng để giảm rủi ro','Thẻ chiếm 30% số đơn, nên cần thêm nhiều cổng thanh toán thẻ hơn nữa'], 1,
 'COD chiếm 45%, lớn nhất. Một insight tốt không chỉ đọc số mà còn nói <b>"vậy thì sao"</b>: đơn COD dễ bị từ chối nhận hàng, nên đây là điểm cần quản lý.',
 ['Ví điện tử chỉ 30%.','','Chuyển khoản nhỏ nhất, 10%.','Thẻ là 15%; 30% là ví điện tử.']),
VQ('a1_pie_bad','Vì sao biểu đồ tròn 9 lát này khó đọc?',
 ['Vì dùng nhiều màu khác nhau, mỗi lát một màu khiến người xem rối mắt','Có quá nhiều lát và các lát gần bằng nhau (10–12%), mắt người gần như không phân biệt được','Vì tổng các lát không bằng 100% nên hình tròn bị méo và các lát bị lệch tỉ lệ thật','Vì thiếu tiêu đề và chú giải nên không biết lát nào là gì'], 1,
 'Các lát 10%, 11%, 12% trông như nhau. Mắt người so sánh <b>góc</b> kém hơn nhiều so với so sánh <b>độ dài</b>. Hơn 5 lát là dấu hiệu nên đổi loại biểu đồ.',
 ['Màu nhiều là hệ quả, gốc rễ là có quá nhiều lát gần bằng nhau.','','Tổng vẫn là 100%.','Biểu đồ có tiêu đề rồi.']),
VQ('a1_pie_bad','Nên thay biểu đồ tròn 9 lát này bằng loại nào?',
 ['Biểu đồ đường nối 9 nhóm theo thứ tự tỉ lệ để thấy xu hướng','Biểu đồ cột ngang sắp xếp giảm dần, ghi số % ở cuối mỗi cột','Heatmap với 9 ô màu đậm nhạt','Biểu đồ tròn 3D để các lát tách xa nhau hơn cho dễ phân biệt'], 1,
 'Cột ngang sắp xếp giúp so sánh độ dài, thấy ngay 12% > 11% > 10%. Ghi số ở cuối cột để không cần đoán.',
 ['Danh mục không có thứ tự thời gian nên không dùng đường.','','Heatmap cần 2 chiều, ở đây chỉ có 1 chiều (danh mục).','3D làm méo kích thước, còn khó đọc hơn.']),
VQ('a1_scatter','Biểu đồ Scatter đang ghim dùng để làm gì?',
 ['So sánh doanh thu giữa các kênh bán hàng trong cùng một tháng','Xem quan hệ giữa 2 biến số: số ngày giao hàng và điểm đánh giá','Xem tỉ trọng của từng nhóm đánh giá','Xem xu hướng điểm đánh giá theo từng tháng trong năm 2025'], 1,
 'Mỗi chấm là 1 đơn, vị trí ngang = số ngày giao, vị trí dọc = điểm đánh giá. Scatter trả lời câu hỏi <b>"khi X thay đổi, Y thay đổi thế nào?"</b>.',
 ['So sánh nhóm dùng cột.','','Tỉ trọng dùng tròn hoặc cột chồng.','Xu hướng thời gian dùng đường.']),
VQ('a1_scatter','Đọc đám chấm, kết luận nào đúng?',
 ['Giao càng lâu, điểm đánh giá càng cao (tương quan thuận)','Giao càng lâu, điểm đánh giá càng thấp (tương quan nghịch)','Không có quan hệ gì, các chấm rải đều','Tất cả đơn đều được 5 sao bất kể giao bao lâu'], 1,
 'Các chấm đi <b>từ trên trái xuống dưới phải</b>: giao 1 ngày ~4,8 sao, giao 7 ngày ~2,3 sao. Đó là tương quan nghịch (âm).',
 ['Hướng đi xuống, không phải đi lên.','','Các chấm xếp thành một dải rõ ràng, có quan hệ.','Điểm thấp nhất chỉ khoảng 1,5 sao.']),
VQ('a1_scatter','Chấm đỏ (giao 2 ngày nhưng chỉ 1,5 sao) nên xử lý thế nào?',
 ['Xoá ngay vì làm xấu biểu đồ và kéo lệch kết luận','Đây là ngoại lệ (Outlier): giữ lại, tìm nguyên nhân riêng như hàng lỗi hoặc sai sản phẩm','Đổi thành 4,5 sao cho đẹp và hợp xu hướng chung trước khi trình bày','Kết luận giao nhanh làm khách không hài lòng, rồi đề xuất giao chậm lại'], 1,
 'Ngoại lệ không đi theo xu hướng chung. Đừng xoá hay sửa số liệu; hãy <b>điều tra</b>: có thể hàng bị lỗi, giao sai mẫu. Một chấm không đủ để lật ngược xu hướng chung.',
 ['Xoá dữ liệu bất tiện là làm sai lệch phân tích.','','Sửa số liệu là gian lận.','Một chấm bất thường không phản ánh xu hướng của 17 chấm còn lại.']),
VQ('a1_heat','Heatmap đang ghim thể hiện thông tin gì?',
 ['Doanh thu theo kênh bán hàng trong tháng theo từng tuần','Số đơn theo 2 chiều cùng lúc: ngày trong tuần × khung giờ, độ đậm màu = số đơn','Tỉ trọng các hình thức thanh toán theo từng ngày trong tuần','Xu hướng số đơn trong 12 tháng'], 1,
 'Heatmap là bảng 2 chiều tô màu theo giá trị. Nhìn ô đậm là thấy ngay <b>khi nào khách mua nhiều</b> mà không cần đọc từng số.',
 ['Không có kênh trong bảng này.','','Không phải tỉ trọng.','Không có trục tháng.']),
VQ('a1_heat','Nên đặt lịch livestream bán hàng vào khung nào để có nhiều đơn nhất?',
 ['Thứ 2, 0–6h (ít cạnh tranh)','Thứ 7 và Chủ nhật, 18–24h','Thứ 3, 6–12h (đầu ngày làm việc)','Thứ 4, 12–18h (giữa tuần)'], 1,
 'Ô đậm nhất là <b>Thứ 7 18–24h (1.150 đơn)</b> và Chủ nhật 18–24h (1.080). Heatmap giúp biến dữ liệu thành quyết định lịch làm việc cụ thể.',
 ['0–6h là khung nhạt nhất, chỉ 35–90 đơn.','','Thứ 3 6–12h chỉ 290 đơn.','Thứ 4 12–18h chỉ 410 đơn.']),
VQ('a1_heat','Khung 0–6h luôn nhạt màu nhất. Quyết định nào hợp lý?',
 ['Tăng quảng cáo mạnh vào 0–6h vì giá quảng cáo rẻ nhất trong ngày','Chọn khung 0–6h đầu tuần để bảo trì, cập nhật hệ thống vì ảnh hưởng ít khách nhất','Đóng cửa hàng cuối tuần để dồn nhân sự cho các ngày trong tuần','Bỏ qua, heatmap chỉ để tham khảo chứ không giúp gì cho quyết định'], 1,
 'Thứ 2–Thứ 4 khung 0–6h chỉ 35–42 đơn, ít nhất cả tuần. Đây là "giờ chết" lý tưởng để bảo trì. Đọc vùng <b>nhạt</b> cũng ra quyết định, không chỉ vùng đậm.',
 ['Đổ tiền quảng cáo vào lúc khách ngủ thường kém hiệu quả.','','Cuối tuần lại là lúc đông khách nhất.','Heatmap cho thấy rõ giờ ít khách.']),
VQ('a1_line_bad','Biểu đồ này chọn sai loại ở điểm nào?',
 ['Dùng đường để nối các thành phố, vốn là nhóm rời rạc không có thứ tự, khiến người xem tưởng có "xu hướng"','Thiếu màu sắc để phân biệt từng thành phố','Trục Y bắt đầu từ 0 làm các điểm trông gần nhau, lẽ ra phải cắt trục cho rõ','Có quá ít thành phố để vẽ được một biểu đồ, cần ít nhất 10 thành phố'], 0,
 'Đường ngụ ý sự liên tục (như thời gian). Nối "Hà Nội → Hải Phòng → Đà Nẵng" không có ý nghĩa, đổi thứ tự thành phố là "xu hướng" đổi theo. Nên dùng <b>cột ngang sắp xếp</b>.',
 ['','Màu không phải vấn đề chính.','Bắt đầu từ 0 là đúng.','Số nhóm không phải vấn đề.']),
VQ('a1_stack','Điều nổi bật nhất khi so sánh 2 năm là gì?',
 ['Sàn TMĐT A tăng mạnh nhất, các kênh còn lại giảm nhẹ so với năm trước','Sàn TMĐT B tăng tỉ trọng từ 5% lên 14%, gần gấp 3; Mạng xã hội giảm từ 20% xuống 14%','Cửa hàng giảm mạnh nhất, từ 20% xuống còn 5%; Sàn TMĐT B gần như không đổi','Mọi kênh giữ nguyên tỉ trọng giữa hai năm'], 1,
 'Cột chồng 100% cho thấy <b>cơ cấu</b> thay đổi: phần đỏ (Sàn TMĐT B) phình to, phần tím (Mạng xã hội) co lại. Sàn TMĐT A giảm nhẹ 40% → 38%, Cửa hàng giữ 10%.',
 ['Sàn TMĐT A giảm nhẹ từ 40% xuống 38%.','','Cửa hàng giữ nguyên 10%.','Cơ cấu thay đổi rõ.']),
VQ('a1_stack','Vì sao dùng cột chồng 100% thay vì 2 biểu đồ tròn cạnh nhau?',
 ['Vì biểu đồ tròn không hiển thị được số % trên từng lát, người xem phải đoán bằng mắt','Các phần nằm thẳng hàng trên cùng một trục, dễ so sánh cùng một kênh giữa 2 năm hơn so sánh góc của 2 hình tròn','Vì cột chồng có nhiều màu hơn nên nhìn sinh động hơn','Vì tổng các kênh trong 2 năm không bằng 100% nên không vẽ được hình tròn'], 1,
 'So sánh 2 lát tròn ở 2 hình khác nhau rất khó. Cột chồng 100% đặt <b>2 năm trên cùng thang 0–100%</b>, nhìn độ dài từng đoạn là thấy thay đổi.',
 ['Tròn vẫn hiện được %; vấn đề là so sánh giữa 2 hình.','','Số màu như nhau.','Mỗi năm vẫn cộng lại 100%.']),
VQ('a1_line','Sếp muốn xem "doanh thu theo tháng của 3 miền Bắc, Trung, Nam trong năm 2025". Nên vẽ gì?',
 ['3 biểu đồ tròn, mỗi miền một hình, mỗi lát là một tháng','Biểu đồ đường có 3 đường (mỗi miền 1 màu), trục ngang là 12 tháng','Scatter với trục ngang là miền, trục dọc là doanh thu','Heatmap 1 dòng với 12 ô màu theo tháng'], 1,
 'Có <b>thời gian</b> (12 tháng) và <b>ít nhóm</b> (3 miền) → biểu đồ đường nhiều đường, giống biểu đồ đang ghim nhưng thêm 2 đường. 3 đường vẫn dễ đọc.',
 ['Tròn không thể hiện được 12 tháng.','','Scatter dành cho 2 biến số.','Heatmap có thể dùng nhưng khó thấy xu hướng bằng đường.'])
]},

/* ============================ M4 · BÀI 2 ============================ */
{
id:'m4l2', module:'m4', no:2, vizPin:true,
title:'Thiết kế Dashboard & loại bỏ nhiễu thị giác',
summary:'Data-Ink Ratio, màu sắc có chủ đích, thẻ KPI và bố cục dashboard dễ đọc trên một màn hình.',
time:'30 phút',
sections:[
{ic:'🧹', h:'Data-Ink Ratio: bớt mực thừa', viz:'b2_junk', html:`
<p><b>Data-Ink Ratio</b> = lượng "mực" dùng để thể hiện dữ liệu ÷ tổng lượng mực của biểu đồ. Càng gần 1 càng tốt.</p>
<ul><li>Bỏ: lưới dày, viền đậm, hiệu ứng 3D, bóng đổ, nền hình ảnh, chú giải thừa. Những thứ này gọi là <b>Chartjunk</b> (rác biểu đồ).</li>
<li>Bỏ số thập phân không cần thiết: "1.250,00" → "1.250".</li></ul>`},
{ic:'🎯', h:'Màu sắc có chủ đích', viz:'b2_clean', html:`
<ul><li>Mặc định dùng <b>màu xám</b>, chỉ tô <b>1 màu nhấn</b> cho điều bạn muốn người xem chú ý.</li>
<li>Màu phải có nghĩa: đỏ = xấu/cảnh báo, xanh = tốt. Đừng tô "tốt" cho thứ đang xấu.</li>
<li>Khoảng 8% nam giới khó phân biệt đỏ – xanh lá: kết hợp <b>xanh dương – cam</b> và thêm ký hiệu ▲▼.</li>
<li>Tiêu đề nói luôn kết luận, ví dụ "Đà Nẵng là chi nhánh duy nhất dưới mục tiêu".</li></ul>`},
{ic:'🍝', h:'Biểu đồ "mì spaghetti" và cách sửa', viz:'b2_focus', html:`
<p>Nhiều đường nhiều màu khiến người xem không biết nhìn vào đâu. Cách sửa: làm xám các đường phụ, tô đậm đường cần kể, ghi nhãn trực tiếp thay cho chú giải (Legend) ở xa.</p>`},
{ic:'🧩', h:'Bố cục Dashboard', viz:'b2_kpi', html:`
<ul><li>Mắt đọc màn hình theo hình chữ <b>F/Z</b>: đặt thẻ KPI quan trọng nhất ở <b>hàng trên cùng, bên trái</b>.</li>
<li>Mỗi thẻ KPI cần <b>con số + so sánh</b> (với kỳ trước hoặc mục tiêu) để biết tốt hay xấu.</li>
<li>Giữ 5–9 chỉ số chính; chi tiết đưa xuống trang sau (Drill-down).</li>
<li>Nhất quán: một kênh luôn một màu trên mọi biểu đồ.</li></ul>`}
],
caseStudy:M4_CASE + `<p>Bài 2: bạn được giao "dọn dẹp" dashboard doanh thu của ShopVui cho Ban giám đốc xem trên điện thoại.</p>`,
recap:[
{q:'(Ôn Bài 1) Muốn so sánh doanh thu giữa 5 kênh trong 1 tháng, nên dùng biểu đồ nào?', o:['Cột (ngang hoặc dọc)','Đường (theo kênh)','Scatter (phân tán)','Tròn 3D có tách lát'], a:0, e:'So sánh giữa các nhóm → <b>cột</b>, sắp xếp giảm dần.'},
{q:'(Ôn Bài 1) Biểu đồ tròn chỉ nên dùng khi nào?', o:['Khi có trên 10 phần cần thể hiện trong một biểu đồ','Các phần cộng lại 100% và chỉ có khoảng ≤ 5 phần','Khi dữ liệu là theo tháng trong năm hoặc theo quý','Khi muốn xem quan hệ giữa 2 biến số trên cùng một trục'], a:1, e:'Tròn: <b>tổng 100%</b>, <b>ít phần</b>, chênh lệch rõ.'},
{q:'(Ôn Bài 1) Xem quan hệ giữa chi phí quảng cáo và doanh thu của từng chiến dịch, dùng gì?', o:['Cột chồng','Scatter','Tròn','Đường 1 nhóm'], a:1, e:'Hai biến số → <b>Scatter</b>, mỗi chấm là 1 chiến dịch.'},
{q:'(Ôn Bài 1) Biểu đồ đường nối các thành phố với nhau sai ở đâu?', o:['Thành phố là nhóm rời rạc, đường ngụ ý xu hướng liên tục không có thật','Đường không có màu nên khó phân biệt các thành phố','Biểu đồ đường không thể có trục Y khi dùng cho thành phố','Không sai, đường giúp nhìn thứ tự các thành phố dễ hơn'], a:0, e:'Đường chỉ dành cho dữ liệu có thứ tự liên tục như thời gian.'},
{q:'(Ôn Bài 1) Tìm khung giờ vàng theo ngày trong tuần × giờ trong ngày, dùng gì?', o:['Heatmap','Tròn','Cột đơn','Scatter'], a:0, e:'Hai chiều cùng lúc → <b>Heatmap</b>, ô đậm nhất là giờ vàng.'}
],
questions:[
VQ('b2_junk','Data-Ink Ratio là gì?',
 ['Tỉ lệ giữa số biểu đồ và số trang trong một báo cáo gửi cho lãnh đạo','Tỉ lệ lượng "mực" thể hiện dữ liệu trên tổng lượng mực của biểu đồ; càng cao càng ít nhiễu','Tỉ lệ màu đỏ trong biểu đồ so với các màu còn lại, càng thấp càng dễ đọc','Số điểm dữ liệu vẽ được trên một inch của biểu đồ'], 1,
 'Khái niệm của Edward Tufte: mỗi nét vẽ nên phục vụ dữ liệu. Biểu đồ đang ghim có viền trắng dày, lưới đậm, nhiều màu vô nghĩa: <b>tỉ lệ mực dữ liệu thấp</b>.',
 ['Không liên quan đến số trang.','','Không phải tỉ lệ màu.','Không phải mật độ in ấn.']),
VQ('b2_junk','Trong biểu đồ đang ghim, thứ nào là "nhiễu" nên bỏ trước tiên?',
 ['Chiều dài các cột vì cột dài quá chiếm chỗ, nên rút ngắn cho bằng nhau','Mỗi cột một màu cầu vồng không mang ý nghĩa, viền trắng dày và lưới đậm','Tên chi nhánh ghi bên dưới mỗi cột','Trục Y và các con số trên trục, vì đã có số trên cột'], 1,
 '5 màu khác nhau khiến người xem tưởng mỗi màu có ý nghĩa riêng, nhưng thực ra không. Viền dày và lưới đậm tranh sự chú ý với dữ liệu. Đây là <b>Chartjunk</b>.',
 ['Chiều dài cột chính là dữ liệu, phải giữ.','','Tên chi nhánh là thông tin cần thiết.','Trục giúp đọc giá trị (có thể làm mờ, nhưng không phải thứ bỏ đầu tiên).']),
VQ('b2_junk','Nhãn trục ghi "1.200,00", "1.300,00"... nên sửa thế nào?',
 ['Giữ nguyên ",00" để báo cáo chính xác đến từng đồng','Bỏ ",00" vì doanh thu triệu đồng không cần số thập phân','Thêm 4 chữ số thập phân cho đồng bộ với các bảng khác','Đổi sang đơn vị đồng: 1.200.000.000 cho rõ ràng'], 1,
 'Số thập phân ",00" không thêm thông tin, chỉ thêm mực. Làm tròn hợp lý giúp đọc nhanh hơn.',
 ['",00" không làm chính xác hơn vì giá trị vốn là số nguyên.','','Càng nhiều chữ số càng khó đọc.','Số quá dài, khó đọc trên điện thoại.']),
VQ('b2_clean','Vì sao phiên bản "sạch" này hiệu quả hơn?',
 ['Vì nó có nhiều màu hơn, mỗi cột một màu riêng nên dễ phân biệt','Màu xám cho mọi cột, chỉ tô đỏ 1 cột cần chú ý, sắp xếp giảm dần, bỏ lưới, tiêu đề nói luôn kết luận','Vì cột to hơn và chữ to hơn nên đọc từ xa vẫn thấy trên màn hình phòng họp','Vì có hiệu ứng 3D và bóng đổ nên trông chuyên nghiệp hơn khi trình chiếu'], 1,
 'Mắt người xem đi thẳng tới cột đỏ (Đà Nẵng 520 triệu) và tiêu đề trả lời luôn: <b>dưới mục tiêu 700 triệu</b>. Người xem không phải tự suy luận.',
 ['Ngược lại: ít màu hơn.','','Độ rộng cột không phải yếu tố chính.','Không có 3D; 3D còn làm méo dữ liệu.']),
VQ('b2_clean','Màu đỏ ở cột Đà Nẵng truyền tải điều gì?',
 ['Đà Nẵng là chi nhánh có doanh thu lớn nhất','Đây là điểm cần chú ý: chi nhánh duy nhất dưới mục tiêu','Đà Nẵng có nhiều nhân viên nhất hệ thống','Màu đỏ chỉ để trang trí cho biểu đồ bớt đơn điệu'], 1,
 'Màu nhấn dùng <b>có chủ đích</b>: đỏ = cảnh báo. 520 &lt; 700 triệu, các chi nhánh còn lại đều ≥ 760 triệu.',
 ['Lớn nhất là TP.HCM 1.480 triệu.','','Biểu đồ không có dữ liệu nhân sự.','Trong biểu đồ tốt, màu luôn mang ý nghĩa.']),
VQ('b2_clean','Biểu đồ đã có số ở nhãn (TP.HCM · 1.480...). Vì sao có thể bỏ lưới?',
 ['Vì lưới luôn làm sai lệch cách đọc giá trị của cột','Khi giá trị đã ghi trực tiếp, lưới không còn giúp đọc số mà chỉ thêm nhiễu','Vì lưới làm chậm máy khi mở báo cáo trên điện thoại','Không nên bỏ lưới bao giờ, lưới là phần bắt buộc của biểu đồ'], 1,
 'Lưới giúp ước lượng giá trị khi không có nhãn số. Đã có nhãn thì lưới là "mực thừa". Nếu cần giữ, hãy làm thật mờ.',
 ['Lưới không sai, chỉ thừa trong trường hợp này.','','Không liên quan hiệu năng.','Có thể bỏ khi đã ghi số trực tiếp.']),
VQ('b2_rainbow','Vấn đề của biểu đồ "mì spaghetti" này là gì?',
 ['Thiếu dữ liệu ở vài tháng nên các đường bị đứt và chú giải không khớp','6 đường 6 màu chồng chéo, chú giải ở xa, người xem không biết nên nhìn vào đâu','Trục Y sai đơn vị nên số liệu không khớp khiến các đường bị lệch nhau','Có quá ít tháng để thấy được xu hướng'], 1,
 'Mọi đường đều nổi bật như nhau nên <b>không có gì nổi bật</b>. Người xem phải dò màu ở chú giải rồi quay lại tìm đường: mất thời gian.',
 ['Dữ liệu đầy đủ.','','Trục Y không có vấn đề.','6 tháng là đủ để thấy xu hướng.']),
VQ('b2_focus','Phiên bản sửa đã làm gì để người xem hiểu ngay?',
 ['Xoá hết các kênh khác, chỉ giữ lại đường Sàn TMĐT B để người xem chỉ còn một đường','Làm xám 5 đường phụ, tô đậm màu đỏ đường Sàn TMĐT B và đặt tiêu đề là kết luận','Đổi sang biểu đồ tròn để thấy tỉ trọng từng kênh của 6 tháng gần nhất','Thêm 6 màu mới tươi hơn để các đường tách biệt hơn'], 1,
 'Các kênh khác vẫn còn để làm <b>bối cảnh</b> (đi ngang), nhưng chỉ Sàn TMĐT B có màu. Tiêu đề nói luôn: tăng gần gấp 3 (90 → 260 triệu).',
 ['Vẫn giữ các kênh khác dạng xám để so sánh.','','Tròn không thể hiện được 6 tháng.','Thêm màu chỉ làm rối thêm.']),
VQ('b2_focus','Thông điệp chính của biểu đồ là gì?',
 ['Sàn TMĐT A giảm mạnh trong 6 tháng, cần xem lại chiến lược và giảm ngân sách cho kênh này','Sàn TMĐT B tăng từ 90 lên 260 triệu trong 6 tháng (gần gấp 3), các kênh khác gần như đi ngang','Ứng dụng chat dẫn đầu doanh thu ở hầu hết các tháng nhờ chi phí quảng cáo thấp','Tất cả kênh giảm đều, doanh thu chung đi xuống'], 1,
 '260 ÷ 90 ≈ 2,9 lần. Sàn TMĐT A dao động quanh 800–830, Website quanh 520–545: đi ngang. Đây là câu chuyện "kênh mới bứt phá".',
 ['Sàn TMĐT A đi ngang quanh 800 triệu.','','Ứng dụng chat nhỏ nhất (40–50 triệu).','Chỉ Mạng xã hội giảm nhẹ.']),
VQ('b2_rainbow','Thay vì để chú giải (Legend) ở dưới, cách nào giúp đọc nhanh hơn?',
 ['Bỏ luôn tên kênh, chỉ giữ màu cho gọn giống các biểu đồ khác','Ghi nhãn trực tiếp ở cuối mỗi đường (hoặc chỉ đường quan trọng)','Thêm chú giải thứ hai ở phía trên biểu đồ','Dùng font nhỏ hơn cho chú giải đỡ chiếm chỗ và đặt ở góc phải dưới'], 1,
 'Nhãn trực tiếp giúp mắt không phải "đi đi lại lại" giữa đường và chú giải. Đặc biệt hữu ích trên màn hình điện thoại nhỏ.',
 ['Không có tên thì không biết đường nào là kênh nào.','','Thêm chú giải càng rối.','Chữ nhỏ khó đọc trên điện thoại.']),
VQ('b2_kpi','Hàng thẻ KPI nên đặt ở đâu trên dashboard?',
 ['Cuối trang, sau khi người xem đã đọc hết biểu đồ và rút ra kết luận','Hàng trên cùng, bắt đầu từ góc trái, vì mắt đọc màn hình theo hình chữ F/Z','Giữa trang, cỡ nhỏ để nhường chỗ cho biểu đồ và đặt cạnh tiêu đề trang','Trang riêng, ai cần thì bấm sang xem'], 1,
 'Người xem nhìn góc trên bên trái đầu tiên. Đặt KPI quan trọng nhất ở đó giúp nắm "sức khoẻ" công ty trong 5 giây.',
 ['Cuối trang thường bị bỏ qua.','','KPI là thứ quan trọng nhất, không nên nhỏ.','Tách trang làm mất tính tổng quan.']),
VQ('b2_kpi','Thẻ "Tỉ lệ hoàn hàng 6,2% ▲ 1,1 điểm %" tô đỏ dù mũi tên đi lên. Vì sao đúng?',
 ['Vì lỗi thiết kế, đáng ra mũi tên lên phải tô xanh như các thẻ còn lại','Màu thể hiện tốt/xấu chứ không phải hướng lên/xuống: tỉ lệ hoàn tăng là xấu, lại vượt mục tiêu ≤ 5%','Vì màu đỏ đẹp hơn và nổi bật hơn trên nền tối','Vì quy tắc chung: mọi chỉ số tăng đều tô đỏ để cảnh báo, kể cả doanh thu'], 1,
 'Với chỉ số "càng thấp càng tốt" (hoàn hàng, chi phí, khiếu nại), tăng = xấu = đỏ. Doanh thu tăng thì xanh. Màu theo <b>ý nghĩa kinh doanh</b>.',
 ['Đây là thiết kế đúng.','','Màu không chọn theo sở thích.','Doanh thu tăng 12% được tô màu tốt.']),
VQ('b2_kpi','Chỉ số nào trong hàng KPI cần hành động gấp nhất?',
 ['Doanh thu ▲ 12% so với tháng trước','Tỉ lệ hoàn hàng 6,2%, đã vượt mục tiêu ≤ 5%','AOV ▲ 15%, cao nhất trong năm','Không chỉ số nào, tất cả đều đang tăng'], 1,
 'Tỉ lệ hoàn hàng là chỉ số duy nhất <b>vượt ngưỡng mục tiêu</b>. Số đơn giảm 3% cũng cần theo dõi, nhưng doanh thu vẫn tăng nhờ AOV tăng 15%.',
 ['Doanh thu đang tốt.','','AOV đang tốt.','Có một chỉ số vượt ngưỡng.']),
VQ('b2_kpi','Ngoài con số chính, mỗi thẻ KPI bắt buộc nên có gì?',
 ['Một ảnh minh hoạ nhỏ để người xem nhớ thẻ đó nói về gì trên dashboard','Một phép so sánh (với kỳ trước hoặc mục tiêu) để biết con số đó tốt hay xấu','Logo công ty và tên phòng ban phụ trách chỉ số','Công thức tính chi tiết để ai cũng kiểm tra lại được ngay dưới con số chính'], 1,
 '"Doanh thu 7,5 tỷ" một mình không nói lên gì. "▲ 12% so với tháng trước" hoặc "đạt 95% mục tiêu" mới giúp ra quyết định.',
 ['Ảnh là Chartjunk.','','Logo không giúp đọc số.','Công thức để ở trang chú thích, không cần trên thẻ.']),
VQ('b2_kpi','Một dashboard cho Giám đốc có 25 biểu đồ trên 1 trang. Nên làm gì?',
 ['Giữ nguyên, càng nhiều biểu đồ thì Giám đốc càng có đủ thông tin để tự chọn','Giữ 5–9 chỉ số quan trọng nhất ở trang đầu, chi tiết chuyển sang trang sau (Drill-down)','Thu nhỏ biểu đồ cho vừa một màn hình để Giám đốc không phải cuộn trang','Đổi tất cả sang biểu đồ tròn cho đồng bộ và dễ nhìn hơn trên cùng một trang'], 1,
 'Quá nhiều thông tin = không có thông tin nào nổi bật. Trang đầu trả lời "có ổn không?", trang sau trả lời "vì sao?".',
 ['Quá tải khiến người xem bỏ qua điều quan trọng.','','Biểu đồ nhỏ càng khó đọc trên điện thoại.','Loại biểu đồ phải theo mục đích.']),
VQ('b2_semantic','Biểu đồ tỉ lệ hoàn hàng theo kho dùng màu sai ở đâu?',
 ['Kho Bắc màu đỏ là sai vì nó tốt nhất (3,2%), còn Kho Nam tệ nhất (7,9%) lại tô xanh lá như thể "tốt"','Dùng 3 màu là quá ít, nên mỗi kho có thêm màu riêng cho từng tháng và từng tuần','Không có lỗi, màu sắc đã phân biệt rõ ràng 3 kho với nhau','Cột quá rộng nên màu chiếm quá nhiều diện tích biểu đồ, nên thu hẹp cột lại cho cân đối'], 0,
 'Người xem quen hiểu xanh = tốt, đỏ = xấu. Ở đây màu bị đảo ngược nên dễ kết luận sai. Sửa: xám cho Bắc và Trung, <b>đỏ cho Kho Nam</b>.',
 ['','Vấn đề không phải số lượng màu.','Có lỗi màu nghiêm trọng.','Độ rộng cột không ảnh hưởng ý nghĩa.']),
VQ('b2_semantic','Nếu người xem khó phân biệt đỏ – xanh lá (mù màu), nên thiết kế thế nào?',
 ['Dùng đỏ đậm hơn và xanh lá sáng hơn để tăng độ tương phản','Dùng cặp xanh dương – cam và thêm ký hiệu ▲▼ hoặc chữ "Vượt ngưỡng"','Không dùng màu gì cả, để toàn bộ biểu đồ đen trắng','Dùng 10 màu khác nhau để mỗi giá trị có một màu riêng'], 1,
 'Xanh dương – cam phân biệt được với hầu hết người mù màu. Thêm ký hiệu/chữ để thông tin không chỉ dựa vào màu.',
 ['Đỏ đậm vẫn khó phân biệt với xanh lá.','','Màu vẫn hữu ích khi chọn đúng cặp.','Nhiều màu càng khó.']),
VQ('b2_junk','Hiệu ứng 3D cho biểu đồ cột gây hại gì?',
 ['Không hại gì, chỉ làm biểu đồ đẹp và có chiều sâu hơn khi trình chiếu cho lãnh đạo','Phối cảnh làm cột phía trước trông to hơn, khó đọc giá trị thật và tăng nhiễu','Làm biểu đồ in nhanh hơn và rõ nét hơn trên giấy','Giúp so sánh dễ hơn vì nhìn được cả mặt trên của cột từ nhiều góc nhìn'], 1,
 '3D thêm mặt bên, bóng và góc nhìn: <b>mực không thuộc dữ liệu</b>, còn làm méo cảm nhận độ dài. Luôn dùng 2D.',
 ['3D làm sai lệch cảm nhận kích thước.','','Không liên quan tốc độ in.','Ngược lại, khó so sánh hơn.']),
VQ('b2_clean','Thứ tự sắp xếp các cột chi nhánh nên là gì?',
 ['Theo bảng chữ cái của tên chi nhánh','Giảm dần theo doanh thu','Ngẫu nhiên để không thiên vị chi nhánh nào','Theo ngày thành lập, từ cũ đến mới'], 1,
 'Chi nhánh không có thứ tự tự nhiên, nên sắp theo giá trị để thấy ngay thứ hạng. Chỉ giữ thứ tự gốc khi có thứ tự tự nhiên (tháng, độ tuổi, cấp bậc).',
 ['Chữ cái không giúp so sánh giá trị.','','Ngẫu nhiên khiến mắt phải tìm kiếm.','Không liên quan câu hỏi doanh thu.']),
VQ('b2_rainbow','Trên trang dashboard, Sàn TMĐT B là màu đỏ ở biểu đồ này nhưng màu xanh ở biểu đồ khác. Vấn đề gì?',
 ['Không sao cả, mỗi biểu đồ có thể dùng bảng màu riêng của nó','Thiếu nhất quán: người xem dễ nhầm kênh; mỗi kênh nên giữ một màu trên toàn bộ dashboard','Màu xanh đẹp hơn nên đổi hết các biểu đồ sang màu xanh cho thống nhất','Nên đổi màu liên tục giữa các biểu đồ cho dashboard sinh động hơn'], 1,
 'Màu là "ngôn ngữ" của dashboard. Khi một kênh có màu cố định, người xem nhận ra ngay ở mọi biểu đồ mà không cần đọc chú giải.',
 ['Gây nhầm lẫn đáng kể.','','Vấn đề là nhất quán, không phải đẹp.','Đổi màu liên tục gây rối.'])
]},

/* ============================ M4 · BÀI 3 ============================ */
{
id:'m4l3', module:'m4', no:3, vizPin:true,
title:'Phát hiện biểu đồ lừa dối & sai lệch số liệu',
summary:'Cắt trục Y, chọn khung thời gian có lợi, 2 trục Y, phóng đại diện tích, tương quan giả và % trên nền nhỏ.',
time:'35 phút',
sections:[
{ic:'✂️', h:'Cắt trục Y (trục tung)', viz:'c3_trunc', html:`
<p>Khi trục Y của biểu đồ cột không bắt đầu từ 0, chênh lệch nhỏ trông như rất lớn. Kho B chỉ hơn Kho A <b>1,3 điểm %</b> nhưng cột trông cao gấp mấy lần.</p>
<ul><li><b>Cột: luôn bắt đầu từ 0.</b></li><li>Đường: có thể không bắt đầu từ 0 để thấy biến động, nhưng phải ghi rõ thang đo.</li></ul>`},
{ic:'🍒', h:'Chọn khung thời gian có lợi (Cherry-picking)', viz:'c3_cherry_full', html:`
<p>Chỉ cắt ra 3 tháng tăng (chấm xanh) để nói "tăng mạnh", trong khi cả năm đang giảm. Luôn hỏi: <b>"Nếu xem dài hơn thì sao?"</b></p>`},
{ic:'⚖️', h:'Hai trục Y & phóng đại diện tích', viz:'c3_dual', html:`
<ul><li>Hai trục Y với thang khác nhau có thể khiến 2 đường trông "song hành" hay "cắt nhau" tuỳ ý người vẽ.</li>
<li>Vẽ giá trị bằng hình tròn: gấp đôi bán kính thì diện tích gấp <b>4 lần</b>.</li></ul>`},
{ic:'🔗', h:'Tương quan giả & các bẫy số liệu', viz:'c3_spur', html:`
<ul><li>Hai đường cùng lên xuống chưa chắc cái này gây ra cái kia. Có thể có <b>biến gây nhiễu</b> (Confounder), ví dụ thời tiết nóng làm tăng cả quạt và trà sữa.</li>
<li>% tăng trên <b>nền nhỏ</b>: 5 → 20 đơn là +300% nhưng chỉ thêm 15 đơn.</li>
<li>Biểu đồ <b>luỹ kế</b> luôn đi lên, có thể che giấu việc tăng trưởng mới đang chậm lại.</li>
<li><b>Mẫu nhỏ</b>: 5 sao từ 2 lượt đánh giá không đáng tin bằng 4,6 sao từ 850 lượt.</li></ul>`}
],
caseStudy:M4_CASE + `<p>Bài 3: bạn kiểm tra các biểu đồ trong báo cáo của các phòng ban trước khi gửi Ban giám đốc. Nhiệm vụ: phát hiện biểu đồ gây hiểu lầm.</p>`,
recap:[
{q:'(Ôn Bài 2) Data-Ink Ratio cao nghĩa là gì?', o:['Biểu đồ có nhiều chi tiết trang trí giúp người xem hứng thú','Phần lớn nét vẽ dùng để thể hiện dữ liệu, ít nhiễu','Biểu đồ dùng nhiều màu nổi bật để làm nổi số liệu','Biểu đồ to, chiếm cả trang'], a:1, e:'Data-Ink Ratio cao = ít "mực thừa".'},
{q:'(Ôn Bài 2) Cách dùng màu hiệu quả nhất trên một biểu đồ cột?', o:['Mỗi cột một màu cho dễ phân biệt khi trình chiếu','Xám cho tất cả, 1 màu nhấn cho điểm cần chú ý','Toàn màu đỏ cho nổi bật','Màu cầu vồng theo thứ tự cột từ trái sang phải'], a:1, e:'Xám + <b>1 màu nhấn</b> có chủ đích.'},
{q:'(Ôn Bài 2) Thẻ KPI cần có gì ngoài con số?', o:['So sánh với kỳ trước hoặc mục tiêu','Hình nền theo chủ đề','Hiệu ứng 3D cho nổi','Chú giải dài giải thích cách tính'], a:0, e:'Không có so sánh thì không biết tốt hay xấu.'},
{q:'(Ôn Bài 2) Biểu đồ spaghetti 6 đường nên sửa thế nào?', o:['Thêm màu cho mỗi đường dễ phân biệt và dày hơn','Làm xám đường phụ, tô màu đường chính, ghi nhãn trực tiếp','Đổi sang biểu đồ tròn theo tỉ trọng','Xoá trục cho đỡ rối và lưới cho đỡ rối'], a:1, e:'Tập trung vào câu chuyện chính.'},
{q:'(Ôn Bài 2) Tỉ lệ hoàn hàng tăng nên tô màu gì?', o:['Xanh lá vì mũi tên đang đi lên so với tháng trước','Đỏ/cảnh báo vì đây là chỉ số càng thấp càng tốt','Tím cho khác các thẻ khác để dễ nhận ra','Không tô, để màu trung tính cho khách quan'], a:1, e:'Màu theo ý nghĩa tốt/xấu, không theo hướng mũi tên.'}
],
questions:[
VQ('c3_trunc','Nhìn nhanh biểu đồ, người xem dễ nghĩ gì?',
 ['Hai kho gần như ngang nhau, chênh rất ít','Kho B vượt trội, tốt hơn Kho A gấp nhiều lần','Kho A tốt hơn Kho B một chút','Không thể so sánh vì khác quy mô'], 1,
 'Trục Y bắt đầu từ <b>96,8%</b>, nên cột Kho A chỉ cao 0,3 đơn vị và Kho B cao 1,6 đơn vị: trông gấp hơn 5 lần. Đây là chính là cách biểu đồ đánh lừa mắt.',
 ['Đây là thực tế, nhưng hình vẽ lại khiến người xem nghĩ khác.','','Kho A thấp hơn.','Vẫn so sánh được, chỉ là bị phóng đại.']),
VQ('c3_trunc','Chênh lệch thực tế giữa 2 kho là bao nhiêu?',
 ['5 lần (theo độ dài cột)','1,3 điểm % (98,4% so với 97,1%)','13 điểm % (98,4% − 85,4%)','50% (một nửa)'], 1,
 '98,4 − 97,1 = <b>1,3 điểm %</b>. Cả hai kho đều giao đúng hạn trên 97%: rất sát nhau.',
 ['"5 lần" là ảo giác do cắt trục.','','Nhầm vị trí dấu phẩy.','Không có phép tính nào ra 50%.']),
VQ('c3_full','Vì sao biểu đồ CỘT bắt buộc phải bắt đầu từ 0?',
 ['Vì đó là quy định mặc định của Excel và các phần mềm vẽ biểu đồ','Vì người xem so sánh độ dài cột; cắt trục làm tỉ lệ độ dài không còn đúng với tỉ lệ giá trị','Vì số 0 làm biểu đồ cân đối và đẹp hơn khi in ra giấy, nhất là khi trình chiếu','Không bắt buộc, có thể cắt trục để thấy rõ chênh lệch giữa các cột và dễ thuyết phục người xem hơn'], 1,
 'Bản trục từ 0 đang ghim cho thấy đúng sự thật: 2 cột gần bằng nhau. Với cột, <b>độ dài = giá trị</b>, nên mọi điểm bắt đầu khác 0 đều làm sai tỉ lệ.',
 ['Không phải quy định phần mềm mà là nguyên tắc nhận thức.','','Không liên quan thẩm mỹ.','Với cột thì bắt buộc.']),
VQ('c3_trunc','Với biểu đồ ĐƯỜNG theo thời gian, trục Y không bắt đầu từ 0 có được không?',
 ['Không bao giờ được, mọi biểu đồ đều phải bắt đầu từ 0 như biểu đồ cột','Được, khi mục đích là thấy biến động nhỏ, miễn ghi rõ thang đo và không cố ý phóng đại','Chỉ được khi dữ liệu có số âm, còn lại phải bắt đầu từ 0','Bắt buộc phải cắt trục, nếu không đường sẽ luôn trông phẳng lì'], 1,
 'Đường mã hoá giá trị bằng <b>vị trí</b>, không phải độ dài, nên có thể "zoom" vào vùng biến động (ví dụ nhiệt độ 36–40°C). Nhưng cần trung thực và ghi chú rõ.',
 ['Đường được phép, cột thì không.','','Không liên quan số âm.','Không bắt buộc.']),
VQ('c3_cherry_short','Báo cáo chỉ đưa 3 tháng 4–6 để kết luận "doanh thu tăng mạnh". Đây là lỗi gì?',
 ['Cắt trục Y để phóng đại mức tăng','Chọn khung thời gian có lợi (Cherry-picking)','Tương quan giả giữa tháng và doanh thu','Không có lỗi vì số liệu 3 tháng là thật'], 1,
 'Người làm báo cáo chọn đúng đoạn đẹp nhất. Ngoài ra trục Y bắt đầu từ 400 càng làm đoạn tăng trông dốc hơn.',
 ['Có cắt trục nhưng lỗi chính là chọn khung thời gian.','','Không có 2 biến nào được so sánh.','Có lỗi đáng kể.']),
VQ('c3_cherry_full','Xem đủ 12 tháng, xu hướng thật là gì?',
 ['Doanh thu tăng đều cả năm, tháng 4–6 là giai đoạn tăng mạnh nhất','Doanh thu giảm từ 720 xuống 370 triệu; tháng 4–6 chỉ là hồi phục ngắn sau cú tụt tháng 4','Doanh thu đi ngang cả năm, chỉ dao động nhẹ quanh 500 triệu triệu đồng mỗi tháng','Tháng 6 là đỉnh của năm, sau đó giảm nhẹ vì hết mùa cao điểm và các tháng cuối năm'], 1,
 'Chấm xanh (tháng 4–6) nằm trong một xu hướng <b>giảm</b> dài. Đỉnh là tháng 1 (720). Kết luận "tăng mạnh" là sai bản chất.',
 ['Cả năm giảm gần một nửa.','','Có xu hướng giảm rõ.','Tháng 6 chỉ 480, thấp hơn nhiều so với tháng 1.']),
VQ('c3_dual','Biểu đồ 2 trục Y này khiến người xem nghĩ gì sai?',
 ['Chi phí quảng cáo giảm dần trong khi doanh thu tăng lên nhờ ngân sách được dùng hiệu quả','Doanh thu tăng nhanh tương xứng với chi phí quảng cáo, trong khi thực tế chi phí tăng gấp đôi mà doanh thu chỉ tăng khoảng 9%','Doanh thu giảm theo thời gian dù chi phí quảng cáo tăng nên cần cắt quảng cáo ngay','Không có gì sai, hai trục Y giúp so sánh trực tiếp hai đường mà không cần thêm gì nữa'], 1,
 'Hai đường trông dốc như nhau vì mỗi trục có thang riêng (trái 80–220, phải 890–990). Thực tế: chi phí 100 → 200 (<b>+100%</b>), doanh thu 900 → 980 (<b>+8,9%</b>).',
 ['Chi phí tăng.','','Doanh thu vẫn tăng nhẹ.','Hình ảnh gây hiểu lầm nghiêm trọng.']),
VQ('c3_dual','Cách trình bày trung thực hơn là gì?',
 ['Giữ 2 trục nhưng đổi màu hai đường cho tương phản hơn, giữ nguyên thang đo của mỗi trục','Vẽ chỉ số tỉ lệ ROAS (doanh thu ÷ chi phí QC) theo tháng, hoặc tách thành 2 biểu đồ riêng','Bỏ đường chi phí, chỉ giữ đường doanh thu cho gọn và ghi chú chi phí ở phần chân trang','Dùng biểu đồ tròn cho chi phí và doanh thu từng tháng để thấy tỉ trọng mỗi phần'], 1,
 'ROAS giảm từ 900/100 = <b>9,0</b> xuống 980/200 = <b>4,9</b>: mỗi đồng quảng cáo mang về ít doanh thu hơn. Một đường ROAS kể đúng câu chuyện.',
 ['Đổi màu không sửa được thang đo.','','Bỏ chi phí làm mất thông tin quan trọng.','Tròn không thể hiện thời gian.']),
VQ('c3_spur','Quạt máy và trà sữa lên xuống cùng nhau. Kết luận nào đúng?',
 ['Bán nhiều quạt làm người ta khát nên uống trà sữa nhiều hơn','Hai chỉ số tương quan, nhưng nhiều khả năng cùng do một nguyên nhân thứ ba: thời tiết nóng','Trà sữa bán chạy kéo theo người ta mua quạt nhiều hơn','Dữ liệu sai vì hai sản phẩm không liên quan nên không thể cùng lên xuống'], 1,
 'Cả hai cùng đỉnh vào tháng 6–7 (mùa hè). <b>Tương quan không phải nhân quả</b>. Nhiệt độ là biến gây nhiễu tác động lên cả hai.',
 ['Không có cơ chế hợp lý nào.','','Ngược chiều cũng vô lý.','Dữ liệu có thể đúng, chỉ là cách hiểu sai.']),
VQ('c3_spur','Yếu tố "thời tiết nóng" trong ví dụ trên gọi là gì?',
 ['Ngoại lệ (Outlier)','Biến gây nhiễu (Confounder)','Trung vị (Median)','KPI (chỉ số theo dõi)'], 1,
 'Biến gây nhiễu ảnh hưởng đến cả 2 biến đang xét, tạo ra tương quan giả giữa chúng.',
 ['Ngoại lệ là giá trị bất thường, khác khái niệm.','','Trung vị là số đứng giữa.','KPI là chỉ số hiệu quả.']),
VQ('c3_spur','Muốn chứng minh một chương trình khuyến mãi thật sự GÂY RA tăng doanh thu, cần làm gì?',
 ['Vẽ 2 đường doanh thu và khuyến mãi chồng lên nhau để thấy chúng đi cùng nhau','Làm thử nghiệm A/B: chia ngẫu nhiên khách thành nhóm có và không có khuyến mãi rồi so sánh','Hỏi ý kiến sếp và đội bán hàng xem khuyến mãi có hiệu quả không','Chạy khuyến mãi lâu hơn rồi so doanh thu trước và sau chương trình'], 1,
 'Thử nghiệm có <b>nhóm đối chứng ngẫu nhiên</b> loại bỏ được biến gây nhiễu (mùa vụ, thời tiết...). Đó là cách chuẩn để nói về nhân quả.',
 ['Hai đường chồng nhau chỉ cho thấy tương quan.','','Ý kiến không phải bằng chứng.','Thời gian dài hơn không loại được yếu tố khác.']),
VQ('c3_bubble','Doanh thu tăng gấp đôi (2 → 4 tỷ) nhưng hình tròn trông lớn gấp mấy lần?',
 ['Gấp 2 lần, đúng tỉ lệ với doanh thu vì vẽ theo đúng số liệu','Khoảng gấp 4 lần, vì bán kính gấp đôi làm diện tích gấp 4','Gấp 8 lần vì hình tròn là khối cầu nên trông lớn hơn nhiều','Bằng nhau vì cùng là hình tròn dù doanh thu đã thay đổi'], 1,
 'Diện tích hình tròn = π × r². Bán kính 22 → 44 (gấp 2) thì diện tích gấp <b>4 lần</b>. Mắt người cảm nhận diện tích, nên tăng trưởng bị phóng đại gấp đôi.',
 ['Đó là giá trị thật, nhưng hình vẽ lại khác.','','Gấp 8 là thể tích hình cầu, không phải hình tròn phẳng.','Hai hình rõ ràng khác kích thước.']),
VQ('c3_cum','Biểu đồ luỹ kế người dùng luôn đi lên. Nó có thể che giấu điều gì?',
 ['Không che giấu gì, đường đi lên là tăng trưởng tốt của sản phẩm','Số người dùng MỚI mỗi tháng đang giảm (5.000 → 1.800), tăng trưởng đang chậm lại','Người dùng đang tăng tốc, mỗi tháng mới nhiều hơn tháng trước, đúng như tốc độ tăng trưởng','Dữ liệu bị thiếu vài tháng nên đường trông mượt và không thấy được các điểm gãy'], 1,
 'Luỹ kế chỉ cộng thêm nên không bao giờ đi xuống. Nhìn kỹ: độ dốc thoải dần. Mỗi tháng thêm 5.000, 4.600, 4.100... rồi chỉ còn 1.800.',
 ['Luỹ kế luôn che giấu sự chậm lại.','','Ngược lại, đang chậm lại.','Đủ 8 tháng.']),
VQ('c3_cum','Cách trình bày đúng để thấy sức khoẻ tăng trưởng là gì?',
 ['Giữ luỹ kế và tô màu xanh cho phần tăng trưởng để người xem thấy rõ hơn','Vẽ số người dùng MỚI theo từng tháng (không luỹ kế), có thể kèm tỉ lệ MoM','Đổi sang biểu đồ tròn theo tỉ trọng từng tháng của năm','Bỏ trục Y để người xem tập trung vào hình dáng đường của số người dùng luỹ kế'], 1,
 'Số mới theo tháng sẽ cho thấy đường đi xuống rõ ràng: đây mới là tín hiệu cảnh báo cần báo cáo.',
 ['Màu không đổi bản chất.','','Tròn không thể hiện thời gian.','Bỏ trục càng khó hiểu.']),
VQ('c3_pct','Báo cáo khen "Ứng dụng chat tăng 300%, vượt xa Sàn TMĐT A chỉ tăng 10%". Biết Ứng dụng chat từ 5 lên 20 đơn, Sàn TMĐT A từ 4.000 lên 4.400 đơn. Kết luận đúng?',
 ['Ứng dụng chat đóng góp tăng trưởng nhiều nhất vì % tăng cao nhất','% của Ứng dụng chat lớn vì nền rất nhỏ: chỉ thêm 15 đơn, còn Sàn TMĐT A thêm 400 đơn','Sàn TMĐT A đang giảm vì chỉ tăng 10%, thấp nhất trong các kênh','Nên dồn toàn bộ ngân sách cho Ứng dụng chat để nhân rộng mức tăng 300%'], 1,
 '% tăng trưởng trên <b>nền nhỏ</b> dễ phóng đại. Luôn đặt cạnh <b>số tuyệt đối</b>: +15 đơn so với +400 đơn.',
 ['Về số tuyệt đối Ứng dụng chat đóng góp ít nhất.','','Sàn TMĐT A vẫn tăng 10%.','Quyết định dựa trên % nền nhỏ là rủi ro.']),
VQ('c3_pct','Nên sửa biểu đồ tăng trưởng % này thế nào?',
 ['Bỏ Ứng dụng chat khỏi báo cáo vì số đơn quá nhỏ, không đáng nêu','Ghi kèm số đơn trước và sau (5 → 20, 4.000 → 4.400) hoặc vẽ thêm biểu đồ số đơn tăng thêm','Tô Ứng dụng chat màu xanh để người xem biết đây là kênh tăng tốt nhất','Dùng trục logarit cho % tăng để cột 300% không quá dài so với cột 10%'], 1,
 'Hiển thị <b>cả % lẫn số tuyệt đối</b> để người xem tự đánh giá quy mô.',
 ['Không nên giấu dữ liệu.','','Màu không giải quyết vấn đề nền nhỏ.','Logarit khó hiểu với người không chuyên.']),
VQ('c3_multi','Biểu đồ tròn khảo sát này sai ở đâu?',
 ['Màu không đẹp, các lát quá giống nhau nên khó phân biệt trên màn hình nhỏ','Câu hỏi cho chọn nhiều đáp án nên tổng là 130%, không thể là các phần của một tổng; nên dùng cột ngang','Thiếu tiêu đề và chú giải nên không rõ đang hỏi gì của cuộc khảo sát','Quá ít lát, nên gộp thêm các lựa chọn khác cho đủ cho tròn 100%'], 1,
 '55 + 45 + 30 = <b>130%</b>. Biểu đồ tròn ngầm nói "tổng = 100%" nên mỗi lát bị hiển thị sai kích thước. Dùng cột: "55% người chọn Giá rẻ".',
 ['Màu không phải vấn đề.','','Có tiêu đề rồi.','Số lát không phải vấn đề, tổng mới là vấn đề.']),
VQ('c3_small','Sản phẩm nào thực sự được khách đánh giá tốt nhất?',
 ['SP A vì 5,0 điểm là điểm tối đa, các sản phẩm khác đều thấp hơn','SP B: 4,6 điểm từ 850 lượt đáng tin hơn nhiều so với 5,0 từ chỉ 2 lượt','SP C vì nhiều lượt đánh giá nhất, chứng tỏ khách quan tâm nhất','Không biết được vì thang điểm khác nhau giữa các nhóm khách hàng'], 1,
 '2 lượt đánh giá có thể chỉ là người quen. <b>Cỡ mẫu</b> càng lớn, điểm trung bình càng ổn định. SP B vừa điểm cao vừa mẫu lớn.',
 ['Mẫu 2 lượt quá nhỏ để tin.','','Nhiều lượt nhưng điểm thấp hơn B.','Có thể đánh giá khi xét cỡ mẫu.']),
VQ('c3_trunc','Biểu đồ trong báo cáo không ghi đơn vị và nguồn dữ liệu. Vì sao đó là vấn đề?',
 ['Không vấn đề gì, người xem tự hiểu từ bối cảnh báo cáo','Người xem không biết số là %, đơn hay triệu đồng, cũng không kiểm chứng được nguồn','Vì trông xấu và thiếu chuyên nghiệp khi in ra và khó trình chiếu','Vì máy tính không đọc được biểu đồ thiếu đơn vị khi xuất file sang định dạng khác'], 1,
 'Mỗi biểu đồ cần: <b>tiêu đề, đơn vị, nguồn, thời gian</b>. Thiếu chúng là dễ hiểu sai hoặc không tin được.',
 ['Đây là lỗi trình bày quan trọng.','','Không chỉ là thẩm mỹ.','Vấn đề là người đọc, không phải máy.']),
VQ('c3_full','Điều nào KHÔNG phải dấu hiệu biểu đồ lừa dối?',
 ['Trục Y của biểu đồ cột bắt đầu từ 96,8','Chỉ hiển thị 3 tháng đẹp nhất','Dùng 2 màu khác nhau cho 2 kho để phân biệt','Hai trục Y có thang đo khác nhau'], 2,
 'Dùng màu để phân biệt nhóm là bình thường. Ba lựa chọn còn lại là các "cờ đỏ" kinh điển: <b>cắt trục, cherry-picking, 2 trục Y</b>.',
 ['Đây là cắt trục, dấu hiệu lừa dối.','Đây là cherry-picking.','','Đây là bẫy 2 trục Y.'])
]},

/* ============================ M4 · BÀI 4 ============================ */
{
id:'m4l4', module:'m4', no:4, vizPin:true,
title:'Kể chuyện bằng dữ liệu (Data Storytelling)',
summary:'Bối cảnh → Xung đột/Vấn đề → Giải pháp hành động. Tiêu đề là kết luận, chú thích đúng chỗ, đề xuất cụ thể.',
time:'35 phút',
sections:[
{ic:'🎬', h:'Cấu trúc 3 hồi: Bối cảnh → Xung đột → Giải pháp', viz:'d4_ret', html:`
<ol><li><b>Bối cảnh</b>: mọi thứ đang thế nào, vì sao chỉ số này quan trọng. "Tỉ lệ khách quay lại ổn định ~42% suốt nửa đầu năm."</li>
<li><b>Xung đột / Vấn đề</b>: điều gì thay đổi, mất bao nhiêu. "Từ tháng 7 giảm còn 31%, mất 11 điểm %."</li>
<li><b>Giải pháp hành động</b>: làm gì, ai làm, khi nào, kỳ vọng ra sao.</li></ol>
<p>Cấu trúc này còn gọi là <b>SCR</b> (Situation – Complication – Resolution).</p>`},
{ic:'🏷️', h:'Tiêu đề là kết luận & chú thích đúng chỗ', viz:'d4_ship', html:`
<ul><li>Tiêu đề mô tả: "Số ngày giao hàng theo tháng" → người xem phải tự tìm ý.</li>
<li>Tiêu đề kết luận (Action title): "Thời gian giao tăng gần gấp đôi từ tháng 7" → hiểu ngay.</li>
<li>Thêm <b>chú thích</b> (Annotation) ngay tại điểm quan trọng: "Đổi đơn vị vận chuyển".</li></ul>`},
{ic:'💡', h:'Từ mô tả → Insight → Hành động', viz:'d4_seg', html:`
<ul><li>Mô tả: "Nhóm giao 4 ngày có tỉ lệ quay lại 27%."</li>
<li><b>Insight</b>: "Giao từ 4 ngày trở lên, khả năng khách quay lại giảm gần một nửa so với giao ≤ 2 ngày (48%)."</li>
<li>Hành động: "Ưu tiên giữ thời gian giao ≤ 3 ngày ở các tỉnh chậm nhất."</li>
<li>Luôn tự hỏi <b>"Vậy thì sao?"</b> (So what?) sau mỗi con số.</li></ul>`},
{ic:'🧱', h:'Đề xuất có số liệu & mở đầu bằng kết luận', viz:'d4_wf', html:`
<ul><li>Người bận rộn (CEO) cần <b>kết luận và đề xuất trước</b>, chi tiết sau (nguyên tắc kim tự tháp).</li>
<li>Biểu đồ thác nước (Waterfall) tách một thay đổi lớn thành các phần đóng góp.</li>
<li>Đề xuất tốt có: <b>việc cụ thể, người phụ trách, thời hạn, chi phí, kết quả kỳ vọng, cách đo</b>.</li>
<li>Thử nhỏ trước (Pilot) rồi mới áp dụng toàn bộ.</li></ul>`}
],
caseStudy:M4_CASE + `<p>Bài 4: tỉ lệ khách quay lại của ShopVui giảm mạnh từ tháng 7/2025. Cuối tháng 6, công ty đã đổi sang đơn vị vận chuyển giá rẻ hơn. Bạn cần kể câu chuyện này cho Ban giám đốc trong 5 phút và đề xuất hành động.</p>`,
recap:[
{q:'(Ôn Bài 3) Biểu đồ cột có trục Y bắt đầu từ 96,8% gây ra vấn đề gì?', o:['Phóng đại chênh lệch nhỏ thành rất lớn','Làm biểu đồ chính xác hơn khi đọc số','Không vấn đề gì nếu có ghi số','Làm mất một phần dữ liệu'], a:0, e:'Cột phải bắt đầu từ 0.'},
{q:'(Ôn Bài 3) Chỉ cắt ra 3 tháng tăng trong một năm đang giảm là lỗi gì?', o:['Cherry-picking','Data-Ink Ratio','Heatmap','Drill-down'], a:0, e:'Chọn khung thời gian có lợi.'},
{q:'(Ôn Bài 3) Hai chỉ số cùng tăng giảm chứng tỏ điều gì?', o:['Cái này chắc chắn gây ra cái kia, đủ để kết luận','Chúng tương quan, nhưng chưa chắc có quan hệ nhân quả','Dữ liệu sai vì trùng hợp quá giữa hai chỉ số','Phải xoá bớt một chỉ số cho gọn tránh trùng lặp'], a:1, e:'Tương quan ≠ nhân quả; cần thử nghiệm A/B.'},
{q:'(Ôn Bài 3) "Tăng 300%" từ 5 lên 20 đơn nên trình bày thế nào?', o:['Chỉ ghi 300% cho nổi bật','Ghi kèm số tuyệt đối (+15 đơn)','Bỏ đi vì số quá nhỏ','Tô đỏ để cảnh báo'], a:1, e:'% trên nền nhỏ cần kèm số tuyệt đối.'},
{q:'(Ôn Bài 3) Biểu đồ luỹ kế có thể che giấu điều gì?', o:['Sự chậm lại của tăng trưởng mới','Tổng số người dùng đến hiện tại','Đơn vị của trục Y và thang đo','Không che giấu gì cả, chỉ là tổng cộng dồn'], a:0, e:'Luỹ kế luôn đi lên dù số mới đang giảm.'}
],
questions:[
VQ('d4_ret','Thứ tự đúng của một câu chuyện dữ liệu là gì?',
 ['Giải pháp → Bối cảnh → Vấn đề → Biểu đồ minh hoạ','Bối cảnh → Xung đột/Vấn đề → Giải pháp hành động','Vấn đề → Giải pháp → Bối cảnh → Phụ lục số liệu','Chỉ cần đưa biểu đồ, người xem sẽ tự hiểu câu chuyện'], 1,
 'Bối cảnh giúp người nghe hiểu "bình thường là thế nào" (42%), xung đột cho thấy "điều gì đã đổi" (còn 31%), giải pháp trả lời "giờ làm gì". Đây là cấu trúc <b>SCR</b>.',
 ['Đưa giải pháp khi chưa nói vấn đề, người nghe không hiểu vì sao cần.','','Bối cảnh phải đi trước để tạo mốc so sánh.','Biểu đồ không tự kể chuyện.']),
VQ('d4_ret','Tiêu đề nào tốt nhất cho biểu đồ đang ghim?',
 ['Biểu đồ tỉ lệ khách quay lại của cửa hàng năm 2025 (theo tháng)','Tỉ lệ khách quay lại giảm từ 42% xuống 31% kể từ khi đổi đơn vị vận chuyển','Số liệu khách hàng quay lại theo từng tháng trong năm 2025 của cửa hàng','Tỉ lệ quay lại (%) theo tháng 1–12 năm 2025 (đơn vị: %)'], 1,
 'Tiêu đề kết luận (Action title) nói luôn <b>điều gì xảy ra + bao nhiêu + khi nào</b>. Người xem hiểu ý chính trước khi nhìn biểu đồ.',
 ['Chỉ mô tả, không có ý.','','Quá chung chung.','Đúng nhưng chỉ là mô tả trục.']),
VQ('d4_ret','Phần "Bối cảnh" nên nói gì?',
 ['Chi tiết thuật toán phân tích và cách làm sạch dữ liệu đã dùng trong báo cáo để người nghe tin vào kết quả','Trong 6 tháng đầu năm, tỉ lệ khách quay lại ổn định khoảng 41–43%, và khách quay lại là nguồn doanh thu quan trọng','Đề xuất đổi đơn vị vận chuyển ngay từ đầu để tiết kiệm thời gian của người nghe và tập trung vào hành động','Danh sách đầy đủ 12 con số tỉ lệ quay lại theo từng tháng trong năm để người nghe tự so sánh'], 1,
 'Bối cảnh tạo <b>mốc bình thường</b> và cho thấy vì sao chỉ số này đáng quan tâm, để phần xung đột có sức nặng.',
 ['Người nghe không cần phương pháp ở phần mở đầu.','','Đó là phần giải pháp.','Đọc số liệu thô không phải kể chuyện.']),
VQ('d4_ret','Phần "Xung đột / Vấn đề" của câu chuyện là gì?',
 ['Tháng 2 có Tết nên số đơn giảm mạnh so với tháng 1 do khách về quê','Từ tháng 7, tỉ lệ quay lại giảm liên tục và dừng ở 31%, thấp hơn 11 điểm % so với trước','Tháng 1 là tháng có tỉ lệ quay lại cao nhất năm nhờ đợt khuyến mãi đầu năm','Công ty mới có đủ 12 tháng dữ liệu để phân tích một cách đầy đủ'], 1,
 '42% → 31% = mất <b>11 điểm %</b>, xảy ra ngay sau mốc tam giác đỏ (đổi đơn vị vận chuyển cuối tháng 6).',
 ['Không liên quan biểu đồ này.','','Tháng 2 mới là 43% cao nhất, và đây không phải vấn đề.','Đó là mô tả dữ liệu.']),
VQ('d4_ret','Chú thích "Đổi đơn vị vận chuyển" nên đặt ở đâu trên biểu đồ?',
 ['Ở chú giải cuối trang để biểu đồ gọn và không che dữ liệu','Ngay tại mốc cuối tháng 6, nơi đường bắt đầu gãy xuống','Ở tháng 1, đầu trục thời gian để người xem đọc trước tiên','Không cần chú thích, người xem tự đoán vì đã có tiêu đề'], 1,
 'Chú thích đặt <b>đúng chỗ</b> giúp người xem nối "sự kiện" với "hệ quả" mà không cần giải thích bằng lời.',
 ['Để xa khiến người xem phải đi tìm.','','Tháng 1 không có sự kiện.','Thiếu chú thích, người xem không biết vì sao giảm.']),
VQ('d4_ship','Biểu đồ số ngày giao hàng đóng vai trò gì trong câu chuyện?',
 ['Phần mở đầu giới thiệu bối cảnh chung của công ty và đội vận chuyển trong năm 2025','Bằng chứng cho nguyên nhân: từ tháng 7 thời gian giao tăng từ ~2,1 lên 3,4–3,9 ngày, trùng thời điểm khách quay lại giảm','Phần giải pháp, đề xuất đổi đối tác giao hàng cho các tỉnh có tốc độ giao chậm','Không liên quan, chỉ là biểu đồ phụ thêm cho đủ trang, có thể bỏ đi khi trình bày'], 1,
 'Biểu đồ này nối "vấn đề" với "nguyên nhân". Cột đỏ bắt đầu đúng tháng 7, cùng lúc đường tỉ lệ quay lại gãy xuống.',
 ['Không phải lời chào.','','Đây là bằng chứng, chưa phải giải pháp.','Rất liên quan.']),
VQ('d4_ship','Câu nào là INSIGHT chứ không chỉ là mô tả?',
 ['Tháng 9 thời gian giao trung bình là 3,8 ngày, cao nhất năm so với các tháng trước','Thời gian giao gần như tăng gấp đôi (2,1 → 3,8 ngày) đúng lúc khách quay lại giảm, nhiều khả năng là nguyên nhân chính','Có 12 cột trên biểu đồ, mỗi cột ứng với một tháng của năm 2025','Tháng 2 giao trung bình 2,0 ngày, thấp nhất năm so với các tháng khác'], 1,
 'Insight = <b>phát hiện + ý nghĩa</b>. Câu đúng vừa so sánh trước/sau, vừa nối với vấn đề kinh doanh.',
 ['Chỉ đọc 1 con số.','','Mô tả hình vẽ.','Chỉ đọc 1 con số.']),
VQ('d4_seg','Insight chính của biểu đồ theo nhóm thời gian giao là gì?',
 ['Khách được giao ≤ 2 ngày lại là nhóm ít quay lại nhất so với các nhóm còn lại','Khi giao từ 4 ngày trở lên, tỉ lệ quay lại giảm còn 27% và 18%, khoảng một nửa trở xuống so với 48% khi giao ≤ 2 ngày','Thời gian giao không ảnh hưởng đến tỉ lệ quay lại theo số liệu của 4 nhóm','Nhóm giao 3 ngày là nhóm có tỉ lệ quay lại tệ nhất trong 4 nhóm đã chia'], 1,
 '48% → 27% (4 ngày) → 18% (≥ 5 ngày). Màu đỏ nhấn đúng 2 nhóm có vấn đề.',
 ['Ngược lại, nhóm ≤ 2 ngày quay lại nhiều nhất.','','Có khác biệt rất rõ.','Nhóm 3 ngày vẫn 41%.']),
VQ('d4_seg','Vì sao vẫn nên thận trọng khi nói "giao chậm GÂY RA khách không quay lại"?',
 ['Vì biểu đồ dùng màu đỏ nên dễ gây cảm giác tiêu cực khi trình bày cho lãnh đạo','Vì đây mới là tương quan; có thể có yếu tố khác (vùng xa, loại sản phẩm) nên cần thử nghiệm để khẳng định','Vì dữ liệu chỉ có 4 nhóm nên không tính được gì hay kiểm chứng gì thêm','Không cần thận trọng, số liệu đã quá rõ ràng và đủ để khẳng định nguyên nhân'], 1,
 'Bài 3 đã học: <b>tương quan ≠ nhân quả</b>. Khách ở tỉnh xa vừa giao lâu vừa có thể ít mua online. Kể chuyện trung thực là nói rõ mức độ chắc chắn.',
 ['Màu không ảnh hưởng tính nhân quả.','','Số nhóm không phải vấn đề chính.','Cần thận trọng để không đề xuất sai.']),
VQ('d4_seg','Sau insight này, câu "Vậy thì sao?" (So what?) nên được trả lời thế nào?',
 ['Vậy thì vẽ thêm biểu đồ chi tiết theo từng tỉnh và từng tháng','Nếu đưa thời gian giao về ≤ 3 ngày ở các khu vực chậm, có thể lấy lại phần lớn khách quay lại đã mất','Vậy thì giảm giá toàn bộ để kéo khách cũ quay lại trong 3 tháng tới','Vậy thì không làm gì, chờ thêm dữ liệu quý sau để chắc chắn hơn'], 1,
 '"So what" biến insight thành <b>hướng hành động</b> gắn trực tiếp với nguyên nhân (vận chuyển), thay vì giải pháp chung chung.',
 ['Thêm biểu đồ không phải hành động kinh doanh.','','Giảm giá không xử lý gốc rễ (giao chậm).','Bỏ qua sẽ tiếp tục mất khách.']),
VQ('d4_wf','Biểu đồ thác nước (Waterfall) đang ghim dùng để làm gì?',
 ['Xem tỉ trọng doanh thu của từng kênh trong quý','Tách sự thay đổi doanh thu 5,0 → 4,3 tỷ thành từng phần đóng góp tăng/giảm','Xem xu hướng doanh thu trong 12 tháng của năm 2025','So sánh quan hệ giữa 2 biến số là doanh thu và chi phí'], 1,
 'Thác nước bắt đầu từ giá trị đầu, cộng/trừ từng yếu tố, kết thúc ở giá trị cuối: 5,0 − 0,9 + 0,3 − 0,1 = <b>4,3 tỷ</b>.',
 ['Tỉ trọng dùng tròn/cột chồng.','','Xu hướng dùng đường.','Hai biến dùng Scatter.']),
VQ('d4_wf','Yếu tố nào kéo doanh thu giảm nhiều nhất?',
 ['AOV giảm (−0,1 tỷ)','Khách quay lại giảm (−0,9 tỷ)','Khách mới tăng (+0,3 tỷ)','Không yếu tố nào nổi bật'], 1,
 'Cột đỏ dài nhất là "Khách quay lại giảm" −0,9 tỷ, lớn gấp 9 lần AOV. Đây là chỗ cần tập trung giải quyết.',
 ['AOV chỉ −0,1 tỷ.','','Khách mới làm tăng +0,3 tỷ.','Có yếu tố giảm rõ.']),
VQ('d4_wf','Khi trình bày con số giảm, cách nói nào giúp Ban giám đốc dễ hình dung nhất?',
 ['"Doanh thu giảm 0,7" và để số liệu chi tiết ở phụ lục','"Doanh thu tháng 9 giảm 0,7 tỷ (−14%) so với tháng 6, trong đó 0,9 tỷ đến từ khách cũ không quay lại"','"Doanh thu có biến động" trong quý vừa qua do nhiều yếu tố khách quan','"Doanh thu giảm nhiều" so với kỳ vọng ban đầu và cần thêm thời gian phân tích'], 1,
 '(5,0 − 4,3) ÷ 5,0 = <b>14%</b>. Nói cả số tuyệt đối, %, mốc so sánh và nguyên nhân chính.',
 ['Thiếu đơn vị và mốc so sánh.','','Quá mơ hồ.','Không có con số cụ thể.']),
VQ('d4_plan','Theo bảng ước tính, nên đề xuất phương án nào?',
 ['Phương án B vì tặng quà khách sẽ vui và quay lại mua tiếp và lan truyền tiếng tốt','Phương án A: chi thêm 0,15 tỷ, thu hồi 0,6 tỷ mỗi tháng, lời ròng khoảng 0,45 tỷ và xử lý đúng nguyên nhân','Cả hai cùng lúc ngay lập tức để lấy lại doanh thu nhanh nhất rồi xem phương án nào hiệu quả hơn','Không làm gì cả, chờ đơn vị vận chuyển tự cải thiện trong vài tháng tới'], 1,
 'A: 0,6 − 0,15 = <b>+0,45 tỷ/tháng</b>. B: 0,3 − 0,5 = <b>−0,2 tỷ/tháng</b> (lỗ) và không sửa việc giao chậm.',
 ['B lỗ 0,2 tỷ mỗi tháng.','','Làm cả hai tốn chi phí và khó biết cái nào hiệu quả.','Không làm thì tiếp tục mất khách.']),
VQ('d4_plan','Trước khi áp dụng phương án A cho toàn quốc, bước khôn ngoan là gì?',
 ['Áp dụng ngay toàn quốc để lấy lại doanh thu sớm nhất trước mùa mua sắm cuối năm','Thử nghiệm (Pilot) ở 1–2 tỉnh trong 4–6 tuần, so sánh với các tỉnh chưa đổi rồi mới mở rộng','Hỏi ý kiến khách qua mạng xã hội xem họ có muốn đổi không trước khi quyết định','Chờ thêm 1 năm dữ liệu để chắc chắn rồi mới quyết định cho từng khu vực'], 1,
 'Pilot có nhóm so sánh vừa giảm rủi ro, vừa <b>kiểm chứng quan hệ nhân quả</b> mà Bài 3 nhắc tới.',
 ['Rủi ro nếu ước tính sai.','','Ý kiến trên mạng không đại diện.','Chờ quá lâu làm mất thêm khách.']),
VQ('d4_plan','Một đề xuất hành động đầy đủ cần những gì?',
 ['Chỉ cần một ý tưởng hay và đủ thuyết phục để Ban giám đốc tự triển khai','Việc cụ thể, người phụ trách, thời hạn, chi phí, kết quả kỳ vọng và chỉ số đo lường','Một biểu đồ đẹp minh hoạ cho vấn đề cùng bảng số liệu đính kèm','Danh sách mọi vấn đề đã phát hiện được trong quá trình phân tích dữ liệu'], 1,
 'Ví dụ: "Phòng Vận hành đổi đối tác giao ở 3 tỉnh trước 15/11, chi phí 0,15 tỷ/tháng, kỳ vọng tỉ lệ quay lại lên lại 38% sau 2 tháng, theo dõi hàng tuần."',
 ['Ý tưởng không có kế hoạch thì không ai làm.','','Biểu đồ chỉ là bằng chứng.','Liệt kê vấn đề không phải đề xuất.']),
VQ('d4_ret','CEO chỉ có 5 phút. Bạn nên mở đầu thế nào?',
 ['Giải thích cách bạn lấy và làm sạch dữ liệu để CEO tin vào con số trước khi đưa ra bất kỳ kết luận nào','Nói ngay kết luận và đề xuất: "Khách quay lại giảm 11 điểm % do giao chậm; đề xuất thử đổi đối tác ở 3 tỉnh, dự kiến lời 0,45 tỷ/tháng"','Đọc lần lượt số liệu của 12 tháng để CEO thấy toàn cảnh rồi mới nói đến nguyên nhân và đề xuất','Hỏi CEO muốn nghe phần nào trước rồi mới bắt đầu trình bày để tránh nói những điều CEO không quan tâm'], 1,
 'Nguyên tắc <b>kim tự tháp</b>: kết luận trước, bằng chứng sau. Nếu bị cắt ngang ở phút thứ 2, CEO vẫn nắm được điều quan trọng nhất.',
 ['Phương pháp để cuối hoặc phụ lục.','','Đọc số thô làm mất thời gian.','Bạn cần chủ động dẫn dắt.']),
VQ('d4_ret','Câu "Ý chính" (Big Idea) nào tốt nhất cho cả bài trình bày?',
 ['Chúng tôi đã phân tích rất nhiều dữ liệu khách hàng trong năm 2025 và có nhiều phát hiện quan trọng cần chia sẻ hôm nay','Giao hàng chậm từ tháng 7 đang làm ShopVui mất khách cũ; đổi đối tác giao nhanh ở 3 tỉnh có thể lấy lại 0,6 tỷ doanh thu mỗi tháng','Dữ liệu khách hàng năm nay có nhiều điểm rất thú vị mà chúng tôi muốn chia sẻ với Ban giám đốc hôm nay','Tỉ lệ quay lại là một chỉ số quan trọng cần theo dõi và cần được cải thiện trong thời gian tới'], 1,
 'Big Idea là <b>1 câu</b> gồm: vấn đề, nguyên nhân, hành động và lợi ích. Mọi biểu đồ trong bài đều phục vụ câu này.',
 ['Không có thông điệp.','','Không có thông điệp.','Chỉ là định nghĩa.']),
VQ('d4_seg','Để thể hiện insight theo 4 nhóm thời gian giao, biểu đồ đang ghim đã làm đúng điều gì?',
 ['Dùng biểu đồ tròn để thấy tỉ trọng của 4 nhóm và tô đỏ nhóm lớn nhất','Dùng cột để so sánh nhóm, tô đỏ 2 nhóm có vấn đề, giữ thứ tự tự nhiên từ nhanh đến chậm','Dùng 4 màu cầu vồng để phân biệt rõ từng nhóm, sắp xếp ngẫu nhiên cho khách quan','Bỏ trục Y để người xem tập trung vào chiều cao cột và ghi số trực tiếp lên từng cột'], 1,
 'Nhóm thời gian có <b>thứ tự tự nhiên</b> (≤ 2 → ≥ 5 ngày) nên giữ thứ tự đó thay vì sắp theo giá trị. Màu nhấn chỉ ra điểm cần hành động.',
 ['Đây là biểu đồ cột.','','Chỉ dùng xám và 1 màu nhấn.','Trục Y vẫn có.']),
VQ('d4_plan','Kết thúc bài trình bày nên như thế nào?',
 ['"Cảm ơn mọi người đã lắng nghe, xin mời đặt câu hỏi" và cảm ơn đội ngũ đã hỗ trợ','Một lời kêu gọi hành động rõ ràng: xin phê duyệt pilot phương án A ở 2 tỉnh, bắt đầu tuần sau, báo cáo kết quả sau 6 tuần','Nhắc lại toàn bộ số liệu đã trình bày theo từng tháng để mọi người nhớ lại các điểm quan trọng','Để mọi người tự thảo luận và tự quyết định bước tiếp theo, sau đó tổng hợp ý kiến gửi lại qua email'], 1,
 'Bài trình bày dữ liệu tốt kết thúc bằng <b>một quyết định cần đưa ra</b>, có thời hạn và cách theo dõi.',
 ['Lời cảm ơn không giúp ra quyết định.','','Lặp lại làm loãng thông điệp.','Thiếu định hướng dễ kết thúc mà không có quyết định.'])
]},

/* ============================ M4 · BÀI 5 ============================ */
{
id:'m4l5', module:'m4', no:5, vizPin:true,
title:'Case Study tổng hợp: đọc Dashboard & ra quyết định',
summary:'Đọc dashboard quý 3 của ShopVui: KPI, danh mục, kênh, phễu, hoàn hàng, khuyến mãi. Đề xuất kế hoạch quý 4.',
time:'40 phút',
sections:[
{ic:'🧭', h:'Đọc dashboard theo 3 bước', viz:'e5_kpi', html:`
<ol><li><b>Có ổn không?</b> Nhìn hàng KPI, tìm chỉ số tô đỏ hoặc vượt ngưỡng.</li>
<li><b>Vì sao?</b> Đi xuống các biểu đồ chi tiết (danh mục, kênh, phễu) để tìm nguyên nhân.</li>
<li><b>Làm gì?</b> Đề xuất hành động có số liệu, ưu tiên việc tác động lớn, chi phí thấp.</li></ol>
<p>Hai chỉ số mới: <b>CAC</b> (chi phí để có 1 khách mới) và <b>ROAS</b> (doanh thu ÷ chi phí quảng cáo).</p>`},
{ic:'🔎', h:'Phân rã nguyên nhân', viz:'e5_cat', html:`
<p>Doanh thu = Số đơn × AOV. Khi doanh thu giảm dù số đơn tăng, hãy nhìn AOV, cơ cấu danh mục và mức giảm giá.</p>`},
{ic:'🪣', h:'Phễu chuyển đổi (Funnel)', viz:'e5_funnel', html:`
<p>Phễu cho thấy khách "rơi rụng" ở bước nào. Tỉ lệ từng bước = bước sau ÷ bước trước. Biểu đồ dùng <b>thang logarit</b> vì các số chênh nhau rất lớn.</p>`}
],
caseStudy:M4_CASE + `<p><b>Bài 5 · Case Study tổng hợp:</b> Quý 3/2025 doanh thu ShopVui giảm 4% dù số đơn tăng. Ban giám đốc giao bạn đọc dashboard, tìm nguyên nhân và đề xuất kế hoạch quý 4. Các số liệu quý 2 để so sánh: doanh thu 13,75 tỷ; Thời trang 6,05 tỷ, Điện tử 4,35 tỷ, Gia dụng 3,35 tỷ.</p>`,
recap:[
{q:'(Ôn Bài 4) Thứ tự kể chuyện dữ liệu chuẩn là?', o:['Bối cảnh → Xung đột → Giải pháp','Giải pháp → Bối cảnh → Xung đột','Xung đột → Bối cảnh','Chỉ cần số liệu'], a:0, e:'<b>SCR</b>: Situation – Complication – Resolution.'},
{q:'(Ôn Bài 4) Tiêu đề biểu đồ tốt là?', o:['Mô tả trục và đơn vị đầy đủ','Một kết luận có số và thời điểm','Tên file dữ liệu gốc và ngày tạo','Để trống cho gọn và để chú giải'], a:1, e:'Action title nói luôn ý chính.'},
{q:'(Ôn Bài 4) Biểu đồ thác nước dùng để?', o:['Xem tỉ trọng của một tổng trong một tháng','Tách một thay đổi thành các phần đóng góp','So sánh quan hệ 2 biến theo thời gian','Xem phân phối của dữ liệu theo từng nhóm'], a:1, e:'Ví dụ 5,0 − 0,9 + 0,3 − 0,1 = 4,3 tỷ.'},
{q:'(Ôn Bài 4) Trước khi áp dụng đề xuất trên toàn quốc nên làm gì?', o:['Pilot ở quy mô nhỏ có nhóm so sánh','Áp dụng ngay toàn quốc cho mọi khách hàng','Bỏ qua, chờ dữ liệu thêm một năm','Hỏi bạn bè, người quen trước khi quyết định'], a:0, e:'Thử nhỏ, đo lường, rồi mở rộng.'},
{q:'(Ôn Bài 4) CEO có 5 phút, nên mở đầu bằng?', o:['Kết luận và đề xuất','Phương pháp làm sạch dữ liệu','Lịch sử công ty','Từng con số'], a:0, e:'Nguyên tắc kim tự tháp: kết luận trước.'}
],
questions:[
VQ('e5_kpi','Doanh thu giảm 4% dù số đơn tăng 6%. Nguyên nhân trực tiếp đọc được từ hàng KPI là gì?',
 ['Tỉ lệ hoàn hàng tăng mạnh','AOV (giá trị trung bình mỗi đơn) giảm 9%','CAC giảm nên ít khách mới','Số khách mới giảm so với quý trước'], 1,
 'Doanh thu = Số đơn × AOV. 1,06 × 0,91 ≈ <b>0,965</b>, tức giảm khoảng 4%: khớp với thẻ doanh thu. Đơn nhiều hơn nhưng mỗi đơn nhỏ hơn.',
 ['Tỉ lệ hoàn hàng giảm 0,2 điểm, đang tốt.','','CAC tăng 25%, không giảm.','Dashboard không cho thấy số khách mới giảm.']),
VQ('e5_kpi','CAC tăng 25% (lên 95 nghìn) nghĩa là gì?',
 ['Mỗi khách mới mua nhiều hơn 25% so với trước trong lần mua đầu tiên','Để có 1 khách mới, công ty phải chi nhiều hơn 25% cho quảng cáo và marketing','Khách cũ quay lại nhiều hơn nên chi phí tăng theo trong quý vừa qua','Giá bán sản phẩm tăng 25% để bù chi phí so với đầu năm'], 1,
 '<b>CAC</b> = tổng chi phí thu hút ÷ số khách mới. Tăng 25% = việc "mua" khách mới đắt hơn, cần xem kênh nào kém hiệu quả.',
 ['Đó là AOV, không phải CAC.','','CAC chỉ nói về khách mới.','CAC không phải giá bán.']),
VQ('e5_kpi','AOV giảm 9% và biên lợi nhuận gộp giảm 3 điểm %. Giả thuyết hợp lý nhất cần kiểm tra là gì?',
 ['Khách hàng giàu hơn nên chuyển sang mua hàng cao cấp','Công ty đang giảm giá/khuyến mãi sâu hơn: đơn nhỏ hơn và lời ít hơn','Kho hàng đầy nên phải xả hàng tồn','Website chậm nên khách bỏ bớt sản phẩm khỏi giỏ'], 1,
 'Hai chỉ số cùng đi xuống gợi ý <b>khuyến mãi</b>. Biểu đồ giảm giá (Scatter) ở các câu sau sẽ kiểm chứng giả thuyết này.',
 ['Không có dữ liệu ủng hộ.','','Không giải thích được biên lợi nhuận giảm.','Website chậm thường làm giảm số đơn, nhưng số đơn đang tăng.']),
VQ('e5_cat','Danh mục nào kéo doanh thu đi xuống?',
 ['Điện tử: giảm nhẹ trong quý 3 do thiếu hàng','Thời trang: từ 6,05 tỷ (quý 2) còn 4,4 tỷ (quý 3)','Gia dụng: giảm do hết mùa và thời tiết','Cả ba danh mục cùng giảm đều theo mùa'], 1,
 'Đường đỏ đi xuống liên tục: 1,7 + 1,45 + 1,25 = <b>4,4 tỷ</b> trong quý 3, mất 1,65 tỷ so với quý 2. Hai danh mục còn lại đều tăng.',
 ['Điện tử tăng nhẹ 4,35 → 4,6 tỷ.','','Gia dụng tăng mạnh.','Chỉ Thời trang giảm.']),
VQ('e5_cat','Danh mục nào tăng trưởng tốt nhất quý 3 so với quý 2?',
 ['Thời trang: tăng nhờ khuyến mãi','Điện tử: tăng khoảng +6%','Gia dụng: 3,35 → 4,2 tỷ, khoảng +25%','Không danh mục nào tăng trong quý 3'], 2,
 'Gia dụng quý 3 = 1,3 + 1,4 + 1,5 = 4,2 tỷ. (4,2 − 3,35) ÷ 3,35 ≈ <b>+25%</b>. Điện tử chỉ (4,6 − 4,35) ÷ 4,35 ≈ +6%.',
 ['Thời trang giảm.','Điện tử tăng nhưng chỉ khoảng 6%.','','Hai danh mục đang tăng.']),
VQ('e5_cat','Thời trang giảm bao nhiêu % so với quý 2?',
 ['Khoảng −10%','Khoảng −27%','Khoảng −50%','Khoảng −4%'], 1,
 '(4,4 − 6,05) ÷ 6,05 ≈ <b>−27%</b>. Con số −4% của toàn công ty đang <b>che giấu</b> cú giảm rất sâu của một danh mục, vì được bù bởi Gia dụng.',
 ['Mức giảm lớn hơn nhiều.','','Chưa tới một nửa.','−4% là của cả công ty.']),
VQ('e5_channel','ROAS (doanh thu ÷ chi phí quảng cáo) của Sàn TMĐT B là bao nhiêu?',
 ['Khoảng 2,9','Khoảng 4,1','Khoảng 12,9','Khoảng 0,7'], 1,
 '2,9 ÷ 0,7 ≈ <b>4,1</b>: mỗi 1 đồng quảng cáo mang về 4,1 đồng doanh thu.',
 ['2,9 là doanh thu, chưa chia cho chi phí.','','12,9 là ROAS của Sàn TMĐT A (5,8 ÷ 0,45).','0,7 là chi phí quảng cáo.']),
VQ('e5_channel','Kênh nào sử dụng tiền quảng cáo hiệu quả nhất?',
 ['Sàn TMĐT A vì có doanh thu lớn nhất','Website: ROAS = 3,1 ÷ 0,2 ≈ 15,5, cao nhất','Sàn TMĐT B vì chi quảng cáo nhiều nhất','Mạng xã hội vì có nhiều lượt xem nhất'], 1,
 'ROAS: Website 15,5 · Sàn TMĐT A 12,9 · Sàn TMĐT B 4,1 · Mạng xã hội 3,5. Doanh thu lớn nhất <b>không đồng nghĩa</b> hiệu quả nhất.',
 ['Sàn TMĐT A ROAS 12,9, thấp hơn Website.','','Sàn TMĐT B chỉ 4,1.','Mạng xã hội thấp nhất, 3,5.']),
VQ('e5_channel','Nếu phải cắt 0,3 tỷ ngân sách quảng cáo, cắt ở đâu hợp lý nhất?',
 ['Website, vì kênh này đang có doanh thu nhỏ nhất, dù ROAS cao','Mạng xã hội, kênh có ROAS thấp nhất (3,5), và theo dõi doanh thu sau khi cắt','Sàn TMĐT A, vì kênh này đang tiêu nhiều tiền nhất, dù ROAS vẫn khá','Chia đều mức cắt cho mọi kênh để công bằng, mỗi kênh 0,075 tỷ'], 1,
 'Cắt ở kênh <b>kém hiệu quả nhất</b> thì mất ít doanh thu nhất trên mỗi đồng tiết kiệm. Vẫn cần cắt dần và đo kết quả.',
 ['Website hiệu quả nhất, cắt ở đây lãng phí.','','Sàn TMĐT A ROAS cao.','Chia đều cắt cả vào kênh tốt.']),
VQ('e5_channel','Sàn TMĐT B có doanh thu khá (2,9 tỷ) nhưng ROAS thấp (4,1). Quyết định nào hợp lý?',
 ['Cắt toàn bộ quảng cáo Sàn TMĐT B ngay vì ROAS thấp hơn các kênh khác','Không cắt hết; xem từng chiến dịch, dừng chiến dịch kém, giảm ngân sách từng bước và đo doanh thu thay đổi','Tăng gấp đôi ngân sách vì kênh này đang có doanh thu khá và có thể còn tăng tiếp','Không cần quan tâm vì doanh thu vẫn ổn, ROAS chỉ là chỉ số tham khảo'], 1,
 'Cắt hết có thể làm mất phần lớn 2,9 tỷ. Tối ưu từng bước và đo lường là cách an toàn, dựa trên dữ liệu.',
 ['Quá mạo hiểm với một kênh lớn.','','Tăng chi khi hiệu quả thấp làm CAC càng tăng.','ROAS thấp cần được xử lý.']),
VQ('e5_funnel','Bước nào trong phễu có tỉ lệ chuyển đổi thấp nhất?',
 ['Xem sản phẩm → Thêm vào giỏ (8%)','Thêm vào giỏ → Bắt đầu thanh toán (40%)','Bắt đầu thanh toán → Thành công (~81%)','Không xác định được'], 0,
 '96.000 ÷ 1.200.000 = <b>8%</b>. 38.400 ÷ 96.000 = 40%. 31.000 ÷ 38.400 ≈ 81%. Bước đầu tiên luôn thấp nhất, cần so với chuẩn ngành để biết có đáng lo không.',
 ['','40% cao hơn 8%.','81% là cao nhất.','Tính được từ số liệu trên biểu đồ.']),
VQ('e5_funnel','Tỉ lệ chuyển đổi tổng (CR) từ lượt xem đến đơn thành công là bao nhiêu?',
 ['Khoảng 26%','Khoảng 2,6%','Khoảng 8%','Khoảng 81%'], 1,
 '31.000 ÷ 1.200.000 ≈ <b>2,6%</b>. Cứ 100 lượt xem sản phẩm thì khoảng 2–3 lượt thành đơn.',
 ['Nhầm vị trí dấu phẩy.','','8% chỉ là bước đầu.','81% chỉ là bước cuối.']),
VQ('e5_funnel','60% khách đã thêm vào giỏ nhưng không bắt đầu thanh toán. Hành động nào hợp lý?',
 ['Tăng giá để bù cho phần khách bỏ giỏ hàng và giảm phí giao hàng sau','Gửi nhắc giỏ hàng (thông báo/email), hiển thị phí giao hàng sớm, đơn giản hoá bước thanh toán','Xoá tính năng giỏ hàng, bắt khách mua ngay từng món để rút ngắn quy trình đặt hàng','Chạy thêm quảng cáo để thu hút thêm lượt xem trang sản phẩm'], 1,
 'Bỏ giỏ thường do phí giao bất ngờ hoặc quy trình rườm rà. Sửa ở bước này rẻ hơn nhiều so với mua thêm lượt xem (CAC đang tăng).',
 ['Tăng giá càng khiến khách bỏ giỏ.','','Vô lý.','Đổ thêm khách vào phễu đang "thủng" là lãng phí.']),
VQ('e5_heat','Ô nóng nhất trên bản đồ nhiệt là gì và nên làm gì?',
 ['Gia dụng × Website (2,1%): tăng giá vì khách ít hoàn hàng để tăng biên lợi nhuận','Thời trang × Sàn TMĐT B (9,8%): bổ sung bảng size chuẩn, video thử đồ, kiểm tra mô tả sản phẩm','Điện tử × Sàn TMĐT A (3,0%): ngừng bán điện tử trên sàn này để giảm hoàn hàng','Không có ô nào đáng chú ý vì trung bình vẫn đạt mục tiêu ≤ 5%'], 1,
 '9,8% cao gấp hơn 2 lần trung bình 4,1%. Hàng thời trang mua qua video ngắn hay bị hoàn vì <b>sai size, khác hình</b>.',
 ['Đây là ô nhạt nhất (1,2%).','','Điện tử × Sàn TMĐT A chỉ 2,1%.','Có một ô nổi bật rõ.']),
VQ('e5_heat','Tỉ lệ hoàn trung bình 4,1% đạt mục tiêu ≤ 5%. Heatmap cho thấy điều gì mà con số trung bình che giấu?',
 ['Mọi nơi đều tốt, không có kênh hay danh mục nào cần xử lý thêm trong quý 4','Vấn đề tập trung ở Thời trang: 3/4 kênh của Thời trang vượt 5%, trong khi Điện tử và Gia dụng rất thấp','Gia dụng là danh mục tệ nhất vì có nhiều kênh vượt mức 5% trong quý 3','Website có vấn đề lớn nhất vì tỉ lệ hoàn cao hơn mọi kênh khác trong bảng'], 1,
 'Thời trang: 5,2%, 9,8%, 6,5% đều vượt 5%. <b>Trung bình che giấu phân bố</b> (đã học ở Mô-đun 1). Chia nhỏ theo 2 chiều mới thấy điểm nóng.',
 ['Có nhiều ô vượt mục tiêu.','','Gia dụng thấp nhất.','Website thấp nhất trong từng danh mục.']),
VQ('e5_disc','Mỗi chấm trên biểu đồ Scatter đại diện cho điều gì?',
 ['Một khách hàng, với số đơn và giá trị đơn trong quý 3','Một chiến dịch khuyến mãi, với mức giảm giá và biên lợi nhuận gộp của nó','Một tháng, với doanh thu và lợi nhuận của từng tháng trong năm','Một sản phẩm, với giá bán và số lượng bán của sản phẩm đó trong quý'], 1,
 'Tiêu đề ghi rõ "14 chiến dịch". Trục ngang = mức giảm giá, trục dọc = biên lợi nhuận gộp.',
 ['Không phải khách.','','Không phải tháng.','Không phải sản phẩm.']),
VQ('e5_disc','Từ biểu đồ khuyến mãi, đề xuất nào có cơ sở nhất?',
 ['Giảm giá càng sâu càng tốt vì số đơn tăng mạnh hơn mức lời bị mất trong mùa mua sắm','Đặt trần giảm giá khoảng 20%: các chiến dịch giảm trên 20% (chấm đỏ) có biên lợi nhuận dưới 15%, từ 35% trở lên còn bị lỗ','Bỏ hoàn toàn khuyến mãi vì mọi chiến dịch giảm giá đều làm lỗ ở mọi mức giảm giá','Khuyến mãi không ảnh hưởng lợi nhuận vì các chấm rải đều trên biểu đồ, không theo quy luật nào'], 1,
 'Đám chấm đi xuống rõ: giảm 5% → biên 31%; giảm 25% → 9%; giảm 35–40% → âm. Đây là bằng chứng cho giả thuyết ở câu 3.',
 ['Giảm sâu làm lỗ.','','Khuyến mãi vừa phải vẫn giữ biên lợi nhuận tốt (~17–31%).','Quan hệ nghịch rất rõ.']),
VQ('e5_kpi','Tổng hợp toàn bộ dashboard, kế hoạch quý 4 nào tốt nhất?',
 ['Tăng 50% ngân sách quảng cáo cho mọi kênh để kéo doanh thu quý 4 lên lại, đồng thời giảm giá sâu hơn','Đặt trần giảm giá 20% cho Thời trang; chuyển 0,3 tỷ quảng cáo từ Mạng xã hội sang Website/Sàn TMĐT A; xử lý hoàn hàng Thời trang × Sàn TMĐT B; thêm nhắc giỏ hàng','Ngừng kinh doanh Thời trang vì danh mục này vừa giảm doanh thu vừa hoàn hàng nhiều, dồn nguồn lực cho Điện tử','Giữ nguyên mọi thứ vì doanh thu chỉ giảm 4%, quý 4 mùa mua sắm sẽ tự hồi phục như mọi năm'], 1,
 'Mỗi hành động gắn với một bằng chứng: Scatter khuyến mãi (biên lợi nhuận), ROAS theo kênh (CAC), Heatmap (hoàn hàng), Phễu (bỏ giỏ). Đây là đề xuất <b>dựa trên dữ liệu</b>.',
 ['CAC đang tăng, đổ thêm tiền vào kênh kém hiệu quả làm tình hình tệ hơn.','','Thời trang vẫn mang 4,4 tỷ/quý, cần sửa chứ không bỏ.','Doanh thu và biên lợi nhuận đang giảm.']),
VQ('e5_kpi','Trình bày kế hoạch này với Ban giám đốc, mở đầu thế nào?',
 ['Chiếu toàn bộ 6 biểu đồ của dashboard rồi để mọi người tự nhận xét và thảo luận trước khi đưa ra đề xuất cụ thể','"Doanh thu quý 3 giảm 4% chủ yếu do khuyến mãi quá sâu ở Thời trang; 4 hành động sau dự kiến đưa biên lợi nhuận về 20% trong quý 4"','Kể lại quá trình làm dashboard: lấy dữ liệu từ đâu, làm sạch thế nào, mất bao lâu, để Ban giám đốc tin vào con số','Bắt đầu bằng định nghĩa CAC, AOV, ROAS để mọi người hiểu thuật ngữ trước rồi mới đi vào từng biểu đồ'], 1,
 'Kết luận + đề xuất + kỳ vọng ngay câu đầu (SCR, kim tự tháp). Biểu đồ chỉ là bằng chứng đi sau.',
 ['Người xem bận, không tự tìm ý.','','Quá trình không phải điều sếp cần.','Định nghĩa để phần phụ lục.']),
VQ('e5_kpi','Sau khi triển khai, theo dõi kết quả bằng bộ chỉ số nào là hợp lý nhất?',
 ['Chỉ doanh thu tổng theo tháng, vì đó là con số Ban giám đốc quan tâm nhất và báo cáo theo quý','Biên lợi nhuận gộp, AOV, ROAS theo kênh, CAC và tỉ lệ hoàn của Thời trang, đo hàng tuần so với mục tiêu','Số lượt thích và chia sẻ trên mạng xã hội của các chương trình và số bình luận','Số nhân viên phụ trách và số giờ làm thêm của từng nhóm theo từng tuần'], 1,
 'Mỗi hành động có một chỉ số đo đúng tác động của nó. Đo <b>hàng tuần</b> giúp phát hiện sớm nếu cần điều chỉnh.',
 ['Doanh thu tổng che giấu chi tiết (như Thời trang −27%).','','Không gắn với mục tiêu kinh doanh.','Không liên quan.'])
]}
);
/* Cân bằng vị trí đáp án đúng (A/B/C/D) sau khi xáo trộn: đổi chỗ đáp án đúng với một phương án khác */
[["m4l1","questions",1,0],["m4l1","questions",4,2],["m4l2","questions",0,2],["m4l2","questions",1,0],["m4l2","recap",0,2],["m4l3","questions",2,0],["m4l3","questions",3,0],["m4l3","questions",5,2],["m4l3","questions",6,0],["m4l3","questions",7,3],["m4l3","recap",1,2],["m4l4","questions",3,3],["m4l4","recap",0,3],["m4l5","questions",0,0],["m4l5","questions",2,0],["m4l5","questions",4,0],["m4l5","questions",7,0]].forEach(([id, key, i, to]) => {
  const q = LESSONS.find(l => l.id===id)[key][i], a = q.a;
  [q.o[a], q.o[to]] = [q.o[to], q.o[a]];
  if (q.w) [q.w[a], q.w[to]] = [q.w[to], q.w[a]];
  q.a = to;
});

/* Biểu đồ minh hoạ phần lý thuyết Mô-đun 1–2 (Chart.js).
   App gọi DA_CHARTS({mk, fmt, $}) để nhận các hàm vẽ. */
const DA_CHARTS = ({mk, fmt, $}) => {
const CHARTS = {
  l1(){ mk('l1', {type:'bar',
    data:{labels:['A – Quận 1','B – Quận 3','C – Thủ Đức'], datasets:[
      {label:'Tháng 2', data:[4000,4000,4000], backgroundColor:'rgba(148,160,191,.55)', borderRadius:6},
      {label:'Tháng 3', data:[4000,3900,2300], backgroundColor:['#2dd4bf','#2dd4bf','#f43f5e'], borderRadius:6}]},
    options:{plugins:{tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${fmt(c.raw)} đơn`}}},
      scales:{y:{beginAtZero:true, ticks:{callback:v=>fmt(v)}}}}}); },
  l2(){ mk('l2', {type:'bar',
    data:{labels:['Đồng','Bạc','Vàng','Kim cương'], datasets:[{label:'Số khách', data:[2,2,2,1],
      backgroundColor:['#b45309','#94a3b8','#eab308','#67e8f9'], borderRadius:6}]},
    options:{indexAxis:'y', plugins:{legend:{display:false}}, scales:{x:{beginAtZero:true, ticks:{stepSize:1}}}}}); },
  l3(){ const d=[8,9,10,10,10,12,13,15,75];
    mk('l3', {data:{labels:['NV1','NV2','NV3','NV4','NV5','NV6','NV7','NV8','CEO'], datasets:[
      {type:'bar', label:'Lương (triệu đồng)', data:d, backgroundColor:d.map(v=>v>50?'#f43f5e':'rgba(45,212,191,.7)'), borderRadius:6, order:2},
      {type:'line', label:'Trung bình = 18', data:Array(9).fill(18), borderColor:'#f59e0b', borderWidth:2, borderDash:[6,4], pointRadius:0, order:1},
      {type:'line', label:'Trung vị = 10', data:Array(9).fill(10), borderColor:'#38bdf8', borderWidth:2, pointRadius:0, order:1}]},
    options:{scales:{y:{beginAtZero:true}}}}); },
  l4(){
    const mean=168, X0=132, X1=204;
    const pdf=(x,sd)=>Math.exp(-((x-mean)**2)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI));
    const build = sd => {
      const xs=[]; for(let x=X0;x<=X1;x+=0.5) xs.push(x);
      const band = k => xs.map(x => ({x, y: Math.abs(x-mean)<=k*sd ? pdf(x,sd) : null}));
      return [
        {label:'Phân phối', data:xs.map(x=>({x,y:pdf(x,sd)})), borderColor:'#e6eaf5', borderWidth:2, pointRadius:0, fill:false, tension:.3},
        {label:'±1 độ lệch chuẩn (68%)', data:band(1), borderWidth:0, pointRadius:0, fill:'origin', backgroundColor:'rgba(45,212,191,.45)', spanGaps:false},
        {label:'±2 độ lệch chuẩn (95%)', data:band(2), borderWidth:0, pointRadius:0, fill:'origin', backgroundColor:'rgba(45,212,191,.18)', spanGaps:false}];
    };
    const c = mk('l4', {type:'line', data:{datasets:build(6)},
      options:{animation:{duration:300}, plugins:{tooltip:{enabled:false}},
        scales:{x:{type:'linear', min:X0, max:X1, ticks:{stepSize:12, callback:v=>v+' cm'}}, y:{display:false, beginAtZero:true, max:0.14}}}});
    const sl = $('#sdSlider');
    if (sl) sl.addEventListener('input', () => {
      const sd = +sl.value; $('#sdVal').textContent = sd; $('#sdRange').textContent = `${mean-sd}–${mean+sd}`;
      if (c){ c.data.datasets = build(sd); c.update(); }
    });
  },
  l5(){ const x=[5,8,10,12,15,18,20,25], y=[40,52,60,66,80,88,95,110];
    mk('l5', {type:'scatter', data:{datasets:[
      {label:'Mỗi tuần', data:x.map((v,i)=>({x:v,y:y[i]})), backgroundColor:'#2dd4bf', pointRadius:6, pointHoverRadius:8},
      {type:'line', label:'Xu hướng y = 3,5x + 25', data:[{x:4,y:39},{x:26,y:116}], borderColor:'#f59e0b', borderWidth:2, borderDash:[6,4], pointRadius:0}]},
    options:{plugins:{tooltip:{callbacks:{label:c=>`Quảng cáo ${c.raw.x} triệu → Doanh thu ${c.raw.y} triệu`}}},
      scales:{x:{title:{display:true,text:'Chi phí quảng cáo (triệu đồng)'}, min:0, max:30}, y:{title:{display:true,text:'Doanh thu (triệu đồng)'}, min:0}}}}); }
};
CHARTS.m2l5 = function(){
  mk('m2l5', {type:'bar', data:{labels:['Đà Nẵng','Hà Nội','TP.HCM'], datasets:[
    {label:'Áo khoác', data:[0,1000,2000], backgroundColor:'rgba(167,139,250,.8)', borderRadius:6},
    {label:'Áo thun', data:[1200,2400,1800], backgroundColor:'rgba(45,212,191,.8)', borderRadius:6},
    {label:'Quần jean', data:[2400,1200,4800], backgroundColor:'rgba(56,189,248,.8)', borderRadius:6}]},
    options:{plugins:{tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${fmt(c.raw)} nghìn đồng`}}},
      scales:{x:{stacked:true}, y:{stacked:true, beginAtZero:true, ticks:{callback:v=>fmt(v)}}}}});
};
return CHARTS;
};

MODULES.find(m => m.id==='m3').sqlPlayground = true;   // sân chơi SQL trên trang Mô-đun 3

window.SKILLS = window.SKILLS || {};
window.SKILLS.da = {
  id:'da', name:'Data Analyst', vi:'Phân tích dữ liệu', logo:'DA', icon:'📊', color:'#2dd4bf',
  tagline:'Từ tư duy & thống kê đến Excel, SQL và kể chuyện bằng dữ liệu.',
  modules:MODULES, lessons:LESSONS, charts:DA_CHARTS, viz:VIZ, sqlSeed:M3_SEED,
  sqlNames:['users','orders','products','user_id','name','city','signup_date','order_id','product_id','quantity','order_date','status','product_name','category','price',"'completed'","'cancelled'"]
};
})();
