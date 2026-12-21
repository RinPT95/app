# Nhật ký cập nhật RinApp · rinapp.ap.net

## v12.0.0 (21/12/2026)
- Bổ sung hệ thống **Cập nhật tự động 2 tầng** (Máy chủ + Trình duyệt):
  - **Tầng Máy chủ (0% lỗi 403 Rate Limit):** Thêm `tools/sync_github_catalog.py` và workflow `.github/workflows/sync-catalog.yml` chạy tự động mỗi 6 giờ + chạy tay 1-Click, tự đồng bộ toàn bộ phần mềm mới, phiên bản mới, tệp cài đặt, mã SHA-256 và logo thật vào `data/live-catalog.json` rồi tự động xuất bản lại GitHub Pages.
  - **Tầng Trình duyệt (Cập nhật tức thì):** Nâng cấp nút thành dạng pill nổi bật **`Cập nhật mới nhất`** trên thanh điều hướng, thêm nút **`Cập nhật ngay`** và công tắc **`Tự động cập nhật`** ngay trên thanh danh mục sản phẩm (tự kiểm tra khi mở lại tab và theo chu kỳ nền, chủ động gọi cập nhật Service Worker).
- Sửa 5 lỗi gốc rễ từ v11.0.0:
  - Mở khóa tự động nâng cấp cho **RinFix** (`allowRemoteUpgrade: true`, nâng sẵn v2.0.2) trong khi giữ nguyên bản `.zip` cục bộ làm dự phòng an toàn.
  - Mở rộng tự động phát hiện phần mềm mới trên `RinPT95` cho cả bản phát hành tệp binary, bản phát hành Tag/Source và ứng dụng Web có `homepage`.
  - Chặn lỗi cache `null` khi chạm giới hạn API 403 / mất mạng; thông báo Toast và thanh trạng thái trung thực số phần mềm mới & bản nâng cấp vừa nhận.
  - Gỡ bỏ quy tắc ẩn nút cập nhật ở màn hình nhỏ (`<= 370px`) và gỡ hardcode `amperes-pro-` trong `js/app.js` (quản lý 100% qua `data/apps.json`).

## v11.0.0 (21/12/2026)
- **Tích hợp bộ quy tắc `CLAUDE.md` (từ dự án `RinPDF-Pro`) và `.agents/rules/quytrinhcode.md` (v2.0 Ultimate):** Thiết lập kỷ luật kỹ thuật, khóa hồi quy `[LOCKED & SIGNED]` và kiểm thử tự động 100%.
- **Đồng bộ dấu bản quyền mới toàn hệ thống:** `Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai` tại Header, Hero, Footer, cửa sổ chi tiết phần mềm, hộp Link ngắn & QR, `404.html`, `manifest.webmanifest`, siêu dữ liệu SEO/JSON-LD và trang quản trị.
- **Sửa triệt để lỗi đẩy GitHub Pages thành Link Online:**
  - Chuyển tệp `CNAME` gốc sang `config/CNAME.custom` và thêm `.nojekyll` để link chính thức **`https://rinpt95.github.io/app`** hoạt động ngay lập tức với SSL chuẩn mà không bị lỗi chuyển hướng khi chưa trỏ DNS riêng.
  - Chuẩn hóa toàn bộ đường dẫn tài nguyên trong `index.html`, `404.html`, `manifest.webmanifest`, `sw.js` (`v11-0`) sang tương đối `./`, tương thích hoàn hảo trên cả thư mục con `/app/` lẫn tên miền gốc `rinapp.ap.net`.
  - Bổ sung `enablement: true` và bước chạy `python3 tools/selftest.py` tự động trong `.github/workflows/deploy-pages.yml`.
  - Trang bị bộ xuất bản 1-Click `PUSH_TO_GITHUB_1CLICK.bat` + `tools/push_github.ps1` tự kiểm tra DNS, tự tạo kho/kích hoạt Pages và tự tạo link rút gọn `is.gd`.
- **Tích hợp Link Web Ngắn Gọn & Mã QR SVG Offline đa thiết bị:** Tạo mã QR chuẩn ISO/IEC 18004 ngay trên trình duyệt không cần Internet, cho phép chọn trang chủ hoặc từng phần mềm lẻ, sao chép link 1 chạm, rút gọn siêu ngắn `is.gd` và tải ảnh thẻ QR `.PNG` gửi qua Zalo/Messenger.
- **Nâng cấp độ chính xác & giao diện Liquid Glass UI:** Tự động nhận diện hệ điều hành/kiến trúc máy (Windows 64-bit, Windows 32-bit x86, macOS, iOS, Android) để chọn đúng bộ cài; cập nhật phiên bản & mã băm `SHA-256` thực tế cho `RinPDF Pro v5.5.2`, `RinKey v2.10.0`, `ScannerRin v5.2.0`, `Rin ConvertPDF v1.1.0`; tìm kiếm tiếng Việt không dấu tức thì (`Ctrl+K` / `/`).

## v10.1.0 (20/12/2026)
- Khóa chặt 2 ô lệnh chạy Windows PowerShell (`irm rinpt95.github.io/pc|iex`) và Command Prompt CMD (`powershell -NoProfile -ExecutionPolicy Bypass -Command "irm rinpt95.github.io/pc|iex"`) chỉ hiển thị duy nhất trong ứng dụng **RinPC Audit**.
- Loại bỏ và ẩn tuyệt đối 2 ô lệnh này trên toàn bộ các ứng dụng còn lại (cả CSS `.modal-block[hidden] { display: none !important; }` lẫn xóa sạch DOM khi mở ứng dụng khác hoặc đóng hộp thoại).
- Ngăn đồng bộ nền ghi đè 2 dòng lệnh chuẩn của RinPC Audit.

## v10.0.0 (20/12/2026)
- Bổ sung ứng dụng RinPC Audit ở chế độ chỉ hướng dẫn chạy trực tiếp bằng PowerShell / CMD.
- Giữ chuẩn 3 lựa chọn tải trực tiếp cho ScannerRin: iOS, Android và PC.
- Bổ sung ứng dụng RinFix (Word & Excel Add-in 1-Click).
- Mở rộng toàn diện mục Giới thiệu phần mềm & Điểm nổi bật cho RinKey, RinPDF Pro, Office Chuẩn Nghị định 30 và RinWord Fix Add-in.
