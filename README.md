# 💌 Website Thiệp Cưới Online - Kim Ngọc Wedding Invitation

Website thiệp cưới online được thiết kế theo mẫu từ **thiepcuoi.online** với giao diện đẹp mắt, responsive và dễ sử dụng.

![Wedding Invitation](https://img.shields.io/badge/Version-1.0.0-pink)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Prototype-green)

---

## 📋 Mục Lục

- [Tính năng](#-tính-năng)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Hướng dẫn sử dụng](#-hướng-dẫn-sử-dụng)
- [Deploy website](#-deploy-website)
- [Tùy chỉnh](#-tùy-chỉnh)
- [Nâng cao](#-nâng-cao)

---

## ✨ Tính Năng

### 🎨 Giao diện
- ✅ Header với logo branding
- ✅ Hero section với buttons nổi bật
- ✅ Danh sách mẫu thiệp (4 templates)
- ✅ Section tính năng nổi bật
- ✅ Footer với thông tin liên hệ
- ✅ Responsive trên mọi thiết bị

### 🎯 Chức năng
- ✅ Modal xem video slideshow
- ✅ Modal album nhạc cưới
- ✅ Chọn mẫu thiệp với confirmation
- ✅ Hover effects và animations
- ✅ Smooth scroll
- ✅ Notification system

---

## 📁 Cấu Trúc Dự Án

```
wedding-invitation/
│
├── index.html          # Trang chính
├── styles.css          # Stylesheet
├── script.js           # JavaScript
└── README.md           # Hướng dẫn
```

---

## 🚀 Hướng Dẫn Sử Dụng

### Cách 1: Mở trực tiếp (Đơn giản nhất)

1. **Mở file `index.html`** trong trình duyệt:
   - Windows: Click đúp vào file
   - Hoặc drag file vào Chrome/Firefox/Edge

2. **Xem kết quả**:
   - Website sẽ hiển thị với đầy đủ giao diện
   - Click vào các buttons để xem modal
   - Click vào mẫu thiệp để chọn

### Cách 2: Sử dụng Live Server (Khuyến nghị cho dev)

1. **Cài đặt VS Code extension "Live Server"**

2. **Mở project trong VS Code**:
   ```
   File → Open Folder → Chọn wedding-invitation
   ```

3. **Click phải vào `index.html` → "Open with Live Server"**

4. **Website tự động mở** tại `http://127.0.0.1:5500`

---

## 🌐 Deploy Website (Đưa lên mạng)

### Option 1: GitHub Pages (Miễn phí ⭐)

```bash
# Bước 1: Tạo GitHub account (nếu chưa có)
# https://github.com

# Bước 2: Tạo repository mới
# Tên: wedding-invitation
# Visibility: Public

# Bước 3: Upload files lên GitHub
# - Vào repository → Add file → Upload files
# - Chọn tất cả files (index.html, styles.css, script.js)
# - Commit changes

# Bước 4: Enable GitHub Pages
# - Settings → Pages
# - Source: Deploy from branch
# - Branch: main → Save

# Bước 5: Truy cập website
# https://yourusername.github.io/wedding-invitation/
```

### Option 2: Netlify (Miễn phí, dễ dùng)

```bash
# Bước 1: Tạo account tại https://netlify.com

# Bước 2: Drag & drop folder wedding-invitation
# vào khu vực "Drop folder here"

# Bước 3: Website online ngay lập tức!
# URL: https://random-name.netlify.app
```

### Option 3: Vercel (Miễn phí)

```bash
# Bước 1: Cài đặt Vercel CLI
npm install -g vercel

# Bước 2: Deploy
cd wedding-invitation
vercel

# Bước 3: Follow hướng dẫn trên terminal
```

### Option 4: Hosting Việt Nam (Trả phí)

| Nhà cung cấp | Giá/tháng | Link |
|-------------|-----------|------|
| AZDigi | ~100k | azdigi.com |
| iNET | ~120k | inet.vn |
| HostVN | ~90k | hostvn.vn |
| Mat Bao | ~150k | matbao.net |

---

## 🎨 Tùy Chỉnh

### Đổi màu sắc chủ đạo

Mở `styles.css`, tìm phần `:root` và thay đổi:

```css
:root {
    --primary-color: #8B1538;    /* Màu đỏ đô */
    --secondary-color: #D4AF37;  /* Màu vàng gold */
    --text-color: #333;
    --light-bg: #FFF5F8;
}
```

### Đổi logo

Mở `index.html`, tìm phần `.logo-icon` và thay đổi text:

```html
<div class="logo-icon">KN</div>  <!-- Đổi thành chữ khác -->
```

### Thêm mẫu thiệp mới

Copy một trong các `.template-card` và thay đổi nội dung:

```html
<div class="template-card" onclick="selectTemplate('mau-moi')">
    <div class="template-preview">
        <!-- Nội dung preview -->
    </div>
    <h3 class="template-name">Tên mẫu mới</h3>
    <p class="template-desc">Mô tả mẫu</p>
</div>
```

### Đổi thông tin liên hệ

Sửa phần `<footer>` trong `index.html`:

```html
<p><i class="fas fa-phone"></i> Hotline: 090x.xxx.xxx</p>
<p><i class="fas fa-envelope"></i> Email: your@email.com</p>
<p><i class="fas fa-map-marker-alt"></i> Địa chỉ: TP. Hồ Chí Minh</p>
```

---

## 🔧 Nâng Cao

### Thêm chức năng tạo thiệp online

Để phát triển thành website hoàn chỉnh như thiepcuoi.online, bạn cần:

#### Backend (Server-side)
- **Node.js + Express** hoặc **PHP (Laravel)**
- **Database**: MySQL hoặc MongoDB
- **Authentication**: User login/register

#### Frontend Features
- **Form nhập thông tin**: Cô dâu, chú rể, ngày cưới
- **Upload ảnh**: Thư viện ảnh cưới
- **Template editor**: Kéo-thả với Fabric.js hoặc Konva.js
- **Preview real-time**: Cập nhật thiệp ngay khi nhập liệu

#### Các APIs cần thiết
- **Cloudinary/AWS S3**: Lưu trữ ảnh
- **SendGrid**: Gửi email thiệp
- **Stripe/PayPal**: Thanh toán online

### Học liệu miễn phí

| Chủ đề | Link học |
|--------|----------|
| HTML/CSS cơ bản | https://freecodecamp.org |
| JavaScript | https://javascript.info |
| React.js | https://react.dev/learn |
| Node.js | https://nodejs.org/docs |
| PHP Laravel | https://laravel.com/docs |

---

## 📱 Test trên Mobile

### Cách test responsive:

1. **Chrome DevTools**:
   - F12 → Click icon mobile/tablet
   - Chọn device để xem responsive

2. **Test trên device thật**:
   - Deploy lên Netlify/GitHub Pages
   - Mở link trên điện thoại

---

## 🐛 Troubleshooting

### Lỗi thường gặp:

**1. Styles không load**
```
→ Kiểm tra đường dẫn file CSS trong index.html
→ Đảm bảo styles.css cùng folder với index.html
```

**2. JavaScript không chạy**
```
→ Mở Console (F12) xem lỗi
→ Kiểm tra đường dẫn script.js
```

**3. Font không hiển thị**
```
→ Cần kết nối internet để load Google Fonts
→ Hoặc download font về local
```

---

## 📞 Liên Hệ

Nếu bạn cần hỗ trợ thêm:

- 📧 Email: contact@thiepcuoi.online
- 📱 Hotline: 090x.xxx.xxx
- 🌐 Website: https://thiepcuoi.online

---

## 📄 License

MIT License - Tự do sử dụng và chỉnh sửa cho mục đích cá nhân và thương mại.

---

## 🎉 Cảm Ơn!

Cảm ơn bạn đã sử dụng template này! Chúc bạn có một website thiệp cưới đẹp và ý nghĩa! 💕

**Made with ❤️ for Kim Ngọc Wedding Invitation**
