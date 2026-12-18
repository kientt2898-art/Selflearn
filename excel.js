window.EXCEL_DATA = {
  id: "excel",
  title: "Excel Thực Chiến",
  subtitle: "Từ số 0 đến tự động hóa báo cáo công sở",
  color: "#10b981",
  lessons: [
    {
      id: "ex-1",
      level: "Cơ bản (Fresher)",
      title: "Tư duy dữ liệu sạch & Phím tắt",
      summary: "Bảng dữ liệu sạch là nền của mọi báo cáo: mỗi cột một loại thông tin, mỗi dòng một bản ghi, kèm các phím tắt dùng hằng ngày.",
      xp: 100,
      sections: [
        {
          h: "Quy tắc bảng dữ liệu sạch",
          html: "<ul><li><b>Một dòng tiêu đề duy nhất</b>, mỗi cột một loại thông tin (Ngày, Khu vực, Doanh thu), không để cột trống ở giữa.</li>\n<li><b>Mỗi dòng là một bản ghi đầy đủ:</b> không gộp ô (Merge Cells) trong vùng dữ liệu. Ô gộp làm Filter, Sort và Pivot Table chạy sai.</li>\n<li><b>Đúng kiểu dữ liệu:</b> số là số (căn phải), ngày là ngày thật, không gõ \"5 triệu\" hay \"12/3 (thứ 2)\" vào ô số.</li>\n<li>Muốn trình bày đẹp thì làm ở sheet báo cáo, đừng làm ở sheet dữ liệu gốc.</li></ul>"
        },
        {
          h: "Phím tắt và tham chiếu cần thuộc",
          html: "<ul><li><b>F4:</b> chuyển nhanh giữa tham chiếu tương đối A1, tuyệt đối $A$1 và hỗn hợp A$1, $A1. Dấu $ \"khoá\" hàng hoặc cột khi kéo công thức.</li>\n<li><b>Ctrl + mũi tên:</b> nhảy tới ô cuối của vùng dữ liệu. Thêm Shift để chọn cả vùng.</li>\n<li><b>Ctrl + Shift + L:</b> bật, tắt bộ lọc (Filter).</li>\n<li><b>Ctrl + T:</b> biến vùng dữ liệu thành Table: tự mở rộng khi thêm dòng, công thức tự chép xuống, Pivot và biểu đồ tự cập nhật vùng.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm Kế toán",
          q: "Em ơi, file danh sách khách hàng em gửi đang gộp ô (Merge Cells) ở cột Khu vực nên anh không Filter hay chạy Pivot Table được. Xử lý chuẩn nhất là gì?",
          options: [
            "Bỏ Merge Cells và điền đầy đủ giá trị khu vực xuống từng dòng dữ liệu",
            "Giữ nguyên Merge Cells và copy sang một sheet khác để lọc",
            "Dùng hàm VLOOKUP để tự động đọc qua các ô đang bị gộp",
            "Chuyển toàn bộ bảng sang định dạng ảnh để tránh bị lệch dòng khi gửi cho người khác lọc dữ liệu"
          ],
          ans: 0,
          exp: "Nguyên tắc vàng của dữ liệu sạch (Tabular Data) trong Excel: mỗi cột là 1 trường thông tin, mỗi dòng là 1 bản ghi độc lập, tuyệt đối không dùng Merge Cells trong vùng dữ liệu thô."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Làm sao để cố định vùng tham chiếu khi kéo công thức trong Excel và phím tắt thao tác nhanh là gì?'",
          options: [
            "Dùng dấu $ (ví dụ $A$1:$B$10), bấm phím F4 (hoặc Fn + F4)",
            "Dùng dấu # (ví dụ #A#1:#B#10), bấm phím F2",
            "Dùng dấu @ trước tên cột, bấm tổ hợp Ctrl + Shift + L",
            "Bôi đen vùng dữ liệu và bấm Ctrl + T"
          ],
          ans: 0,
          exp: "Phím F4 giúp chuyển đổi nhanh giữa tham chiếu tuyệt đối ($A$1), hỗn hợp (A$1, $A1) và tương đối (A1) — kỹ năng bắt buộc mọi vị trí văn phòng đều phải dùng thành thạo."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Dữ liệu",
          q: "Cột Doanh thu trông đầy đủ số nhưng =SUM(C2:C500) lại trả về 0, các số đều căn trái và có tam giác xanh ở góc ô. Nguyên nhân là gì?",
          options: [
            "Các số đang được lưu dạng chữ (Text), nên SUM bỏ qua; cần chuyển về dạng số bằng VALUE hoặc Text to Columns",
            "Vùng C2:C500 có ô trống ở giữa, nên SUM dừng lại ở ô trống đầu tiên và trả về 0, cần bỏ ô trống rồi tính lại",
            "Chế độ tính toán đang để Manual, cần bấm F9 thì SUM mới cộng các số mới nhập để cập nhật lại toàn bộ kết quả",
            "Cột đang bị ẩn bởi bộ lọc, SUM không cộng các dòng đang bị ẩn trong vùng lọc"
          ],
          ans: 0,
          exp: "Tam giác xanh và căn trái là dấu hiệu số lưu dạng chữ. SUM bỏ qua chữ nên ra 0. Chuyển bằng VALUE, nhân 1, hoặc Data → Text to Columns. (Ô trống không làm SUM dừng; SUBTOTAL mới là hàm bỏ dòng bị lọc.)"
        },
        {
          type: "scenario",
          role: "Trưởng nhóm Kinh doanh",
          q: "File có 20.000 dòng. Anh nhờ em chọn nhanh toàn bộ cột Doanh thu từ C2 đến dòng cuối để định dạng. Cách nhanh và chính xác nhất là gì?",
          options: [
            "Bấm vào C2 rồi nhấn Ctrl + Shift + Mũi tên xuống để chọn tới ô cuối có dữ liệu",
            "Bấm vào C2 rồi kéo chuột xuống thật nhanh cho đến khi thấy dòng trống đầu tiên trong cột",
            "Bấm vào tiêu đề cột C để chọn cả cột, kể cả hơn một triệu dòng trống phía dưới",
            "Bấm Ctrl + A hai lần để chọn toàn bộ sheet rồi bỏ chọn các cột không cần"
          ],
          ans: 0,
          exp: "Ctrl + Shift + mũi tên chọn từ ô hiện tại tới ô cuối của vùng liên tục. Kéo chuột với 20.000 dòng vừa chậm vừa dễ thừa, thiếu."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Vì sao em hay bấm Ctrl + T để biến vùng dữ liệu thành Table trước khi làm báo cáo?'",
          options: [
            "Vì Table tự mở rộng khi thêm dòng mới, công thức tự chép xuống, Pivot và biểu đồ tự cập nhật vùng dữ liệu",
            "Vì Table giúp file nhẹ hơn nhiều và mở nhanh hơn, nhất là khi dữ liệu có hàng chục nghìn dòng",
            "Vì chỉ dữ liệu dạng Table mới dùng được hàm VLOOKUP, XLOOKUP và SUMIFS một cách chính xác",
            "Vì Table tự khoá dữ liệu, người khác mở file sẽ không sửa được nội dung trong vùng đó"
          ],
          ans: 0,
          exp: "Lợi ích chính của Table: vùng dữ liệu tự lớn lên, công thức tự chép, tham chiếu theo tên cột dễ đọc. Table không khoá dữ liệu và không bắt buộc để dùng hàm dò tìm."
        }
      ]
    },
    {
      id: "ex-3",
      level: "Cơ bản (Fresher)",
      title: "Làm sạch chữ, số, ngày & chặn nhập sai",
      summary: "Làm sạch chữ và số bị nhập sai, chặn nhập sai ngay từ đầu bằng danh sách chọn.",
      xp: 100,
      sections: [
        {
          h: "Lỗi nhập liệu hay gặp",
          html: "<ul><li><b>Khoảng trắng thừa:</b> \"Hà Nội \" khác \"Hà Nội\" nên lọc, đếm, dò tìm đều sai. Dùng <b>TRIM</b> để xoá khoảng trắng thừa.</li>\n<li><b>Số lưu dạng chữ:</b> số căn trái, có tam giác xanh, SUM ra 0. Chuyển bằng VALUE, nhân với 1, hoặc Data → Text to Columns.</li>\n<li><b>Ngày dạng chữ:</b> \"05/03/2026\" gõ vào máy định dạng Mỹ có thể thành ngày 3 tháng 5. Kiểm tra bằng cách đổi định dạng ô sang số: ngày thật sẽ ra một con số.</li></ul>"
        },
        {
          h: "Chặn sai từ đầu",
          html: "<ul><li><b>Data Validation</b> (Kiểm tra nhập liệu): tạo danh sách chọn (List) cho cột như Khu vực, Trạng thái; giới hạn số, ngày trong khoảng hợp lệ.</li>\n<li><b>Remove Duplicates</b> xoá dòng trùng ngay lập tức. Luôn chép dữ liệu gốc ra trước và chọn đúng cột làm khoá, nếu không sẽ xoá nhầm.</li>\n<li><b>TEXT</b> định dạng số, ngày khi ghép chuỗi: =\"Ngày \" & TEXT(A2, \"dd/mm/yyyy\").</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Dữ liệu",
          q: "COUNTIF(B:B, \"Hà Nội\") trả về 37, nhưng lọc tay thấy có 52 dòng Hà Nội. Khi bấm vào vài ô, em thấy \"Hà Nội \" có dấu cách ở cuối. Cách xử lý chuẩn là gì?",
          options: [
            "Tạo cột phụ =TRIM(B2) để xoá khoảng trắng thừa, dán lại dạng giá trị rồi đếm trên cột đã làm sạch",
            "Đổi điều kiện thành \"Hà Nội*\" là đủ, không cần làm sạch vì COUNTIF đã tự bỏ qua khoảng trắng ở đầu chuỗi",
            "Định dạng lại cột B sang kiểu chữ (Text) để Excel hiểu mọi giá trị là giống nhau",
            "Sắp xếp cột B từ A đến Z để các ô giống nhau đứng cạnh nhau, rồi đếm lại bằng COUNTIF"
          ],
          ans: 0,
          exp: "Khoảng trắng thừa làm \"Hà Nội \" khác \"Hà Nội\". TRIM xoá khoảng trắng đầu, cuối và khoảng trắng kép. Dùng ký tự đại diện * chỉ chữa tạm cho một công thức, dữ liệu vẫn bẩn."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Hành chính",
          q: "Chị muốn cột Phòng ban trong file nhân sự chỉ được chọn 1 trong 6 phòng có sẵn, không ai gõ tay sai chính tả nữa. Em làm thế nào?",
          options: [
            "Dùng Data Validation, chọn kiểu List trỏ tới danh sách 6 phòng ban để ô chỉ cho chọn từ danh sách",
            "Dùng Conditional Formatting tô đỏ các ô gõ sai để người nhập tự nhìn thấy và sửa lại trước khi gửi file",
            "Khoá cả cột Phòng ban bằng Protect Sheet để không ai được nhập vào cột đó nữa",
            "Viết ghi chú ở dòng tiêu đề nhắc mọi người gõ đúng tên 6 phòng ban theo mẫu"
          ],
          ans: 0,
          exp: "Data Validation dạng List chặn sai ngay lúc nhập. Tô màu chỉ báo sau khi đã sai; khoá cột thì không ai nhập được."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Công thức",
          q: "Công thức =\"Hạn nộp: \" & A2 (A2 là ngày 15/03/2026) lại hiện ra \"Hạn nộp: 46096\". Sửa thế nào?",
          options: [
            "Dùng =\"Hạn nộp: \" & TEXT(A2, \"dd/mm/yyyy\") để đổi ngày sang chữ đúng định dạng trước khi ghép",
            "Định dạng ô chứa công thức sang kiểu Date thì kết quả ghép sẽ tự hiện đúng ngày tháng",
            "Đổi dấu & thành hàm CONCAT vì dấu & không ghép được dữ liệu kiểu ngày tháng",
            "Gõ lại ngày ở A2 dưới dạng chữ \"15/03/2026\" để công thức ghép ra đúng"
          ],
          ans: 0,
          exp: "Excel lưu ngày là số thứ tự (46096). Khi ghép chuỗi, phải dùng TEXT để định dạng. Đổi định dạng ô kết quả không có tác dụng vì kết quả đã là chữ."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Fresher",
          q: "Nhà tuyển dụng hỏi: 'Trước khi bấm Remove Duplicates trên file khách hàng, em làm gì?'",
          options: [
            "Sao lưu dữ liệu gốc và chọn đúng cột làm khoá trùng (ví dụ số điện thoại đã chuẩn hoá), không chọn tất cả cột cho nhanh",
            "Sắp xếp dữ liệu theo tên khách hàng để Remove Duplicates chạy nhanh và xoá đúng hơn khi trùng tên",
            "Không cần làm gì, vì Remove Duplicates có nút Undo và luôn hỏi lại trước khi xoá dòng, nếu chọn nhầm cột thì chỉ cần bấm Ctrl + Z",
            "Tô màu toàn bộ các dòng để sau khi xoá có thể nhìn màu mà biết dòng nào đã bị xoá"
          ],
          ans: 0,
          exp: "Remove Duplicates xoá ngay. Chọn sai cột khoá sẽ xoá nhầm khách khác nhau hoặc bỏ sót trùng. Luôn giữ bản gốc trước khi xoá hàng loạt."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Ngày tháng",
          q: "File xuất từ phần mềm có cột Ngày dạng \"05/03/2026\". Lọc theo tháng 3 thì thiếu nhiều dòng, còn tháng 5 lại có đơn lạ. Nguyên nhân có khả năng nhất?",
          options: [
            "Máy đọc theo định dạng tháng/ngày nên \"05/03\" thành ngày 3 tháng 5; một số dòng còn ở dạng chữ, cần chuyển đúng ngày/tháng",
            "Phần mềm xuất file bị lỗi làm sai ngày của các đơn hàng, cần xuất lại file từ đầu với định dạng mới",
            "Bộ lọc của Excel chỉ hiểu ngày khi ô có cả giờ phút, nên các ngày không có giờ bị lọc sai theo tháng",
            "Cột Ngày cần được sắp xếp tăng dần thì bộ lọc theo tháng mới chạy đúng"
          ],
          ans: 0,
          exp: "Lỗi lệch ngày/tháng rất hay gặp khi máy đặt định dạng Mỹ (mm/dd). Ngày ≤ 12 bị hiểu nhầm, ngày > 12 thành chữ. Dùng Text to Columns chọn kiểu DMY hoặc DATE(năm, tháng, ngày) để chuyển lại."
        }
      ]
    },
    {
      id: "ex-2",
      level: "Ứng dụng (Junior)",
      title: "XLOOKUP, SUMIFS & Bắt lỗi dữ liệu",
      summary: "Dò tìm dữ liệu giữa hai bảng, tổng hợp theo nhiều điều kiện và đọc hiểu các lỗi công thức.",
      xp: 120,
      sections: [
        {
          h: "Dò tìm: VLOOKUP và XLOOKUP",
          html: "<ul><li><b>VLOOKUP(giá trị, bảng, cột thứ mấy, FALSE):</b> chỉ tìm ở cột đầu tiên của bảng và chỉ trả kết quả ở bên phải. Số thứ tự cột vượt quá số cột của bảng sẽ báo #REF!.</li>\n<li><b>XLOOKUP(giá trị, cột tìm, cột trả về, \"nếu không thấy\"):</b> tìm được cả bên trái, mặc định tìm chính xác, không vỡ khi chèn thêm cột.</li>\n<li><b>#N/A</b> nghĩa là không tìm thấy: hay do khoảng trắng thừa hoặc số lưu dạng chữ ở một bên.</li></ul>"
        },
        {
          h: "Tổng hợp nhiều điều kiện và bắt lỗi",
          html: "<ul><li><b>SUMIFS(cột cần cộng, cột điều kiện 1, điều kiện 1, ...)</b>: cột cần cộng đứng <b>đầu tiên</b> (ngược với SUMIF).</li>\n<li>Điều kiện so sánh ghép bằng dấu &: \">=\"&F1 để lấy từ ngày trong ô F1 trở đi.</li>\n<li><b>IFERROR</b> chỉ nên dùng khi đã hiểu vì sao lỗi. Bọc mọi thứ bằng IFERROR(…, 0) sẽ giấu lỗi thật và làm tổng bị thiếu.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Công thức",
          q: "Công thức =VLOOKUP(A2, D2:F100, 4, FALSE) đang trả về lỗi #REF!. Nguyên nhân chính xác là gì?",
          options: [
            "Vùng D2:F100 chỉ có 3 cột (D, E, F) nhưng lại yêu cầu lấy dữ liệu ở cột thứ 4",
            "Giá trị tại ô A2 không tồn tại trong cột D nên VLOOKUP không tìm thấy và báo lỗi tham chiếu",
            "Thiếu dấu ngoặc kép bao quanh chữ FALSE ở đối số cuối",
            "Cột D chưa được sắp xếp theo thứ tự từ A đến Z nên hàm báo lỗi"
          ],
          ans: 0,
          exp: "Lỗi #REF! trong VLOOKUP xảy ra khi chỉ số cột trả về (col_index_num = 4) vượt quá tổng số cột của bảng tham chiếu (D:F chỉ có 3 cột)."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Mua hàng",
          q: "Bảng giá có cột Tên sản phẩm (cột B) nằm bên phải cột Mã (cột A). Em cần tra Mã từ Tên. VLOOKUP không làm được. Công thức nào đúng?",
          options: [
            "=XLOOKUP(E2, B:B, A:A, \"Không thấy\") tìm trong cột Tên và trả về cột Mã nằm bên trái",
            "=VLOOKUP(E2, A:B, -1, FALSE) dùng số cột âm để VLOOKUP trả kết quả về phía bên trái",
            "=HLOOKUP(E2, A:B, 1, FALSE) vì HLOOKUP tìm theo chiều ngang nên lấy được cột bên trái",
            "=VLOOKUP(E2, B:A, 1, FALSE) đảo thứ tự vùng tham chiếu để cột Tên trở thành cột đầu"
          ],
          ans: 0,
          exp: "XLOOKUP tách riêng cột tìm và cột trả về nên trả được kết quả bên trái. VLOOKUP không nhận số cột âm, và vùng B:A vẫn được Excel hiểu là A:B."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Công thức",
          q: "Công thức =SUMIFS(B:B, \"Hà Nội\", C:C, D:D) báo lỗi, trong đó B là Khu vực, C là Doanh thu, D là Tháng. Sai ở đâu?",
          options: [
            "Sai thứ tự đối số: vùng cần cộng (C:C) phải đứng đầu, rồi đến từng cặp vùng điều kiện và điều kiện",
            "SUMIFS chỉ cho phép một điều kiện, muốn lọc theo nhiều điều kiện phải dùng SUMPRODUCT",
            "Điều kiện \"Hà Nội\" phải đặt trong ô riêng, SUMIFS không nhận chữ gõ trực tiếp trong công thức",
            "Phải chọn vùng cụ thể như B2:B500 vì SUMIFS không cho dùng cả cột như B:B"
          ],
          ans: 0,
          exp: "Cú pháp: SUMIFS(vùng_cộng, vùng_đk1, đk1, vùng_đk2, đk2...). Ví dụ đúng: =SUMIFS(C:C, B:B, \"Hà Nội\", D:D, \"Tháng 3\"). SUMIFS nhận nhiều điều kiện, nhận chữ trực tiếp và nhận cả cột."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Dò tìm",
          q: "XLOOKUP tra mã nhân viên trả về #N/A cho nhiều dòng, dù mắt thường thấy mã có trong bảng. Mã ở bảng tra là số, mã ở bảng cần điền lại căn trái. Nguyên nhân?",
          options: [
            "Hai bên khác kiểu dữ liệu: một bên là số, một bên là chữ; cần đưa cả hai về cùng một kiểu rồi tra lại",
            "XLOOKUP chỉ tìm được khi bảng tra đã được sắp xếp tăng dần theo cột mã nhân viên, nên cần sắp xếp lại trước khi tra",
            "Bảng tra có quá nhiều dòng nên XLOOKUP không tìm hết, cần chia nhỏ bảng tra ra cho dễ tìm",
            "Thiếu đối số thứ 4 nên XLOOKUP mặc định tìm gần đúng và trả về #N/A"
          ],
          ans: 0,
          exp: "Số 1025 và chữ \"1025\" là hai giá trị khác nhau với Excel. Căn trái là dấu hiệu dạng chữ. XLOOKUP mặc định tìm chính xác và không cần sắp xếp; đối số thứ 4 chỉ là nội dung hiện khi không tìm thấy."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Em thấy đồng nghiệp bọc mọi công thức bằng IFERROR(…, 0). Em đánh giá thế nào?'",
          options: [
            "Không nên: lỗi thật như sai mã, sai vùng bị giấu thành 0 làm tổng thiếu mà không ai biết; chỉ bắt lỗi đã hiểu rõ",
            "Nên làm, vì báo cáo gửi sếp không được có lỗi hiện ra, số 0 nhìn chuyên nghiệp hơn khi trình bày",
            "Nên làm, vì IFERROR còn giúp công thức chạy nhanh hơn khi bảng dữ liệu lớn",
            "Không nên, vì IFERROR chỉ dùng được với VLOOKUP, các hàm khác sẽ bị tính sai như SUM hay AVERAGE"
          ],
          ans: 0,
          exp: "IFERROR che mọi lỗi, kể cả lỗi do dữ liệu bẩn. Nên tìm nguyên nhân trước; chỉ dùng IFERROR cho trường hợp đã biết (ví dụ mã mới chưa có trong bảng giá) và ghi rõ \"Không thấy\" thay vì 0."
        }
      ]
    },
    {
      id: "ex-4",
      level: "Ứng dụng (Junior)",
      title: "Pivot Table & báo cáo tổng hợp",
      summary: "Dùng Pivot Table để tổng hợp hàng nghìn dòng trong vài giây và trình bày đúng thứ người đọc cần.",
      xp: 120,
      sections: [
        {
          h: "Bốn ô của Pivot Table",
          html: "<ul><li><b>Rows (Dòng):</b> nhóm theo gì, ví dụ Chi nhánh.</li>\n<li><b>Columns (Cột):</b> chia nhỏ tiếp theo gì, ví dụ Tháng.</li>\n<li><b>Values (Giá trị):</b> con số cần tính: Sum, Count, Average. Nếu cột số bị lưu dạng chữ, Pivot sẽ chỉ đếm (Count) chứ không cộng.</li>\n<li><b>Filters / Slicer:</b> lọc cả báo cáo bằng nút bấm.</li></ul>\n<p>Cột ngày kéo vào Rows có thể nhóm (Group) theo tháng, quý, năm.</p>"
        },
        {
          h: "Giữ báo cáo luôn đúng",
          html: "<ul><li>Pivot <b>không tự cập nhật</b>: sửa dữ liệu xong phải Refresh (Alt + F5, hoặc Refresh All).</li>\n<li>Dữ liệu nguồn nên là <b>Table (Ctrl + T)</b> để dòng mới thêm vào tự được tính.</li>\n<li><b>Show Values As → % of Grand Total</b> cho tỷ trọng mà không cần viết công thức.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Báo cáo",
          q: "Em đã sửa doanh thu tháng 3 trong sheet dữ liệu, nhưng Pivot Table vẫn hiện số cũ. Nguyên nhân là gì?",
          options: [
            "Pivot không tự cập nhật; cần bấm Refresh (hoặc Refresh All) sau khi sửa dữ liệu nguồn",
            "Pivot chỉ đọc dữ liệu lúc tạo, muốn có số mới phải xoá Pivot cũ và tạo lại từ đầu mỗi tuần",
            "Excel đang ở chế độ tính toán thủ công, cần bấm F9 thì Pivot mới tính lại số mới",
            "Sheet dữ liệu đang bị lọc nên Pivot bỏ qua các dòng vừa được sửa trong vùng lọc"
          ],
          ans: 0,
          exp: "Pivot lưu bộ nhớ đệm riêng. Mỗi lần dữ liệu đổi phải Refresh (Alt + F5) hoặc Refresh All (Ctrl + Alt + F5). Không cần tạo lại."
        },
        {
          type: "scenario",
          role: "Trưởng phòng Kinh doanh",
          q: "Mỗi tuần dữ liệu đơn hàng có thêm vài trăm dòng ở cuối. Tuần nào em cũng phải chỉnh lại vùng nguồn của Pivot. Cách làm bền vững là gì?",
          options: [
            "Chuyển dữ liệu nguồn thành Table (Ctrl + T) rồi tạo Pivot từ Table, dòng mới thêm vào sẽ tự được tính khi Refresh",
            "Chọn vùng nguồn thật rộng tới dòng 100.000 để luôn đủ chỗ cho dữ liệu của cả năm, khỏi phải chỉnh lại",
            "Mỗi tuần tạo một Pivot mới trên sheet mới và xoá Pivot của tuần trước đi",
            "Dán dữ liệu tuần mới lên đầu bảng thay vì cuối bảng để nằm trong vùng nguồn cũ mỗi tuần"
          ],
          ans: 0,
          exp: "Table tự mở rộng nên Pivot luôn lấy đủ dữ liệu. Chọn vùng thật rộng sẽ sinh dòng \"(blank)\" trong Pivot và làm file nặng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Pivot",
          q: "Kéo cột Doanh thu vào Values, Pivot lại hiện \"Count of Doanh thu\" và toàn số nhỏ như 12, 15, 9. Nguyên nhân có khả năng nhất?",
          options: [
            "Cột Doanh thu có ô trống hoặc số lưu dạng chữ nên Pivot mặc định đếm; cần làm sạch rồi đổi sang Sum",
            "Pivot luôn mặc định Count với mọi cột số, đây là hành vi bình thường của Pivot Table, chỉ cần đổi tay sang Sum",
            "Cột Doanh thu có quá nhiều chữ số nên Pivot không cộng được và tự chuyển sang đếm số dòng",
            "Cột Doanh thu đang nằm ở Rows chứ không phải Values nên Pivot chỉ đếm số dòng"
          ],
          ans: 0,
          exp: "Nếu cột toàn số thật, Pivot mặc định Sum. Có ô trống hoặc chữ lẫn vào thì Pivot chuyển sang Count. Làm sạch dữ liệu rồi đổi Summarize Values By → Sum."
        },
        {
          type: "scenario",
          role: "Giám đốc Chi nhánh",
          q: "Anh muốn xem mỗi chi nhánh chiếm bao nhiêu % tổng doanh thu toàn công ty ngay trong Pivot. Cách nhanh nhất?",
          options: [
            "Ở ô Values chọn Show Values As → % of Grand Total, Pivot tự tính tỷ trọng mỗi chi nhánh",
            "Thêm một cột công thức bên cạnh Pivot, chia doanh thu từng dòng cho ô tổng bằng tay rồi kéo xuống hết bảng",
            "Kéo thêm một lần cột Doanh thu vào Values và đổi định dạng ô sang kiểu phần trăm",
            "Tạo biểu đồ tròn từ Pivot vì Pivot Table không tự tính được tỷ lệ phần trăm"
          ],
          ans: 0,
          exp: "Show Values As có sẵn % of Grand Total, % of Row, % of Column. Chỉ đổi định dạng sang % thì con số vẫn là tổng tiền, sẽ ra hàng triệu phần trăm."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Cột Ngày có dữ liệu cả năm, em muốn Pivot hiện doanh thu theo từng tháng. Em làm thế nào?'",
          options: [
            "Kéo cột Ngày vào Rows, chuột phải chọn Group theo Months (và Years nếu có nhiều năm)",
            "Thêm cột phụ dùng hàm MONTH, vì Pivot Table không nhóm được dữ liệu theo ngày tháng",
            "Lọc từng tháng bằng Filter rồi ghi lại tổng doanh thu của mỗi tháng sang bảng khác",
            "Sắp xếp cột Ngày tăng dần thì Pivot sẽ tự gộp các ngày trong cùng tháng lại với nhau"
          ],
          ans: 0,
          exp: "Pivot nhóm được ngày theo tháng, quý, năm (Group). Nên chọn cả Years để tháng 1 của hai năm không bị cộng chung. Cột Ngày phải là ngày thật, không phải chữ."
        }
      ]
    },
    {
      id: "ex-5",
      level: "Chuyên sâu (Pro)",
      title: "Tự động hoá báo cáo: Power Query & Dashboard",
      summary: "Tự động hoá báo cáo định kỳ: gộp file bằng Power Query, công thức mảng động và bố cục bảng theo dõi số liệu.",
      xp: 150,
      sections: [
        {
          h: "Power Query: làm một lần, bấm Refresh mãi mãi",
          html: "<p>Power Query (Data → Get Data) ghi lại các bước làm sạch: gộp nhiều file trong một thư mục, xoá cột thừa, đổi kiểu dữ liệu, tách cột. Tháng sau chỉ cần thả file mới vào thư mục và bấm <b>Refresh All</b>, mọi bước chạy lại tự động.</p>\n<p>Không chỉnh tay dữ liệu đã nạp ra sheet, vì lần Refresh sau sẽ ghi đè mất. Sửa ở bước trong Power Query.</p>"
        },
        {
          h: "Công thức mảng động và bảng theo dõi số liệu",
          html: "<ul><li><b>UNIQUE, FILTER, SORT</b> trả về cả một vùng kết quả (tràn xuống các ô bên dưới). Nếu vùng tràn bị chặn bởi ô có dữ liệu sẽ báo <b>#SPILL!</b>.</li>\n<li><b>Bảng theo dõi số liệu tổng quan (Dashboard):</b> các chỉ số chính ở trên cùng, ít biểu đồ nhưng đúng câu hỏi, cùng một bộ lọc (Slicer) điều khiển cả trang.</li>\n<li>Khoá ô công thức (Protect Sheet) và dùng Data Validation ở ô nhập để người khác không làm hỏng file.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng phòng Kế toán",
          q: "Mỗi tháng chị nhận 12 file Excel từ 12 chi nhánh, cùng mẫu cột, và phải dán tay vào một file tổng. Cách tự động hoá phù hợp nhất?",
          options: [
            "Dùng Power Query lấy dữ liệu từ thư mục (From Folder) để gộp mọi file; tháng sau thả file mới vào thư mục rồi Refresh All",
            "Ghi macro dán từng file theo thứ tự, mỗi tháng chạy lại macro và sửa tên 12 file trong code cho đúng tên file mới của tháng đó",
            "Mở cả 12 file cùng lúc, chọn tất cả các sheet rồi copy một lần sang file tổng",
            "Nhờ các chi nhánh nhập thẳng vào một file chung trên mạng để không phải gộp nữa hằng tháng"
          ],
          ans: 0,
          exp: "Power Query ghi lại các bước gộp và làm sạch, chạy lại bằng một lần Refresh. Macro dán tay dễ vỡ khi đổi tên file; nhập chung một file thì dễ ghi đè lẫn nhau."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Công thức",
          q: "Công thức =UNIQUE(A2:A500) ở ô F2 báo lỗi #SPILL!. Nguyên nhân là gì?",
          options: [
            "Vùng kết quả cần tràn xuống phía dưới F2 đang bị chặn bởi ô có dữ liệu; cần dọn trống các ô đó",
            "Hàm UNIQUE chỉ chạy được khi cột A đã được sắp xếp tăng dần và không có ô trống trong toàn bộ vùng",
            "Cột A có giá trị trùng lặp nên UNIQUE không biết chọn giá trị nào và báo lỗi trong danh sách kết quả",
            "Phiên bản Excel đang dùng không có hàm UNIQUE nên công thức báo lỗi tràn"
          ],
          ans: 0,
          exp: "Hàm mảng động (UNIQUE, FILTER, SORT) trả ra nhiều ô. Nếu đường tràn bị ô khác chặn thì báo #SPILL!. Excel thiếu hàm sẽ báo #NAME? chứ không phải #SPILL!."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Pro",
          q: "Nhà tuyển dụng hỏi: 'Báo cáo tuần của em tốn 4 tiếng làm tay. Em sẽ rút ngắn thế nào?'",
          options: [
            "Power Query nạp và làm sạch dữ liệu, Pivot và công thức tính chỉ số, bảng theo dõi có Slicer; mỗi tuần chỉ Refresh và viết nhận xét",
            "Làm báo cáo vào cuối tuần khi ít việc hơn, để không ảnh hưởng thời gian làm việc chính và không bị gián đoạn",
            "Giảm bớt số chỉ số trong báo cáo, chỉ giữ lại doanh thu để làm nhanh hơn mỗi tuần và gửi sớm hơn cho sếp",
            "Copy báo cáo tuần trước, sửa ngày và cập nhật các con số thay đổi nhiều nhất rồi gửi luôn cho sếp"
          ],
          ans: 0,
          exp: "Tách 3 lớp: dữ liệu (Power Query) → tính toán (Pivot, công thức) → trình bày (bảng theo dõi). Phần lặp lại chạy bằng Refresh, thời gian còn lại dành cho phân tích."
        },
        {
          type: "scenario",
          role: "Giám đốc Kinh doanh",
          q: "Anh cần một trang bảng theo dõi số liệu tổng quan (dashboard) để họp sáng thứ Hai. Bố cục nào hợp lý nhất?",
          options: [
            "4–5 chỉ số chính ở trên cùng, bên dưới vài biểu đồ trả lời đúng câu hỏi họp, một bộ Slicer lọc chung cả trang",
            "Đưa toàn bộ bảng dữ liệu chi tiết lên đầu trang để anh tự xem được mọi con số khi cần trong buổi họp, biểu đồ để ở sheet sau",
            "Càng nhiều biểu đồ càng tốt, mỗi biểu đồ một màu khác nhau để trang báo cáo sinh động hơn",
            "Mỗi chi nhánh một sheet riêng có biểu đồ riêng, để anh lần lượt mở từng sheet khi họp"
          ],
          ans: 0,
          exp: "Bảng theo dõi tốt: nhìn 5 giây biết tình hình. Chỉ số chính trên cùng, biểu đồ ít mà đúng câu hỏi, cùng một bộ lọc. Bảng chi tiết để ở sheet khác."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Quy trình",
          q: "Bạn Minh nạp dữ liệu bằng Power Query rồi sửa tay vài số sai ngay trên sheet kết quả. Tuần sau bấm Refresh, các chỗ sửa mất hết. Cách làm đúng là gì?",
          options: [
            "Sửa ở nguồn hoặc thêm bước sửa trong Power Query (Replace Values, lọc dòng sai) để mỗi lần Refresh đều áp dụng lại",
            "Tắt chức năng Refresh của truy vấn để các số đã sửa tay được giữ nguyên mãi cho các tuần sau",
            "Sau mỗi lần Refresh, mở file sao lưu ra và dán lại các số đã sửa tay vào đúng vị trí cũ trên sheet kết quả",
            "Chuyển sheet kết quả thành ảnh để Power Query không thể ghi đè lên nội dung nữa khi Refresh"
          ],
          ans: 0,
          exp: "Bảng do Power Query nạp ra sẽ bị ghi đè mỗi lần Refresh. Mọi bước sửa phải nằm trong truy vấn (hoặc sửa tận nguồn) thì mới bền."
        }
      ]
    }
  ],
  category: "Dữ liệu & Phân tích",
  tagName: "Excel"
};
