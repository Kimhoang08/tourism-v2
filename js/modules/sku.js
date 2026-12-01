/* ==========================================================================
   Module 2: Quản lý SKU & Cấu hình Vé (Core Module)
   2 Views: List View & Detailed 7-Card Create/Edit Form
   ========================================================================== */

const SkuModule = {
  viewMode: 'list', // 'list' | 'form'
  activeCategory: 'Tất cả',
  editingId: null,
  formState: null,

  getDefaultFormState() {
    return {
      id: 'SKU-NB-' + Math.floor(1000 + Math.random() * 9000),
      name: '',
      siteId: 'nui-ba',
      category: 'Combo',
      audience: 'Người lớn',
      validityType: 'Fixed Date', // 'Fixed Date' | 'Open Date'
      fixedPreset: 'Cuối tuần (T6 - CN)',
      openRanges: [
        { start: '2026-12-01', end: '2026-12-31', label: 'Mùa lễ hội Tháng 12' }
      ],
      entryRule: '1 lượt (Single Entry)',
      multiPeriod: 'Theo ngày',
      multiLimit: 3,
      listPrice: 650000,
      netPrice: 520000,
      commission: 12,
      quotaTotal: 500,
      hasTimeSlot: true,
      timeSlots: [
        { start: '08:00', end: '09:00', maxCapacity: 150 },
        { start: '09:00', end: '10:00', maxCapacity: 200 },
        { start: '10:00', end: '11:00', maxCapacity: 150 }
      ],
      channels: { pos: 30, b2b: 45, b2c: 25 },
      cutoffTime: '07:30',
      autoRelease: true,
      gates: ['Cổng chính (Main Gate)', 'Ga Cáp treo Vân Sơn', 'Nhà hàng Buffet Năm Châu'],
      waitlistEnabled: true,
      flashSaleEnabled: true,
      flashSaleMinutes: 60,
      flashSaleThreshold: 20
    };
  },

  openForm(skuId = null) {
    this.editingId = skuId;
    if (skuId) {
      const found = MockData.skus.find(s => s.id === skuId);
      if (found) {
        this.formState = JSON.parse(JSON.stringify({
          ...this.getDefaultFormState(),
          ...found,
          fixedPreset: found.validityDetail || 'Cuối tuần (T6 - CN)',
          openRanges: [{ start: '2026-12-01', end: '2026-12-31', label: found.validityDetail || 'Giai đoạn 1' }]
        }));
      }
    } else {
      this.formState = this.getDefaultFormState();
    }
    this.viewMode = 'form';
    App.renderCurrent();
  },

  backToList() {
    this.viewMode = 'list';
    this.editingId = null;
    App.renderCurrent();
  },

  render(container, state) {
    if (this.viewMode === 'form') {
      this.renderForm(container);
    } else {
      this.renderList(container, state);
    }
  },

  renderList(container, state) {
    const categories = ['Tất cả', 'Sản phẩm lẻ', 'Combo', 'Sức chứa/Show', 'Trải nghiệm giới hạn'];
    let skus = App.filterBySite(MockData.skus);
    if (this.activeCategory !== 'Tất cả') {
      skus = skus.filter(s => s.category === this.activeCategory);
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      skus = skus.filter(s =>
        s.id.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.siteName.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Quản lý SKU & Cấu hình Vé</h1>
          <p class="page-subtitle">Thiết lập sản phẩm vé, quy tắc hiệu lực, khung giờ sức chứa và phân bổ quota đa kênh</p>
        </div>
        <button class="btn btn-dark" onclick="SkuModule.openForm()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Tạo SKU mới
        </button>
      </div>

      <div class="card">
        <div class="flex items-center justify-between gap-3 mb-4" style="flex-wrap:wrap;">
          <div class="segmented-control">
            ${categories.map(cat => {
              const count = cat === 'Tất cả'
                ? App.filterBySite(MockData.skus).length
                : App.filterBySite(MockData.skus).filter(s => s.category === cat).length;
              return `
                <button class="seg-btn ${this.activeCategory === cat ? 'active' : ''}" onclick="SkuModule.setCategory('${cat}')">
                  ${cat} <span class="seg-count">${count}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="text-sm text-muted">Hiển thị <strong>${skus.length}</strong> SKU</div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mã SKU</th>
                <th>Tên vé & Phân loại</th>
                <th>KDL áp dụng</th>
                <th>Loại hiệu lực</th>
                <th>Quota hôm nay</th>
                <th>Giá niêm yết / Net</th>
                <th>Trạng thái</th>
                <th class="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${skus.length === 0 ? `
                <tr><td colspan="8" style="text-align:center;padding:36px;color:#8492A6;">Không tìm thấy SKU phù hợp với bộ lọc hiện tại.</td></tr>
              ` : skus.map(s => {
                const pct = s.quotaTotal ? Math.round((s.quotaSold / s.quotaTotal) * 100) : 0;
                const fillColor = pct >= 95 ? '#EF4444' : pct >= 80 ? '#F59E0B' : '#0FC9AA';
                const statusBadge = s.status.includes('Hết')
                  ? 'badge-danger'
                  : s.status.includes('Sắp')
                    ? 'badge-warning'
                    : 'badge-success';
                return `
                  <tr>
                    <td><span class="code-chip">${s.id}</span></td>
                    <td>
                      <div class="font-semibold">${s.name}</div>
                      <div class="text-xs text-muted mt-1">${s.category} • ${s.audience} • ${s.gates.length} cổng</div>
                    </td>
                    <td class="text-sm text-secondary">${s.siteName}</td>
                    <td>
                      <span class="badge ${s.validityType === 'Fixed Date' ? 'badge-primary' : 'badge-neutral'} badge-no-dot">${s.validityType}</span>
                      <div class="text-xs text-muted mt-1">${s.validityDetail}</div>
                    </td>
                    <td>
                      <div class="progress-wrap">
                        <div class="progress-meta">
                          <span>${s.quotaSold} / ${s.quotaTotal}</span>
                          <span style="color:${fillColor}">${pct}%</span>
                        </div>
                        <div class="progress-track">
                          <div class="progress-fill" style="width:${Math.min(pct, 100)}%;background:${fillColor}"></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="font-bold">${Utils.formatVND(s.listPrice)}</div>
                      <div class="text-xs text-muted">Net: ${Utils.formatVND(s.netPrice)}</div>
                    </td>
                    <td><span class="badge ${statusBadge}">${s.status}</span></td>
                    <td class="text-right">
                      <button class="btn btn-sm btn-outline" onclick="SkuModule.openForm('${s.id}')">Cấu hình</button>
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

  renderForm(container) {
    const f = this.formState;
    const posQuota = Math.round((f.quotaTotal * f.channels.pos) / 100);
    const b2bQuota = Math.round((f.quotaTotal * f.channels.b2b) / 100);
    const b2cQuota = Math.max(0, f.quotaTotal - posQuota - b2bQuota);

    container.innerHTML = `
      <div class="page-header">
        <div class="flex items-center gap-3">
          <button class="btn btn-outline btn-sm" onclick="SkuModule.backToList()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            Quay lại
          </button>
          <div>
            <h1 class="page-title">${this.editingId ? 'Chỉnh sửa cấu hình SKU' : 'Tạo & Cấu hình SKU mới'}</h1>
            <p class="page-subtitle">Cấu hình chi tiết quy tắc hiệu lực, khung giờ sức chứa, phân bổ kênh và cổng soát vé</p>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline" onclick="SkuModule.backToList()">Hủy bỏ</button>
          <button class="btn btn-dark" onclick="SkuModule.saveForm()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Lưu cấu hình
          </button>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px;padding-bottom:40px;">

        <!-- CARD 1: Thông tin định danh & Phân loại -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">1</span> Thông tin định danh & Phân loại</div>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Mã SKU (Tự sinh hoặc nhập tay)</label>
              <div class="input-with-btn">
                <input type="text" value="${f.id}" oninput="SkuModule.updateField('id', this.value)" placeholder="VD: SKU-NB-CB01" />
                <button type="button" class="btn btn-soft" onclick="SkuModule.autoGenerateCode()">Tự sinh mã</button>
              </div>
            </div>
            <div class="field">
              <label>Tên vé hiển thị *</label>
              <input type="text" value="${f.name}" oninput="SkuModule.updateField('name', this.value)" placeholder="VD: Combo Cáp treo Vân Sơn + Buffet Trưa" />
            </div>
            <div class="field">
              <label>Khu du lịch (Site áp dụng)</label>
              <select onchange="SkuModule.updateField('siteId', this.value)">
                ${MockData.sites.filter(s => s.id !== 'all').map(s => `
                  <option value="${s.id}" ${f.siteId === s.id ? 'selected' : ''}>${s.name}</option>
                `).join('')}
              </select>
            </div>
            <div class="form-grid" style="gap:12px;">
              <div class="field">
                <label>Nhóm sản phẩm</label>
                <select onchange="SkuModule.updateField('category', this.value)">
                  ${['Sản phẩm lẻ', 'Combo', 'Sức chứa/Show', 'Trải nghiệm giới hạn'].map(c => `
                    <option value="${c}" ${f.category === c ? 'selected' : ''}>${c}</option>
                  `).join('')}
                </select>
              </div>
              <div class="field">
                <label>Đối tượng áp dụng</label>
                <select onchange="SkuModule.updateField('audience', this.value)">
                  ${['Người lớn', 'Trẻ em', 'Chung'].map(a => `
                    <option value="${a}" ${f.audience === a ? 'selected' : ''}>${a}</option>
                  `).join('')}
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- CARD 2: Quy tắc hiệu lực (Validity Rules) -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">2</span> Quy tắc hiệu lực (Validity Rules)</div>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${f.validityType === 'Fixed Date' ? 'active' : ''}" onclick="SkuModule.setValidityType('Fixed Date')">Theo ngày cố định (Fixed Date)</button>
              <button type="button" class="seg-btn ${f.validityType === 'Open Date' ? 'active' : ''}" onclick="SkuModule.setValidityType('Open Date')">Theo khoảng thời gian (Open Date)</button>
            </div>
          </div>

          ${f.validityType === 'Fixed Date' ? `
            <div>
              <div class="text-xs text-muted mb-2">Chọn nhanh lịch áp dụng trong tuần:</div>
              <div class="segmented-control">
                ${['Đầu tuần (T2 - T5)', 'Cuối tuần (T6 - CN)', 'Tất cả các ngày', 'Ngày Lễ / Tết'].map(preset => `
                  <button type="button" class="seg-btn ${f.fixedPreset === preset ? 'active' : ''}" onclick="SkuModule.setFixedPreset('${preset}')">${preset}</button>
                `).join('')}
              </div>
            </div>
          ` : `
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm text-secondary">Cấu hình nhiều khoảng thời gian hiệu lực (A – B) cho cùng 1 SKU:</span>
                <button type="button" class="btn btn-sm btn-soft" onclick="SkuModule.addOpenRange()">+ Thêm khoảng thời gian</button>
              </div>
              ${f.openRanges.map((r, idx) => `
                <div class="date-range-row">
                  <div class="field">
                    <label>Từ ngày (A)</label>
                    <input type="date" value="${r.start}" onchange="SkuModule.updateOpenRange(${idx}, 'start', this.value)" />
                  </div>
                  <div class="field">
                    <label>Đến ngày (B)</label>
                    <input type="date" value="${r.end}" onchange="SkuModule.updateOpenRange(${idx}, 'end', this.value)" />
                  </div>
                  <div class="field">
                    <label>Ghi chú giai đoạn</label>
                    <input type="text" value="${r.label}" onchange="SkuModule.updateOpenRange(${idx}, 'label', this.value)" placeholder="VD: Mùa cao điểm" />
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" style="height:42px;padding:0;" onclick="SkuModule.removeOpenRange(${idx})" title="Xóa">✕</button>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- CARD 3: Quy tắc lượt quét & Giá -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">3</span> Quy tắc lượt quét & Cấu hình Giá</div>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${f.entryRule.includes('1 lượt') ? 'active' : ''}" onclick="SkuModule.setEntryRule('1 lượt (Single Entry)')">1 lượt (Single Entry)</button>
              <button type="button" class="seg-btn ${f.entryRule.includes('Nhiều lượt') ? 'active' : ''}" onclick="SkuModule.setEntryRule('Nhiều lượt (Multi-entry)')">Nhiều lượt (Multi-entry)</button>
            </div>
          </div>

          ${f.entryRule.includes('Nhiều lượt') ? `
            <div class="form-grid mb-4" style="padding:14px;background:#F4F6F8;border-radius:12px;">
              <div class="field">
                <label>Chu kỳ giới hạn lượt quét</label>
                <select onchange="SkuModule.updateField('multiPeriod', this.value)">
                  ${['Theo ngày', 'Theo tuần', 'Theo tháng'].map(p => `<option value="${p}" ${f.multiPeriod === p ? 'selected' : ''}>${p}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Số lượt quét tối đa / chu kỳ</label>
                <input type="number" min="2" value="${f.multiLimit}" onchange="SkuModule.updateField('multiLimit', Number(this.value))" />
              </div>
            </div>
          ` : ''}

          <div class="form-grid-4">
            <div class="field">
              <label>Giá niêm yết (VNĐ)</label>
              <input type="number" step="10000" value="${f.listPrice}" oninput="SkuModule.updateField('listPrice', Number(this.value))" />
            </div>
            <div class="field">
              <label>Giá Net / Giá vốn (VNĐ)</label>
              <input type="number" step="10000" value="${f.netPrice}" oninput="SkuModule.updateField('netPrice', Number(this.value))" />
            </div>
            <div class="field">
              <label>Hoa hồng Đại lý / CTV (%)</label>
              <input type="number" min="0" max="50" value="${f.commission}" oninput="SkuModule.updateField('commission', Number(this.value))" />
            </div>
            <div class="field">
              <label>Tổng Allotment / ngày (vé)</label>
              <input type="number" min="1" value="${f.quotaTotal}" oninput="SkuModule.updateQuotaTotal(Number(this.value))" />
            </div>
          </div>
        </div>

        <!-- CARD 4: Khung giờ & Sức chứa (Time Slot & Capacity) -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">4</span> Khung giờ & Sức chứa (Time Slot & Capacity)</div>
            <label class="toggle">
              <input type="checkbox" ${f.hasTimeSlot ? 'checked' : ''} onchange="SkuModule.toggleTimeSlot(this.checked)" />
              <span class="toggle-slider"></span>
            </label>
          </div>

          ${f.hasTimeSlot ? `
            <div>
              <div class="flex items-center justify-between mb-3" style="flex-wrap:wrap;gap:8px;">
                <span class="text-sm text-secondary">Thiết lập khung giờ và sức chứa tối đa (Max Capacity) từng khung:</span>
                <div class="flex gap-2">
                  <button type="button" class="btn btn-sm btn-soft" onclick="SkuModule.addBatchTimeSlots()">+ Thêm nhanh khung giờ sáng (08:00–12:00)</button>
                  <button type="button" class="btn btn-sm btn-outline" onclick="SkuModule.addTimeSlot()">+ Thêm 1 khung giờ</button>
                </div>
              </div>
              ${f.timeSlots.map((slot, idx) => `
                <div class="slot-row">
                  <div class="field">
                    <label>Giờ bắt đầu</label>
                    <input type="time" value="${slot.start}" onchange="SkuModule.updateTimeSlot(${idx}, 'start', this.value)" />
                  </div>
                  <div class="field">
                    <label>Giờ kết thúc</label>
                    <input type="time" value="${slot.end}" onchange="SkuModule.updateTimeSlot(${idx}, 'end', this.value)" />
                  </div>
                  <div class="field">
                    <label>Max Capacity</label>
                    <input type="number" min="1" value="${slot.maxCapacity}" onchange="SkuModule.updateTimeSlot(${idx}, 'maxCapacity', Number(this.value))" />
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" style="height:42px;margin-top:20px;padding:0;" onclick="SkuModule.removeTimeSlot(${idx})">✕</button>
                </div>
              `).join('')}
            </div>
          ` : `<p class="text-sm text-muted">Đang tắt quản lý theo khung giờ — Vé có thể sử dụng vào bất kỳ khung giờ nào trong ngày hiệu lực.</p>`}
        </div>

        <!-- CARD 5: Phân bổ Quota theo Kênh & Cut-off Time -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">5</span> Phân bổ Quota theo Kênh & Cut-off Time</div>
            <span class="badge badge-primary badge-no-dot">Tổng quỹ: ${Utils.formatNumber(f.quotaTotal)} vé/ngày</span>
          </div>

          <div class="channel-legend">
            <span><span class="legend-dot" style="background:#020202"></span>Quầy vé KDL: ${f.channels.pos}% (${posQuota} vé)</span>
            <span><span class="legend-dot" style="background:#8CB8D2"></span>Đại lý B2B: ${f.channels.b2b}% (${b2bQuota} vé)</span>
            <span><span class="legend-dot" style="background:#0FC9AA"></span>B2C / CTV: ${f.channels.b2c}% (${b2cQuota} vé)</span>
          </div>

          <div class="quota-stacked-bar">
            <div class="quota-seg-pos" style="width:${f.channels.pos}%"></div>
            <div class="quota-seg-b2b" style="width:${f.channels.b2b}%"></div>
            <div class="quota-seg-b2c" style="width:${f.channels.b2c}%"></div>
          </div>

          <div class="form-grid-3 mb-4">
            <div class="field">
              <label>Quầy vé KDL (%)</label>
              <input type="range" min="0" max="100" value="${f.channels.pos}" oninput="SkuModule.updateChannel('pos', Number(this.value))" />
            </div>
            <div class="field">
              <label>Đại lý B2B (%)</label>
              <input type="range" min="0" max="100" value="${f.channels.b2b}" oninput="SkuModule.updateChannel('b2b', Number(this.value))" />
            </div>
            <div class="field">
              <label>B2C / CTV (Tự động cân bằng)</label>
              <input type="text" value="${f.channels.b2c}% (${b2cQuota} vé)" disabled style="background:#F4F6F8;" />
            </div>
          </div>

          <div class="form-grid" style="align-items:center;">
            <div class="field">
              <label>Giờ chốt sổ phân bổ (Cut-off Time)</label>
              <input type="time" value="${f.cutoffTime}" onchange="SkuModule.updateField('cutoffTime', this.value)" />
            </div>
            <div class="switch-row" style="margin-top:18px;">
              <div>
                <div class="switch-label-title">Tự động thu hồi vé chưa bán (Auto-release)</div>
                <div class="switch-label-desc">Sau giờ Cut-off, trả toàn bộ vé tồn B2B về quỹ chung</div>
              </div>
              <label class="toggle">
                <input type="checkbox" ${f.autoRelease ? 'checked' : ''} onchange="SkuModule.updateField('autoRelease', this.checked)" />
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <!-- CARD 6: Phân quyền Điểm kiểm soát (Multi-zone Gate Mapping) -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">6</span> Phân quyền Điểm kiểm soát (Multi-zone Gate Mapping)</div>
            <span class="badge badge-success">Cơ chế: Trừ lượt độc lập từng cổng</span>
          </div>
          <div class="gate-grid">
            ${MockData.gates.map(g => {
              const checked = f.gates.includes(g.name);
              return `
                <label class="gate-card ${checked ? 'selected' : ''}">
                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="SkuModule.toggleGate('${g.name}')" />
                  <div>
                    <div class="font-semibold text-sm">${g.name}</div>
                    <div class="text-xs text-muted">Trừ lượt độc lập</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- CARD 7: Danh sách chờ & Bán vé vớt giờ chót -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-step-num">7</span> Danh sách chờ & Bán vé vớt giờ chót (Waitlist & Last-minute)</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="switch-row">
              <div>
                <div class="switch-label-title">Tự động chuyển sang Đăng ký chờ (Waitlist) khi Quota = 0</div>
                <div class="switch-label-desc">Áp dụng quy tắc giữ chỗ mềm (Soft Hold) <strong>15 phút</strong> khi có vé hủy hoặc Auto-release</div>
              </div>
              <label class="toggle">
                <input type="checkbox" ${f.waitlistEnabled ? 'checked' : ''} onchange="SkuModule.updateField('waitlistEnabled', this.checked)" />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div class="switch-row" style="flex-direction:column;align-items:stretch;">
              <div class="flex items-center justify-between">
                <div>
                  <div class="switch-label-title">Tự động mở bán vé vớt / Flash Sale giờ chót</div>
                  <div class="switch-label-desc">Kích hoạt tự động khi còn nhiều ghế trống trước giờ mở cửa</div>
                </div>
                <label class="toggle">
                  <input type="checkbox" ${f.flashSaleEnabled ? 'checked' : ''} onchange="SkuModule.toggleFlashSale(this.checked)" />
                  <span class="toggle-slider"></span>
                </label>
              </div>
              ${f.flashSaleEnabled ? `
                <div class="form-grid mt-2" style="padding-top:12px;border-top:1px solid #EAECEF;">
                  <div class="field">
                    <label>Mở bán trước giờ mở cửa (30 – 120 phút)</label>
                    <input type="number" min="30" max="120" value="${f.flashSaleMinutes}" onchange="SkuModule.updateField('flashSaleMinutes', Number(this.value))" />
                  </div>
                  <div class="field">
                    <label>Kích hoạt nếu tỷ lệ trống lớn hơn (%)</label>
                    <input type="number" min="5" max="80" value="${f.flashSaleThreshold}" onchange="SkuModule.updateField('flashSaleThreshold', Number(this.value))" />
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>

      </div>
    `;
  },

  setCategory(cat) {
    this.activeCategory = cat;
    App.renderCurrent();
  },

  updateField(key, val) {
    this.formState[key] = val;
  },

  updateQuotaTotal(val) {
    this.formState.quotaTotal = Math.max(1, val || 1);
    App.renderCurrent();
  },

  autoGenerateCode() {
    const prefix = this.formState.siteId === 'hon-thom' ? 'HT' : this.formState.siteId === 'dino-safari' ? 'DS' : 'NB';
    this.formState.id = `SKU-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    App.renderCurrent();
  },

  setValidityType(type) {
    this.formState.validityType = type;
    App.renderCurrent();
  },

  setFixedPreset(preset) {
    this.formState.fixedPreset = preset;
    App.renderCurrent();
  },

  addOpenRange() {
    this.formState.openRanges.push({ start: '2027-01-01', end: '2027-01-31', label: 'Giai đoạn mới' });
    App.renderCurrent();
  },

  updateOpenRange(idx, key, val) {
    this.formState.openRanges[idx][key] = val;
  },

  removeOpenRange(idx) {
    if (this.formState.openRanges.length > 1) {
      this.formState.openRanges.splice(idx, 1);
      App.renderCurrent();
    }
  },

  setEntryRule(rule) {
    this.formState.entryRule = rule;
    App.renderCurrent();
  },

  toggleTimeSlot(val) {
    this.formState.hasTimeSlot = val;
    App.renderCurrent();
  },

  addTimeSlot() {
    this.formState.timeSlots.push({ start: '13:00', end: '14:00', maxCapacity: 150 });
    App.renderCurrent();
  },

  addBatchTimeSlots() {
    this.formState.timeSlots = [
      { start: '08:00', end: '09:00', maxCapacity: 150 },
      { start: '09:00', end: '10:00', maxCapacity: 200 },
      { start: '10:00', end: '11:00', maxCapacity: 200 },
      { start: '11:00', end: '12:00', maxCapacity: 150 }
    ];
    Utils.toast('Đã thêm nhanh 4 khung giờ buổi sáng (08:00 – 12:00)');
    App.renderCurrent();
  },

  updateTimeSlot(idx, key, val) {
    this.formState.timeSlots[idx][key] = val;
  },

  removeTimeSlot(idx) {
    this.formState.timeSlots.splice(idx, 1);
    App.renderCurrent();
  },

  updateChannel(channel, val) {
    const ch = this.formState.channels;
    if (channel === 'pos') {
      ch.pos = Math.min(val, 100 - ch.b2b);
    } else if (channel === 'b2b') {
      ch.b2b = Math.min(val, 100 - ch.pos);
    }
    ch.b2c = Math.max(0, 100 - ch.pos - ch.b2b);
    App.renderCurrent();
  },

  toggleGate(gateName) {
    const idx = this.formState.gates.indexOf(gateName);
    if (idx > -1) this.formState.gates.splice(idx, 1);
    else this.formState.gates.push(gateName);
    App.renderCurrent();
  },

  toggleFlashSale(val) {
    this.formState.flashSaleEnabled = val;
    App.renderCurrent();
  },

  saveForm() {
    const f = this.formState;
    if (!f.name.trim()) {
      Utils.toast('Vui lòng nhập Tên vé hiển thị trước khi lưu!', 'warning');
      return;
    }
    const siteObj = MockData.sites.find(s => s.id === f.siteId);
    const validityDetail = f.validityType === 'Fixed Date'
      ? f.fixedPreset
      : `${f.openRanges[0]?.start || ''} – ${f.openRanges[0]?.end || ''} (${f.openRanges.length} giai đoạn)`;

    const skuRecord = {
      ...f,
      siteName: siteObj ? siteObj.name : 'KDL Núi Bà Đen',
      validityDetail,
      quotaSold: this.editingId ? (MockData.skus.find(s => s.id === this.editingId)?.quotaSold || 0) : 0,
      status: 'Đang mở bán'
    };

    if (this.editingId) {
      const idx = MockData.skus.findIndex(s => s.id === this.editingId);
      if (idx > -1) MockData.skus[idx] = skuRecord;
      Utils.toast(`Đã cập nhật cấu hình SKU ${skuRecord.id}`);
    } else {
      MockData.skus.unshift(skuRecord);
      Utils.toast(`Đã tạo mới SKU ${skuRecord.id} thành công!`);
    }
    this.backToList();
  }
};
