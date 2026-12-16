/**
 * Vietnamese copy for CV-derived content. Merged over `cv.ts` by shape, so a
 * missing entry here falls back to the English string rather than breaking
 * the page.
 */

import type { Profile, Project, SkillGroup, EducationEntry, Interest, Stat } from "@/data/cv";

export const profileVi: Partial<Profile> = {
  role: "Lập trình viên Fullstack",
  location: "TP. Hồ Chí Minh, Việt Nam",
  about:
    "Kỹ sư phần mềm xây dựng hệ thống web trọn vòng từ Java 17 / Spring Boot 3 đến React / Next.js 14. Mạnh nhất ở engine đặt phòng có phát hiện trùng lịch, tích hợp đa cổng thanh toán (VNPay, MoMo, ZaloPay, SePay) và kiểm soát truy cập JWT/OAuth2 — làm chủ từng tính năng từ thiết kế schema dữ liệu, thiết kế API đến giao diện production. Làm việc với PostgreSQL, MySQL, Redis và Docker, chú trọng hợp đồng API rõ ràng, chiến lược cache và tính đúng đắn khi truy cập đồng thời.",
};

export const skillGroupsVi: Partial<Record<SkillGroup["id"], Pick<SkillGroup, "label" | "note">>> = {
  languages: { label: "Ngôn ngữ" },
  backend: { label: "Backend" },
  frontend: { label: "Frontend" },
  database: { label: "Dữ liệu & Cache" },
  auth: { label: "Xác thực & Bảo mật" },
  payments: {
    label: "Thanh toán",
    note: "Tích hợp đa cổng, xử lý giao dịch bất đồng bộ",
  },
  devops: { label: "DevOps & Công cụ" },
  core: { label: "Khoa học máy tính cốt lõi" },
};

