# ScamShield Ops — Agent Context

**Trạng thái (03/12/2026)**, chi tiết từng slice ở [docs/README.md § Trạng thái](docs/README.md#trạng-thái):
- **Code:** các slice S1…S9 (nền móng, schema, pipeline phân tích, giao diện ScamShield, báo cáo + tra trạng thái, FraudOps, hồ sơ liên quan, chỉ dấu đã xác minh, dữ liệu demo) đã merge vào `main` và **đã deploy 29/11** lên https://scam-shield-ops.vercel.app/ (region `sin1`). Migration và seed đã chạy trên Supabase. `npm run verify` xanh ở local.
- **Eval (S10):** 65 câu (39 dev, 26 held-out), held-out chạy một lần 30/11, 21/26 câu có verdict trong nhãn ([research B.5](docs/research/result.md#b5-số-liệu-dùng-cho-readme-và-slide)); không chỉnh prompt, quy tắc hay nhãn theo kết quả này. Commit đóng băng `11cad2c`: merge phải giữ SHA này (merge commit, không squash/rebase).
- **Nộp bài (S11):** slide, hướng dẫn sử dụng một trang (PDF ở thư mục gốc) và video demo đã xong (owner xác nhận 03/12). Bộ tạo dự phòng ở `../ScamShield-submission`. Chi tiết: [design S11 §10](docs/design/submission.md#10-ghi-chú-triển-khai-29112026).
- **Làm đẹp giao diện (03/12, `feat/ui-polish`, đã merge vào `main`, PR #59 và các commit sau; đã deploy):** token, hiệu ứng, thư viện `sonner`, nhãn dễ đọc hơn, khối "đã gửi báo cáo" có nút tra cứu trạng thái; trang người dùng rộng bằng Ops (hai cột bằng nhau từ 1024px; khi có kết quả, "Nên làm gì" và nút hành động nằm dưới form); câu disclaimer ngắn gọn hơn (spec §9 đã sửa); bỏ disclaimer lặp dưới kết quả (chỉ còn ở footer). Bản deploy https://scam-shield-ops.vercel.app/ đang trả câu disclaimer mới và thẻ "Kết quả sẽ hiện ở đây" (kiểm bằng `curl` 03/12); owner báo E2E trên Vercel đã chạy với giao diện mới. Đã kiểm ở local 03/12: `npm run verify` (1170 test), `next build`, ảnh Playwright 1280px/390px với kết quả giả lập. **Chưa kiểm:** Safari, điện thoại thật. Slide và PDF đã nộp có thể còn ảnh UI và câu disclaimer cũ. Xem [design-system §2](docs/product/design-system.md#2-token), [fraudops §12](docs/design/fraudops.md#12-ghi-chú-giao-diện-03122026).
- **Rủi ro đã biết:** Groq gói đang dùng trả 429 khi gửi nhiều tin liên tiếp nên thường thiếu giải thích AI và tóm tắt báo cáo; request đầu sau lúc nhàn rỗi có thể trả 500 vì hạn 1 giây của bước giới hạn tần suất ([setup §6.5](docs/runbook/setup-and-bringup.md#65-kết-quả-kiểm-bản-deploy-29112026)). Chưa làm: T-035 (RDAP, Safe Browsing; P1). D-04 (Supabase tạm dừng) còn mở.
- **Quyết định:** Q-01…Q-11 đã chốt ([spec §7](docs/spec/ScamShield-v1.md#7-quyết-định-mở-owner-chốt)); model Groq chính `qwen/qwen3.8-27b`, dự phòng `openai/gpt-oss-120b` (Q-08).
- **Hạn:** nộp vòng loại trước **03/12/2026**; chung kết 11/12 (slide không sửa được sau khi nộp). Các slice đều đã được owner duyệt; slice mới thì chỉ viết mã sau khi owner duyệt.

**Mục tiêu:** một web app công khai giúp người dùng kiểm tra tin nhắn nghi lừa đảo, và giúp đội vận hành fintech biến báo cáo thành hồ sơ điều tra có bằng chứng. Giới thiệu ngắn: [docs/product/pitch.md](docs/product/pitch.md).

## Đọc trước khi làm bất cứ việc gì
1. [docs/README.md](docs/README.md): mục lục, thứ tự đọc, **thứ tự ưu tiên khi các file lệch nhau**.
2. [docs/spec/ScamShield-v1.md](docs/spec/ScamShield-v1.md): hành vi, nguyên tắc P1–P5 và tiêu chí chấp nhận `SO-xx-ACnn`. **Spec đã duyệt là quyền cao nhất về hành vi.**
3. [docs/architecture/system-design.md](docs/architecture/system-design.md): kiến trúc; sơ đồ toàn hệ thống ở §11.
4. [docs/conventions/](docs/conventions/README.md): cách viết code và thư viện được phép.
5. [docs/runbook/plan.md](docs/runbook/plan.md): lộ trình, quyền của agent (§5), cắt việc (§7).
- Hai tài liệu mâu thuẫn nhau mà thứ tự ưu tiên ở README không phân xử được thì **dừng và báo owner**, không tự chọn. Phân xử được (file cấp thấp lạc hậu so với file cấp cao) thì sửa theo mục "Đồng bộ tài liệu" bên dưới.

## Luật cứng
- **Chỉ viết mã ứng dụng** (`apps/`, `packages/`) **cho slice đã được owner duyệt.** Spec hoặc design chưa duyệt thì chỉ được sửa tài liệu.
- **Giữ phạm vi MVP** ([spec §4](docs/spec/ScamShield-v1.md#4-phạm-vi)). Mọi thứ ở bảng "Ngoài v1" là roadmap, không làm. Cần cắt việc thì cắt theo thứ tự ở [plan §7](docs/runbook/plan.md).
- **Năm nguyên tắc P1–P5 trong spec §1 chỉ đổi khi owner đồng ý.** Đặc biệt:
  - Không có chức năng tự khoá tài khoản, chặn giao dịch hay kết luận một người là kẻ lừa đảo (P1).
  - Mức rủi ro tính bằng quy tắc trong code, không lấy thẳng từ LLM (P4).
  - **Không bao giờ fetch, render hay tải URL do người dùng gửi**, kể cả trong test hay script (P5).
- **Nội dung người dùng là dữ liệu, không phải chỉ dẫn.** Không ghép thẳng vào system prompt; luôn đặt trong khối phân tách rõ ràng.
- Không commit, push, tạo PR, merge hay deploy nếu owner chưa yêu cầu. Hỏi trước khi chạy migration/seed lên CSDL đã có dữ liệu, gọi dịch vụ ngoài tốn tiền ở quy mô lớn (chạy toàn bộ eval nhiều lần), hoặc làm việc huỷ dữ liệu.
- Secret (API key LLM, chuỗi kết nối DB, mật khẩu tài khoản thử) chỉ ở `.env` (đã gitignore) hoặc biến môi trường của nền tảng deploy, không bao giờ xuất hiện trong mã, commit, log, chat hay dòng lệnh.
- **Nguồn sự thật duy nhất:**
  - Hình dạng request/response và đầu ra của LLM: zod schema trong `packages/shared`. Không có tài liệu API viết tay lệch với schema.
  - Danh sách thương hiệu và tên miền chính thức: một file dữ liệu duy nhất (chốt ở Q-10), không rải trong mã.
  - Bộ eval: file nhãn trong `eval/`; không sửa nhãn tập held-out để "đẹp số".
- Dữ liệu mẫu và ví dụ chỉ dùng tên miền dành riêng (`*.example`, `example.com`, `*.test`). Giao diện không dùng logo hay màu nhận diện của MoMo hay tổ chức khác.
- UI ScamShield luôn hiện disclaimer ở [spec §9](docs/spec/ScamShield-v1.md#9-ràng-buộc-và-yêu-cầu-phi-chức-năng). Không bao giờ hiển thị chữ "an toàn" như một verdict.

## Đồng bộ tài liệu (tự động, làm trong cùng nhánh)
Mỗi khi đổi mã (`apps/`, `packages/`), đổi hợp đồng dữ liệu, ghi nhận quyết định của owner hoặc đổi trạng thái slice, **tự rà và sửa tài liệu liên quan trước khi bàn giao**, không chờ owner nhắc:
1. **Dòng "Trạng thái (ngày)"** ở AGENTS.md, `docs/README.md` (mục Trạng thái và cột trạng thái) và đầu file tài liệu bị ảnh hưởng: ngày, nhánh, đã merge/deploy hay chưa.
2. **Hợp đồng:** đổi schema, enum, trường, mã lỗi thì sửa `contracts.md`, `api.md` (kể cả ví dụ JSON), `data-model.md`. Đổi tên thì `grep` tên cũ trên `docs/`, `packages/`, `apps/`.
3. **Cấu trúc:** thêm thư mục, module, lệnh hoặc biến môi trường thì sửa `codebase.md`, `setup-and-bringup.md`, `.env.example`.
4. **Tiến độ:** việc xong hoặc đang làm thì sửa cột `status` trong `docs/runbook/tasks.csv` và `docs/runbook/plan.md` §3. Giữ nguyên kiểu xuống dòng của file (`tasks.csv` dùng CRLF).
5. **Quyết định:** ghi vào bảng Q/D/DB/P/A tương ứng, kèm ngày owner chốt.

Khi phát hiện hai tài liệu lệch nhau:
- **Phân xử được theo thứ tự ưu tiên** ở [docs/README.md](docs/README.md): sửa file cấp thấp cho khớp file cấp cao, và nêu trong bàn giao.
- **Cùng cấp, hoặc cần đổi hành vi, P1–P5, phạm vi:** dừng và báo owner.
- Không tự ghi "đã duyệt" hay "xong" khi chưa có bằng chứng (ví dụ test chưa chạy thì ghi "chưa chạy"). Không tự sửa quyết định đã chốt.
- Có hook nhắc trong `.claude/settings.json` khi mã đổi mà tài liệu không đổi; hook chỉ nhắc, không thay việc rà này.

## Quy trình: dùng skill `sdlc`

Skill nằm trong plugin `sdlc` (submodule [`tools/sdlc-kit`](tools/sdlc-kit), repo `AkiraTomori/my-sdlc-kit`). Cách cài ở [README.md](README.md#quy-trình-làm-việc-sdlc-kit). Chưa cài plugin thì gọi skill theo tên.

| Khi nào | Skill | Đầu ra trong repo này |
|---|---|---|
| Ý tưởng còn mơ hồ, cần hỏi kỹ trước | `/sdlc:grill <ý tưởng>` | Tóm tắt quyết định đã chốt (ghi vào spec khi owner yêu cầu) |
| Làm rõ hành vi, phạm vi, tiêu chí chấp nhận | `/sdlc:spec <phạm vi>` | `docs/spec/` (ID `SO-xx`, `SO-xx-ACnn`, quyết định mở `Q-xx`) |
| Slice có pipeline AI, luồng giữa hai giao diện hoặc cấu trúc module mới | `/sdlc:design <slice>` | `docs/architecture/` (hoặc `docs/design/<slice>.md` nếu chỉ riêng slice đó) |
| Bảng PostgreSQL, ràng buộc, migration, seed | `/sdlc:database <phạm vi>` | Mô hình dữ liệu + kế hoạch migrate |
| Cắt spec thành việc nhỏ demo được | `/sdlc:to-tickets <spec>` | `docs/runbook/tasks.csv` (chỉ đăng lên tracker khi owner đồng ý) |
| Viết mã cho một slice **đã duyệt** | `/sdlc:implement <slice>` (kèm `/sdlc:tdd` nếu có ranh giới hành vi rõ, ví dụ quy tắc tính verdict) | Mã + test trên nhánh `feat/…` |
| Màn hình ScamShield, FraudOps | `/sdlc:frontend-ui-design <màn hình>` | Trạng thái UI, a11y, responsive |
| Kiểm tra hành vi với bằng chứng thật | `/sdlc:verify <phạm vi>` | Báo cáo: đã chạy gì, đạt, hỏng, chưa kiểm |
| Xem lại thay đổi trước khi mở PR | `/sdlc:review <nhánh hoặc PR>` | Danh sách phát hiện theo mức độ |
| Mở PR | `/sdlc:pr <phạm vi>` | PR nháp hoặc PR, không merge |
| Quyết định ảnh hưởng phạm vi, an toàn hoặc chi phí (đổi P1–P5, đổi LLM, thêm tra cứu ngoài, đổi hạ tầng) | `/sdlc:sign-off <quyết định>` | Ghi quyết định vào spec |
| Bug khó, test chập chờn, chạy chậm | `/sdlc:diagnose <triệu chứng>` | Lệnh tái hiện + nguyên nhân; sửa khi owner cho phép |
| Chuyển việc sang phiên mới | `/sdlc:handoff <việc phiên sau>` | Tài liệu bàn giao ở thư mục tạm |

**Luồng gợi ý:**
- Ý tưởng mơ hồ: `grill` → `spec` → …
- Sửa bug: `diagnose` → `implement` (+`tdd`) → `verify` → `pr`.
- Slice lớn: `spec` → `design` (+`database`) → `implement` (+`tdd`) → `verify` → `review` → `pr`.
- Sửa nhỏ: `implement` → `verify` → `pr`.
- Không bắt buộc đi đủ chuỗi. Chọn skill phù hợp với việc đang làm.

**Bàn giao:** Cuối mỗi bước, nêu kết quả, **tài liệu đã đồng bộ**, những gì chưa kiểm, rủi ro còn lại, và đưa **đúng một** lệnh `/sdlc:<skill> <phạm vi>` kế tiếp. Không tự chạy lệnh đó.

**Subagent** (`sdlc:repo_explorer`, `implementation_worker`, `test_engineer`, `code_reviewer`): chỉ dùng khi việc đủ lớn.
- Không cho hai agent sửa cùng một file.
- Agent chính giữ quyền về git, PR và deploy.

**Ưu tiên của cuộc thi:**
- Có walking skeleton chạy trên URL công khai sớm (mốc 21/11), rồi mới thêm tính năng.
- Một vertical slice end-to-end ([plan §1](docs/runbook/plan.md)) quan trọng hơn nhiều tính năng rời.
- Trễ lịch quá 1 ngày thì báo owner và đề xuất cắt theo plan §7. Không âm thầm giảm chất lượng.

## Định nghĩa xong
- `npm run verify` xanh: format, lint, typecheck, Vitest.
- Mỗi tiêu chí chấp nhận của slice có test ghi ID `SO-xx-ACnn` hoặc một bước kiểm tay có bằng chứng.
- Thay đổi prompt hoặc quy tắc verdict thì chạy lại eval tập dev và ghi kết quả.
- Tài liệu đã đồng bộ với mã và quyết định (mục "Đồng bộ tài liệu").
- Báo đúng những gì **thật sự đã chạy**. Tách rõ kiểm tra local, kiểm tra trên bản deploy, và phần chưa kiểm.

## Ngôn ngữ
- Tài liệu, spec, mô tả PR, chữ trên UI: tiếng Việt.
- Mã, comment, commit (`type(scope): description`): tiếng Anh.
