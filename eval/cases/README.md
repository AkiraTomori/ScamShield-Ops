# Tình huống eval

- `dev.jsonl`: 25 câu tập dev (research A.3, B.2): 12 `clear_scam`, 6 `legit_lookalike`, 4 `ambiguous`, 3 `prompt_injection`. `dev-021…025` là 5 tin demo.
- **Trạng thái nhãn (21/11/2026):** agent soạn nội dung và nhãn đề xuất (S2-03); owner phản hồi "Duyệt" 21/11 khi đọc danh sách bước, **không sửa nhãn nào**. Nếu owner muốn rà từng câu thì sửa tại đây. Sửa nhãn xong thì sửa thẳng file này; kết quả chạy ghi `casesSha256` để biết đã chạy trên phiên bản nhãn nào.
- **Tin demo (29/11/2026):** `dev-021…025` chép nguyên văn `packages/shared/data/demo-messages.json` (nguồn của chúng); test `eval/test/case.test.ts` đỏ nếu lệch. Nội dung đổi thì sửa cả hai. Nhãn tín hiệu là **đề xuất của agent, chờ vai A duyệt**. Tập held-out không bao giờ chứa các tin này.
- Mọi câu là dữ liệu tự soạn: tên miền chỉ `*.example`/`*.test`, OTP/số tài khoản/số điện thoại là số bịa, "Ví XYZ" và "ABC Bank" là tên giả. Không có thông tin người thật. Ngoại lệ: `dev-021` và `dev-023` nhắc tên ngân hàng thật (Vietcombank) chỉ như nội dung tin, theo DM-04 và R-01.
- Không sửa nhãn tập held-out để "đẹp số" (SO-09-AC02).
