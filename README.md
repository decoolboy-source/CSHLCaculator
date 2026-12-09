# ❄️ Cold Storage Heat Load Calculator

Công cụ **tính toán** tải nhiệt kho lạnh cho kỹ sư nhiệt lạnh — chạy hoàn toàn trên trình duyệt/thiết bị (client-side), không cần server, không thu thập dữ liệu người dùng.

**🔗 Demo trực tuyến:** `https://<username>.github.io/<ten-repo>/` *(điền lại sau khi bật GitHub Pages — xem hướng dẫn bên dưới)*

---

## Tính năng chính

- **3 hình dạng kho**: chữ nhật, khuyết góc 6 cạnh, chữ U 8 cạnh
- **Preset "Loại kho"**: Kho thấp/chất tay, Kho cao/kệ pallet, Kho ASRS tự động, Hành lang lạnh — tự điền chiều cao, sức chứa, dàn lạnh, xe nâng, cấu hình cửa gợi ý theo từng loại
- **Database tích hợp**: 239 sản phẩm (có gắn nguồn dữ liệu), vật liệu cách nhiệt, khí hậu 63 tỉnh/thành theo QCVN 02:2022/BXD, loại cửa/xe nâng — chỉnh sửa được ngay trong app
- **Tính real-time**: kết quả cập nhật ngay khi đổi thông số, kèm chẩn đoán PASS/FAIL tự động
- **Quản lý dự án**: nhiều dự án, nhiều phòng/kho tính trong 1 dự án, sao lưu/khôi phục dữ liệu
- **Xuất báo cáo** PDF và Excel chuyên nghiệp — kèm mục tiêu chuẩn áp dụng và chỉ báo độ tin cậy thông số
- **Offline-first**: cài như app (PWA) trên điện thoại/máy tính, hoạt động không cần mạng sau lần tải đầu
- Song ngữ Việt/Anh

## Công nghệ & tiêu chuẩn áp dụng

Ứng dụng thuần HTML/CSS/JavaScript (không framework), lưu trữ dữ liệu qua IndexedDB. Công thức tính toán trích dẫn từ:
- ASHRAE Refrigeration Handbook (2018/2022), Ch.23-24
- Gosney & Olama (1975) — tải xâm nhập qua cửa (Institute of Refrigeration Vol.72)
- Minnesota Technical Reference Manual (TRM) / ASHRAE — hệ số Df
- FAO/IIR — tỷ lệ thể tích net/gross
- QCVN 02:2022/BXD — dữ liệu khí hậu 63 tỉnh thành, Bộ Xây dựng Việt Nam

Chi tiết đầy đủ xem ở menu ⋯ → **Giới thiệu** trong app. Tab chính: Tính toán · Dự án · Cơ sở dữ liệu · Báo cáo (điện thoại: thanh tab dưới).

## Chạy thử tại chỗ (không cần deploy)

```bash
python3 -m http.server 8080
```
rồi mở `http://localhost:8080`.

## Deploy lên GitHub Pages

Xem hướng dẫn chi tiết trong [`DEPLOY_GITHUB.md`](./DEPLOY_GITHUB.md). Tóm tắt: **Settings → Pages → Deploy from a branch → main / (root)**.

## Cài như app trên điện thoại

Sau khi có link GitHub Pages, mở bằng Chrome (Android) hoặc Safari (iOS) → chọn **"Thêm vào màn hình chính"** — app chạy như native app, có icon riêng, hoạt động offline.

## Quyền riêng tư

Ứng dụng không thu thập, không truyền bất kỳ dữ liệu nào ra ngoài — toàn bộ lưu cục bộ trên thiết bị. Xem [`privacy.html`](./privacy.html).

## Giấy phép & liên hệ

*(Điền thông tin liên hệ/giấy phép của bạn tại đây)*

## Lịch sử phiên bản

### 2026-12-09 — bản cache `CSHLCaculator-v6`

- Giao diện theo chuẩn chung nasa-ui v2: sáng/tối theo hệ điều hành hoặc chọn trong menu ⋯ (khóa `nasa-ui:theme` dùng chung các công cụ), một màu chủ đạo xanh NASA, ô icon app màu nhóm Tính toán.
- Font Be Vietnam Pro tự host trong `assets/nasa-ui/` (bỏ Google Fonts, chạy offline hoàn toàn), chữ nhỏ nhất 13px, bỏ chữ IN HOA.
- Không đổi cách tính.

### 2026-11-15 — bản cache `CSHLCaculator-v2`

Chuẩn hóa để chạy chung origin `decoolboy-source.github.io` với các PWA khác:

- Service worker đăng ký bằng đường dẫn tương đối: `register('./sw.js', { scope: './' })`.
- `manifest`: thêm `"id": "./index.html"` (giữ địa chỉ khởi động cũ để app đã cài không bị coi là app mới), `"start_url": "./"`, `"scope": "./"`.
- Tên cache đổi sang `CSHLCaculator-v<số>` (trước là `cshl-pwa-v<số>`). Khi kích hoạt chỉ xóa cache của chính app này (cả tiền tố mới và cũ), không đụng cache của app khác.
- Khóa localStorage có tiền tố `CSHLCaculator:` (`coldstorage_heatload_*`). Lần đầu mở bản mới, app tự chép dữ liệu từ khóa cũ sang khóa mới nếu khóa mới chưa có. Khóa cũ được giữ nguyên.
- CSDL IndexedDB đổi tên sang `CSHLCaculator:coldstorage_heatload_db`. Lần đầu mở, app chép toàn bộ bảng và bản ghi từ CSDL cũ `coldstorage_heatload_db` sang. CSDL cũ được giữ nguyên.

#### Xuất/Nhập dữ liệu (cùng bản)

Cài đặt → Sao lưu: file `CSHLCaculator_YYYYMMDD.json` chứa toàn bộ CSDL (dự án, phòng đã tính, lịch sử, danh mục). Vẫn nhận file `CSHL_Backup_*.json` kiểu cũ.

- File gồm các trường `app`, `schemaVersion` (= 1), `exportedAt`, `projectCount`, `data`.
- Khi nhập: kiểm tra định dạng JSON, đúng `app` và `schemaVersion` **trước khi ghi**; báo số dự án; hỏi **Gộp** hay
  **Thay thế**; xác nhận lần cuối. File sai định dạng thì báo lỗi tiếng Việt và không ghi gì.
- Xử lý hoàn toàn trên trình duyệt, không gửi dữ liệu đi đâu.
- Gộp: dự án trong file được thêm thành dự án mới (bỏ qua dự án cùng tên và cùng thời điểm tạo), phòng/lịch sử chuyển theo mã dự án mới; danh mục trùng tên được cập nhật. Thay thế: thay toàn bộ CSDL.
