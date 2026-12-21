let payload = {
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

let editingIndex = -1;

const el = {
  count: document.getElementById('adminCount'),
  list: document.getElementById('adminList'),
  heading: document.getElementById('formHeading'),
  form: document.getElementById('appForm'),
  newBtn: document.getElementById('newAppBtn'),
  deleteBtn: document.getElementById('deleteAppBtn'),
  exportBtn: document.getElementById('exportJsonBtn'),
  toast: document.getElementById('adminToast'),
  logoImg: document.getElementById('logoPreviewImg'),
  logoStatus: document.getElementById('logoPreviewStatus'),
  testLogoBtn: document.getElementById('testGithubLogoBtn'),
  fName: document.getElementById('fName'),
  fId: document.getElementById('fId'),
  fRepo: document.getElementById('fRepo'),
  fGithubLogoPath: document.getElementById('fGithubLogoPath'),
  fCategory: document.getElementById('fCategory'),
  fType: document.getElementById('fType'),
  fIcon: document.getElementById('fIcon'),
  fCover: document.getElementById('fCover'),
  fDownload: document.getElementById('fDownload'),
  fShortDesc: document.getElementById('fShortDesc'),
  fFullDesc: document.getElementById('fFullDesc'),
  fFeatures: document.getElementById('fFeatures'),
  fInstallSteps: document.getElementById('fInstallSteps'),
  fOs: document.getElementById('fOs'),
  fReq: document.getElementById('fReq'),
  sGithubOwner: document.getElementById('sGithubOwner'),
  sIgnoreRepos: document.getElementById('sIgnoreRepos'),
  sPrimaryUrl: document.getElementById('sPrimaryUrl'),
  sShortUrl: document.getElementById('sShortUrl'),
  sCopyright: document.getElementById('sCopyright')
};

let toastTimer;
function notify(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2600);
}

