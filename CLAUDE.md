# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## 5. Project-Specific Regression Locks — RinApp Web Portal (`[LOCKED & SIGNED]`)

> **Bản quyền bắt buộc:** `Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai`
> **Link chính chủ ngắn gọn:** `https://rinpt95.github.io/app/` (Kho: `RinPT95/app`, tương thích kép với `https://rinapp.ap.net`)
> **Quy trình bắt buộc:** Đọc kèm `.agents/rules/quytrinhcode.md` và chạy `python3 tools/selftest.py` đạt `100% PASS` trước mọi bản phát hành.

1. **`[LOCKED]` Bấm là tải trực tiếp — 0% lộ chữ `"GitHub"` trên giao diện:**
   - Mọi phần mềm tải về (`.exe`, `.zip`, `.apk`, `.mobileconfig`, `.html`, `.dmg`) kích hoạt tải tệp trực tiếp, không chuyển sang trang trung gian.
   - Tuyệt đối không xuất hiện chuỗi `"github"` trong `index.html` hoặc các trường hiển thị người dùng của `data/apps.json`; không dùng khối `modalAssetsBlock`.
2. **`[LOCKED]` Cách ly tuyệt đối 2 ô lệnh CLI của RinPC Audit:**
   - Hai ô lệnh Windows PowerShell (`irm rinpt95.github.io/pc|iex`) và CMD chỉ hiển thị duy nhất khi `app.id === 'rinpc-audit'` (`noDownload: true`), bị ẩn và xóa sạch DOM ở mọi ứng dụng khác.
3. **`[LOCKED]` Đa nền tảng ScannerRin & 2 gói Office nhúng sẵn:**
   - `ScannerRin` luôn có đủ 3 lựa chọn tải trực tiếp `ios` / `android` / `pc`.
   - Bảo toàn nguyên vẹn 2 gói `downloads/BoCai_Office_ChuanNghiDinh30.zip` và `downloads/RinWordFix_AddIn_v1.1.0.zip` khớp 100% mã băm `SHA-256`.
4. **`[LOCKED]` Tương thích đường dẫn tương đối Subpath (`/app/`) & Root (`/`):**
   - Toàn bộ tài nguyên trong `index.html`, `404.html`, `manifest.webmanifest`, `sw.js` dùng đường dẫn tương đối (`./`); tệp `CNAME` gốc mặc định lưu tại `config/CNAME.custom` để không làm gãy link `rinpt95.github.io/app/` khi chưa trỏ DNS riêng.
