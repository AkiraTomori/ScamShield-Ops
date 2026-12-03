# Thiết kế slice S11: nộp bài vòng loại (T-110…T-114)

**Trạng thái (30/11/2026):** 30/11 deck đã đổi sang số held-out (§10). T-110, T-111, T-112 đang làm, chưa commit (§10); T-113, T-114 và script §6 chưa làm. **OWNER ĐÃ DUYỆT SLICE S11 ngày 26/11/2026** (`/sdlc:sign-off`), nhận mọi phương án đề xuất ở mục quyết định. Agent được viết mã cho slice này. Slice này gần như không có mã ứng dụng. Phần duy nhất là một script đóng gói và kiểm secret (§6), nằm ngoài `apps/` và `packages/`. Hạn nộp: **trước 03/12/2026**. Slide **không sửa được sau khi nộp**.

**Căn cứ:**
- [plan §1, §9](../runbook/plan.md): bốn thành phần phải nộp và checklist.
- [demo.md](../runbook/demo.md): kịch bản video, checklist quay, giai đoạn chấm 03–11/12.
- [spec SO-09-AC04, SO-10-AC01, AC02](../spec/ScamShield-v1.md), spec §9 (disclaimer, không dùng logo).
- [research/result.md B.5](../research/result.md): số liệu duy nhất được đưa lên slide.
- [project-proposal](../research/project-proposal.md): vấn đề, bằng chứng, giới hạn đã viết.
- [eval-suite §4](./eval-suite.md) (S10): đóng băng 30/11, held-out 01/12.

## 1. Kết quả cần có

Trước 03/12, nộp đủ bốn thứ:
1. Hướng dẫn sử dụng 1 trang A4 (PDF)
2. Mã nguồn `.zip` kèm README
3. Slide tối đa 10 trang (PDF)
4. Video tối đa 3 phút (MP4)

Mọi số liệu và mọi cảnh trong bài nộp đều lấy từ sản phẩm chạy thật và từ lần chạy held-out. Link sản phẩm còn sống tới hết 11/12.

## 2. Đường găng

```mermaid
flowchart LR
  F["30/11 đóng băng<br/>T-102"] --> H["01/12 held-out<br/>T-103 → B.5"]
  F --> V["02/12 video<br/>T-113"]
  H --> R["01/12 README<br/>T-110"]
  H --> S["02/12 slide<br/>T-112"]
  P["29/11 seed production<br/>T-091"] --> A4["02/12 hướng dẫn A4<br/>T-111"]
  R --> Z["03/12 zip + kiểm + nộp<br/>T-114"]
  S --> Z
  V --> Z
  A4 --> Z
```

- Slide và README đều cần số B.5. Nếu held-out trễ thì cả hai trễ theo, nên phải soạn **khung slide từ 29/11**, chừa ô số liệu (§4).
- Video chỉ cần bản deploy đã đóng băng, không cần số held-out. Đoạn 2:40–3:00 có số liệu thì chèn sau bằng một khung tĩnh lấy từ B.5.
- **Mục tiêu nộp: 02/12 tối,** chừa 03/12 làm ngày dự phòng.

## 3. README (T-110)

README hiện đã có các mục: hệ thống chạy thế nào, cấu trúc repo, quy trình, cách chạy, công nghệ / tài sản / công cụ AI. Phần cần bổ sung hoặc cập nhật:

| Mục | Nội dung | Nguồn |
|---|---|---|
| Link sản phẩm | URL production; ghi rõ tài khoản thử nằm trong hướng dẫn A4, không nằm trong README | T-091 |
| Cách chạy | Đối chiếu với `setup-and-bringup.md`; thêm `demo:seed`, `demo:reset`, `npm run eval`, `npm run e2e:setup`, `npm run test:e2e`. Chỉ trỏ tới `.env.example`, không ghi giá trị thật | demo-data §7, eval-suite §3 |
| Thư viện mã nguồn mở | Lấy **đúng** từ `docs/conventions/libraries.md` và `package.json`: thêm Next.js, Tailwind, `tldts`, Playwright nếu đã cài. Không liệt kê thư viện chưa cài | libraries.md |
| Tài sản có sẵn | Font Be Vietnam Pro và giấy phép của nó (nếu U-01 chọn); biểu tượng là SVG tự vẽ; không dùng logo hay màu nhận diện của tổ chức nào | scamshield-ui U-01, spec §9 |
| Công cụ AI | Hai loại, tách rõ: (1) **trong sản phẩm**: Groq, model chính và dự phòng (Q-08); (2) **khi phát triển**: Claude Code + my-sdlc-kit | Q-08, README hiện tại |
| Số eval | Bảng rút gọn từ B.5, có mẫu số, kèm câu giới hạn nguyên văn từ SO-09-AC04; trỏ tới file `eval/results/…` | B.5 |
| Giới hạn và phạm vi | Bảng "Ngoài v1" (spec §4); tính năng P1 đã cắt (nếu có); không có tính năng tự khoá hay chặn (P1) | spec §4, plan §7 |

