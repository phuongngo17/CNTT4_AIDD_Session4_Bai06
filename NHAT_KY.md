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

- Chế độ và mức hỏi trước đã dùng: Planning / Duyệt từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 tình huống đạt (0 thất bại) |
| Diff | `git diff -- todo.js` | Chỉ sửa vòng lặp trong `list()` (+2/-1 dòng) |
| Chạy thật | `node todo.js add "Học bài" --han 2026-12-20`; `node todo.js add "Mua sách"`; `node todo.js done 1`; `node todo.js list` | In `#1 [x] Học bài (hạn 2026-12-20)` và `#2 [ ] Mua sách` |
| Bản lưu | `git diff --no-index .../ban_luu_b2.txt .../ban_sau_b2.txt` | Không có khác biệt (dữ liệu cũ in giống hệt trước khi sửa) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | Đạt 14/14 tình huống, giữ nguyên định dạng dữ liệu cũ và việc không có hạn. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Planning / Duyệt từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 tình huống đạt (0 thất bại) |
| Diff | `git diff -- todo.js` | Thêm `todayString()`, `due(args)` và đăng ký `due` (+35/-2 dòng) |
| Chạy thật | `node todo.js due 2026-12-10`; `node todo.js due`; `node todo.js due 2020-01-01`; `node todo.js due 2026-02-30` | Lọc đúng việc chưa xong hạn <= ngày, đánh dấu `, quá hạn` nếu `< ngày`, mặc định hôm nay, rỗng in `Không có việc đến hạn.`, ngày sai báo lỗi 1 dòng |
| Bản lưu | `git diff --no-index .../ban_luu_b3.txt .../ban_sau_b3.txt` | Không có khác biệt (dữ liệu cũ giữ nguyên) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | Đạt 20/20 tình huống, sắp xếp và lọc đúng `HOP_DONG_V2.md`, không ghi dữ liệu khi chạy `due`. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
