# FixTrack AI – 0.3.4 (Expanded Repair Tickets)

## Cập nhật 0.3.4
- Mở rộng phiếu sửa chữa với hãng, serial, ngày tiếp nhận/hẹn trả và tình trạng bảo hành.
- Bổ sung ảnh thiết bị trước sửa, kết quả kiểm tra, phương án sửa chữa và linh kiện thay thế.
- Bổ sung trạng thái phiếu, phương thức thanh toán và chữ ký khách hàng trên màn hình cảm ứng.
- Các trường bổ sung được lưu cùng phiếu trong dữ liệu cục bộ và tệp sao lưu JSON.
- Giữ nguyên khóa dữ liệu `fixtrack_ai_v1` để tương thích phiếu cũ và dữ liệu hiện có.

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

## Cập nhật v0.3.5
- Bỏ hoàn toàn mục chữ ký khách hàng.
- Chọn thiết bị và hãng sản xuất từ danh sách có sẵn; có lựa chọn nhập mục Khác.
- Bổ sung ghi chú riêng cho từng phiếu sửa chữa.
- Thêm nút chia sẻ nội dung phiếu qua bảng chia sẻ Android (chọn Zalo); nếu trình duyệt không hỗ trợ, có thể sao chép nội dung để dán vào Zalo.
- Thêm chức năng xuất phiếu PDF qua hộp thoại in của trình duyệt (chọn Lưu dưới dạng PDF).
- Giữ nguyên khóa dữ liệu `fixtrack_ai_v1` và dữ liệu phiếu cũ.


## Cập nhật v0.3.6
- Nhãn ảnh đổi thành Chụp ảnh; dùng camera sau qua `capture="environment"` cho ảnh phiếu và ảnh chẩn đoán.
- Sửa xuất PDF: không mở cửa sổ/tab mới (tránh bị PWA hoặc trình duyệt chặn). Phiếu được đưa vào chế độ in ngay trong cửa sổ hiện tại; chọn “Lưu dưới dạng PDF” trong hộp thoại in Android.
- Tăng phiên bản cache để tải mã mới.


## v0.3.7 – Sửa PDF và chọn ảnh
- Bỏ thuộc tính ép mở camera ở hai ô ảnh; Android sẽ hiển thị trình chọn ảnh để người dùng chọn Camera hoặc Thư viện (tùy trình duyệt/thiết bị).
- Gọi hộp thoại in trực tiếp trong thao tác bấm Xuất PDF, tránh trì hoãn làm mất quyền mở hộp thoại trên Android.
- Cập nhật phiên bản CSS/JS và cache service worker để tránh tải lại mã cũ.


## v0.3.8 – Tìm kiếm phiếu ngay tại trang chủ
- Thêm ô tìm kiếm phiếu sửa chữa trên màn hình chính.
- Tìm theo mã phiếu, tên khách hàng, số điện thoại, địa chỉ, thiết bị, hãng, model, serial, trạng thái và nội dung tình trạng.
- Chạm vào kết quả để mở đúng phiếu trong danh sách Phiếu sửa chữa.
- Giữ nguyên dữ liệu lưu trên thiết bị và các chức năng hiện có.


## v0.3.9
- Hai ô thống kê trên trang chủ đã trở thành nút truy cập nhanh.
- Chạm “Phiếu đang lưu” mở danh sách phiếu sửa chữa đã lưu.
- Chạm “Hồ sơ kỹ thuật” mở danh sách ca chẩn đoán/hồ sơ kỹ thuật đã lưu.
- Giữ nguyên cấu trúc dữ liệu localStorage và các chức năng hiện có.

## v0.4.0 – Tách kho lưu trữ
- Tách danh sách phiếu đã lưu khỏi màn hình tạo phiếu sửa chữa.
- Tách danh sách hồ sơ/ghi chú kỹ thuật khỏi màn hình thêm ghi chú.
- Hai ô thống kê trên Trang chủ mở trực tiếp đúng kho lưu trữ tương ứng.
- Bổ sung ô tìm kiếm riêng trong kho phiếu và kho hồ sơ kỹ thuật.
- Giữ nguyên khóa localStorage `fixtrack_ai_v1`, cấu trúc dữ liệu cũ, chức năng PDF, chia sẻ Zalo và dữ liệu đã lưu.
- Các ca chẩn đoán vẫn được quản lý riêng trong màn hình Chẩn đoán.