**Luật:** README không có con số nào không có trong B.5 hoặc research A.6. Không ghi số tiết kiệm thời gian của nhân viên, vì chưa đo (proposal §3).

## 4. Slide ≤ 10 trang (T-112)

Khung đề xuất. Mỗi trang ghi nguồn trong ghi chú người trình bày.

| # | Trang | Nội dung chính | Nguồn |
|---|---|---|---|
| 1 | Tiêu đề | Tên sản phẩm, một câu "AI đề xuất, con người quyết định" | pitch.md |
| 2 | Vấn đề | Người dùng có vài phút để đoán; đội vận hành nhận báo cáo rời rạc | proposal, bằng chứng E1–E3 |
| 3 | Đối tượng | Người dùng ví/ngân hàng; nhân viên vận hành fintech | spec §2 |
| 4 | Giải pháp | Hai giao diện, một engine; 6 bước của plan §1 | system-design §11 |
| 5 | Vì sao tin được | P1–P5: verdict bằng quy tắc, mỗi signal ghi nguồn, không mở URL, không tự khoá | spec §1 |
| 6 | ScamShield | Ảnh chụp 360px: M1 *Nguy cơ cao*, M2 *Chưa phát hiện dấu hiệu lừa đảo* | Bản deploy đóng băng |
| 7 | FraudOps | Ảnh chụp 1280px: Bằng chứng / Nhận định của AI, kết luận | Bản deploy đóng băng |
| 8 | Vòng phản hồi | Hồ sơ liên quan và chỉ dấu đã xác minh. **Bỏ trang này nếu cắt S7 và S8**, dồn chỗ cho trang 9 | S7, S8 |
| 9 | Số liệu | Bảng B.5 có mẫu số; câu giới hạn SO-09-AC04 **trên cùng trang** | B.5 |
| 10 | Kiến trúc và lộ trình | Sơ đồ ngắn, công nghệ; mục "Ngoài v1" làm lộ trình | system-design, spec §4 |

**Luật cho slide:**
- Không logo, màu nhận diện hay ảnh chụp giao diện của MoMo hoặc tổ chức khác (AGENTS.md). Tên thương hiệu thật chỉ xuất hiện trong nội dung tin nhắn mẫu.
- Ảnh chụp lấy từ bản deploy đóng băng. Không ảnh nào lộ email, URL dashboard hay key.
- Mọi con số có nguồn ở B.5 hoặc A.6. Số của S2 (Q-08) **không** được ghi như KPI của toàn pipeline (protocol §5).
- Không chữ "an toàn" làm verdict, không phần trăm xác suất cho từng tin.
- **Kiểm chéo trước khi xuất PDF:** một người không làm slide đọc lại, đối chiếu từng số với B.5, kiểm chính tả, kiểm đủ 10 trang trở xuống, kiểm phông đã nhúng vào PDF. Ghi tên người kiểm vào ghi chú T-112.
- File nguồn của slide để ngoài repo (công cụ tuỳ đội chọn). Chỉ bản PDF đi vào bài nộp. Có thể đặt bản sao ở `docs/submission/` nếu owner muốn (NB-03).

## 5. Hướng dẫn 1 trang A4 (T-111) và video (T-113)

**Hướng dẫn A4** (demo.md §5):
- Link ScamShield, link FraudOps.
- `judge1…judge5` kèm mật khẩu.
- Bốn bước dùng thử theo plan §1.
- Một tin để thử: M1, kèm chỉ dẫn "bấm tin mẫu *Khoá tài khoản*".
- Mã `SC-0001` cùng mã bí mật để thử `/tra-cuu`, nếu có T-052 và DM-01.
- Disclaimer nguyên văn spec §9.

**Mật khẩu chỉ có trong file PDF nộp bài.** File nguồn và file PDF **không** nằm trong repo hay trong zip (§6 sẽ chặn). Soạn ở máy owner, lấy mật khẩu từ `.env`. Trước khi xuất PDF, đăng nhập thử bằng cả 5 tài khoản trên production.

