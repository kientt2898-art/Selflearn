/* =========================================================
   TỪ ĐIỂN THUẬT NGỮ CHUNG (dùng cho mọi kỹ năng)
   Mỗi thuật ngữ: full (tên đầy đủ) · vi (nghĩa tiếng Việt) · note (giải thích) · ex (ví dụ thực tế) · cat (nhóm)
   Thuật ngữ trong GLOSSARY_DA có nhãn "Data Analyst", GLOSSARY_QA có nhãn "Quality & Process".
   Một thuật ngữ có ở cả 2 bảng sẽ mang cả 2 nhãn.
   ========================================================= */
const GLOSSARY_DA = {
  "AOV": {full:"Average Order Value", vi:"Giá trị trung bình mỗi đơn hàng", note:"AOV = Doanh thu ÷ Số đơn. Ví dụ 600 triệu ÷ 12.000 đơn = 50.000đ/đơn.", ex:"Shop bán 600 triệu với 12.000 đơn → AOV = 50.000đ. Muốn tăng AOV: combo \"mua 2 giảm 10%\".", cat:"Kinh doanh & KPI"},
  "KPI": {full:"Key Performance Indicator", vi:"Chỉ số đo lường hiệu quả chính", note:"Con số quan trọng nhất dùng để theo dõi một mục tiêu, ví dụ \"số đơn mỗi ngày\".", ex:"KPI của nhân viên CSKH: thời gian phản hồi trung bình < 5 phút.", cat:"Kinh doanh & KPI"},
  "DA": {full:"Data Analyst", vi:"Chuyên viên phân tích dữ liệu", note:"Người biến dữ liệu thô thành thông tin giúp ra quyết định.", ex:"DA của chuỗi cà phê phân tích vì sao chi nhánh Quận 3 giảm doanh thu tháng này.", cat:"Kinh doanh & KPI"},
  "SMART": {full:"Specific – Measurable – Action-oriented – Relevant – Time-bound", vi:"Bộ 5 tiêu chí của một câu hỏi/mục tiêu tốt", note:"Cụ thể, Đo được, Hướng hành động, Liên quan, Có thời hạn.", ex:"\"Tăng tỉ lệ khách quay lại từ 30% lên 35% trong quý 4\" là mục tiêu SMART; \"tăng doanh thu\" thì không.", cat:"Kinh doanh & KPI"},
  "NOIR": {full:"Nominal – Ordinal – Interval – Ratio", vi:"4 thang đo dữ liệu", note:"Định danh, Thứ bậc, Khoảng, Tỉ lệ.", ex:"Giới tính: định danh; hạng thành viên: thứ bậc; nhiệt độ: khoảng; doanh thu: tỉ lệ.", cat:"Thống kê"},
  "SD": {full:"Standard Deviation", vi:"Độ lệch chuẩn", note:"Cho biết dữ liệu \"trải rộng\" bao xa quanh giá trị trung bình. SD càng nhỏ, dữ liệu càng ổn định.", ex:"Hai lớp cùng điểm TB 7: lớp A SD = 0,5 (đều), lớp B SD = 2,5 (chênh lệch lớn).", cat:"Thống kê"},
  "IQR": {full:"Interquartile Range", vi:"Khoảng tứ phân vị", note:"IQR = Q3 − Q1, độ rộng của 50% dữ liệu nằm ở giữa.", ex:"Q1 = 20 triệu, Q3 = 50 triệu → IQR = 30 triệu; giá trị > Q3 + 1,5×IQR = 95 triệu là ngoại lệ.", cat:"Thống kê"},
  "CV": {full:"Coefficient of Variation", vi:"Hệ số biến thiên", note:"CV = SD ÷ Trung bình. Dùng so sánh độ biến động giữa các nhóm có quy mô khác nhau.", ex:"Chi nhánh A: TB 100, SD 10 → CV 10%; chi nhánh B: TB 20, SD 5 → CV 25%, B biến động hơn.", cat:"Thống kê"},
  "CR": {full:"Conversion Rate", vi:"Tỉ lệ chuyển đổi", note:"CR = Số người mua ÷ Số lượt truy cập. Ví dụ 200 ÷ 5.000 = 4%.", ex:"5.000 lượt vào web, 200 người mua → CR = 4%.", cat:"Kinh doanh & KPI"},
  "CTR": {full:"Click-Through Rate", vi:"Tỉ lệ nhấp", note:"CTR = Số lượt nhấp ÷ Số lượt hiển thị quảng cáo.", ex:"Quảng cáo hiển thị 10.000 lần, 250 lượt nhấp → CTR = 2,5%.", cat:"Kinh doanh & KPI"},
  "ROI": {full:"Return on Investment", vi:"Tỉ suất hoàn vốn", note:"ROI = (Lợi nhuận thu về − Chi phí) ÷ Chi phí.", ex:"Chi 10 triệu quảng cáo, lãi thêm 15 triệu → ROI = (15 − 10) ÷ 10 = 50%.", cat:"Kinh doanh & KPI"},
  "MoM": {full:"Month over Month", vi:"So với tháng trước", note:"Ví dụ: doanh thu tháng 3 giảm 15% MoM = giảm 15% so với tháng 2.", ex:"Tháng 2: 100 triệu, tháng 3: 120 triệu → tăng 20% MoM.", cat:"Kinh doanh & KPI"},
  "YoY": {full:"Year over Year", vi:"So với cùng kỳ năm trước", note:"Ví dụ: tháng 3/2026 so với tháng 3/2025.", ex:"Tết 2026 doanh thu 1,2 tỷ, Tết 2025 là 1 tỷ → tăng 20% YoY.", cat:"Kinh doanh & KPI"},
  "Q1": {full:"Quartile 1", vi:"Tứ phân vị thứ nhất", note:"Mốc mà 25% dữ liệu nhỏ hơn nó.", ex:"Lương 100 nhân viên: Q1 = 9 triệu nghĩa là 25 người có lương ≤ 9 triệu.", cat:"Thống kê"},
  "Q2": {full:"Quartile 2", vi:"Tứ phân vị thứ hai = Trung vị", note:"Mốc mà 50% dữ liệu nhỏ hơn nó.", ex:"Q2 của 1, 3, 5, 7, 9 là 5 (cũng là trung vị).", cat:"Thống kê"},
  "Q3": {full:"Quartile 3", vi:"Tứ phân vị thứ ba", note:"Mốc mà 75% dữ liệu nhỏ hơn nó.", ex:"Q3 = 20 triệu: 75% nhân viên có lương ≤ 20 triệu.", cat:"Thống kê"},
  "QC": {full:"Quảng cáo", vi:"Quảng cáo", note:"Chi phí QC = tiền chi cho quảng cáo.", ex:"Chi phí QC Mạng xã hội tháng 9: 40 triệu.", cat:"Kinh doanh & KPI"},
  "TB": {full:"Trung bình", vi:"Trung bình", note:"Viết tắt hay gặp trong báo cáo tiếng Việt.", ex:"Điểm TB của lớp là 7,2.", cat:"Kinh doanh & KPI"},
  "KH": {full:"Khách hàng", vi:"Khách hàng", note:"Mã KH = mã định danh của từng khách hàng.", ex:"Mã KH: KH00123.", cat:"Kinh doanh & KPI"},
  "NV": {full:"Nhân viên", vi:"Nhân viên", note:"NV1, NV2… là nhân viên số 1, số 2…", ex:"NV1 bán được 120 đơn trong tháng.", cat:"Kinh doanh & KPI"},
  "CEO": {full:"Chief Executive Officer", vi:"Giám đốc điều hành", note:"Người đứng đầu công ty.", ex:"CEO cần báo cáo 1 trang với kết luận ở dòng đầu tiên.", cat:"Kinh doanh & KPI"},
  "VIP": {full:"Very Important Person", vi:"Khách hàng quan trọng", note:"Thường là khách chi tiêu nhiều.", ex:"Khách chi trên 20 triệu/năm được xếp hạng VIP.", cat:"Kinh doanh & KPI"},
  "SQL": {full:"Structured Query Language", vi:"Ngôn ngữ truy vấn cơ sở dữ liệu", note:"Dùng để lấy, lọc, tổng hợp dữ liệu từ các bảng.", ex:"SELECT name FROM users WHERE city = 'Hà Nội';", cat:"SQL"},
  "A/B": {full:"A/B testing", vi:"Thử nghiệm so sánh 2 phiên bản", note:"Chia khách ngẫu nhiên thành nhóm A (bản cũ) và B (bản mới) rồi so sánh kết quả.", ex:"Một nửa khách thấy nút \"Mua ngay\" màu cam, nửa còn lại màu xanh; so sánh tỉ lệ mua của 2 nhóm.", cat:"Thống kê"},
  "p-value": {full:"Probability value", vi:"Giá trị p (xác suất thấy kết quả do ngẫu nhiên)", note:"Nếu thực sự không có khác biệt, p là khả năng vẫn thấy chênh lệch lớn như vậy chỉ do may rủi. p < 0,05 → có ý nghĩa thống kê.", ex:"p-value = 0,02 < 0,05 → khác biệt giữa nhóm A và B có ý nghĩa thống kê.", cat:"Thống kê"},
  "z-score": {full:"Standard score", vi:"Điểm chuẩn hoá z", note:"z = (giá trị − trung bình) ÷ SD: cách trung bình bao nhiêu lần độ lệch chuẩn.", ex:"Điểm 9, TB 7, SD 1 → z = 2, cao hơn trung bình 2 độ lệch chuẩn.", cat:"Thống kê"},
  "Mean": {full:"Mean", vi:"Trung bình cộng", note:"Tổng các giá trị chia cho số lượng.", ex:"Mean của 2, 4, 9 là (2 + 4 + 9) ÷ 3 = 5.", cat:"Thống kê"},
  "Median": {full:"Median", vi:"Trung vị", note:"Giá trị đứng giữa sau khi sắp xếp tăng dần.", ex:"Median của 8, 9, 10, 12, 75 là 10, không bị lương 75 triệu kéo lệch.", cat:"Thống kê"},
  "Mode": {full:"Mode", vi:"Yếu vị – giá trị xuất hiện nhiều nhất", note:"Dùng được cho cả dữ liệu chữ (size áo, màu sắc).", ex:"Size áo bán nhiều nhất là M → Mode = M.", cat:"Thống kê"},
  "Range": {full:"Range", vi:"Khoảng biến thiên", note:"Range = Lớn nhất − Nhỏ nhất.", ex:"Giá thấp nhất 50k, cao nhất 450k → Range = 400k.", cat:"Thống kê"},
  "Metric": {full:"Metric", vi:"Chỉ số", note:"Thứ đo được, tính toán được: doanh thu, số đơn…", ex:"Doanh thu, số đơn, tỉ lệ hoàn hàng đều là Metric.", cat:"Kinh doanh & KPI"},
  "Dimension": {full:"Dimension", vi:"Chiều (góc nhìn để chia nhỏ dữ liệu)", note:"Ví dụ: chi nhánh, tháng, kênh bán.", ex:"Doanh thu (Metric) theo Chi nhánh (Dimension).", cat:"Kinh doanh & KPI"},
  "CRM": {full:"Customer Relationship Management", vi:"Phần mềm quản lý khách hàng", note:"Nơi lưu đơn hàng, thông tin khách; dữ liệu xuất ra thường \"bẩn\".", ex:"Xuất danh sách khách từ CRM ra Excel thường có tên viết hoa lộn xộn, cần làm sạch.", cat:"Kinh doanh & KPI"},
  "SĐT": {full:"Số điện thoại", vi:"Số điện thoại", note:"Nên lưu dạng chữ để không mất số 0 ở đầu.", ex:"SĐT 0901234567 lưu dạng số sẽ mất số 0 đầu.", cat:"Kinh doanh & KPI"},
  "SP": {full:"Sản phẩm", vi:"Sản phẩm", note:"Mã SP = mã định danh sản phẩm.", ex:"Mã SP: SP001 – Áo thun trắng.", cat:"Kinh doanh & KPI"},
  "TRIM": {full:"TRIM(text)", vi:"Xoá khoảng trắng thừa", note:"Bỏ khoảng trắng đầu/cuối, rút khoảng trắng giữa các từ còn 1.", ex:"=TRIM(\"  Nguyễn   An \") → \"Nguyễn An\".", cat:"Excel & Sheets"},
  "CLEAN": {full:"CLEAN(text)", vi:"Xoá ký tự không in được", note:"Bỏ ký tự điều khiển ẩn (mã 0–31) như dấu xuống dòng lạ.", ex:"=CLEAN(A2) bỏ ký tự xuống dòng ẩn khi copy từ phần mềm khác.", cat:"Excel & Sheets"},
  "PROPER": {full:"PROPER(text)", vi:"Viết hoa chữ cái đầu mỗi từ", note:"\"nguyễn văn an\" → \"Nguyễn Văn An\".", ex:"=PROPER(\"trần thị bình\") → \"Trần Thị Bình\".", cat:"Excel & Sheets"},
  "UPPER": {full:"UPPER(text)", vi:"Viết hoa toàn bộ", note:"\"an\" → \"AN\".", ex:"=UPPER(\"hn01\") → \"HN01\".", cat:"Excel & Sheets"},
  "LOWER": {full:"LOWER(text)", vi:"Viết thường toàn bộ", note:"\"AN\" → \"an\".", ex:"=LOWER(\"An@Gmail.com\") → \"an@gmail.com\".", cat:"Excel & Sheets"},
  "SUBSTITUTE": {full:"SUBSTITUTE(text, old_text, new_text)", vi:"Thay thế chuỗi", note:"Tìm old_text trong text và thay bằng new_text.", ex:"=SUBSTITUTE(\"0901.234.567\", \".\", \"\") → \"0901234567\".", cat:"Excel & Sheets"},
  "CHAR": {full:"CHAR(number)", vi:"Ký tự theo mã số", note:"CHAR(160) là khoảng trắng không ngắt hay gặp khi copy từ web.", ex:"=SUBSTITUTE(A2, CHAR(160), \" \") thay khoảng trắng lạ bằng khoảng trắng thường.", cat:"Excel & Sheets"},
  "TEXTSPLIT": {full:"TEXTSPLIT(text, col_delimiter, [row_delimiter])", vi:"Tách chuỗi thành nhiều ô", note:"Kết quả tràn (spill) sang các ô bên cạnh. Có trong Excel 365.", ex:"=TEXTSPLIT(\"Hà Nội - Cầu Giấy\", \" - \") → 2 ô \"Hà Nội\" và \"Cầu Giấy\".", cat:"Excel & Sheets"},
  "SPLIT": {full:"SPLIT(text, delimiter)", vi:"Tách chuỗi (Google Sheets)", note:"Tương đương TEXTSPLIT trên Google Sheets.", ex:"=SPLIT(\"An,Bình,Chi\", \",\") → 3 ô.", cat:"Excel & Sheets"},
  "LEFT": {full:"LEFT(text, num_chars)", vi:"Lấy ký tự bên trái", note:"LEFT(\"DH001\", 2) → \"DH\".", ex:"=LEFT(\"HN-0123\", 2) → \"HN\" (mã thành phố).", cat:"Excel & Sheets"},
  "RIGHT": {full:"RIGHT(text, num_chars)", vi:"Lấy ký tự bên phải", note:"RIGHT(\"DH001\", 3) → \"001\".", ex:"=RIGHT(\"DH2026-015\", 3) → \"015\".", cat:"Excel & Sheets"},
  "MID": {full:"MID(text, start_num, num_chars)", vi:"Lấy ký tự ở giữa", note:"MID(\"DH001\", 3, 2) → \"00\".", ex:"=MID(\"DH2026-015\", 3, 4) → \"2026\".", cat:"Excel & Sheets"},
  "LEN": {full:"LEN(text)", vi:"Đếm số ký tự", note:"Tính cả khoảng trắng.", ex:"=LEN(\"0901234567\") = 10, dùng kiểm tra SĐT đủ số.", cat:"Excel & Sheets"},
  "VALUE": {full:"VALUE(text)", vi:"Đổi chữ thành số", note:"\"1500\" (chữ) → 1500 (số).", ex:"=VALUE(\"1.500\") đổi chữ thành số để cộng được.", cat:"Excel & Sheets"},
  "CONCAT": {full:"CONCAT(text1, text2, …)", vi:"Nối chuỗi", note:"Nối liền, không có dấu phân cách.", ex:"=CONCAT(B2, \" \", C2) → \"Nguyễn An\".", cat:"Excel & Sheets"},
  "TEXTJOIN": {full:"TEXTJOIN(delimiter, ignore_empty, text1, …)", vi:"Nối chuỗi có dấu phân cách", note:"ignore_empty = TRUE để bỏ qua ô trống.", ex:"=TEXTJOIN(\", \", TRUE, A2:A5) → \"An, Bình, Chi\".", cat:"Excel & Sheets"},
  "UNIQUE": {full:"UNIQUE(array)", vi:"Lấy danh sách không trùng", note:"Trả về các giá trị khác nhau trong vùng.", ex:"=UNIQUE(B2:B100) → danh sách chi nhánh không trùng.", cat:"Excel & Sheets"},
  "SUM": {full:"SUM(…)", vi:"Tính tổng", note:"Excel: bỏ qua ô chứa chữ. SQL: SUM(cột) cộng các giá trị, bỏ qua NULL.", ex:"Excel: =SUM(E2:E11). SQL: SELECT SUM(quantity) FROM orders;", cat:"Excel & SQL"},
  "COUNT": {full:"COUNT(…)", vi:"Đếm", note:"Excel: đếm ô chứa số. SQL: COUNT(*) đếm mọi dòng, COUNT(cột) bỏ qua NULL.", ex:"Excel: =COUNT(E2:E11). SQL: SELECT COUNT(*) FROM users;", cat:"Excel & SQL"},
  "AVERAGE": {full:"AVERAGE(number1, …)", vi:"Tính trung bình cộng", note:"Bỏ qua ô trống và ô chữ.", ex:"=AVERAGE(E2:E11) → doanh thu trung bình mỗi đơn.", cat:"Excel & Sheets"},
  "SUMIF": {full:"SUMIF(range, criteria, [sum_range])", vi:"Tính tổng theo 1 điều kiện", note:"Vùng cần cộng đứng CUỐI.", ex:"=SUMIF(B2:B11, \"Hà Nội\", E2:E11) → tổng doanh thu Hà Nội.", cat:"Excel & Sheets"},
  "COUNTIF": {full:"COUNTIF(range, criteria)", vi:"Đếm theo 1 điều kiện", note:"COUNTIF(B2:B11, \"Hà Nội\").", ex:"=COUNTIF(F2:F11, \"Huỷ\") → số đơn bị huỷ.", cat:"Excel & Sheets"},
  "SUMIFS": {full:"SUMIFS(sum_range, criteria_range1, criteria1, …)", vi:"Tính tổng theo nhiều điều kiện", note:"Vùng cần cộng đứng ĐẦU; các cặp điều kiện theo logic VÀ.", ex:"=SUMIFS(E2:E11, B2:B11, \"Hà Nội\", C2:C11, \"Áo thun\") → doanh thu áo thun ở Hà Nội.", cat:"Excel & Sheets"},
  "COUNTIFS": {full:"COUNTIFS(criteria_range1, criteria1, …)", vi:"Đếm theo nhiều điều kiện", note:"Đếm số dòng thoả tất cả điều kiện.", ex:"=COUNTIFS(B2:B11, \"TP.HCM\", E2:E11, \">1000\") → số đơn TP.HCM trên 1.000.", cat:"Excel & Sheets"},
  "AVERAGEIFS": {full:"AVERAGEIFS(average_range, criteria_range1, criteria1, …)", vi:"Trung bình theo nhiều điều kiện", note:"Không có dòng nào thoả → #DIV/0!.", ex:"=AVERAGEIFS(E2:E11, B2:B11, \"Đà Nẵng\") → giá trị TB đơn ở Đà Nẵng.", cat:"Excel & Sheets"},
  "DATE": {full:"DATE(year, month, day)", vi:"Tạo giá trị ngày", note:"DATE(2026,3,3) = ngày 3/3/2026, tránh nhầm dd/mm và mm/dd.", ex:"=DATE(2026, 3, 1) → ngày 1/3/2026.", cat:"Excel & Sheets"},
  "VLOOKUP": {full:"VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])", vi:"Dò tìm theo cột (Vertical Lookup)", note:"Tìm ở cột đầu của bảng tra, trả kết quả ở cột thứ col_index_num. FALSE = tìm chính xác.", ex:"=VLOOKUP(A2, SP!A:C, 3, FALSE) → lấy giá của mã sản phẩm ở A2.", cat:"Excel & Sheets"},
  "XLOOKUP": {full:"XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], …)", vi:"Dò tìm thế hệ mới", note:"Tìm trong một cột, trả về từ cột khác (trái hay phải đều được).", ex:"=XLOOKUP(A2, SP!A:A, SP!C:C, \"Không có\") → giá sản phẩm, báo \"Không có\" nếu không tìm thấy.", cat:"Excel & Sheets"},
  "INDEX": {full:"INDEX(array, row_num, [column_num])", vi:"Lấy giá trị theo vị trí", note:"INDEX(G2:G5, 3) = phần tử thứ 3 của vùng.", ex:"=INDEX(C2:C10, 4) → giá trị ô thứ 4 trong cột C.", cat:"Excel & Sheets"},
  "MATCH": {full:"MATCH(lookup_value, lookup_array, [match_type])", vi:"Tìm vị trí của giá trị", note:"match_type = 0 là khớp chính xác. Trả về số thứ tự.", ex:"=MATCH(\"SP03\", A2:A10, 0) → 3 (SP03 nằm ở vị trí thứ 3).", cat:"Excel & Sheets"},
  "IFERROR": {full:"IFERROR(value, value_if_error)", vi:"Thay thế khi công thức bị lỗi", note:"Nếu value lỗi (#N/A…) thì trả về value_if_error.", ex:"=IFERROR(VLOOKUP(A2, B:C, 2, FALSE), \"Chưa có\") thay #N/A bằng \"Chưa có\".", cat:"Excel & Sheets"},
  "IF": {full:"IF(logical_test, value_if_true, value_if_false)", vi:"Nếu… thì… không thì…", note:"Kiểm tra điều kiện và trả về 1 trong 2 kết quả.", ex:"=IF(E2>=1000, \"Lớn\", \"Nhỏ\").", cat:"Excel & Sheets"},
  "IFS": {full:"IFS(condition1, value1, condition2, value2, …)", vi:"Nhiều điều kiện nối tiếp", note:"Trả kết quả của điều kiện đúng ĐẦU TIÊN. Thêm TRUE, \"…\" ở cuối làm mặc định.", ex:"=IFS(E2>=2000, \"VIP\", E2>=1000, \"Thân thiết\", TRUE, \"Thường\").", cat:"Excel & Sheets"},
  "AND": {full:"AND", vi:"VÀ: tất cả phải đúng", note:"Excel: AND(đk1, đk2). SQL: WHERE đk1 AND đk2.", ex:"Excel: =IF(AND(E2>1000, F2=\"Hoàn thành\"), \"OK\", \"\"). SQL: WHERE price > 100 AND city = 'Hà Nội'.", cat:"Excel & SQL"},
  "OR": {full:"OR", vi:"HOẶC: một cái đúng là đủ", note:"Excel: OR(đk1, đk2). SQL: WHERE đk1 OR đk2 (nên đặt trong ngoặc khi trộn với AND).", ex:"Excel: =OR(B2=\"Hà Nội\", B2=\"Đà Nẵng\"). SQL: WHERE city = 'Hà Nội' OR city = 'Đà Nẵng'.", cat:"Excel & SQL"},
  "TRUE": {full:"TRUE", vi:"Giá trị logic ĐÚNG", note:"Kết quả của một phép so sánh đúng.", ex:"=5>3 trả về TRUE.", cat:"Excel & Sheets"},
  "FALSE": {full:"FALSE", vi:"Giá trị logic SAI", note:"Trong VLOOKUP, FALSE nghĩa là tìm chính xác.", ex:"VLOOKUP(…, FALSE) = tìm khớp chính xác.", cat:"Excel & Sheets"},
  "#N/A": {full:"Not Available", vi:"Lỗi không tìm thấy", note:"Hàm dò tìm không tìm thấy giá trị cần tìm.", ex:"VLOOKUP tìm mã \"SP99\" không có trong bảng → #N/A.", cat:"Excel & Sheets"},
  "#VALUE!": {full:"#VALUE!", vi:"Lỗi sai kiểu dữ liệu/tham số", note:"Ví dụ cộng chữ với số, hoặc các vùng không cùng kích thước.", ex:"=\"abc\" + 5 → #VALUE!.", cat:"Excel & Sheets"},
  "#SPILL!": {full:"#SPILL!", vi:"Lỗi không tràn được kết quả", note:"Ô bên cạnh đang có dữ liệu chắn chỗ cho kết quả dạng mảng.", ex:"=UNIQUE(B2:B100) báo #SPILL! khi ô bên dưới đã có chữ.", cat:"Excel & Sheets"},
  "#NAME?": {full:"#NAME?", vi:"Lỗi tên không hợp lệ", note:"Gõ sai tên hàm hoặc quên ngoặc kép quanh chữ.", ex:"Gõ =VLOKUP(...) sai chính tả → #NAME?.", cat:"Excel & Sheets"},
  "#DIV/0!": {full:"#DIV/0!", vi:"Lỗi chia cho 0", note:"Ví dụ AVERAGEIFS không có dòng nào thoả điều kiện.", ex:"=A2/B2 với B2 = 0 → #DIV/0!.", cat:"Excel & Sheets"},
  "#REF!": {full:"#REF!", vi:"Lỗi tham chiếu hỏng", note:"Ô/cột mà công thức trỏ tới đã bị xoá.", ex:"Xoá cột C trong khi công thức đang trỏ tới C2 → #REF!.", cat:"Excel & Sheets"},
  "Pivot Table": {full:"Pivot Table", vi:"Bảng tổng hợp", note:"Kéo–thả Rows, Columns, Values, Filters để tóm tắt dữ liệu.", ex:"Kéo Chi nhánh vào Rows, Doanh thu vào Values → bảng tổng doanh thu mỗi chi nhánh trong 10 giây.", cat:"Excel & Sheets"},
  "Pivot": {full:"Pivot Table", vi:"Bảng tổng hợp", note:"Kéo–thả Rows, Columns, Values, Filters để tóm tắt dữ liệu.", ex:"Pivot doanh thu theo tháng × sản phẩm.", cat:"Excel & Sheets"},
  "Slicer": {full:"Slicer", vi:"Nút lọc trực quan", note:"Bộ lọc dạng nút bấm cho Pivot/biểu đồ.", ex:"Thêm Slicer \"Kênh bán\" để bấm chọn Sàn TMĐT A/Website và Pivot tự lọc theo.", cat:"Excel & Sheets"},
  "Calculated Field": {full:"Calculated Field", vi:"Trường tính toán trong Pivot", note:"Tạo chỉ số mới từ các trường có sẵn, ví dụ Doanh thu / Số lượng.", ex:"Tạo trường \"Giá TB\" = Doanh thu / Số lượng ngay trong Pivot.", cat:"Excel & Sheets"},
  "Grand Total": {full:"Grand Total", vi:"Tổng cộng", note:"Dòng/cột tổng của Pivot.", ex:"Dòng Grand Total cuối Pivot cho tổng doanh thu mọi chi nhánh.", cat:"Excel & Sheets"},
  "Remove Duplicates": {full:"Remove Duplicates", vi:"Xoá bản ghi trùng (Excel)", note:"Data → Remove Duplicates, chọn cột khoá.", ex:"Chọn cột Mã đơn → Data → Remove Duplicates để xoá đơn nhập trùng.", cat:"Excel & Sheets"},
  "Paste Values": {full:"Paste Values", vi:"Dán giá trị", note:"Chỉ dán kết quả, bỏ công thức.", ex:"Copy cột công thức TRIM rồi Paste Values để giữ kết quả, xoá cột gốc.", cat:"Excel & Sheets"},
  "Refresh": {full:"Refresh", vi:"Làm mới Pivot", note:"Cập nhật Pivot sau khi dữ liệu nguồn thay đổi.", ex:"Thêm 50 dòng dữ liệu mới → bấm Refresh để Pivot cập nhật.", cat:"Excel & Sheets"},
  "Rows": {full:"Rows", vi:"Vùng Hàng của Pivot", note:"Trường đặt ở đây được chia thành các dòng, ví dụ mỗi chi nhánh một dòng.", ex:"Đặt \"Chi nhánh\" vào Rows → mỗi chi nhánh một dòng.", cat:"Excel & Sheets"},
  "Columns": {full:"Columns", vi:"Vùng Cột của Pivot", note:"Trường đặt ở đây được chia thành các cột, ví dụ mỗi sản phẩm một cột.", ex:"Đặt \"Tháng\" vào Columns → mỗi tháng một cột.", cat:"Excel & Sheets"},
  "Values": {full:"Values", vi:"Vùng Giá trị của Pivot", note:"Chỉ số cần tính: Sum (tổng), Count (đếm), Average (trung bình).", ex:"Đặt \"Doanh thu\" vào Values với Sum.", cat:"Excel & Sheets"},
  "Filters": {full:"Filters", vi:"Vùng Bộ lọc của Pivot", note:"Lọc toàn bộ Pivot theo một trường.", ex:"Đặt \"Năm\" vào Filters để chỉ xem 2026.", cat:"Excel & Sheets"},
  "Sum": {full:"Sum", vi:"Tổng", note:"Cách tóm tắt cộng dồn các giá trị.", ex:"Values: Sum of Doanh thu.", cat:"Excel & Sheets"},
  "Count": {full:"Count", vi:"Đếm", note:"Đếm số dòng/số giá trị.", ex:"Values: Count of Mã đơn = số đơn.", cat:"Excel & Sheets"},
  "Average": {full:"Average", vi:"Trung bình", note:"Tổng chia số lượng.", ex:"Values: Average of Doanh thu = giá trị TB mỗi đơn.", cat:"Excel & Sheets"},
  "Group": {full:"Group", vi:"Nhóm", note:"Gom ngày thành tháng/quý/năm hoặc gom số thành khoảng.", ex:"Group ngày đặt hàng theo Months để xem doanh thu từng tháng.", cat:"Excel & Sheets"},
  "Summarize by": {full:"Summarize Values By", vi:"Cách tóm tắt giá trị", note:"Chọn Sum, Count, Average…", ex:"Đổi Summarize by từ Sum sang Count để đếm số đơn.", cat:"Excel & Sheets"},
  "SELECT": {full:"SELECT", vi:"Chọn cột cần lấy", note:"SELECT * lấy mọi cột; có thể tính toán và đặt tên cột mới bằng AS.", ex:"SELECT name, city FROM users;", cat:"SQL"},
  "FROM": {full:"FROM", vi:"Lấy từ bảng nào", note:"FROM orders o: lấy từ bảng orders, đặt tên tắt (alias) là o.", ex:"SELECT * FROM orders;", cat:"SQL"},
  "WHERE": {full:"WHERE", vi:"Lọc dòng theo điều kiện", note:"Chạy TRƯỚC khi gom nhóm. Không dùng được hàm tổng hợp như SUM, COUNT.", ex:"SELECT * FROM orders WHERE status = 'completed';", cat:"SQL"},
  "ORDER BY": {full:"ORDER BY", vi:"Sắp xếp kết quả", note:"Mặc định tăng dần (ASC); thêm DESC để giảm dần.", ex:"SELECT * FROM products ORDER BY price DESC;", cat:"SQL"},
  "ASC": {full:"Ascending", vi:"Tăng dần", note:"Nhỏ → lớn, A → Z. Là mặc định của ORDER BY.", ex:"ORDER BY price ASC → rẻ nhất lên đầu.", cat:"SQL"},
  "DESC": {full:"Descending", vi:"Giảm dần", note:"Lớn → nhỏ, Z → A.", ex:"ORDER BY price DESC → đắt nhất lên đầu.", cat:"SQL"},
  "LIMIT": {full:"LIMIT n", vi:"Lấy tối đa n dòng", note:"Thường đi sau ORDER BY để lấy Top N.", ex:"SELECT * FROM products ORDER BY price DESC LIMIT 3; → top 3 đắt nhất.", cat:"SQL"},
  "OFFSET": {full:"OFFSET n", vi:"Bỏ qua n dòng đầu", note:"LIMIT 1 OFFSET 1 = lấy dòng thứ 2.", ex:"LIMIT 10 OFFSET 20 → lấy trang thứ 3 (mỗi trang 10 dòng).", cat:"SQL"},
  "DISTINCT": {full:"DISTINCT", vi:"Bỏ dòng trùng", note:"SELECT DISTINCT city; COUNT(DISTINCT user_id) đếm số giá trị khác nhau.", ex:"SELECT COUNT(DISTINCT user_id) FROM orders; → số khách đã mua.", cat:"SQL"},
  "AS": {full:"AS (alias)", vi:"Đặt tên mới (bí danh)", note:"SUM(x) AS doanh_thu đặt tên cho cột kết quả.", ex:"SELECT price * 0.9 AS sale_price FROM products;", cat:"SQL"},
  "alias": {full:"alias", vi:"Bí danh, tên gọi tắt", note:"orders o: o là alias của bảng orders.", ex:"FROM orders o JOIN users u ON o.user_id = u.user_id", cat:"SQL"},
  "LIKE": {full:"LIKE", vi:"So khớp theo mẫu chữ", note:"% = chuỗi bất kỳ, _ = đúng 1 ký tự. LIKE 'T%' = bắt đầu bằng T.", ex:"WHERE product_name LIKE '%áo%' → tên có chữ \"áo\".", cat:"SQL"},
  "IN": {full:"IN (…)", vi:"Thuộc danh sách", note:"city IN ('Hà Nội','Đà Nẵng') = city là 1 trong các giá trị.", ex:"WHERE status IN ('cancelled','pending')", cat:"SQL"},
  "NOT IN": {full:"NOT IN (…)", vi:"Không thuộc danh sách", note:"⚠️ Nếu danh sách có NULL thì không trả về dòng nào.", ex:"WHERE user_id NOT IN (SELECT user_id FROM orders) → người chưa mua.", cat:"SQL"},
  "NOT": {full:"NOT", vi:"Phủ định", note:"Đảo ngược điều kiện.", ex:"WHERE NOT status = 'completed'", cat:"SQL"},
  "BETWEEN": {full:"BETWEEN a AND b", vi:"Nằm trong khoảng (gồm 2 đầu)", note:"price BETWEEN 100 AND 200 tương đương price >= 100 AND price <= 200.", ex:"WHERE order_date BETWEEN '2026-03-01' AND '2026-03-31'", cat:"SQL"},
  "NULL": {full:"NULL", vi:"Ô trống, không có giá trị", note:"Kiểm tra bằng IS NULL, không dùng = NULL.", ex:"Khách chưa khai báo thành phố → city = NULL.", cat:"SQL"},
  "IS NULL": {full:"IS NULL", vi:"Là ô trống", note:"city IS NULL. Ngược lại: IS NOT NULL.", ex:"SELECT name FROM users WHERE city IS NULL;", cat:"SQL"},
  "IS NOT NULL": {full:"IS NOT NULL", vi:"Không trống", note:"Giữ các dòng có giá trị.", ex:"WHERE email IS NOT NULL → khách có email.", cat:"SQL"},
  "GROUP BY": {full:"GROUP BY", vi:"Gom nhóm", note:"Mỗi nhóm thành 1 dòng; cột trong SELECT phải nằm trong GROUP BY hoặc trong hàm tổng hợp.", ex:"SELECT city, COUNT(*) FROM users GROUP BY city;", cat:"SQL"},
  "HAVING": {full:"HAVING", vi:"Lọc nhóm sau khi gom", note:"Dùng được hàm tổng hợp: HAVING COUNT(*) >= 3.", ex:"GROUP BY user_id HAVING COUNT(*) >= 3 → khách mua từ 3 đơn.", cat:"SQL"},
  "AVG": {full:"AVG(column)", vi:"Trung bình cộng (SQL)", note:"Bỏ qua NULL.", ex:"SELECT AVG(price) FROM products;", cat:"SQL"},
  "MIN": {full:"MIN(column)", vi:"Giá trị nhỏ nhất", note:"Dùng được cho số, ngày, chữ.", ex:"SELECT MIN(order_date) FROM orders; → ngày đơn đầu tiên.", cat:"SQL"},
  "MAX": {full:"MAX(column)", vi:"Giá trị lớn nhất", note:"MAX(order_date) = ngày gần nhất.", ex:"SELECT MAX(price) FROM products;", cat:"SQL"},
  "ROUND": {full:"ROUND(x, n)", vi:"Làm tròn n chữ số thập phân", note:"ROUND(1.928, 2) = 1.93.", ex:"SELECT ROUND(AVG(price), 2) FROM products;", cat:"SQL"},
  "COALESCE": {full:"COALESCE(a, b, …)", vi:"Lấy giá trị không trống đầu tiên", note:"COALESCE(city, 'Chưa rõ') thay NULL bằng 'Chưa rõ'.", ex:"SELECT COALESCE(city, 'Chưa rõ') FROM users;", cat:"SQL"},
  "substr": {full:"substr(text, start, length)", vi:"Cắt chuỗi (SQLite)", note:"substr('2026-03-15', 1, 7) = '2026-03'.", ex:"substr(order_date, 1, 7) AS month → gom đơn theo tháng.", cat:"SQL"},
  "julianday": {full:"julianday(date)", vi:"Đổi ngày thành số ngày (SQLite)", note:"Lấy julianday(ngày sau) − julianday(ngày trước) = số ngày cách nhau.", ex:"julianday('2026-03-08') − julianday('2026-01-20') = 47 ngày.", cat:"SQL"},
  "JOIN": {full:"JOIN", vi:"Ghép bảng theo khoá chung", note:"Viết JOIN không có chữ gì phía trước nghĩa là INNER JOIN.", ex:"SELECT o.order_id, u.name FROM orders o JOIN users u ON o.user_id = u.user_id;", cat:"SQL"},
  "INNER JOIN": {full:"INNER JOIN", vi:"Ghép, chỉ giữ dòng khớp ở cả 2 bảng", note:"Dòng không tìm được cặp sẽ bị loại.", ex:"orders INNER JOIN products → chỉ các đơn có sản phẩm tồn tại.", cat:"SQL"},
  "LEFT JOIN": {full:"LEFT JOIN", vi:"Ghép, giữ mọi dòng của bảng bên trái", note:"Không tìm được cặp thì cột bảng phải là NULL. Dùng để tìm \"người chưa mua\".", ex:"users LEFT JOIN orders … WHERE o.order_id IS NULL → khách chưa mua lần nào.", cat:"SQL"},
  "ON": {full:"ON", vi:"Điều kiện ghép bảng", note:"ON o.user_id = u.user_id.", ex:"JOIN products p ON o.product_id = p.product_id", cat:"SQL"},
  "UNION": {full:"UNION", vi:"Nối kết quả theo chiều dọc, bỏ trùng", note:"Hai truy vấn phải có cùng số cột.", ex:"SELECT city FROM users UNION SELECT city FROM stores; → danh sách thành phố không trùng.", cat:"SQL"},
  "UNION ALL": {full:"UNION ALL", vi:"Nối kết quả theo chiều dọc, giữ trùng", note:"Nhanh hơn UNION vì không phải bỏ trùng.", ex:"Gộp đơn 2025 và 2026 từ 2 bảng: SELECT * FROM orders_2025 UNION ALL SELECT * FROM orders_2026;", cat:"SQL"},
  "Subquery": {full:"Subquery", vi:"Truy vấn con (truy vấn lồng)", note:"Một SELECT nằm trong ngoặc bên trong câu lệnh khác.", ex:"WHERE price > (SELECT AVG(price) FROM products)", cat:"SQL"},
  "CTE": {full:"Common Table Expression", vi:"Bảng tạm đặt tên bằng WITH", note:"WITH ten AS (SELECT …) SELECT … FROM ten. Giúp chia bài toán thành từng bước.", ex:"WITH revenue AS (SELECT user_id, SUM(...) AS total FROM ... GROUP BY user_id) SELECT * FROM revenue WHERE total > 1000000;", cat:"SQL"},
  "WITH": {full:"WITH", vi:"Khai báo bảng tạm (CTE)", note:"Nhiều CTE cách nhau bằng dấu phẩy.", ex:"WITH a AS (...), b AS (...) SELECT ...", cat:"SQL"},
  "CASE WHEN": {full:"CASE WHEN … THEN … ELSE … END", vi:"Nếu… thì… (giống IF/IFS)", note:"Xét từ trên xuống, gặp điều kiện đúng đầu tiên thì dừng.", ex:"CASE WHEN price >= 1000000 THEN 'Cao' ELSE 'Thấp' END AS hang_gia", cat:"SQL"},
  "CASE": {full:"CASE … END", vi:"Biểu thức điều kiện", note:"Giống IFS trong Excel.", ex:"CASE status WHEN 'completed' THEN 'Hoàn thành' END", cat:"SQL"},
  "THEN": {full:"THEN", vi:"Thì (kết quả khi đúng)", note:"Đi sau WHEN.", ex:"WHEN total >= 2000000 THEN 'VIP'", cat:"SQL"},
  "ELSE": {full:"ELSE", vi:"Còn lại thì", note:"Giá trị mặc định nếu không điều kiện nào đúng; thiếu ELSE sẽ ra NULL.", ex:"ELSE 'Thường'", cat:"SQL"},
  "END": {full:"END", vi:"Kết thúc CASE", note:"Bắt buộc có.", ex:"CASE … END AS phan_khuc", cat:"SQL"},
  "EXISTS": {full:"EXISTS (subquery)", vi:"Có tồn tại ít nhất 1 dòng", note:"NOT EXISTS an toàn với NULL hơn NOT IN.", ex:"WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.user_id AND o.status = 'cancelled')", cat:"SQL"},
  "Window Function": {full:"Window Function", vi:"Hàm cửa sổ", note:"Tính trên một nhóm dòng nhưng KHÔNG gộp dòng như GROUP BY.", ex:"SUM(revenue) OVER (ORDER BY month) → doanh thu luỹ kế mà vẫn giữ từng tháng.", cat:"SQL"},
  "OVER": {full:"OVER (…)", vi:"Khai báo cửa sổ cho hàm", note:"OVER (PARTITION BY nhóm ORDER BY thứ tự).", ex:"RANK() OVER (ORDER BY total DESC)", cat:"SQL"},
  "PARTITION BY": {full:"PARTITION BY", vi:"Chia cửa sổ theo nhóm", note:"Giống GROUP BY nhưng giữ nguyên số dòng.", ex:"ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) → đánh số lại trong từng danh mục.", cat:"SQL"},
  "ROW_NUMBER": {full:"ROW_NUMBER()", vi:"Đánh số thứ tự 1, 2, 3…", note:"Không bao giờ trùng số, kể cả khi đồng hạng.", ex:"Lọc rn = 1 để lấy đơn gần nhất của mỗi khách.", cat:"SQL"},
  "RANK": {full:"RANK()", vi:"Xếp hạng, đồng hạng thì nhảy cóc", note:"1, 2, 2, 4…", ex:"Điểm 10, 9, 9, 8 → hạng 1, 2, 2, 4.", cat:"SQL"},
  "DENSE_RANK": {full:"DENSE_RANK()", vi:"Xếp hạng, đồng hạng không nhảy cóc", note:"1, 2, 2, 3…", ex:"Điểm 10, 9, 9, 8 → hạng 1, 2, 2, 3.", cat:"SQL"},
  "LAG": {full:"LAG(column, n)", vi:"Lấy giá trị dòng TRƯỚC", note:"Dùng tính MoM (so với tháng trước).", ex:"LAG(revenue) OVER (ORDER BY month) → doanh thu tháng trước để tính MoM.", cat:"SQL"},
  "LEAD": {full:"LEAD(column, n)", vi:"Lấy giá trị dòng SAU", note:"Ví dụ ngày đơn hàng kế tiếp.", ex:"LEAD(order_date) OVER (PARTITION BY user_id ORDER BY order_date) → ngày mua kế tiếp.", cat:"SQL"},
  "FIRST_VALUE": {full:"FIRST_VALUE(column)", vi:"Giá trị dòng đầu tiên của cửa sổ", note:"Kết hợp ORDER BY để lấy rẻ nhất/sớm nhất trong nhóm.", ex:"FIRST_VALUE(product_name) OVER (PARTITION BY category ORDER BY price) → sản phẩm rẻ nhất mỗi danh mục.", cat:"SQL"},
  "Schema": {full:"Schema", vi:"Sơ đồ cấu trúc bảng", note:"Danh sách các bảng, tên cột và kiểu dữ liệu.", ex:"Schema ShopVui: users(user_id, name, city), orders(order_id, user_id, …), products(…).", cat:"SQL"},
  "Data-Ink Ratio": {full:"Data-Ink Ratio", vi:"Tỉ lệ mực dữ liệu", note:"Lượng nét vẽ thể hiện dữ liệu ÷ tổng nét vẽ. Càng cao, biểu đồ càng ít nhiễu (Edward Tufte).", ex:"Bỏ lưới đậm, viền và nền ảnh khỏi biểu đồ cột → tăng Data-Ink Ratio.", cat:"Trực quan hoá"},
  "Chartjunk": {full:"Chartjunk", vi:"Rác biểu đồ", note:"Trang trí không mang dữ liệu: 3D, bóng đổ, lưới dày, nền ảnh, màu vô nghĩa.", ex:"Biểu đồ cột 3D có bóng đổ và hình nền sản phẩm là Chartjunk.", cat:"Trực quan hoá"},
  "Dashboard": {full:"Dashboard", vi:"Bảng điều khiển số liệu", note:"Một màn hình tập hợp các KPI và biểu đồ để theo dõi tình hình kinh doanh.", ex:"Dashboard bán hàng: hàng KPI trên cùng, dưới là doanh thu theo kênh và theo tháng.", cat:"Trực quan hoá"},
  "Scatter": {full:"Scatter plot", vi:"Biểu đồ phân tán", note:"Mỗi chấm là 1 đối tượng; dùng xem quan hệ giữa 2 biến số.", ex:"Mỗi chấm là 1 chiến dịch: trục ngang mức giảm giá, trục dọc biên lợi nhuận.", cat:"Trực quan hoá"},
  "Heatmap": {full:"Heatmap", vi:"Bản đồ nhiệt", note:"Bảng 2 chiều tô màu theo giá trị: ô càng đậm, giá trị càng lớn.", ex:"Bảng ngày trong tuần × khung giờ, ô Thứ 7 20h đậm nhất → giờ vàng livestream.", cat:"Trực quan hoá"},
  "Donut": {full:"Donut chart", vi:"Biểu đồ tròn rỗng", note:"Biến thể của biểu đồ tròn, cùng quy tắc: tổng 100%, ít phần.", ex:"Donut tỉ trọng cách thanh toán: COD 45%, ví 30%, thẻ 15%, chuyển khoản 10%.", cat:"Trực quan hoá"},
  "Insight": {full:"Insight", vi:"Phát hiện có ý nghĩa", note:"Không chỉ đọc số mà nói được \"vậy thì sao\" và nên làm gì.", ex:"Mô tả: \"Tháng 9 giao 3,8 ngày\". Insight: \"Giao chậm gấp đôi từ tháng 7, trùng lúc khách quay lại giảm\".", cat:"Trực quan hoá"},
  "Outlier": {full:"Outlier", vi:"Giá trị ngoại lệ", note:"Điểm nằm xa xu hướng chung; cần điều tra, không tự ý xoá.", ex:"Đơn giao 2 ngày nhưng bị 1,5 sao → kiểm tra có phải hàng lỗi.", cat:"Thống kê"},
  "Legend": {full:"Legend", vi:"Chú giải", note:"Bảng giải thích màu/ký hiệu. Nên thay bằng nhãn ghi trực tiếp khi có thể.", ex:"Thay Legend ở cuối bằng chữ \"Sàn TMĐT B\" ghi ngay cuối đường.", cat:"Trực quan hoá"},
  "Annotation": {full:"Annotation", vi:"Chú thích trên biểu đồ", note:"Dòng ghi chú đặt ngay tại điểm quan trọng, ví dụ \"Đổi đơn vị vận chuyển\".", ex:"Mũi tên ghi \"Đổi đơn vị vận chuyển\" tại tháng 6 trên biểu đồ.", cat:"Trực quan hoá"},
  "Action title": {full:"Action title", vi:"Tiêu đề kết luận", note:"Tiêu đề nói luôn ý chính có số liệu, thay vì chỉ mô tả biểu đồ.", ex:"\"Đà Nẵng là chi nhánh duy nhất dưới mục tiêu\" thay cho \"Doanh thu theo chi nhánh\".", cat:"Trực quan hoá"},
  "Drill-down": {full:"Drill-down", vi:"Đi sâu vào chi tiết", note:"Bấm vào tổng để xem các trang chi tiết hơn.", ex:"Bấm vào thẻ Doanh thu → mở trang doanh thu theo từng kênh, từng sản phẩm.", cat:"Trực quan hoá"},
  "Cherry-picking": {full:"Cherry-picking", vi:"Chọn số liệu có lợi", note:"Chỉ đưa đoạn dữ liệu ủng hộ kết luận mình muốn, giấu phần còn lại.", ex:"Chỉ đưa 3 tháng tăng trong một năm đang giảm.", cat:"Trực quan hoá"},
  "Confounder": {full:"Confounding variable", vi:"Biến gây nhiễu", note:"Yếu tố thứ ba tác động lên cả 2 biến, tạo ra tương quan giả.", ex:"Trời nóng làm tăng cả doanh số quạt và trà sữa.", cat:"Thống kê"},
  "Storytelling": {full:"Data Storytelling", vi:"Kể chuyện bằng dữ liệu", note:"Bối cảnh → Xung đột → Giải pháp, dùng số liệu và biểu đồ làm bằng chứng.", ex:"Bối cảnh 42% khách quay lại → xung đột còn 31% → đề xuất đổi đối tác giao hàng.", cat:"Trực quan hoá"},
  "SCR": {full:"Situation – Complication – Resolution", vi:"Bối cảnh – Xung đột – Giải pháp", note:"Cấu trúc 3 hồi của một câu chuyện dữ liệu.", ex:"S: tỉ lệ quay lại ổn định 42%. C: giảm còn 31% từ tháng 7. R: thử đối tác giao nhanh ở 3 tỉnh.", cat:"Trực quan hoá"},
  "Big Idea": {full:"Big Idea", vi:"Ý chính trong 1 câu", note:"Gồm vấn đề, nguyên nhân, hành động và lợi ích.", ex:"\"Giao chậm đang làm mất khách cũ; đổi đối tác ở 3 tỉnh có thể lấy lại 0,6 tỷ/tháng.\"", cat:"Trực quan hoá"},
  "Waterfall": {full:"Waterfall chart", vi:"Biểu đồ thác nước", note:"Tách một thay đổi lớn thành các phần cộng/trừ.", ex:"5,0 tỷ − 0,9 (khách cũ) + 0,3 (khách mới) − 0,1 (AOV) = 4,3 tỷ.", cat:"Trực quan hoá"},
  "Funnel": {full:"Funnel", vi:"Phễu chuyển đổi", note:"Các bước khách đi qua: xem → giỏ → thanh toán → mua. Tỉ lệ mỗi bước = bước sau ÷ bước trước.", ex:"1.200.000 lượt xem → 96.000 thêm giỏ → 38.400 thanh toán → 31.000 đơn.", cat:"Trực quan hoá"},
  "Pilot": {full:"Pilot", vi:"Thử nghiệm quy mô nhỏ", note:"Áp dụng ở 1–2 nơi, so với nhóm chưa áp dụng, rồi mới mở rộng.", ex:"Đổi đối tác giao hàng ở 2 tỉnh trong 6 tuần trước khi áp dụng toàn quốc.", cat:"Trực quan hoá"},
  "ROAS": {full:"Return on Ad Spend", vi:"Doanh thu trên chi phí quảng cáo", note:"ROAS = Doanh thu ÷ Chi phí quảng cáo. ROAS 4 = mỗi 1 đồng quảng cáo mang về 4 đồng doanh thu.", ex:"Chi 0,7 tỷ quảng cáo Sàn TMĐT B, thu 2,9 tỷ → ROAS ≈ 4,1.", cat:"Kinh doanh & KPI"},
  "CAC": {full:"Customer Acquisition Cost", vi:"Chi phí để có 1 khách hàng mới", note:"CAC = Tổng chi phí marketing ÷ Số khách mới.", ex:"Chi 95 triệu marketing, có 1.000 khách mới → CAC = 95 nghìn.", cat:"Kinh doanh & KPI"},
  "COD": {full:"Cash On Delivery", vi:"Trả tiền khi nhận hàng", note:"Rủi ro khách từ chối nhận hàng cao hơn thanh toán trước.", ex:"45% đơn của ShopVui là COD.", cat:"Kinh doanh & KPI"},
  "ETL": {full:"Extract – Transform – Load", vi:"Trích xuất – Biến đổi – Nạp dữ liệu", note:"Quy trình lấy dữ liệu từ nhiều nguồn, làm sạch rồi nạp vào kho dữ liệu để phân tích.", ex:"Mỗi đêm lấy đơn hàng từ Sàn TMĐT A, làm sạch tên khách, rồi nạp vào bảng orders của kho dữ liệu.", cat:"Kinh doanh & KPI"},
  "BI": {full:"Business Intelligence", vi:"Phân tích kinh doanh thông minh", note:"Nhóm công cụ và quy trình biến dữ liệu thành báo cáo, dashboard.", ex:"Power BI, Looker Studio, Tableau là các công cụ BI để dựng dashboard.", cat:"Kinh doanh & KPI"}
};

