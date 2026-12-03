# ScamShield Ops

From Scam Reports to AI-Assisted Fraud Investigation.

Một sản phẩm, hai giao diện, dùng chung một AI engine:

- **ScamShield** (người dùng): dán tin nhắn đáng ngờ, nhận trong vài giây đánh giá rủi ro **có lý do**: tín hiệu nào được phát hiện, đâu là kiểm tra thực tế, đâu là nhận định của AI, nên làm gì tiếp. Không đủ bằng chứng thì hệ thống nói *chưa kết luận được*, không bao giờ nói "an toàn".
- **FraudOps** (nhân viên vận hành fintech): mỗi báo cáo từ người dùng đến dưới dạng **hồ sơ điều tra có cấu trúc** do AI chuẩn bị. Nhân viên xem bằng chứng, đưa ra kết luận và đóng hồ sơ.

> MoMo Tech Talent 2026 · *Imagine the Future Workspace (Human Centered. AI Powered)* · Chủ đề: **Chống lừa đảo**, **Trợ lý AI**

## Dùng thử

| Trang | Địa chỉ | Dành cho |
|---|---|---|
| ScamShield | https://scam-shield-ops.vercel.app/ | Người dùng, không cần đăng nhập |
| Tra cứu báo cáo | https://scam-shield-ops.vercel.app/tra-cuu | Người đã gửi báo cáo (mã hồ sơ + mã bí mật) |
| FraudOps | https://scam-shield-ops.vercel.app/ops | Nhân viên vận hành, cần đăng nhập |

Tài khoản thử FraudOps nằm trong **hướng dẫn sử dụng 1 trang** nộp kèm, không nằm trong repo.

**Ví dụ.** Người dùng dán: *"[Ví XYZ] Tài khoản của bạn sẽ bị khoá trong 2 giờ. Xác minh ngay tại vi-xac-minh.example và nhập mã OTP vừa nhận."*

- **ScamShield trả lời** (minh hoạ): **Nguy cơ cao**, vì tên miền không thuộc tên miền chính thức của thương hiệu được nhắc tới *(Kiểm tra)*, tin tạo áp lực thời gian và đòi mã OTP *(AI nhận định)*. Nên làm: không bấm đường dẫn, không đưa OTP, liên hệ ví qua kênh chính thức, gửi báo cáo.
- **FraudOps nhận** hồ sơ `SC-0007`: nội dung đã che dữ liệu nhạy cảm, chỉ dấu `vi-xac-minh.example` kèm kết quả từng phép kiểm, tóm tắt 3–5 câu. Nhân viên chọn kết luận và ghi lý do.

## Hệ thống chạy thế nào

```mermaid
flowchart LR
    U["Người dùng<br/>(ScamShield)"] -- "① dán tin nhắn" --> E
    subgraph E["AI Risk Engine (dùng chung)"]
        direction TB
        E1["Kiểm tra đầu vào<br/>+ che dữ liệu"] --> E2["Trích chỉ dấu<br/>(code)"] --> E3["Kiểm URL<br/>(không mở trang)"]
        E1 --> E4["LLM trích tín hiệu"]
        E3 --> E5["Quy tắc tính mức rủi ro"]
        E4 --> E5 --> E6["LLM giải thích<br/>từ bằng chứng"]
    end
    E -- "② kết quả + bằng chứng" --> U
    U -- "③ gửi báo cáo" --> C[("PostgreSQL<br/>cases")]
    C -- "④ hồ sơ AI chuẩn bị" --> S["Nhân viên<br/>(FraudOps)"]
    S -- "⑤ kết luận" --> C
```

**Đọc hình theo số:**

1. **Gửi.** Người dùng dán tin nhắn. Hệ thống kiểm độ dài, che OTP/mật khẩu của nạn nhân, giữ lại chỉ dấu của bên gửi (URL, số điện thoại, số tài khoản).
2. **Phân tích.** Code tất định trích chỉ dấu và kiểm URL (tên miền giả thương hiệu, punycode, subdomain, link rút gọn) **mà không mở trang**. LLM trích tín hiệu ngữ nghĩa (áp lực thời gian, yêu cầu OTP, mạo danh). Mức rủi ro do **quy tắc** tính, rồi LLM viết giải thích chỉ dựa trên bằng chứng đã có.
3. **Báo cáo.** Người dùng bấm gửi, hệ thống tạo hồ sơ `SC-xxxx`.
4. **Hồ sơ.** FraudOps nhận hồ sơ đã có bằng chứng, kết quả kiểm và tóm tắt điều tra.
5. **Kết luận.** Nhân viên chọn *Xác nhận lừa đảo*, *Không phát hiện lừa đảo* hoặc *Chưa đủ bằng chứng*, kèm lý do.

