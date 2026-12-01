/* ==========================================================================
   Mock Data — Vietnamese Tourism & Ticketing Operations
   ========================================================================== */

const MockData = {
  sites: [
    { id: 'all', name: 'Tất cả Khu du lịch' },
    { id: 'nui-ba', name: 'KDL Núi Bà Đen' },
    { id: 'hon-thom', name: 'Tổ hợp Biển & Cáp treo Hòn Thơm' },
    { id: 'dino-safari', name: 'Công viên Khủng Long & Safari' }
  ],

  gates: [
    { id: 'gate-main', name: 'Cổng chính (Main Gate)', siteId: 'nui-ba' },
    { id: 'gate-cable', name: 'Ga Cáp treo Vân Sơn', siteId: 'nui-ba' },
    { id: 'gate-buffet', name: 'Nhà hàng Buffet Năm Châu', siteId: 'nui-ba' },
    { id: 'gate-water', name: 'Công viên nước Aquatopia', siteId: 'hon-thom' },
    { id: 'gate-show', name: 'Khán đài Show Kiss of The Sea', siteId: 'hon-thom' },
    { id: 'gate-safari', name: 'Cổng Safari & Wonder Hill', siteId: 'dino-safari' }
  ],

  skus: [
    {
      id: 'SKU-NB-CB01',
      name: 'Combo Cáp treo Vân Sơn + Buffet Trưa (Người lớn)',
      siteId: 'nui-ba',
      siteName: 'KDL Núi Bà Đen',
      category: 'Combo',
      audience: 'Người lớn',
      validityType: 'Fixed Date',
      validityDetail: 'Cuối tuần (T6 - CN)',
      entryRule: '1 lượt (Single Entry)',
      listPrice: 650000,
      netPrice: 520000,
      commission: 12,
      quotaTotal: 800,
      quotaSold: 642,
      status: 'Đang mở bán',
      hasTimeSlot: true,
      timeSlots: [
        { start: '08:00', end: '09:00', maxCapacity: 250 },
        { start: '09:00', end: '10:00', maxCapacity: 300 },
        { start: '10:00', end: '11:30', maxCapacity: 250 }
      ],
      channels: { pos: 30, b2b: 45, b2c: 25 },
      cutoffTime: '07:30',
      autoRelease: true,
      gates: ['Cổng chính (Main Gate)', 'Ga Cáp treo Vân Sơn', 'Nhà hàng Buffet Năm Châu'],
      waitlistEnabled: true,
      flashSaleEnabled: true,
      flashSaleMinutes: 60,
      flashSaleThreshold: 20
    },
    {
      id: 'SKU-HT-VE02',
      name: 'Vé Cáp treo Hòn Thơm 2 chiều + Công viên nước',
      siteId: 'hon-thom',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      category: 'Sản phẩm lẻ',
      audience: 'Người lớn',
      validityType: 'Open Date',
      validityDetail: '01/12/2026 – 31/12/2026',
      entryRule: '1 lượt (Single Entry)',
      listPrice: 600000,
      netPrice: 480000,
      commission: 10,
      quotaTotal: 1200,
      quotaSold: 810,
      status: 'Đang mở bán',
      hasTimeSlot: false,
      timeSlots: [],
      channels: { pos: 25, b2b: 50, b2c: 25 },
      cutoffTime: '08:00',
      autoRelease: true,
      gates: ['Cổng chính (Main Gate)', 'Công viên nước Aquatopia'],
      waitlistEnabled: false,
      flashSaleEnabled: true,
      flashSaleMinutes: 45,
      flashSaleThreshold: 25
    },
    {
      id: 'SKU-HT-SH03',
      name: 'Show diễn Kiss of The Sea — Hạng Khán đài VIP',
      siteId: 'hon-thom',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      category: 'Sức chứa/Show',
      audience: 'Chung',
      validityType: 'Fixed Date',
      validityDetail: 'Tất cả các ngày (21:00)',
      entryRule: '1 lượt (Single Entry)',
      listPrice: 1000000,
      netPrice: 820000,
      commission: 15,
      quotaTotal: 300,
      quotaSold: 288,
      status: 'Sắp hết quota',
      hasTimeSlot: true,
      timeSlots: [
        { start: '20:30', end: '21:30', maxCapacity: 300 }
      ],
      channels: { pos: 20, b2b: 40, b2c: 40 },
      cutoffTime: '19:30',
      autoRelease: true,
      gates: ['Khán đài Show Kiss of The Sea'],
      waitlistEnabled: true,
      flashSaleEnabled: false,
      flashSaleMinutes: 30,
      flashSaleThreshold: 20
    },
    {
      id: 'SKU-DS-CB04',
      name: 'Combo 5 Công viên: Dino Park + Safari + Wonder Hill',
      siteId: 'dino-safari',
      siteName: 'Công viên Khủng Long & Safari',
      category: 'Combo',
      audience: 'Người lớn',
      validityType: 'Fixed Date',
      validityDetail: 'Đầu tuần (T2 - T5)',
      entryRule: 'Nhiều lượt (Multi-entry)',
      listPrice: 550000,
      netPrice: 410000,
      commission: 14,
      quotaTotal: 500,
      quotaSold: 325,
      status: 'Đang mở bán',
      hasTimeSlot: false,
      timeSlots: [],
      channels: { pos: 35, b2b: 45, b2c: 20 },
      cutoffTime: '08:30',
      autoRelease: true,
      gates: ['Cổng chính (Main Gate)', 'Cổng Safari & Wonder Hill'],
      waitlistEnabled: true,
      flashSaleEnabled: true,
      flashSaleMinutes: 90,
      flashSaleThreshold: 20
    },
    {
      id: 'SKU-NB-LT05',
      name: 'Trải nghiệm Đón Bình Minh Đỉnh Vân Sơn (Giới hạn 50 khách)',
      siteId: 'nui-ba',
      siteName: 'KDL Núi Bà Đen',
      category: 'Trải nghiệm giới hạn',
      audience: 'Chung',
      validityType: 'Fixed Date',
      validityDetail: 'Cuối tuần (T6 - CN)',
      entryRule: '1 lượt (Single Entry)',
      listPrice: 950000,
      netPrice: 800000,
      commission: 8,
      quotaTotal: 50,
      quotaSold: 50,
      status: 'Hết vé (Waitlist)',
      hasTimeSlot: true,
      timeSlots: [
        { start: '05:00', end: '06:30', maxCapacity: 50 }
      ],
      channels: { pos: 10, b2b: 30, b2c: 60 },
      cutoffTime: '20:00',
      autoRelease: false,
      gates: ['Cổng chính (Main Gate)', 'Ga Cáp treo Vân Sơn'],
      waitlistEnabled: true,
      flashSaleEnabled: false,
      flashSaleMinutes: 60,
      flashSaleThreshold: 20
    }
  ],

  qrTickets: [
    {
      qrCode: 'QR-NB26-884101',
      orderId: 'ORD-20261201-0092',
      skuId: 'SKU-NB-CB01',
      skuName: 'Combo Cáp treo Vân Sơn + Buffet Trưa (Người lớn)',
      siteId: 'nui-ba',
      issueRule: 'Vé lẻ 1-1',
      status: 'USED',
      customerName: 'Nguyễn Minh Quân',
      customerEmail: 'minhquan.nguyen@gmail.com',
      validDate: '01/12/2026',
      gates: [
        { name: 'Cổng chính (Main Gate)', scanned: true, time: '08:14:22', device: 'PDA-Gate01-NB' },
        { name: 'Ga Cáp treo Vân Sơn', scanned: true, time: '08:26:05', device: 'Turnstile-VS04' },
        { name: 'Nhà hàng Buffet Năm Châu', scanned: false, time: null, device: null }
      ]
    },
    {
      qrCode: 'QR-HT26-441920',
      orderId: 'ORD-20261201-0091',
      skuId: 'SKU-HT-VE02',
      skuName: 'Vé Cáp treo Hòn Thơm 2 chiều + Công viên nước',
      siteId: 'hon-thom',
      issueRule: 'Vé lẻ 1-1',
      status: 'UNUSED',
      customerName: 'Trần Thị Lan Anh',
      customerEmail: 'lananh.travel@saigontourist.vn',
      validDate: '01/12/2026 – 31/12/2026',
      gates: [
        { name: 'Cổng chính (Main Gate)', scanned: false, time: null, device: null },
        { name: 'Công viên nước Aquatopia', scanned: false, time: null, device: null }
      ]
    },
    {
      qrCode: 'QR-HT26-773105',
      orderId: 'ORD-20261201-0089',
      skuId: 'SKU-HT-SH03',
      skuName: 'Show diễn Kiss of The Sea — Hạng Khán đài VIP',
      siteId: 'hon-thom',
      issueRule: 'Vé lẻ 1-1',
      status: 'UNUSED',
      customerName: 'Lê Hoàng Nam',
      customerEmail: 'nam.lehoang@fpt.com.vn',
      validDate: '01/12/2026 (20:30)',
      gates: [
        { name: 'Khán đài Show Kiss of The Sea', scanned: false, time: null, device: null }
      ]
    },
    {
      qrCode: 'QR-DS26-119042',
      orderId: 'ORD-20261201-0087',
      skuId: 'SKU-DS-CB04',
      skuName: 'Combo 5 Công viên: Dino Park + Safari + Wonder Hill',
      siteId: 'dino-safari',
      issueRule: 'Vé lẻ 1-1',
      status: 'USED',
      customerName: 'Phạm Gia Bảo',
      customerEmail: 'giabao.pham@yahoo.com',
      validDate: '01/12/2026',
      gates: [
        { name: 'Cổng chính (Main Gate)', scanned: true, time: '09:05:11', device: 'PDA-DS02' },
        { name: 'Cổng Safari & Wonder Hill', scanned: true, time: '09:42:50', device: 'Turnstile-SF01' }
      ]
    },
    {
      qrCode: 'QR-NB26-552019',
      orderId: 'ORD-20261130-0814',
      skuId: 'SKU-NB-LT05',
      skuName: 'Trải nghiệm Đón Bình Minh Đỉnh Vân Sơn',
      siteId: 'nui-ba',
      issueRule: 'Vé lẻ 1-1',
      status: 'EXPIRED',
      customerName: 'Võ Thanh Tùng',
      customerEmail: 'tung.vo@gmail.com',
      validDate: '30/11/2026 (05:00)',
      gates: [
        { name: 'Cổng chính (Main Gate)', scanned: false, time: null, device: null },
        { name: 'Ga Cáp treo Vân Sơn', scanned: false, time: null, device: null }
      ]
    },
    {
      qrCode: 'QR-HT26-309188',
      orderId: 'ORD-20261130-0802',
      skuId: 'SKU-HT-VE02',
      skuName: 'Vé Cáp treo Hòn Thơm 2 chiều + Công viên nước',
      siteId: 'hon-thom',
      issueRule: 'Vé lẻ 1-1',
      status: 'CANCELLED',
      customerName: 'Đặng Thu Hà',
      customerEmail: 'thuha.dang@vietravel.com',
      validDate: '30/11/2026',
      gates: [
        { name: 'Cổng chính (Main Gate)', scanned: false, time: null, device: null },
        { name: 'Công viên nước Aquatopia', scanned: false, time: null, device: null }
      ]
    }
  ],

  orders: [
    {
      id: 'ORD-20261201-0092',
      createdAt: '01/12/2026 07:45',
      customer: 'Nguyễn Minh Quân',
      phone: '0908 441 290',
      email: 'minhquan.nguyen@gmail.com',
      channel: 'B2C Web',
      siteId: 'nui-ba',
      siteName: 'KDL Núi Bà Đen',
      items: [
        { skuId: 'SKU-NB-CB01', name: 'Combo Cáp treo Vân Sơn + Buffet Trưa (NL)', qty: 2, unitPrice: 650000 }
      ],
      status: 'Đã thanh toán',
      paymentMethod: 'VNPay QR',
      total: 1300000,
      qrCodes: ['QR-NB26-884101']
    },
    {
      id: 'ORD-20261201-0091',
      createdAt: '01/12/2026 08:12',
      customer: 'Công ty Lữ hành SaigonTourist',
      phone: '028 3827 9279',
      email: 'lananh.travel@saigontourist.vn',
      channel: 'Đại lý B2B',
      siteId: 'hon-thom',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      items: [
        { skuId: 'SKU-HT-VE02', name: 'Vé Cáp treo Hòn Thơm 2 chiều + CV Nước', qty: 15, unitPrice: 480000 }
      ],
      status: 'Đã trừ ví',
      paymentMethod: 'Ví Đại lý B2B (Credit)',
      total: 7200000,
      qrCodes: ['QR-HT26-441920']
    },
    {
      id: 'ORD-20261201-0090',
      createdAt: '01/12/2026 09:50',
      customer: 'Lê Hoàng Nam',
      phone: '0913 778 512',
      email: 'nam.lehoang@fpt.com.vn',
      channel: 'B2C Web',
      siteId: 'hon-thom',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      items: [
        { skuId: 'SKU-HT-SH03', name: 'Show diễn Kiss of The Sea — Hạng VIP', qty: 4, unitPrice: 1000000 }
      ],
      status: 'Chờ thanh toán (Soft Hold 15p)',
      paymentMethod: 'Chuyển khoản VietQR',
      total: 4000000,
      qrCodes: []
    },
    {
      id: 'ORD-20261201-0087',
      createdAt: '01/12/2026 08:55',
      customer: 'Phạm Gia Bảo',
      phone: '0989 112 304',
      email: 'giabao.pham@yahoo.com',
      channel: 'Quầy vé KDL',
      siteId: 'dino-safari',
      siteName: 'Công viên Khủng Long & Safari',
      items: [
        { skuId: 'SKU-DS-CB04', name: 'Combo 5 Công viên: Dino + Safari + Wonder Hill', qty: 3, unitPrice: 550000 }
      ],
      status: 'Đã thanh toán',
      paymentMethod: 'POS Quẹt thẻ',
      total: 1650000,
      qrCodes: ['QR-DS26-119042']
    },
    {
      id: 'ORD-20261130-0802',
      createdAt: '30/11/2026 16:20',
      customer: 'Đặng Thu Hà (Vietravel)',
      phone: '0903 654 119',
      email: 'thuha.dang@vietravel.com',
      channel: 'Đại lý B2B',
      siteId: 'hon-thom',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      items: [
        { skuId: 'SKU-HT-VE02', name: 'Vé Cáp treo Hòn Thơm 2 chiều + CV Nước', qty: 10, unitPrice: 480000 }
      ],
      status: 'Đã hủy',
      paymentMethod: 'Hoàn ví B2B',
      total: 4800000,
      qrCodes: ['QR-HT26-309188']
    }
  ],

  einvoices: [
    {
      id: 'INV-001',
      orderId: 'ORD-20261201-0091',
      siteId: 'hon-thom',
      taxCode: '0300465937',
      companyName: 'Tổng Công ty Du lịch Sài Gòn - TNHH MTV',
      email: 'ketoan@saigontourist.vn',
      preTax: 6666667,
      vat: 533333,
      total: 7200000,
      status: 'Đã phát hành',
      invoiceNo: '00004821',
      symbol: '1C26THT',
      issuedAt: '01/12/2026 08:15'
    },
    {
      id: 'INV-002',
      orderId: 'ORD-20261201-0092',
      siteId: 'nui-ba',
      taxCode: '0109283746',
      companyName: 'Công ty TNHH Công nghệ Minh Quân',
      email: 'minhquan.nguyen@gmail.com',
      preTax: 1203704,
      vat: 96296,
      total: 1300000,
      status: 'Chưa xuất',
      invoiceNo: '—',
      symbol: '1C26TNB',
      issuedAt: null
    },
    {
      id: 'INV-003',
      orderId: 'ORD-20261201-0087',
      siteId: 'dino-safari',
      taxCode: '0314889201',
      companyName: 'Công ty CP Sự kiện Gia Bảo',
      email: 'giabao.pham@yahoo.com',
      preTax: 1527778,
      vat: 122222,
      total: 1650000,
      status: 'Chưa xuất',
      invoiceNo: '—',
      symbol: '1C26TDS',
      issuedAt: null
    },
    {
      id: 'INV-004',
      orderId: 'ORD-20261130-0802',
      siteId: 'hon-thom',
      taxCode: '0300465999',
      companyName: 'Công ty CP Du lịch và Tiếp thị GTVT Việt Nam (Vietravel)',
      email: 'thuha.dang@vietravel.com',
      preTax: 4444444,
      vat: 355556,
      total: 4800000,
      status: 'Đã hủy/Điều chỉnh',
      invoiceNo: '00004795',
      symbol: '1C26THT',
      issuedAt: '30/11/2026 16:30'
    }
  ],

  waitlistAlerts: [
    {
      id: 'WL-01',
      skuName: 'Trải nghiệm Đón Bình Minh Đỉnh Vân Sơn',
      siteName: 'KDL Núi Bà Đen',
      waitingCount: 14,
      time: '5 phút trước',
      type: 'waitlist',
      detail: 'Quota = 0. Đang giữ chỗ mềm 15 phút cho 2 khách đầu hàng chờ.'
    },
    {
      id: 'WL-02',
      skuName: 'Show diễn Kiss of The Sea — Hạng VIP',
      siteName: 'Tổ hợp Biển & Cáp treo Hòn Thơm',
      waitingCount: 12,
      time: '18 phút trước',
      type: 'quota',
      detail: 'Chỉ còn 12/300 vé (96% lấp đầy). Sắp kích hoạt Waitlist tự động.'
    },
    {
      id: 'WL-03',
      skuName: 'Combo 5 Công viên: Dino Park + Safari',
      siteName: 'Công viên Khủng Long & Safari',
      waitingCount: 0,
      time: '32 phút trước',
      type: 'flash',
      detail: 'Tỷ lệ trống 35% (>20%). Đề xuất mở bán Vé vớt / Flash Sale.'
    }
  ]
};
