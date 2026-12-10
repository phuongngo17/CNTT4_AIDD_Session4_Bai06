# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Ngô Thị Hoài Phương
- Lớp: CNTT
- Ngày làm: ...

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1 – `add --han`

- Chế độ và mức hỏi trước đã dùng: Planning / Duyệt phương án trước khi sửa tệp.
- Kết quả kiểm thử: `node kiem_tra.js 1` đạt **10/10 tình huống** (0 thất bại).
- Thay đổi:
  - Bổ sung hàm `isValidDate()` trong `todo.js` để kiểm tra định dạng `YYYY-MM-DD` và ngày hợp lệ theo lịch.
  - Bổ sung xử lý `--han` ở cuối lệnh `add`, lưu trường `due` vào `todos.json`.
  - Giữ nguyên hành vi của lệnh `add` cũ khi không có `--han`.
  - Kiểm tra đầy đủ đầu vào (ngày sai, ngày không có thật, thiếu giá trị `--han`, lặp `--han`, tên việc rỗng) trước khi ghi dữ liệu.
- Bằng chứng kiểm tra dữ liệu cũ:
  - Dùng `mau_du_lieu/todos_cu.json` chạy `node todo.js list` in đúng 3 việc (`#1`, `#2`, `#3`).
  - Đối chiếu JSON sau khi chạy: `nextId` vẫn là 4, ID là 1, 2, 3, tên và `done` giữ nguyên, không tự thêm trường `due`, không làm hỏng dữ liệu.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 tình huống đạt |
| Diff | `git status --short` | Chỉ sửa `todo.js` (+40/-3 dòng) |
| Chạy thật | `node todo.js add "Học bài" --han 2026-12-20`; `node todo.js add "Mua sách"`; `node todo.js add "Sai ngày" --han 2026-02-30` | Thêm có hạn lưu `due`; không hạn không có `due`; ngày `2026-02-30` báo lỗi 1 dòng và giữ nguyên dữ liệu |
| Bản lưu | `Copy-Item mau_du_lieu/todos_cu.json todos.json -Force; node todo.js list` | Dữ liệu cũ giữ nguyên 100%, không bị thay đổi |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | `node kiem_tra.js 1` đạt 10/10, dữ liệu cũ không đổi, chạy thử thực tế đúng hợp đồng `HOP_DONG_V2.md`. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: ...

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | ... |
| Diff | ... | ... |
| Chạy thật | ... | ... |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | ... |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| ... | ... | ... |

Số lượt gửi cho agent: ... | Số lần quay lui: ... | Bộ kiểm tra ngay khi agent báo xong: .../... | Sau khi xử lý: .../...

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: ...

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | ... |
| Diff | ... | ... |
| Chạy thật | ... | ... |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | ... |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| ... | ... | ... |

Số lượt gửi cho agent: ... | Số lần quay lui: ... | Bộ kiểm tra ngay khi agent báo xong: .../... | Sau khi xử lý: .../...
