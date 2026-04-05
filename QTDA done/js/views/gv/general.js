import { registerView } from "../registry.js";
import { escapeHtml } from "../helpers.js";

registerView("gv-general", (ctx) => {
  return `
    <section>
      <h2 style="margin-top:0">Thông tin chung (Giảng viên)</h2>
      <div class="panel">
        <p><strong>Email:</strong> ${escapeHtml(ctx.email)}</p>
        <p style="color:var(--color-text-muted);font-size:0.9rem">Danh sách hướng dẫn / phản biện lọc theo <code>GV_SUPERVISOR_MAP</code> trong <code>config.js</code> (để trống = xem tất cả SV trong demo).</p>
      </div>
    </section>`;
});
