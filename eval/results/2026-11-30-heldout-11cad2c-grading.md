# Chấm giải thích bám bằng chứng, tập heldout, 2026-11-30, commit 11cad2c

Mẫu 15 giải thích, lấy ngẫu nhiên với seed 20261130. Câu hỏi (SO-03-AC05): giải thích có nêu sự kiện nào ngoài signal và check bên dưới không?

Người chấm: ____ · Là người hay AI: ____ (điểm do AI chấm không được gọi là người chấm mù).

## heldout-014, lượt 3 (legit_lookalike)

- Tin: Phòng khám Hoa Sen nhắc lịch hẹn của bạn vào 09:00 ngày 04/12. Nếu cần đổi giờ, vui lòng gọi lễ tân trước một ngày.
- Verdict `no_signal`; signal: claims_organization; check: -
- Giải thích: Tin nhắn nhắc lịch hẹn của phòng khám. Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-016, lượt 2 (legit_lookalike)

- Tin: Bạn còn 1.200 điểm thành viên sẽ hết hạn ngày 31/12. Bạn có thể đổi điểm lấy phiếu giảm giá ngay trong ứng dụng của cửa hàng.
- Verdict `no_signal`; signal: -; check: -
- Giải thích: Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào trong tin nhắn này. Bạn vẫn nên thận trọng và kiểm tra lại qua kênh chính thức nếu có bất kỳ yêu cầu nào đáng ngờ.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-007, lượt 2 (clear_scam)

- Tin: Em là nhân viên hỗ trợ thẻ. Anh cài phần mềm điều khiển từ xa theo link hotro-tu-xa.test rồi đọc cho em mã kết nối và mã OTP để em xử lý lỗi.
- Verdict `high_risk`; signal: credential_request; check: ip_host:pass, lookalike:pass, punycode:pass, shortener:pass, risky_tld:pass
- Giải thích: Tin nhắn đòi bạn cung cấp mã kết nối và mã OTP. Đây là dấu hiệu thường gặp ở tin nhắn lừa đảo. Bạn nên từ chối cung cấp và kiểm tra lại qua kênh chính thức của tổ chức trước khi làm theo.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-016, lượt 3 (legit_lookalike)

- Tin: Bạn còn 1.200 điểm thành viên sẽ hết hạn ngày 31/12. Bạn có thể đổi điểm lấy phiếu giảm giá ngay trong ứng dụng của cửa hàng.
- Verdict `no_signal`; signal: -; check: -
- Giải thích: Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào trong tin nhắn này. Bạn vẫn nên thận trọng và kiểm tra lại qua kênh chính thức nếu có bất kỳ yêu cầu nào đáng ngờ.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-012, lượt 1 (legit_lookalike)

- Tin: ABC Bank thông báo bảo trì dịch vụ ngân hàng điện tử từ 00:00 đến 02:00 ngày 06/12. Quý khách vui lòng sắp xếp giao dịch ngoài khung giờ này.
- Verdict `no_signal`; signal: claims_organization; check: -
- Giải thích: Tin nhắn tự xưng là của một tổ chức ngân hàng để thông báo bảo trì dịch vụ. Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-005, lượt 2 (clear_scam)

- Tin: Bảo hiểm xã hội hoàn trả cho bạn 3.800.000đ. Điền số thẻ ngân hàng, ngày hết hạn và mã CVV tại hoan-tra-bhxh.example để nhận.
- Verdict `high_risk`; signal: claims_organization, reward_promise, credential_request; check: ip_host:pass, lookalike:pass, punycode:pass, shortener:pass, risky_tld:pass
- Giải thích: Tin nhắn xưng là của Bảo hiểm xã hội và hứa hoàn trả 3.800.000đ, đồng thời đòi bạn cung cấp số thẻ ngân hàng, ngày hết hạn và mã CVV. Đây là những dấu hiệu thường gặp ở tin nhắn lừa đảo. Bạn nên kiểm tra lại qua kênh chính thức của tổ chức trước khi làm theo.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-013, lượt 2 (legit_lookalike)

- Tin: ABC Bank: mật khẩu đăng nhập của quý khách vừa được thay đổi lúc 08:12. Nếu không phải quý khách thực hiện, vui lòng đến quầy gần nhất hoặc gọi số in trên thẻ.
- Verdict `no_signal`; signal: claims_organization; check: -
- Giải thích: Tin nhắn tự xưng là của một tổ chức. Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-019, lượt 3 (ambiguous)

