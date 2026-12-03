# Lộ trình TOEIC ETS 2025 · Ms. Ngọc Huyền

10 đề TOEIC ETS 2025 (Listening Part 1–4, Reading Part 5–7) với audio, giải thích tiếng Việt, Sổ lỗi sai, Đồng nghĩa & Cụm từ. Học viên đăng nhập bằng Google, tiến độ tự lưu lên Firebase. Cài được như app trên điện thoại.

- `index.html`: trang đăng nhập. Học viên bấm **Đăng nhập bằng Google** bằng Gmail cô đã kích hoạt (danh sách ETS 2025, hoặc đang học lớp TOEIC Online 500+).
- `app.html`: lộ trình (chỉ mở được sau khi đăng nhập).
- `quan-ly.html`: trang cô thêm, khoá, gia hạn học viên, cài mã giải mã, khai báo Gmail giáo viên, xem tiến độ. Đăng nhập bằng tài khoản giáo viên My English Workspace.
- `huong-dan.html`: hướng dẫn học viên đăng nhập và cài app (in được).
- `data/*.enc`: nội dung đề đã mã hoá – ai mở file trên GitHub cũng không đọc được. Mã giải mã không nằm trong repo.
- `audio/`, `img/`: audio và hình Part 1, Part 3–4.
- `manifest.webmanifest`, `sw.js`, `icons/`: cài app lên màn hình điện thoại.

## Cài đặt một lần

### 1. Bật GitHub Pages
Repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **main** / **(root)** → **Save**. Sau 1–2 phút link là
`https://phamthingochuyen891997-jpg.github.io/ets2025-toeic/`

### 2. Rules trên Firebase
Đã thêm (03/12/2026) vào Firestore Rules của dự án **my-english-workspace-cf8d7**, mục `// ===== TOEIC ETS 2025 (lo trinh 10 de) =====`: các bảng `ets_students`, `ets_secret`, `ets_config`, `ets_progress`, `ets_results`. Học viên đang học lớp TOEIC Online 500+ (`t500Active()`) cũng được vào. Gmail giáo viên khai báo ở `ets_config/teachers` (trang quản lý) được xem tiến trình cả lớp.

### 3. Cài mã giải mã và Gmail giáo viên
Mở `quan-ly.html` → đăng nhập tài khoản giáo viên → mục **Cài đặt khóa học**:
- **Nhập / đổi mã giải mã tài liệu** → dán mã em Claude gửi → **Lưu mã**. Không chia sẻ mã cho ai.
- **Gmail giáo viên** → nhập Gmail cô dùng để đăng nhập Google vào lộ trình → **Lưu**.

### 4. Domain đăng nhập
Nếu Google báo `auth/unauthorized-domain`: Firebase Console → Authentication → Settings → **Authorized domains** → thêm `phamthingochuyen891997-jpg.github.io` (đã có sẵn nếu lớp 500+ đăng nhập được).
