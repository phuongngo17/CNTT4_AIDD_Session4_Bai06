# Thiết kế: thêm "hạn của việc" cho app Todo

**Họ tên:** Ngô Thị Hoài Phương
**Lớp:** CNTT4

## 1. Khung tổng cho cả tính năng

```text
Mục tiêu: Bổ sung chức năng quản lý hạn hoàn thành cho công việc Todo, bao gồm đặt ngày hạn, hiển thị ngày hạn và lọc các công việc đến hạn hoặc quá hạn.

Bối cảnh: Ứng dụng Todo hiện tại chạy trên Node.js 22, không cài thêm package, đã có chức năng thêm, xem và đánh dấu hoàn thành công việc. Tính năng mới cần duy trì khả năng đọc dữ liệu todos.json cũ.

Ràng buộc:
- Chỉ sửa tệp todo.js.
- Không cài đặt thêm package hoặc thư viện bên ngoài.
- Tuân thủ HOP_DONG_V2.md.
- Không làm thay đổi hành vi của các lệnh cũ khi không sử dụng tính năng hạn.
- Ngày hạn phải đúng định dạng YYYY-MM-DD và là ngày hợp lệ trên lịch.
- Dữ liệu cũ không có trường due phải tiếp tục hoạt động bình thường.
- Nếu đầu vào không hợp lệ, phải báo lỗi và không làm thay đổi dữ liệu.

Tiêu chí hoàn thành:
- Chạy `node todo.js add "Học Java" --han 2026-12-20` → thêm công việc thành công và lưu đúng trường due.
- Chạy `node todo.js add "Học Java"` → thêm công việc bình thường như phiên bản cũ.
- Chạy `node todo.js add "Học Java" --han 2026-02-30` → báo lỗi ngày không hợp lệ, dữ liệu không thay đổi.
- Chạy `node todo.js add --han 2026-12-20` → báo lỗi thiếu tên công việc, dữ liệu không thay đổi.
- Chạy `node todo.js list` → công việc có hạn hiển thị thêm (hạn YYYY-MM-DD), công việc không có hạn giữ nguyên định dạng cũ.
- Chạy `node todo.js list` với dữ liệu todos.json cũ → đọc và hiển thị bình thường, không phát sinh lỗi do thiếu trường due.
- Chạy `node todo.js due 2026-12-20` → hiển thị công việc chưa hoàn thành có hạn đến hoặc trước ngày chỉ định, sắp xếp theo ngày hạn tăng dần và đánh dấu quá hạn.
- Chạy `node todo.js due` → sử dụng ngày hiện tại làm mốc lọc; nếu không có công việc phù hợp thì hiển thị thông báo theo hợp đồng.
- Chạy `node todo.js due 2026-02-30` → báo lỗi ngày không hợp lệ, không làm thay đổi dữ liệu.
```

## 2. Chia thành ba bước

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Bổ sung tham số `--han` cho lệnh `add`. Kiểm tra tên công việc, định dạng ngày và tính hợp lệ của ngày trên lịch. Lưu ngày hạn vào trường `due`. Giữ nguyên khả năng thêm việc không có hạn. | `node kiem_tra.js 1` → tất cả tình huống của bước 1 đạt. Chạy `node todo.js add "Học Java" --han 2026-12-20` → thêm thành công. Chạy với `2026-02-30` hoặc thiếu tên việc → báo lỗi, dữ liệu không thay đổi. | Bước này tạo ra dữ liệu hạn. Bước 2 và bước 3 đều cần dữ liệu `due` để xử lý nên phải thực hiện trước. |
| 2 | Cập nhật lệnh `list` để hiển thị ngày hạn của công việc có trường `due`. Công việc không có hạn và dữ liệu cũ vẫn phải hiển thị theo định dạng cũ. | `node kiem_tra.js 2` → tất cả tình huống của bước 2 đạt. Chạy `node todo.js list` → việc có hạn hiển thị `(hạn YYYY-MM-DD)`, việc không có hạn không bị thêm thông tin sai. | Sau khi bước 1 đã lưu được trường `due`, bước 2 kiểm tra khả năng đọc và hiển thị dữ liệu đó. Bước 3 tiếp tục sử dụng cùng dữ liệu để lọc. |
| 3 | Bổ sung lệnh `due [date]`: lọc công việc chưa hoàn thành có hạn đến hoặc trước ngày chỉ định, mặc định lấy ngày hiện tại, sắp xếp theo ngày hạn tăng dần và đánh dấu quá hạn theo hợp đồng. | `node kiem_tra.js 3` → tất cả tình huống của bước 3 đạt. Chạy `node todo.js due 2026-12-20` → lọc đúng công việc, đúng thứ tự và đánh dấu đúng trạng thái. Chạy `node todo.js due` → sử dụng ngày hiện tại. Chạy với ngày không hợp lệ → báo lỗi. | Đây là bước có logic nghiệp vụ phức tạp nhất và phụ thuộc vào dữ liệu đã được lưu, đọc và hiển thị ổn định ở hai bước trước. |

