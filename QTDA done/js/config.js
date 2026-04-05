/**
 * Cấu hình hệ thống — sửa ID sheet, gid, hoặc bật chế độ demo tại đây.
 */
/**
 * ID file Google Sheet = đoạn trong URL: docs.google.com/spreadsheets/d/XXXX/edit
 * KHÔNG phải ID trong link script.google.com/macros/s/... (hai loại ID khác nhau).
 * Để trống nếu chỉ đăng nhập qua Web App (?action=loginUsers). Chỉ cần khi dùng fallback export CSV.
 */
export const SPREADSHEET_ID = "https://docs.google.com/spreadsheets/d/1__D7j1apgJboF1vkLPuD1nXuk5Mht4gLylpQLx2r2xs";

/** Sheet đầu tiên thường gid=0 */
export const SHEET_GID = "0";

/**
 * true: không gọi Google, dùng danh sách DEMO_USERS (phát triển offline).
 * false: đọc user từ Google Sheet (sheet phải chia sẻ "Anyone with the link: Viewer").
 */
export const AUTH_DEMO_MODE = false;

/**
 * User thử nghiệm khi AUTH_DEMO_MODE = true.
 * Cột trong Sheet thật nên khớp: email | mat_khau (hoặc password)
 */
export const DEMO_USERS = [
  { email: "sv@student.hcmute.vn", mat_khau: "123456" },
  { email: "22110001@student.hcmute.edu.vn", mat_khau: "123456" },
  { email: "gv@hcmute.edu.vn", mat_khau: "123456" },
  { email: "tbm@gmail.com", mat_khau: "123456" },
];

/**
 * Chế độ demo: cho phép đăng nhập với BẤT KỲ email nào thuộc domain sinh viên
 * (hai dạng @student.hcmute.vn và @student.hcmute.edu.vn) nếu đúng mật khẩu demo.
 * Tắt (false) nếu chỉ muốn đúng email trong DEMO_USERS / Sheet.
 */
export const DEMO_ALLOW_ANY_STUDENT_EMAIL = true;

/** Phải trùng khi dùng DEMO_ALLOW_ANY_STUDENT_EMAIL */
export const DEMO_STUDENT_PASSWORD = "123456";

/**
 * Ghi dữ liệu ra cùng file Google Sheet (qua Web App).
 * 1) Tạo project trong google-apps-script/Code.gs, Deploy > Web app, copy URL.
 * 2) Dán URL vào đây. Để trống = chỉ lưu local (localStorage).
 */
/** Bật khi đã có APPS_SCRIPT_WEB_APP_URL (Deploy Web App). */
export const SHEET_SYNC_ENABLED = true;

/** URL Web App sau khi Deploy (dạng https://script.google.com/macros/s/.../exec) */
export const APPS_SCRIPT_WEB_APP_URL =
  "https://script.googleusercontent.com/macros/echo?user_content_key=AWDtjMUZdIcYn2GM7k2_EhHcaShgkqvMSTehUpeuSeDiJf-0O1zqlMX-AF4crVfSggt8f7Zds_EaRlVrdjAEEudDrzCiB7kGxVEp3mbvBFMZHRjzxsYKydji2dDjuy86wPZNQhkIi3KKX7KL5AJqOecZNut-a_7HIdF75J8SZrnNA0JQDe3Oa9JItk6j2cYFeCf0DjuopDU6UbATpmJIVsZ1jxWwt-OSrAo0eBzuUhFXw35LSfBvt33eqaTQrDhYluY9ghb83lVz_wqM15wXgICMmqIipxs1Hw&lib=MqoagQebb4h8yVpR4GzGZzSiMUm1pQmM_";
/**
 * (Tuỳ chọn) Cùng giá trị với Script property SECRET trong Apps Script.
 * Để trống = không kiểm tra (chỉ dùng khi Sheet/Web app không public).
 */
export const SHEET_SYNC_SECRET = "";

/** Danh sách GV mẫu — dùng phân công PB / Hội đồng / hạn ngạch (chỉnh theo bộ môn). */
export const GV_LIST = [  
];

/**
 * Email GV đăng nhập → các tên GVHD hiển thị cho SV thuộc GV đó (lọc danh sách hướng dẫn).
 * Để trống object {} = mọi GV xem tất cả SV (demo).
 */
export const GV_SUPERVISOR_MAP = {
  "gv@hcmute.edu.vn": ["GV. Nguyễn Văn A", "GV. Trần Thị B"],
};
