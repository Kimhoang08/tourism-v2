/* ==========================================================================
   Main Application Router & Shell Controller
   ========================================================================== */

const App = {
  state: {
    currentModule: 'sku', // Default to SKU Management (Core Module)
    selectedSite: 'all',
    searchQuery: '',
    sidebarCollapsed: false
  },

  init() {
    this.renderSiteSelector();
    this.renderWaitlistPopover();
    this.bindEvents();
    this.navigate('sku');
  },

  bindEvents() {
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.state.searchQuery = e.target.value.trim();
        this.renderCurrent();
      });
    }

    const siteSelect = document.getElementById('site-select');
    if (siteSelect) {
      siteSelect.addEventListener('change', (e) => {
        this.state.selectedSite = e.target.value;
        const siteName = MockData.sites.find(s => s.id === this.state.selectedSite)?.name || '';
        Utils.toast(`Đã chuyển bộ lọc sang: ${siteName}`, 'info');
        this.renderCurrent();
      });
    }

    const collapseBtn = document.getElementById('btn-collapse-sidebar');
    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
        document.getElementById('sidebar').classList.toggle('collapsed', this.state.sidebarCollapsed);
      });
    }

    const notifBtn = document.getElementById('btn-waitlist-alerts');
    const popover = document.getElementById('waitlist-popover');
    if (notifBtn && popover) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        popover.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (!popover.contains(e.target) && e.target !== notifBtn) {
          popover.classList.remove('open');
        }
      });
    }

    // Close modal/drawer on backdrop click
    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') this.closeModal();
    });
    document.getElementById('drawer-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'drawer-backdrop') this.closeDrawer();
    });
  },

  renderSiteSelector() {
    const select = document.getElementById('site-select');
    if (!select) return;
    select.innerHTML = MockData.sites.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  },

  renderWaitlistPopover() {
    const body = document.getElementById('waitlist-popover-body');
    if (!body) return;
    body.innerHTML = MockData.waitlistAlerts.map(a => `
      <div class="alert-item">
        <span style="width:9px;height:9px;border-radius:50%;margin-top:5px;flex-shrink:0;background:${a.type === 'waitlist' ? '#EF4444' : a.type === 'quota' ? '#F59E0B' : '#0FC9AA'}"></span>
        <div>
          <div class="font-semibold text-sm">${a.skuName}</div>
          <div class="text-xs text-muted">${a.siteName} • ${a.time}</div>
          <div class="text-xs text-secondary mt-1">${a.detail}</div>
        </div>
      </div>
    `).join('');
  },

  filterBySite(items) {
    if (this.state.selectedSite === 'all') return items;
    return items.filter(item => item.siteId === this.state.selectedSite);
  },

  navigate(moduleName, opts = {}) {
    this.state.currentModule = moduleName;
    if (moduleName === 'sku') {
      if (opts.openForm) {
        SkuModule.openForm();
        return;
      } else {
        SkuModule.viewMode = 'list';
      }
    }

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.module === moduleName);
    });

    this.renderCurrent();
  },

  renderCurrent() {
    const container = document.getElementById('main-content');
    if (!container) return;

    switch (this.state.currentModule) {
      case 'dashboard':
        DashboardModule.render(container, this.state);
        break;
      case 'sku':
        SkuModule.render(container, this.state);
        break;
      case 'qr':
        QrModule.render(container, this.state);
        break;
      case 'orders':
        OrdersModule.render(container, this.state);
        break;
      case 'einvoice':
        EInvoiceModule.render(container, this.state);
        break;
    }
  },

  openModal(title, bodyHtml, footerHtml = '') {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-footer').innerHTML = footerHtml;
    document.getElementById('modal-backdrop').classList.add('open');
  },

  closeModal() {
    document.getElementById('modal-backdrop').classList.remove('open');
  },

  openDrawer(title, bodyHtml, footerHtml = '') {
    document.getElementById('drawer-title').textContent = title;
    document.getElementById('drawer-body').innerHTML = bodyHtml;
    document.getElementById('drawer-footer').innerHTML = footerHtml;
    document.getElementById('drawer-backdrop').classList.add('open');
  },

  closeDrawer() {
    document.getElementById('drawer-backdrop').classList.remove('open');
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