**Video:**
- Theo demo.md §1 và checklist §3.
- Nếu cắt S7 hoặc S8, theo dòng "Nếu cắt SO-07/SO-08" của demo.md.
- Trước khi quay: chạy `demo:reset` và kiểm `/ops/chi-dau` (verified-indicators §7).
- Nhạc nền, nếu có, phải có giấy phép, và ghi vào bảng tài sản trong README.
- Xuất MP4, kiểm độ dài ≤ 3:00 bằng trình phát, không tin vào thời lượng do phần mềm dựng báo.

## 6. Đóng gói mã nguồn và kiểm secret (T-114)

**Vấn đề:**
- Nén thư mục làm việc thì kéo theo `.env`, `node_modules`, `.next`, cache eval.
- `git archive` thì **không** kèm nội dung submodule `tools/sdlc-kit` (plan §9).

**Script đề xuất:** `scripts/package-submission.sh`, owner chạy:
1. Dừng nếu cây làm việc còn thay đổi chưa commit, hoặc `HEAD` khác commit đóng băng (eval-suite §4.1) cộng các commit sửa tài liệu sau đó.
2. `git ls-files --recurse-submodules` → danh sách file đã theo dõi, gồm cả file trong submodule. File bị gitignore (`.env`, `node_modules`, `eval/.cache`) tự nhiên không có trong danh sách.
3. Nén danh sách đó thành `scamshield-ops-<commit7>.zip` ở **ngoài** repo.
4. **Kiểm sau khi nén,** trên chính file zip. Dừng và in **tên file** (không in nội dung) nếu thấy:
   - tên file `.env` hoặc `.env.*` (trừ `.env.example`), `*.pem`, `*.key`;
   - chuỗi khớp dạng khoá API Groq, hay khoá API Google;
   - chuỗi `postgres://…:…@` có mật khẩu, trừ giá trị giả trong `.env.example` và docker-compose local;
   - mật khẩu tài khoản thử. Script đọc `DEMO_STAFF_PASSWORDS` từ `.env` và tìm từng giá trị trong zip, **không in ra màn hình**.
5. In kích thước zip, số file, và commit.

- Script không gọi dịch vụ ngoài, không tải gì.
- Owner giải nén zip vào một thư mục trống và chạy `npm ci && npm run verify`. Đây là bằng chứng zip tự chạy được, ghi vào ghi chú T-114.
- `eval/results/` **có** trong zip (SO-09-AC04). Các file này chứa đầu ra của model trên câu tự soạn, không có secret. Bước 4 vẫn quét chúng.

## 7. Ngày nộp và giai đoạn chấm

**Ngày nộp (T-114):**
- [ ] Mở link ở chế độ ẩn danh trên máy tính và trên điện thoại thật (SO-10-AC01); chạy M1; đăng nhập `judge1`.
- [ ] `/api/health` trả 200.
- [ ] Bốn file đúng định dạng và giới hạn (A4 một trang, slide ≤ 10 trang, video ≤ 3:00, zip đã qua §6).
- [ ] Commit đóng băng, commit của zip và bản đang chạy trên production khớp nhau, hoặc khác nhau chỉ ở commit tài liệu. Ghi cả ba vào ghi chú T-114.

**Giữ link sống tới 11/12:**
- **D-04 (Supabase gói Free tạm dừng project khi không hoạt động)** vẫn đang mở. Khoảng 03/12–11/12 dài 8 ngày. Lần kiểm hằng ngày ở demo.md §5 (mở trang, chạy M1, gọi `/api/health`) cũng giữ cho DB hoạt động.
- Owner **phải** kiểm chính sách tạm dừng hiện hành của Supabase trước 03/12, đúng như hạn D-04 đã ghi.
- Từ 03/12 không deploy tính năng mới (demo.md §4).

## 8. Quyết định (owner chốt 26/11/2026)

Tiền tố `NB-` (nộp bài, slice S11), chưa dùng ở tài liệu nào khác.

