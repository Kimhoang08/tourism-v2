/* ==========================================================================
   Module 5: Quản lý Hóa đơn điện tử (E-Invoice)
   ========================================================================== */

const EInvoiceModule = {
  statusFilter: 'Tất cả',

  render(container, state) {
    const statuses = ['Tất cả', 'Chưa xuất', 'Đã phát hành', 'Đã hủy/Điều chỉnh'];
    let list = App.filterBySite(MockData.einvoices);
    if (this.statusFilter !== 'Tất cả') {
      list = list.filter(i => i.status === this.statusFilter);
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(i =>
        i.orderId.toLowerCase().includes(q) ||
        i.taxCode.toLowerCase().includes(q) ||
        i.companyName.toLowerCase().includes(q) ||
        i.invoiceNo.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Quản lý Hóa đơn điện tử (HĐĐT)</h1>
          <p class="page-subtitle">Phát hành hóa đơn VAT tự động theo đơn hàng, tải tệp PDF/XML chuẩn Tổng cục Thuế</p>
        </div>
        <button class="btn btn-dark" onclick="EInvoiceModule.issueAllPending()">Phát hành tất cả chờ xuất</button>
      </div>

      <div class="card">
        <div class="flex items-center justify-between gap-3 mb-4" style="flex-wrap:wrap;">
          <div class="segmented-control">
            ${statuses.map(st => `
              <button class="seg-btn ${this.statusFilter === st ? 'active' : ''}" onclick="EInvoiceModule.setFilter('${st}')">${st}</button>
            `).join('')}
          </div>
          <div class="text-sm text-muted">Hiển thị <strong>${list.length}</strong> hóa đơn</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Đơn hàng liên kết</th>
                <th>MST / Đơn vị mua hàng</th>
                <th>Email nhận HĐ</th>
                <th class="text-right">Trước thuế / VAT</th>
                <th class="text-right">Tổng thanh toán</th>
                <th>Số HĐ & Ký hiệu</th>
                <th>Trạng thái</th>
                <th class="text-right">Thao tác nhanh</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `
                <tr><td colspan="8" style="text-align:center;padding:36px;color:#8492A6;">Không có hóa đơn điện tử nào khớp bộ lọc.</td></tr>
              ` : list.map(inv => {
                const badgeCls = inv.status === 'Đã phát hành'
                  ? 'badge-success'
                  : inv.status === 'Chưa xuất'
                    ? 'badge-warning'
                    : 'badge-danger';
                return `
                  <tr>
                    <td>
                      <button class="btn btn-sm btn-soft" onclick="OrdersModule.openDetail('${inv.orderId}')">${inv.orderId}</button>
                    </td>
                    <td>
                      <div class="font-semibold text-sm">${inv.companyName}</div>
                      <div class="text-xs text-muted mt-1">MST: <strong>${inv.taxCode}</strong></div>
                    </td>
                    <td class="text-sm text-secondary">${inv.email}</td>
                    <td class="text-right text-sm">
                      <div>${Utils.formatVND(inv.preTax)}</div>
                      <div class="text-xs text-muted">VAT: ${Utils.formatVND(inv.vat)}</div>
                    </td>
                    <td class="text-right font-bold">${Utils.formatVND(inv.total)}</td>
                    <td>
                      <div class="font-semibold text-sm">${inv.invoiceNo}</div>
                      <div class="text-xs text-muted">${inv.symbol}</div>
                    </td>
                    <td><span class="badge ${badgeCls}">${inv.status}</span></td>
                    <td class="text-right">
                      <div class="flex gap-2" style="justify-content:flex-end;">
                        ${inv.status === 'Chưa xuất' ? `
                          <button class="btn btn-sm btn-dark" onclick="EInvoiceModule.issueInvoice('${inv.id}')">Phát hành ngay</button>
                        ` : `
                          <button class="btn btn-sm btn-outline" onclick="EInvoiceModule.downloadInvoice('${inv.id}')">Tải PDF/XML</button>
                          <button class="btn btn-sm btn-soft" onclick="Utils.toast('Đã gửi lại HĐĐT số ${inv.invoiceNo} tới ${inv.email}')">Gửi Email</button>
                        `}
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

  issueInvoice(invId) {
    const inv = MockData.einvoices.find(i => i.id === invId);
    if (!inv) return;
    inv.status = 'Đã phát hành';
    inv.invoiceNo = '0000' + Math.floor(4822 + Math.random() * 1000);
    inv.issuedAt = '01/12/2026 ' + new Date().toTimeString().slice(0, 5);
    Utils.toast(`Đã phát hành HĐĐT số ${inv.invoiceNo} (${inv.symbol}) thành công!`);
    App.renderCurrent();
  },

  issueAllPending() {
    let count = 0;
    MockData.einvoices.forEach(inv => {
      if (inv.status === 'Chưa xuất') {
        inv.status = 'Đã phát hành';
        inv.invoiceNo = '0000' + Math.floor(4822 + Math.random() * 1000);
        inv.issuedAt = '01/12/2026 ' + new Date().toTimeString().slice(0, 5);
        count++;
      }
    });
    if (count > 0) {
      Utils.toast(`Đã phát hành đồng loạt ${count} hóa đơn điện tử!`);
      App.renderCurrent();
    } else {
      Utils.toast('Không có hóa đơn nào đang chờ xuất.', 'info');
    }
  },

  downloadInvoice(invId) {
    const inv = MockData.einvoices.find(i => i.id === invId);
    if (!inv) return;
    Utils.downloadMockFile(
      `HDDT-${inv.symbol}-${inv.invoiceNo}.xml`,
      `<EInvoice><Symbol>${inv.symbol}</Symbol><No>${inv.invoiceNo}</No><TaxCode>${inv.taxCode}</TaxCode><Total>${inv.total}</Total></EInvoice>`,
      'application/xml'
    );
    Utils.toast(`Đã tải xuống bộ tệp PDF/XML cho hóa đơn ${inv.invoiceNo}`);
  }
};