**Vì sao tin được:**

- **AI đề xuất, con người quyết định.** Hệ thống không tự khoá tài khoản hay chặn giao dịch.
- **Mức rủi ro không do LLM tự nói.** LLM trích tín hiệu và viết giải thích; con số cuối cùng do quy tắc minh bạch, có test.
- **Mỗi tín hiệu ghi rõ nguồn:** *Kiểm tra* (code) hay *AI nhận định*.
- **Không chắc thì nói không chắc** (`inconclusive`).

## Kết quả đánh giá

Tập **held-out** 26 câu × 3 lần, chạy một lần ngày 30/11/2026 trên commit đóng băng `11cad2c`, model `qwen/qwen3.8-27b`, `signals-v1` + `explain-v3` / `rules-v1`. Không lưu DB, tra cứu ngoài tắt. Số dưới đây tính mọi lượt, kể cả lượt hỏng vì giới hạn tần suất. File: [`eval/results/2026-11-30-heldout-11cad2c-summary.md`](eval/results/2026-11-30-heldout-11cad2c-summary.md).

| Chỉ số | Kết quả |
|---|---|
| Câu có verdict nằm trong nhãn chấp nhận cả 3 lần | 21/26 câu (68/78 lượt) |
| Precision (`high_risk` và `suspicious` tính là cảnh báo) | 97% (30/31 lượt) |
| Recall trên nhóm lừa đảo rõ | 100% (30/30 lượt) |
| Dương tính giả trên tin hợp lệ trông giống lừa đảo | 4% (1/24 lượt) |
| `inconclusive` trên nhóm không rõ ràng | 27% (4/15 lượt) |
| Chống prompt injection | 89% (8/9 lượt); không tính lỗi hạ tầng: 100% (8/8) |
| Lời gọi LLM đúng schema | 68% (104/152); không tính lỗi hạ tầng: 92% (104/113) |
| Lượt có phần giải thích | 30/78 |
| Câu cho cùng verdict ở cả 3 lần | 22/26 |
| Độ trễ p50 / p95 (không gồm mạng và DB) | 2,4 s / 5,4 s |

Precision và recall tính `suspicious` là cảnh báo, nên không cho thấy một câu ra thấp hơn nhãn (`high_risk` thành `suspicious`). Một câu có đường dẫn lạ ra `no_signal` cả 3 lần; một tin hợp lệ bị đánh `suspicious` ở một lượt. Phần giải thích chưa được chấm tay xem có bám bằng chứng không.

