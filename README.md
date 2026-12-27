# CSE122 — Bài tập thực hành Phát triển ứng dụng Web

Repository tổng hợp toàn bộ bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản**
(Khoa Công nghệ thông tin, Trường Đại học Thủy lợi).

Mỗi bài là một thư mục `exNN/` độc lập, chạy được ngay trên trình duyệt mà không cần cài đặt
thêm thư viện nào. Các bài từ `ex25` trở đi sử dụng **Bootstrap 6** nạp qua CDN.

## Thông tin sinh viên

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Trần Văn Thuyết |
| Mã sinh viên | 2551271222 |
| Lớp | 64KTPM1 |
| Học phần | CSE122 — Phát triển ứng dụng Web cơ bản |
| Repository | `cse122-2551271222` |

## Cấu trúc thư mục

```
cse122-2551271222/
├── README.md
├── .gitignore
├── ex01/
│   └── index.html
├── ex02/
│   ├── index.html
│   └── images/
├── ...
└── ex30/
    ├── index.html
    └── css/
        └── style.css
```

Quy ước chung của môn học:

- Mỗi bài một thư mục `exNN/` (chữ thường, không dấu).
- Tệp chính luôn là `index.html`.
- CSS tách riêng trong `css/style.css`, nạp bằng đường dẫn tương đối.
- Hình ảnh đặt trong `images/`, gọi bằng đường dẫn tương đối.
- Tên tệp và thư mục dùng tiếng Anh, chữ thường, nối bằng dấu gạch ngang.

## Danh sách bài tập

| Bài | Nội dung | Kỹ thuật chính |
| --- | --- | --- |
| 01 | Trang thơ “Bốn mùa” | HTML5, thẻ ngữ nghĩa |
| 02 | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Bố cục, hình ảnh, danh sách |
| 03 | Trang giới thiệu Di sản Vịnh Hạ Long | Tiêu đề, đoạn văn, hình ảnh |
| 04 | Trang giới thiệu thành phố Đà Nẵng | Bố cục nhiều cột |
| 05 | Trang giới thiệu Công ty Hoa tươi Nhân Ái | Bảng, hình ảnh, liên kết |
| 06 | Bảng danh sách “Các món ngon Hà Nội” | Table, caption, thead/tbody |
| 07 | Trang chương trình khuyến mãi dầu gội Double Rich | Form, bảng, hình ảnh |
| 08 | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | Bố cục khối, liên kết nội bộ |
| 09 | Trang Hồ sơ cá nhân trực tuyến (CV Online) | Bố cục CV, danh sách, kỹ năng |
| 10 | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | Form HTML5, validation mặc định |
| 11 | Thư viện ảnh danh thắng Việt Nam | figure / figcaption, lưới ảnh |
| 12 | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `new Date()`, `Intl.DateTimeFormat('vi-VN')` |
| 13 | Đồng hồ số điện tử thời gian thực | `setInterval`, ảnh LED 7 thanh |
| 14 | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Render thẻ từ mảng dữ liệu bằng JS |
| 15 | Ứng dụng Máy tính bỏ túi đơn giản | CSS Grid 4 cột, xử lý biểu thức |
| 16 | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | Mảng trạng thái, thêm/xoá/đánh dấu |
| 17 | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Regex email, viền lỗi, thông báo |
| 18 | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | `::first-letter`, `columns` |
| 19 | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Grid 2 cột, text-shadow, viền dashed |
| 20 | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | `filter`, `transform`, `feTurbulence` |
| 21 | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `grid-template-areas`, media query |
| 22 | Chuyển đổi giao diện Sáng / Tối | CSS Variables, `localStorage` |
| 23 | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | Grid 3 cột, `overflow: hidden`, `scale()` |
| 24 | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | Grid, gói nổi bật, responsive |
| 25 | Trang du lịch với Navbar & Grid (Bootstrap 6) | Navbar, drawer, lưới thẻ |
| 26 | Form đăng ký CLB Lập trình Web (Bootstrap 6) | Form, radio/checkbox, alert kết quả |
| 27 | Trang sản phẩm du lịch với Card, Modal & Accordion | Card, `<dialog>`, `<details name>` |
| 28 | Trình chiếu ảnh Carousel & Tabs | Carousel, nav-pills, tab-content |
| 29 | Bảng dữ liệu sinh viên & Phân trang | Table, badge, pagination |
| 30 | Bảng điều khiển quản trị Admin Dashboard | Sidebar, stat cards, progress, list-group |

## Cách chạy

Không cần cài đặt hay build. Chọn một trong hai cách:

1. Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt.
2. Chạy một static server tại thư mục gốc rồi mở `http://localhost:8000/exNN/`:

```bash
python3 -m http.server 8000
```

Các bài Bootstrap 6 cần kết nối Internet để nạp CSS/JS từ CDN
(`cdn.jsdelivr.net`).

## Công nghệ sử dụng