## 3. Cách giao cho Antigravity cho từng bước

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Planning | Xin duyệt từng thay đổi tệp | Bước này ảnh hưởng đến cách phân tích tham số, kiểm tra ngày và lưu dữ liệu. Cần xem xét kỹ phương án trước khi sửa để tránh làm hỏng dữ liệu hiện tại. |
| 2 | Fast | Xin duyệt từng thay đổi tệp | Phạm vi tương đối nhỏ, chủ yếu thay đổi cách hiển thị của lệnh `list`. Vẫn cần duyệt thay đổi để bảo đảm tương thích dữ liệu cũ. |
| 3 | Planning | Xin duyệt từng lệnh | Có nhiều logic rẽ nhánh: ngày mặc định, lọc việc chưa hoàn thành, sắp xếp và đánh dấu quá hạn. Cần kiểm soát kỹ các lệnh thực hiện và kiểm thử. |

## 4. Rủi ro đoán trước

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Chỉ kiểm tra định dạng ngày mà không kiểm tra ngày thực tế | Agent có thể chấp nhận ngày không tồn tại như `2026-02-30`. | Chạy `node todo.js add "Test ngày" --han 2026-02-30` → phải báo lỗi và dữ liệu không thay đổi. |
| Không kiểm tra tên công việc khi dùng `--han` | Agent có thể cho phép thêm công việc không có tên khi chỉ truyền tham số hạn. | Chạy `node todo.js add --han 2026-12-20` → phải báo lỗi thiếu tên công việc và dữ liệu không thay đổi. |
| Làm hỏng dữ liệu cũ không có trường `due` | Agent có thể giả định mọi công việc đều phải có hạn, dẫn đến lỗi khi đọc dữ liệu cũ. | Chạy `node kiem_tra.js 2` với dữ liệu cũ → danh sách vẫn hiển thị bình thường, không phát sinh lỗi. |
| Hiển thị sai định dạng danh sách | Agent có thể thêm thông tin hạn cho cả công việc không có hạn hoặc làm thay đổi đầu ra cũ. | Chạy `node todo.js list` với dữ liệu có cả việc có hạn và không hạn → chỉ việc có hạn có thêm `(hạn YYYY-MM-DD)`. |
| Lọc nhầm công việc đã hoàn thành | Agent có thể quên điều kiện chỉ lấy công việc chưa hoàn thành. | Chạy `node todo.js due 2026-12-20` với dữ liệu có cả việc đã hoàn thành và chưa hoàn thành → kết quả không chứa việc đã hoàn thành. |
| Sắp xếp ngày hạn sai hoặc lấy ngày hiện tại sai do múi giờ | Agent có thể so sánh ngày không phù hợp hoặc chuyển đổi ngày qua UTC làm lệch ngày địa phương. | Chạy `node todo.js due 2026-12-20` với nhiều ngày hạn → kết quả tăng dần theo ngày. Chạy `node todo.js due` → mốc mặc định phải là ngày hiện tại theo quy tắc trong hợp đồng. |
| Đánh dấu quá hạn sai | Agent có thể coi công việc đến hạn hôm nay là quá hạn hoặc đánh dấu sai công việc. | Chạy `node todo.js due` với dữ liệu có hạn trước hôm nay và hạn đúng hôm nay → trạng thái đánh dấu phải đúng quy tắc trong hợp đồng. |
| Tự ý thêm hoặc sửa tệp ngoài phạm vi | Agent có thể tạo thêm tệp phụ hoặc thay đổi các phần không liên quan. | Chạy `git status --short` và `git diff --stat` → chỉ có thay đổi cần thiết trong `todo.js`. |