function resolveLocalIcon(path) {
  if (!path) return '../assets/icons/utility-default.svg';
  if (/^https?:\/\//i.test(path)) return path;
  return `../${path.replace(/^\.?\//, '')}`;
}

function updateLocalPreview() {
  const p = el.fIcon.value.trim();
  el.logoImg.src = resolveLocalIcon(p);
  el.logoStatus.textContent = `Biểu tượng cục bộ: ${p || 'mặc định'}`;
}

async function init() {
  try {
    const res = await fetch('../data/apps.json', { cache: 'no-store' });
    if (res.ok) payload = await res.json();
  } catch (_err) {}
  el.sGithubOwner.value = (payload.site && payload.site.githubOwner) || 'RinPT95';
  el.sIgnoreRepos.value = ((payload.site && payload.site.ignoreRepos) || []).join(', ');
  el.sPrimaryUrl.value = (payload.site && payload.site.primaryUrl) || 'https://rinpt95.github.io/app/';
  el.sShortUrl.value = (payload.site && payload.site.shortUrl) || '';
  el.sCopyright.value = (payload.site && payload.site.copyrightText) || 'Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai';
  renderList();
  if (payload.apps.length > 0) loadForm(0);
}

function renderList() {
  el.count.textContent = payload.apps.length;
  el.list.innerHTML = payload.apps.map((app, i) => `
    <button type="button" class="admin-item${i === editingIndex ? ' is-selected' : ''}" data-idx="${i}">
      <img src="${resolveLocalIcon(app.icon)}" alt="" />
      <span>
        <span class="admin-item-name">${app.name}</span>
        <span class="admin-item-sub">${app.githubRepo || app.category}</span>
      </span>
    </button>
  `).join('');
}

function loadForm(idx) {
  editingIndex = idx;
  const app = payload.apps[idx];
  el.heading.textContent = `Đang sửa: ${app.name}`;
  el.deleteBtn.hidden = false;
  el.fName.value = app.name || '';
  el.fId.value = app.id || '';
  el.fRepo.value = app.githubRepo || '';
  el.fGithubLogoPath.value = app.githubLogoPath || '';
  el.fCategory.value = app.category || 'Tiện ích Office';
  el.fType.value = app.type || 'desktop';
  el.fIcon.value = app.icon || 'assets/icons/utility-default.svg';
  el.fCover.value = app.cover || 'assets/showcase/generic-stage.png';
  el.fDownload.value = app.downloadUrl || '';
  el.fShortDesc.value = app.shortDesc || '';
  el.fFullDesc.value = app.overview || app.shortDesc || '';
  el.fFeatures.value = (app.highlights || []).join('\n');
  el.fInstallSteps.value = (app.installSteps || []).join('\n');
  el.fOs.value = app.os || 'Windows 10 / 11 (64-bit)';
  el.fReq.value = Array.isArray(app.systemRequirements) ? app.systemRequirements.join('\n') : (app.systemRequirements || '');
  updateLocalPreview();
  renderList();
}

function resetForNew() {
  editingIndex = -1;
  el.heading.textContent = 'Thêm công cụ mới';
  el.deleteBtn.hidden = true;
  el.form.reset();
  el.fCategory.value = 'Tiện ích Office';
  el.fType.value = 'office-tool';
  el.fIcon.value = 'assets/icons/utility-default.svg';
  el.fCover.value = 'assets/showcase/generic-stage.png';
  el.fOs.value = 'Windows 10 / 11 · Microsoft Office';
  el.fReq.value = 'Hệ điều hành: Windows 10 hoặc Windows 11.\nBộ nhớ (RAM): Tối thiểu 4 GB.\nỔ cứng trống: Tối thiểu 50 MB.';
  updateLocalPreview();
  renderList();
}

el.fIcon.addEventListener('input', updateLocalPreview);

el.testLogoBtn.addEventListener('click', async () => {
  const repo = el.fRepo.value.trim();
  const explicitPath = el.fGithubLogoPath.value.trim();
  if (!repo || !repo.includes('/')) {
    notify('Nhập kho nguồn dạng RinPT95/TenRepo trước khi kiểm tra logo.');
    return;
  }
  el.logoStatus.textContent = `Đang quét logo thật trong kho ${repo}...`;
  try {
    const repoRes = await fetch(`https://api.github.com/repos/${repo}`);
    if (!repoRes.ok) throw new Error('Không đọc được kho lưu trữ');
    const repoInfo = await repoRes.json();
    const branch = repoInfo.default_branch || 'main';

    let foundPath = explicitPath;
    if (!foundPath) {
      const treeRes = await fetch(`https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
      if (!treeRes.ok) throw new Error('Không đọc được danh sách tệp trong kho');
      const treeData = await treeRes.json();
      const cand = (treeData.tree || [])
        .filter((it) => it.type === 'blob' && /\.(png|svg|webp|ico)$/i.test(it.path))
        .filter((it) => /(logo|icon|rinpdf|rinkey|convertpdf|scannerrin|rinfix)/i.test(it.path))
        .filter((it) => !/(screenshot|banner|wizard|preview|tray_e|tray_v)/i.test(it.path))
        .sort((a, b) => (/\.png$/i.test(b.path) ? 1 : 0) - (/\.png$/i.test(a.path) ? 1 : 0));
      if (cand.length > 0) foundPath = cand[0].path;
    }

    if (!foundPath) {
      el.logoStatus.textContent = 'Chưa tìm thấy tệp logo trong kho nguồn (sẽ dùng logo cục bộ).';
      return;
    }
    const rawUrl = `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${foundPath.split('/').map(encodeURIComponent).join('/')}`;
    el.logoImg.src = rawUrl;
    el.fGithubLogoPath.value = foundPath;
    el.logoStatus.textContent = `Đã đồng bộ thành công logo thật: ${foundPath}`;
    notify('Đã tìm thấy logo thật! Nhấn Lưu để ghim đường dẫn.');
  } catch (err) {
    el.logoStatus.textContent = `Không thể kết nối: ${err.message}`;
  }
});

el.list.addEventListener('click', (e) => {
  const btn = e.target.closest('.admin-item');
  if (btn) loadForm(Number(btn.dataset.idx));
});

el.newBtn.addEventListener('click', resetForNew);

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const repo = el.fRepo.value.trim();
  const dl = el.fDownload.value.trim();
  const isLocal = dl.startsWith('downloads/');
  const today = new Date().toISOString().slice(0, 10);
  const highlights = el.fFeatures.value.split(/\r?\n/).map((s) => s.replace(/github/gi, 'kho lưu trữ').trim()).filter(Boolean);
  const steps = el.fInstallSteps.value.split(/\r?\n/).map((s) => s.replace(/github/gi, 'kho lưu trữ').trim()).filter(Boolean);
  const sysReqs = el.fReq.value.split(/\r?\n/).map((s) => s.replace(/github/gi, 'kho lưu trữ').trim()).filter(Boolean);
  const existing = editingIndex >= 0 ? payload.apps[editingIndex] : null;
  const cleanId = el.fId.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');

  const entry = Object.assign({}, existing || {}, {
    id: cleanId,
    name: el.fName.value.trim(),
    version: existing && existing.version ? existing.version : '1.0.0',
    category: el.fCategory.value.trim() || 'Tiện ích Office',
    type: el.fType.value,
    featured: existing ? Boolean(existing.featured) : true,
    shortDesc: el.fShortDesc.value.replace(/github/gi, 'trực tuyến').trim(),
    overview: (el.fFullDesc.value.trim() || el.fShortDesc.value.trim()).replace(/github/gi, 'trực tuyến'),
    highlights: highlights.length >= 4 ? highlights : [
      ...highlights,
      'Thiết kế gọn nhẹ, giao diện tiếng Việt trực quan dễ sử dụng.',
      'Đóng gói sạch sẽ, bấm là tải trực tiếp không quảng cáo.',
      'Tương thích ổn định trên hệ điều hành Windows văn phòng.',
      'Hỗ trợ cài đặt nhanh kèm hướng dẫn từng bước chi tiết.'
    ].slice(0, Math.max(4, highlights.length)),
    os: el.fOs.value.trim(),
    size: existing && existing.size ? existing.size : 'Tải trực tiếp',
    updatedAt: today,
    icon: el.fIcon.value.trim() || 'assets/icons/utility-default.svg',
    cover: el.fCover.value,
    githubRepo: repo,
    altGithubRepos: existing && Array.isArray(existing.altGithubRepos) ? existing.altGithubRepos : [],
    githubLogoPath: el.fGithubLogoPath.value.trim(),
    logoHints: existing && Array.isArray(existing.logoHints) ? existing.logoHints : ['logo', 'icon'],
    downloadUrl: dl,
    fileName: isLocal ? dl.split('/').pop() : (existing && existing.fileName ? existing.fileName : ''),
    localDownload: isLocal,
    sha256: existing && existing.sha256 ? existing.sha256 : '',
    systemRequirements: sysReqs.length >= 3 ? sysReqs : [
      `Hệ điều hành: ${el.fOs.value.trim() || 'Windows 10 / 11'}.`,
      'Bộ nhớ (RAM): Tối thiểu 4 GB.',
      'Ổ cứng trống: Tối thiểu 100 MB.'
    ],
    installSteps: steps.length >= 4 ? steps : [
      'Bước 1 (Giải nén tệp tải về): Mở thư mục Downloads, nhấp chuột phải vào tệp .zip vừa tải → chọn Extract All... (Giải nén tại đây) ra thư mục riêng.',
      'Bước 2 (Chạy tệp cài đặt): Mở thư mục vừa giải nén và nhấp đúp vào tệp cài đặt bên trong.',
      'Bước 3 (Vượt cảnh báo SmartScreen): Nếu hiện hộp thoại bảo vệ màu xanh, chọn More info → bấm Run anyway.',
      'Bước 4 (Hoàn tất): Mở phần mềm vừa cài đặt và sử dụng ngay.'
    ]
  });

  delete entry.changelog;
  delete entry.fullDesc;
  delete entry.features;
  delete entry.requirements;
  if (cleanId !== 'rinpc-audit') {
    delete entry.cliCommands;
    delete entry.noDownload;
  }

  if (editingIndex >= 0) {
    payload.apps[editingIndex] = entry;
    notify(`Đã cập nhật ${entry.name}`);
  } else {
    payload.apps.push(entry);
    editingIndex = payload.apps.length - 1;
    notify(`Đã thêm ${entry.name}`);
  }
  payload.site.updatedAt = today;
  loadForm(editingIndex);
});

el.deleteBtn.addEventListener('click', () => {
  if (editingIndex < 0) return;
  const removed = payload.apps.splice(editingIndex, 1)[0];
  notify(`Đã xóa ${removed.name}`);
  if (payload.apps.length > 0) loadForm(0);
  else resetForNew();
});

el.exportBtn.addEventListener('click', () => {
  payload.site.githubOwner = el.sGithubOwner.value.trim() || 'RinPT95';
  payload.site.ignoreRepos = el.sIgnoreRepos.value.split(',').map((s) => s.trim()).filter(Boolean);
  payload.site.primaryUrl = el.sPrimaryUrl.value.trim() || 'https://rinpt95.github.io/app/';
  payload.site.shortUrl = el.sShortUrl.value.trim();
  payload.site.copyrightText = el.sCopyright.value.trim() || 'Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai';
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'apps.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  notify('Đã tải apps.json chuẩn v12.0. Chép đè vào data/apps.json để cập nhật web.');
});

init();