/* Thuật ngữ Quality & Process Management (nhãn "Quality & Process" trong Từ điển).
   Một từ trùng với Data Analyst nhưng khác nghĩa (vd. QC) sẽ hiện nghĩa đúng theo kỹ năng đang học. */
const GLOSSARY_QA = {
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

/* Biến thể cách viết (chữ thường, số nhiều…) trỏ về thuật ngữ gốc */
const GLOSSARY_ALIAS = {"Data Storytelling": "Storytelling", "Scatter plot": "Scatter", "Dashboards": "Dashboard", "dashboard": "Dashboard", "Outliers": "Outlier", "Waterfall chart": "Waterfall", "subquery": "Subquery", "Window Functions": "Window Function", "window function": "Window Function", "schema": "Schema", "mean": "Mean", "median": "Median", "mode": "Mode", "PivotTable": "Pivot Table", "Paste values": "Paste Values", "Quality Gates": "Quality Gate", "quality gate": "Quality Gate", "quality gates": "Quality Gate", "Stage Gate": "Quality Gate", "acceptance criteria": "Acceptance Criteria", "Acceptance criteria": "Acceptance Criteria", "Check sheet": "Check Sheet", "check sheet": "Check Sheet", "Check Sheets": "Check Sheet", "check sheets": "Check Sheet", "Control chart": "Control Chart", "control chart": "Control Chart", "Control Charts": "Control Chart", "control charts": "Control Chart", "calibration": "Calibration", "effectiveness check": "Effectiveness Check", "Effectiveness check": "Effectiveness Check", "containment": "Containment", "Root cause": "Root Cause", "root cause": "Root Cause", "root causes": "Root Cause", "corrective action": "Corrective Action", "Corrective action": "Corrective Action", "corrective actions": "Corrective Action", "preventive action": "Preventive Action", "Preventive action": "Preventive Action", "leading KPI": "Leading KPI", "leading KPIs": "Leading KPI", "Leading KPIs": "Leading KPI", "leading indicators": "Leading KPI", "Leading indicators": "Leading KPI", "lagging KPI": "Lagging KPI", "lagging KPIs": "Lagging KPI", "Lagging KPIs": "Lagging KPI", "lagging indicators": "Lagging KPI", "Lagging indicators": "Lagging KPI", "nonconformity": "Nonconformity", "nonconformities": "Nonconformity", "sign-off": "Sign-off", "poka-yoke": "Poka-yoke", "stratification": "Stratification", "tampering": "Tampering", "Ishikawa diagram": "Ishikawa", "fishbone": "Fishbone", "Pareto Chart": "Pareto", "Pareto chart": "Pareto", "common cause": "Common cause", "special cause": "Special cause", "Special-cause": "Special cause", "special-cause": "Special cause", "Work Instruction": "WI", "Work Instructions": "WI", "baseline": "Baseline", "action plan": "Action Plan", "lessons learned": "Lessons Learned", "Lessons learned": "Lessons Learned", "service credit": "Service Credit", "Service credits": "Service Credit", "service credits": "Service Credit", "escalation": "Escalation", "Gage R&amp;R": "Gage R&R", "Value-added (VA)": "Value-added", "DFMEA": "FMEA", "PFMEA": "FMEA", "Action Priority (AP)": "Action Priority"};