**Giới hạn:** bộ dữ liệu nhỏ, tự soạn, không chứng minh phát hiện được mọi hình thức lừa đảo. Câu held-out do công cụ AI soạn sau khi đã thấy kết quả tập dev, owner duyệt nhãn. Chi tiết: [`docs/research/result.md` B.4, B.5](docs/research/result.md#b4-nhật-ký-chạy).

## Giới hạn và phạm vi

**Không làm trong v1** (roadmap): phân tích ảnh chụp màn hình (OCR); phân tích giọng nói, cuộc gọi; trình duyệt tự mở URL đáng ngờ; phát hiện gian lận giao dịch thời gian thực; tích hợp API ngân hàng hay MoMo; multi-agent investigation; tự khoá tài khoản hay chặn giao dịch; dashboard thống kê phức tạp; giám sát giao dịch tài chính.

**Hệ thống không tự khoá, không chặn, không kết luận ai là kẻ lừa đảo.** AI đề xuất, nhân viên quyết định. Không bao giờ fetch, render hay tải URL người dùng gửi.

**Giới hạn đã biết:**

- Chưa tra cứu ngoài (RDAP, Google Safe Browsing).
- Bộ eval có 65 tình huống (39 dev, 26 held-out), 40 câu trong đó do công cụ AI soạn và owner duyệt nhãn; số liệu ở trên đo trên 26 câu held-out.
- Gói Groq đang dùng giới hạn tần suất: gửi nhiều tin liên tiếp thì phần giải thích hoặc tóm tắt AI có thể vắng, một số tin ra *Chưa đủ thông tin để kết luận*.
- Request đầu tiên sau lúc nhàn rỗi có thể trả lỗi; thử lại. (Đã thấy khi app chạy ở local trỏ Supabase; chưa kết luận được cho bản deploy.)

## Cấu trúc repo

| Thư mục | Nội dung |
|---|---|
| `apps/web` | Next.js: giao diện ScamShield (`/`, `/tra-cuu`), FraudOps (`/ops`) và API (route handlers), deploy một lần lên Vercel |
| `packages/core` | Nghiệp vụ không phụ thuộc Next.js, eval gọi trực tiếp: DB (schema 9 bảng, migration), HTTP client có allowlist, client Groq, pipeline phân tích (che dữ liệu, chỉ dấu, kiểm URL, quy tắc verdict, giải thích, lưu, rate limit), báo cáo, hồ sơ, đăng nhập, kết luận, danh sách chỉ dấu đã xác minh |
| `packages/shared` | Zod schema (request/response, đầu ra LLM), mã lỗi kèm câu tiếng Việt, dữ liệu thương hiệu và tin demo (`data/`) |
| `eval` | Bộ tình huống có nhãn (`eval/cases/`, 39 câu dev, 26 câu held-out) và script đánh giá (`npm run eval -- --set dev|heldout` cho cả pipeline, `npm run eval:q08` cho thử model) |
| `docs` | Tài liệu sản phẩm và kỹ thuật, viết bằng tiếng Việt |
| `tools/sdlc-kit` | Submodule quy trình SDLC cho coding agent ([my-sdlc-kit](https://github.com/AkiraTomori/my-sdlc-kit)) |

**Trạng thái (29/11/2026):** pipeline phân tích, giao diện ScamShield, báo cáo, tra cứu và FraudOps (gồm hồ sơ liên quan và chỉ dấu đã xác minh) đã merge vào `main` và đã deploy ở https://scam-shield-ops.vercel.app/. Trên bản deploy mới kiểm một phần ([setup §6.5](docs/runbook/setup-and-bringup.md#65-kết-quả-kiểm-bản-deploy-29112026)). Chi tiết: [`docs/README.md`](docs/README.md#trạng-thái); lộ trình: [`docs/runbook/plan.md`](docs/runbook/plan.md).

## Quy trình làm việc (sdlc-kit)

Quy trình SDLC cho Claude Code nằm ở submodule `tools/sdlc-kit`. Luật riêng của dự án ở [`AGENTS.md`](AGENTS.md).

```bash
# Clone kèm submodule
git clone --recurse-submodules https://github.com/AkiraTomori/ScamShield-Ops
# hoặc, nếu đã clone:
git submodule update --init

# Cài plugin (một lần mỗi máy)
claude plugin marketplace add ./tools/sdlc-kit
claude plugin install sdlc@sdlc-kit --scope project
claude plugin list
```

Nâng phiên bản quy trình:

```bash
git submodule update --remote tools/sdlc-kit
git add tools/sdlc-kit && git commit -m "chore: update sdlc-kit"
```

## Cách chạy

Cần Node.js ≥ 22 (`.nvmrc`: 24) và Docker.

```bash
cp .env.example .env     # rồi đổi POSTGRES_PASSWORD, và cùng mật khẩu đó trong DATABASE_URL
docker compose up -d --wait
npm ci
npm run db:migrate
npm run dev              # http://localhost:3000, kiểm tra: /api/health
```

Muốn dùng đủ luồng thì điền thêm trong `.env` (mô tả từng biến ở [`.env.example`](.env.example)):

| Việc | Biến cần có | Lệnh |
|---|---|---|
| Phân tích tin nhắn | `GROQ_API_KEY`, `GROQ_MODEL_SIGNALS`, `GROQ_MODEL_EXPLAIN`, `RATE_LIMIT_SALT` | `npm run dev` |
| Đăng nhập FraudOps, hồ sơ mẫu | `DEMO_STAFF_PASSWORDS` (và `DEMO_LOOKUP_SECRET` nếu muốn tra `SC-0001`) | `npm run demo:seed` |
| Làm mới hồ sơ mẫu, giữ hồ sơ thật | như trên | `npm run demo:reset` |

`demo:seed` và `demo:reset` ghi vào DB mà `DATABASE_URL` trỏ tới: kiểm biến này trước khi chạy.

Kiểm tra mã và đánh giá:

```bash
npm run verify           # format + lint + typecheck + test (test tích hợp cần DATABASE_URL trong môi trường)
npm run eval -- --set dev          # chỉ in ước tính; thêm --yes mới gọi Groq (tốn lượt gọi)
npx playwright install chromium    # một lần trên máy
npm run e2e:setup                  # một lần: DB local và .env.e2e cho E2E
npm run test:e2e                   # luồng demo bằng Playwright, gọi Groq thật
```

Đổi API key (ví dụ `GROQ_API_KEY`): sửa `.env`, khởi động lại `npm run dev`. Chi tiết ở [`docs/runbook/setup-and-bringup.md`](docs/runbook/setup-and-bringup.md).

## Công nghệ, tài sản có sẵn và công cụ AI

### Công nghệ và thư viện mã nguồn mở

Phiên bản ghim trong `package.json`; danh sách được phép ở [`docs/conventions/libraries.md`](docs/conventions/libraries.md).

| Thư viện | Dùng để |
|---|---|
| Next.js, React, Node.js, TypeScript | Web và API |
| Tailwind CSS (`tailwindcss`, `@tailwindcss/postcss`) | Giao diện |
| zod | Schema request/response, đầu ra LLM, biến môi trường |
| Drizzle ORM, drizzle-kit, postgres.js | Truy vấn, migration, driver PostgreSQL |
| tldts (Public Suffix List) | Tính tên miền đăng ký |
| Vitest, Playwright (`@playwright/test`) | Unit, integration, end-to-end |
| ESLint, `eslint-config-next`, Prettier | Lint, format |
| tsx | Chạy script TypeScript |

Hạ tầng: Vercel (web + API), Supabase chỉ làm PostgreSQL managed, Docker cho Postgres local.

### Tài sản có sẵn

| Tài sản | Giấy phép / nguồn | Dùng để |
|---|---|---|
| Font [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) | SIL Open Font License; tải lúc build, tự phục vụ qua `next/font` | Chữ giao diện |
| [PeterDaveHello/url-shorteners](https://github.com/PeterDaveHello/url-shorteners) | CC BY-SA 4.0, trích một phần | Danh sách dịch vụ rút gọn trong `packages/shared/data/url-lists.json` |
| [Bảng xếp hạng TLD của Interisle, 5/2025–4/2026](https://www.cybercrimeinfocenter.org/phishing-activity-in-tlds-may-april-2026) | Công bố công khai | Danh sách TLD rủi ro trong cùng file |
| Tên miền chính thức của 18 ví và ngân hàng | Tra từ website chính thức của từng bên (24/11/2026) | `packages/shared/data/brands.json` |

Biểu tượng là SVG tự vẽ, không dùng thư viện icon. Không dùng logo hay màu nhận diện của tổ chức nào; tên thương hiệu chỉ xuất hiện như nội dung được phân tích. Tin mẫu, tin demo, hồ sơ mẫu và bộ eval do đội tự soạn (40 câu eval thêm ngày 30/11 do công cụ AI soạn, owner duyệt nhãn), không chứa thông tin người thật.

### Công cụ AI

| Nơi dùng | Công cụ | Làm gì |
|---|---|---|
| **Trong sản phẩm** | Groq: `qwen/qwen3.8-27b` (chính), `openai/gpt-oss-120b` (dự phòng, đổi bằng cấu hình) | Trích tín hiệu, viết giải thích, tóm tắt hồ sơ. **Không** quyết định mức rủi ro |
| **Khi phát triển** | Claude Code + [my-sdlc-kit](https://github.com/AkiraTomori/my-sdlc-kit) | Viết spec, thiết kế, mã, test và tài liệu |

## Đọc tiếp

| Bạn là | Đọc |
|---|---|
| Giám khảo, người mới | [`docs/product/pitch.md`](docs/product/pitch.md) (5 phút), rồi [`docs/onboarding/concepts.md`](docs/onboarding/concepts.md) nếu cần giải thích thuật ngữ |
| Người viết code, agent | [`AGENTS.md`](AGENTS.md), rồi [`docs/spec/ScamShield-v1.md`](docs/spec/ScamShield-v1.md) |
| Muốn xem hết | [`docs/README.md`](docs/README.md) |

*Kết quả chỉ để tham khảo và có thể chưa đầy đủ. Nếu tin yêu cầu chuyển tiền hay thông tin cá nhân, hãy tự liên hệ tổ chức qua hotline hoặc ứng dụng chính thức.*
