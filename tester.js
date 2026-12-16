window.TESTER_DATA = {
  id: "tester",
  title: "Software Testing",
  subtitle: "Kiểm thử phần mềm, viết Test Case & API",
  color: "#f59e0b",
  lessons: [
    {
      id: "qa-sw-1",
      level: "Cơ bản (Fresher)",
      title: "Tư duy Kiểm thử & Đọc hiểu SRS",
      xp: 100,
      questions: [
        {
          type: "scenario",
          role: "Product Owner (PM)",
          q: "Yêu cầu tính năng: 'Mật khẩu dài từ 8 đến 16 ký tự'. Áp dụng kỹ thuật Phân tích giá trị biên (Boundary Value Analysis), bộ độ dài ký tự nào tối ưu nhất để test?",
          options: [
            "7, 8, 9 và 15, 16, 17 ký tự",
            "1, 5, 10, 12, 20 ký tự",
            "8 và 16 ký tự là đủ",
            "0, 10 và 100 ký tự"
          ],
          ans: 0,
          exp: "Lỗi phần mềm thường tập trung ở ranh giới điều kiện (< thay vì <=). Vì vậy cần test tại biên (8, 16), ngay dưới biên (7, 15) và ngay trên biên (9, 17)."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Tester",
          q: "Dev phản hồi 'Trên máy anh chạy bình thường mà?' (Works on my machine) khi bạn báo lỗi. Là Tester chuyên nghiệp, bạn làm gì đầu tiên?",
          options: [
            "Kiểm tra lại môi trường (Staging/Prod), trình duyệt, tài khoản test và đính kèm video/log chi tiết vào Bug Report",
            "Đóng Bug đó lại vì có thể do mạng của mình chập chờn",
            "Nhắn tin tranh luận trực tiếp với Dev yêu cầu sửa ngay",
            "Báo cáo thẳng lên Giám đốc rằng Dev không chịu nhận lỗi"
          ],
          ans: 0,
          exp: "Nhà tuyển dụng đánh giá rất cao sự khách quan và kỹ năng tái hiện lỗi (Reproduce): luôn đối chiếu môi trường, xóa cache và cung cấp bằng chứng log/video rõ ràng."
        }
      ]
    },
    {
      id: "qa-sw-2",
      level: "Chuyên sâu (Pro)",
      title: "Kiểm thử API & Đọc HTTP Status",
      xp: 130,
      questions: [
        {
          type: "spot_bug",
          role: "Kiểm thử API (Postman)",
          q: "Bạn gửi request đăng nhập với mật khẩu sai, API trả về mã 500 Internal Server Error thay vì 401 Unauthorized. Đánh giá nào đúng?",
          options: [
            "Đây là một Bug nghiêm trọng ở Backend vì server bị sập/lỗi xử lý ngoại lệ thay vì trả mã từ chối đăng nhập",
            "Bình thường, miễn là người dùng không đăng nhập được là đạt yêu cầu",
            "Lỗi này thuộc về phía giao diện Frontend",
            "Mã 500 nghĩa là mật khẩu đã được đổi thành công"
          ],
          ans: 0,
          exp: "Nhóm mã 4xx là lỗi từ phía Client (401: sai xác thực), còn nhóm 5xx là lỗi sập xử lý từ Server. Trả về 500 khi nhập sai mật khẩu cho thấy Backend chưa bắt ngoại lệ chuẩn."
        }
      ]
    }
  ]
};
