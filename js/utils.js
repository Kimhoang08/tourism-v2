/* ==========================================================================
   Utility Helpers: Currency, Toast, Deterministic SVG QR Generator
   ========================================================================== */

const Utils = {
  formatVND(amount) {
    if (amount === null || amount === undefined) return '0 ₫';
    return new Intl.NumberFormat('vi-VN').format(amount) + ' ₫';
  },

  formatNumber(num) {
    return new Intl.NumberFormat('vi-VN').format(num || 0);
  },

  toast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const dotColor = type === 'success' ? '#0FC9AA' : type === 'warning' ? '#F59E0B' : '#8CB8D2';
    el.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${dotColor};flex-shrink:0"></span><span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  },

  /**
   * Generates a crisp, realistic deterministic SVG QR code for a given code string
   */
  generateQRSVG(code, size = 160) {
    const grid = 21;
    let hash = 0;
    for (let i = 0; i < code.length; i++) {
      hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
    }

    const isFinder = (r, c) => {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= grid - 7;
      const inBL = r >= grid - 7 && c < 7;
      return inTL || inTR || inBL;
    };

    const finderCell = (r, c) => {
      const lr = r >= grid - 7 ? r - (grid - 7) : r;
      const lc = c >= grid - 7 ? c - (grid - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };

    let rects = '';
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        let filled = false;
        if (isFinder(r, c)) {
          filled = finderCell(r, c);
        } else {
          const seed = (hash ^ (r * 37 + c * 17 + r * c * 13)) >>> 0;
          filled = (seed % 100) < 48;
        }
        if (filled) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" rx="0.15" fill="#020202"/>`;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-1 -1 ${grid + 2} ${grid + 2}" style="background:#fff;border-radius:12px;border:1px solid #EAECEF;">${rects}</svg>`;
  },

  downloadMockFile(filename, content, mime = 'text/plain') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
};
