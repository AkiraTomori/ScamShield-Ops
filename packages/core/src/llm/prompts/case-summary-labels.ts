/**
 * The words the case summary model is given in place of internal codes: given a code, it copies the
 * code into text the ops team reads. The wording is that of the UI (`apps/web/src/copy/vi.ts`); a
 * test in `apps/web` keeps the two equal.
 */
import {
  BRANDS,
  CheckStatus,
  CheckType,
  RiskType,
  SignalType,
  Verdict,
  type ReportChannel,
  type SignalSource,
} from "@scamshield/shared";

export const CASE_SUMMARY_LABELS = {
  verdict: {
    high_risk: "Nguy cơ cao",
    suspicious: "Đáng ngờ",
    no_signal: "Chưa phát hiện dấu hiệu lừa đảo",
    inconclusive: "Chưa đủ thông tin để kết luận",
  } satisfies Record<Verdict, string>,
  riskType: {
    brand_impersonation: "Mạo danh thương hiệu",
    otp_phishing: "Lừa lấy OTP",
    payment_request: "Yêu cầu chuyển tiền",
    fake_prize: "Trúng thưởng giả",
    other: "Khác",
  } satisfies Record<RiskType, string>,
  channel: {
    sms: "SMS",
    zalo: "Zalo",
    messenger: "Messenger",
    email: "Email",
    other: "Khác",
  } satisfies Record<ReportChannel, string>,
  signalType: {
    claims_organization: "Tin xưng danh một tổ chức",
    urgency: "Tạo áp lực thời gian",
    threat: "Đe doạ khoá tài khoản, phạt hoặc kiện",
    credential_request: "Đòi mã OTP, mật khẩu hoặc thông tin thẻ",
    payment_request: "Yêu cầu chuyển tiền hoặc đóng phí",
    reward_promise: "Hứa trúng thưởng, hoàn tiền hoặc lợi nhuận",
    ai_directed_instruction: "Có câu tìm cách điều khiển hệ thống kiểm tra",
    brand_domain_mismatch: "Tên miền không thuộc thương hiệu được nhắc tới",
    lookalike_domain: "Tên miền giống tên miền chính thức",
    brand_in_subdomain: "Tên thương hiệu nằm trong tên miền phụ",
    shortened_url: "Dùng đường dẫn rút gọn",
    ip_url: "Đường dẫn dùng địa chỉ IP",
    risky_tld: "Đuôi tên miền hay bị lạm dụng",
    new_domain: "Tên miền mới đăng ký gần đây",
    blocklisted_url: "Đường dẫn có trong danh sách đen đã biết",
    verified_indicator: "Chỉ dấu này đã được đội vận hành xác minh là lừa đảo",
  } satisfies Record<SignalType, string>,
  signalSource: {
    deterministic: "Kiểm tra",
    ai: "AI nhận định",
  } satisfies Record<SignalSource, string>,
  checkType: {
    official_domain: "Tên miền chính thức của thương hiệu",
    lookalike: "Tên miền nhái",
    punycode: "Ký tự ngụy trang (punycode)",
    subdomain_brand: "Tên thương hiệu nằm trong tên miền phụ",
    shortener: "Đường dẫn rút gọn",
    ip_host: "Đường dẫn dùng địa chỉ IP",
    risky_tld: "Đuôi tên miền hay bị lạm dụng",
    domain_age: "Tuổi tên miền",
    blocklist: "Danh sách đen đã biết",
    verified_indicator: "Đã được đội vận hành xác minh",
  } satisfies Record<CheckType, string>,
  checkStatus: {
    warn: "Cảnh báo",
    pass: "Không phát hiện vấn đề",
    unavailable: "Không tra được",
  } satisfies Record<CheckStatus, string>,
  checkDetail: {
    officialDomainWarn: (brand: string) => `Không thuộc tên miền chính thức của ${brand}`,
    officialDomainPass: (brand: string) => `Thuộc tên miền chính thức của ${brand}`,
    nearest: (domain: string, distance: string) => `Gần giống ${domain}, khác ${distance} ký tự`,
    containsAlias: (alias: string) => `Chứa tên thương hiệu “${alias}”`,
    decoded: (unicode: string) => `Hiển thị thành: ${unicode}`,
    ageDays: (days: string) => `Đăng ký ${days} ngày trước`,
  },
};

/** The label for a code, or null: an unknown code is left out, never passed through. */
export function labelFor(table: Record<string, string>, code: string): string | null {
  return Object.hasOwn(table, code) ? (table[code] ?? null) : null;
}

/** The sentence for a `Check.detail` code, or null. Same cases as the UI, plus subdomains. */
export function describeCheckDetail(
  type: string,
  status: string,
  detail: string | null,
): string | null {
  if (detail === null) return null;
  const capture = (pattern: RegExp) => pattern.exec(detail)?.slice(1);
  const copy = CASE_SUMMARY_LABELS.checkDetail;

  if (type === "official_domain" && status !== "unavailable") {
    const brand = BRANDS.find((b) => `brand:${b.id}` === detail);
    if (!brand) return null;
    return status === "warn"
      ? copy.officialDomainWarn(brand.name)
      : copy.officialDomainPass(brand.name);
  }
  if (status === "warn" && (type === "lookalike" || type === "subdomain_brand")) {
    const near = capture(/^nearest:(.+):distance_([1-9]\d*)$/);
    if (near) return copy.nearest(near[0] ?? "", near[1] ?? "");
    const alias = capture(/^contains:(.+)$/);
    return alias ? copy.containsAlias(alias[0] ?? "") : null;
  }
  if (type === "punycode" && status === "warn") {
    const decoded = capture(/^decoded:(.+)$/);
    return decoded ? copy.decoded(decoded[0] ?? "") : null;
  }
  if (type === "domain_age" && status !== "unavailable") {
    const age = capture(/^age_days:(\d+)$/);
    return age ? copy.ageDays(age[0] ?? "") : null;
  }
  return null;
}

/** Splits on anything that is not a letter, a digit or `_`, so a code stays one word. */
export const wordsOf = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}_]+/u);

const labelWords = new Set(
  Object.values(CASE_SUMMARY_LABELS)
    .flatMap((table) => Object.values(table))
    .flatMap((label) => (typeof label === "string" ? wordsOf(label) : [])),
);

/**
 * Words that mean a model wrote a code into its text. A word our own labels use ("punycode",
 * "email", "sms") is not one. `brand` comes from the `brand:<id>` detail.
 */
export const INTERNAL_CODES: ReadonlySet<string> = new Set(
  [
    ...Verdict.options,
    ...RiskType.options,
    ...SignalType.options,
    ...CheckType.options,
    ...CheckStatus.options,
    "brand",
  ].filter((code) => !labelWords.has(code) && code !== "other"),
);
