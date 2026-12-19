# FixTrack AI – 0.3.3 (Role Screen Separation)

## Cập nhật 0.3.3
- Tách màn hình chọn vai trò khỏi giao diện làm việc; hai màn hình không còn hiển thị nối tiếp.
- Sửa CSS để thuộc tính `hidden` luôn được ưu tiên, tránh màn hình chọn vai trò vẫn hiện khi vào Trang chủ.
- Bỏ chú thích về chức năng đang phát triển khỏi màn hình chọn vai trò.
- Giữ ba lựa chọn Người dân, Thợ kỹ thuật, Trung tâm bảo hành và nút Đổi vai trò.
- Giữ nguyên dữ liệu `fixtrack_ai_v1`, cấu hình AI và các chức năng hiện có.

## Triển khai giao diện
1. Giữ lại bản sao lưu mã nguồn và xuất JSON dữ liệu hiện tại trước khi cập nhật.
2. Giải nén gói ZIP.
3. Tải các tệp trong gói lên repository GitHub Pages, ghi đè tệp cùng tên.
4. Giữ nguyên cấu hình GitHub Pages hiện tại.
5. Chờ deploy hoàn tất; đóng hẳn PWA rồi mở lại. Nếu vẫn thấy bản cũ, xóa dữ liệu cache của trang hoặc mở lại sau khi Service Worker cập nhật.

## Lưu ý
- GitHub Pages chỉ phục vụ giao diện tĩnh.
- Dữ liệu hiện vẫn lưu cục bộ trên thiết bị; chưa có đăng nhập hoặc đồng bộ nhiều người dùng.
- AI trực tuyến tiếp tục dùng URL Worker đã lưu trên thiết bị. Không đưa API key vào mã nguồn trình duyệt.
- Hai vai trò Người dân và Trung tâm bảo hành chưa có nghiệp vụ thực tế; sẽ được phát triển theo từng giai đoạn.