- HTML5 Semantic Elements
- CSS3: Flexbox, Grid, Grid Areas, Custom Properties, Media Queries, Transitions
- JavaScript ES6+: DOM API, mảng, sự kiện, `setInterval`, `localStorage`
- Bootstrap 6.0.0-alpha.2 (từ bài 25)

## Ghi chú

- Mọi bài đều được kiểm tra trên Chrome/Chromium ở hai kích thước 1366×950 và 390×844.
- Không có lỗi console, không tràn ngang trên màn hình di động.
- Hình ảnh sử dụng trong bài là ảnh minh hoạ phục vụ mục đích học tập.

## Liên hệ

- Email: 2551271222@e.tlu.edu.vn
- GitHub: [thuyet0707](https://github.com/thuyet0707)




   ## Xem quá trình :
  ## Video Demo bài tập

- **Video 1:** [Xem trên YouTube](https://www.youtube.com/watch?v=SFF_XrZ_0pg&list=PLQ5MUHV-LsSY&index=1)
- **Video 2:** [Xem trên YouTube](https://www.youtube.com/watch?v=3OPzGmafkrI&list=PLQ5MUHV-LsSY&index=2)
- **Video 3:** [Xem trên YouTube](https://www.youtube.com/watch?v=QknjxPWViCQ&list=PLQ5MUHV-LsSY&index=3)
- **Video 4:** [Xem trên YouTube](https://www.youtube.com/watch?v=4DNVJiFjjmM&list=PLQ5MUHV-LsSY&index=4)
- **Video 5:** [Xem trên YouTube](https://www.youtube.com/watch?v=fbw82inzFnQ&list=PLQ5MUHV-LsSY&index=5)
- **Video 6:** [Xem trên YouTube](https://www.youtube.com/watch?v=9VreAb3DA-U&list=PLQ5MUHV-LsSY&index=6)
- **Video 7:** [Xem trên YouTube](https://www.youtube.com/watch?v=elcOB0LWz-Y&list=PLQ5MUHV-LsSY&index=7)
- **Video 8:** [Xem trên YouTube](https://www.youtube.com/watch?v=TX6_17-Qeko&list=PLQ5MUHV-LsSY&index=8)
- **Video 9:** [Xem trên YouTube](https://www.youtube.com/watch?v=xVrf3tcjfCU&list=PLQ5MUHV-LsSY&index=9)
- **Video 10:** [Xem trên YouTube](https://www.youtube.com/watch?v=Ji8aNPIqFi0&list=PLQ5MUHV-LsSY&index=10)
- **Video 11:** [Xem trên YouTube](https://www.youtube.com/watch?v=X8Oh-sOVXr4&list=PLQ5MUHV-LsSY&index=11)
- **Video 12:** [Xem trên YouTube](https://www.youtube.com/watch?v=Zjs9ZBbxrPQ&list=PLQ5MUHV-LsSY&index=12)
- **Video 13:** [Xem trên YouTube](https://www.youtube.com/watch?v=GeJcSlvvKwQ&list=PLQ5MUHV-LsSY&index=13)
- **Video 14:** [Xem trên YouTube](https://www.youtube.com/watch?v=4Ge12a3L88Q&list=PLQ5MUHV-LsSY&index=14)
- **Video 15:** [Xem trên YouTube](https://www.youtube.com/watch?v=H4TlENOakQs&list=PLQ5MUHV-LsSY&index=15)
- **Video 16:** [Xem trên YouTube](https://www.youtube.com/watch?v=lyEf696l1XI&list=PLQ5MUHV-LsSY&index=16)
- **Video 17:** [Xem trên YouTube](https://www.youtube.com/watch?v=aaZdY4uyCYQ&list=PLQ5MUHV-LsSY&index=17)
- **Video 18:** [Xem trên YouTube](https://www.youtube.com/watch?v=4R5QcDkPUK8&list=PLQ5MUHV-LsSY&index=18)
  **Video 19:** [Xem trên YouTube](https://www.youtube.com/watch?v=TX6_17-Qeko&list=PLQ5MUHV-LsSY&index=8)
- **Video 20:** [Xem trên YouTube](https://www.youtube.com/watch?v=xVrf3tcjfCU&list=PLQ5MUHV-LsSY&index=9)
- **Video 21:** [Xem trên YouTube](https://www.youtube.com/watch?v=Ji8aNPIqFi0&list=PLQ5MUHV-LsSY&index=10)
- **Video 22:** [Xem trên YouTube](https://www.youtube.com/watch?v=X8Oh-sOVXr4&list=PLQ5MUHV-LsSY&index=11)
- **Video 23:** [Xem trên YouTube](https://www.youtube.com/watch?v=Zjs9ZBbxrPQ&list=PLQ5MUHV-LsSY&index=12)
- **Video 24:** [Xem trên YouTube](https://www.youtube.com/watch?v=GeJcSlvvKwQ&list=PLQ5MUHV-LsSY&index=13)
