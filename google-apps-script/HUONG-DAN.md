# Nối form website với Google Sheet

Mỗi khi khách gửi form, một dòng mới được thêm vào Google Sheet và bạn nhận email báo khách mới.

## 1. Tạo Google Sheet
1. Vào https://sheets.new (đăng nhập Gmail bạn muốn nhận khách).
2. Đặt tên, ví dụ: **SEOViet – Khách hàng**.

## 2. Dán mã
1. Trên thanh menu: **Tiện ích mở rộng → Apps Script**.
2. Xóa hết mã có sẵn trong `Code.gs`, dán toàn bộ nội dung file `Code.gs` trong thư mục này.
3. Bấm biểu tượng 💾 **Lưu**.

## 3. Triển khai thành ứng dụng web
1. Bấm **Triển khai → Tùy chọn triển khai mới**.
2. Bấm ⚙️ cạnh "Chọn loại" → **Ứng dụng web**.
3. Điền:
   - **Thực thi dưới dạng:** Tôi (email của bạn)
   - **Người có quyền truy cập:** Bất kỳ ai
4. Bấm **Triển khai** → **Cấp quyền truy cập** → chọn Gmail của bạn.
   - Nếu thấy "Google chưa xác minh ứng dụng này": bấm **Nâng cao → Đi tới … (không an toàn)**. Đây là mã của chính bạn.
   - Bấm **Cho phép** (quyền ghi Sheet và gửi email).
5. Copy **URL ứng dụng web** (kết thúc bằng `/exec`).

## 4. Gắn vào website
Dán URL vào `leadEndpoint` trong `src/data/content.ts`.

## Sửa mã sau này
Sau khi sửa `Code.gs`, phải **Triển khai → Quản lý triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai** thì mới có hiệu lực (URL giữ nguyên).
