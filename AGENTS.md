# ScamShield Ops — Agent Context

**Trạng thái (30/11/2026)** — chi tiết ở [docs/README.md § Trạng thái](docs/README.md#trạng-thái):
- **Đã merge vào `main`:** nền móng + walking skeleton (PR #2), schema 8 bảng P0 (PR #3), S2 thử model (PR #4), proposal cho vòng loại (PR #5), S3 pipeline (PR #46), runner eval tập dev (PR #47), S4 giao diện ScamShield (PR #48), S5 báo cáo + tra trạng thái (PR #50), S6 FraudOps (PR #51), S7 hồ sơ liên quan (PR #52). `npm run verify` xanh ở local. **Đã deploy 29/11** lên https://scam-shield-ops.vercel.app/ (commit `d7285ee`, region `sin1`); mới kiểm một phần, xem [setup §6.5](docs/runbook/setup-and-bringup.md#65-kết-quả-kiểm-bản-deploy-29112026). Migration và seed đã chạy trên Supabase (kiểm 28/11, [demo-data §12](docs/design/demo-data.md#12-kiểm-trên-db-supabase-28112026)); **lỗi mở:** request đầu sau lúc nhàn rỗi có thể trả 500 vì hạn 1 giây của bước giới hạn tần suất (mới thấy khi app chạy ở local trỏ Supabase; trên Vercel mới thử 1 lượt phân tích ngày 29/11, không gặp, chưa đủ để kết luận).
- **S3 pipeline phân tích** (owner duyệt [thiết kế](docs/design/analysis-pipeline.md) 24/11; T-031…T-039), cập nhật 27/11, đã merge vào `main` (PR #46, 26/11), đã deploy 29/11: đã có mã cho T-031…T-034, T-036…T-038, T-045 và route `POST /api/analyses`. **Chưa làm:** T-035 (RDAP, Safe Browsing; P1). T-039 xong ở local 27/11: eval tập dev đã chạy ([research B.4](docs/research/result.md#b4-nhật-ký-chạy): 15/20 câu có verdict trong nhãn); runner (phần tối thiểu của T-101, owner đồng ý 27/11) đã merge vào `main` (PR #47, 27/11). S3 trễ so với lịch 22–23/11, owner chưa yêu cầu cắt việc. [Thiết kế §13](docs/design/analysis-pipeline.md#13-ghi-chú-cài-đặt-26112026) ghi các chỗ cài đặt khác bản duyệt, chờ owner xác nhận. **Rủi ro đã thấy khi chạy thật:** Groq gói đang dùng trả 429 khi gửi nhiều tin liên tiếp; ở eval 27/11 chỉ 26/60 lượt có giải thích; ở lượt điện thoại giả lập 27/11, 6/6 lượt route thật không có giải thích.
- **S5 báo cáo + tra trạng thái** (đã merge vào `main`, PR #50, 27/11; đã deploy 29/11): T-050…T-053 xong ở local (route báo cáo, tóm tắt AI, form, `/api/case-status`, `/tra-cuu`). **Đã kiểm 27/11 ở local:** test (gồm tích hợp), build, route và UI 360px headless. **Rủi ro:** với Groq thật, báo cáo gửi khoảng 20 giây sau khi phân tích thì 0/3 hồ sơ có tóm tắt AI (429); nghỉ khoảng 90 giây thì 3/4 có ([report-flow §13](docs/design/report-flow.md#13-kết-quả-kiểm-27112026)). **Chưa kiểm:** bản deploy, điện thoại thật. RP-01 sửa thẳng `0000_p0_tables`, nên DB local đã migrate trước đó cần [sửa CHECK](docs/runbook/setup-and-bringup.md#5-lỗi-thường-gặp). Các chỗ cài đặt thêm so với bản duyệt ở [report-flow §12](docs/design/report-flow.md#12-ghi-chú-cài-đặt-27112026) và câu chữ mới: **owner xác nhận 27/11**. Cùng ngày owner chốt RP-06 (che thêm mã số trong ghi chú), đã có mã.
- **S6 FraudOps** (28/11, đã merge vào `main` (PR #51, 28/11), đã deploy 29/11): T-060 xong ở local (đăng nhập, đăng xuất, phiên 12 giờ, kiểm Origin, chặn `/ops`, `demo:seed` lúc đó mới chỉ tạo `judge1…judge5`; hồ sơ mẫu thêm ở T-090). T-061 xong ở local (danh sách hồ sơ ở `/ops`: lọc, tìm, phân trang, badge "Dữ liệu mẫu"). T-062 xong ở local (chi tiết hồ sơ `/ops/ho-so/SC-…`: khối Bằng chứng tách khối Nhận định của AI). T-063 xong ở local (kết luận + lý do, đóng hồ sơ, xung đột 409, nhãn không đồng ý với AI); S6 đủ bốn ticket. **Đã kiểm 28/11 ở local:** `npm run verify` (gồm tích hợp), build, route bằng `curl` và UI bằng Edge headless trên DB tạm ([fraudops §11](docs/design/fraudops.md#11-ghi-chú-cài-đặt-28112026)). **Chờ owner xác nhận** các chỗ khác hoặc thêm so với bản duyệt ([fraudops §11](docs/design/fraudops.md#11-ghi-chú-cài-đặt-28112026)), chính là: T-060 kiểm Origin so với header `Host` thay `request.nextUrl.origin`; T-061 skeleton bằng `Suspense` thay `loading.tsx`, `retry` thay `reset`, thêm `hasAnyCase`; T-062 trang chi tiết không có trạng thái đang tải; T-063 lý do lưu sau chuẩn hoá, thông báo xung đột hai bước, chờ 2 giây trước khi chuyển tới đăng nhập; cùng câu chữ mới của cả bốn ticket và các sửa sau review. **Chưa kiểm:** bản deploy, Safari.
- **S7 hồ sơ liên quan, P1** (28/11, đã merge vào `main` (PR #52), đã deploy 29/11): T-070 xong ở local (khối "Hồ sơ liên quan" ở chi tiết, cột "Liên quan" ở danh sách; không cần migration). **Đã kiểm 28/11 ở local:** `npm run verify` (gồm tích hợp trên Postgres tạm), `next build`, UI 1280px và 360px bằng Edge headless. **Chưa kiểm:** cảnh demo với tin M3 và dữ liệu seed thật (cần T-090 chèn cả `analysis_indicators`), bản deploy. **Chờ owner xác nhận** các chỗ cài đặt khác bản duyệt ([related-cases §8](docs/design/related-cases.md#8-ghi-chú-cài-đặt-28112026)).
- **S8 chỉ dấu đã xác minh, P1** (28/11, đã merge vào `main` (PR #53, 28/11), đã deploy 29/11): T-082 xong ở local (bảng `confirmed_indicators` + migration `0001`, ghi chỉ dấu khi `confirmed_scam`, xem trước trên form kết luận, API gỡ). T-080 xong ở local (engine tra danh sách: signal `verified_indicator`, `high_risk`; việc của vai A, đừng làm trùng). **Đã kiểm 28/11 ở local:** `npm run verify` (gồm tích hợp), `next build`, route và UI 1280px/360px trên DB tạm bằng Edge headless. T-081 xong ở local (trang `/ops/chi-dau`, gỡ có lý do; việc của vai B, đừng làm trùng); S8 đủ ba ticket. Migration `0001` đã chạy trên Supabase (kiểm 28/11); DB nào thiếu bảng này thì `/api/analyses` trả 500 với mọi tin có chỉ dấu. Chỗ khác bản duyệt chờ owner xác nhận ([verified-indicators §11](docs/design/verified-indicators.md#11-ghi-chú-cài-đặt-28112026), [§12](docs/design/verified-indicators.md#12-ghi-chú-cài-đặt-t-080-28112026), [§13](docs/design/verified-indicators.md#13-ghi-chú-cài-đặt-t-081-28112026)). **Owner chốt 28/11 XM-04** (loại tên miền nền tảng dùng chung ở cả XM-01 và ST-01, [verified-indicators §9](docs/design/verified-indicators.md#9-quyết-định-owner-chốt-26112026)); **xong ở local 28/11**, đã merge vào `main` (PR #53, 28/11), đã deploy 29/11 (khoá `sharedPlatforms` trong `url-lists.json`, [verified-indicators §14](docs/design/verified-indicators.md#14-ghi-chú-cài-đặt-xm-04-28112026)): các tên miền này không còn được ghi, khớp hay dùng để nối hồ sơ. **Đã kiểm 28/11 ở local:** `npm run verify` (1068 test, gồm tích hợp trên Postgres tạm), `next build`. **Chưa kiểm:** UI trên trình duyệt, bản deploy.
- **S9 dữ liệu demo, T-090, T-092, T-093** (đã merge vào `main`, PR #54, 28/11; đã deploy 29/11): T-090, T-092 xong ở local. **T-093 xong 29/11** (đã merge vào `main`, PR #55, 29/11): owner xác nhận tin đã duyệt; 5 tin vào tập dev (25 câu), 15/15 lượt đúng verdict, nhưng 10/15 mất giải thích vì Groq 429; nhãn tín hiệu chờ vai A. `demo:seed` tạo tài khoản và 24 hồ sơ mẫu `SC-0001…SC-0024`, `demo:reset`, biến `DEMO_LOOKUP_SECRET`; 5 tin demo chính thức (M1, M3 mạo danh **Vietcombank**, cùng hồ sơ S1); E2E `npm run test:e2e` trên DB local riêng (`.env.e2e`, chạy `npm run e2e:setup` trước); `apps/web/vercel.json`. **Đã kiểm 28/11 ở local:** `npm run verify` (1255 test, gồm tích hợp trên Postgres tạm), `next build`, E2E và 5 tin qua route với Groq thật, build thử như Vercel trên bản sao. **Rủi ro:** Groq trả 429 thì M2 và `urgent` ra `inconclusive` (đã thấy khi chạy). **T-091 xong (28/11):** seed trên Supabase, owner đặt `DEMO_LOOKUP_SECRET`, đã `demo:reset` và tra được `SC-0001`; kiểm từ app chạy ở local, chưa phải bản deploy. Chỗ cài đặt thêm so với bản duyệt chờ owner xác nhận ([demo-data §10](docs/design/demo-data.md#10-ghi-chú-cài-đặt-t-090-28112026), [§11](docs/design/demo-data.md#11-ghi-chú-cài-đặt-t-092-t-093-28112026)).
- **S11 nộp bài** (29/11): T-110, T-111, T-112 **đang làm** (29/11, owner yêu cầu làm không chờ held-out; sửa trên `main`, chưa commit): README đã đủ mục, số eval trong README đã đổi sang **held-out** 30/11 (slide trang 9 cũng đã đổi sang held-out 30/11, [design S11 §10](docs/design/submission.md#10-ghi-chú-triển-khai-29112026)) ([research B.5](docs/research/result.md#b5-số-liệu-dùng-cho-readme-và-slide)); bản chính của slide (Artifact Slides) và hướng dẫn một trang (Claude Docs) nằm **riêng tư** trên claude.ai của owner; bộ tạo ở `../ScamShield-submission` là dự phòng. Ảnh M1, M2 chụp trên bản deploy 29/11 đã vào trang 6; trang 7 giờ là ảnh cắt từ hồ sơ `SC-0103` (30/11), không có khối tóm tắt AI; **trong sản phẩm, tóm tắt của hồ sơ thật vẫn lộ mã nội bộ**, cho tới khi deploy bản sửa. Sửa tóm tắt (`case-summary-v2`) xong ở local 30/11, nhánh `fix/case-summary-codes`, chưa commit, chưa deploy ([report-flow §14](docs/design/report-flow.md#14-sửa-tóm-tắt-lộ-mã-nội-bộ-30112026)). **Còn lại:** kiểm bản PDF xuất từ deck (số trang, tràn chữ, phông), owner xuất A4 bản cuối sau khi đăng nhập thử 5 tài khoản, kiểm chéo slide (vai A), đội quyết tên đội trên trang 1. **Đã kiểm 29/11:** A4 trên Claude Docs xuất 1 trang; bộ tạo dự phòng chạy ở local; script chụp chạy trên bản deploy. **Chưa kiểm:** bố cục deck trên claude.ai, `guide.mjs --final` ([design S11 §10](docs/design/submission.md#10-ghi-chú-triển-khai-29112026)).
- **Làm đẹp giao diện** (03/12, nhánh `feat/ui-polish`, chưa commit): đổi cách trình bày ScamShield và FraudOps (token `page`, `primary-hover`, `primary-subtle`; hiệu ứng; header FraudOps ngang cùng màu nền, nút Đăng xuất cùng kiểu mục điều hướng; chi tiết hồ sơ hai cột cùng chiều cao, Hồ sơ liên quan ở dưới), **thêm thư viện `sonner`** cho pop-up tự đóng (owner chọn dùng thư viện, 03/12; [libraries](docs/conventions/libraries.md)), và **đổi một số nhãn cho người ngoài dễ đọc** ("Mức rủi ro", "Căn cứ của mức rủi ro", nhãn R0…R9, câu giải thích "chỉ dấu"); không đổi hành vi hay API, không đổi câu spec ghi nguyên văn, không đổi nhãn nằm trong prompt tóm tắt. **Đã kiểm 03/12 ở local:** `npm run verify`, `next build`, E2E (`npm run test:e2e`) và ảnh Playwright ở 1280px và 390px trên DB tạm. **Chưa kiểm:** Safari, điện thoại thật; **chưa deploy** (slide nộp có ảnh UI cũ, owner quyết có deploy hay không). Chờ owner xác nhận ([design-system §2](docs/product/design-system.md#2-token), [fraudops §12](docs/design/fraudops.md#12-ghi-chú-giao-diện-03122026)).
- **S10 eval** (30/11, nhánh `feat/s10-eval`, PR mở 30/11, chưa merge): T-101 xong (`--set heldout` có chặn đóng băng, kiểm chéo tập, bảng chấm). T-100 xong: 65 câu (39 dev, 26 held-out), 40 câu mới do agent soạn, owner duyệt nhãn 30/11; không đưa câu held-out qua pipeline trước T-103. Commit đóng băng `11cad2c`. **T-103 xong 30/11:** held-out chạy một lần, 21/26 câu có verdict trong nhãn, 30/78 lượt có giải thích ([research B.5](docs/research/result.md#b5-số-liệu-dùng-cho-readme-và-slide)); **không chỉnh prompt, quy tắc hay nhãn theo kết quả này**. T-102 đang làm: còn deploy bản đóng băng, E2E production, checklist demo; merge phải giữ SHA `11cad2c` (merge commit, không squash/rebase). Chưa chạy cả tập dev mới; bảng chấm giải thích chưa chấm. Chỗ khác bản duyệt chờ owner xác nhận ([eval-suite §8](docs/design/eval-suite.md#8-ghi-chú-cài-đặt-30112026)).
- **Được viết mã (owner duyệt 26/11, nhận mọi phương án đề xuất):** S4 [giao diện ScamShield](docs/design/scamshield-ui.md), S5 [báo cáo](docs/design/report-flow.md), S6 [FraudOps](docs/design/fraudops.md), S7 [hồ sơ liên quan](docs/design/related-cases.md), S8 [chỉ dấu đã xác minh](docs/design/verified-indicators.md) (chưa cắt; xem lại P1 ngày 27/11), S9 [dữ liệu demo](docs/design/demo-data.md), S10 [eval](docs/design/eval-suite.md), S11 [nộp bài](docs/design/submission.md). Chưa có mã cho các slice này, trừ S5, S6 (T-060…T-063), S7 (T-070), S8 (T-082, T-080, T-081) và S9 (T-090, T-092, T-093) nói trên, runner dev của S10 nói trên và T-040 của S4 (nền giao diện; xong ở local 27/11, PR #48) và T-041 (trang `/`; xong ở local 27/11, PR #48; owner chấp nhận điện thoại giả lập là đủ tạm thời, chưa thử trên máy thật). T-042 (khối kết quả) xong ở local 27/11, PR #48; Trang dev `/xem-truoc` đã xoá 30/11 (U-04). Cả ba đã merge vào `main` (PR #48, 27/11), đã deploy 29/11. Thứ tự phụ thuộc: S5, S10 runner dùng `analyzeMessage`/T-038 của S3 (đã có trên `main`); T-100 làm được ngay. T-090 chỉ cần T-082 cho hai bước reset đụng `confirmed_indicators`, và các bước đó chỉ làm khi có S8 ([demo-data §3.2](docs/design/demo-data.md#32-thứ-tự-trong-giao-dịch-reset)).
- **Quyết định:** Q-01…Q-11 đã chốt ([spec §7](docs/spec/ScamShield-v1.md#7-quyết-định-mở-owner-chốt)); model Groq chính `qwen/qwen3.8-27b`, dự phòng `openai/gpt-oss-120b` (Q-08, số đo ở [research A.6](docs/research/result.md)). D-04 (Supabase tạm dừng) còn mở.
- **Hạn:** đóng băng tính năng 30/11; nộp vòng loại trước **03/12/2026**; chung kết 11/12 (slide không sửa được sau khi nộp).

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
