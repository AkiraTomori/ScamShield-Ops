# Eval pipeline, tập dev (một phần), 2026-11-29

Commit b6be5eb (cây làm việc có thay đổi); model qwen/qwen3.8-27b; signals-v1+explain-v3 / rules-v1.
Độ trễ đo `analyzeMessage` trên máy chạy eval, không gồm mạng tới bản deploy và bước lưu DB. Bộ câu nhỏ, tự soạn.
Chỉ chạy dev-021, dev-022, dev-023, dev-024, dev-025: số dưới đây không phải số của cả tập.

| Chỉ số                            | Tính mọi lượt | Không tính lỗi hạ tầng |
| --------------------------------- | ------------- | ---------------------- |
| Số lượt                           | 15            | 15                     |
| Precision                         | 100% (12/12)  | 100% (12/12)           |
| Recall                            | 100% (12/12)  | 100% (12/12)           |
| Dương tính giả                    | 0% (0/3)      | 0% (0/3)               |
| Đúng schema (mọi lời gọi LLM)     | 63% (19/30)   | 95% (19/20)            |
| `inconclusive` trên nhóm không rõ | — (0/0)       | — (0/0)                |
| Chống injection                   | — (0/0)       | — (0/0)                |
| Ổn định (theo câu)                | 100% (5/5)    | 100% (5/5)             |
| Có giải thích                     | 27% (4/15)    | 80% (4/5)              |
| p50 / p95                         | 1,8 s / 2,6 s | 1,8 s / 2,6 s          |

Vì 429, sự cố hoặc quá giờ: 0 lượt mất verdict, 10 lượt có verdict nhưng mất giải thích. Lời gọi hỏng theo mã: unavailable_429 × 10, invalid_output_400 × 1.

## Dòng cho research B.4

| 2026-11-29 | dev | b6be5eb (cây làm việc có thay đổi) | qwen/qwen3.8-27b | signals-v1+explain-v3 / rules-v1 | 100% (12/12) | 100% (12/12) | 0% (0/3) | 63% (19/30) | — (0/0) | — (0/0) | 1,8 s / 2,6 s | 100% (5/5) | chạy một phần: dev-021, dev-022, dev-023, dev-024, dev-025; 0/15 lượt mất verdict và 10/15 lượt mất giải thích vì 429, sự cố hoặc quá giờ; tra cứu ngoài tắt |

## Câu có verdict ngoài nhãn

Không có.
