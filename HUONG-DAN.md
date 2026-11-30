# Hướng dẫn website huyhoanglongthanh.com

## Cách website hoạt động

1. Nội dung (bài viết, dự án, quỹ đất, hạ tầng, thông tin cá nhân) nằm trên **GitHub**.
2. Bạn soạn và sửa nội dung ở **Pages CMS** (app.pagescms.org), giống viết bài Facebook.
3. Mỗi lần bấm **Lưu**, Cloudflare tự dựng lại website. Khoảng 1–2 phút sau, thay đổi xuất hiện trên huyhoanglongthanh.com.

## Cài đặt lần đầu (làm một lần)

### Bước 1: Tạo kho chứa trên GitHub
1. Đăng nhập github.com.
2. Bấm dấu **+** góc trên bên phải, chọn **New repository**.
3. Repository name: `huyhoanglongthanh`. Chọn **Private**. Bấm **Create repository**.
4. Ở trang vừa tạo, bấm link **uploading an existing file**.
5. Mở thư mục `tai-len-github` trên Desktop, chọn **tất cả** file và thư mục bên trong (Ctrl+A), kéo thả vào trang GitHub.
6. Kiểm tra danh sách có đủ: `.gitignore`, `.pages.yml`, `eleventy.config.js`, `package.json`, `package-lock.json`, `wrangler.jsonc`, thư mục `src`.
7. Bấm **Commit changes**.

Nếu thiếu `.pages.yml` hoặc `.gitignore`: bấm **Add file**, chọn **Create new file**, gõ đúng tên file, dán nội dung từ file trên máy, rồi **Commit changes**.

### Bước 2: Cho Cloudflare tự dựng website từ GitHub
1. Vào dash.cloudflare.com, chọn **Workers & Pages**, rồi `snowy-haze-4e87`.
2. Mở tab **Settings**, tìm mục **Build**, bấm **Connect** ở phần Git repository.
3. Chọn **GitHub**, cho phép Cloudflare truy cập kho `huyhoanglongthanh`.
4. Thiết lập:
   - Branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Root directory: để trống
5. Lưu lại. Cloudflare sẽ dựng website lần đầu, xem tiến trình ở tab **Deployments**.

### Bước 3: Kết nối trang soạn bài
1. Vào **app.pagescms.org**, bấm **Sign in with GitHub**.
2. Cho phép Pages CMS truy cập kho `huyhoanglongthanh`.
3. Chọn kho `huyhoanglongthanh`. Menu bên trái sẽ có: Bài viết, Dự án đang bán, Quỹ đất làm dự án, Hạ tầng, Thông tin cá nhân.

## Viết bài mới hằng ngày

1. Vào app.pagescms.org, chọn **Bài viết**, bấm **Add an entry** (Thêm bài).
2. Điền:
   - **Tiêu đề:** chứa từ khóa, ví dụ "Giá đất Lộc An Long Thành tháng 12/2026".
   - **Mô tả ngắn:** khoảng 150 ký tự, hiện trên kết quả Google.
   - **Ngày đăng.**
   - **Đường dẫn:** không dấu, ví dụ `gia-dat-loc-an`. Để trống thì tự tạo từ tiêu đề.
   - **Ảnh đại diện:** tải ảnh tự chụp lên.
   - **Nội dung bài:** dùng nút H2 cho tiêu đề mục, có thể chèn ảnh, bảng, link.
   - **Góc nhìn của mình, Câu hỏi thường gặp:** không bắt buộc nhưng tốt cho Google.
3. Bấm **Save**. Khoảng 1–2 phút sau bài lên website.

Muốn viết trước rồi đăng sau: bật **Bản nháp**. Bài nháp không hiện trên website.

## Mẹo SEO khi viết
- Mỗi bài một từ khóa chính. Đặt từ khóa trong tiêu đề, mô tả, đoạn đầu và ít nhất một tiêu đề mục.
- Viết từ 800 chữ trở lên, có số liệu thật và nguồn.
- Dùng ảnh tự chụp, điền mô tả ảnh.
- Trong bài mới, chèn link về bài "Giá đất Long Thành" và "Nhà phố Long Thành".
- Không đổi đường dẫn của bài đã đăng.

## Thư mục trên máy
- `src/`: toàn bộ nội dung và giao diện.
- `tai-len-github/`: bản sạch để tải lên GitHub lần đầu.
- `ban-cu/`: bản website cũ (dạng tĩnh), giữ để dự phòng.
