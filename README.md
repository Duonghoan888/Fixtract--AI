# FixTrack AI – Prototype 0.3.1 (Role Entry)

## Cập nhật 0.3.1
- Thêm màn hình chọn vai trò xuất hiện mỗi lần mở ứng dụng.
- Có ba lựa chọn: Người dân, Thợ kỹ thuật, Trung tâm bảo hành.
- Vai trò Thợ kỹ thuật mở ứng dụng FixTrack-AI hiện tại.
- Có nút Đổi vai trò trong ứng dụng.
- Vai trò Người dân và Trung tâm bảo hành hiện mới có màn hình thông báo đang phát triển; chưa triển khai nghiệp vụ.
- Giữ nguyên khóa lưu dữ liệu `fixtrack_ai_v1` và khóa cấu hình máy chủ AI `fixtrack_ai_endpoint_v1`.
- Không thay đổi dữ liệu phiếu sửa chữa, ghi chú kỹ thuật hoặc ca chẩn đoán.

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