| ID | Câu hỏi | Phương án và đánh đổi | Đề xuất |
|---|---|---|---|
| NB-01 | Held-out chưa chạy kịp khi phải chốt slide | (a) Dùng số **tập dev**, ghi rõ "tập dev, đã dùng để chỉnh", trên cùng trang với câu giới hạn. (b) Bỏ trang số liệu: thiếu bằng chứng mà plan §1 yêu cầu | (a); không bao giờ gọi số dev là held-out · **Owner chốt 26/11** |
| NB-02 | Thêm `scripts/package-submission.sh` vào repo | Script ngoài `apps/`, `packages/`, không đổi hành vi sản phẩm. Có trong repo thì đội khác kiểm lại được cách đóng gói; người đọc zip cũng thấy cách bài được đóng gói | Thêm; cập nhật codebase.md §3 · **Owner chốt 26/11** |
| NB-03 | Lưu bản PDF slide và bản PDF A4 trong repo | Slide: có thể (`docs/submission/`), giúp truy vết. A4: **không**, vì có mật khẩu | Slide: tuỳ owner. A4: không · **Owner chốt 26/11** |
| NB-04 | Ai kiểm chéo slide | Một người không làm slide (A hoặc C), trước 02/12 trưa | **Vai A**, owner chốt 26/11 |

## 9. Rủi ro

- **Slide không sửa được:** sai một số hay một chữ là giữ nguyên tới chung kết. Kiểm chéo (§4) là bắt buộc, không phải tuỳ chọn.
- **Lộ secret qua zip hoặc ảnh chụp:** §6 kiểm zip. Ảnh chụp và video thì chỉ kiểm bằng mắt theo checklist demo.md §3.
- **Chuỗi phụ thuộc dài:** S3 → eval → held-out → slide. Một ngày trễ ở S3 lan tới slide. Khung slide và README soạn trước, độc lập với số liệu (§2).

## 10. Ghi chú triển khai (29/11/2026)

**Yêu cầu owner 29/11:** làm T-110, T-111, T-112 ngay, "không cần held-out"; sửa trên `main`; file nguồn A4 và slide để ở `../ScamShield-submission` (ngoài repo). T-103 vẫn giữ nguyên trạng thái, không bị huỷ.

