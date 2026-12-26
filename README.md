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


## v0.4.0 – Bổ sung hình ảnh/video cho Kho kiến thức
- Bổ sung chọn ảnh từ thư viện và chụp ảnh trực tiếp.
- Bổ sung chọn video từ thư viện và quay video trực tiếp (tùy hỗ trợ của trình duyệt/điện thoại).
- Ảnh/video đính kèm được lưu trong IndexedDB; ghi chú vẫn lưu cùng dữ liệu ứng dụng hiện tại.
- Bổ sung danh sách thiết bị và hãng sản xuất phổ biến, trường model/mã thiết bị và lựa chọn hãng khác.
- Giữ nguyên dữ liệu phiếu sửa chữa, ca chẩn đoán và ghi chú cũ.


## v0.4.1 – Buộc cập nhật giao diện Kho kiến thức
- Tăng phiên bản CSS/JS và cache Service Worker để tránh tải lại giao diện cũ.
- Bổ sung tiêu đề và nhãn rõ ràng cho bốn thao tác: chọn ảnh thư viện, chụp ảnh, chọn video thư viện, quay video.
- Giữ nguyên cấu trúc dữ liệu và chức năng lưu ghi chú của v0.4.0.


## v0.4.2 – Tách Kho phiếu đã lưu
- Tách biểu mẫu tạo phiếu và danh sách phiếu đã lưu thành hai mục riêng trong màn hình Phiếu sửa chữa.
- Thêm nút chuyển giữa “Tạo phiếu” và “Kho phiếu đã lưu”, kèm số lượng phiếu.
- Thẻ thống kê và tìm kiếm từ trang chủ mở thẳng Kho phiếu đã lưu.
- Giữ nguyên dữ liệu phiếu trong localStorage và các thao tác PDF/chia sẻ/trạng thái/xóa.


## v0.4.3 – Tách kho hồ sơ kỹ thuật riêng
- Tách Kho kiến thức thành hai tab: Tạo hồ sơ và Kho hồ sơ đã lưu, tương tự Phiếu sửa chữa.
- Danh sách hồ sơ, ảnh và video đã lưu chỉ hiển thị trong tab Kho hồ sơ đã lưu.
- Giữ nguyên khóa lưu trữ `fixtrack_ai_v1` và cấu trúc `data.notes` để bảo toàn dữ liệu hồ sơ hiện có.
- Tăng phiên bản cache service worker để nhận bản cập nhật mới.


## v0.4.4 – Bổ sung lối tắt kho hồ sơ trên trang chủ
- Thêm ô Hồ sơ chẩn đoán, hiển thị số ca chẩn đoán đã lưu và mở danh sách ca đã lưu.
- Thêm ô Hồ sơ kiến thức, hiển thị số ghi chú kỹ thuật đã lưu và mở Kho hồ sơ đã lưu.
- Giữ nguyên dữ liệu localStorage và các chức năng hiện có.


## v0.4.5 – Tách kho hồ sơ chẩn đoán
- Tách màn hình Chẩn đoán thành hai tab: Tạo chẩn đoán và Kho hồ sơ đã lưu, giống bố cục quản lý phiếu sửa chữa.
- Đưa danh sách ca đã lưu vào tab riêng; thêm bộ đếm hồ sơ.
- Ô Hồ sơ chẩn đoán trên trang chủ mở trực tiếp Kho hồ sơ đã lưu.
- Giữ nguyên cấu trúc lưu trữ `cases` và dữ liệu hiện có.


## v0.4.6 – Cập nhật phiếu và đồng bộ phiên bản
- Thay nút Đổi trạng thái trong Kho phiếu đã lưu bằng nút Cập nhật phiếu; mở lại biểu mẫu với dữ liệu hiện tại để chỉnh sửa và lưu đè phiếu cũ.
- Đồng bộ số phiên bản hiển thị trong Cài đặt thành 0.4.6.
- Tăng cache Service Worker lên 0.4.6, buộc kiểm tra worker mới và tự nhận worker mới sau khi cài đặt để tránh tiếp tục dùng giao diện cũ.
- Giữ nguyên khóa lưu trữ `fixtrack_ai_v1` để bảo toàn dữ liệu trên thiết bị.


