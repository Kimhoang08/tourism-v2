# Tourism & Ticketing Admin Portal (v2)

Interactive UI Prototype cho hệ thống **Quản trị & Điều hành Vé Khu Du Lịch (Tourism & Ticketing Admin Portal)** bằng tiếng Việt.

## Cấu trúc dự án

- `index.html` — Giao diện chính (Sidebar thu gọn, Top Header tìm kiếm nhanh, chọn KDL, cảnh báo Waitlist, Modal & Drawer).
- `css/styles.css` — Design System tối giản (`#F4F6F8`, `#FFFFFF`, `#8CB8D2`, `#020202`, `#0FC9AA`, `#F59E0B`, `#EF4444`).
- `js/data.js` — Dữ liệu giả lập thực tế ngành du lịch Việt Nam (KDL Núi Bà Đen, Hòn Thơm, Dino Park & Safari).
- `js/utils.js` — Định dạng VNĐ, Toast thông báo, trình sinh mã QR SVG trực quan.
- `js/app.js` — Điều hướng SPA, lọc theo Khu du lịch và tìm kiếm toàn cục.
- `js/modules/dashboard.js` — **Tổng quan & Điều hành**.
- `js/modules/sku.js` — **Quản lý SKU & Cấu hình vé** (Danh sách + Form 7 thẻ chi tiết: Định danh, Fixed/Open Date, Single/Multi-entry & Giá, Khung giờ & Sức chứa, Phân bổ Quota 3 kênh & Cut-off Time, Multi-zone Gate Mapping, Waitlist & Flash Sale).
- `js/modules/qr.js` — **Kho mã QR & Soát vé cổng** (Thống kê vòng đời, Drawer xem QR, Timeline quét từng cổng & mô phỏng quét cổng).
- `js/modules/orders.js` — **Danh sách Đơn hàng & Chi tiết Đơn hàng** (Modal chi tiết, liên kết mã QR & thao tác Xuất HĐĐT).
- `js/modules/einvoice.js` — **Hóa đơn điện tử (HĐĐT)** (Phát hành ngay / hàng loạt, tải PDF/XML, gửi lại Email).

## Cách chạy

Mở trực tiếp tệp `index.html` trên trình duyệt hoặc chạy bất kỳ static server nào (VD: `python3 -m http.server 8080`).
