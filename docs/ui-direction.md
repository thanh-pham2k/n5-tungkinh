TL;DR UI riêng của dự án theo phong cách **Kotoba Cozy Design System** (**Japanese Cozy Minimalism + Kawaii UI Design**).

# Định hướng UI

## Quyết định dự án

- Ngày cập nhật: 2026-12-05 (thay thế định hướng Neobrutalism ngày 2026-10-24).
- Người quyết định: chủ dự án, theo yêu cầu trong chat.
- Phạm vi: toàn bộ giao diện dự án và các cập nhật UI tiếp theo.
- Tên hệ thiết kế: **Kotoba Cozy Design System**.
- Đây là lựa chọn phong cách riêng của dự án; áp dụng cùng các quy tắc kỹ thuật trong blueprint. Khi hướng dẫn hình thức chung khác lựa chọn này, ưu tiên phong cách đã chốt ở đây.

## Đặc trưng thiết kế

- **Japanese Minimalism:** Bố cục đơn giản, thoáng, ít chi tiết thừa, khoảng thở rộng rãi.
- **Kawaii Illustration:** Minh họa SVG nhẹ nhàng: mèo chibi tam thể gõ laptop (`KotobaCatIllustration`), nhành hoa anh đào và núi Phú Sĩ pastel (`CozyScenicAccent`), dấu hiệu thương hiệu mật ong (`KotobaBrandMark`).
- **Warm Pastel:** Bảng màu ấm áp, dịu mắt:
  - Cream `#FFFAF3` (`--cream` / `--canvas`)
  - Honey `#FFB347` (`--honey` / `--accent`)
  - Orange `#FF922B` (`--orange`) và `#B95111` (`--accent-primary`, bảo đảm tương phản chữ trắng ≥ 4.5:1 theo WCAG AA)
  - Sakura `#F5C2C7` (`--sakura`)
  - Coffee `#3D3028` (`--coffee` / `--ink`)
- **Soft UI:** Bo góc mềm (`12px`–`20px`, pill `999px` cho chip/nút phụ), viền mỏng (`1px solid var(--line)`), đổ bóng tinh tế nhiều lớp, tránh viền đen dày hoặc tương phản gắt.
- **Friendly Typography:** Font chữ tròn, hiện đại, thân thiện (`ui-rounded` / `system-ui` đặt trước để hiển thị chuẩn dấu tiếng Việt, fallback sang `Hiragino Maru Gothic ProN` / `Hiragino Sans` / `Yu Gothic` cho tiếng Nhật, không tải font ngoài).
- **Cozy Aesthetic:** Tạo cảm giác thư giãn, gần gũi khi học tập mỗi ngày mà không quá trẻ con.

## Triển khai kỹ thuật

Chủ dự án chọn Next.js + **Kotoba Cozy Design System** ngày 2026-12-05. Xem [quyết định stack](project-decisions.md).

Token chính nằm tại [src/styles/tokens.css](../src/styles/tokens.css) và minh họa tại [src/components/ui/cozy-illustrations.jsx](../src/components/ui/cozy-illustrations.jsx). Control tối thiểu 44px; giữ zoom, keyboard focus (`--focus-ring`), `forced-colors`, `prefers-reduced-motion` và kiểm tra WCAG 2.1 AA.

Ô nhập, textarea và select khi focus đổi viền sang `--focus-ink` kèm glow ấm nhẹ, không thêm vòng xanh bên ngoài. Nút, liên kết và các control khác giữ focus ring; chế độ forced colors dùng outline hệ thống.

Không dùng avatar, XP, band, AI chấm bài hoặc dữ liệu mẫu như tính năng đã có. Bỏ Kana, thư viện Kanji riêng và Final Review; giữ Furigana trong nội dung học.
