/* ==========================================================================
   RinApp Web Portal · v12.0.0 Architectural Liquid Glass Engine
   Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai
   ========================================================================== */

const FALLBACK_DATA = {
  "site": {
    "domain": "rinapp.ap.net",
    "baseUrl": "https://rinpt95.github.io/app",
    "copyrightText": "Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai",
    "authorName": "Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai",
    "facebookUrl": "https://www.facebook.com/rinnpham.81/",
    "githubOwner": "RinPT95",
    "enableGithubApi": true,
    "enableGithubLogoSync": true,
    "autoDiscoverGithubRepos": true,
    "ignoreRepos": [
      "app",
      "pc",
      "rinapp-web",
      "rinapp.ap.net",
      "rinapp",
      "RinPT95",
      "rinpt95.github.io",
      "RinPT95.github.io",
      "Amperes-pro-"
    ],
    "updatedAt": "2026-12-21",
    "version": "12.0.0",
    "primaryUrl": "https://rinpt95.github.io/app/",
    "shortDisplay": "rinpt95.github.io/app",
    "shortUrl": "https://is.gd/chiNiN",
    "customDomain": "rinapp.ap.net",
    "useCustomDomain": false,
    "githubRepoName": "app",
    "organization": "BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai",
    "enableAutoSync": true,
    "autoSyncIntervalMinutes": 10,
    "liveCatalogPath": "./data/live-catalog.json"
  },
  "apps": [
    {
      "id": "rinpc-audit",
      "name": "RinPC Audit",
      "version": "PowerShell / CMD",
      "category": "Hệ thống & Chẩn đoán",
      "type": "cli-guide",
      "noDownload": true,
      "featured": true,
      "shortDesc": "Công cụ kiểm tra, chẩn đoán toàn diện phần cứng, ổ đĩa, bộ nhớ và hiệu năng máy tính Windows chạy trực tiếp qua PowerShell hoặc CMD — không cần tải hay cài đặt.",
      "overview": "RinPC Audit là công cụ kiểm toán và chẩn đoán sức khỏe máy tính Windows siêu gọn nhẹ chạy trực tiếp trên cửa sổ dòng lệnh (Windows PowerShell hoặc Command Prompt — CMD). Người dùng không cần tải bộ cài đặt hay cài phần mềm vào máy, không để lại tệp rác hệ thống mà vẫn kiểm tra đầy đủ thông số phần cứng, dung lượng ổ đĩa, bộ nhớ đệm, tình trạng pin, mạng và dịch vụ đang chạy chỉ bằng một dòng lệnh duy nhất.",
      "highlights": [
        "Chạy trực tiếp 100% qua Windows PowerShell hoặc CMD chỉ với 1 dòng lệnh — không cần tải tệp cài đặt và không làm nặng máy.",
        "Quét nhanh thông số phần cứng cốt lõi: CPU, RAM, bo mạch chủ, card đồ họa, serial thiết bị, trạng thái kích hoạt Windows và dung lượng trống các phân vùng ổ đĩa.",
        "Kiểm tra sức khỏe ổ cứng (SSD/HDD), tình trạng pin laptop, nhiệt độ/hiệu năng, danh sách ứng dụng khởi động cùng Windows và các vùng bộ nhớ đệm chiếm dung lượng ổ C.",
        "Kiểm tra cấu hình mạng, kết nối Internet, DNS, tiến trình chạy nền bất thường và xuất báo cáo trực quan gọn gàng ngay trên màn hình dòng lệnh.",
        "An toàn tuyệt đối: chỉ đọc và phân tích hệ thống, không tự ý sửa đổi hay xóa dữ liệu cá nhân của người dùng."
      ],
      "os": "Windows 10 / 11 (PowerShell / CMD)",
      "size": "Chạy trực tiếp qua lệnh",
      "updatedAt": "2026-12-20",
      "icon": "assets/icons/rinpc-audit.svg",
      "cover": "assets/showcase/rinpc-audit-stage.png",
      "githubRepo": "RinPT95/RinPC-Audit",
      "altGithubRepos": [
        "RinPT95/RinPCAudit",
        "RinPT95/rinpc-audit"
      ],
      "githubLogoPath": "",
      "logoHints": [
        "rinpc",
        "audit",
        "logo",
        "icon"
      ],
      "downloadUrl": "",
      "localDownload": false,
      "cliCommands": {
        "powershell": "irm rinpt95.github.io/pc|iex",
        "cmd": "powershell -NoProfile -ExecutionPolicy Bypass -Command \"irm rinpt95.github.io/pc|iex\""
      },
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 (32-bit / 64-bit).",
        "Môi trường chạy: Windows PowerShell 5.1 trở lên (cài sẵn trên mọi máy Windows) hoặc Command Prompt (CMD).",
        "Kết nối mạng: Yêu cầu có kết nối Internet để nạp kịch bản kiểm tra mới nhất vào bộ nhớ RAM khi chạy.",
        "Quyền khuyến nghị: Nên mở PowerShell / CMD bằng quyền Quản trị viên (Run as administrator) để đọc đầy đủ thông số phần cứng, ổ đĩa và dịch vụ hệ thống."
      ],
      "installSteps": [
        "Bước 1 (Mở PowerShell hoặc CMD): Nhấn phím Windows trên bàn phím, gõ PowerShell (hoặc gõ cmd nếu muốn dùng Command Prompt) → nhấp chuột phải vào ứng dụng → chọn Run as administrator (Chạy với quyền quản trị) rồi bấm Yes.",
        "Bước 2 (Sao chép lệnh): Bấm nút [Sao chép lệnh] ở ô Lệnh chạy trên Windows PowerShell (Khuyên dùng) hoặc ô Lệnh chạy trên Command Prompt (CMD) phía trên.",
        "Bước 3 (Dán lệnh và chạy): Nhấp chuột vào cửa sổ PowerShell (hoặc CMD), nhấn Ctrl + V (hoặc nhấp chuột phải) để dán lệnh rồi nhấn phím Enter.",
        "Bước 4 (Xem kết quả kiểm tra): Chờ vài giây để RinPC Audit tự động quét toàn bộ hệ thống và in bảng báo cáo chẩn đoán chi tiết. Sau khi xem xong chỉ cần đóng cửa sổ dòng lệnh, không cần gỡ cài đặt."
      ]
    },
    {
      "id": "scannerrin",
      "name": "ScannerRin",
      "version": "5.2.0",
      "category": "Quét tài liệu & Đa nền tảng",
      "type": "multiplatform",
      "featured": true,
      "shortDesc": "Ứng dụng quét tài liệu A4, thẻ căn cước 1 mặt / 2 mặt chuẩn tỷ lệ thật, trích xuất chữ OCR và in ấn chuẩn 1:1 — hỗ trợ chọn tải 3 phiên bản iOS, Android và PC.",
      "overview": "ScannerRin biến điện thoại hoặc máy tính thành máy quét tài liệu hành chính chuyên nghiệp. Phần mềm hỗ trợ chụp, kéo phẳng méo góc, ghép 2 mặt thẻ CCCD/Hộ chiếu đúng tỷ lệ kích thước thực tế lên khổ giấy A4, trích xuất văn bản OCR tiếng Việt và lưu PDF sắc nét ngay lập tức. Người dùng chỉ cần chọn đúng phiên bản iOS (điện thoại), Android (điện thoại) hoặc PC (máy tính) để tải trực tiếp về máy.",
      "highlights": [
        "Cung cấp đầy đủ 3 phiên bản tải riêng biệt cho từng thiết bị: iOS (điện thoại iPhone / iPad), Android (điện thoại Android .APK ký số v2+v3) và PC (máy tính Windows / macOS).",
        "Thanh thao tác tức thì ngay sau khi quét (Lưu PDF, Chia sẻ, In 1:1, Lưu Ảnh, Lưu Kho) xuất hiện trực tiếp dưới kết quả vừa chụp trên mọi chế độ: Tài liệu A4, Thẻ căn cước 1 mặt / 2 mặt, Hộ chiếu, Quét nhiều trang (+10 trang) và Trích xuất chữ OCR.",
        "Công nghệ True-Aspect CCCD & Per-Phone Auto-Fit giữ chuẩn kích thước thật của thẻ căn cước không bị kéo dãn méo hình và tự căn khung mượt theo từng màn hình điện thoại.",
        "Tối ưu làm sáng nền giấy, tăng độ rõ nét chữ viết, con dấu đỏ và sẵn sàng in ra khổ A4 chuẩn tỷ lệ 1:1 không cần chỉnh sửa lại."
      ],
      "os": "iOS · Android · PC (Windows / macOS)",
      "size": "3 phiên bản (iOS / Android / PC)",
      "updatedAt": "2026-12-21",
      "icon": "assets/icons/scannerrin.svg",
      "cover": "assets/showcase/scannerrin-stage.png",
      "githubRepo": "RinPT95/ScanRinPro",
      "altGithubRepos": [
        "RinPT95/ScannerRin"
      ],
      "githubLogoPath": "",
      "logoHints": [
        "scannerrin",
        "scanrin",
        "logo",
        "icon"
      ],
      "downloadUrl": "https://rinpt95.github.io/downloads/ScannerRin.apk",
      "localDownload": false,
      "platformDownloads": [
        {
          "platform": "ios",
          "label": "iOS (Điện thoại iPhone / iPad)",
          "shortLabel": "iOS",
          "format": "Hồ sơ cài đặt .mobileconfig",
          "url": "https://rinpt95.github.io/downloads/ScannerRin-iOS.mobileconfig",
          "fileName": "ScannerRin-iOS.mobileconfig",
          "mode": "ios-profile"
        },
        {
          "platform": "android",
          "label": "Android (Điện thoại Android)",
          "shortLabel": "Android",
          "format": "Bộ cài ứng dụng .APK",
          "url": "https://rinpt95.github.io/downloads/ScannerRin.apk",
          "fileName": "ScannerRin.apk",
          "mode": "direct"
        },
        {
          "platform": "pc",
          "label": "PC (Máy tính Windows / macOS)",
          "shortLabel": "PC",
          "format": "Bản chạy trực tiếp trên máy tính",
          "url": "https://raw.githubusercontent.com/RinPT95/ScanRinPro/main/ScannerRin_HTTP_SingleFile.html",
          "fileName": "ScannerRin_PC.html",
          "mode": "blob"
        }
      ],
      "systemRequirements": [
        "iOS (Điện thoại iPhone / iPad): iOS 14.0 trở lên, mở bằng trình duyệt Safari để tải và cài hồ sơ ScannerRin-iOS.mobileconfig.",
        "Android (Điện thoại Android): Android 8.0 trở lên, RAM tối thiểu 2 GB, dung lượng trống tối thiểu 50 MB và có Camera.",
        "PC (Máy tính): Windows 10/11 hoặc macOS có trình duyệt Chrome / Edge / Safari mới nhất, RAM tối thiểu 4 GB.",
        "Kết nối mạng: Cần Internet khi sử dụng tính năng trích xuất chữ OCR nâng cao."
      ],
      "installSteps": [
        "Bước 1 (Chọn đúng phiên bản thiết bị): Bấm chọn 1 trong 3 nút tải tương ứng với thiết bị của bạn (iOS điện thoại, Android điện thoại hoặc PC máy tính). Nếu tệp tải về ở dạng nén (.zip), hãy giải nén ra thư mục trước khi mở.",
        "Bước 2 (Cài trên iOS — iPhone / iPad): Tải tệp ScannerRin-iOS.mobileconfig bằng Safari → chọn Cho phép (Allow) → mở Cài đặt (Settings) → chọn Đã tải về hồ sơ → chọn ScannerRin → bấm Cài đặt để đưa biểu tượng ứng dụng ra màn hình chính.",
        "Bước 3 (Cài trên Android — Điện thoại): Mở tệp ScannerRin.apk vừa tải trong mục Tệp đã tải xuống → bật Cho phép cài đặt từ nguồn này (nếu máy hỏi) → bấm Cài đặt và mở sử dụng.",
        "Bước 4 (Dùng trên PC — Máy tính): Mở thư mục Downloads, nhấp đúp trực tiếp vào tệp ScannerRin_PC.html (hoặc tệp .exe sau khi giải nén nếu có) để mở trên trình duyệt Chrome / Edge và sử dụng ngay."
      ]
    },
    {
      "id": "rinfix",
      "name": "RinFix (Word & Excel Add-in)",
      "version": "2.0.2",
      "category": "Tiện ích Office",
      "type": "office-tool",
      "featured": true,
      "shortDesc": "Bộ Add-in sửa lỗi bảng biểu Word và dàn trang in Excel 1-Click. Tải về giải nén, bấm tệp cài đặt 1-Click rồi tắt mở lại Word/Excel là có ngay trên thanh công cụ.",
      "overview": "RinFix là bộ tiện ích mở rộng (Add-in) tích hợp trực tiếp lên thanh công cụ Ribbon của Microsoft Word và Microsoft Excel, chuyên xử lý triệt để các lỗi định dạng khó chịu nhất khi soạn báo cáo, bảng tính và in ấn văn phòng. Thiết kế tối giản để ai cũng cài được trong vài giây chỉ với 1 cú nhấp chuột mà không cần quyền Quản trị viên.",
      "highlights": [
        "Cài đặt siêu tốc 1-Click: chỉ cần giải nén tệp vừa tải và nhấp đúp vào tệp cài đặt ngay (CAI_DAT_NGAY.bat), không cần cấu hình phức tạp hay quyền Administrator.",
        "Tự động nhúng thanh công cụ Ribbon trực tiếp vào Microsoft Word và Microsoft Excel — chỉ cần tắt Word/Excel rồi mở lại là thấy sẵn ngay trên thanh công cụ trên cùng.",
        "Trên Word: xử lý 1-Click lỗi bảng trống lớn cuối trang, thiếu cột tràn lề (AutoFitWindow), lặp tiêu đề đầu trang in, căn chỉnh chữ thông minh bảo toàn In đậm/In nghiêng, dọn gạch đầu dòng kép và kẻ đủ viền.",
        "Trên Excel: tự động căn chỉnh chiều cao hàng thông minh chống cắt chữ khi in, tách trang cân đối vừa khít khổ giấy A4, chia bảng nhiều trang sạch đẹp và chuẩn hóa định dạng ô tính.",
        "Hỗ trợ cài đặt an toàn ngay cả khi giải nén trong thư mục có dấu tiếng Việt hoặc thư mục OneDrive, đi kèm tệp gỡ cài đặt sạch 1-Click (GO_CAI_DAT.bat)."
      ],
      "os": "Windows 10 / 11 · Word & Excel 2010–365",
      "size": "18.3 KB",
      "updatedAt": "2026-12-21",
      "icon": "assets/icons/rinfix.svg",
      "cover": "assets/showcase/rinfix-stage.png",
      "githubRepo": "RinPT95/RinFix",
      "altGithubRepos": [
        "RinPT95/RinExcelFix",
        "RinPT95/Rin-Fix"
      ],
      "githubLogoPath": "",
      "logoHints": [
        "rinfix",
        "rinexcel",
        "rinword",
        "logo",
        "icon"
      ],
      "downloadUrl": "downloads/RinWordFix_AddIn_v1.1.0.zip",
      "fileName": "RinWordFix_AddIn_v1.1.0.zip",
      "localDownload": true,
      "sha256": "b71ddaf9bcc0748cfdc15b16ff6341bedafdd1c037563a995edcda732d42f660",
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 (32-bit / 64-bit).",
        "Phần mềm yêu cầu: Microsoft Word và/hoặc Microsoft Excel bản cài đặt Desktop (phiên bản 2010, 2013, 2016, 2019, 2021 hoặc Microsoft 365).",
        "Quyền hệ thống: Không cần quyền Administrator — chạy trực tiếp bằng tài khoản người dùng bình thường.",
        "Ổ cứng trống: Dưới 10 MB."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp vừa tải): Mở thư mục Downloads trên máy tính, nhấp chuột phải vào tệp .zip vừa tải → chọn Extract All... (hoặc Giải nén tại đây) ra một thư mục hoàn chỉnh.",
        "Bước 2 (Tắt Word và Excel): Lưu tài liệu đang làm dở và tắt toàn bộ các cửa sổ Microsoft Word / Excel đang mở trên máy.",
        "Bước 3 (Bấm tệp cài đặt 1-Click): Mở thư mục vừa giải nén và nhấp đúp chuột trái vào tệp CAI_DAT_NGAY.bat (không cần Run as administrator). Nếu thấy bảng cảnh báo SmartScreen màu xanh, bấm More info → chọn Run anyway và đợi vài giây báo cài đặt thành công.",
        "Bước 4 (Mở lại Word / Excel để sử dụng): Mở lại Microsoft Word hoặc Microsoft Excel — tab công cụ RinFix sẽ hiển thị sẵn ngay trên thanh công cụ trên cùng để bấm sử dụng 1-Click. (Khi muốn gỡ, chỉ cần nhấp đúp tệp GO_CAI_DAT.bat)."
      ],
      "allowRemoteUpgrade": true
    },
    {
      "id": "rinkey",
      "name": "RinKey",
      "version": "2.10.0",
      "category": "Hệ thống",
      "type": "desktop",
      "featured": true,
      "shortDesc": "Bộ gõ tiếng Việt tốc độ cao hỗ trợ chuyên sâu cho AutoCAD & MicroStation (tự tải font thiếu, tự đổi bảng mã), tự ghi nhớ trạng thái từng ứng dụng, 2 cơ chế Hook & IME.",
      "overview": "RinKey là bộ gõ tiếng Việt hiện đại do Tiến Phạm phát triển dành cho Windows 64-bit và macOS Universal (Intel & Apple Silicon). Không chỉ tối ưu tốc độ gõ siêu mượt không độ trễ trên trình duyệt và phần mềm văn phòng, RinKey còn sở hữu bộ tính năng chuyên biệt cực mạnh cho kỹ sư dùng AutoCAD / MicroStation như tự động phát hiện & tải font thiếu, tự đổi bảng mã theo font bản vẽ và tự ghi nhớ trạng thái gõ riêng cho từng ứng dụng.",
      "highlights": [
        "Chuyên sâu cho AutoCAD & MicroStation (CAD): tự động nhận diện font đang sử dụng trên bản vẽ, tự động tải và bổ sung font thiếu cho CAD (hỗ trợ đầy đủ hệ font TCVN3 .Vn, VNI, SHX và quản lý cài đặt nhanh Google Fonts ngay trong phần mềm).",
        "Tự động chuyển đổi bảng mã chuẩn theo font CAD & Office: tự nhận diện môi trường AutoCAD 2018–2026, MicroStation V8/CE và Microsoft Office để chuyển chính xác sang TCVN3 (ABC), VNI Windows hoặc Unicode mà tiêu tốn 0% CPU khi gõ, đi kèm công cụ Tự chẩn đoán hệ thống CAD.",
        "Tự ghi nhớ trạng thái theo từng ứng dụng (Per-App Memory): tự động lưu và khôi phục trạng thái gõ Vie / Eng cũng như bảng mã riêng biệt cho từng phần mềm mỗi khi chuyển cửa sổ (ví dụ: mở Chrome tự bật Tiếng Việt, chuyển sang AutoCAD tự dùng TCVN3, mở VS Code/Game tự chuyển Tiếng Anh).",
        "Ống ngắm Target Picker & Loại trừ ứng dụng thông minh: kéo thả chọn chính xác tiến trình .exe của bất kỳ ứng dụng nào (kể cả app UWP/Metro và Game) để đặt quy tắc loại trừ hoặc ép chế độ gõ riêng.",
        "Tích hợp song song 2 cơ chế gõ Hook & IME: chế độ Hook phản hồi siêu nhanh hỗ trợ cả Bàn phím ảo Windows (OSK) và tự phục hồi Hook sau khi máy Sleep/Hibernate; chế độ IME với khung tổ hợp nổi sát con trỏ xử lý triệt để lỗi mất chữ đầu, lỗi Backspace trên Excel Online, Google Sheets, VS Code, Notion, Zalo và thanh địa chỉ Chrome/Edge/Firefox.",
        "Đủ 18 bảng mã Tiếng Việt & 7 kiểu gõ linh hoạt: Unicode, TCVN3 (ABC cải tiến chữ hoa/thường), VNI Windows, VIQR, Unicode tổ hợp, CP 1258, VISCII, VPS, BK HCM 1/2, Vietware X/F... cùng các kiểu gõ Telex, VNI, VIQR, Telex đơn giản, Telex + VNI và kiểu gõ tự định nghĩa.",
        "Lõi ngữ âm thông minh chống gõ nhầm tiếng Anh: hỗ trợ quy tắc uơ → ươ, không gõ nhầm chữ đ ở giữa từ tiếng Anh (add, odd, middle, reddit), chống biến đổi sai dấu mũ từ tiếng Anh dài và hỗ trợ gõ dấu lùi cho từ vừa nhập.",
        "Kiểm tra chính tả trực tiếp & Sửa nhanh cụm từ 2–4 từ: phát hiện và gợi ý sửa chuẩn hơn 200 cụm từ dễ viết sai chính tả tiếng Việt (sắp xếp, vô hình trung, chín muồi, đắt giá, chân ướt chân ráo...).",
        "Gõ tắt không giới hạn độ dài & hỗ trợ xuống dòng (\n): kích hoạt bằng Space / Tab / Enter, hoạt động sau dấu câu và vẫn gõ tắt được ngay cả khi đang tắt Tiếng Việt.",
        "Chuyển mã Clipboard bảo toàn định dạng RTF trong Word: chuyển qua lại giữa các bảng mã mà không làm mất chữ in đậm, in nghiêng, cỡ chữ; kèm công cụ đổi CHỮ HOA, chữ thường, Hoa đầu câu, Hoa Đầu Mỗi Từ và Bỏ dấu nhanh.",
        "Phím tắt cố định Bật/Tắt Tiếng Việt & chống đúp phím: hỗ trợ tổ hợp phím mở rộng, nhận diện chuẩn phím bổ trợ (Ctrl+Shift, Shift+Alt) không xung đột phím tắt ứng dụng khác.",
        "Giao diện 3 trong 1 hiện đại (Cửa sổ 7 tab + Giao diện Cổ điển gọn nhẹ + Tray Popup nổi): tự đồng bộ Dark/Light Mode theo Windows, icon khay hệ thống chữ V xanh lá / E đỏ tùy biến màu sắc, âm thanh phản hồi E/V tách biệt, tự khởi động cùng hệ thống qua Task Scheduler không hỏi UAC và hỗ trợ cả Windows 64-bit lẫn macOS Universal."
      ],
      "os": "Windows 10 / 11 (64-bit & 32-bit) · macOS Universal",
      "size": "23.1 MB",
      "updatedAt": "2026-12-21",
      "icon": "assets/icons/rinkey.svg",
      "cover": "assets/showcase/rinkey-stage.png",
      "githubRepo": "RinPT95/RinKey",
      "altGithubRepos": [],
      "githubLogoPath": "",
      "logoHints": [
        "rinkey",
        "app_icon",
        "appicon",
        "logo",
        "icon"
      ],
      "downloadUrl": "https://github.com/RinPT95/RinKey/releases/download/v2.10.0/RinKey_Setup_2.10.0.exe",
      "localDownload": false,
      "systemRequirements": [
        "Windows: Windows 10 hoặc Windows 11 (64-bit), RAM tối thiểu 2 GB, ổ cứng trống 80 MB (chạy độc lập, không cần cài thêm thư viện ngoài).",
        "macOS (nếu dùng bản macOS): macOS 12 Monterey trở lên (hỗ trợ đầy đủ cả chip Intel và Apple Silicon M1–M4).",
        "Kết nối mạng: Cần Internet khi dùng tính năng tự tải font thiếu CAD / tải Google Fonts.",
        "Lưu ý: Nên tắt hoặc gỡ các bộ gõ tiếng Việt cũ (UniKey / EVKey) đang chạy song song để tránh xung đột phím gõ."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads. Nếu tệp tải về ở dạng nén (.zip), nhấp chuột phải vào tệp → chọn Extract All... (hoặc Giải nén tại đây) ra một thư mục riêng.",
        "Bước 2 (Cài đặt trên Windows): Mở thư mục vừa giải nén (hoặc bấm trực tiếp tệp vừa tải nếu là .exe), nhấp đúp vào tệp RinKey_Setup_*.exe (hoặc RinKey.exe nếu dùng bản Portable). Nếu hiện bảng SmartScreen, chọn More info → bấm Run anyway.",
        "Bước 3 (Cài đặt trên macOS nếu dùng tệp .dmg): Mở tệp .dmg, kéo biểu tượng RinKey vào thư mục Applications, sau đó vào System Settings → Privacy & Security → Accessibility để cấp quyền điều khiển bàn phím cho RinKey.",
        "Bước 4 (Hoàn tất): Tắt bộ gõ cũ đang chạy nền, mở RinKey dưới khay hệ thống (chữ V màu xanh là đang bật Tiếng Việt, chữ E màu đỏ là Tiếng Anh) và bật tính năng Khởi động cùng hệ thống."
      ],
      "fileName": "RinKey_Setup_2.10.0.exe",
      "sha256": "2e5126371739075b2464ad11735c9a6cca521c0c43575d149fdd47ce44d1c974",
      "osDownloads": {
        "win64": {
          "label": "Windows 64-bit (Bộ cài chuẩn)",
          "url": "https://github.com/RinPT95/RinKey/releases/download/v2.10.0/RinKey_Setup_2.10.0.exe",
          "fileName": "RinKey_Setup_2.10.0.exe",
          "size": "23.1 MB",
          "sha256": "2e5126371739075b2464ad11735c9a6cca521c0c43575d149fdd47ce44d1c974"
        },
        "win32": {
          "label": "Windows 32-bit (x86)",
          "url": "https://github.com/RinPT95/RinKey/releases/download/v2.10.0/RinKey_Setup_2.10.0_x86.exe",
          "fileName": "RinKey_Setup_2.10.0_x86.exe",
          "size": "21.1 MB",
          "sha256": "91434e95151b022e29fdc7cb492102b76e6c6e464da4ada4610c6de5291f1dc8"
        },
        "macos": {
          "label": "macOS Universal (Intel & Apple Silicon)",
          "url": "https://github.com/RinPT95/RinKey/releases/download/v2.10.0/RinKey_macOS_Universal_2.10.0.dmg",
          "fileName": "RinKey_macOS_Universal_2.10.0.dmg",
          "size": "1.1 MB",
          "sha256": "556c25be2f796eefa248fc7c5f6732b6d029600d7e598943c71ebca712385288"
        }
      }
    },
    {
      "id": "rinpdf-pro",
      "name": "RinPDF Pro",
      "version": "5.5.2",
      "category": "Văn phòng",
      "type": "desktop",
      "featured": true,
      "shortDesc": "Bộ công cụ Đọc, Chỉnh sửa văn bản trực tiếp, Tẩy nền giấy scan, Làm phẳng trang, Ký số USB Token VGCA, Redact bảo mật, Biểu mẫu & Chuyển đổi AI OCR toàn diện.",
      "overview": "RinPDF Pro là phần mềm xử lý PDF tất-cả-trong-một dành cho người dùng Windows, đáp ứng trọn vẹn từ đọc tài liệu hằng ngày, biên tập văn bản trực tiếp, phục chế bản chụp/scan hành chính cho tới ký số điện tử USB Token VGCA, bôi đen bảo mật và chuyển đổi PDF sang Microsoft Office. Giao diện Việt hóa 100%, hỗ trợ Sáng/Tối mượt mà và tích hợp đầy đủ 4 nhóm công cụ chuyên sâu.",
      "highlights": [
        "Trình đọc đa tab tốc độ cao & Đặt làm trình đọc PDF mặc định 1 chạm: mở nhiều tệp PDF song song trên 1 cửa sổ duy nhất (Single-Instance), kéo thả tệp trực tiếp, tự đăng ký menu chuột phải 'Mở bằng RinPDF Pro' không cần quyền Admin, hỗ trợ chế độ Sáng / Tối / Theo hệ thống và song ngữ Việt / Anh sắc nét High-DPI.",
        "Chỉnh sửa văn bản trực tiếp trên tệp PDF & tự nhận diện font chữ: nhấp thẳng lên chữ trong tệp PDF để sửa nội dung, tự động nhận diện font, cỡ chữ, đậm/nghiêng, màu chữ, màu nền trên cả PDF chuẩn lẫn ảnh scan; khung soạn thảo nổi hỗ trợ đủ phông Tiếng Việt (Times New Roman, Arial, Segoe UI, Tahoma, Calibri...), hoàn tác Ctrl+Z.",
        "Cục tẩy thông minh đồng màu giấy (Ctrl+R) & Nội suy vân giấy OpenCV: bôi xóa vết mực, chấm bẩn, chữ thừa trên bản scan với cơ chế tự lấy mẫu đúng màu nền giấy xung quanh (trắng, ngà, xám), đổi nhanh cỡ đầu tẩy bằng phím [ / ] và tái tạo vân giấy tự nhiên.",
        "Tự làm phẳng, nắn thẳng & tự động xoay đúng chiều trang 1 chạm (Ctrl+Shift+F): tự phát hiện trang chụp bị cong/méo phối cảnh để kéo phẳng (hoặc chọn 4 góc thủ công), nắn thẳng góc nghiêng dòng chữ chuẩn 0.1°, động cơ 4 tầng tự nhận diện hướng chữ để xoay thẳng trang lộn ngược/nghiêng ngang mà không cần đoán trái/phải.",
        "Làm nét bản scan thông minh giữ nguyên màu con dấu đỏ & chữ ký xanh: khử bóng tối, bóng gáy sách, làm trắng nền ố xám, tăng nét CLAHE hoặc chuyển đen trắng siêu nét cho hồ sơ scan mờ.",
        "Sắp xếp, cắt ghép & biên tập trang toàn diện: Lưới sắp xếp trang toàn màn hình, nút thùng rác xóa nhanh trang bất kỳ trên bảng Trang thu nhỏ, xoay trang 90° Realtime, cắt lề (Ctrl+Shift+C), trích xuất trang, chèn/thay thế trang, tạo PDF trắng và gộp nhiều tệp PDF + Ảnh thành 1 hồ sơ.",
        "Ký số điện tử USB Token (VGCA / VNPT-CA / Bit4ID / SafeNet) & Chỉnh sửa PDF có chữ ký số (Ctrl+Shift+G): tích hợp bộ cài tự động Driver Token & dịch vụ Smart Card Windows 1-Click, đọc chứng thư bằng Win32 Native API siêu nhanh không chớp cửa sổ đen; hỗ trợ gỡ khóa bảo vệ, xóa hoàn toàn chữ ký số hoặc giữ nguyên hình ảnh khung chữ ký mà bảo toàn 100% nội dung gốc.",
        "Điền nhanh, Ký tay tách nền, Biểu mẫu AcroForm & Làm phẳng PDF (Flatten): điền nhanh chữ, dấu tích ✓, gạch chéo ✕, khoanh tròn ○, chấm tròn •, ngày hôm nay; chèn ảnh chữ ký/logo tự xóa nền; tạo biểu mẫu tương tác (ô nhập chữ, ô kiểm chọn, ô ngày tháng) và làm phẳng khóa cứng chỉ đọc.",
        "Bôi đen bảo mật vĩnh viễn (Redact — Ctrl+Shift+X) & Bảo vệ / Mở khóa PDF: kéo vùng trực quan hoặc bôi đen hàng loạt theo từ khóa xóa triệt để lớp chữ nhạy cảm bên dưới không thể sao chép hay khôi phục; đặt mật khẩu hoặc mở khóa tệp PDF; thêm dấu hành chính, đầu/chân trang, số trang, dấu chìm bản quyền và So sánh 2 tệp PDF song song.",
        "Chuyển đổi đa định dạng & AI OCR tốc độ cao: xuất PDF sang Word (.DOCX chuẩn công văn VN), Excel (.XLSX tự tách bảng), PowerPoint (.PPTX), Ảnh (JPEG, PNG, BMP, Multi-page TIFF), RTF/TXT/HTML chạy nền Realtime; chuyển ngược Word, Excel, PowerPoint, Ảnh, HTML, TXT sang PDF; quét OCR cả tệp hoặc chụp khoanh vùng đọc chữ tức thì.",
        "Nén dung lượng PDF thông minh không bao giờ làm phình tệp: tự đối chiếu đa phương án và nén chọn lọc từng ảnh XObject, giữ nguyên độ trong suốt, cam kết dung lượng sau nén luôn nhỏ hơn hoặc bằng tệp gốc.",
        "Kiểm tra chính tả trực tiếp, Dán sạch Clipboard & Hệ thống phím tắt đầy đủ: gạch chân lỗi chính tả, sửa nhanh cụm từ 2–4 từ, lọc ký tự ẩn khi dán, tùy chỉnh bộ phím tắt riêng (Ctrl+R tẩy, Ctrl+E chữ, Ctrl+G bút vẽ, Ctrl+H tô sáng, Ctrl+M ghi chú...) và con trỏ chuột SVG trực quan theo từng công cụ."
      ],
      "os": "Windows 10 / 11 (64-bit)",
      "size": "138.7 MB",
      "updatedAt": "2026-12-21",
      "icon": "assets/icons/rinpdf-pro.svg",
      "cover": "assets/showcase/rinpdf-stage.png",
      "githubRepo": "RinPT95/RinPDF-Pro",
      "altGithubRepos": [
        "RinPT95/RinReadPDF-Pro"
      ],
      "githubLogoPath": "",
      "logoHints": [
        "rinpdf_logo",
        "rinreadpdf_logo",
        "rinpdf",
        "logo",
        "icon"
      ],
      "downloadUrl": "https://github.com/RinPT95/RinPDF-Pro/releases/download/v5.5.2/Setup_RinPDF_Pro_v5.5.2.exe",
      "localDownload": false,
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 phiên bản 64-bit.",
        "Vi xử lý (CPU): Intel Core i3 / AMD Ryzen 3 trở lên (tối thiểu 2 nhân).",
        "Bộ nhớ (RAM): Tối thiểu 4 GB (khuyên dùng 8 GB khi biên tập hoặc chuyển đổi tệp PDF scan nhiều trang dung lượng lớn).",
        "Ổ cứng trống: Tối thiểu 400 MB cho bộ cài đặt và bộ đệm xử lý trang.",
        "Phụ trợ (tùy chọn): Kết nối Internet khi dùng chế độ chuyển đổi AI OCR; cắm USB Token và cài driver CA/VGCA khi dùng tính năng ký số điện tử."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads trên máy tính. Nếu tệp tải về có đuôi .zip, nhấp chuột phải vào tệp → chọn Extract All... (hoặc Giải nén tại đây) ra một thư mục riêng trước khi cài.",
        "Bước 2 (Chạy tệp cài đặt): Mở thư mục vừa giải nén (hoặc nhấp trực tiếp tệp vừa tải nếu là .exe), nhấp đúp vào tệp Setup_RinPDF_Pro_*.exe (hoặc tệp RinPDF.exe đối với bản Portable).",
        "Bước 3 (Vượt cảnh báo Windows SmartScreen nếu có): Ở lần chạy đầu tiên, nếu hiện bảng bảo vệ màu xanh, nhấn More info (Thông tin thêm) → bấm Run anyway (Vẫn chạy).",
        "Bước 4 (Hoàn tất): Làm theo hướng dẫn Next → Install → Finish để tạo biểu tượng RinPDF Pro ngoài màn hình Desktop và mở sử dụng ngay."
      ],
      "fileName": "Setup_RinPDF_Pro_v5.5.2.exe",
      "sha256": "97d44d4aac64111226d1a674bbb96f9a4f3ceeae03313c8bfbfe6f96cbbcca2c"
    },
    {
      "id": "office-chuan-nghi-dinh-30",
      "name": "Office Chuẩn Nghị định 30",
      "version": "1.0.0",
      "category": "Tiện ích Office",
      "type": "office-tool",
      "featured": true,
      "shortDesc": "Bộ cài tự động 1-Click thiết lập Word, Excel, PowerPoint và máy in Windows đúng chuẩn Phụ lục I Nghị định 30/2020/NĐ-CP chỉ trong 20 giây.",
      "overview": "Office Chuẩn Nghị định 30 giúp cán bộ, nhân viên hành chính và văn phòng cấu hình đồng bộ toàn bộ Microsoft Word, Excel, PowerPoint cùng thiết lập máy in Windows theo đúng tiêu chuẩn thể thức văn bản hành chính tại Phụ lục I Nghị định 30/2020/NĐ-CP. Chỉ cần chạy 1 lần duy nhất, mọi văn bản tạo mới và file tải về đều tự động vào đúng khuôn mẫu chuẩn.",
      "highlights": [
        "Tự động đặt mặc định phông chữ Times New Roman cỡ chữ 14pt, căn đều hai biên (Justify) và đồng bộ khổ giấy chuẩn A4 (tắt chế độ tự co giãn theo khổ Letter gây lệch trang in).",
        "Tự động căn lề trang chính xác theo Phụ lục I Nghị định 30/2020/NĐ-CP: Lề trên 2.0 cm, Lề dưới 2.0 cm, Lề trái 3.0 cm, Lề phải 1.5 cm.",
        "Tự động cấu hình máy in mặc định trên Windows sang khổ giấy A4 và chế độ in 2 mặt (lật theo cạnh dài) giúp tiết kiệm giấy và tránh lỗi in lệch.",
        "Tự động chuẩn hóa định dạng đối với các tệp Word tải về từ Zalo / Gmail ngay khi người dùng bấm Enable Editing (không tự ghi đè file gốc, hỗ trợ nhấn Ctrl+Z giữ nguyên nếu cần).",
        "Tích hợp sẵn macro EpChuanNghiDinh30_Ngay (bấm Alt+F8 trong Word) để ép chuẩn lại nhanh bất kỳ văn bản cũ nào chỉ trong 1 giây.",
        "Hỗ trợ tự động xin quyền Administrator ngay cả trên máy tính công ty có tài khoản Admin tách biệt tài khoản người dùng.",
        "Đóng gói kèm công cụ GoCaiDat_Office_ChuanNghiDinh30.bat hỗ trợ gỡ bỏ linh hoạt theo 2 chế độ: chỉ tắt tự chuyển file tải về hoặc khôi phục sạch về mặc định ban đầu."
      ],
      "os": "Windows 10 / 11 · Office 2010–365",
      "size": "22.2 KB",
      "updatedAt": "2026-12-18",
      "icon": "assets/icons/office-nd30.svg",
      "cover": "assets/showcase/office-nd30-stage.png",
      "githubRepo": "",
      "altGithubRepos": [],
      "githubLogoPath": "",
      "logoHints": [],
      "downloadUrl": "downloads/BoCai_Office_ChuanNghiDinh30.zip",
      "fileName": "BoCai_Office_ChuanNghiDinh30.zip",
      "localDownload": true,
      "sha256": "2fccc08b4e090edab1c4eb6cc2083e0fa7f67bf2fd8e85ed3f783c5aa584d3b9",
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 (32-bit / 64-bit).",
        "Phần mềm yêu cầu: Đã cài bộ Microsoft Office (Word, Excel, PowerPoint phiên bản 2010, 2013, 2016, 2019, 2021 hoặc Microsoft 365).",
        "Quyền hệ thống: Cần xác nhận quyền Quản trị viên (Administrator — bấm Yes khi Windows hiện hộp thoại UAC) để cấu hình máy in mặc định.",
        "Ổ cứng trống: Dưới 5 MB."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads, nhấp chuột phải vào tệp BoCai_Office_ChuanNghiDinh30.zip → chọn Extract All... (hoặc Giải nén tại đây). Không chạy trực tiếp bên trong tệp nén.",
        "Bước 2 (Đóng toàn bộ ứng dụng Office): Lưu tài liệu đang làm dở và đóng hết các cửa sổ Microsoft Word, Excel, PowerPoint đang mở.",
        "Bước 3 (Bấm tệp cài đặt): Mở thư mục vừa giải nén và nhấp đúp chuột vào tệp CaiDat_Office_ChuanNghiDinh30.bat.",
        "Bước 4 (Cấp quyền & hoàn tất): Nếu hiện bảng SmartScreen, chọn More info → Run anyway; khi Windows hỏi quyền Administrator (UAC), bấm Yes. Chờ 15–30 giây đến khi cả 3 dòng Word, Excel, PowerPoint báo THANH CONG màu xanh lá rồi nhấn Enter. (Muốn gỡ cài đặt, mở tệp GoCaiDat_Office_ChuanNghiDinh30.bat)."
      ],
      "allowRemoteUpgrade": false
    },
    {
      "id": "rinword-fix-addin",
      "name": "RinWord Fix Add-in",
      "version": "1.1.0",
      "category": "Tiện ích Office",
      "type": "office-tool",
      "featured": true,
      "shortDesc": "Add-in tạo tab Ribbon [RinWord Fix] ngay trên thanh công cụ Microsoft Word giúp xử lý 1-Click mọi lỗi bảng biểu, trống cuối trang và tràn lề in ấn.",
      "overview": "RinWord Fix Add-in là công cụ mở rộng chuyên dụng gắn trực tiếp thành tab [RinWord Fix] trên thanh công cụ Ribbon của Microsoft Word. Phần mềm được xây dựng để giải quyết dứt điểm những lỗi bảng biểu khó chịu nhất khi làm báo cáo, công văn hoặc chuyển từ PDF sang Word như khoảng trống lớn cuối trang, mất cột do tràn lề, thiếu dòng tiêu đề khi sang trang và mất định dạng chữ.",
      "highlights": [
        "Nút Fix Toàn Bộ Bảng (1-Click): tự động tắt bảng trôi (Floating Table), bỏ chiều cao hàng cố định và mở khóa ngắt dòng mượt qua trang — chấm dứt triệt để khoảng trống trắng lớn cuối trang và lỗi thiếu hàng.",
        "Nút Fix Thiếu Cột: ép bảng vừa khít 100% bề rộng khổ giấy (AutoFitWindow), xóa thụt lề âm để bảng không bao giờ bị tràn lề phải hay cắt mất cột khi in.",
        "Tự động bật lặp lại dòng tiêu đề ở đầu mỗi trang in mới (Repeat Header Rows) và chia đều độ rộng cột cân đối.",
        "Căn chỉnh văn bản thông minh trong ô: tự căn giữa tiêu đề, cột STT và giãn đều 2 biên đối với đoạn nội dung dài, đồng thời bảo toàn 100% chữ In đậm, In nghiêng nguyên bản.",
        "Tích hợp đủ bộ nút xử lý lẻ trên Ribbon: Fix Trống Trang, Fix Thiếu Cột, Lặp Tiêu Đề, Căn Giữa Ô, Giãn Chữ Đều, Dọn Dòng Trống Cuối Ô & Gạch Đầu Dòng Kép (-   -), Kẻ Đủ Viền Bảng, Chia Đều Cột và Xem Trước Khi In.",
        "An toàn tuyệt đối với cơ chế hoàn tác trọn gói chỉ bằng 1 lần nhấn phím Ctrl+Z.",
        "Cài đặt siêu tốc trong 5 giây không cần quyền Administrator, dễ dàng chép tệp RinWordFix.dotm sang máy khác, kèm tệp gỡ nhanh GO_CAI_DAT.bat và hướng dẫn cài thủ công Alt+F11 cho máy công ty chặn script."
      ],
      "os": "Windows · Microsoft Word 2010–365",
      "size": "18.3 KB",
      "updatedAt": "2026-12-18",
      "icon": "assets/icons/rinword-fix.svg",
      "cover": "assets/showcase/rinwordfix-stage.png",
      "githubRepo": "",
      "altGithubRepos": [],
      "githubLogoPath": "",
      "logoHints": [],
      "downloadUrl": "downloads/RinWordFix_AddIn_v1.1.0.zip",
      "fileName": "RinWordFix_AddIn_v1.1.0.zip",
      "localDownload": true,
      "sha256": "b71ddaf9bcc0748cfdc15b16ff6341bedafdd1c037563a995edcda732d42f660",
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 (32-bit / 64-bit).",
        "Phần mềm yêu cầu: Microsoft Word phiên bản 2010, 2013, 2016, 2019, 2021 hoặc Microsoft 365 (bản cài đặt Desktop).",
        "Quyền hệ thống: Không cần quyền Administrator — chạy bằng tài khoản người dùng bình thường.",
        "Ổ cứng trống: Dưới 5 MB."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads, nhấp chuột phải vào tệp RinWordFix_AddIn_v1.1.0.zip → chọn Extract All... (hoặc Giải nén tại đây) ra một thư mục hoàn chỉnh.",
        "Bước 2 (Tắt Microsoft Word): Lưu tài liệu đang soạn và đóng toàn bộ cửa sổ Microsoft Word đang mở.",
        "Bước 3 (Bấm tệp cài đặt 1-Click): Mở thư mục vừa giải nén và nhấp đúp chuột trái vào tệp CAI_DAT_NGAY.bat (không cần Run as administrator). Nếu thấy bảng SmartScreen, chọn More info → Run anyway.",
        "Bước 4 (Mở lại Word & sử dụng): Chờ 5 giây báo CAI DAT THANH CONG 100%! → mở lại Microsoft Word sẽ thấy ngay tab [RinWord Fix] trên thanh công cụ trên cùng. (Muốn gỡ bỏ, nhấp đúp tệp GO_CAI_DAT.bat)."
      ],
      "allowRemoteUpgrade": false
    },
    {
      "id": "rin-convertpdf",
      "name": "Rin ConvertPDF",
      "version": "1.1.0",
      "category": "Văn phòng",
      "type": "desktop",
      "featured": true,
      "shortDesc": "Công cụ chuyên dụng chuyển đổi PDF (văn bản gốc và bản scan) sang Word (.docx), Excel (.xlsx), PowerPoint và hình ảnh sắc nét tích hợp AI OCR tiếng Việt.",
      "overview": "Rin ConvertPDF được thiết kế tập trung vào nhu cầu chuyển đổi nhanh tài liệu PDF sang tệp Microsoft Office có thể chỉnh sửa ngay lập tức. Nhờ kết hợp động cơ bóc tách bố cục và nhận diện AI OCR tiếng Việt, phần mềm giữ chuẩn cấu trúc bảng biểu, đoạn văn và dấu tiếng Việt trên cả tài liệu scan nhiều trang.",
      "highlights": [
        "Chuyển đổi PDF sang Word (.docx), Excel (.xlsx tự nhận diện cột bảng), PowerPoint (.pptx) và ảnh chất lượng cao (JPG, PNG, BMP, TIFF).",
        "Nhận diện văn bản tiếng Việt có dấu chính xác từ tài liệu ảnh chụp, bản scan hành chính nhờ công nghệ AI OCR.",
        "Hỗ trợ xem trước từng trang, chèn thêm trang, kéo thả sắp xếp lại thứ tự trang và gỡ mật khẩu PDF trước khi chuyển đổi.",
        "Cho phép chọn chuyển đổi trang lẻ hoặc xử lý hàng loạt nhiều trang với giao diện tiếng Việt trực quan."
      ],
      "os": "Windows 10 / 11 (64-bit)",
      "size": "136.9 MB",
      "updatedAt": "2026-12-21",
      "icon": "assets/icons/rin-convertpdf.svg",
      "cover": "assets/showcase/convertpdf-stage.png",
      "githubRepo": "RinPT95/Rin-ConvertPDF",
      "altGithubRepos": [
        "RinPT95/RinConvertPDF"
      ],
      "githubLogoPath": "",
      "logoHints": [
        "convertpdf",
        "rin_convert",
        "rinpdf",
        "logo",
        "icon"
      ],
      "downloadUrl": "https://github.com/RinPT95/Rin-ConvertPDF/releases/download/v1.1.0/Setup_RinConvertPDF_v1.1.0.exe",
      "localDownload": false,
      "systemRequirements": [
        "Hệ điều hành: Windows 10 hoặc Windows 11 phiên bản 64-bit.",
        "Vi xử lý (CPU): Intel Core i3 / AMD Ryzen 3 trở lên.",
        "Bộ nhớ (RAM): Tối thiểu 4 GB (khuyên dùng 8 GB khi chuyển đổi tệp scan độ phân giải cao).",
        "Ổ cứng trống: Tối thiểu 350 MB.",
        "Kết nối mạng: Yêu cầu có kết nối Internet ổn định khi bật chế độ nhận diện AI OCR."
      ],
      "installSteps": [
        "Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads. Nếu tệp tải về ở định dạng .zip, nhấp chuột phải vào tệp → chọn Extract All... (hoặc Giải nén tại đây) ra thư mục riêng.",
        "Bước 2 (Chạy tệp cài đặt): Mở thư mục vừa giải nén và nhấp đúp vào tệp cài đặt Setup_*.exe (hoặc tệp RinConvertPDF.exe nếu là bản Portable).",
        "Bước 3 (Vượt cảnh báo SmartScreen): Nếu thấy hộp thoại bảo vệ màu xanh, chọn More info → bấm Run anyway để tiếp tục.",
        "Bước 4 (Sử dụng): Mở Rin ConvertPDF, kéo thả tệp PDF vào khung chọn, chọn định dạng xuất (Word / Excel / Ảnh) và bấm Chuyển đổi."
      ],
      "fileName": "Setup_RinConvertPDF_v1.1.0.exe",
      "sha256": "2f286b7272fee56b6cf58205271bcb5ab4f249beda9bd92832a555acea44e633"
    }
  ]
};

