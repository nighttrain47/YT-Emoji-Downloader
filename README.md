# Member Emoji Downloader for YouTube

Tiện ích mở rộng trình duyệt (Manifest V3) hỗ trợ **Firefox**, **Chrome**, **Edge**, **Brave** và **Cốc Cốc**, giúp tự động quét toàn bộ huy hiệu gắn bó (loyalty badges) và biểu tượng cảm xúc tùy chỉnh (custom emojis) hội viên trên YouTube, nâng độ phân giải lên **512x512** và tải về gọn gàng theo từng thư mục kênh.

---

## Tính năng nổi bật

- Tự động phát hiện huy hiệu & emoji hội viên trong cả hộp thoại **Tham gia (Join)** lẫn hộp thoại **Đặc quyền của bạn** (kênh đã đăng ký hội viên tại tab `/membership`).
- Lọc bỏ avatar kênh, thanh bên, ảnh minh họa và các biểu tượng trùng lặp.
- Tự động chuẩn hóa URL ảnh lên kích thước **512x512**.
- Hỗ trợ tải lẻ từng biểu tượng hoặc **Tải tất cả** chỉ với một cú nhấp chuột.
- Tự động gom tệp theo thư mục từng kênh:
  `Downloads/{Tên kênh}/{Tên kênh}_emoji_01.png`
- Hoạt động hoàn toàn cục bộ trên trình duyệt — **không thu thập bất kỳ dữ liệu người dùng nào**.

---

## Hướng dẫn cài đặt

### Cách 1: Cài trên Firefox
- **Tải từ kho tiện ích Firefox Add-ons (AMO):** *(cập nhật link AMO sau khi được duyệt)*
- **Hoặc cài tạm từ mã nguồn:**
  1. Tải hoặc clone repository này về máy.
  2. Mở Firefox, nhập `about:debugging#/runtime/this-firefox` vào thanh địa chỉ.
  3. Bấm **Load Temporary Add-on...** → chọn tệp `manifest.json`.

### Cách 2: Cài trên Chrome / Edge / Brave / Cốc Cốc
1. Tải gói `member-emoji-downloader-chrome-x.x.x.zip` tại mục **Releases** (hoặc tự build bằng `build-chrome.ps1`) rồi giải nén ra một thư mục cố định.
2. Mở trình duyệt và truy cập:
   - Chrome / Brave / Cốc Cốc: `chrome://extensions`
   - Edge: `edge://extensions`
3. Bật **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên bên phải.
4. Bấm **Tải tiện ích đã giải nén (Load unpacked)** → chọn thư mục vừa giải nén.

---

## Cách sử dụng

1. Truy cập một kênh YouTube có bật tính năng Hội viên (Membership).
2. Bấm nút **Tham gia (Join)** *(hoặc mở bảng **Đặc quyền của bạn** trong tab Hội viên nếu bạn đã đăng ký)* để danh sách huy hiệu & emoji hiển thị trên màn hình.
3. Nhấp vào biểu tượng **Member Emoji Downloader** trên thanh công cụ trình duyệt để xem trước và bấm **Tải về** từng ảnh hoặc **Tải tất cả**.

> **Lưu ý:** Nếu trình duyệt đang bật tùy chọn *"Hỏi vị trí lưu trước khi tải xuống từng tệp"*, hãy tạm tắt mục này trong phần Cài đặt Tải xuống để tránh hiện nhiều hộp thoại xác nhận khi bấm **Tải tất cả**.

---

## Tự đóng gói (Build)

Trên Windows (PowerShell):

```powershell
# Đóng gói bản nộp lên Firefox Add-ons (AMO)
powershell -ExecutionPolicy Bypass -File .\build-firefox.ps1

# Đóng gói bản cho Chrome / Edge / Brave / Cốc Cốc
powershell -ExecutionPolicy Bypass -File .\build-chrome.ps1
```

Các tệp `.zip` đầu ra sẽ nằm trong thư mục `dist/`.

---

## Giấy phép

Phát hành theo giấy phép [MIT License](LICENSE).
