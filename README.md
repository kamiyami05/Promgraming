# Code / Thực chiến

Ứng dụng học lập trình cá nhân bằng tiếng Việt. Giao diện được xây bằng React, chia theo tổng quan, lộ trình, bài học và tiến độ. Nội dung nhấn mạnh kiến thức nền, ví dụ, gợi ý theo bước và thực hành có thể tự kiểm chứng.

## Chạy dự án

### Yêu cầu

- Node.js `20.19+` hoặc `22.12+`.
- npm đi kèm Node.js.
- Kết nối Internet khi chạy Python lần đầu để tải Pyodide từ jsDelivr.

### Chạy ở chế độ phát triển

Mở PowerShell tại thư mục dự án `C:\workspace\Programing`:

```powershell
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal, mặc định là [http://127.0.0.1:5173](http://127.0.0.1:5173). Dừng server bằng `Ctrl+C`.

### Build và xem bản production

```powershell
npm run build
npm run preview
```

Build tĩnh được tạo trong `dist/`. Preview mặc định ở `http://127.0.0.1:4173`.

## Công nghệ

| Công nghệ | Vai trò |
|---|---|
| React | Xây giao diện theo component, quản lý state cho điều hướng, bài học, editor và tiến độ. |
| JSX | Viết cấu trúc UI gần HTML bên trong component JavaScript. |
| JavaScript ES Modules | Logic ứng dụng, catalog bài học, lưu trữ cục bộ và giao tiếp với Python Worker. |
| CSS | Bố cục responsive, chuyển cảnh giữa màn hình, màu sắc, focus và hỗ trợ `prefers-reduced-motion`. |
| Vite | Server phát triển có HMR và đóng gói static assets cho production. |
| Pyodide / WebAssembly | Thực thi Python trong browser Web Worker và trả stdout, stderr cùng kết quả từng test. |
| localStorage / JSON | Lưu tiến độ trên browser hiện tại và xuất/nhập file sao lưu. |

Ứng dụng không dùng backend, database, tài khoản, framework CSS, router package hay dịch vụ gia sư AI. React Router không cần thiết cho số màn hình hiện có; điều hướng gọn được quản lý bằng URL hash.

## Cấu trúc thư mục

```text
Programing/
├── index.html                     # HTML root và React entry point
├── package.json                   # Scripts và dependencies
├── package-lock.json              # Phiên bản dependency đã khóa
├── vite.config.js                 # Cấu hình Vite và React plugin
├── src/
│   ├── main.jsx                   # Khởi tạo React root
│   ├── App.jsx                    # Điều hướng và các trang tổng quan/lộ trình/bài học
│   ├── styles.css                 # Thiết kế responsive và chuyển cảnh
│   ├── components/
│   │   ├── AppShell.jsx            # Sidebar, top bar, điều hướng mobile
│   │   ├── TrackCard.jsx           # Thẻ lộ trình và phần trăm hoàn thành
│   │   └── PythonLab.jsx           # Editor, stdout/stderr và kết quả test
│   ├── data/
│   │   ├── index.js                # Ghép catalog và các hàm tra cứu
│   │   ├── curriculum.js           # Sáu bài thực hành theo chủ đề
│   │   └── foundations.js          # Mười hai bài Computer Science Foundations
│   ├── lib/
│   │   ├── pythonRunner.js         # Khởi chạy worker và giới hạn lần chạy
│   │   └── storage.js              # localStorage, backup và khôi phục dữ liệu
│   └── python.worker.js           # Pyodide runtime trong Web Worker
├── tests/
│   └── catalog.test.js             # Kiểm tra catalog, nội dung và Python labs
└── README.md
```

## Các màn hình và cách dùng

- **Tổng quan:** xem tiến độ, mở bài đang học và lối tắt tới các lộ trình.
- **Lộ trình học:** tìm kiếm và mở một trong bảy chủ đề.
- **Trang lộ trình:** xem danh sách bài, thứ tự và trạng thái hoàn thành.
- **Trang bài học:** đọc kiến thức, ví dụ, tình huống, gợi ý nhiều cấp, tài liệu tham khảo và rubric tự đánh giá. Lời giải tham khảo chỉ mở sau khi bạn tự giải thích tối thiểu 30 ký tự.
- **Tiến độ:** xem tỷ lệ hoàn thành theo từng lộ trình, sao lưu hoặc khôi phục dữ liệu.
- Điều hướng cập nhật URL hash và dùng chuyển cảnh ngắn; thiết lập giảm chuyển động của hệ điều hành được tôn trọng. Trên màn hình nhỏ, sidebar chuyển thành thanh điều hướng dưới.

## Python lab

Bốn bài Foundations có editor và test cases chạy thật trên máy người học. Lần chạy đầu cần Internet để tải Pyodide `v314.0.8`; mã nguồn được gửi tới Web Worker trong browser, không gửi lên server.

Giới hạn mỗi lần chạy: 20.000 ký tự mã, 12 test, 25 giây và tổng stdout/stderr 16.000 ký tự. Đây là cách ly bằng WebAssembly Worker, **không phải sandbox container/VM có giới hạn CPU/RAM cứng**. Không dùng để chạy mã thù địch.

## Dữ liệu và quyền riêng tư

Bookmark, bài hoàn thành, bản nháp và kết quả chạy gần nhất lưu trong `localStorage` của browser hiện tại. Dữ liệu không đồng bộ qua thiết bị. Trang Tiến độ cho phép xuất/nhập JSON; file có thể chứa mã nháp và ghi chú cá nhân, nên hãy giữ file sao lưu an toàn. Ứng dụng không gửi bài làm hay tiến độ học lên dịch vụ bên ngoài; riêng môi trường Pyodide được tải từ jsDelivr khi người học chạy Python lần đầu.

## Kiểm tra

```powershell
npm test
npm run build
```

`npm test` xác nhận có đủ 18 bài, 7 lộ trình, cấu trúc bài học và 4 Python labs có test cases. Build kiểm tra toàn bộ frontend production bằng Vite.

Tài liệu kỹ thuật: [React Quick Start](https://react.dev/learn), [Vite Guide](https://vite.dev/guide/), [Pyodide Web Workers](https://pyodide.org/en/stable/usage/webworker.html), [Pyodide deployment](https://pyodide.org/en/stable/usage/downloading-and-deploying.html).
