/* ==========================================================================
   Module 3: Kho Mã Vé QR & Lịch sử Soát vé Cổng (Ticket & Gate)
   ========================================================================== */

const QrModule = {
  statusFilter: 'ALL',

  render(container, state) {
    const allQrs = App.filterBySite(MockData.qrTickets);
    const counts = {
      ALL: allQrs.length,
      UNUSED: allQrs.filter(q => q.status === 'UNUSED').length,
      USED: allQrs.filter(q => q.status === 'USED').length,
      EXPIRED: allQrs.filter(q => q.status === 'EXPIRED').length,
      CANCELLED: allQrs.filter(q => q.status === 'CANCELLED').length
    };

    let list = this.statusFilter === 'ALL' ? allQrs : allQrs.filter(q => q.status === this.statusFilter);
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(t =>
        t.qrCode.toLowerCase().includes(q) ||
        t.orderId.toLowerCase().includes(q) ||
        t.skuName.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Kho Mã Vé QR & Lịch sử Soát vé Cổng</h1>
          <p class="page-subtitle">Theo dõi vòng đời mã vé QR, tiến độ qua từng điểm kiểm soát và xuất E-Ticket PDF</p>
        </div>
        <button class="btn btn-outline" onclick="Utils.toast('Đã đồng bộ dữ liệu soát vé mới nhất từ tất cả cổng Turnstile')">
          Đồng bộ thiết bị cổng
        </button>
      </div>

      <div class="kpi-grid-5">
        <div class="kpi-card clickable ${this.statusFilter === 'ALL' ? 'active-filter' : ''}" onclick="QrModule.setFilter('ALL')">
          <div class="kpi-label">Tổng mã phát hành</div>
          <div class="kpi-value">${counts.ALL}</div>
          <div class="kpi-trend trend-muted">Tất cả trạng thái</div>
        </div>
        <div class="kpi-card clickable ${this.statusFilter === 'UNUSED' ? 'active-filter' : ''}" onclick="QrModule.setFilter('UNUSED')">
          <div class="kpi-label">Chưa sử dụng <span class="badge badge-primary badge-no-dot">UNUSED</span></div>
          <div class="kpi-value" style="color:#5A7D95">${counts.UNUSED}</div>
          <div class="kpi-trend trend-muted">Sẵn sàng qua cổng</div>
        </div>
        <div class="kpi-card clickable ${this.statusFilter === 'USED' ? 'active-filter' : ''}" onclick="QrModule.setFilter('USED')">
          <div class="kpi-label">Đã sử dụng <span class="badge badge-success badge-no-dot">USED</span></div>
          <div class="kpi-value" style="color:#098A74">${counts.USED}</div>
          <div class="kpi-trend trend-up">Đã check-in hợp lệ</div>
        </div>
        <div class="kpi-card clickable ${this.statusFilter === 'EXPIRED' ? 'active-filter' : ''}" onclick="QrModule.setFilter('EXPIRED')">
          <div class="kpi-label">Hết hạn <span class="badge badge-warning badge-no-dot">EXPIRED</span></div>
          <div class="kpi-value" style="color:#B45309">${counts.EXPIRED}</div>
          <div class="kpi-trend trend-muted">Quá ngày hiệu lực</div>
        </div>
        <div class="kpi-card clickable ${this.statusFilter === 'CANCELLED' ? 'active-filter' : ''}" onclick="QrModule.setFilter('CANCELLED')">
          <div class="kpi-label">Đã hủy <span class="badge badge-danger badge-no-dot">CANCELLED</span></div>
          <div class="kpi-value" style="color:#B91C1C">${counts.CANCELLED}</div>
          <div class="kpi-trend trend-muted">Thu hồi / Hoàn vé</div>
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mã QR</th>
                <th>Mã đơn hàng gốc</th>
                <th>Tên SKU</th>
                <th>Quy cách cấp</th>
                <th>Trạng thái vòng đời</th>
                <th>Tiến độ qua cổng</th>
                <th class="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `
                <tr><td colspan="7" style="text-align:center;padding:36px;color:#8492A6;">Không có mã QR nào khớp điều kiện lọc.</td></tr>
              ` : list.map(t => {
                const scanned = t.gates.filter(g => g.scanned).length;
                const total = t.gates.length;
                const badgeMap = {
                  UNUSED: 'badge-primary',
                  USED: 'badge-success',
                  EXPIRED: 'badge-warning',
                  CANCELLED: 'badge-danger'
                };
                return `
                  <tr>
                    <td>
                      <span class="code-chip" style="cursor:pointer;" onclick="QrModule.openDrawer('${t.qrCode}')">${t.qrCode}</span>
                    </td>
                    <td>
                      <button class="btn btn-sm btn-soft" onclick="OrdersModule.openDetail('${t.orderId}')">${t.orderId}</button>
                    </td>
                    <td>
                      <div class="font-semibold">${t.skuName}</div>
                      <div class="text-xs text-muted mt-1">${t.customerName} • HSD: ${t.validDate}</div>
                    </td>
                    <td class="text-sm text-secondary">${t.issueRule}</td>
                    <td><span class="badge ${badgeMap[t.status] || 'badge-neutral'}">${t.status}</span></td>
                    <td>
                      <div class="font-semibold text-sm">${scanned}/${total} điểm kiểm soát đã quét</div>
                      <div class="progress-track mt-1" style="width:130px;">
                        <div class="progress-fill" style="width:${total ? (scanned / total) * 100 : 0}%;background:${scanned === total ? '#0FC9AA' : '#8CB8D2'}"></div>
                      </div>
                    </td>
                    <td class="text-right">
                      <div class="flex gap-2" style="justify-content:flex-end;">
                        <button class="btn btn-sm btn-outline" onclick="QrModule.openDrawer('${t.qrCode}')">Xem QR & Cổng</button>
                        <button class="btn btn-sm btn-soft" onclick="QrModule.downloadPdf('${t.qrCode}')">PDF</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  setFilter(status) {
    this.statusFilter = status;
    App.renderCurrent();
  },

  openDrawer(qrCode) {
    const ticket = MockData.qrTickets.find(t => t.qrCode === qrCode);
    if (!ticket) return;

    const scanned = ticket.gates.filter(g => g.scanned).length;
    const badgeMap = {
      UNUSED: 'badge-primary',
      USED: 'badge-success',
      EXPIRED: 'badge-warning',
      CANCELLED: 'badge-danger'
    };

    App.openDrawer(
      `Chi tiết Mã vé QR`,
      `
        <div style="text-align:center;padding:16px;background:#F4F6F8;border-radius:16px;margin-bottom:18px;">
          ${Utils.generateQRSVG(ticket.qrCode, 168)}
          <div class="mt-3 font-bold" style="font-size:16px;letter-spacing:0.03em;">${ticket.qrCode}</div>
          <div class="mt-2"><span class="badge ${badgeMap[ticket.status]}">${ticket.status}</span></div>
          <div class="text-xs text-muted mt-2">${ticket.skuName}</div>
        </div>

        <div class="form-grid mb-4" style="gap:10px;background:#FAFBFD;padding:14px;border-radius:12px;border:1px solid #EAECEF;">
          <div>
            <div class="text-xs text-muted">Khách hàng</div>
            <div class="font-semibold text-sm">${ticket.customerName}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Mã đơn gốc</div>
            <div class="font-semibold text-sm">${ticket.orderId}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Quy cách cấp</div>
            <div class="font-semibold text-sm">${ticket.issueRule}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Hiệu lực</div>
            <div class="font-semibold text-sm">${ticket.validDate}</div>
          </div>
        </div>

        <div class="flex items-center justify-between mb-2">
          <div class="font-bold text-sm">Timeline lịch sử quét tại từng cổng (${scanned}/${ticket.gates.length})</div>
          <span class="text-xs text-muted">Trừ lượt độc lập</span>
        </div>

        <div class="timeline">
          ${ticket.gates.map((g, idx) => `
            <div class="timeline-item">
              <div class="timeline-dot ${g.scanned ? 'scanned' : 'pending'}"></div>
              <div class="flex items-center justify-between">
                <div class="font-semibold text-sm">${g.name}</div>
                ${g.scanned
                  ? `<span class="badge badge-success badge-no-dot">Đã quét</span>`
                  : `<span class="badge badge-primary badge-no-dot">Còn hiệu lực</span>`
                }
              </div>
              <div class="text-xs text-secondary mt-1">
                ${g.scanned
                  ? `Quét lúc <strong>${g.time}</strong> • Thiết bị: <code>${g.device}</code>`
                  : `Chưa ghi nhận lượt quét tại điểm kiểm soát này.`
                }
              </div>
              ${!g.scanned && (ticket.status === 'UNUSED' || ticket.status === 'USED') ? `
                <button class="btn btn-sm btn-soft mt-2" onclick="QrModule.simulateScan('${ticket.qrCode}', ${idx})">
                  Mô phỏng quét qua cổng này
                </button>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `,
      `
        <button class="btn btn-outline" onclick="Utils.toast('Đã gửi lại E-Ticket tới ${ticket.customerEmail}')">Gửi lại Email</button>
        <button class="btn btn-dark" onclick="QrModule.downloadPdf('${ticket.qrCode}')">Xuất PDF E-Ticket</button>
      `
    );
  },

  simulateScan(qrCode, gateIdx) {
    const ticket = MockData.qrTickets.find(t => t.qrCode === qrCode);
    if (!ticket) return;
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 8);
    ticket.gates[gateIdx].scanned = true;
    ticket.gates[gateIdx].time = timeStr;
    ticket.gates[gateIdx].device = 'PDA-GateSim-01';
    ticket.status = 'USED';
    Utils.toast(`Đã ghi nhận quét cổng "${ticket.gates[gateIdx].name}" lúc ${timeStr}`);
    App.renderCurrent();
    this.openDrawer(qrCode);
  },

  downloadPdf(qrCode) {
    Utils.downloadMockFile(
      `ETicket-${qrCode}.txt`,
      `E-TICKET TOURISM ADMIN PORTAL\nQR Code: ${qrCode}\nTrạng thái: Hợp lệ\nVui lòng xuất trình mã này tại cổng soát vé.`
    );
    Utils.toast(`Đang tải xuống E-Ticket PDF cho mã ${qrCode}`);
  }
};
