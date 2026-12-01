/* ==========================================================================
   Module 1: Tổng quan & Điều hành (Dashboard)
   ========================================================================== */

const DashboardModule = {
  render(container, state) {
    const skus = App.filterBySite(MockData.skus);
    const orders = App.filterBySite(MockData.orders);
    const qrs = App.filterBySite(MockData.qrTickets);

    const totalRevenue = orders
      .filter(o => o.status !== 'Đã hủy')
      .reduce((sum, o) => sum + o.total, 0);
    const totalQuota = skus.reduce((sum, s) => sum + s.quotaTotal, 0);
    const totalSold = skus.reduce((sum, s) => sum + s.quotaSold, 0);
    const occupancy = totalQuota ? Math.round((totalSold / totalQuota) * 100) : 0;
    const scannedCount = qrs.filter(q => q.status === 'USED').length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Tổng quan & Điều hành</h1>
          <p class="page-subtitle">Giám sát công suất khu du lịch, doanh thu bán vé và luồng soát cổng thời gian thực</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline" onclick="App.navigate('qr')">Soát vé & Mã QR</button>
          <button class="btn btn-dark" onclick="App.navigate('sku', { openForm: true })">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Tạo SKU mới
          </button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label"><span>Doanh thu hôm nay</span><span class="badge badge-success badge-no-dot">+14.2%</span></div>
          <div class="kpi-value">${Utils.formatVND(totalRevenue)}</div>
          <div class="kpi-trend trend-muted">${orders.length} đơn hàng qua 3 kênh bán</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Vé đã bán / Tổng Quota</span><span class="badge badge-primary badge-no-dot">${occupancy}% lấp đầy</span></div>
          <div class="kpi-value">${Utils.formatNumber(totalSold)} <span style="font-size:15px;color:#8492A6;font-weight:500">/ ${Utils.formatNumber(totalQuota)}</span></div>
          <div class="kpi-trend trend-up">Tỷ lệ lấp đầy ổn định</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Lượt qua cổng (Check-in)</span><span class="badge badge-success badge-no-dot">Live</span></div>
          <div class="kpi-value">${scannedCount} / ${qrs.length}</div>
          <div class="kpi-trend trend-muted">Cập nhật từ PDA & Turnstile</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Cảnh báo Waitlist & Flash Sale</span><span class="badge badge-warning badge-no-dot">${MockData.waitlistAlerts.length} cảnh báo</span></div>
          <div class="kpi-value">26 khách</div>
          <div class="kpi-trend trend-warn">Đang trong hàng chờ giữ chỗ 15p</div>
        </div>
      </div>

      <div class="form-grid" style="grid-template-columns: 1.5fr 1fr; align-items: start;">
        <div class="card">
          <div class="card-header">
            <div class="card-title">Công suất Quota theo SKU nổi bật</div>
            <button class="btn btn-sm btn-soft" onclick="App.navigate('sku')">Xem tất cả SKU</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sản phẩm / SKU</th>
                  <th>Khu du lịch</th>
                  <th>Tỷ lệ lấp đầy</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                ${skus.map(s => {
                  const pct = Math.round((s.quotaSold / s.quotaTotal) * 100);
                  const fillColor = pct >= 95 ? '#EF4444' : pct >= 80 ? '#F59E0B' : '#0FC9AA';
                  const badgeCls = pct >= 100 ? 'badge-danger' : pct >= 85 ? 'badge-warning' : 'badge-success';
                  return `
                    <tr>
                      <td>
                        <div class="font-semibold">${s.name}</div>
                        <div class="text-xs text-muted mt-1">${s.id} • ${s.category}</div>
                      </td>
                      <td class="text-sm text-secondary">${s.siteName}</td>
                      <td>
                        <div class="progress-wrap">
                          <div class="progress-meta">
                            <span>${s.quotaSold}/${s.quotaTotal}</span>
                            <span style="color:${fillColor}">${pct}%</span>
                          </div>
                          <div class="progress-track">
                            <div class="progress-fill" style="width:${Math.min(pct,100)}%;background:${fillColor}"></div>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge ${badgeCls}">${s.status}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">Cảnh báo Điều hành & Waitlist</div>
            <span class="badge badge-warning">Tự động</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${MockData.waitlistAlerts.map(a => `
              <div style="padding:14px;border-radius:12px;background:#F4F6F8;border:1px solid #EAECEF;">
                <div class="flex items-center justify-between mb-1">
                  <span class="font-semibold text-sm">${a.skuName}</span>
                  <span class="text-xs text-muted">${a.time}</span>
                </div>
                <div class="text-xs text-secondary mb-2">${a.siteName}</div>
                <div class="text-xs" style="color:#020202;">${a.detail}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }
};
