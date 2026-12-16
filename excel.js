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
      xp: 100,
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm Kế toán",
          q: "Em ơi, file danh sách khách hàng em gửi đang gộp ô (Merge Cells) ở cột Khu vực nên anh không Filter hay chạy Pivot Table được. Xử lý chuẩn nhất là gì?",
          options: [
            "Bỏ Merge Cells và điền đầy đủ giá trị khu vực xuống từng dòng dữ liệu",
            "Giữ nguyên Merge Cells và copy sang một sheet khác để lọc",
            "Dùng hàm VLOOKUP để tự động đọc qua các ô đang bị gộp",
            "Chuyển toàn bộ bảng sang định dạng ảnh để tránh bị lệch dòng"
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
        }
      ]
    },
    {
      id: "ex-2",
      level: "Ứng dụng (Junior)",
      title: "XLOOKUP, SUMIFS & Bắt lỗi dữ liệu",
      xp: 120,
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Công thức",
          q: "Công thức =VLOOKUP(A2, D2:F100, 4, FALSE) đang trả về lỗi #REF!. Nguyên nhân chính xác là gì?",
          options: [
            "Vùng D2:F100 chỉ có 3 cột (D, E, F) nhưng lại yêu cầu lấy dữ liệu ở cột thứ 4",
            "Giá trị tại ô A2 không tồn tại trong cột D",
            "Thiếu dấu ngoặc kép bao quanh chữ FALSE",
            "Cột D chưa được sắp xếp theo thứ tự từ A đến Z"
          ],
          ans: 0,
          exp: "Lỗi #REF! trong VLOOKUP xảy ra khi chỉ số cột trả về (col_index_num = 4) vượt quá tổng số cột của bảng tham chiếu (D:F chỉ có 3 cột)."
        }
      ]
    }
  ]
};
