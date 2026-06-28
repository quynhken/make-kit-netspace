# Demo Application

**Phiên bản:** 1.0
**Trạng thái:** Draft
**Cập nhật:** 2026-06-27

---

## Mục tiêu

Demo App là môi trường tham chiếu để:

- Kiểm tra tính nhất quán của Design System.
- Minh họa cách kết hợp Design Tokens, Components và Patterns.
- Là tài liệu tham khảo cho Designer và Developer.
- Là nguồn dữ liệu để Figma Make, AI Agent hoặc MCP sinh giao diện theo đúng Design System.

---

## Nguyên tắc

- Demo App **không phải** là sản phẩm hoàn chỉnh.
- Demo App **chỉ sử dụng** Design Tokens, Components, Patterns và Layouts đã được định nghĩa trong Design System.
- **Không được** tạo component mới chỉ để phục vụ Demo App.

---

## Danh sách màn hình

### Authentication

| Màn hình | Mô tả |
|---|---|
| Login | Đăng nhập tài khoản |
| Register | Đăng ký tài khoản mới |
| Forgot Password | Yêu cầu đặt lại mật khẩu |
| Reset Password | Nhập mật khẩu mới |
| Verify Email | Xác thực địa chỉ email |

### Dashboard

| Màn hình | Mô tả |
|---|---|
| Dashboard Overview | Tổng quan số liệu và trạng thái hệ thống |
| Analytics | Biểu đồ và phân tích dữ liệu |
| Reports | Danh sách và xuất báo cáo |
| Activity Timeline | Dòng thời gian hoạt động |

### User Management

| Màn hình | Mô tả |
|---|---|
| User List | Danh sách người dùng với lọc và tìm kiếm |
| User Detail | Thông tin chi tiết người dùng |
| Create User | Form tạo người dùng mới |
| Edit User | Form chỉnh sửa thông tin người dùng |

### Organization

| Màn hình | Mô tả |
|---|---|
| Team | Danh sách nhóm/team |
| Members | Quản lý thành viên |
| Roles | Quản lý vai trò |
| Permissions | Phân quyền chi tiết |

### Product

| Màn hình | Mô tả |
|---|---|
| Product List | Danh sách sản phẩm |
| Product Detail | Thông tin chi tiết sản phẩm |
| Create Product | Form tạo sản phẩm mới |
| Categories | Quản lý danh mục sản phẩm |

### Orders

| Màn hình | Mô tả |
|---|---|
| Order List | Danh sách đơn hàng |
| Order Detail | Chi tiết đơn hàng |
| Invoice | Hóa đơn in/xuất PDF |

### Settings

| Màn hình | Mô tả |
|---|---|
| Profile | Thông tin cá nhân |
| Account | Cài đặt tài khoản |
| Notifications | Tùy chỉnh thông báo |
| Appearance | Giao diện (theme, ngôn ngữ) |
| Security | Mật khẩu và xác thực 2FA |
| API Keys | Quản lý API Keys |

### Notification Center

| Màn hình | Mô tả |
|---|---|
| Notifications | Danh sách thông báo |
| Activity Log | Nhật ký hoạt động |

### File Manager

| Màn hình | Mô tả |
|---|---|
| File List | Danh sách file và thư mục |
| Upload | Tải file lên |
| Preview | Xem trước file |

### Search

| Màn hình | Mô tả |
|---|---|
| Global Search | Thanh tìm kiếm toàn cục |
| Search Result | Trang kết quả tìm kiếm |

---

## Layout

### Public Layout

Dùng cho các màn hình chưa đăng nhập:

- Landing
- Login
- Register

### Application Layout

Dùng cho các màn hình sau đăng nhập, bao gồm:

- **Sidebar** — Điều hướng chính
- **Header** — Thanh tiêu đề, tìm kiếm, thông báo, avatar
- **Content** — Vùng nội dung chính
- **Footer** — Thông tin phụ, liên kết

### Empty State

| Trạng thái | Mô tả |
|---|---|
| No Data | Chưa có dữ liệu |
| Error | Lỗi hệ thống |
| Permission Denied | Không có quyền truy cập |
| Maintenance | Hệ thống đang bảo trì |

---

## Responsive

Demo App phải hoạt động đúng trên ba breakpoint:

| Breakpoint | Kích thước |
|---|---|
| Desktop | ≥ 1280px |
| Tablet | 768px – 1279px |
| Mobile | < 768px |

---

## Dark Mode

Tất cả màn hình phải hỗ trợ:

- Light Mode
- Dark Mode

Chuyển đổi thông qua tùy chỉnh trong màn hình **Settings > Appearance**.

---

## Accessibility

Kiểm tra và đảm bảo tuân thủ **WCAG 2.1 AA**:

- **Keyboard Navigation** — Toàn bộ UI có thể điều hướng bằng bàn phím.
- **Focus Ring** — Focus ring hiển thị rõ ràng trên mọi element tương tác.
- **Color Contrast** — Tỷ lệ tương phản tối thiểu 4.5:1 cho text thường, 3:1 cho text lớn.
- **Screen Reader Labels** — Tất cả element có `aria-label` hoặc `aria-labelledby` phù hợp.

---

## Component Coverage

Demo App phải sử dụng **toàn bộ Component Library**:

### Form Controls

- Button
- Input
- Select
- Checkbox
- Radio
- Switch
- Textarea

### Display

- Badge
- Avatar
- Card
- Alert
- Toast
- Tooltip

### Overlay

- Dialog
- Drawer
- Sheet

### Navigation

- Tabs
- Accordion
- Breadcrumb
- Pagination
- Navigation Menu
- Sidebar

### Data

- Table
- Data Table
- Calendar
- Chart

---

## Pattern Coverage

Demo App phải minh họa đầy đủ các Pattern sau:

### CRUD

| Pattern | Màn hình tham chiếu |
|---|---|
| Create | Create User, Create Product |
| Read | User Detail, Product Detail |
| Update | Edit User |
| Delete | User List (bulk action) |

### Table

| Pattern | Mô tả |
|---|---|
| Sorting | Sắp xếp cột tăng/giảm |
| Filtering | Lọc theo tiêu chí |
| Pagination | Phân trang |
| Column Resize | Thay đổi độ rộng cột |
| Bulk Action | Thao tác hàng loạt |

### Forms

| Trạng thái | Mô tả |
|---|---|
| Validation | Kiểm tra dữ liệu nhập |
| Error State | Hiển thị lỗi inline |
| Success State | Xác nhận thành công |
| Disabled State | Trường bị vô hiệu hóa |

### Search

| Pattern | Mô tả |
|---|---|
| Instant Search | Tìm kiếm theo thời gian thực |
| Empty Result | Hiển thị khi không có kết quả |
| Search Suggestion | Gợi ý từ khóa |

### Upload

| Pattern | Mô tả |
|---|---|
| Drag & Drop | Kéo thả file vào vùng upload |
| Upload Progress | Thanh tiến trình upload |
| Failed Upload | Thông báo lỗi khi upload thất bại |

### Notification

| Pattern | Màn hình tham chiếu |
|---|---|
| Toast | Thông báo hành động nhanh |
| Alert | Cảnh báo trong trang |
| Banner | Thông báo toàn trang |

---

## AI Ready

Demo App được thiết kế để tích hợp với hệ sinh thái AI:

- **Figma Make** — Là dữ liệu đầu vào để sinh giao diện tự động.
- **MCP Server** — Là ngữ cảnh cho MCP Server khi sinh component.
- **Cursor / Claude Code** — Là mẫu tham chiếu để AI sinh code đúng Design System.
- **Component Reuse** — Hỗ trợ AI nhận diện và tái sử dụng Component thay vì tạo mới.

---

## Acceptance Criteria

Demo App đạt yêu cầu khi thỏa mãn **toàn bộ** tiêu chí sau:

| # | Tiêu chí | Kiểm tra |
|---|---|---|
| 1 | 100% sử dụng Components từ Design System | Audit Component |
| 2 | Không có component tự phát sinh | Code Review |
| 3 | 100% sử dụng Design Tokens | Token Audit |
| 4 | Hỗ trợ Light và Dark Mode | Visual Test |
| 5 | Responsive trên Desktop, Tablet, Mobile | Cross-device Test |
| 6 | Đạt tiêu chuẩn WCAG AA | Accessibility Audit |
| 7 | Có đầy đủ trạng thái: Loading, Empty, Error, Success, Disabled | State Checklist |
| 8 | Có ít nhất một ví dụ cho mỗi Component và Pattern | Coverage Report |

---

## Deliverables

| Deliverable | Mô tả |
|---|---|
| Figma File | File thiết kế đầy đủ các màn hình |
| Component Mapping | Bảng ánh xạ Component ↔ Figma ↔ Code |
| Prototype | Prototype tương tác trong Figma |
| Responsive Layout | Layout cho Desktop, Tablet, Mobile |
| Dark Mode | Toàn bộ màn hình có Dark Mode |
| Design Token Mapping | Bảng ánh xạ Token ↔ Giá trị |
| Tailwind Mapping | Bảng ánh xạ Token ↔ Tailwind class |
| shadcn/ui Mapping | Bảng ánh xạ Component ↔ shadcn/ui |
| Documentation | Tài liệu hướng dẫn sử dụng Demo App |

---

## Liên kết

- Design System Documentation
- Component Library
- Design Token Reference
- Figma File
- GitHub Repository
