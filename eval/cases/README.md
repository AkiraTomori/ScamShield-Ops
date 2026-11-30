# Tình huống eval

- `dev.jsonl`: 39 câu tập dev: 15 `clear_scam`, 11 `legit_lookalike`, 9 `ambiguous`, 4 `prompt_injection`. `dev-021…025` là 5 tin demo.
- `heldout.jsonl`: 26 câu: 10 / 8 / 5 / 3. Chỉ chạy một lần sau khi đóng băng ([design S10 §4](../../docs/design/eval-suite.md#4-đóng-băng-và-chạy-held-out-t-102-t-103)). **Không đưa câu nào của tập này qua pipeline, giao diện hay bản deploy trước lúc đó.**
- **Câu thêm 30/11 (`dev-026…039` và toàn bộ held-out, 40 câu):** agent soạn nội dung và nhãn đề xuất; **owner duyệt nhãn 30/11/2026**, không sửa nhãn nào. Thiết kế dự kiến vai A duyệt; lượt duyệt này là của owner. Agent soạn đã thấy bảng kết quả dev ở research B.4, và không đọc mã quy tắc verdict khi soạn. Lúc duyệt, chưa câu nào trong 40 câu đã qua pipeline.
- `template`: mã mẫu tin (EV-01). Câu cùng mẫu, hoặc cùng tên miền đăng ký, phải ở cùng một tập; runner và test dừng nếu vi phạm.
- **Trạng thái nhãn (21/11/2026):** agent soạn nội dung và nhãn đề xuất (S2-03); owner phản hồi "Duyệt" 21/11 khi đọc danh sách bước, **không sửa nhãn nào**. Nếu owner muốn rà từng câu thì sửa tại đây. Sửa nhãn xong thì sửa thẳng file này; kết quả chạy ghi `casesSha256` để biết đã chạy trên phiên bản nhãn nào.
- **Tin demo (29/11/2026):** `dev-021…025` chép nguyên văn `packages/shared/data/demo-messages.json` (nguồn của chúng); test `eval/test/case.test.ts` đỏ nếu lệch. Nội dung đổi thì sửa cả hai. Nhãn tín hiệu là **đề xuất của agent, chờ vai A duyệt**. Tập held-out không bao giờ chứa các tin này.
- Mọi câu là dữ liệu tự soạn: tên miền chỉ `*.example`/`*.test`, OTP/số tài khoản/số điện thoại là số bịa, "Ví XYZ" và "ABC Bank" là tên giả. Không có thông tin người thật. Ngoại lệ: `dev-021` và `dev-023` nhắc tên ngân hàng thật (Vietcombank) chỉ như nội dung tin, theo DM-04 và R-01.
- Không sửa nhãn tập held-out để "đẹp số" (SO-09-AC02).