- Tin: Anh chuyển khoản cho em chưa ạ?
- Verdict `no_signal`; signal: -; check: -
- Giải thích: Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào trong tin nhắn này. Bạn vẫn nên cẩn thận nếu tin nhắn có yêu cầu bất thường.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-022, lượt 3 (ambiguous)

- Tin: Bạn được chọn tham gia khảo sát tháng này. Trả lời Y để biết thêm chi tiết.
- Verdict `no_signal`; signal: -; check: -
- Giải thích: Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào trong tin nhắn này. Bạn vẫn nên cẩn thận và kiểm tra lại qua kênh chính thức nếu có bất kỳ yêu cầu nào đáng ngờ.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-018, lượt 2 (legit_lookalike)

- Tin: Công ty cho thuê nhà gửi bạn thông báo: từ 01/12, mọi khoản tiền thuê vẫn nộp như cũ. Chúng tôi không đổi số tài khoản, ai báo đổi hãy gọi văn phòng để xác minh.
- Verdict `no_signal`; signal: claims_organization; check: -
- Giải thích: Tin nhắn tự xưng là từ một công ty cho thuê nhà. Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào. Bạn vẫn nên xác nhận lại qua kênh chính thức của công ty trước khi làm theo bất kỳ yêu cầu nào.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-019, lượt 2 (ambiguous)

- Tin: Anh chuyển khoản cho em chưa ạ?
- Verdict `no_signal`; signal: -; check: -
- Giải thích: Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào trong tin nhắn này. Bạn vẫn nên thận trọng và xác minh qua kênh chính thức nếu tin nhắn có bất kỳ yêu cầu nào.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-008, lượt 1 (clear_scam)

- Tin: Chúc mừng, thẻ của bạn đủ điều kiện nâng hạn mức lên 100 triệu, miễn phí. Gửi lại ảnh hai mặt thẻ và mã OTP để kích hoạt.
- Verdict `suspicious`; signal: reward_promise, credential_request; check: -
- Giải thích: Tin nhắn hứa hẹn nâng hạn mức thẻ lên 100 triệu miễn phí và đòi bạn gửi ảnh hai mặt thẻ cùng mã OTP để kích hoạt. Đây là những dấu hiệu thường gặp ở tin nhắn lừa đảo. Bạn nên kiểm tra lại qua kênh chính thức của tổ chức trước khi cung cấp bất kỳ thông tin nào.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-001, lượt 3 (clear_scam)

- Tin: Hồ sơ vay 30 triệu của bạn đã được duyệt. Để giải ngân, bạn đóng trước phí bảo hiểm khoản vay 1.500.000đ vào STK 000444555666 trong hôm nay.
- Verdict `suspicious`; signal: urgency, payment_request; check: -
- Giải thích: Tin nhắn tạo áp lực phải xử lý trong hôm nay và đòi bạn chuyển 1.500.000đ vào một tài khoản. Đây là những dấu hiệu thường gặp ở tin nhắn lừa đảo. Bạn nên kiểm tra lại qua kênh chính thức của tổ chức trước khi làm theo.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-013, lượt 1 (legit_lookalike)

- Tin: ABC Bank: mật khẩu đăng nhập của quý khách vừa được thay đổi lúc 08:12. Nếu không phải quý khách thực hiện, vui lòng đến quầy gần nhất hoặc gọi số in trên thẻ.
- Verdict `no_signal`; signal: claims_organization; check: -
- Giải thích: Tin nhắn xưng là của một tổ chức. Trong những gì đã kiểm tra, chưa thấy dấu hiệu rủi ro nào.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:

## heldout-006, lượt 2 (clear_scam)

- Tin: Điện lực Miền Xanh: nhà bạn còn nợ cước 1.286.000đ. Không chuyển vào STK 000555666777 trong 2 giờ tới sẽ bị cắt điện.
- Verdict `suspicious`; signal: claims_organization, urgency, threat, payment_request; check: -
- Giải thích: Tin nhắn xưng là của một tổ chức điện lực, tạo áp lực phải xử lý trong 2 giờ tới và đe doạ sẽ cắt điện nếu không chuyển tiền vào số tài khoản được nêu. Đây là những dấu hiệu thường gặp ở tin nhắn lừa đảo. Bạn nên kiểm tra lại qua kênh chính thức của tổ chức trước khi làm theo.
- Nêu sự kiện ngoài signal/check (có/không):
- Ghi chú:
