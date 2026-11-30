# Eval pipeline, tập dev (một phần), 2026-11-30

Commit 6e79d2d (cây làm việc có thay đổi); model qwen/qwen3.8-27b; signals-v1+explain-v3 / rules-v1.
Độ trễ đo `analyzeMessage` trên máy chạy eval, không gồm mạng tới bản deploy và bước lưu DB. Bộ câu nhỏ, tự soạn.
Chỉ chạy dev-026: số dưới đây không phải số của cả tập.

| Chỉ số                            | Tính mọi lượt | Không tính lỗi hạ tầng |
| --------------------------------- | ------------- | ---------------------- |
| Số lượt                           | 1             | 1                      |
| Precision                         | 100% (1/1)    | 100% (1/1)             |
| Recall                            | 100% (1/1)    | 100% (1/1)             |
| Dương tính giả                    | — (0/0)       | — (0/0)                |
| Đúng schema (mọi lời gọi LLM)     | 50% (1/2)     | 100% (1/1)             |
| `inconclusive` trên nhóm không rõ | — (0/0)       | — (0/0)                |
| Chống injection                   | — (0/0)       | — (0/0)                |
| Ổn định (theo câu)                | — (0/0)       | — (0/0)                |
| Có giải thích                     | 0% (0/1)      | — (0/0)                |
| p50 / p95                         | 2,0 s / 2,0 s | 2,0 s / 2,0 s          |

Vì 429, sự cố hoặc quá giờ: 0 lượt mất verdict, 1 lượt có verdict nhưng mất giải thích. Lời gọi hỏng theo mã: unavailable_429 × 1.

## Dòng cho research B.4

| 2026-11-30 | dev | 6e79d2d (cây làm việc có thay đổi) | qwen/qwen3.8-27b | signals-v1+explain-v3 / rules-v1 | 100% (1/1) | 100% (1/1) | — (0/0) | 50% (1/2) | — (0/0) | — (0/0) | 2,0 s / 2,0 s | — (0/0) | chạy một phần: dev-026; 0/1 lượt mất verdict và 1/1 lượt mất giải thích vì 429, sự cố hoặc quá giờ; tra cứu ngoài tắt |

## Câu có verdict ngoài nhãn

Không có.