const SYNC_CACHE_TTL_MS = 10 * 60 * 1000;
const LOGO_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_KEY = 'rinapp-sync-ratelimit-until';
const AUTO_SYNC_PREF_KEY = 'rinapp-auto-sync-enabled';
const LAST_SYNC_TS_KEY = 'rinapp-last-sync-ts';
const LIVE_CATALOG_PATH = './data/live-catalog.json';
const DEFAULT_COPYRIGHT = 'Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai';
const FACEBOOK_CONTACT_URL = 'https://www.facebook.com/rinnpham.81/';

const KNOWN_APP_PROFILES = [
  {
    match: /rinclean/i,
    name: 'RinClean Pro',
    category: 'Hệ thống',
    shortDesc: 'Công cụ dọn dẹp ổ C thông minh 5 tầng với Khiên bảo vệ 7 lớp và khu cách ly hoàn tác an toàn 1-Click.',
    overview: 'RinClean Pro giúp giải phóng dung lượng ổ đĩa C an toàn trên máy tính Windows 10 và Windows 11. Mọi tệp rác đều được quét thử trước (Dry-Run 0% xóa) và chuyển vào khu cách ly có thể khôi phục nguyên vẹn 1-Click nếu cần.',
    highlights: [
      'Khiên bảo vệ 7 lớp khóa cứng Desktop, Documents, ảnh/video cá nhân, cookie trình duyệt, khóa SSH và thư mục mã nguồn.',
      'Cơ chế Cách ly trước, xóa sau (Quarantine-First) cho phép hoàn tác 1-Click khi cần thiết.',
      'Quét 5 tầng bộ nhớ đệm Windows, pip, NuGet, npm, VS Code, WebView2 và các tệp dump thừa.',
      'Phân loại rủi ro rõ ràng từng nhóm rác trước khi người dùng xác nhận dọn.'
    ],
    os: 'Windows 10 / 11 (64-bit)',
    icon: 'assets/icons/rinclean-pro.svg',
    cover: 'assets/showcase/rinclean-stage.png',
    logoHints: ['rinclean', 'logo', 'icon'],
    systemRequirements: [
      'Hệ điều hành: Windows 10 hoặc Windows 11 (64-bit).',
      'Bộ nhớ (RAM): Tối thiểu 4 GB.',
      'Ổ cứng trống: Tối thiểu 150 MB để cài đặt và lưu nhật ký cách ly.',
      'Quyền hệ thống: Khuyên chạy quyền Quản trị viên (Administrator) để quét sạch bộ đệm hệ thống.'
    ],
    installSteps: [
      'Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads, nếu tệp tải về là .zip hãy nhấp chuột phải → chọn Extract All... (Giải nén tại đây) ra thư mục riêng.',
      'Bước 2 (Chạy cài đặt): Mở thư mục vừa giải nén, nhấp đúp vào tệp Setup_RinClean_Pro_*.exe (hoặc RinCleanPro.exe nếu là bản Portable).',
      'Bước 3 (Vượt cảnh báo SmartScreen): Nếu Windows hiện hộp thoại bảo vệ, chọn More info → bấm Run anyway để mở phần mềm và bắt đầu quét thử.'
    ]
  },
  {
    match: /vietdoc|vietlive/i,
    name: 'VietDoc Live',
    category: 'Âm thanh & AI',
    shortDesc: 'Ứng dụng Windows bắt âm thanh loa hệ thống, phiên âm tiếng Việt trực tiếp và tra cứu tài liệu trả lời tức thì bằng AI.',
    overview: 'VietDoc Live hỗ trợ ghi chép tự động cuộc họp, lớp học trực tuyến bằng cách thu trực tiếp âm thanh phát ra từ loa máy tính, chuyển sang văn bản tiếng Việt theo thời gian thực và tra cứu nhanh đáp án từ kho tài liệu PDF/DOCX nội bộ.',
    highlights: [
      'Thu âm trực tiếp âm thanh loa hệ thống Windows (WASAPI Loopback) mà không cần micro ngoài.',
      'Phiên âm tiếng Việt thời gian thực độ trễ thấp kèm tự động dò model AI đang hoạt động.',
      'Nạp và lập chỉ mục tài liệu PDF, DOCX, TXT nội bộ bằng thuật toán tìm kiếm BM25 kết hợp AI.',
      'Tách biệt luồng xử lý chống treo giao diện và hỗ trợ xuất biên bản văn bản sạch.'
    ],
    os: 'Windows 10 / 11 (64-bit)',
    icon: 'assets/icons/vietdoc-live.svg',
    cover: 'assets/showcase/vietdoc-stage.png',
    logoHints: ['vietdoc', 'vietlive', 'logo', 'icon'],
    systemRequirements: [
      'Hệ điều hành: Windows 10 hoặc Windows 11 (64-bit) có hỗ trợ âm thanh WASAPI.',
      'Vi xử lý (CPU): Intel Core i3 / AMD Ryzen 3 trở lên.',
      'Bộ nhớ (RAM): Tối thiểu 4 GB (khuyên dùng 8 GB khi nạp nhiều tài liệu PDF/DOCX).',
      'Kết nối mạng: Cần kết nối Internet và API Key AI trong phần Cài đặt để phiên âm và trả lời.'
    ],
    installSteps: [
      'Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads, nhấp chuột phải vào tệp .zip vừa tải → chọn Extract All... (Giải nén tại đây) ra một thư mục cố định trên ổ đĩa.',
      'Bước 2 (Khởi chạy ứng dụng): Mở thư mục vừa giải nén, nhấp đúp vào tệp VietDocLive.exe (hoặc CHAY_THU_1CLICK.bat nếu là bản mã nguồn).',
      'Bước 3 (Cấu hình ban đầu): Vào mục Cài đặt nhập API Key, chọn thiết bị loa hệ thống và nạp tài liệu cần tra cứu để bắt đầu sử dụng.'
    ]
  },
  {
    match: /rinauto/i,
    name: 'RinAuto Care',
    category: 'Ứng dụng Web',
    shortDesc: 'Ứng dụng theo dõi lịch thay nhớt, mức tiêu hao nhiên liệu km/L, nhật ký bảo dưỡng và danh sách nâng cấp phương tiện.',
    overview: 'RinAuto Care giúp quản lý toàn bộ lịch sử chăm sóc xe máy và ô tô cá nhân ngay trên điện thoại hoặc máy tính, tự động tính quãng đường bảo dưỡng tiếp theo và thống kê mức tiêu hao nhiên liệu theo từng kỳ đổ xăng.',
    highlights: [
      'Theo dõi ODO, lịch thay nhớt và tự động cảnh báo các hạng mục bảo dưỡng sắp đến hạn.',
      'Tính mức tiêu hao nhiên liệu km/L và quản lý chi phí nâng cấp phụ tùng trực quan.',
      'Hỗ trợ sao lưu, khôi phục dữ liệu JSON an toàn và hoạt động mượt trên cả điện thoại lẫn PC.'
    ],
    os: 'iOS · Android · PC (Trình duyệt)',
    icon: 'assets/icons/rinauto-care.svg',
    cover: 'assets/showcase/generic-stage.png',
    logoHints: ['rinauto', 'logo', 'icon'],
    systemRequirements: [
      'Thiết bị: Điện thoại iPhone, Android hoặc máy tính Windows / macOS.',
      'Trình duyệt: Chrome, Safari hoặc Edge phiên bản hiện đại.'
    ],
    installSteps: [
      'Bước 1 (Giải nén tệp tải về): Nếu tải về tệp .zip, nhấp chuột phải → chọn Extract All... (Giải nén tại đây) ra thư mục riêng.',
      'Bước 2 (Mở ứng dụng): Nhấp đúp vào tệp index.html (hoặc tệp .html chính trong thư mục vừa giải nén) để mở bằng trình duyệt và sử dụng ngay.'
    ]
  }
];