export const projectVi: Record<string, Partial<Project>> = {
  "airbnb-booking-platform": {
    role: "Lập trình viên Fullstack",
    summary:
      "Nền tảng đặt homestay với engine kiểm tra trùng lịch, chat thời gian thực và bốn cổng thanh toán.",
    highlights: [
      "Xây dựng trải nghiệm đặt phòng bằng Next.js 14 App Router và TypeScript: trang danh sách và chi tiết render phía server, mỗi trang có metadata riêng để tốt cho SEO và tải trang đầu nhanh.",
      "Triển khai chat thời gian thực và cập nhật trạng thái đặt phòng qua WebSocket (STOMP/SockJS), khách và chủ nhà đồng bộ mà không cần tải lại.",
      "Thiết kế engine đặt phòng và kiểm tra khả dụng trong Spring Boot, phát hiện trùng lịch và tự động chuyển trạng thái.",
      "Tích hợp 4 cổng thanh toán (VNPay, MoMo, ZaloPay, SePay), QR check-in (ZXing), xác thực SMS (Twilio) và dashboard doanh thu (Recharts).",
      "Triển khai thật (Vercel, Render, Supabase) với 4–5 người dùng đang hoạt động, đi trọn luồng tìm kiếm → đặt phòng → thanh toán → check-in QR.",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js 14 (App Router)", "TypeScript", "Ant Design", "Leaflet maps", "Recharts"] },
      { label: "Backend", items: ["Spring Boot 3.5", "Java 17", "Spring Security", "JWT", "WebSocket (STOMP/SockJS)"] },
      { label: "Dữ liệu & Hạ tầng", items: ["PostgreSQL (Supabase)", "Triển khai Vercel + Render"] },
      { label: "Tích hợp", items: ["VNPay", "MoMo", "ZaloPay", "SePay", "ZXing QR", "Twilio SMS"] },
    ],
    flow: [
      "Khách chọn ngày trên trang danh sách và chi tiết render phía server; mỗi trang có metadata riêng cho SEO và tải trang đầu nhanh.",
      "Engine khả dụng trong Spring Boot kiểm tra khoảng ngày có chồng lấn trước khi ghi bản ghi đặt phòng — trùng lịch bị từ chối ngay lúc tạo.",
      "Trạng thái đặt phòng tự động chuyển: chờ xác nhận → đã xác nhận khi thanh toán, huỷ khi hết hạn, có thông báo cho khách và chủ nhà.",
      "Kênh STOMP/SockJS đẩy tin nhắn chat và thay đổi trạng thái đặt phòng tới cả hai phía mà không cần tải lại.",
      "Thanh toán qua bốn cổng có xác thực checksum; QR check-in sinh bằng ZXing và xác thực SMS dùng Twilio.",
    ],
    outcome:
      "Triển khai thật trên Vercel, Render và Supabase, với 4–5 người dùng hoạt động đi trọn luồng tìm kiếm → đặt phòng → thanh toán → check-in QR.",
    gallery: [
      {
        id: "guest",
        title: "Luồng đặt phòng của khách",
        description:
          "Từ tìm kiếm đến đơn đã xác nhận: khả dụng được kiểm soát ngay trong date picker, giá được tách rõ trước khi thanh toán, và email xác nhận mang theo QR check-in.",
        shots: [
          {
            src: "/projects/airbnb-search.webp",
            alt: "Trang kết quả tìm kiếm với lưới homestay và bản đồ giá trực tiếp quanh Hà Nội",
            caption:
              "Tìm kiếm đọc từ một nguồn khả dụng duy nhất — 34 chỗ ở, mỗi chỗ có bong bóng giá riêng trên bản đồ.",
          },
          {
            src: "/projects/airbnb-blocked-dates.webp",
            alt: "Date picker chọn 16–18/12/2026 với những đêm đã có người đặt bị làm xám",
            caption:
              "Những đêm đã có booking được API khả dụng trả về và render ở trạng thái vô hiệu, nên không thể chọn khoảng ngày chồng lấn.",
          },
          {
            src: "/projects/airbnb-available-dates.webp",
            alt: "Date picker hiển thị khoảng ngày trống từ 20 đến 25 tháng 12 năm 2026",
            caption:
              "Cùng date picker trên ngày trống: khoảng chọn tô sáng tức thì và tổng tiền tính lại theo từng đêm khi kéo dài.",
          },
          {
            src: "/projects/airbnb-payment.webp",
            alt: "Trang thanh toán liệt kê ví, VNPay, ZaloPay, MoMo và SePay cùng bảng giá chi tiết",
            caption:
              "Thanh toán: bốn cổng nằm sau một giao diện chung, phí dịch vụ và quy tắc khuyến mãi được tách từng dòng.",
          },
          {
            src: "/projects/airbnb-success.webp",
            alt: "Email xác nhận kèm mã QR và pass phòng dạng số",
            caption:
              "Email xác nhận mang QR sinh bởi ZXing và pass phòng dạng số — không cần app, không phải xếp hàng ở quầy.",
          },
          {
            src: "/projects/airbnb-trips.webp",
            alt: "Tab chuyến đi trong hồ sơ liệt kê một đơn đã xác nhận sắp tới",
            caption:
              "Tab chuyến đi phản ánh máy trạng thái đặt phòng — sắp tới, đã hoàn thành và đã huỷ mỗi loại có danh sách và thao tác riêng.",
          },
        ],
      },
      {
        id: "messaging",
        title: "Nhắn tin thời gian thực",
        description:
          "Một kênh STOMP/SockJS phục vụ cả hai phía hội thoại, nên tin nhắn của khách tới hộp thư chủ nhà ngay mà không cần tải lại.",
        shots: [
          {
            src: "/projects/airbnb-chat-guest.webp",
            alt: "Hộp thư của khách với luồng hội thoại và thông tin chỗ ở bên phải",
            caption:
              "Phía khách: lịch sử hội thoại, tin nhắn tự động và thông tin chỗ ở được ghim cạnh cửa sổ chat.",
          },
          {
            src: "/projects/airbnb-chat-host.webp",
            alt: "Hộp thư của chủ nhà hiển thị cùng hội thoại với tin nhắn của khách và hồ sơ khách",
            caption:
              "Phía chủ nhà của cùng kênh — tin nhắn xuất hiện trong danh sách hộp thư với nhãn chưa đọc, không cần tải lại.",
          },
        ],
      },
      {
        id: "host-admin",
        title: "Chủ nhà & Quản trị",
        description:
          "Phía vận hành của sản phẩm: quản lý lịch chặn, kho phòng và dashboard doanh thu.",
        shots: [
          {
            src: "/projects/airbnb-host-bookings.webp",
            alt: "Lịch đặt phòng của chủ nhà với các đêm trống, đã đặt và bị chặn phân màu",
            caption:
              "Lịch chủ nhà ghi thẳng vào bảng khả dụng mà date picker của khách đang đọc.",
          },
          {
            src: "/projects/airbnb-listings.webp",
            alt: "Bảng phòng của chủ nhà với trạng thái, giá đêm và sức chứa từng phòng",
            caption:
              "Kho phòng với trạng thái, giá đêm và sức chứa từng phòng, kèm thao tác tạo/sửa/publish.",
          },
          {
            src: "/projects/airbnb-admin.webp",
            alt: "Dashboard doanh thu quản trị với biểu đồ doanh thu, hoàn tiền và công suất phòng",
            caption:
              "Dashboard quản trị tổng hợp doanh thu, hoàn tiền/thanh toán lỗi và công suất phòng theo tháng bằng Recharts.",
            wide: true,
          },
        ],
      },
    ],
  },
  "audi-service-booking": {
    role: "Lập trình viên Fullstack",
    summary:
      "Lịch đặt dịch vụ xe với cảnh báo trùng slot, API cache Redis và xuất hoá đơn PDF tự động.",
    highlights: [
      "Xây dựng giao diện đặt lịch React 18 + TypeScript (chọn slot, cảnh báo trùng, trạng thái đặt) — điểm chạm chính của khách hàng.",
      "Bắt trùng slot ngay trên UI trước khi gửi, ngăn đặt trùng ngay tại bước chọn.",
      "Xây dựng API Spring Boot 3 với hơn 40 REST controller trên MySQL, dùng cache Redis (@Cacheable) cho dữ liệu đọc thường xuyên, bảo mật bằng JWT và RBAC.",
      "Tự động sinh hoá đơn PDF (iText) và dashboard thống kê doanh thu cho đội dịch vụ.",
      "Tích hợp thanh toán VNPay, MoMo, ZaloPay và chat hỗ trợ khách hàng; triển khai thật trên Firebase Hosting với 2 người dùng đang đặt dịch vụ.",
    ],
    stack: [
      { label: "Frontend", items: ["React 18 + Vite", "TypeScript", "Ant Design"] },
      { label: "Backend", items: ["Spring Boot 3", "Java 17", "Spring Data JPA", "Spring Security", "JWT + RBAC"] },
      { label: "Dữ liệu & Hạ tầng", items: ["MySQL", "Redis (@Cacheable)", "Docker Compose", "Firebase Hosting"] },
      { label: "Tích hợp", items: ["VNPay", "MoMo", "ZaloPay", "iText PDF"] },
    ],
    flow: [
      "Giao diện đặt lịch React render các slot còn trống và đánh dấu lựa chọn chồng lấn trước khi form được gửi.",
      "API Spring Boot (hơn 40 REST controller) xác thực lại phía server và lưu booking vào MySQL.",
      "Các truy vấn đọc thường xuyên (dịch vụ, lịch) được phục vụ qua Redis bằng @Cacheable, giữ các màn nặng vẫn mượt.",
      "Thanh toán qua VNPay, MoMo hoặc ZaloPay, và hoá đơn PDF được sinh bằng iText khi booking được xác nhận.",
      "Đội dịch vụ theo dõi thống kê doanh thu trên dashboard; toàn bộ stack chạy bằng một file Docker Compose.",
    ],
    outcome:
      "Triển khai thật trên Firebase Hosting, với 2 người dùng đang đặt dịch vụ qua nền tảng.",
  },
  "apple-clone-ecommerce": {
    role: "Lập trình viên Fullstack",
    summary:
      "Cửa hàng phong cách Apple với component React tái sử dụng, REST API Spring Boot và tài khoản bảo mật BCrypt.",
    highlights: [
      "Xây dựng storefront React 18 với các component tái sử dụng chung cho trang sản phẩm, giỏ hàng và thanh toán, giữ UI nhất quán và giảm code trùng lặp.",
      "Phát triển REST API Spring Boot 3 (9 controller) cho sản phẩm, giỏ hàng, đơn hàng và người dùng với Spring Data JPA.",
      "Bảo mật đăng nhập và tài khoản bằng Spring Security, JWT và băm mật khẩu BCrypt.",
      "Đóng gói frontend và backend bằng Docker Compose để chạy một lệnh; triển khai storefront thật trên Firebase Hosting.",
    ],
    stack: [
      { label: "Frontend", items: ["React 18 + Vite", "JavaScript (JSX)", "Ant Design 5"] },
      { label: "Backend", items: ["Spring Boot 3", "Java 17", "Spring Data JPA", "Spring Security", "JWT + BCrypt"] },
      { label: "Dữ liệu & Hạ tầng", items: ["MySQL", "Docker Compose", "Firebase Hosting"] },
    ],
    flow: [
      "Trang sản phẩm, giỏ hàng và thanh toán dùng chung một bộ component React, nên sửa một card hay nút là áp dụng ở mọi nơi.",
      "API Spring Boot phơi ra chín controller cho sản phẩm, giỏ hàng, đơn hàng và người dùng trên nền Spring Data JPA.",
      "Tài khoản được bảo vệ bằng Spring Security: mật khẩu băm bằng BCrypt, phiên mang bởi JWT.",
      "Frontend và backend khởi động cùng nhau bằng Docker Compose; bản build storefront triển khai lên Firebase Hosting.",
    ],
    outcome:
      "Triển khai thật trên Firebase Hosting; mã nguồn để riêng tư, cửa hàng vẫn truy cập công khai.",
  },
  "book-views-online": {
    role: "Lập trình viên Backend",
    summary:
      "REST API nhà sách với đăng nhập OAuth2, schema quản lý bằng Flyway và thanh toán VNPay, phục vụ storefront Angular SSR.",
    highlights: [
      "Xây dựng REST API Spring Boot 3 cho nhà sách: danh mục, giỏ hàng, đơn hàng và thanh toán VNPay.",
      "Tài liệu hoá API bằng Swagger / OpenAPI cho storefront Angular 17 SSR.",
      "Quản lý thay đổi schema MySQL bằng migration Flyway.",
      "Triển khai đăng nhập JWT / OAuth2 và phân quyền theo vai trò (RBAC) với Spring Security; đóng gói bằng Docker và triển khai trên Railway.",
    ],
    stack: [
      { label: "Frontend", items: ["Angular 17 SSR", "TypeScript", "Bootstrap 5"] },
      { label: "Backend", items: ["Spring Boot 3", "Java 17", "Spring Security", "OAuth2 / JWT", "Swagger / OpenAPI"] },
      { label: "Dữ liệu & Hạ tầng", items: ["MySQL", "Flyway", "Docker", "Triển khai Railway"] },
      { label: "Tích hợp", items: ["VNPay"] },
    ],
    flow: [
      "Storefront Angular 17 SSR gọi API đã được tài liệu hoá cho các thao tác danh mục, giỏ hàng và đơn hàng.",
      "Các endpoint danh mục, giỏ hàng và đơn hàng được bảo vệ bằng đăng nhập JWT / OAuth2 và phân quyền vai trò do Spring Security thực thi.",
      "Thay đổi schema đi kèm migration Flyway, nên mọi môi trường khởi tạo từ cùng một phiên bản cơ sở dữ liệu.",
      "Thanh toán chuyển sang VNPay; backend xác thực payload trả về trước khi đánh dấu đơn đã thanh toán.",
      "API được tài liệu hoá bằng Swagger / OpenAPI cho đội frontend, và backend chạy trong Docker trên Railway.",
    ],
    outcome:
      "Triển khai trên Railway; hợp đồng API công bố qua Swagger / OpenAPI cho storefront Angular.",
  },
  "vti-store-b2c": {
    role: "Lập trình viên Fullstack",
    summary:
      "Storefront B2C trên React + Redux với backend Spring Boot cache Redis, migration Flyway và build Docker đa tầng.",
    highlights: [
      "Xây dựng storefront React 18 + Redux bao gồm duyệt sản phẩm, giỏ hàng và thanh toán trên API Spring Boot 3.",
      "Triển khai lớp cache Redis cho dữ liệu sản phẩm, có thể bật/tắt qua cấu hình.",
      "Thiết lập migration Flyway, tài liệu API Swagger và health check Spring Actuator.",
      "Đóng gói backend bằng build Docker đa tầng (Maven → Java 17); triển khai xác thực JWT / OAuth2 với RBAC.",
    ],
    stack: [
      { label: "Frontend", items: ["React 18 + Vite", "Redux", "Ant Design"] },
      { label: "Backend", items: ["Spring Boot 3", "Java 17", "Spring Security", "OAuth2 / JWT + RBAC", "Spring Actuator", "Swagger"] },
      { label: "Dữ liệu & Hạ tầng", items: ["MySQL", "Redis", "Flyway", "Docker đa tầng (Maven → Java 17)"] },
    ],
    flow: [
      "Storefront React + Redux giữ trạng thái giỏ hàng phía client và đọc danh mục từ API Spring Boot.",
      "Các lượt đọc sản phẩm đi qua lớp cache Redis, có thể tắt bằng cấu hình để đọc thẳng MySQL.",
      "Xác thực dùng JWT / OAuth2 với phân quyền vai trò, nên chỉ vai trò được cấp mới quản lý được danh mục.",
      "Thay đổi schema áp dụng bằng Flyway; Swagger tài liệu hoá API và Spring Actuator phơi endpoint health.",
      "Image backend được build đa tầng Docker từ Maven sang runtime Java 17 gọn nhẹ.",
    ],
    outcome:
      "Hoàn thiện trọn luồng B2C — duyệt, giỏ hàng, thanh toán — với cache Redis bật/tắt bằng cấu hình và triển khai có health check.",
  },
};

export const educationVi: Partial<EducationEntry>[] = [
  { detail: "Công nghệ thông tin" },
];

export const certificatesVi: Partial<EducationEntry>[] = [
  {
    detail:
      "Enterprise Passport for Developer (Chứng nhận hoàn thành, lộ trình Fullstack Web)",
  },
];

export const interestsVi: Partial<Record<Interest["icon"], string>> = {
  book: "Đọc sách",
  plane: "Du lịch",
  article: "Blog chuyên môn & nghiên cứu",
};

export const statsVi: Partial<Record<Stat["label"], string>> = {
  "Full-stack projects": "Dự án full-stack",
  "Payment gateways integrated": "Cổng thanh toán đã tích hợp",
  "Skill areas": "Nhóm kỹ năng",
  "Years of IT study": "Năm học CNTT",
};
