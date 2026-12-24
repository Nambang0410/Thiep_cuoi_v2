# Hà Thu & Phương Nam — Wedding Invitation

Website thiệp cưới online (Single Page, Mobile-First) tích hợp RSVP lưu về **Google Sheets** thông qua **Google Apps Script Web App**.

## Thông tin sự kiện
- Cặp đôi: Hà Thu & Phương Nam
- Thời gian: 11:00 ngày 11/01/2027 (`Asia/Ho_Chi_Minh`)
- Ảnh chính: `assets/images/hero.jpg`
- Album: `assets/images/gallery/1.jpg`, `2.jpg`, `3.jpg`

## Chạy local
1. Mở thư mục `wedding-invitation` trong VS Code.
2. Chạy bằng **Live Server** hoặc PowerShell: `python -m http.server 5500`.
3. Mở `http://localhost:5500`.

## Cấu hình RSVP (Google Sheets)
1. Tạo file Google Sheet tên `Wedding_RSVP_HaThu_PhuongNam_2027`, tab `RSVP`.
2. Mở **Extensions > Apps Script**, dán `google-apps-script/Code.gs`.
3. Vào **Project Settings > Script Properties**, thêm `SPREADSHEET_ID`.
4. Deploy **Web app** (`Execute as: Me`, `Who has access: Anyone`), copy URL vào `config/app-config.js` (`rsvp.webAppUrl`).