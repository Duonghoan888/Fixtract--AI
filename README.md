# FixTrack AI – Prototype 0.2.0

Ứng dụng PWA tiếng Việt dành cho thợ sửa chữa điện lạnh và điện tử.

## Chức năng hiện có
- Trang tổng quan và điều hướng di động.
- Quy trình khoanh vùng nguyên nhân theo nhóm thiết bị và triệu chứng.
- Checklist kiểm tra từng bước, có thể đánh dấu và lưu tiến độ vào ca chẩn đoán.
- Cảnh báo an toàn khi kiểm tra nguồn, inverter và mạch công suất.
- Chưa phải AI trực tuyến; kết quả là gợi ý dựa trên quy tắc cơ bản.
- Lưu ca chẩn đoán.
- Tạo, cập nhật trạng thái và xóa phiếu sửa chữa.
- Kho ghi chú kỹ thuật cá nhân.
- Công cụ tính dòng điện theo định luật Ohm và công suất DC.
- Xuất/nhập bản sao lưu JSON.
- PWA và cache cơ bản để hỗ trợ sử dụng ngoại tuyến sau lần tải đầu.

## Chạy thử
PWA cần được chạy qua HTTPS hoặc localhost. Có thể dùng GitHub Pages:
1. Tạo repository GitHub mới.
2. Tải toàn bộ file trong thư mục này lên thư mục gốc repository.
3. Vào Settings → Pages, chọn deploy từ branch chính và thư mục root.
4. Mở URL GitHub Pages trên Android Chrome.

Để thử trên máy tính, chạy một static server trong thư mục này, ví dụ `python -m http.server 8000`, sau đó mở `http://localhost:8000`.

## Lưu ý quan trọng
- Dữ liệu hiện được lưu trong localStorage của trình duyệt trên thiết bị; cần xuất backup định kỳ. Xóa dữ liệu trình duyệt có thể làm mất dữ liệu.
- Chưa có tài khoản, đồng bộ cloud, thanh toán, AdMob hoặc kết nối mô hình AI thật.
- Không đặt khóa API bí mật trong `app.js` hoặc mã chạy trên trình duyệt. Muốn bật AI thật cần backend giữ khóa API, xác thực người dùng, giới hạn lượt gọi và kiểm soát chi phí.
- Chưa phải bản phát hành Google Play. Cần kiểm thử bảo mật, quyền riêng tư, đồng bộ, hiệu năng và đóng gói Android trước khi phát hành.
