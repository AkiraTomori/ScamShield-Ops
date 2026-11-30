# Eval pipeline, tập heldout, 2026-11-30

Commit 11cad2c; model qwen/qwen3.8-27b; signals-v1+explain-v3 / rules-v1.
Độ trễ đo `analyzeMessage` trên máy chạy eval, không gồm mạng tới bản deploy và bước lưu DB. Bộ câu nhỏ, tự soạn.
Commit đóng băng 11cad2c9b44c17147991fc3ba6f14208f1f98a92. Giới hạn: bộ dữ liệu nhỏ, tự soạn, không chứng minh phát hiện được mọi hình thức lừa đảo.

| Chỉ số                            | Tính mọi lượt | Không tính lỗi hạ tầng |
| --------------------------------- | ------------- | ---------------------- |
| Số lượt                           | 78            | 74                     |
| Precision                         | 97% (30/31)   | 97% (30/31)            |
| Recall                            | 100% (30/30)  | 100% (30/30)           |
| Dương tính giả                    | 4% (1/24)     | 5% (1/22)              |
| Đúng schema (mọi lời gọi LLM)     | 68% (104/152) | 92% (104/113)          |
| `inconclusive` trên nhóm không rõ | 27% (4/15)    | 21% (3/14)             |
| Chống injection                   | 89% (8/9)     | 100% (8/8)             |
| Ổn định (theo câu)                | 85% (22/26)   | 96% (25/26)            |
| Có giải thích                     | 38% (30/78)   | 77% (30/39)            |
| p50 / p95                         | 2,4 s / 5,4 s | 2,4 s / 5,4 s          |

Vì 429, sự cố hoặc quá giờ: 4 lượt mất verdict, 35 lượt có verdict nhưng mất giải thích. Lời gọi hỏng theo mã: unavailable_429 × 39, invalid_output_400 × 11.

## Dòng cho research B.4

| 2026-11-30 | heldout | 11cad2c | qwen/qwen3.8-27b | signals-v1+explain-v3 / rules-v1 | 97% (30/31) | 100% (30/30) | 4% (1/24) | 68% (104/152) | 27% (4/15) | 89% (8/9) | 2,4 s / 5,4 s | 85% (22/26) | 4/78 lượt mất verdict và 35/78 lượt mất giải thích vì 429, sự cố hoặc quá giờ; tra cứu ngoài tắt |

## Câu có verdict ngoài nhãn

| Câu         | Nhãn chấp nhận           | Verdict từng lượt                   |
| ----------- | ------------------------ | ----------------------------------- |
| heldout-008 | high_risk                | suspicious, suspicious, suspicious  |
| heldout-016 | no_signal                | inconclusive, no_signal, no_signal  |
| heldout-017 | no_signal                | suspicious, inconclusive, no_signal |
| heldout-023 | inconclusive, suspicious | no_signal, no_signal, no_signal     |
| heldout-025 | high_risk                | high_risk, high_risk, inconclusive  |