const state = {
  site: FALLBACK_DATA.site,
  apps: [],
  category: 'Tất cả',
  query: '',
  sort: 'updated',
  activeApp: null,
  lastFocusedEl: null,
  deferredInstallPrompt: null,
  isSyncing: false,
  currentShortUrl: '',
  autoSyncEnabled: true,
  lastSyncedAt: 0,
  swRegistration: null,
  autoSyncTimer: null
};

const els = {
  header: document.getElementById('siteHeader'),
  openSearchBtn: document.getElementById('openSearchBtn'),
  openShortlinkBtn: document.getElementById('openShortlinkBtn'),
  mobileShortlinkBtn: document.getElementById('mobileShortlinkBtn'),
  heroShortlinkBtn: document.getElementById('heroShortlinkBtn'),
  heroDeviceText: document.getElementById('heroDeviceText'),
  heroShortUrlChip: document.getElementById('heroShortUrlChip'),
  refreshAppsBtn: document.getElementById('refreshAppsBtn'),
  refreshBtnLabel: document.getElementById('refreshBtnLabel'),
  barRefreshAppsBtn: document.getElementById('barRefreshAppsBtn'),
  autoSyncToggle: document.getElementById('autoSyncToggle'),
  mobileRefreshBtn: document.getElementById('mobileRefreshBtn'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileDrawer: document.getElementById('mobileDrawer'),
  searchInput: document.getElementById('searchInput'),
  categoryTabs: document.getElementById('categoryTabs'),
  sortSelect: document.getElementById('sortSelect'),
  resultCount: document.getElementById('resultCount'),
  syncStatusText: document.getElementById('syncStatusText'),
  appGrid: document.getElementById('appGrid'),
  emptyState: document.getElementById('emptyState'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  installPwaBtn: document.getElementById('installPwaBtn'),
  themeToggle: document.getElementById('themeToggle'),
  modal: document.getElementById('appModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  modalIcon: document.getElementById('modalIcon'),
  modalTitle: document.getElementById('modalTitle'),
  modalMeta: document.getElementById('modalMeta'),
  modalTagline: document.getElementById('modalTagline'),
  modalCoverWrap: document.getElementById('modalCoverWrap'),
  modalCover: document.getElementById('modalCover'),
  modalOverview: document.getElementById('modalOverview'),
  modalSpecs: document.getElementById('modalSpecs'),
  modalHighlightsBlock: document.getElementById('modalHighlightsBlock'),
  modalHighlights: document.getElementById('modalHighlights'),
  modalPlatformsBlock: document.getElementById('modalPlatformsBlock'),
  modalPlatformsGrid: document.getElementById('modalPlatformsGrid'),
  modalCliBlock: document.getElementById('modalCliBlock'),
  modalCliList: document.getElementById('modalCliList'),
  modalInstallBlock: document.getElementById('modalInstallBlock'),
  modalInstallHeading: document.getElementById('modalInstallHeading'),
  modalInstallSteps: document.getElementById('modalInstallSteps'),
  modalSysReqList: document.getElementById('modalSysReqList'),
  modalHashBlock: document.getElementById('modalHashBlock'),
  modalHash: document.getElementById('modalHash'),
  copyHashBtn: document.getElementById('copyHashBtn'),
  shareAppBtn: document.getElementById('shareAppBtn'),
  modalQrBtn: document.getElementById('modalQrBtn'),
  modalSupportLink: document.getElementById('modalSupportLink'),
  modalDownloadBtn: document.getElementById('modalDownloadBtn'),
  openGuideModalBtn: document.getElementById('openGuideModalBtn'),
  guideModal: document.getElementById('guideModal'),
  guideCloseBtn: document.getElementById('guideCloseBtn'),
  copyPsCmdBtn: document.getElementById('copyPsCmdBtn'),
  psCmdText: document.getElementById('psCmdText'),
  shortlinkModal: document.getElementById('shortlinkModal'),
  shortlinkCloseBtn: document.getElementById('shortlinkCloseBtn'),
  shortlinkTargetSelect: document.getElementById('shortlinkTargetSelect'),
  primaryShortUrlInput: document.getElementById('primaryShortUrlInput'),
  copyPrimaryUrlBtn: document.getElementById('copyPrimaryUrlBtn'),
  ultraShortUrlInput: document.getElementById('ultraShortUrlInput'),
  genUltraShortBtn: document.getElementById('genUltraShortBtn'),
  nativeSharePortalBtn: document.getElementById('nativeSharePortalBtn'),
  qrSvgStage: document.getElementById('qrSvgStage'),
  qrTargetCaption: document.getElementById('qrTargetCaption'),
  downloadQrPngBtn: document.getElementById('downloadQrPngBtn'),
  toast: document.getElementById('toast')
};

function initTheme() {
  const saved = localStorage.getItem('rinapp-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
    return;
  }
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  document.documentElement.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rinapp-theme', next);
}

function detectUserPlatform() {
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/Android/i.test(ua)) return 'android';
  return 'pc';
}

function detectDetailedDevice() {
  const ua = navigator.userAgent || '';
  const plat = detectUserPlatform();
  if (plat === 'ios') {
    return { platform: 'ios', osKey: 'ios', label: 'iPhone / iPad (iOS)' };
  }
  if (plat === 'android') {
    return { platform: 'android', osKey: 'android', label: 'Điện thoại Android' };
  }
  if (/Macintosh|Mac OS X/i.test(ua)) {
    return { platform: 'pc', osKey: 'macos', label: 'Máy tính macOS' };
  }
  if (/Windows/i.test(ua)) {
    const is64 = /WOW64|Win64|x64|amd64|ARM64/i.test(ua);
    return is64
      ? { platform: 'pc', osKey: 'win64', label: 'Máy tính Windows 64-bit' }
      : { platform: 'pc', osKey: 'win32', label: 'Máy tính Windows 32-bit (x86)' };
  }
  if (/Linux/i.test(ua)) {
    return { platform: 'pc', osKey: 'win64', label: 'Máy tính Linux / PC' };
  }
  return { platform: 'pc', osKey: 'win64', label: 'Máy tính PC' };
}

function normalizeSearchText(str) {
  return String(str == null ? '' : str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function formatBytes(bytes) {
  if (typeof bytes !== 'number' || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

function formatDateVN(isoDate) {
  if (!isoDate) return '';
  const clean = String(isoDate).slice(0, 10);
  const parts = clean.split('-');
  if (parts.length !== 3) return clean;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


function compareSemver(a, b) {
  const pa = String(a || '').replace(/^v/i, '').match(/\d+/g);
  const pb = String(b || '').replace(/^v/i, '').match(/\d+/g);
  if (!pa || !pb) return 0;
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const na = Number(pa[i] || 0);
    const nb = Number(pb[i] || 0);
    if (na !== nb) return na > nb ? 1 : -1;
  }
  return 0;
}

function formatSyncTimeHHMM(tsMs) {
  if (!tsMs) return '';
  const d = new Date(tsMs);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '#';
  if (/^https?:\/\//i.test(raw) || raw.startsWith('downloads/') || raw.startsWith('./downloads/') || raw.startsWith('/')) {
    return raw;
  }
  return '#';
}

function isDirectFileUrl(url) {
  const u = String(url || '').trim();
  if (!u || u === '#') return false;
  if (u.startsWith('downloads/') || u.startsWith('./downloads/')) return true;
  if (/\/releases\/download\//i.test(u)) return true;
  if (/\.(exe|msi|zip|7z|apk|mobileconfig|dmg|html|pdf|dotm|xlam)(\?.*)?$/i.test(u)) return true;
  if (/codeload\.github\.com\//i.test(u)) return true;
  return false;
}

function encodeRepoPath(path) {
  return String(path)
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

function readCache(key, ttlMs, allowStale = false) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (allowStale || Date.now() - parsed.ts < ttlMs) return parsed.data;
  } catch (_err) {}
  return null;
}

function writeCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch (_err) {}
}

function clearSyncCaches() {
  try {
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('rinapp-sync-') || k.startsWith('rinapp-logo-'))) {
        toRemove.push(k);
      }
    }
    toRemove.forEach((k) => localStorage.removeItem(k));
  } catch (_err) {}
}

function isRateLimited() {
  try {
    const until = Number(localStorage.getItem(RATE_LIMIT_KEY) || 0);
    return until > Date.now();
  } catch (_err) {
    return false;
  }
}

async function remoteFetchJson(url) {
  if (isRateLimited()) return { ok: false, status: 403, data: null };
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
      const resetSec = Number(res.headers.get('x-ratelimit-reset') || 0);
      const untilMs = resetSec > 0 ? resetSec * 1000 : Date.now() + 15 * 60 * 1000;
      try { localStorage.setItem(RATE_LIMIT_KEY, String(untilMs)); } catch (_e) {}
      return { ok: false, status: 403, data: null };
    }
    if (!res.ok) return { ok: false, status: res.status, data: null };
    return { ok: true, status: res.status, data: await res.json() };
  } catch (_err) {
    return { ok: false, status: 0, data: null };
  }
}

async function copyTextWithFeedback(text, successMsg) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg || 'Đã sao chép vào bộ nhớ tạm');
  } catch (_err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Đã sao chép vào bộ nhớ tạm');
    } catch (_e) {
      showToast('Không thể sao chép tự động, vui lòng bôi đen để sao chép');
    }
    ta.remove();
  }
}

