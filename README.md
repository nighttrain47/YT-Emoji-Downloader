<p align="center">
  <img src="icons/icon-128.png" alt="Member Emoji Downloader for YouTube" width="96" height="96">
</p>

<h1 align="center">Member Emoji Downloader for YouTube</h1>

<p align="center">
  Browser extension (Manifest V3) for <b>Firefox</b>, <b>Chrome</b>, <b>Edge</b>, <b>Brave</b>, and <b>Cốc Cốc</b> to scan, upscale to <b>512×512</b>, and download YouTube channel membership badges &amp; custom emojis into per-channel folders.<br>
  <i>Extension trình duyệt (Firefox &amp; Chrome) tự động quét, nâng lên 512px và tải xuống huy hiệu &amp; emoji hội viên YouTube theo từng thư mục kênh.</i>
</p>

<p align="center">
  <a href="#english">English</a> • <a href="#tiếng-việt">Tiếng Việt</a>
</p>

---

## English

### Features
- **Works for both non-members and members**: Detects loyalty badges and custom emojis in both the **Join** dialog and the **Membership Perks** dialog (for channels you are already a member of on the `/membership` tab), as well as the emoji picker.
- **Smart filtering**: Excludes sidebar subscriptions, channel/user avatars, banners, decorative illustrations, and duplicate URLs.
- **High-resolution upscaling**: Automatically upgrades image URLs to **512×512**.
- **One-click download**: Download individual emojis or **Download All** in one click.
- **Per-channel folder organization**: Automatically saves files to:
  ```text
  Downloads/{Channel Name}/{Channel Name}_emoji_01.png
  ```
- **Privacy-first**: Runs 100% locally in your browser — collects zero user data.

### Installation

#### Firefox
- **From Firefox Add-ons (AMO)**: *(Add your AMO link here once approved)*
- **Or load temporarily from source**:
  1. Download or clone this repository.
  2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
  3. Click **Load Temporary Add-on...** and select `manifest.json`.

#### Chrome / Edge / Brave / Cốc Cốc
1. Download `member-emoji-downloader-chrome-x.x.x.zip` from [**Releases**](https://github.com/nighttrain47/YT-Emoji-Downloader/releases) (or build it yourself with `build-chrome.ps1`) and extract it to a permanent folder.
2. Open your browser's extensions page:
   - Chrome / Brave / Cốc Cốc: `chrome://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the extracted folder.

### How to Use
1. Open any YouTube channel with Memberships enabled.
2. Click **Join** *(or open your **Perks** dialog on the `/membership` tab if you are already a member)* so the badges and custom emojis appear on screen.
3. Click the **Member Emoji Downloader** icon on your toolbar to preview and download individual emojis or click **Download All**.

> **Tip:** If your browser prompts for a save location on every file when clicking **Download All**, temporarily disable *"Ask where to save each file before downloading"* in your browser's Download settings.

### Building Packages (Windows PowerShell)
```powershell
# Build Firefox Add-ons (AMO) package
powershell -ExecutionPolicy Bypass -File .\build-firefox.ps1

# Build Chrome / Edge / Brave / Cốc Cốc package
powershell -ExecutionPolicy Bypass -File .\build-chrome.ps1
```
Output `.zip` packages are generated inside the `dist/` directory.

---

## Tiếng Việt

### Tính năng nổi bật
- **Hỗ trợ cả chưa đăng ký lẫn đã đăng ký hội viên**: Tự động nhận diện huy hiệu gắn bó (loyalty badges) và biểu tượng cảm xúc tùy chỉnh (custom emojis) trong cả hộp thoại **Tham gia (Join)**, hộp thoại **Đặc quyền của bạn** (tại tab `/membership` của kênh đã tham gia) và bảng chọn emoji.
- **Lọc thông minh**: Loại bỏ avatar kênh ở cột đăng ký, avatar người dùng, ảnh banner, ảnh minh họa và các biểu tượng trùng lặp.
- **Tự động nâng nét 512×512**: Chuẩn hóa đường dẫn ảnh lên kích thước **512×512**.
- **Tải nhanh tiện lợi**: Tải lẻ từng ảnh hoặc bấm **Tải tất cả** chỉ với một cú nhấp chuột.
- **Tự động chia thư mục theo từng kênh**:
  ```text
  Downloads/{Tên kênh}/{Tên kênh}_emoji_01.png
  ```
- **Riêng tư tuyệt đối**: Chạy hoàn toàn cục bộ trên trình duyệt — **không thu thập bất kỳ dữ liệu người dùng nào**.

### Hướng dẫn cài đặt

#### Firefox
- **Cài từ Firefox Add-ons (AMO)**: *(Cập nhật link AMO sau khi được duyệt)*
- **Hoặc cài tạm từ mã nguồn**:
  1. Tải hoặc clone repository này về máy.
  2. Mở Firefox, nhập `about:debugging#/runtime/this-firefox` vào thanh địa chỉ.
  3. Bấm **Load Temporary Add-on...** → chọn tệp `manifest.json`.

#### Chrome / Edge / Brave / Cốc Cốc
1. Tải tệp `member-emoji-downloader-chrome-x.x.x.zip` tại mục [**Releases**](https://github.com/nighttrain47/YT-Emoji-Downloader/releases) (hoặc tự đóng gói bằng `build-chrome.ps1`) rồi giải nén ra một thư mục cố định.
2. Mở trang quản lý tiện ích của trình duyệt:
   - Chrome / Brave / Cốc Cốc: `chrome://extensions`
   - Edge: `edge://extensions`
3. Bật **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên bên phải.
4. Bấm **Tải tiện ích đã giải nén (Load unpacked)** → chọn thư mục vừa giải nén.

### Cách sử dụng
1. Truy cập một kênh YouTube có bật tính năng Hội viên (Membership).
2. Bấm nút **Tham gia (Join)** *(hoặc mở bảng **Đặc quyền của bạn** ở tab `/membership` nếu đã là hội viên)* để danh sách huy hiệu & emoji hiển thị trên màn hình.
3. Nhấp vào biểu tượng **Member Emoji Downloader** trên thanh công cụ để xem trước và bấm **Tải về** từng ảnh hoặc **Tải tất cả**.

> **Lưu ý:** Nếu trình duyệt đang bật tùy chọn *"Hỏi vị trí lưu trước khi tải xuống từng tệp"*, hãy tạm tắt mục này trong phần Cài đặt Tải xuống để tránh hiện nhiều hộp thoại xác nhận khi bấm **Tải tất cả**.

### Tự đóng gói (Windows PowerShell)
```powershell
# Đóng gói bản nộp lên Firefox Add-ons (AMO)
powershell -ExecutionPolicy Bypass -File .\build-firefox.ps1

# Đóng gói bản cho Chrome / Edge / Brave / Cốc Cốc
powershell -ExecutionPolicy Bypass -File .\build-chrome.ps1
```
Các tệp `.zip` đầu ra sẽ nằm trong thư mục `dist/`.

---

## License

Released under the [MIT License](LICENSE).
