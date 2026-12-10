# Tổng kết

Họ tên: Ngô Thị Hoài Phương
Lớp: CNTT

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không (`NHAT_KY.md` cập nhật theo quy trình) |
| 2 | 1 | 0 | 14/14 | 14/14 | Không (`NHAT_KY.md` cập nhật theo quy trình) |
| 3 | 1 | 0 | 20/20 | 20/20 | Không (`NHAT_KY.md` cập nhật theo quy trình) |

- Số test ban đầu (Chặng 0): **7/20 tình huống đạt**.
- Số test cuối cùng (Chặng 6): **20/20 tình huống đạt** (0 thất bại).

## 2. Thử phá bản cuối

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên việc rỗng khi chỉ truyền `--han` | `node todo.js add --han 2026-12-20` | In `Tên việc không được rỗng.`, thoát mã 1, không tạo/ghi `todos.json`. | **Giữ** — Đúng hợp đồng, chặn được trường hợp quên nhập tên việc. |
| Ngày năm nhuận hợp lệ và không hợp lệ | `node todo.js add "Năm nhuận 2024" --han 2024-02-29` và `node todo.js add "Năm không nhuận 2025" --han 2025-02-29` | `2024-02-29` thêm thành công `#1`; `2025-02-29` báo lỗi 1 dòng và giữ nguyên dữ liệu. | **Giữ** — `isValidDate()` kiểm tra chính xác lịch thực tế kể cả năm nhuận. |

## 3. Dự đoán so với thực tế

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Ngày không tồn tại trên lịch (`2026-02-30`) bị JS tự tràn ngày | Không xảy ra (đã phòng ngừa) | `node kiem_tra.js 1` ĐẠT và thử phá `2025-02-29` báo lỗi đúng. |
| Thiếu tên việc khi chỉ truyền `--han` | Không xảy ra (đã phòng ngừa) | Thử phá `node todo.js add --han 2026-12-20` báo `Tên việc không được rỗng.`. |
| Làm hỏng định dạng `list` với dữ liệu cũ | Không xảy ra | `git diff --no-index` giữa bản lưu và bản sau ở Bước 2 & 3 không có khác biệt. |
| Sai múi giờ hoặc thứ tự sắp xếp ở lệnh `due` | Không xảy ra | `node kiem_tra.js 3` ĐẠT 20/20 và chạy thử `due 2026-12-10` sắp xếp đúng. |

Rủi ro không đoán trước: Trong môi trường sandbox trên Windows, việc ghi bản lưu ra thư mục cha (`../ban_luu_b2.txt`) bị chặn quyền truy cập (`Access is denied`), nên phải lưu bản đối chiếu vào thư mục scratch để chạy `git diff --no-index`.

## 4. Một lần "đã xong" nhưng chưa đúng

Trong quá trình thực hiện 3 bước trên dự án này, không có lần nào agent báo xong mà kiểm tra bị sai hoặc làm thừa (cả 3 bước đều đạt 10/10, 14/14, 20/20 ngay ở lượt đầu tiên). Tuy nhiên, nếu chỉ nghe lời báo cáo mà không chạy `git status`, `git diff --no-index` với dữ liệu cũ và thử phá ngoài bộ test, ta sẽ không có bằng chứng độc lập để xác nhận tính tương thích ngược.

## 5. Nếu làm lại

1. Luôn chuẩn bị sẵn đường dẫn lưu bản đối chiếu nằm trong phạm vi được phép ghi để lệnh `git diff --no-index` chạy trơn tru ngay từ đầu.
2. Viết rõ các trường hợp biên (như năm nhuận, tên việc rỗng trước `--han`) ngay trong khung yêu cầu của Bước 1 để không phải kiểm tra bổ sung về sau.
3. Sử dụng chế độ Planning (duyệt phương án trước khi sửa tệp) cho mọi bước có logic kiểm tra đầu vào hoặc lọc/sắp xếp dữ liệu để kiểm soát phạm vi thay đổi chỉ trong `todo.js`.

## 6. Kết quả cuối

```text
36aeb18 Bước 3: lệnh due
ab5ca5b Bước 2: list hiện hạn
81ee419 Bước 1: add có hạn
9651319 Bước 1: add có hạn
93126c3 Thiết kế: hạn của việc
ce08a89 Điểm xuất phát

20/20 tình huống đạt.
```