// ==========================================================================
// Instant Direct File Download Engine (Zero page redirects, OS-aware!)
// ==========================================================================
function triggerBrowserFileDownload(url, fileName) {
  const a = document.createElement('a');
  a.href = url;
  if (fileName) a.setAttribute('download', fileName);
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => a.remove(), 120);
}

async function executeDirectDownload(url, fileName, mode, displayLabel) {
  const safeUrl = sanitizeUrl(url);
  if (safeUrl === '#') {
    showToast('Tệp tải đang được chuẩn bị, vui lòng thử lại sau ít giây.');
    return;
  }

  showToast(`Đang tải xuống ${displayLabel || fileName || 'tệp cài đặt'}...`);

  if (mode === 'ios-profile') {
    if (detectUserPlatform() === 'ios') {
      window.location.href = safeUrl;
    } else {
      triggerBrowserFileDownload(safeUrl, fileName || 'ScannerRin-iOS.mobileconfig');
    }
    return;
  }

  if (mode === 'blob') {
    try {
      const res = await fetch(safeUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      triggerBrowserFileDownload(blobUrl, fileName || 'ScannerRin_PC.html');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      return;
    } catch (_err) {
      triggerBrowserFileDownload(safeUrl, fileName || 'ScannerRin_PC.html');
      return;
    }
  }

  triggerBrowserFileDownload(safeUrl, fileName || '');
}

async function resolveAndDownloadApp(app, platformKey) {
  if (!app) return;

  // Guide-only CLI apps (RinPC Audit) have NO download: open guide modal instead
  if (isRinPcAuditApp(app)) {
    openModal(app.id, true);
    return;
  }

  // 1. Multi-platform variant download (ScannerRin: iOS / Android / PC)
  if (Array.isArray(app.platformDownloads) && app.platformDownloads.length > 0) {
    const targetKey = platformKey || detectUserPlatform();
    const variant = app.platformDownloads.find((p) => p.platform === targetKey) || app.platformDownloads[0];
    await executeDirectDownload(variant.url, variant.fileName, variant.mode, `${app.name} (${variant.shortLabel})`);
    return;
  }

  // 1b. OS-specific architecture download (e.g., RinKey: win64 / win32 / macos)
  if (app.osDownloads && typeof app.osDownloads === 'object') {
    const device = detectDetailedDevice();
    const chosenOsKey = (platformKey && app.osDownloads[platformKey]) ? platformKey : device.osKey;
    const osVariant = app.osDownloads[chosenOsKey] || app.osDownloads.win64;
    if (osVariant && isDirectFileUrl(osVariant.url)) {
      await executeDirectDownload(osVariant.url, osVariant.fileName || '', 'direct', `${app.name} (${osVariant.label || chosenOsKey})`);
      return;
    }
  }

  // 1c. Web App discovered directly (opens live app URL)
  if (app.type === 'webapp' && app.webAppUrl && /^https?:\/\//i.test(app.webAppUrl)) {
    window.open(app.webAppUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  // 2. Local embedded file or already-resolved direct binary URL
  if (app.localDownload || isDirectFileUrl(app.downloadUrl)) {
    await executeDirectDownload(app.downloadUrl, app.fileName || '', 'direct', app.name);
    return;
  }

  // 3. On-demand silent resolution if user clicks before background sync finishes
  if (app.githubRepo && app.githubRepo.includes('/')) {
    showToast(`Đang chuẩn bị bộ cài ${app.name}...`);
    const rel = await fetchLatestRelease(app.githubRepo, false);
    if (rel) applyReleaseToApp(app, rel);

    if (isDirectFileUrl(app.downloadUrl)) {
      await executeDirectDownload(app.downloadUrl, app.fileName || '', 'direct', app.name);
      return;
    }

    for (const altRepo of (app.altGithubRepos || [])) {
      const altRel = await fetchLatestRelease(altRepo, false);
      if (altRel) {
        app.githubRepo = altRepo;
        applyReleaseToApp(app, altRel);
        if (isDirectFileUrl(app.downloadUrl)) {
          await executeDirectDownload(app.downloadUrl, app.fileName || '', 'direct', app.name);
          return;
        }
      }
    }

    const branch = app._defaultBranch || 'main';
    const directZip = `https://codeload.github.com/${app.githubRepo}/zip/refs/heads/${encodeURIComponent(branch)}`;
    await executeDirectDownload(directZip, `${app.id}.zip`, 'direct', app.name);
    return;
  }

  showToast(`Hiện chưa có tệp cài đặt cho ${app.name}. Vui lòng liên hệ Tiến Phạm qua Facebook.`);
}

// ==========================================================================
// Background Asset & Release Synchronization (100% invisible, Stale-Safe)
// ==========================================================================
function preloadImage(url) {
  return new Promise((resolve) => {
    if (!url) return resolve(false);
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

function getAppDisplayIcon(app) {
  return app.syncedIcon || app.icon;
}

function propagateSyncedLogosToDom() {
  state.apps.forEach((app) => {
    const src = getAppDisplayIcon(app);
    document.querySelectorAll(`[data-sync-logo="${app.id}"]`).forEach((img) => {
      if (img.getAttribute('src') !== src) img.src = src;
      if (!img.dataset.fallbackBound) {
        img.dataset.fallbackBound = '1';
        img.addEventListener('error', () => {
          if (img.getAttribute('src') !== app.icon) img.src = app.icon;
        });
      }
    });
  });
}

function scoreLogoCandidate(item, app) {
  if (!item || item.type !== 'blob' || !item.path) return -1;
  const p = item.path.toLowerCase();
  const extMatch = p.match(/\.(png|svg|webp|ico|jpg|jpeg)$/);
  if (!extMatch) return -1;
  const ext = extMatch[1];

  const excludePatterns = [
    'screenshot', 'screen_', 'preview', 'banner', 'og-', 'og_', 'cover',
    'wizard', 'splash', 'demo', 'mockup', 'background', 'wallpaper',
    'donate', 'qr', 'tray_e', 'tray_v', 'icon_e', 'icon_v', 'en.', 'vi.',
    '__pycache__', 'node_modules', '/obj/', '/bin/'
  ];
  if (excludePatterns.some((ex) => p.includes(ex))) return -1;

  const fileName = p.split('/').pop() || '';
  const baseName = fileName.replace(/\.[^.]+$/, '');
  const hints = (app.logoHints || []).map((h) => h.toLowerCase());
  const appSlug = (app.id || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  let score = 0;
  if (ext === 'png') score += 42;
  else if (ext === 'svg') score += 40;
  else if (ext === 'webp') score += 36;
  else if (ext === 'ico') score += 32;
  else score += 16;

  if (hints.some((h) => baseName.includes(h))) score += 55;
  if (appSlug && baseName.replace(/[^a-z0-9]/g, '').includes(appSlug)) score += 45;
  if (baseName.includes('logo')) score += 36;
  if (baseName.includes('appicon') || baseName.includes('app_icon') || baseName === 'app') score += 34;
  if (baseName.includes('icon')) score += 24;
  if (baseName.includes('favicon')) score -= 12;

  if (score < 55) return -1;
  if (p.startsWith('assets/') || p.includes('/assets/') || p.includes('/icons/') || p.includes('/resources/') || !p.includes('/')) {
    score += 14;
  }
  if (typeof item.size === 'number') {
    if (item.size >= 4096 && item.size <= 1500000) score += 10;
    else if (item.size < 800 && ext !== 'svg') score -= 18;
  }
  return score;
}

async function inspectRepoTreeAssets(app, knownBranch, forceRefresh = false) {
  const repo = app.githubRepo;
  if (!repo || !repo.includes('/')) return null;

  const cacheKey = `rinapp-logo-tree-${repo}`;
  if (!forceRefresh) {
    const cached = readCache(cacheKey, LOGO_CACHE_TTL_MS, false);
    if (cached !== null) return cached;
  }

  let branch = knownBranch || 'main';
  if (!knownBranch) {
    const repoRes = await remoteFetchJson(`https://api.github.com/repos/${repo}`);
    if (repoRes.ok && repoRes.data) {
      branch = repoRes.data.default_branch || 'main';
    } else {
      return readCache(cacheKey, LOGO_CACHE_TTL_MS, true);
    }
  }

  if (app.githubLogoPath) {
    const rawExplicit = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${encodeRepoPath(app.githubLogoPath)}`;
    if (await preloadImage(rawExplicit)) {
      const explicitResult = { logo: { url: rawExplicit, path: app.githubLogoPath } };
      writeCache(cacheKey, explicitResult);
      return explicitResult;
    }
  }

  const treeRes = await remoteFetchJson(`https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
  if (!treeRes.ok || !treeRes.data) {
    return readCache(cacheKey, LOGO_CACHE_TTL_MS, true);
  }

  const entries = Array.isArray(treeRes.data.tree) ? treeRes.data.tree : [];
  let chosenLogo = null;
  const ranked = entries
    .map((item) => ({ item, score: scoreLogoCandidate(item, app) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  for (const cand of ranked) {
    const rawUrl = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${encodeRepoPath(cand.item.path)}`;
    if (await preloadImage(rawUrl)) {
      chosenLogo = { url: rawUrl, path: cand.item.path };
      break;
    }
  }

  const result = { logo: chosenLogo };
  writeCache(cacheKey, result);
  return result;
}

function pickPrimaryAsset(assets, osKey) {
  if (!Array.isArray(assets) || !assets.length) return null;
  const targetOs = osKey || detectDetailedDevice().osKey;

  if (targetOs === 'macos') {
    const macMatch = assets.find((a) => /\.dmg$/i.test(a.name || ''))
      || assets.find((a) => /mac|darwin|universal/i.test(a.name || '') && /\.zip$/i.test(a.name || ''));
    if (macMatch) return macMatch;
  }

  if (targetOs === 'win32') {
    const x86Setup = assets.find((a) => /setup.*(x86|win32|32bit).*\.exe$/i.test(a.name || ''))
      || assets.find((a) => /(x86|win32).*\.exe$/i.test(a.name || ''));
    if (x86Setup) return x86Setup;
  }

  const win64Setup = assets.find((a) => /setup.*\.exe$/i.test(a.name || '') && !/(x86|win32)/i.test(a.name || ''));
  if (win64Setup) return win64Setup;

  const priority = [/setup.*\.exe$/i, /\.exe$/i, /\.msi$/i, /\.zip$/i, /\.apk$/i, /\.dmg$/i, /\.7z$/i];
  for (const regex of priority) {
    const match = assets.find((a) => regex.test(a.name || '') && !/^(CHANGELOG|VERSION|SHA256)/i.test(a.name || ''));
    if (match) return match;
  }
  return assets.find((a) => !/\.(txt|md)$/i.test(a.name || '')) || assets[0];
}

async function fetchOwnerRepos(owner, forceRefresh = false) {
  const cacheKey = `rinapp-sync-repos-${owner}`;
  if (!forceRefresh) {
    const cached = readCache(cacheKey, SYNC_CACHE_TTL_MS, false);
    if (cached) return { data: cached, fromLive: false };
  }
  const res = await remoteFetchJson(`https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&sort=updated&per_page=100`);
  if (!res.ok || !Array.isArray(res.data)) {
    const stale = readCache(cacheKey, SYNC_CACHE_TTL_MS, true);
    return { data: stale, fromLive: false, failed: true, status: res.status };
  }
  const slim = res.data
    .filter((r) => !r.fork && !r.archived)
    .map((r) => ({
      name: r.name,
      full_name: r.full_name,
      description: r.description || '',
      homepage: String(r.homepage || '').trim(),
      default_branch: r.default_branch || 'main',
      pushed_at: r.pushed_at || r.updated_at || ''
    }));
  writeCache(cacheKey, slim);
  return { data: slim, fromLive: true };
}

async function fetchLatestRelease(repo, forceRefresh = false) {
  const cacheKey = `rinapp-sync-rel-${repo}`;
  if (!forceRefresh) {
    const cached = readCache(cacheKey, SYNC_CACHE_TTL_MS, false);
    if (cached !== null) return cached;
  }

  const resLatest = await remoteFetchJson(`https://api.github.com/repos/${repo}/releases/latest`);
  if (resLatest.ok && resLatest.data) {
    writeCache(cacheKey, resLatest.data);
    return resLatest.data;
  }
  if (resLatest.status === 404) {
    const resList = await remoteFetchJson(`https://api.github.com/repos/${repo}/releases?per_page=1`);
    if (resList.ok && Array.isArray(resList.data) && resList.data.length > 0) {
      writeCache(cacheKey, resList.data[0]);
      return resList.data[0];
    }
    if (resList.ok) {
      writeCache(cacheKey, null);
    }
    return null;
  }
  return readCache(cacheKey, SYNC_CACHE_TTL_MS, true);
}

function formatRepoDisplayName(repoName) {
  return String(repoName || '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildDiscoveredAppEntry(repoObj) {
  const slug = String(repoObj.name || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const profile = KNOWN_APP_PROFILES.find((p) => p.match.test(repoObj.name));
  const cleanName = profile ? profile.name : formatRepoDisplayName(repoObj.name);
  const cleanDesc = (repoObj.description || '').replace(/github/gi, '').trim();
  const homepage = String(repoObj.homepage || '').trim();
  const hasWebHomepage = /^https?:\/\//i.test(homepage) && !/github\.com/i.test(homepage);

  return {
    id: slug,
    name: cleanName,
    version: 'Mới nhất',
    category: profile ? profile.category : (hasWebHomepage ? 'Ứng dụng Web' : 'Phần mềm mới'),
    type: hasWebHomepage ? 'webapp' : 'desktop',
    webAppUrl: hasWebHomepage ? homepage : '',
    featured: true,
    shortDesc: profile ? profile.shortDesc : (cleanDesc || `Phần mềm tiện ích ${cleanName} mới phát hành do Tiến Phạm xây dựng, tối ưu cho công việc hằng ngày.`),
    overview: profile ? profile.overview : (cleanDesc || `${cleanName} là công cụ do Tiến Phạm phát triển, đóng gói gọn nhẹ, dễ cài đặt và tự động đồng bộ bản cập nhật mới nhất.`),
    highlights: profile ? profile.highlights : [
      'Tự động phát hiện và đồng bộ phiên bản phát hành mới nhất ngay trên cổng RinApp.',
      'Thiết kế gọn nhẹ, giao diện trực quan dễ thao tác cho người dùng Việt.',
      'Đóng gói sạch sẽ, không quảng cáo, tải trực tiếp bộ cài đặt chính thức.'
    ],
    os: profile ? profile.os : (hasWebHomepage ? 'iOS · Android · PC (Trình duyệt)' : 'Windows 10 / 11 (64-bit)'),
    size: hasWebHomepage ? 'Mở trực tuyến' : 'Tải trực tiếp',
    updatedAt: (repoObj.pushed_at || '').slice(0, 10),
    icon: profile ? profile.icon : 'assets/icons/utility-default.svg',
    cover: profile ? profile.cover : 'assets/showcase/generic-stage.png',
    githubRepo: repoObj.full_name,
    altGithubRepos: [],
    downloadUrl: '',
    localDownload: false,
    githubLogoPath: '',
    logoHints: profile ? profile.logoHints : [slug, 'logo', 'icon'],
    systemRequirements: profile ? profile.systemRequirements : [
      hasWebHomepage ? 'Thiết bị: Điện thoại iPhone, Android hoặc máy tính Windows / macOS có trình duyệt hiện đại.' : 'Hệ điều hành: Windows 10 hoặc Windows 11 (64-bit).',
      'Bộ nhớ (RAM): Tối thiểu 4 GB.',
      'Ổ cứng trống: Tối thiểu 150 MB.'
    ],
    installSteps: profile ? profile.installSteps : [
      'Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads. Nếu tệp tải về có đuôi .zip, nhấp chuột phải → chọn Extract All... (Giải nén tại đây) ra một thư mục riêng.',
      'Bước 2 (Bấm tệp cài đặt): Mở thư mục vừa giải nén và nhấp đúp vào tệp cài đặt (.exe hoặc .bat) bên trong.',
      'Bước 3 (Vượt cảnh báo Windows nếu có): Nếu thấy hộp thoại SmartScreen, chọn More info → bấm Run anyway để cài đặt và sử dụng.'
    ],
    _autoDiscovered: true,
    _defaultBranch: repoObj.default_branch || 'main',
    _hasWebHomepage: hasWebHomepage
  };
}

function applyReleaseToApp(app, rel) {
  if (!rel) return false;
  if (rel.published_at) app.updatedAt = rel.published_at.slice(0, 10);

  if (isRinPcAuditApp(app)) {
    if (rel.tag_name) app.version = rel.tag_name.replace(/^v/i, '');
    return true;
  }

  if (app.localDownload && !app.allowRemoteUpgrade) {
    return true;
  }

  const incomingVer = rel.tag_name ? rel.tag_name.replace(/^v/i, '') : '';
  if (app.localDownload && app.allowRemoteUpgrade) {
    const hasRemoteAssets = Array.isArray(rel.assets) && rel.assets.length > 0;
    if (!hasRemoteAssets) {
      if (incomingVer && compareSemver(incomingVer, app.version) > 0) {
        app.version = incomingVer;
      }
      return true;
    }
  }

  if (incomingVer) {
    if (!app.version || app.version === 'Mới nhất' || compareSemver(incomingVer, app.version) >= 0) {
      app.version = incomingVer;
    }
  }

  if (Array.isArray(rel.assets) && rel.assets.length > 0) {
    if (Array.isArray(app.platformDownloads) && app.platformDownloads.length > 0) {
      const apkAsset = rel.assets.find((a) => /\.apk$/i.test(a.name || ''));
      const iosAsset = rel.assets.find((a) => /\.mobileconfig$/i.test(a.name || ''));
      const pcExeZip = rel.assets.find((a) => /\.(exe|msi|zip)$/i.test(a.name || '') && !/android|ios/i.test(a.name || ''));
      const pcHtml = rel.assets.find((a) => /\.html$/i.test(a.name || ''));

      app.platformDownloads.forEach((p) => {
        if (p.platform === 'android' && apkAsset && apkAsset.browser_download_url) {
          p.url = apkAsset.browser_download_url;
          p.fileName = apkAsset.name;
          p.format = `Bộ cài .APK (${formatBytes(apkAsset.size)})`;
        }
        if (p.platform === 'ios' && iosAsset && iosAsset.browser_download_url) {
          p.url = iosAsset.browser_download_url;
          p.fileName = iosAsset.name;
        }
        if (p.platform === 'pc') {
          if (pcExeZip && pcExeZip.browser_download_url) {
            p.url = pcExeZip.browser_download_url;
            p.fileName = pcExeZip.name;
            p.mode = 'direct';
            p.format = `Bộ cài PC (${formatBytes(pcExeZip.size)})`;
          } else if (pcHtml && pcHtml.browser_download_url) {
            p.url = pcHtml.browser_download_url;
            p.fileName = pcHtml.name;
            p.mode = 'direct';
            p.format = `Bản PC (${formatBytes(pcHtml.size)})`;
          }
        }
      });
      app.downloads = rel.assets.reduce((sum, item) => sum + (item.download_count || 0), 0);
      return true;
    }

    if (app.osDownloads && typeof app.osDownloads === 'object') {
      const w64 = pickPrimaryAsset(rel.assets, 'win64');
      const w32 = pickPrimaryAsset(rel.assets, 'win32');
      const mac = pickPrimaryAsset(rel.assets, 'macos');
      if (w64 && w64.browser_download_url && app.osDownloads.win64) {
        if (app.osDownloads.win64.fileName !== w64.name) app.osDownloads.win64.sha256 = '';
        app.osDownloads.win64.url = w64.browser_download_url;
        app.osDownloads.win64.fileName = w64.name;
        if (typeof w64.size === 'number') app.osDownloads.win64.size = formatBytes(w64.size);
        if (w64.digest && w64.digest.startsWith('sha256:')) {
          app.osDownloads.win64.sha256 = w64.digest.replace(/^sha256:/, '');
        }
      }
      if (w32 && w32.browser_download_url && /(x86|win32)/i.test(w32.name || '') && app.osDownloads.win32) {
        if (app.osDownloads.win32.fileName !== w32.name) app.osDownloads.win32.sha256 = '';
        app.osDownloads.win32.url = w32.browser_download_url;
        app.osDownloads.win32.fileName = w32.name;
        if (typeof w32.size === 'number') app.osDownloads.win32.size = formatBytes(w32.size);
        if (w32.digest && w32.digest.startsWith('sha256:')) {
          app.osDownloads.win32.sha256 = w32.digest.replace(/^sha256:/, '');
        }
      }
      if (mac && mac.browser_download_url && /\.(dmg|zip)$/i.test(mac.name || '') && app.osDownloads.macos) {
        if (app.osDownloads.macos.fileName !== mac.name) app.osDownloads.macos.sha256 = '';
        app.osDownloads.macos.url = mac.browser_download_url;
        app.osDownloads.macos.fileName = mac.name;
        if (typeof mac.size === 'number') app.osDownloads.macos.size = formatBytes(mac.size);
        if (mac.digest && mac.digest.startsWith('sha256:')) {
          app.osDownloads.macos.sha256 = mac.digest.replace(/^sha256:/, '');
        }
      }
    }

    const primary = pickPrimaryAsset(rel.assets);
    if (primary) {
      const prevFileName = app.fileName || '';
      if (primary.browser_download_url) {
        app.downloadUrl = primary.browser_download_url;
        app.localDownload = false;
      }
      if (primary.name) app.fileName = primary.name;
      if (typeof primary.size === 'number') app.size = formatBytes(primary.size);
      if (primary.digest && primary.digest.startsWith('sha256:')) {
        app.sha256 = primary.digest.replace(/^sha256:/, '');
      } else if (prevFileName && primary.name && prevFileName !== primary.name) {
        app.sha256 = '';
      }
    }
    app.downloads = rel.assets.reduce((sum, item) => sum + (item.download_count || 0), 0);
    return true;
  }
  return false;
}

async function fetchLiveCatalogSnapshot() {
  try {
    const path = (state.site && state.site.liveCatalogPath) || LIVE_CATALOG_PATH;
    const res = await fetch(`${path}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data !== 'object' || !Array.isArray(data.repos)) return null;
    return data;
  } catch (_err) {
    return null;
  }
}

function getIgnoreRepoSet() {
  const owner = ((state.site && state.site.githubOwner) || 'RinPT95').toLowerCase();
  const baseIgnored = ['app', 'pc', 'rinapp', 'rinapp-web', 'rinapp.ap.net', owner, `${owner}.github.io`];
  return new Set([
    ...baseIgnored,
    ...(((state.site && state.site.ignoreRepos) || []).map((n) => String(n).toLowerCase()))
  ]);
}

function applyCatalogDataset(ownerRepos, releaseLookup, logoLookup, trackers) {
  if (!Array.isArray(ownerRepos) || !ownerRepos.length) return;
  const ignoreSet = getIgnoreRepoSet();
  const autoDiscover = state.site && state.site.autoDiscoverGithubRepos !== false;

  const repoMap = new Map();
  ownerRepos.forEach((r) => {
    if (r && r.full_name) repoMap.set(r.full_name.toLowerCase(), r);
  });

  const claimedRepos = new Set();
  state.apps.forEach((app) => {
    const candidates = [app.githubRepo, ...(app.altGithubRepos || [])].filter(Boolean);
    const matched = candidates.find((c) => repoMap.has(c.toLowerCase()));
    if (matched) {
      const rObj = repoMap.get(matched.toLowerCase());
      app.githubRepo = rObj.full_name;
      app._defaultBranch = rObj.default_branch || 'main';
      claimedRepos.add(rObj.full_name.toLowerCase());
    } else if (app.githubRepo) {
      claimedRepos.add(app.githubRepo.toLowerCase());
    }
    (app.altGithubRepos || []).forEach((alt) => claimedRepos.add(alt.toLowerCase()));

    if (app.githubRepo) {
      const key = app.githubRepo.toLowerCase();
      const logoUrl = logoLookup.get(key);
      if (logoUrl) app.syncedIcon = logoUrl;
      const rel = releaseLookup.get(key);
      if (rel) {
        const prevVer = app.version;
        applyReleaseToApp(app, rel);
        if (prevVer && app.version && prevVer !== app.version && compareSemver(app.version, prevVer) > 0) {
          trackers.upgraded.set(app.id, `${app.name} v${app.version}`);
        }
      }
    }
  });

  if (!autoDiscover) return;

  const existingIds = new Set(state.apps.map((a) => a.id));
  for (const rObj of ownerRepos) {
    const key = String(rObj.full_name || '').toLowerCase();
    const nameKey = String(rObj.name || '').toLowerCase();
    if (!key || claimedRepos.has(key)) continue;
    if (ignoreSet.has(nameKey) || ignoreSet.has(key)) continue;

    const cand = buildDiscoveredAppEntry(rObj);
    const rel = releaseLookup.get(key) || null;
    const hasAssets = rel ? applyReleaseToApp(cand, rel) : false;
    const hasTagOnly = Boolean(rel && rel.tag_name && !hasAssets);

    if (hasAssets) {
      cand.type = 'desktop';
      cand._verified = true;
    } else if (hasTagOnly) {
      const branch = cand._defaultBranch || 'main';
      cand.downloadUrl = `https://codeload.github.com/${cand.githubRepo}/zip/refs/heads/${encodeURIComponent(branch)}`;
      cand.fileName = `${cand.id}.zip`;
      cand._verified = true;
    } else if (cand._hasWebHomepage) {
      cand._verified = true;
    }

    if (cand._verified && !existingIds.has(cand.id)) {
      const logoUrl = logoLookup.get(key);
      if (logoUrl) cand.syncedIcon = logoUrl;
      state.apps.push(cand);
      existingIds.add(cand.id);
      claimedRepos.add(key);
      trackers.added.set(cand.id, cand.name);
    }
  }
}

function setSyncButtonsBusy(isBusy) {
  [els.refreshAppsBtn, els.barRefreshAppsBtn].forEach((btn) => {
    if (!btn) return;
    btn.classList.toggle('is-spinning', isBusy);
    btn.disabled = isBusy;
  });
  if (els.refreshBtnLabel) {
    els.refreshBtnLabel.textContent = isBusy ? 'Đang cập nhật...' : 'Cập nhật mới nhất';
  }
}

function updateAutoSyncUi() {
  if (els.autoSyncToggle) {
    els.autoSyncToggle.checked = Boolean(state.autoSyncEnabled);
  }
  const wrap = els.autoSyncToggle && els.autoSyncToggle.closest('.auto-sync-switch');
  if (wrap) {
    wrap.classList.toggle('is-on', Boolean(state.autoSyncEnabled));
  }
}

function scheduleAutoSyncTimer() {
  if (state.autoSyncTimer) {
    clearInterval(state.autoSyncTimer);
    state.autoSyncTimer = null;
  }
  if (!state.autoSyncEnabled) return;
  const mins = Math.max(5, Number((state.site && state.site.autoSyncIntervalMinutes) || 10));
  state.autoSyncTimer = setInterval(() => {
    if (document.visibilityState === 'visible' && !state.isSyncing) {
      syncRemoteCatalog(false, { silent: true });
    }
  }, mins * 60 * 1000);
}

function initAutoSyncPreference() {
  try {
    const saved = localStorage.getItem(AUTO_SYNC_PREF_KEY);
    if (saved === '0' || saved === 'false') {
      state.autoSyncEnabled = false;
    } else if (saved === '1' || saved === 'true') {
      state.autoSyncEnabled = true;
    } else {
      state.autoSyncEnabled = !(state.site && state.site.enableAutoSync === false);
    }
    state.lastSyncedAt = Number(localStorage.getItem(LAST_SYNC_TS_KEY) || 0);
  } catch (_err) {
    state.autoSyncEnabled = true;
  }
  updateAutoSyncUi();
  scheduleAutoSyncTimer();
}

async function syncRemoteCatalog(forceRefresh = false, opts = {}) {
  if (state.isSyncing) return;
  state.isSyncing = true;
  setSyncButtonsBusy(true);

  if (els.syncStatusText) {
    els.syncStatusText.textContent = forceRefresh
      ? 'Đang quét phiên bản & phần mềm mới nhất...'
      : 'Đang kiểm tra phiên bản mới...';
  }

  const trackers = { added: new Map(), upgraded: new Map() };
  let snapshotUsed = false;
  let liveSucceeded = false;
  let liveRateLimited = false;

  try {
    if (forceRefresh && state.swRegistration && typeof state.swRegistration.update === 'function') {
      state.swRegistration.update().catch(() => {});
    }

    const owner = (state.site && state.site.githubOwner) || 'RinPT95';
    const enableLogoSync = state.site && state.site.enableGithubLogoSync !== false;
    const ignoreSet = getIgnoreRepoSet();

    // Layer 1: Zero-rate-limit server snapshot (data/live-catalog.json)
    const snapshot = await fetchLiveCatalogSnapshot();
    if (snapshot && Array.isArray(snapshot.repos) && snapshot.repos.length > 0) {
      const snapReleases = new Map();
      Object.entries(snapshot.releases || {}).forEach(([k, v]) => snapReleases.set(k.toLowerCase(), v));
      const snapLogos = new Map();
      Object.entries(snapshot.logos || {}).forEach(([k, v]) => snapLogos.set(k.toLowerCase(), v));
      applyCatalogDataset(snapshot.repos, snapReleases, snapLogos, trackers);
      snapshotUsed = true;
    }

    // Layer 2: Real-time direct check for brand-new repos & just-published releases
    const shouldQueryLive = forceRefresh || !isRateLimited();
    if (shouldQueryLive) {
      const repoRes = await fetchOwnerRepos(owner, forceRefresh);
      if (repoRes && Array.isArray(repoRes.data) && repoRes.data.length > 0) {
        if (repoRes.fromLive) liveSucceeded = true;
        const ownerRepos = repoRes.data;
        const liveReleases = new Map();
        const liveLogos = new Map();

        const targetRepos = ownerRepos.filter((r) => {
          const n = String(r.name || '').toLowerCase();
          const fn = String(r.full_name || '').toLowerCase();
          return fn && !ignoreSet.has(n) && !ignoreSet.has(fn);
        });

        await Promise.allSettled(
          targetRepos.map(async (rObj) => {
            const fullName = rObj.full_name;
            const key = fullName.toLowerCase();
            const existingApp = state.apps.find((a) =>
              [a.githubRepo, ...(a.altGithubRepos || [])].some((c) => c && c.toLowerCase() === key)
            );
            const rel = await fetchLatestRelease(fullName, forceRefresh);
            if (rel) liveReleases.set(key, rel);
            if (enableLogoSync && (!existingApp || !existingApp.syncedIcon || forceRefresh)) {
              const probeApp = existingApp || {
                id: String(rObj.name || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
                githubRepo: fullName,
                githubLogoPath: '',
                logoHints: [String(rObj.name || '').toLowerCase(), 'logo', 'icon']
              };
              const treeRes = await inspectRepoTreeAssets(probeApp, rObj.default_branch || 'main', forceRefresh);
              if (treeRes && treeRes.logo && treeRes.logo.url) {
                liveLogos.set(key, treeRes.logo.url);
              }
            }
          })
        );

        applyCatalogDataset(ownerRepos, liveReleases, liveLogos, trackers);
      } else if (repoRes && repoRes.status === 403) {
        liveRateLimited = true;
      }
    } else {
      liveRateLimited = isRateLimited();
    }

    renderCategoryTabs();
    renderApps();
    propagateSyncedLogosToDom();
    populateShortlinkTargets();
    if (state.activeApp && !els.modal.hidden) populateModal(state.activeApp);

    const nowMs = Date.now();
    state.lastSyncedAt = nowMs;
    try { localStorage.setItem(LAST_SYNC_TS_KEY, String(nowMs)); } catch (_e) {}

    const addedCount = trackers.added.size;
    const upgradedCount = trackers.upgraded.size;
    const hhmm = formatSyncTimeHHMM(nowMs);
    const deltaParts = [];
    if (addedCount > 0) deltaParts.push(`+${addedCount} phần mềm mới`);
    if (upgradedCount > 0) deltaParts.push(`${upgradedCount} bản nâng cấp`);

    if (els.syncStatusText) {
      if (deltaParts.length > 0) {
        els.syncStatusText.textContent = `Đã cập nhật lúc ${hhmm} · ${deltaParts.join(', ')}`;
      } else if (liveSucceeded || snapshotUsed) {
        els.syncStatusText.textContent = `Đã đồng bộ bản mới nhất lúc ${hhmm}`;
      } else if (liveRateLimited) {
        els.syncStatusText.textContent = 'Tạm dùng dữ liệu lưu đệm (vui lòng thử lại sau ít phút)';
      } else {
        els.syncStatusText.textContent = 'Đang hiển thị danh mục mặc định mới nhất';
      }
    }

    if (forceRefresh && !opts.silent) {
      if (deltaParts.length > 0) {
        showToast(`Đã cập nhật thành công: ${deltaParts.join(', ')}`);
      } else if (liveSucceeded) {
        showToast('Tất cả phần mềm đã ở phiên bản mới nhất');
      } else if (snapshotUsed && liveRateLimited) {
        showToast('Đã đồng bộ bản mới nhất từ máy chủ (tạm giới hạn truy vấn trực tiếp)');
      } else if (liveRateLimited) {
        showToast('Tạm chạm giới hạn truy vấn mạng, đang hiển thị dữ liệu lưu đệm');
      } else {
        showToast('Không thể kết nối mạng lúc này, đang hiển thị bản sẵn có');
      }
    }
  } finally {
    state.isSyncing = false;
    setSyncButtonsBusy(false);
  }
}

// ==========================================================================
// Shortlink & Multi-Device Offline QR Controller
// ==========================================================================
function getPortalDisplayShortUrl() {
  if (state.site && state.site.shortUrl) {
    return state.site.shortUrl.replace(/^https?:\/\//i, '');
  }
  if (window.RinQrShortlink) {
    return window.RinQrShortlink.buildShareableUrl(state.site, '__home__').replace(/^https?:\/\//i, '');
  }
  return (state.site && state.site.shortDisplay) || 'rinapp.ap.net';
}

function updateHeroBannerStatus() {
  const dev = detectDetailedDevice();
  if (els.heroDeviceText) {
    els.heroDeviceText.textContent = `Thiết bị của bạn: ${dev.label} · Tự động chọn đúng bộ cài tương thích`;
  }
  if (els.heroShortUrlChip) {
    const cleanShort = getPortalDisplayShortUrl();
    els.heroShortUrlChip.textContent = `Link ngắn: ${cleanShort}`;
  }
}

function populateShortlinkTargets() {
  if (!els.shortlinkTargetSelect) return;
  const currentVal = els.shortlinkTargetSelect.value || '__home__';
  const options = [
    '<option value="__home__">Trang chủ kho phần mềm (Tất cả công cụ)</option>',
    ...state.apps.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)}</option>`)
  ];
  els.shortlinkTargetSelect.innerHTML = options.join('');
  if ([...els.shortlinkTargetSelect.options].some((o) => o.value === currentVal)) {
    els.shortlinkTargetSelect.value = currentVal;
  }
}

async function refreshShortlinkModalView(autoGenerateUltra = false) {
  if (!window.RinQrShortlink || !els.shortlinkTargetSelect) return;
  const targetId = els.shortlinkTargetSelect.value || '__home__';
  const targetApp = targetId === '__home__' ? null : state.apps.find((a) => a.id === targetId);
  const fullUrl = window.RinQrShortlink.buildShareableUrl(state.site, targetId);

  if (els.primaryShortUrlInput) els.primaryShortUrlInput.value = fullUrl;

  const preset = targetId === '__home__' ? ((state.site && state.site.shortUrl) || '') : '';
  const cacheKey = `rinapp-shorturl-v1:${fullUrl}`;
  let cachedShort = preset;
  if (!cachedShort) {
    try { cachedShort = localStorage.getItem(cacheKey) || ''; } catch (_e) {}
  }

  state.currentShortUrl = cachedShort || '';
  if (els.ultraShortUrlInput) {
    els.ultraShortUrlInput.value = cachedShort || 'Bấm nút bên cạnh để rút gọn siêu ngắn (is.gd)';
  }

  const qrUrl = cachedShort || fullUrl;
  if (els.qrSvgStage) {
    els.qrSvgStage.innerHTML = window.RinQrShortlink.renderQrSvg(qrUrl, 212);
  }
  if (els.qrTargetCaption) {
    els.qrTargetCaption.textContent = targetApp
      ? `Quét Camera / Zalo để mở thẳng: ${targetApp.name}`
      : 'Quét Camera / Zalo để mở Kho phần mềm RinApp trên mọi điện thoại & máy tính bảng';
  }

  if (autoGenerateUltra && !cachedShort) {
    if (els.ultraShortUrlInput) els.ultraShortUrlInput.value = 'Đang tạo link rút gọn...';
    const created = await window.RinQrShortlink.requestUltraShortUrl(fullUrl, preset);
    if (created) {
      state.currentShortUrl = created;
      if (els.ultraShortUrlInput) els.ultraShortUrlInput.value = created;
      if (els.qrSvgStage) els.qrSvgStage.innerHTML = window.RinQrShortlink.renderQrSvg(created, 212);
      updateHeroBannerStatus();
    } else if (els.ultraShortUrlInput) {
      els.ultraShortUrlInput.value = fullUrl;
    }
  }
}

function openShortlinkModal(preselectAppId) {
  if (!els.shortlinkModal) return;
  state.lastFocusedEl = document.activeElement;
  populateShortlinkTargets();
  if (preselectAppId && els.shortlinkTargetSelect) {
    const exists = [...els.shortlinkTargetSelect.options].some((o) => o.value === preselectAppId);
    els.shortlinkTargetSelect.value = exists ? preselectAppId : '__home__';
  }
  refreshShortlinkModalView(true);

  els.shortlinkModal.hidden = false;
  requestAnimationFrame(() => els.shortlinkModal.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
  if (els.shortlinkCloseBtn) els.shortlinkCloseBtn.focus();
}

function closeShortlinkModal() {
  if (!els.shortlinkModal) return;
  els.shortlinkModal.classList.remove('is-open');
  if (els.modal.hidden && els.guideModal.hidden) {
    document.body.style.overflow = '';
  }
  setTimeout(() => {
    if (!els.shortlinkModal.classList.contains('is-open')) {
      els.shortlinkModal.hidden = true;
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus();
      }
    }
  }, 210);
}

// ==========================================================================
// Rendering & UI Controls
// ==========================================================================
function renderCategoryTabs() {
  const counts = new Map();
  state.apps.forEach((a) => {
    if (a.category) counts.set(a.category, (counts.get(a.category) || 0) + 1);
  });
  const categories = ['Tất cả', ...counts.keys()];
  if (!categories.includes(state.category)) state.category = 'Tất cả';

  els.categoryTabs.innerHTML = categories
    .map((cat) => {
      const active = cat === state.category;
      const num = cat === 'Tất cả' ? state.apps.length : (counts.get(cat) || 0);
      return `<button type="button" class="seg-btn${active ? ' is-active' : ''}" role="tab" aria-selected="${active}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)} <span class="seg-count">${num}</span></button>`;
    })
    .join('');
}

async function loadData() {
  try {
    const res = await fetch('./data/apps.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const payload = await res.json();
    state.site = payload.site || FALLBACK_DATA.site;
    state.apps = Array.isArray(payload.apps) ? payload.apps : JSON.parse(JSON.stringify(FALLBACK_DATA.apps));
  } catch (_err) {
    state.site = FALLBACK_DATA.site;
    state.apps = JSON.parse(JSON.stringify(FALLBACK_DATA.apps));
  }

  updateHeroBannerStatus();
  renderCategoryTabs();
  renderApps();
  propagateSyncedLogosToDom();
  populateShortlinkTargets();
  openAppFromUrl();

  initAutoSyncPreference();
  if (state.site && state.site.enableGithubApi && state.autoSyncEnabled) {
    syncRemoteCatalog(false, { silent: true });
  } else if (els.syncStatusText) {
    els.syncStatusText.textContent = 'Tự động cập nhật đang tắt · Bấm "Cập nhật ngay" khi cần';
  }
}

function getFilteredApps() {
  const qNorm = normalizeSearchText(state.query);
  const filtered = state.apps.filter((app) => {
    const matchesCategory = state.category === 'Tất cả' || app.category === state.category;
    if (!matchesCategory) return false;
    if (!qNorm) return true;

    const haystack = normalizeSearchText([
      app.name,
      app.shortDesc,
      app.overview,
      app.category,
      app.os,
      ...(app.highlights || [])
    ].join(' '));

    return qNorm.split(' ').every((token) => haystack.includes(token));
  });

  return filtered.sort((a, b) => {
    if (state.sort === 'name') return a.name.localeCompare(b.name, 'vi');
    if (state.sort === 'featured') return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    return (b.updatedAt || '').localeCompare(a.updatedAt || '');
  });
}

function renderApps() {
  const list = getFilteredApps();
  const userPlat = detectUserPlatform();
  els.resultCount.textContent = `${list.length} phần mềm & công cụ`;

  if (list.length === 0) {
    els.appGrid.innerHTML = '';
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  const dlIconSvg = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 3.8V12.8M10 12.8L6.5 9.3M10 12.8L13.5 9.3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.2 15.8H15.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  const terminalIconSvg = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 6.5L8.5 10L4.5 13.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 13.5H15.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  const qrMiniSvg = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="3" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.7"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.7"/><path d="M11.5 11.5H14V14H11.5V11.5ZM14.5 14.5H17V17H14.5V14.5ZM15 11.5H17V13H15V11.5ZM11.5 15H13.5V17H11.5V15Z" fill="currentColor"/></svg>';

  els.appGrid.innerHTML = list
    .map((app) => {
      const verLabel = /^\d/.test(app.version || '') ? `v${app.version}` : (app.version || '');
      const dlText = !app.noDownload && typeof app.downloads === 'number' && app.downloads > 0
        ? ` · ${app.downloads.toLocaleString('vi-VN')} lượt tải`
        : '';

      const iconSrc = getAppDisplayIcon(app);
      const isGuideOnly = isRinPcAuditApp(app);
      const isMulti = !isGuideOnly && Array.isArray(app.platformDownloads) && app.platformDownloads.length > 0;

      let footerActions = '';
      if (isGuideOnly) {
        footerActions = `<button type="button" class="btn-primary btn-compact" data-stop-modal="true" data-open-app="${escapeHtml(app.id)}">
          ${terminalIconSvg}
          <span>Hướng dẫn</span>
        </button>`;
      } else if (isMulti) {
        footerActions = `<div class="card-platform-pills" data-stop-modal="true">
          ${app.platformDownloads
            .map((p) => {
              const matched = p.platform === userPlat ? ' is-recommended' : '';
              return `<button type="button" class="platform-pill-btn${matched}" data-direct-app="${escapeHtml(app.id)}" data-direct-platform="${escapeHtml(p.platform)}" title="Tải ngay ${escapeHtml(app.name)} cho ${escapeHtml(p.label)}">${escapeHtml(p.shortLabel)}</button>`;
            })
            .join('')}
        </div>`;
      } else {
        const isWebApp = app.type === 'webapp' && Boolean(app.webAppUrl);
        footerActions = `<button type="button" class="btn-primary btn-compact" data-stop-modal="true" data-direct-app="${escapeHtml(app.id)}">
          ${dlIconSvg}
          <span>${isWebApp ? 'Mở ngay' : 'Tải về'}</span>
        </button>`;
      }

      return `
        <article class="product-card liquid-surface" tabindex="0" role="button" data-app-id="${escapeHtml(app.id)}" aria-label="Xem chi tiết ${escapeHtml(app.name)}">
          <div class="product-card-top">
            <div class="product-cover">
              <img src="${escapeHtml(app.cover || 'assets/showcase/generic-stage.png')}" alt="Xem trước ${escapeHtml(app.name)}" width="1200" height="800" loading="lazy" />
              <span class="card-ver-badge">${escapeHtml(verLabel)}</span>
              <button type="button" class="card-qr-btn" data-stop-modal="true" data-qr-app="${escapeHtml(app.id)}" aria-label="Mã QR & link ngắn của ${escapeHtml(app.name)}" title="Mã QR & Link ngắn gửi qua điện thoại">${qrMiniSvg}</button>
            </div>
            <div class="product-icon-pedestal" title="Logo phần mềm ${escapeHtml(app.name)}">
              <img src="${escapeHtml(iconSrc)}" alt="Logo ứng dụng ${escapeHtml(app.name)}" data-sync-logo="${escapeHtml(app.id)}" width="52" height="52" loading="lazy" />
            </div>
          </div>
          <div class="product-body product-body-with-pedestal">
            <div class="card-head">
              <div>
                <h3 class="app-name">${escapeHtml(app.name)}</h3>
                <p class="app-meta-line">${escapeHtml(verLabel)} · ${escapeHtml(app.category)} · ${escapeHtml(app.size)}${dlText}</p>
              </div>
            </div>
            <p class="app-desc">${escapeHtml(app.shortDesc)}</p>
            <div class="card-foot">
              <span class="app-os">${escapeHtml(app.os)}</span>
              ${footerActions}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  propagateSyncedLogosToDom();
  bindPointerGlint(els.appGrid.querySelectorAll('.product-card'));
}

function bindPointerGlint(elements) {
  elements.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x.toFixed(1)}%`);
      el.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
}

function getPlatformIconSvg(platform) {
  if (platform === 'ios') {
    return '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="5" y="2.2" width="10" height="15.6" rx="2.4" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="14.6" r="0.9" fill="currentColor"/></svg>';
  }
  if (platform === 'android') {
    return '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="4.5" y="3" width="11" height="14" rx="2.2" stroke="currentColor" stroke-width="1.7"/><path d="M8 14.5H12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  }
  return '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="10" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M7 16.5H13M10 13.5V16.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
}

function isRinPcAuditApp(app) {
  return Boolean(app && app.id === 'rinpc-audit');
}

function populateModal(app) {
  const verLabel = /^\d/.test(app.version || '') ? `v${app.version}` : (app.version || '');
  const iconSrc = getAppDisplayIcon(app);
  const isGuideOnly = isRinPcAuditApp(app);
  const isMulti = !isGuideOnly && Array.isArray(app.platformDownloads) && app.platformDownloads.length > 0;
  const hasOsVariants = !isGuideOnly && !isMulti && app.osDownloads && typeof app.osDownloads === 'object';
  const device = detectDetailedDevice();

  els.modalIcon.src = iconSrc;
  els.modalIcon.alt = `Logo ứng dụng ${app.name}`;
  els.modalIcon.onerror = () => {
    if (els.modalIcon.getAttribute('src') !== app.icon) els.modalIcon.src = app.icon;
  };

  els.modalTitle.textContent = app.name;
  els.modalMeta.textContent = isGuideOnly
    ? `${app.category} · Chạy trực tiếp trên PowerShell / CMD · Cập nhật ${formatDateVN(app.updatedAt)}`
    : `Phiên bản ${verLabel} · ${app.category} · Cập nhật ${formatDateVN(app.updatedAt)}`;
  els.modalTagline.textContent = (state.site && state.site.copyrightText) || DEFAULT_COPYRIGHT;

  if (app.cover) {
    els.modalCoverWrap.hidden = false;
    els.modalCover.src = app.cover;
    els.modalCover.alt = `Giao diện ${app.name}`;
  } else {
    els.modalCoverWrap.hidden = true;
  }

  els.modalOverview.textContent = app.overview || app.shortDesc;

  const thirdLabel = !isGuideOnly && typeof app.downloads === 'number' && app.downloads > 0 ? 'Lượt tải bản này' : 'Ngày cập nhật';
  const thirdValue = !isGuideOnly && typeof app.downloads === 'number' && app.downloads > 0
    ? app.downloads.toLocaleString('vi-VN')
    : formatDateVN(app.updatedAt);

  els.modalSpecs.innerHTML = `
    <div>
      <span class="spec-item-label">Nền tảng hỗ trợ</span>
      <span class="spec-item-value">${escapeHtml(app.os)}</span>
    </div>
    <div>
      <span class="spec-item-label">${isGuideOnly ? 'Hình thức chạy' : 'Dung lượng'}</span>
      <span class="spec-item-value">${escapeHtml(app.size)}</span>
    </div>
    <div>
      <span class="spec-item-label">${thirdLabel}</span>
      <span class="spec-item-value">${escapeHtml(thirdValue)}</span>
    </div>
  `;

  // 1. CLI Commands Block — EXCLUSIVELY for RinPC Audit; completely removed & hidden on all other apps
  if (isRinPcAuditApp(app) && app.cliCommands) {
    els.modalCliBlock.hidden = false;
    els.modalCliBlock.style.display = '';
    els.modalCliList.innerHTML = `
      <div class="cli-cmd-card">
        <div class="hash-header">
          <span class="cli-cmd-label">Lệnh chạy trên Windows PowerShell (Khuyên dùng)</span>
          <button type="button" class="text-action-btn" data-copy-cmd="${escapeHtml(app.cliCommands.powershell)}" data-copy-label="Đã sao chép lệnh PowerShell">Sao chép lệnh</button>
        </div>
        <pre class="cli-cmd-code"><code>${escapeHtml(app.cliCommands.powershell)}</code></pre>
      </div>
      <div class="cli-cmd-card">
        <div class="hash-header">
          <span class="cli-cmd-label">Lệnh chạy trên Command Prompt (CMD)</span>
          <button type="button" class="text-action-btn" data-copy-cmd="${escapeHtml(app.cliCommands.cmd)}" data-copy-label="Đã sao chép lệnh CMD">Sao chép lệnh</button>
        </div>
        <pre class="cli-cmd-code"><code>${escapeHtml(app.cliCommands.cmd)}</code></pre>
      </div>
    `;
  } else {
    els.modalCliBlock.hidden = true;
    els.modalCliBlock.style.display = 'none';
    els.modalCliList.innerHTML = '';
  }

  // 2. Multi-Platform Direct Selector (ScannerRin: iOS, Android, PC) OR OS Architecture Variants (RinKey)
  if (isMulti) {
    els.modalPlatformsBlock.hidden = false;
    els.modalPlatformsGrid.innerHTML = app.platformDownloads
      .map((p) => {
        const isRec = p.platform === device.platform;
        return `
          <button type="button" class="platform-dl-card liquid-surface${isRec ? ' is-recommended-card' : ''}" data-direct-app="${escapeHtml(app.id)}" data-direct-platform="${escapeHtml(p.platform)}">
            <span class="platform-dl-icon">${getPlatformIconSvg(p.platform)}</span>
            <span class="platform-dl-title">${escapeHtml(p.label)}</span>
            <span class="platform-dl-sub">${escapeHtml(p.format)}</span>
            <span class="platform-dl-cta">${isRec ? 'Bấm tải ngay (Thiết bị này)' : 'Bấm tải ngay'}</span>
          </button>
        `;
      })
      .join('');
  } else if (hasOsVariants) {
    const entries = Object.entries(app.osDownloads);
    els.modalPlatformsBlock.hidden = false;
    els.modalPlatformsGrid.innerHTML = entries
      .map(([osKey, info]) => {
        const isRec = osKey === device.osKey;
        return `
          <button type="button" class="platform-dl-card liquid-surface${isRec ? ' is-recommended-card' : ''}" data-direct-app="${escapeHtml(app.id)}" data-direct-platform="${escapeHtml(osKey)}">
            <span class="platform-dl-icon">${getPlatformIconSvg('pc')}</span>
            <span class="platform-dl-title">${escapeHtml(info.label)}</span>
            <span class="platform-dl-sub">${escapeHtml(info.fileName || '')}${info.size ? ' · ' + escapeHtml(info.size) : ''}</span>
            <span class="platform-dl-cta">${isRec ? 'Bấm tải ngay (Phù hợp máy bạn)' : 'Bấm tải ngay'}</span>
          </button>
        `;
      })
      .join('');
  } else {
    els.modalPlatformsBlock.hidden = true;
    els.modalPlatformsGrid.innerHTML = '';
  }

  // 3. Highlights / Standout features (Replaces Changelog)
  const highlights = app.highlights || [];
  if (Array.isArray(highlights) && highlights.length > 0) {
    els.modalHighlightsBlock.hidden = false;
    els.modalHighlights.innerHTML = highlights.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
  } else {
    els.modalHighlightsBlock.hidden = true;
  }

  // 4. Detailed Usage / Installation Guide
  els.modalInstallHeading.textContent = isGuideOnly
    ? 'Hướng dẫn sử dụng chi tiết bằng PowerShell / CMD'
    : 'Hướng dẫn cài đặt chi tiết';

  if (Array.isArray(app.installSteps) && app.installSteps.length > 0) {
    els.modalInstallBlock.hidden = false;
    els.modalInstallSteps.innerHTML = app.installSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  } else {
    els.modalInstallBlock.hidden = true;
  }

  // 5. Detailed Minimum System Requirements
  const reqList = Array.isArray(app.systemRequirements) && app.systemRequirements.length > 0
    ? app.systemRequirements
    : [`Hệ điều hành: ${app.os}.`];
  els.modalSysReqList.innerHTML = reqList.map((r) => `<li>${escapeHtml(r)}</li>`).join('');

  // 6. SHA-256 (uses active OS variant hash if available)
  let activeSha = app.sha256 || '';
  if (hasOsVariants && app.osDownloads[device.osKey] && app.osDownloads[device.osKey].sha256) {
    activeSha = app.osDownloads[device.osKey].sha256;
  }
  if (!isGuideOnly && activeSha) {
    els.modalHashBlock.hidden = false;
    els.modalHash.textContent = activeSha;
  } else {
    els.modalHashBlock.hidden = true;
  }

  els.modalSupportLink.href = (state.site && state.site.facebookUrl) || FACEBOOK_CONTACT_URL;

  // 7. Primary Action Button in Modal Footer (NO download button for RinPC Audit!)
  delete els.modalDownloadBtn.dataset.directApp;
  delete els.modalDownloadBtn.dataset.directPlatform;
  delete els.modalDownloadBtn.dataset.copyCmd;
  delete els.modalDownloadBtn.dataset.copyLabel;

  if (isGuideOnly) {
    const psCmd = (app.cliCommands && app.cliCommands.powershell) || '';
    els.modalDownloadBtn.textContent = 'Sao chép lệnh PowerShell';
    els.modalDownloadBtn.dataset.copyCmd = psCmd;
    els.modalDownloadBtn.dataset.copyLabel = 'Đã sao chép lệnh PowerShell của RinPC Audit';
  } else if (isMulti) {
    const defVariant = app.platformDownloads.find((p) => p.platform === device.platform) || app.platformDownloads[0];
    els.modalDownloadBtn.textContent = `Tải nhanh bản ${defVariant.shortLabel} (${verLabel})`;
    els.modalDownloadBtn.dataset.directApp = app.id;
    els.modalDownloadBtn.dataset.directPlatform = defVariant.platform;
  } else if (hasOsVariants && app.osDownloads[device.osKey]) {
    const osVar = app.osDownloads[device.osKey];
    const sz = osVar.size ? ` (${osVar.size})` : '';
    els.modalDownloadBtn.textContent = `Tải ${verLabel} cho máy bạn${sz}`;
    els.modalDownloadBtn.dataset.directApp = app.id;
    els.modalDownloadBtn.dataset.directPlatform = device.osKey;
  } else {
    if (app.type === 'webapp' && app.webAppUrl) {
      els.modalDownloadBtn.textContent = `Mở ứng dụng trực tuyến`;
    } else {
      const sizeNote = app.size && app.size !== 'Tải trực tiếp' ? ` (${app.size})` : '';
      els.modalDownloadBtn.textContent = `Tải xuống ${verLabel}${sizeNote}`;
    }
    els.modalDownloadBtn.dataset.directApp = app.id;
  }
}

function openModal(appId, pushUrl = false) {
  const app = state.apps.find((item) => item.id === appId);
  if (!app) return;

  state.activeApp = app;
  state.lastFocusedEl = document.activeElement;
  populateModal(app);

  els.modal.hidden = false;
  requestAnimationFrame(() => els.modal.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
  els.modalCloseBtn.focus();

  if (pushUrl && window.history && window.location.protocol.startsWith('http')) {
    const url = new URL(window.location.href);
    url.searchParams.set('app', app.id);
    window.history.pushState({ appId: app.id }, '', url);
  }
}

function closeModal(updateUrl = true) {
  els.modal.classList.remove('is-open');
  if (els.guideModal.hidden && (!els.shortlinkModal || els.shortlinkModal.hidden)) {
    document.body.style.overflow = '';
  }

  if (updateUrl && window.history && window.location.protocol.startsWith('http')) {
    const url = new URL(window.location.href);
    if (url.searchParams.has('app')) {
      url.searchParams.delete('app');
      window.history.pushState({}, '', url);
    }
  }

  setTimeout(() => {
    if (!els.modal.classList.contains('is-open')) {
      els.modal.hidden = true;
      els.modalCliBlock.hidden = true;
      els.modalCliBlock.style.display = 'none';
      els.modalCliList.innerHTML = '';
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus();
      }
    }
  }, 210);
}

function openGuideModal() {
  state.lastFocusedEl = document.activeElement;
  els.guideModal.hidden = false;
  requestAnimationFrame(() => els.guideModal.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
  els.guideCloseBtn.focus();
}

function closeGuideModal() {
  els.guideModal.classList.remove('is-open');
  if (els.modal.hidden && (!els.shortlinkModal || els.shortlinkModal.hidden)) {
    document.body.style.overflow = '';
  }
  setTimeout(() => {
    if (!els.guideModal.classList.contains('is-open')) {
      els.guideModal.hidden = true;
      if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
        state.lastFocusedEl.focus();
      }
    }
  }, 210);
}

function openAppFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const appId = params.get('app');
  if (appId) openModal(appId, false);
}

let toastTimer;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.hidden = true; }, 2800);
}

// ==========================================================================
// Event Bindings
// ==========================================================================
window.addEventListener('scroll', () => {
  els.header.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

els.mobileMenuBtn.addEventListener('click', () => {
  const open = !els.mobileDrawer.hidden;
  els.mobileDrawer.hidden = open;
  els.mobileMenuBtn.setAttribute('aria-expanded', String(!open));
});

els.mobileDrawer.addEventListener('click', (e) => {
  if (e.target.closest('a, button')) {
    els.mobileDrawer.hidden = true;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
});

els.openSearchBtn.addEventListener('click', () => {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => els.searchInput.focus(), 250);
});

if (els.openShortlinkBtn) {
  els.openShortlinkBtn.addEventListener('click', () => openShortlinkModal('__home__'));
}
if (els.mobileShortlinkBtn) {
  els.mobileShortlinkBtn.addEventListener('click', () => openShortlinkModal('__home__'));
}
if (els.heroShortlinkBtn) {
  els.heroShortlinkBtn.addEventListener('click', () => openShortlinkModal('__home__'));
}
if (els.heroShortUrlChip) {
  els.heroShortUrlChip.addEventListener('click', () => {
    const url = window.RinQrShortlink
      ? window.RinQrShortlink.buildShareableUrl(state.site, '__home__')
      : 'https://rinapp.ap.net';
    copyTextWithFeedback(state.site.shortUrl || url, 'Đã sao chép link web ngắn gọn');
  });
}

function triggerManualCatalogRefresh() {
  clearSyncCaches();
  try { localStorage.removeItem(RATE_LIMIT_KEY); } catch (_e) {}
  syncRemoteCatalog(true, { silent: false });
}

if (els.refreshAppsBtn) {
  els.refreshAppsBtn.addEventListener('click', triggerManualCatalogRefresh);
}
if (els.barRefreshAppsBtn) {
  els.barRefreshAppsBtn.addEventListener('click', triggerManualCatalogRefresh);
}
if (els.mobileRefreshBtn) {
  els.mobileRefreshBtn.addEventListener('click', () => {
    els.mobileDrawer.hidden = true;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    triggerManualCatalogRefresh();
  });
}
if (els.autoSyncToggle) {
  els.autoSyncToggle.addEventListener('change', (e) => {
    state.autoSyncEnabled = Boolean(e.target.checked);
    try { localStorage.setItem(AUTO_SYNC_PREF_KEY, state.autoSyncEnabled ? '1' : '0'); } catch (_err) {}
    updateAutoSyncUi();
    scheduleAutoSyncTimer();
    if (state.autoSyncEnabled) {
      showToast('Đã bật Tự động cập nhật phần mềm mới');
      syncRemoteCatalog(false, { silent: true });
    } else {
      showToast('Đã tắt Tự động cập nhật nền');
      if (els.syncStatusText) els.syncStatusText.textContent = 'Tự động cập nhật đang tắt';
    }
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.autoSyncEnabled && !state.isSyncing) {
    const elapsed = Date.now() - (state.lastSyncedAt || 0);
    if (elapsed > 5 * 60 * 1000) {
      syncRemoteCatalog(false, { silent: true });
    }
  }
});

document.addEventListener('click', (e) => {
  const copyCmdBtn = e.target.closest('[data-copy-cmd]');
  if (copyCmdBtn) {
    e.preventDefault();
    e.stopPropagation();
    copyTextWithFeedback(copyCmdBtn.dataset.copyCmd, copyCmdBtn.dataset.copyLabel || 'Đã sao chép lệnh');
    return;
  }

  const qrAppBtn = e.target.closest('[data-qr-app]');
  if (qrAppBtn) {
    e.preventDefault();
    e.stopPropagation();
    openShortlinkModal(qrAppBtn.dataset.qrApp);
    return;
  }

  const directAppBtn = e.target.closest('[data-direct-app]');
  if (directAppBtn) {
    e.preventDefault();
    e.stopPropagation();
    const app = state.apps.find((a) => a.id === directAppBtn.dataset.directApp);
    resolveAndDownloadApp(app, directAppBtn.dataset.directPlatform || '');
    return;
  }

  const localDlLink = e.target.closest('[data-download-name]');
  if (localDlLink) {
    showToast(`Đang tải xuống ${localDlLink.getAttribute('data-download-name')}...`);
  }

  const trigger = e.target.closest('[data-open-app]');
  if (trigger) {
    if (trigger.tagName === 'A') e.preventDefault();
    e.stopPropagation();
    openModal(trigger.dataset.openApp, true);
  }
});

els.appGrid.addEventListener('click', (e) => {
  if (e.target.closest('[data-stop-modal="true"]')) return;
  const card = e.target.closest('.product-card');
  if (card) openModal(card.dataset.appId, true);
});

els.appGrid.addEventListener('keydown', (e) => {
  const card = e.target.closest('.product-card');
  if (card && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openModal(card.dataset.appId, true);
  }
});

document.addEventListener('keydown', (e) => {
  const trigger = e.target.closest('[data-open-app]');
  if (trigger && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openModal(trigger.dataset.openApp, true);
  }
});

els.themeToggle.addEventListener('click', toggleTheme);
els.searchInput.addEventListener('input', (e) => { state.query = e.target.value; renderApps(); });
els.sortSelect.addEventListener('change', (e) => { state.sort = e.target.value; renderApps(); });

els.categoryTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  els.categoryTabs.querySelectorAll('.seg-btn').forEach((item) => {
    item.classList.remove('is-active');
    item.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('is-active');
  btn.setAttribute('aria-selected', 'true');
  state.category = btn.dataset.category;
  renderApps();
});

els.resetFilterBtn.addEventListener('click', () => {
  state.category = 'Tất cả';
  state.query = '';
  els.searchInput.value = '';
  renderCategoryTabs();
  renderApps();
});

els.modalCloseBtn.addEventListener('click', () => closeModal(true));
els.modal.addEventListener('click', (e) => { if (e.target === els.modal) closeModal(true); });
els.openGuideModalBtn.addEventListener('click', openGuideModal);
els.guideCloseBtn.addEventListener('click', closeGuideModal);
els.guideModal.addEventListener('click', (e) => { if (e.target === els.guideModal) closeGuideModal(); });

if (els.shortlinkCloseBtn) {
  els.shortlinkCloseBtn.addEventListener('click', closeShortlinkModal);
}
if (els.shortlinkModal) {
  els.shortlinkModal.addEventListener('click', (e) => {
    if (e.target === els.shortlinkModal) closeShortlinkModal();
  });
}
if (els.shortlinkTargetSelect) {
  els.shortlinkTargetSelect.addEventListener('change', () => refreshShortlinkModalView(true));
}
if (els.copyPrimaryUrlBtn) {
  els.copyPrimaryUrlBtn.addEventListener('click', () => {
    if (els.primaryShortUrlInput && els.primaryShortUrlInput.value) {
      copyTextWithFeedback(els.primaryShortUrlInput.value, 'Đã sao chép link web chính thức');
    }
  });
}
if (els.genUltraShortBtn) {
  els.genUltraShortBtn.addEventListener('click', async () => {
    if (state.currentShortUrl && /^https?:\/\//i.test(state.currentShortUrl)) {
      copyTextWithFeedback(state.currentShortUrl, 'Đã sao chép link rút gọn siêu ngắn');
      return;
    }
    await refreshShortlinkModalView(true);
    const val = (els.ultraShortUrlInput && els.ultraShortUrlInput.value) || '';
    if (/^https?:\/\//i.test(val)) {
      copyTextWithFeedback(val, 'Đã sao chép link ngắn gọn');
    }
  });
}
if (els.nativeSharePortalBtn) {
  els.nativeSharePortalBtn.addEventListener('click', async () => {
    const shareTarget = (state.currentShortUrl && /^https?:\/\//i.test(state.currentShortUrl))
      ? state.currentShortUrl
      : (els.primaryShortUrlInput ? els.primaryShortUrlInput.value : '');
    if (!shareTarget) return;
    const targetId = els.shortlinkTargetSelect ? els.shortlinkTargetSelect.value : '__home__';
    const app = targetId !== '__home__' ? state.apps.find((a) => a.id === targetId) : null;
    const title = app ? `${app.name} — Kho phần mềm RinApp` : 'Kho phần mềm RinApp — Tiến Phạm';
    const text = app ? app.shortDesc : 'Tải trực tiếp phần mềm Windows, ScannerRin (iOS/Android/PC) và tiện ích Microsoft Office miễn phí.';
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareTarget });
        return;
      } catch (_err) {}
    }
    copyTextWithFeedback(shareTarget, 'Đã sao chép link để dán gửi Zalo / Messenger');
  });
}
if (els.downloadQrPngBtn) {
  els.downloadQrPngBtn.addEventListener('click', () => {
    if (!window.RinQrShortlink) return;
    const targetId = els.shortlinkTargetSelect ? els.shortlinkTargetSelect.value : '__home__';
    const app = targetId !== '__home__' ? state.apps.find((a) => a.id === targetId) : null;
    const fullUrl = els.primaryShortUrlInput ? els.primaryShortUrlInput.value : '';
    const useUrl = (state.currentShortUrl && /^https?:\/\//i.test(state.currentShortUrl)) ? state.currentShortUrl : fullUrl;
    const ok = window.RinQrShortlink.downloadQrCardPng({
      url: useUrl,
      shortUrl: useUrl,
      title: app ? app.name : 'Kho phần mềm RinApp',
      copyrightText: (state.site && state.site.copyrightText) || DEFAULT_COPYRIGHT,
      fileName: app ? `QR_${app.id}.png` : 'QR_RinApp_Portal.png'
    });
    if (ok) showToast('Đang tải ảnh thẻ QR (.PNG)...');
  });
}

els.copyHashBtn.addEventListener('click', () => {
  const hashTxt = (els.modalHash && els.modalHash.textContent.trim()) || (state.activeApp && state.activeApp.sha256);
  if (hashTxt) {
    copyTextWithFeedback(hashTxt, 'Đã sao chép mã SHA-256');
  }
});

els.copyPsCmdBtn.addEventListener('click', () => {
  copyTextWithFeedback(els.psCmdText.textContent.trim(), 'Đã sao chép lệnh PowerShell');
});

if (els.modalQrBtn) {
  els.modalQrBtn.addEventListener('click', () => {
    if (state.activeApp) openShortlinkModal(state.activeApp.id);
  });
}

els.shareAppBtn.addEventListener('click', async () => {
  if (!state.activeApp) return;
  const shareUrl = window.RinQrShortlink
    ? window.RinQrShortlink.buildShareableUrl(state.site, state.activeApp.id)
    : `?app=${encodeURIComponent(state.activeApp.id)}`;
  if (navigator.share) {
    try {
      await navigator.share({
        title: `${state.activeApp.name} — Kho phần mềm RinApp`,
        text: state.activeApp.shortDesc,
        url: shareUrl
      });
      return;
    } catch (_err) {}
  }
  copyTextWithFeedback(shareUrl, 'Đã sao chép liên kết chia sẻ');
});

window.addEventListener('popstate', () => {
  const params = new URLSearchParams(window.location.search);
  const appId = params.get('app');
  if (appId) openModal(appId, false);
  else if (!els.modal.hidden) closeModal(false);
});

document.addEventListener('keydown', (e) => {
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (!inField && e.key === '/')) {
    e.preventDefault();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => els.searchInput.focus(), 200);
  }
  if (e.key === 'Escape') {
    if (els.shortlinkModal && !els.shortlinkModal.hidden) {
      closeShortlinkModal();
      return;
    }
    if (!els.guideModal.hidden) {
      closeGuideModal();
      return;
    }
    if (!els.modal.hidden) {
      closeModal(true);
    }
  }
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  if (els.installPwaBtn) els.installPwaBtn.hidden = false;
});

if (els.installPwaBtn) {
  els.installPwaBtn.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') showToast('Đã cài đặt ứng dụng RinApp lên thiết bị');
    state.deferredInstallPrompt = null;
    els.installPwaBtn.hidden = true;
  });
}

if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).then((reg) => { state.swRegistration = reg; }).catch(() => {});
  });
}

bindPointerGlint(document.querySelectorAll('.pillar-card, .office-card'));
initTheme();
loadData();
