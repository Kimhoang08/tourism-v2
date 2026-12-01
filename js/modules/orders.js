/* ==========================================================================
   Module 4: Danh sách Đơn hàng & Chi tiết Đơn hàng (Orders)
   ========================================================================== */

const OrdersModule = {
  statusFilter: 'Tất cả',

  render(container, state) {
    const statuses = ['Tất cả', 'Chờ thanh toán (Soft Hold 15p)', 'Đã thanh toán', 'Đã trừ ví', 'Đã hủy'];
    let list = App.filterBySite(MockData.orders);
    if (this.statusFilter !== 'Tất cả') {
      list = list.filter(o => o.status === this.statusFilter);
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.channel.toLowerCase().includes(q) ||
        o.siteName.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Danh sách Đơn hàng</h1>
          <p class="page-subtitle">Quản lý đơn đặt vé từ B2C Web, Đại lý B2B và Quầy vé KDL, theo dõi giữ chỗ mềm & xuất HĐĐT</p>
        </div>
        <button class="btn btn-outline" onclick="Utils.toast('Đã xuất báo cáo danh sách đơn hàng (.CSV)')">Xuất Excel</button>
      </div>

      <div class="card">
        <div class="flex items-center justify-between gap-3 mb-4" style="flex-wrap:wrap;">
          <div class="segmented-control">
            ${statuses.map(st => `
              <button class="seg-btn ${this.statusFilter === st ? 'active' : ''}" onclick="OrdersModule.setFilter('${st}')">${st}</button>
            `).join('')}
          </div>
          <div class="text-sm text-muted">Tổng: <strong>${list.length}</strong> đơn hàng</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mã đơn hàng</th>
                <th>Thời gian tạo</th>
                <th>Khách hàng</th>
                <th>Nhà cung cấp / Nguồn / Site</th>
                <th>Hạng mục vé</th>
                <th>Trạng thái</th>
                <th class="text-right">Tổng tiền</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `
                <tr><td colspan="7" style="text-align:center;padding:36px;color:#8492A6;">Không có đơn hàng nào phù hợp.</td></tr>
              ` : list.map(o => {
                const badgeCls = o.status.includes('Chờ')
                  ? 'badge-warning'
                  : o.status.includes('Hủy') || o.status.includes('hủy')
                    ? 'badge-danger'
                    : 'badge-success';
                return `
                  <tr style="cursor:pointer;" onclick="OrdersModule.openDetail('${o.id}')">
                    <td><span class="code-chip">${o.id}</span></td>
                    <td class="text-sm text-secondary">${o.createdAt}</td>
                    <td>
                      <div class="font-semibold">${o.customer}</div>
                      <div class="text-xs text-muted">${o.phone}</div>
                    </td>
                    <td>
                      <div class="font-semibold text-sm">${o.channel}</div>
                      <div class="text-xs text-muted">${o.siteName}</div>
                    </td>
                    <td>
                      ${o.items.map(i => `<div class="text-sm">${i.name} <strong>×${i.qty}</strong></div>`).join('')}
                    </td>
                    <td><span class="badge ${badgeCls}">${o.status}</span></td>
                    <td class="text-right font-bold">${Utils.formatVND(o.total)}</td>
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

  openDetail(orderId) {
    const o = MockData.orders.find(ord => ord.id === orderId);
    if (!o) return;

    const badgeCls = o.status.includes('Chờ')
      ? 'badge-warning'
      : o.status.includes('hủy')
        ? 'badge-danger'
        : 'badge-success';

    App.openModal(
      `Chi tiết Đơn hàng — ${o.id}`,
      `
        <div class="form-grid mb-4" style="background:#F4F6F8;padding:16px;border-radius:14px;">
          <div>
            <div class="text-xs text-muted">Khách hàng / Đơn vị</div>
            <div class="font-bold mt-1">${o.customer}</div>
            <div class="text-xs text-secondary">${o.phone} • ${o.email}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Kênh bán & Khu du lịch</div>
            <div class="font-bold mt-1">${o.channel} — ${o.siteName}</div>
            <div class="text-xs text-secondary">Thanh toán: ${o.paymentMethod}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Thời gian tạo</div>
            <div class="font-semibold text-sm mt-1">${o.createdAt}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Trạng thái đơn hàng</div>
            <div class="mt-1"><span class="badge ${badgeCls}">${o.status}</span></div>
          </div>
        </div>

        <div class="font-bold text-sm mb-2">Danh sách vé chi tiết</div>
        <div class="table-wrap mb-4" style="border:1px solid #EAECEF;border-radius:12px;">
          <table>
            <thead>
              <tr>
                <th>Mã SKU</th>
                <th>Hạng mục vé</th>
                <th class="text-right">SL</th>
                <th class="text-right">Đơn giá</th>
                <th class="text-right">Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              ${o.items.map(i => `
                <tr>
                  <td><span class="code-chip">${i.skuId}</span></td>
                  <td class="font-semibold text-sm">${i.name}</td>
                  <td class="text-right">${i.qty}</td>
                  <td class="text-right">${Utils.formatVND(i.unitPrice)}</td>
                  <td class="text-right font-bold">${Utils.formatVND(i.qty * i.unitPrice)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="flex items-center justify-between mb-4" style="padding:12px 16px;background:#FAFBFD;border-radius:12px;border:1px solid #EAECEF;">
          <span class="font-semibold">Tổng thanh toán</span>
          <span style="font-size:18px;font-weight:700;">${Utils.formatVND(o.total)}</span>
        </div>

        <div class="font-bold text-sm mb-2">Mã QR đã phát hành (${o.qrCodes.length})</div>
        ${o.qrCodes.length > 0 ? `
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${o.qrCodes.map(code => `
              <button class="btn btn-sm btn-soft" onclick="App.closeModal(); QrModule.openDrawer('${code}')">
                ${code} → Xem lịch sử cổng
              </button>
            `).join('')}
          </div>
        ` : `<p class="text-sm text-muted">Chưa sinh mã QR do đơn hàng đang ở trạng thái chờ thanh toán (Soft Hold 15 phút).</p>`}
      `,
      `
        <button class="btn btn-outline" onclick="App.closeModal()">Đóng</button>
        <button class="btn btn-dark" onclick="OrdersModule.triggerInvoice('${o.id}')">Xuất HĐĐT</button>
      `
    );
  },

  triggerInvoice(orderId) {
    App.closeModal();
    const existing = MockData.einvoices.find(inv => inv.orderId === orderId);
    if (existing) {
      App.navigate('einvoice');
      Utils.toast(`Đã chuyển sang quản lý HĐĐT cho đơn ${orderId}`);
    } else {
      const o = MockData.orders.find(ord => ord.id === orderId);
      if (o) {
        const preTax = Math.round(o.total / 1.08);
        const vat = o.total - preTax;
        MockData.einvoices.unshift({
          id: 'INV-' + Math.floor(100 + Math.random() * 900),
          orderId: o.id,
          siteId: o.siteId,
          taxCode: '0316' + Math.floor(100000 + Math.random() * 900000),
          companyName: o.customer,
          email: o.email,
          preTax,
          vat,
          total: o.total,
          status: 'Chưa xuất',
          invoiceNo: '—',
          symbol: '1C26TKL',
          issuedAt: null
        });
      }
      App.navigate('einvoice');
      Utils.toast(`Đã tạo yêu cầu xuất HĐĐT cho đơn ${orderId}`);
    }
  }
};
