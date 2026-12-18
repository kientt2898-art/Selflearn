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
      summary: "Tư duy của người kiểm thử: đọc yêu cầu thật kỹ, hỏi lại chỗ mơ hồ và tìm lỗi ở nơi dễ sai nhất.",
      xp: 100,
      sections: [
        {
          h: "Kiểm thử để làm gì?",
          html: "<p>Kiểm thử phần mềm (Software Testing) là kiểm tra sản phẩm có làm đúng yêu cầu và đáp ứng người dùng hay không. Kiểm thử <b>chỉ ra được có lỗi</b>, nhưng không bao giờ chứng minh được phần mềm hết lỗi hoàn toàn.</p>\n<ul><li><b>Đọc SRS</b> (tài liệu đặc tả yêu cầu): tìm chỗ mơ hồ như \"phản hồi nhanh\", \"dễ dùng\" và hỏi lại để có con số đo được (\"dưới 2 giây\").</li>\n<li>Kiểm thử càng sớm càng rẻ: lỗi tìm ra ở khâu đọc yêu cầu rẻ hơn rất nhiều so với lỗi khách hàng tìm ra.</li></ul>"
        },
        {
          h: "Ca dương, ca âm và giá trị biên",
          html: "<ul><li><b>Ca dương (positive):</b> nhập đúng, hệ thống chạy đúng. <b>Ca âm (negative):</b> nhập sai, hệ thống phải báo lỗi rõ ràng, không sập.</li>\n<li><b>Phân tích giá trị biên (Boundary Value Analysis):</b> lỗi hay nằm ở ranh giới (&lt; thay vì &lt;=). Yêu cầu \"8 đến 16 ký tự\" thì thử 7, 8, 9 và 15, 16, 17.</li>\n<li>Khi lập trình viên nói \"máy anh chạy bình thường\": đối chiếu môi trường, trình duyệt, tài khoản test, xoá bộ nhớ đệm và gửi kèm bằng chứng (video, log).</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Product Owner (PM)",
          q: "Yêu cầu tính năng: 'Mật khẩu dài từ 8 đến 16 ký tự'. Áp dụng kỹ thuật Phân tích giá trị biên (Boundary Value Analysis), bộ độ dài ký tự nào tối ưu nhất để test?",
          options: [
            "7, 8, 9 và 15, 16, 17 ký tự",
            "1, 5, 10, 12, 20 và 25 ký tự",
            "Chỉ 8 và 16 ký tự là đủ",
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
            "Đóng Bug đó lại vì có thể do mạng của mình chập chờn lúc test, khi nào gặp lại thì mở bug mới",
            "Nhắn tin tranh luận trực tiếp với Dev, yêu cầu anh ấy sửa ngay vì lỗi đã được tester xác nhận rõ trên máy của mình rồi",
            "Báo cáo thẳng lên Giám đốc rằng Dev không chịu nhận lỗi để cấp trên ra quyết định xử lý"
          ],
          ans: 0,
          exp: "Nhà tuyển dụng đánh giá rất cao sự khách quan và kỹ năng tái hiện lỗi (Reproduce): luôn đối chiếu môi trường, xóa cache và cung cấp bằng chứng log/video rõ ràng."
        },
        {
          type: "scenario",
          role: "Business Analyst",
          q: "Tài liệu SRS ghi: 'Trang tìm kiếm phải phản hồi nhanh'. Là tester, em xử lý câu yêu cầu này thế nào trước khi viết test case?",
          options: [
            "Hỏi lại BA để có con số đo được, ví dụ \"trả kết quả dưới 2 giây với 1.000 người dùng cùng lúc\", rồi mới thiết kế test",
            "Tự đặt ngưỡng 5 giây theo kinh nghiệm và ghi vào test case, vì BA thường không quan tâm chi tiết",
            "Bỏ qua câu này vì yêu cầu về tốc độ thuộc trách nhiệm của đội vận hành máy chủ và hạ tầng",
            "Chỉ kiểm tra bằng cảm nhận khi bấm tìm kiếm; thấy không chậm là đạt yêu cầu của người dùng"
          ],
          ans: 0,
          exp: "Yêu cầu mơ hồ thì không test được. Tester cần hỏi lại để có tiêu chí đo được. Tự đặt ngưỡng có thể lệch kỳ vọng của khách hàng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Tester",
          q: "Nhà tuyển dụng hỏi: 'Sau khi test kỹ, em có thể khẳng định phần mềm không còn lỗi nào không?'",
          options: [
            "Không. Kiểm thử chỉ chỉ ra lỗi đang có; ta giảm rủi ro bằng cách test có trọng tâm, nhưng không chứng minh được hết lỗi",
            "Có, nếu đã chạy đủ 100% test case và tất cả đều đạt thì có thể khẳng định phần mềm đã hết lỗi",
            "Có, nếu dùng kiểm thử tự động cho toàn bộ chức năng thay vì kiểm thử bằng tay ở mọi môi trường",
            "Không, vì kiểm thử chỉ có tác dụng với phần giao diện, không kiểm tra được phần xử lý bên trong của hệ thống và cơ sở dữ liệu"
          ],
          ans: 0,
          exp: "Đây là nguyên tắc cơ bản của kiểm thử: chỉ ra sự có mặt của lỗi, không chứng minh sự vắng mặt. Test case đạt hết chỉ nói rằng các ca đã nghĩ tới chạy đúng."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm QA",
          q: "Chức năng 'Nhập số điện thoại 10 chữ số để nhận mã OTP'. Nhóm đã có ca nhập đúng 10 số. Ca nào sau đây là ca âm (negative) quan trọng cần thêm?",
          options: [
            "Nhập 9 số, 11 số, có chữ cái, có khoảng trắng, để trống, rồi kiểm tra hệ thống báo lỗi rõ ràng và không gửi OTP",
            "Nhập lại đúng số điện thoại cũ thêm 5 lần để chắc chắn hệ thống luôn gửi được OTP và thời gian gửi ổn định",
            "Nhập số điện thoại của các nhà mạng khác nhau, tất cả đều đúng 10 chữ số",
            "Đổi giao diện sang chế độ tối rồi nhập số điện thoại đúng để kiểm tra màu chữ trên nền tối"
          ],
          ans: 0,
          exp: "Ca âm kiểm tra hệ thống xử lý dữ liệu sai: độ dài sai, ký tự lạ, để trống. Các phương án còn lại vẫn là ca dương hoặc không liên quan đến xử lý đầu vào."
        }
      ]
    },
    {
      id: "qa-sw-3",
      level: "Cơ bản (Fresher)",
      title: "Viết Test Case & Bug Report chuẩn",
      summary: "Viết test case ai đọc cũng làm lại được, và bug report giúp lập trình viên sửa ngay không cần hỏi lại.",
      xp: 100,
      sections: [
        {
          h: "Một test case gồm những gì?",
          html: "<ul><li><b>ID và tiêu đề:</b> TC-LOGIN-03 Đăng nhập với mật khẩu sai.</li>\n<li><b>Điều kiện trước:</b> tài khoản test đã tồn tại, đang ở màn đăng nhập.</li>\n<li><b>Các bước</b> đánh số, mỗi bước một hành động; <b>dữ liệu test</b> cụ thể.</li>\n<li><b>Kết quả mong đợi</b> đo được: \"hiện thông báo Sai mật khẩu, không đăng nhập\", không viết chung chung \"hệ thống chạy đúng\".</li></ul>"
        },
        {
          h: "Bug report và mức độ lỗi",
          html: "<ul><li>Tiêu đề nói rõ <b>ở đâu, làm gì, sai thế nào</b>: \"Giỏ hàng: bấm Thanh toán khi có mã giảm giá thì tổng tiền bị âm\".</li>\n<li>Các bước tái hiện, kết quả thực tế, kết quả mong đợi, môi trường (thiết bị, trình duyệt, phiên bản), ảnh hoặc video.</li>\n<li><b>Severity (mức nghiêm trọng):</b> lỗi ảnh hưởng hệ thống nặng thế nào. <b>Priority (độ ưu tiên):</b> cần sửa gấp đến đâu. Sai tên công ty ở trang chủ: severity thấp nhưng priority cao.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Bắt lỗi Test Case",
          q: "Test case ghi: 'Bước 1: Đăng nhập. Bước 2: Kiểm tra giỏ hàng. Kết quả mong đợi: Hệ thống chạy đúng.' Vấn đề lớn nhất là gì?",
          options: [
            "Bước và kết quả quá chung chung: thiếu dữ liệu test, thiếu điều kiện trước và kết quả mong đợi không đo được",
            "Test case quá ngắn, một test case chuẩn phải có ít nhất 10 bước mới đủ chi tiết cho người khác chạy lại một cách độc lập",
            "Test case phải viết bằng tiếng Anh thì lập trình viên mới đọc và hiểu đúng các bước cần làm",
            "Thiếu tên người viết test case ở đầu nên không biết ai chịu trách nhiệm khi có lỗi"
          ],
          ans: 0,
          exp: "Test case tốt thì người khác làm lại được và ra cùng kết luận. \"Hệ thống chạy đúng\" không đo được; phải ghi cụ thể như \"giỏ hiện 2 sản phẩm, tổng 350.000đ\"."
        },
        {
          type: "scenario",
          role: "Lập trình viên",
          q: "Anh nhận bug với tiêu đề \"App lỗi\". Tiêu đề nào giúp anh hiểu vấn đề nhanh nhất?",
          options: [
            "\"Giỏ hàng: áp mã GIAM50 khi tổng dưới 50.000đ thì tổng tiền bị âm\"",
            "\"Lỗi rất nghiêm trọng ở phần thanh toán, cần sửa gấp ngay hôm nay\"",
            "\"App bị lỗi khi dùng, khách hàng phàn nàn nhiều, xem giúp em với\"",
            "\"Bug số 2 trong đợt test, tương tự bug lần trước em đã báo hôm qua\""
          ],
          ans: 0,
          exp: "Tiêu đề tốt trả lời: ở đâu, làm gì, sai thế nào. Mức độ gấp ghi ở trường Priority, không nhồi vào tiêu đề."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Tester",
          q: "Nhà tuyển dụng hỏi: 'Trang chủ in sai tên công ty, không ảnh hưởng chức năng nào. Em đặt Severity và Priority thế nào?'",
          options: [
            "Severity thấp vì không ảnh hưởng chức năng, nhưng Priority cao vì ảnh hưởng hình ảnh và ai vào cũng thấy",
            "Severity cao và Priority cao vì mọi lỗi trên trang chủ đều là lỗi nghiêm trọng nhất cần sửa ngay",
            "Severity thấp và Priority thấp vì lỗi chính tả không làm hỏng dữ liệu của người dùng hay chức năng",
            "Severity cao nhưng Priority thấp vì sửa chữ rất dễ, lúc nào sửa cũng được"
          ],
          ans: 0,
          exp: "Severity đo mức ảnh hưởng kỹ thuật; Priority đo độ gấp với kinh doanh. Hai giá trị này có thể khác nhau."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Bug Report",
          q: "Bug report ghi đầy đủ bước tái hiện và kết quả thực tế 'Bấm Lưu không có phản hồi', nhưng lập trình viên vẫn không tái hiện được. Thiếu thông tin nào quan trọng nhất?",
          options: [
            "Môi trường: thiết bị, hệ điều hành, trình duyệt và phiên bản app, tài khoản test, kèm video hoặc log lúc lỗi",
            "Ý kiến cá nhân của tester về nguyên nhân gây lỗi và cách lập trình viên nên sửa trong code",
            "Số lần tester đã thử bấm nút Lưu và tổng thời gian đã bỏ ra để tìm lỗi này",
            "Tên của người đã viết đoạn code của nút Lưu để giao đúng người chịu trách nhiệm khi sửa lỗi, kèm hạn chót sửa"
          ],
          ans: 0,
          exp: "Nhiều lỗi chỉ xảy ra ở một môi trường cụ thể. Thiếu môi trường và bằng chứng thì lập trình viên khó tái hiện."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm QA",
          q: "Màn đăng ký có 3 ô: Email, Mật khẩu, Nhập lại mật khẩu. Em viết kết quả mong đợi cho ca \"Nhập lại mật khẩu không khớp\" thế nào?",
          options: [
            "\"Không tạo tài khoản; dưới ô Nhập lại hiện thông báo Mật khẩu không khớp; dữ liệu đã nhập ở ô Email được giữ nguyên\"",
            "\"Hệ thống xử lý đúng theo yêu cầu và người dùng không gặp khó khăn gì khi đăng ký, quá trình đăng ký hoàn tất\"",
            "\"Hệ thống báo lỗi cho người dùng biết là đã nhập sai một thông tin nào đó trên màn hình để người dùng nhập lại\"",
            "\"Tài khoản vẫn được tạo nhưng người dùng phải đổi mật khẩu ở lần đăng nhập đầu tiên\""
          ],
          ans: 0,
          exp: "Kết quả mong đợi phải kiểm tra được từng ý: không tạo tài khoản, thông báo ở đâu, nội dung gì, dữ liệu nào được giữ."
        }
      ]
    },
    {
      id: "qa-sw-4",
      level: "Ứng dụng (Junior)",
      title: "Kỹ thuật thiết kế test",
      summary: "Thiết kế ít test case mà vẫn phủ được nhiều trường hợp nhờ các kỹ thuật chuẩn.",
      xp: 120,
      sections: [
        {
          h: "Phân vùng và giá trị biên",
          html: "<p><b>Phân vùng tương đương (Equivalence Partitioning):</b> chia dữ liệu thành các nhóm mà hệ thống xử lý giống nhau, mỗi nhóm thử 1 giá trị đại diện. Tuổi hợp lệ 18–60: nhóm dưới 18, nhóm 18–60, nhóm trên 60, và nhóm không phải số.</p>\n<p>Kết hợp với <b>giá trị biên</b> (17, 18, 60, 61) để bắt lỗi ở ranh giới.</p>"
        },
        {
          h: "Bảng quyết định, chuyển trạng thái, đoán lỗi",
          html: "<ul><li><b>Bảng quyết định (Decision Table):</b> dùng khi kết quả phụ thuộc nhiều điều kiện cùng lúc. 3 điều kiện đúng/sai cho 8 tổ hợp.</li>\n<li><b>Chuyển trạng thái (State Transition):</b> đơn hàng Mới → Đã thanh toán → Đang giao → Hoàn tất; thử cả chuyển không hợp lệ như huỷ đơn đã giao.</li>\n<li><b>Đoán lỗi (Error Guessing):</b> dựa vào kinh nghiệm: để trống, nhập khoảng trắng, ký tự đặc biệt, bấm 2 lần, mất mạng giữa chừng.</li></ul>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm QA",
          q: "Ô \"Tuổi\" chấp nhận 18 đến 60. Theo phân vùng tương đương (Equivalence Partitioning), bộ giá trị nào gọn mà đủ đại diện?",
          options: [
            "Một giá trị cho mỗi vùng: 10 (dưới 18), 35 (hợp lệ), 70 (trên 60), và \"abc\" (không phải số)",
            "Thử lần lượt mọi tuổi từ 18 đến 60 để chắc chắn không bỏ sót giá trị nào trong khoảng",
            "Chỉ cần thử 35 vì đây là giá trị nằm giữa khoảng hợp lệ, đại diện cho tất cả",
            "Thử 18 và 60 là đủ, vì hai đầu của khoảng là nơi duy nhất có thể phát sinh lỗi trong ô Tuổi này"
          ],
          ans: 0,
          exp: "Mỗi vùng mà hệ thống xử lý giống nhau chỉ cần một đại diện, gồm cả vùng không hợp lệ. Sau đó kết hợp với giá trị biên (17, 18, 60, 61)."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Thiết kế Test",
          q: "Phí giao hàng phụ thuộc 3 điều kiện có/không: Thành viên VIP, Đơn trên 500.000đ, Nội thành. Bạn An chỉ viết 3 test case, mỗi ca bật một điều kiện. Thiếu sót là gì?",
          options: [
            "Chưa xét các tổ hợp: 3 điều kiện đúng/sai có 8 tổ hợp; nên dùng bảng quyết định (Decision Table) để không bỏ sót",
            "Thiếu ca kiểm tra giao diện của trang phí giao hàng trên điện thoại và máy tính bảng ở các kích thước màn hình",
            "Không có thiếu sót, mỗi điều kiện đã được kiểm tra riêng nên kết hợp chắc chắn đúng trong mọi trường hợp",
            "Phải viết 3 test case cho mỗi điều kiện, tổng cộng 9 ca để đủ độ bao phủ"
          ],
          ans: 0,
          exp: "Lỗi thường nằm ở sự kết hợp điều kiện (VIP và nội thành nhưng đơn nhỏ). Bảng quyết định liệt kê đủ 2³ = 8 tổ hợp, rồi gộp các tổ hợp có cùng kết quả."
        },
        {
          type: "scenario",
          role: "Product Owner",
          q: "Đơn hàng có trạng thái: Mới → Đã thanh toán → Đang giao → Hoàn tất, và có thể Huỷ khi chưa giao. Ca nào quan trọng nhất cần thêm theo kỹ thuật chuyển trạng thái?",
          options: [
            "Thử chuyển không hợp lệ: huỷ đơn đang giao hoặc đã hoàn tất, giao đơn chưa thanh toán, và kiểm tra hệ thống chặn đúng",
            "Tạo thật nhiều đơn ở trạng thái Mới để kiểm tra hệ thống chịu được số lượng lớn cùng lúc",
            "Kiểm tra màu sắc nhãn trạng thái hiển thị trên màn hình danh sách đơn hàng",
            "Chỉ đi đúng luồng Mới → Hoàn tất một lần, vì đó là luồng người dùng hay gặp nhất trong thực tế; các luồng khác hiếm khi xảy ra"
          ],
          ans: 0,
          exp: "Kỹ thuật chuyển trạng thái kiểm tra cả chuyển hợp lệ lẫn chuyển bị cấm. Lỗi nguy hiểm thường là hệ thống cho phép chuyển trạng thái không được phép."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Junior",
          q: "Nhà tuyển dụng hỏi: 'Đoán lỗi (Error Guessing) là gì? Cho ví dụ.'",
          options: [
            "Dựa vào kinh nghiệm để thử chỗ hay lỗi: để trống, nhập khoảng trắng, ký tự đặc biệt, bấm gửi 2 lần, mất mạng giữa chừng",
            "Là đoán xem lập trình viên nào hay viết code lỗi để tập trung test phần của người đó trước tiên",
            "Là chọn ngẫu nhiên vài chức năng để test khi không có đủ thời gian đọc tài liệu",
            "Là đoán trước kết quả mong đợi khi tài liệu yêu cầu không ghi rõ hệ thống phải làm gì trong mọi tình huống"
          ],
          ans: 0,
          exp: "Error Guessing bổ sung cho các kỹ thuật có hệ thống, dựa trên danh sách lỗi hay gặp. Nó nhắm vào chỗ dễ sai, không nhắm vào con người."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Giá trị biên",
          q: "Yêu cầu: \"Giảm 10% cho đơn từ 1.000.000đ trở lên\". Bộ test chỉ có 500.000đ và 2.000.000đ, cả hai đều đạt. Rủi ro còn sót là gì?",
          options: [
            "Chưa thử đúng biên: 999.999đ, 1.000.000đ và 1.000.001đ, nơi lập trình viên dễ viết nhầm > thành >=",
            "Chưa thử với đơn rất lớn như 1 tỷ đồng để kiểm tra hệ thống có tính đúng số lớn không làm tràn số khi tính giảm giá",
            "Chưa thử với đơn 0đ để kiểm tra hệ thống có cho phép tạo đơn miễn phí không",
            "Không có rủi ro vì cả hai giá trị đại diện cho hai vùng đều cho kết quả đúng cho đơn hàng"
          ],
          ans: 0,
          exp: "Hai giá trị xa biên không bắt được lỗi \"> thay vì >=\". Phải thử ngay tại biên và hai bên sát biên."
        }
      ]
    },
    {
      id: "qa-sw-5",
      level: "Ứng dụng (Junior)",
      title: "Smoke, Regression & UAT trong Agile",
      summary: "Biết lúc nào chạy loại kiểm thử nào trong một vòng phát triển ngắn (sprint).",
      xp: 120,
      sections: [
        {
          h: "Các loại kiểm thử theo thời điểm",
          html: "<ul><li><b>Smoke test:</b> chạy nhanh các chức năng sống còn (mở app, đăng nhập, thanh toán) ngay khi có bản mới, để quyết định có test tiếp hay trả bản về.</li>\n<li><b>Retest:</b> chạy lại đúng ca đã lỗi để xác nhận đã sửa.</li>\n<li><b>Regression test (kiểm thử hồi quy):</b> chạy lại các chức năng cũ liên quan để chắc rằng bản sửa không làm hỏng chỗ khác. Phần này nên được tự động hoá dần.</li>\n<li><b>UAT (User Acceptance Testing):</b> người dùng hoặc bên nghiệp vụ kiểm tra theo tình huống thật trước khi chấp nhận đưa vào sử dụng.</li></ul>"
        },
        {
          h: "Kiểm thử trong Agile",
          html: "<p>Tester tham gia ngay từ lúc bàn yêu cầu: hỏi rõ <b>tiêu chí chấp nhận</b> (Acceptance Criteria) cho từng chức năng. Một chức năng chỉ \"xong\" (Definition of Done) khi đã test đạt và không còn lỗi nghiêm trọng.</p>\n<p>Gặp lỗi nghiêm trọng sát ngày phát hành: báo ngay với đầy đủ bằng chứng và mức ảnh hưởng, để nhóm cùng quyết định lùi ngày hay tắt chức năng, không tự im lặng cho qua.</p>"
        }
      ],
      questions: [
        {
          type: "scenario",
          role: "Trưởng nhóm QA",
          q: "Sáng nay có bản build mới. Trước khi cả nhóm test chi tiết 2 ngày, em nên làm gì đầu tiên?",
          options: [
            "Chạy smoke test các chức năng sống còn (mở app, đăng nhập, thêm giỏ, thanh toán); hỏng thì trả bản ngay",
            "Chạy toàn bộ 800 test case hồi quy ngay để chắc chắn không bỏ sót lỗi nào trong bản mới trước khi bàn giao",
            "Đợi lập trình viên viết xong tài liệu thay đổi rồi mới bắt đầu kiểm thử bản mới",
            "Test ngay chức năng mới nhất vì đó là phần có khả năng lỗi cao nhất trong bản build vừa nhận"
          ],
          ans: 0,
          exp: "Smoke test mất vài phút, tránh lãng phí 2 ngày test trên một bản không dùng được."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Tester",
          q: "Nhà tuyển dụng hỏi: 'Retest khác Regression test thế nào?'",
          options: [
            "Retest chạy lại đúng ca đã lỗi để xác nhận đã sửa; Regression chạy lại phần liên quan để chắc bản sửa không làm hỏng chỗ khác",
            "Retest do lập trình viên làm còn Regression do tester làm, nội dung kiểm tra giống nhau trong mọi trường hợp",
            "Retest chỉ làm bằng tay còn Regression chỉ làm bằng công cụ tự động, mục đích như nhau",
            "Hai khái niệm giống nhau, chỉ khác tên gọi giữa các công ty và các nhóm phát triển trong dự án"
          ],
          ans: 0,
          exp: "Retest trả lời \"lỗi đó đã hết chưa\", Regression trả lời \"có lỗi mới nào phát sinh do thay đổi không\". Regression nên tự động hoá dần vì chạy lặp lại nhiều lần."
        },
        {
          type: "scenario",
          role: "Product Owner",
          q: "Chức năng đã qua hết test case của đội QA. Trước khi đưa vào dùng thật, phòng Kế toán (người dùng chính) cần làm gì?",
          options: [
            "Chạy UAT: người dùng thật kiểm tra theo tình huống nghiệp vụ thật để xác nhận chức năng đáp ứng nhu cầu",
            "Không cần làm gì thêm vì đội QA đã chạy đạt toàn bộ test case của chức năng trước khi bàn giao theo kế hoạch",
            "Đọc lại tài liệu SRS một lần nữa để chắc chắn yêu cầu đã được viết đúng",
            "Chạy lại toàn bộ test case của đội QA một lần nữa để xác nhận kết quả trước khi đưa vào dùng"
          ],
          ans: 0,
          exp: "UAT (kiểm thử chấp nhận người dùng) kiểm tra \"làm đúng việc người dùng cần\", khác với QA kiểm tra \"làm đúng tài liệu\". Tài liệu có thể đã hiểu sai nhu cầu."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Quy trình",
          q: "Lập trình viên sửa lỗi tính thuế ở màn Hoá đơn. Tester chỉ test lại đúng màn Hoá đơn rồi đóng bug. Một tuần sau màn Báo cáo thuế tháng tính sai. Thiếu sót là gì?",
          options: [
            "Thiếu regression cho các phần dùng chung logic thuế; khi sửa phải xem ảnh hưởng và test lại các màn liên quan",
            "Tester đóng bug quá sớm, lẽ ra phải chờ một tuần theo dõi rồi mới được đóng",
            "Lập trình viên phải tự test màn Báo cáo thuế vì đó không phải trách nhiệm của tester sau khi sửa",
            "Màn Báo cáo thuế có lỗi riêng từ trước, không liên quan gì đến lần sửa vừa rồi của lập trình viên"
          ],
          ans: 0,
          exp: "Sửa một chỗ có thể làm hỏng chỗ khác dùng chung code. Hỏi lập trình viên phạm vi ảnh hưởng và chạy regression cho các phần liên quan."
        },
        {
          type: "scenario",
          role: "Scrum Master",
          q: "Hôm trước ngày phát hành, em tìm thấy lỗi khiến 5% khách thanh toán bằng thẻ bị trừ tiền 2 lần. Em làm gì?",
          options: [
            "Báo ngay cho cả nhóm với bằng chứng, mức ảnh hưởng và bước tái hiện, để nhóm quyết định lùi phát hành hay tắt chức năng",
            "Ghi bug vào danh sách cho đợt sau vì chỉ ảnh hưởng 5% khách, không đáng làm chậm phát hành theo lịch đã cam kết với khách hàng",
            "Tự sửa dữ liệu thanh toán trên hệ thống thật cho các khách bị trừ tiền 2 lần để kịp phát hành",
            "Chờ sau buổi phát hành mới báo để không làm cả nhóm căng thẳng vào phút cuối theo đúng lịch"
          ],
          ans: 0,
          exp: "Lỗi liên quan tiền của khách là lỗi nghiêm trọng. Tester không tự quyết bỏ qua, mà đưa đủ thông tin để nhóm quyết định kịp thời."
        }
      ]
    },
    {
      id: "qa-sw-2",
      level: "Chuyên sâu (Pro)",
      title: "Kiểm thử API & Đọc HTTP Status",
      summary: "Kiểm thử API bằng công cụ như Postman: đọc mã trạng thái, kiểm tra nội dung trả về và quyền truy cập.",
      xp: 130,
      sections: [
        {
          h: "Mã trạng thái HTTP",
          html: "<ul><li><b>2xx thành công:</b> 200 OK, 201 Created (tạo mới thành công), 204 No Content.</li>\n<li><b>4xx lỗi phía người gọi:</b> 400 dữ liệu sai, 401 chưa xác thực hoặc sai thông tin đăng nhập, 403 đã xác thực nhưng không có quyền, 404 không tìm thấy, 429 gọi quá nhiều.</li>\n<li><b>5xx lỗi phía máy chủ:</b> 500, 502, 503. Nhập sai mật khẩu mà nhận 500 là lỗi backend chưa xử lý ngoại lệ.</li></ul>"
        },
        {
          h: "Kiểm tra gì ngoài mã trạng thái?",
          html: "<ul><li><b>Nội dung trả về:</b> đúng cấu trúc (schema), đúng kiểu dữ liệu, đủ trường bắt buộc, không lộ thông tin nhạy cảm như mật khẩu.</li>\n<li><b>Quyền:</b> người dùng A không đọc, sửa được dữ liệu của người dùng B bằng cách đổi ID trên đường dẫn.</li>\n<li><b>Biến môi trường</b> trong Postman cho địa chỉ máy chủ và token, để chuyển giữa môi trường test và thật mà không sửa từng request.</li></ul>"
        }
      ],
      questions: [
        {
          type: "spot_bug",
          role: "Kiểm thử API (Postman)",
          q: "Bạn gửi request đăng nhập với mật khẩu sai, API trả về mã 500 Internal Server Error thay vì 401 Unauthorized. Đánh giá nào đúng?",
          options: [
            "Đây là một Bug nghiêm trọng ở Backend vì server bị sập/lỗi xử lý ngoại lệ thay vì trả mã từ chối đăng nhập",
            "Bình thường, miễn là người dùng không đăng nhập được thì chức năng đã đạt yêu cầu bảo mật",
            "Lỗi này thuộc về phía giao diện Frontend vì màn hình đã gửi sai định dạng mật khẩu lên server",
            "Mã 500 nghĩa là mật khẩu đã được đổi thành công nên server trả về mã khác với 401"
          ],
          ans: 0,
          exp: "Nhóm mã 4xx là lỗi từ phía Client (401: sai xác thực), còn nhóm 5xx là lỗi sập xử lý từ Server. Trả về 500 khi nhập sai mật khẩu cho thấy Backend chưa bắt ngoại lệ chuẩn."
        },
        {
          type: "scenario",
          role: "Kiểm thử API (Postman)",
          q: "Gọi POST /orders tạo đơn mới thành công. Mã trạng thái và kiểm tra nào hợp lý nhất?",
          options: [
            "Mã 201 Created, body có id đơn mới, và gọi GET /orders/{id} thấy đúng dữ liệu vừa tạo",
            "Mã 200 OK là đủ, không cần kiểm tra nội dung trả về vì mã 200 đã nghĩa là thành công từ server",
            "Mã 204 No Content vì tạo đơn xong thì máy chủ không cần trả về dữ liệu gì thêm",
            "Mã 302 Found vì sau khi tạo đơn hệ thống sẽ chuyển người dùng sang trang khác"
          ],
          ans: 0,
          exp: "Tạo mới thành công thường trả 201 kèm id. Đừng chỉ nhìn mã trạng thái: phải đọc lại dữ liệu để chắc đơn được lưu đúng."
        },
        {
          type: "spot_bug",
          role: "Bắt lỗi Phân quyền",
          q: "Đăng nhập tài khoản A, gọi GET /users/105/orders (105 là id của tài khoản B) và nhận về 200 kèm toàn bộ đơn hàng của B. Đánh giá đúng là gì?",
          options: [
            "Lỗi bảo mật nghiêm trọng: thiếu kiểm tra quyền sở hữu dữ liệu; lẽ ra phải trả 403 Forbidden hoặc 404",
            "Bình thường, vì A đã đăng nhập hợp lệ nên được phép xem dữ liệu của mọi người dùng khác",
            "Lỗi giao diện, vì màn hình của A không có nút nào dẫn tới đơn hàng của người khác",
            "Lỗi hiệu năng, vì trả về toàn bộ đơn hàng của B làm phản hồi của API chậm hơn đáng kể"
          ],
          ans: 0,
          exp: "Đăng nhập (xác thực) khác có quyền (phân quyền). Đổi id trên đường dẫn mà xem được dữ liệu người khác là lỗi kiểm soát truy cập rất phổ biến và nghiêm trọng."
        },
        {
          type: "interview",
          role: "Câu hỏi Phỏng vấn Tester",
          q: "Nhà tuyển dụng hỏi: 'API trả 200 OK là đủ để kết luận test đạt chưa?'",
          options: [
            "Chưa. Còn phải kiểm tra cấu trúc dữ liệu, kiểu dữ liệu, giá trị đúng nghiệp vụ, thời gian phản hồi và không lộ dữ liệu nhạy cảm",
            "Đủ rồi, vì 200 OK nghĩa là máy chủ đã xử lý đúng mọi thứ theo yêu cầu gửi lên; nội dung và thời gian phản hồi là việc của lập trình viên",
            "Đủ nếu gọi thử 3 lần liên tiếp đều trả 200 OK, chứng tỏ API chạy ổn định",
            "Chưa, phải chờ đội giao diện tích hợp xong mới kiểm tra được kết quả thực tế trên màn hình"
          ],
          ans: 0,
          exp: "API có thể trả 200 nhưng dữ liệu sai (giá âm, thiếu trường, lộ mật khẩu đã mã hoá). Kiểm thử API phải kiểm tra cả nội dung trả về."
        },
        {
          type: "scenario",
          role: "Trưởng nhóm QA",
          q: "Bộ test Postman có 60 request, mỗi request đều gõ cứng địa chỉ máy chủ test và token. Sắp chuyển sang môi trường mới. Cách làm đúng?",
          options: [
            "Dùng biến môi trường {{baseUrl}}, {{token}} trong Postman; đổi môi trường chỉ cần chọn bộ biến khác",
            "Mở từng request trong 60 request và sửa lại địa chỉ máy chủ, token bằng tay cho từng request một",
            "Sao chép cả bộ 60 request thành một bộ mới rồi tìm và thay thế trong từng request của bộ mới",
            "Giữ nguyên địa chỉ cũ và nhờ đội hạ tầng chuyển hướng địa chỉ cũ sang máy chủ mới"
          ],
          ans: 0,
          exp: "Biến môi trường giúp cùng một bộ test chạy được ở nhiều môi trường. Token không nên gõ cứng trong request đem chia sẻ."
        }
      ]
    }
  ],
  category: "Chất lượng & Kiểm thử",
  tagName: "Software Testing"
};