## v0.4.7 – Phân màu nút thao tác Kho phiếu
- Nút Xuất PDF màu đỏ, chữ trắng.
- Nút Chia sẻ qua Zalo màu xanh dương, chữ trắng.
- Nút Cập nhật phiếu màu vàng, chữ đậm dễ đọc.
- Tăng phiên bản hiển thị và cache Service Worker lên 0.4.7 để buộc tải giao diện mới.


## v0.4.8 – Sửa màu nút và buộc tải tài nguyên mới
- Áp dụng màu đỏ cho Xuất PDF, xanh cho Chia sẻ qua Zalo, vàng cho Cập nhật phiếu.
- Tăng độ ưu tiên CSS để không bị quy tắc nút cũ ghi đè.
- Tăng query version của style.css/app.js và cache Service Worker lên 0.4.8.


## v0.4.9 – Bổ sung Danh bạ linh kiện
- Thêm màn hình Danh bạ linh kiện riêng, lối tắt trên trang chủ và mục điều hướng dưới.
- Có thư viện tham khảo ban đầu gồm 12 mã linh kiện phổ biến, tìm kiếm và lọc theo nhóm.
- Cho phép tự thêm, sửa, xóa linh kiện; lưu dữ liệu riêng trong localStorage cùng khóa dữ liệu hiện có.
- Sao lưu/khôi phục tương thích với trường `parts` mới; dữ liệu phiếu, chẩn đoán và kiến thức cũ được giữ nguyên.
- Tăng phiên bản CSS, JavaScript và Service Worker lên 0.4.9.


## v0.5.0 – Ghi chú tổng hợp đa lĩnh vực
- Thêm lối tắt Ghi chú tổng hợp tại Truy cập nhanh trên trang chủ.
- Tạo kho ghi chú độc lập với các hồ sơ kỹ thuật.
- Phân nhóm: Công việc, Kinh doanh, Tài chính, Kiến thức & học tập, Ý tưởng & dự án, Gia đình & đời sống, Công nghệ, Sức khỏe & thói quen, Pháp lý & thủ tục, Khác.
- Hỗ trợ tiêu đề, nội dung nhiều dòng, từ khóa, tìm kiếm, lọc lĩnh vực, sửa và xóa.
- Dữ liệu ghi chú được lưu trong localStorage cùng dữ liệu FixTrack hiện tại; sao lưu/khôi phục tương thích với các bản cũ.
- Tăng phiên bản CSS, JavaScript và Service Worker lên 0.5.0.


## v0.5.1 – Phiếu lắp đặt, vệ sinh & dịch vụ
- Thay ô Công cụ đo trên trang chủ bằng Phiếu dịch vụ.
- Tạo kho phiếu dịch vụ độc lập, không trộn với Phiếu sửa chữa.
- Quản lý khách hàng, liên hệ, địa chỉ, loại dịch vụ, thiết bị, lịch hẹn, công việc, vật tư, ghi chú, chi phí, trạng thái và thanh toán.
- Tìm kiếm, lọc trạng thái, cập nhật và xóa phiếu.
- Xuất PDF qua chức năng in của trình duyệt và chia sẻ nội dung qua bảng chia sẻ/Zalo.
- Dữ liệu lưu trong localStorage hiện có dưới trường `serviceTickets`; tương thích dữ liệu cũ.


## v0.5.2 – Tra cứu mã lỗi
- Thêm ô Tra cứu mã lỗi trên trang chủ và một màn hình thư viện riêng.
- Tìm kiếm theo mã, hãng, loại thiết bị, model, ý nghĩa, nguyên nhân, phép đo và hướng xử lý.
- Lọc theo hãng và thiết bị; thêm, sửa, xóa bản ghi mã lỗi.
- Dữ liệu lưu riêng trong `errorCodes`, tương thích dữ liệu cũ và được đưa vào sao lưu/khôi phục.
- Không cài sẵn mã lỗi chung chung vì mã có thể khác nhau theo model và đời máy; người dùng nhập dữ liệu đã đối chiếu tài liệu kỹ thuật.


## v0.5.3 – Thư viện mã lỗi đa ngành tích hợp
- Tích hợp sẵn 170 mục mã lỗi tham khảo thuộc máy giặt, máy sấy, điều hòa, tủ lạnh, máy rửa bát và lò vi sóng.
- Bổ sung hãng LG, Samsung, Toshiba, Panasonic, Electrolux, Daikin và Bosch.
- Mở rộng nhóm thiết bị có thể chọn trong bộ lọc và biểu mẫu.
- Dữ liệu nền chỉ được thêm một lần, không ghi đè mã lỗi cá nhân; giữ nguyên phiếu sửa chữa, phiếu dịch vụ, ghi chú, hồ sơ và linh kiện.
- Mỗi mục ghi rõ nguồn tham khảo/phạm vi; mã lỗi có thể khác theo model, series và thị trường.
- Không phải danh mục toàn bộ mã lỗi của mọi thiết bị. Cần đối chiếu service manual đúng model trước khi thay linh kiện.

