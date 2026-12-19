# FixTrack AI – Prototype 0.3.0

## Có gì mới
- Giữ nguyên quản lý phiếu, kho kiến thức, checklist và sao lưu dữ liệu của bản 0.2.1.
- Thêm nút **Phân tích bằng AI trực tuyến**.
- Hỗ trợ gửi triệu chứng, hãng, model, mã lỗi, số đo và một ảnh đến AI.
- Có thể lưu câu trả lời AI vào Kho kiến thức.
- Thêm cấu hình URL máy chủ trong mục Cài đặt.

## Quan trọng
GitHub Pages chỉ lưu giao diện. Không đặt OpenAI API key trong `app.js`, `index.html` hoặc bất kỳ tệp công khai nào. API key phải được lưu dưới dạng Secret ở Cloudflare Worker. Bản này cần triển khai Worker mới thì AI trực tuyến mới hoạt động; nếu chưa cấu hình, checklist cũ vẫn hoạt động.

## Triển khai giao diện
1. Giải nén ZIP.
2. Tải toàn bộ nội dung thư mục `fixtrack-ai` lên repository GitHub Pages, ghi đè các tệp cũ.
3. Vào Settings → Pages, giữ branch `main` và thư mục `/ (root)`.
4. Chờ GitHub Pages deploy xong.

## Triển khai máy chủ AI (Cloudflare Workers)
1. Tạo tài khoản Cloudflare và mở Workers & Pages → Create → Worker.
2. Đưa nội dung `worker/worker.js` vào mã Worker.
3. Trong Settings → Variables and Secrets, thêm Secret tên `OPENAI_API_KEY` với API key của OpenAI. Không gửi API key cho người khác và không dán vào GitHub.
4. Thêm biến `OPENAI_MODEL` (ví dụ `gpt-6.3-astra`) và `ALLOWED_ORIGIN` = `https://duonghoan888.github.io`.
5. Deploy Worker. Địa chỉ sẽ có dạng `https://ten-worker.ten-tai-khoan.workers.dev`.
6. Trong FixTrack AI → Cài đặt, nhập URL Worker, bấm Lưu địa chỉ máy chủ.
7. Mở Chẩn đoán, nhập ca thử và bấm **Phân tích bằng AI trực tuyến**.

Có thể dùng `wrangler.toml` làm cấu hình nếu triển khai bằng Wrangler. Đặt API key bằng secret, ví dụ `npx wrangler secret put OPENAI_API_KEY`.

## Bảo mật và giới hạn bản thử nghiệm
- API key chỉ ở Worker; trình duyệt chỉ biết URL Worker.
- `ALLOWED_ORIGIN` giới hạn domain gọi API, nhưng không phải xác thực người dùng; người khác vẫn có thể gọi từ công cụ ngoài trình duyệt. Trước khi phát hành rộng cần thêm đăng nhập, giới hạn tốc độ và hạn mức sử dụng.
- Ảnh được nén JPEG phía trình duyệt trước khi gửi. Không gửi ảnh chứa thông tin cá nhân không cần thiết.
- Worker yêu cầu `store: false`. Chi phí API được tính theo tài khoản API của bạn; đặt hạn mức/giám sát chi phí ở nền tảng API.
- Kết quả AI chỉ là gợi ý. Luôn xác minh bằng service manual và phép đo thực tế; không thay linh kiện chỉ dựa trên câu trả lời AI.
- Dữ liệu phiếu và ghi chú vẫn nằm trong localStorage trên thiết bị; tiếp tục sao lưu định kỳ.

## Kiểm tra
- `node --check app.js`
- `node --check worker/worker.js`