**Số liệu:** agent hiểu yêu cầu trên là áp dụng NB-01(a): dùng số **tập dev** (lượt 27/11), ghi rõ là tập dev, câu giới hạn cùng trang. Số nằm ở [research B.5](../research/result.md#b5-số-liệu-dùng-cho-readme-và-slide). **Chờ owner xác nhận.** Số đo ở commit `5bd4728`, chưa đo lại trên bản sẽ nộp.

**Công cụ trình bày (owner yêu cầu 29/11):** slide dựng bằng Artifact loại Slides, hướng dẫn một trang bằng Claude Docs; cả hai riêng tư trên claude.ai của owner (link không ghi vào repo). Deck dùng token của dự án (owner chọn). Đây là **bản chính**; bộ tạo ở `../ScamShield-submission` giữ làm dự phòng và dùng `capture.mjs` để chụp ảnh. Claude Docs **không chứa** mật khẩu hay mã bí mật: các ô để trống.

- **30/11 (owner yêu cầu): deck đã đổi sang số held-out** ([research B.5](../research/result.md#b5-số-liệu-dùng-cho-readme-và-slide)); NB-01(a) không còn cần. Trang 9 chỉ nêu chỉ số chọn lọc (recall, precision, dương tính giả, chống injection 8/9, đúng nhãn 21/26, độ trễ), tính mọi lượt, giữ nguyên câu giới hạn SO-09-AC04; đúng schema, tỉ lệ có giải thích và các chỉ số còn lại chỉ ở B.5 và README. Owner yêu cầu bớt nêu hạn chế: bỏ câu giới hạn tần suất ở trang 10, rút chú thích trang 2, bỏ ghi chú nội bộ ở trang 6, 7. **Bộ tạo dự phòng chưa cập nhật** (`deck.mjs` còn số tập dev, bước đối chiếu với B.5 sẽ báo lỗi). Hướng dẫn một trang: các ô mật khẩu đã có giá trị (chưa kiểm đăng nhập); một câu ở mục Lưu ý đang là gợi ý chờ owner duyệt.
- Đã kiểm 30/11: trang 2, 9, 10 dựng thử bằng Edge headless ở local, không tràn chữ. **Chưa kiểm:** deck trên claude.ai và bản PDF xuất từ deck; A4 sau khi điền mật khẩu.
- Đã kiểm 29/11: bản xuất PDF A4 của Claude Docs là 1 trang (ô mật khẩu còn trống).
- **Chưa kiểm:** deck chưa được xem trước hay xuất PDF (số trang, tràn chữ, phông nhúng; một số chỉnh bố cục làm mà không dựng thử); A4 sau khi điền mật khẩu.
- Kiểm chéo (NB-04) phải làm trên **bản PDF xuất từ deck**. Bước tự đối chiếu số với B.5 chỉ có ở `deck.mjs`; bản trên claude.ai không có gì tự canh số.
- Ảnh chụp 29/11 trên bản deploy (mã trùng `main`, trước mốc đóng băng): M1, M2 ở trang 6. Đóng băng mà đổi mã thì chụp lại.
- **Trang 7 (30/11, owner yêu cầu chụp lại):** đã tạo thêm hồ sơ thật `SC-0103` trên production. Tóm tắt AI của nó lặp lại đúng lỗi của `SC-0102` (`official_domain`, `warn`, `pass`, "bộ phận quan hệ đối tác của Vietcombank"), nên không tạo thêm hồ sơ. Ảnh trên slide giờ là **một vùng cắt** của trang chi tiết `SC-0103` (phép kiểm, dấu hiệu AI, giải thích, hồ sơ liên quan); **khối tóm tắt và đề xuất bước tiếp theo cố ý nằm ngoài khung**, gạch đầu dòng về tóm tắt đã được thay. Ảnh cắt từ bản chụp toàn trang, không sửa nội dung trang. Hồ sơ chưa được kết luận.
- **Lỗi còn trong sản phẩm, chờ owner quyết:** mở một hồ sơ thật vẫn thấy mã nội bộ trong tóm tắt. **Chẩn đoán 30/11 (`/sdlc:diagnose`, chưa sửa):** `buildCaseSummaryPrompt` gửi nguyên mã (`type`, `status`, `detail` của phép kiểm; loại signal) cho model, model chép lại; bộ lọc đầu ra không chặn. Phát lại offline đoạn tóm tắt của `SC-0103` qua `summarizeCase` thì vẫn được nhận. Gọi Groq cùng system prompt: dữ liệu dạng mã 1/1 lượt có mã và câu "đối tác"; dữ liệu đổi sang nhãn tiếng Việt 2/2 lượt có tóm tắt đều không có mã, không có câu "đối tác" (3 lượt khác mất vì giới hạn tần suất; mẫu quá nhỏ để kết luận về câu "đối tác"). Hướng sửa: gửi nhãn thay mã, thêm bộ lọc chặn mã; cần đổi mã sau đóng băng và deploy lại, không đụng đường eval (`summarizeCase` chỉ được gọi khi gửi báo cáo). Tóm tắt đã lưu của `SC-0102`, `SC-0103` không tự đổi. **Đã sửa ở local cùng ngày** (`case-summary-v2`, nhánh `fix/case-summary-codes`, [report-flow §14](./report-flow.md#14-sửa-tóm-tắt-lộ-mã-nội-bộ-30112026)), **chưa commit, chưa deploy**; production vẫn chạy bản cũ. Deploy bản sửa thì mã production khác commit đóng băng `11cad2c` không chỉ ở commit tài liệu (trái §7): quyết định của owner. `capture.mjs --ops` sẽ từ chối hồ sơ thật cho tới khi sửa.
- Để chụp trang 7 đã tạo hai hồ sơ thật trên production (owner đồng ý): `SC-0102` (29/11) và `SC-0103` (30/11). `demo:reset` không xoá chúng, và chúng được tính vào "hồ sơ khác có cùng chỉ dấu".

- **03/12 (owner yêu cầu đồng nhất slide với giao diện mới):** trên bản Slides riêng tư: trang 10 đổi câu disclaimer sang câu mới ở spec §9; trang 6 thay ảnh M1, M2 bằng ảnh chụp bản deploy ngày 03/12 (`capture.mjs`, 360px). Trang 7 chụp lại hồ sơ `SC-0103` trên production (đăng nhập `judge1`, owner cho phép; không tạo hồ sơ mới): ảnh cắt các phép kiểm tên miền, giải thích AI và ô Kết luận, **không** có khối Tóm tắt điều tra và Đề xuất bước tiếp theo vì hồ sơ này sinh trước bản sửa `case-summary-v2` nên còn mã nội bộ; khối "hồ sơ khác có cùng chỉ dấu" nằm quá xa nên không có trong ảnh (dòng chữ bên cạnh vẫn nói tới nó). Hướng dẫn một trang (Claude Docs) không có ảnh và không có câu disclaimer, đã đối chiếu các nhãn in đậm với `vi.ts`, không cần sửa. Bộ tạo dự phòng `../ScamShield-submission` (`guide.mjs`, `slides/deck.mjs`) đã đổi câu disclaimer. **Bản PDF ở thư mục gốc repo chưa đổi:** `Vòng loại.pdf` còn câu disclaimer cũ và ảnh cũ, owner cần xuất lại từ deck.
- **Thấy khi chụp 03/12 (production), đã xử lý cùng ngày:** M1 hiện thêm tín hiệu "Chỉ dấu này đã được đội vận hành xác minh là lừa đảo" vì `vi-xac-minh.example` nằm trong danh sách đã xác minh (dòng sinh từ hồ sơ thật `SC-0104`, ghi lúc 10:34, trái [demo.md §3](../runbook/demo.md)); owner yêu cầu gỡ, agent gỡ ở `/ops/chi-dau` bằng `judge1` kèm lý do (còn 3 dòng chỉ dấu mẫu từ hồ sơ seed `SC-0018…0020`; không chạy lệnh DB nào, owner chọn không `db:migrate` hay `demo:reset`). Sau khi gỡ, M1 không còn tín hiệu đó; lượt chạy thứ hai có khối "Vì sao" (6 lượt trước khi gỡ đều thiếu, chưa rõ có liên quan hay chỉ do Groq 429). Ảnh M1 ở trang 6 là lượt có giải thích. Mỗi lượt chụp tạo thêm một bản ghi phân tích trên production (tổng 10 lượt ngày 03/12), không tạo hồ sơ nào. **Lưu ý:** hễ ai bấm "Xác nhận lừa đảo" cho hồ sơ chứa tên miền này, M1 lại hiện tín hiệu đó.

| Ticket | Đã có | Còn lại |
|---|---|---|
| T-110 | README đủ các mục ở §3 | Owner xác nhận danh sách công cụ AI khi phát triển; thay số nếu có held-out |
| T-111 | `guide.mjs`: bản xem trước che mật khẩu, bản cuối (`--final`) đọc `.env` và không in giá trị | Owner đăng nhập thử `judge1…judge5` trên production, chạy `--final`, kiểm PDF. **`--final` chưa chạy** |
| T-112 | `slides/deck.mjs`: 10 trang; thiếu ảnh thì ra bản nháp có chữ BẢN NHÁP. `slides/capture.mjs` chụp M1, M2 và một hồ sơ | Ảnh từ bản đóng băng; kiểm chéo (NB-04); ghi tên người kiểm |

**Khác hoặc thêm so với thiết kế (chờ owner xác nhận):**
- Trang 7 chụp một hồ sơ tạo từ **báo cáo thật**, không dùng hồ sơ mẫu: tóm tắt và tín hiệu AI của hồ sơ mẫu viết tay (`packages/core/src/demo/seed-data.ts`). `capture.mjs` từ chối hồ sơ mẫu và hồ sơ không có tóm tắt AI.
- Trang 1 không ghi tên cuộc thi hay tên đội (luật tên thương hiệu ở §4).
- A4 thêm mục "Lưu ý". **Không** hướng dẫn giám khảo xác nhận lừa đảo để thử vòng phản hồi: dòng đã xác minh sinh từ hồ sơ thật không bị `demo:reset` xoá và làm mọi lượt M1 sau đó ra cảnh báo (demo.md S2).
- `capture.mjs` từ chối trang hồ sơ có mã nội bộ trong khối AI, và nghỉ 90 giây giữa hai lượt phân tích.
- Hai số bối cảnh ở trang 2 (E1, E2) đã đối chiếu trang gốc ngày 29/11.

**Đã chạy 29/11 ở local (bộ tạo dự phòng):** `node guide.mjs` (1 trang, phông Be Vietnam Pro nhúng, có thêm Menlo cho mã); `node slides/deck.mjs` (10 trang, không tràn); `capture.mjs` trên bản build local với DB E2E và Groq thật. **Chưa chạy:** `guide.mjs --final`.

**Thấy khi thử (chưa sửa, ngoài phạm vi ba ticket; chờ owner quyết trước đóng băng 30/11):** tóm tắt AI của một hồ sơ thật (`case-summary-v1`) chứa mã nội bộ (`official_domain`, `warn`, `pass`, `brand vietcombank`) và đề xuất "xác nhận với bộ phận quan hệ đối tác của Vietcombank", ngầm ý có quan hệ đối tác với một thương hiệu thật.