## v0.5.4 – Vai trò cửa hàng bán vật tư
- Bổ sung lựa chọn "Tôi là cửa hàng bán vật tư" tại màn hình chọn vai trò.
- Mô tả phạm vi dự kiến: danh mục linh kiện/vật tư, giá bán, tồn kho và đơn hàng.
- Hiện đây là màn hình ghi nhận vai trò/định hướng phát triển; chưa triển khai các nghiệp vụ quản lý cửa hàng.
- Giữ nguyên các vai trò và dữ liệu hiện có.

## v0.5.5 – Thông tin đơn vị và địa điểm sửa chữa
- Thêm trường tên trung tâm bảo hành / đơn vị sửa chữa / cơ sở vào phiếu sửa chữa.
- Thêm trường địa chỉ nơi sửa chữa, tách biệt với địa chỉ khách hàng.
- Lưu và nạp lại các trường khi chỉnh sửa phiếu.
- Hiển thị trong kho phiếu, tìm kiếm, nội dung chia sẻ và bản PDF.
- Hai trường là tùy chọn; phiếu cũ vẫn tương thích.


## v0.5.6 – Chọn lĩnh vực quan tâm cho người dân
- Sau khi chọn vai trò Người dân, hiển thị bước chọn lĩnh vực quan tâm.
- Cho phép chọn nhiều lĩnh vực: Điện lạnh, Điện tử, Điện nước, Đồ gia dụng, Điện cơ, Điện công nghiệp và tự động hóa.
- Lưu lựa chọn trên thiết bị bằng localStorage; tự khôi phục khi mở lại bước chọn.
- Cập nhật cache Service Worker và phiên bản tài nguyên lên v0.5.6.
- Khu vực khách hàng/tìm thợ/đặt lịch vẫn là phần triển khai tiếp theo; bước chọn lĩnh vực hiện đã hoạt động.


## v0.5.7 – Khu vực Người dân
- Bổ sung trang chủ riêng cho Người dân với 6 lối truy cập: chẩn đoán AI, mã lỗi, hướng dẫn an toàn, thiết bị gia đình, lịch sử sửa chữa và thông tin dịch vụ.
- Thêm quản lý thiết bị gia đình (thêm/sửa/xóa), lưu cục bộ trên thiết bị.
- Bổ sung trường `devices` vào sao lưu/khôi phục; giữ nguyên khóa lưu trữ và các nhóm dữ liệu cũ.
- Worker hỗ trợ chế độ hướng dẫn an toàn dành cho người dân khi request gửi `audience: "citizen"`.
- Tìm thợ/đặt lịch trực tuyến chưa được kết nối; không có danh bạ dịch vụ tập trung trong phiên bản này.


## v0.5.8 – Ưu tiên thông tin trung tâm sửa chữa trong phiếu
- Đưa trường tên trung tâm bảo hành / đơn vị sửa chữa / cơ sở lên đầu biểu mẫu tạo phiếu sửa chữa.
- Đưa địa chỉ nơi sửa chữa lên ngay sau tên đơn vị, trước thông tin khách hàng.
- Giữ nguyên ID các trường và cấu trúc dữ liệu để bảo toàn lưu, sửa, tìm kiếm, chia sẻ và xuất PDF.
- Cập nhật phiên bản tài nguyên và cache Service Worker lên v0.5.8.


## v0.5.9 – Khu vực Trung tâm bảo hành
- Thêm trang tổng quan riêng cho vai trò Trung tâm bảo hành.
- Bổ sung hồ sơ trung tâm lưu trên thiết bị, danh sách kỹ thuật viên và danh sách khách hàng tổng hợp từ phiếu sửa chữa.
- Liên kết tiếp nhận và quản lý phiếu với quy trình phiếu sửa chữa hiện có.
- Lưu ý: chưa có tài khoản nhiều nhân viên, phân quyền hoặc đồng bộ máy chủ.
