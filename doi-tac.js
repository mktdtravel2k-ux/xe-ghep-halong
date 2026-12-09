/* ==========================================================================
   HALONG CONNECT TECH ECOSYSTEM (/doi-tac) - INTERACTIVE & MOTION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const THEME_KEY = 'hc-tech.theme';

  // 1. SCROLL LASER PROGRESS BAR, STICKY HEADER & BACK TO TOP
  const progressBar = document.getElementById('tech-progress-bar');
  const siteHeader = document.getElementById('site-header');
  const backTopBtn = document.getElementById('tech-back-top');

  const updateScrollEffects = () => {
    const y = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 16);
    if (backTopBtn) backTopBtn.classList.toggle('visible', y > 450);
    if (progressBar) {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, (y / total) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. THEME SWITCHER (LIGHT PORCELAIN #FAFAFC ⇄ DARK OBSIDIAN #0D0F14)
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  function syncThemeUI() {
    const isDark = root.dataset.theme === 'dark';
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Giao diện Sáng' : 'Giao diện Tối';
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
      syncThemeUI();
    });
  }
  syncThemeUI();

  // 3. SCROLL REVEAL CHOREOGRAPHY
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.getAttribute('data-delay')) || 0;
          setTimeout(() => entry.target.classList.add('revealed'), delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  // 4. CURSOR-TRACKING RADIAL SPOTLIGHT ON BENTO CARDS
  document.querySelectorAll('.bento-spotlight').forEach(card => {
    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // 5. MOBILE NAVIGATION DRAWER
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-drawer-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
    mobileDrawerLinks.forEach(link => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // 6. PRODUCT 01: INTERACTIVE ROOM SWITCHER & LIVE TRIP SIMULATOR
  const ROOM_DATA = {
    limited: {
      tripsCount: 148,
      pointsNum: 116.5,
      rate: '98,6%',
      review: '02 lịch',
      rows: [
        {
          time: '14:22',
          excerpt: 'Bao 5c Khuất Duy Tiến → Bãi Cháy 15h · 1.100k',
          sub: 'Hạ Long ↔ Hà Nội · Giao: Tuấn Hùng ➔ Nhận: Minh Đức',
          pts: '±2,00 đ',
          status: 'done',
          statusText: '● Đã chốt'
        },
        {
          time: '14:18',
          excerpt: 'Ghép 1 khách Giếng Đáy đi Cầu Giấy · 450k',
          sub: 'Hạ Long ↔ Hà Nội · Giao: Hoàng Nam ➔ Nhận: Quốc Bảo',
          pts: '±0,50 đ',
          status: 'done',
          statusText: '● Đã chốt'
        },
        {
          time: '14:09',
          excerpt: 'Bao xe 7 chỗ Nội Bài về Tuần Châu · 1.200k',
          sub: 'Hạ Long ↔ Hà Nội · Giao: Thành Công ➔ Nhận: Văn Hải',
          pts: '±2,00 đ',
          status: 'done',
          statusText: '● Đã chốt'
        }
      ]
    },
    vip: {
      tripsCount: 112,
      pointsNum: 94.25,
      rate: '99,1%',
      review: '01 lịch',
      rows: [
        {
          time: '14:25',
          excerpt: 'Bao 7c Cẩm Phả → Sân bay Nội Bài 16h · 1.300k',
          sub: 'Cẩm Phả ↔ Nội Bài · Giao: Quang Huy ➔ Nhận: Đình Tùng',
          pts: '±1,50 đ',
          status: 'done',
          statusText: '● Đã chốt'
        },
        {
          time: '14:11',
          excerpt: 'Ghép 2 khách Hòn Gai đi Hoàn Kiếm · 800k',
          sub: 'Hạ Long ↔ Hà Nội · Giao: Anh Khoa ➔ Nhận: Tiến Đạt',
          pts: '±1,00 đ',
          status: 'done',
          statusText: '● Đã chốt'
        },
        {
          time: '13:58',
          excerpt: 'Gửi kiện hàng Bãi Cháy → Hải Phòng · 300k',
          sub: 'Hạ Long ↔ Hải Phòng · Giao: Đức Anh ➔ Nhận: Trọng Nghĩa',
          pts: '±0,50 đ',
          status: 'done',
          statusText: '● Đã chốt'
        }
      ]
    },
    luxury: {
      tripsCount: 86,
      pointsNum: 78.75,
      rate: '97,8%',
      review: '03 lịch',
      rows: [
        {
          time: '14:20',
          excerpt: 'Xe VF9 đón khách Vinpearl Hạ Long về Tây Hồ · 1.200k',
          sub: 'Hạ Long ↔ Hà Nội · Giao: Thanh Sơn ➔ Nhận: Mạnh Cường',
          pts: '±2,00 đ',
          status: 'done',
          statusText: '● Đã chốt'
        },
        {
          time: '14:04',
          excerpt: 'Lịch ngoại tuyến Vân Đồn đi Bắc Ninh · 1.450k',
          sub: 'Ngoại tuyến tỉnh · Đề xuất AI: ±2,00đ · Chờ kế toán xác nhận',
          pts: '±2,00 đ',
          status: 'review',
          statusText: '● Kế toán duyệt'
        },
        {
          time: '13:47',
          excerpt: 'Ghép 1 ghế Mỹ Đình về Uông Bí · 400k',
          sub: 'Hà Nội ↔ Uông Bí · Giao: Hữu Phước ➔ Nhận: Xuân Trường',
          pts: '±0,50 đ',
          status: 'done',
          statusText: '● Đã chốt'
        }
      ]
    }
  };

  const SIMULATED_NEW_TRIPS = [
    {
      excerpt: 'Bao xe 5 chỗ Vinhomes Hạ Long → Mỹ Đình · 1.100k',
      sub: 'Hạ Long ↔ Hà Nội · Giao: Gia Bảo ➔ Nhận: Hoàng Việt',
      pts: '±2,00 đ',
      deltaPts: 2.0
    },
    {
      excerpt: 'Ghép 2 khách Bãi Cháy → Cầu Giấy 16h30 · 800k',
      sub: 'Hạ Long ↔ Hà Nội · Giao: Minh Khôi ➔ Nhận: Đức Thịnh',
      pts: '±1,00 đ',
      deltaPts: 1.0
    },
    {
      excerpt: 'Bao 7 chỗ Sảnh T1 Nội Bài về Hòn Gai · 1.250k',
      sub: 'Hạ Long ↔ Hà Nội · Giao: Trung Kiên ➔ Nhận: Quang Minh',
      pts: '±2,00 đ',
      deltaPts: 2.0
    },
    {
      excerpt: 'Ghép 1 ghế Thanh Xuân về Cẩm Phả · 500k',
      sub: 'Cẩm Phả ↔ Hà Nội · Giao: Tuấn Kiệt ➔ Nhận: Hải Đăng',
      pts: '±0,50 đ',
      deltaPts: 0.5
    }
  ];

  let activeRoomKey = 'limited';
  let simCounter = 0;

  const roomTabs = document.querySelectorAll('.room-tab');
  const kpiTrips = document.getElementById('ws-kpi-trips');
  const kpiPoints = document.getElementById('ws-kpi-points');
  const kpiRate = document.getElementById('ws-kpi-rate');
  const kpiReview = document.getElementById('ws-kpi-review');
  const kpiCardTrips = document.getElementById('kpi-card-trips');
  const kpiCardPoints = document.getElementById('kpi-card-points');
  const ledgerBody = document.getElementById('ws-ledger-body');
  const btnSimulateTrip = document.getElementById('btn-simulate-trip');

  const formatVNPoints = num => num.toFixed(2).replace('.', ',') + ' đ';

  function renderRoomLedger(key, highlightFirst = false) {
    const data = ROOM_DATA[key];
    if (!data) return;

    if (kpiTrips) kpiTrips.textContent = `${data.tripsCount} chuyến`;
    if (kpiPoints) kpiPoints.textContent = formatVNPoints(data.pointsNum);
    if (kpiRate) kpiRate.textContent = data.rate;
    if (kpiReview) kpiReview.textContent = data.review;

    if (ledgerBody) {
      ledgerBody.innerHTML = data.rows.slice(0, 4).map((r, idx) => `
        <tr class="${highlightFirst && idx === 0 ? 'row-fresh-arrival' : ''}">
          <td>${r.time}</td>
          <td>
            <span class="msg-excerpt">${r.excerpt}</span>
            <span class="msg-sub">${r.sub}</span>
          </td>
          <td><span class="point-badge">${r.pts}</span></td>
          <td><span class="status-chip ${r.status}">${r.statusText}</span></td>
        </tr>
      `).join('');
    }
  }

  roomTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.room;
      if (!ROOM_DATA[key]) return;
      activeRoomKey = key;

      roomTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderRoomLedger(key, true);
    });
  });

  function triggerLiveTripSimulation() {
    const room = ROOM_DATA[activeRoomKey];
    if (!room) return;
    const sample = SIMULATED_NEW_TRIPS[simCounter % SIMULATED_NEW_TRIPS.length];
    simCounter++;

    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const timeLabel = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    room.tripsCount += 1;
    room.pointsNum += sample.deltaPts;
    room.rows.unshift({
      time: timeLabel,
      excerpt: sample.excerpt,
      sub: sample.sub,
      pts: sample.pts,
      status: 'done',
      statusText: '● Vừa chốt'
    });

    renderRoomLedger(activeRoomKey, true);

    [kpiCardTrips, kpiCardPoints].forEach(el => {
      if (!el) return;
      el.classList.add('kpi-flash');
      setTimeout(() => el.classList.remove('kpi-flash'), 650);
    });
  }

  if (btnSimulateTrip) {
    btnSimulateTrip.addEventListener('click', triggerLiveTripSimulation);
  }

  // 7. PRODUCT 01: INTERACTIVE BAREM CALCULATOR WITH POP FEEDBACK
  const BAREM_CATALOG = {
    'hl-hn': [
      { label: 'Ghép 1 ghế tiêu chuẩn · 450.000đ', pts: '+0,50 / −0,50 đ', note: 'Khung vé ghép 1 khách (450K–500K) tuyến Hạ Long ↔ Hà Nội = 0,50 điểm.' },
      { label: 'Ghép 2 ghế đồng hành · 800.000đ', pts: '+1,00 / −1,00 đ', note: 'Khung ghép 2 khách (800K) tuyến Hạ Long ↔ Hà Nội = 1,00 điểm.' },
      { label: 'Bao xe riêng 5 chỗ · 1.100.000đ', pts: '+2,00 / −2,00 đ', note: 'Áp dụng khung Bao xe 5 chỗ tuyến Hạ Long ↔ Hà Nội. Cộng người giao, cân đối người nhận tức thì.' },
      { label: 'Bao xe riêng 7 chỗ · 1.200.000đ', pts: '+2,00 / −2,00 đ', note: 'Áp dụng khung Bao xe 7 chỗ tuyến Hạ Long ↔ Hà Nội theo barem chuẩn của Room.' }
    ],
    'hl-hp': [
      { label: 'Ghép 1 khách nội thành · 250.000đ', pts: '+0,50 / −0,50 đ', note: 'Tuyến Hạ Long ↔ Hải Phòng mốc 250K–300K tính 0,50 điểm PASS.' },
      { label: 'Ghép 2 khách · 500.000đ', pts: '+0,75 / −0,75 đ', note: 'Tuyến Hạ Long ↔ Hải Phòng mốc 500K tính chính xác bước điểm lẻ 0,75 điểm.' },
      { label: 'Bao xe 5 chỗ · 700.000đ', pts: '+1,00 / −1,00 đ', note: 'Bao xe riêng 5 chỗ tuyến Hạ Long ↔ Hải Phòng ghi nhận 1,00 điểm.' },
      { label: 'Bao xe 7 chỗ · 900.000đ', pts: '+1,50 / −1,50 đ', note: 'Bao xe 7 chỗ rộng rãi tuyến Hạ Long ↔ Hải Phòng ghi nhận 1,50 điểm.' }
    ],
    'cp-nb': [
      { label: 'Ghép 1 ghế sân bay · 500.000đ', pts: '+0,50 / −0,50 đ', note: 'Ghép lẻ tuyến Cẩm Phả ↔ Hà Nội – Nội Bài mốc 500K = 0,50 điểm.' },
      { label: 'Ghép 2 ghế sân bay · 900.000đ', pts: '+1,00 / −1,00 đ', note: 'Ghép đôi tuyến Cẩm Phả ↔ Hà Nội – Nội Bài mốc 900K = 1,00 điểm.' },
      { label: 'Bao xe 5 chỗ đi Nội Bài · 1.200.000đ', pts: '+1,50 / −1,50 đ', note: 'Bao xe 5 chỗ đón trả tận sảnh Nội Bài ↔ Cẩm Phả = 1,50 điểm.' },
      { label: 'Bao xe 2 chiều khứ hồi · 2.300.000đ', pts: '+2,00 / −2,00 đ', note: 'Lịch khứ hồi 2 chiều Cẩm Phả ↔ Nội Bài ghi nhận 2,00 điểm.' }
    ],
    'goods': [
      { label: 'Gửi bưu phẩm nhỏ · 100.000đ', pts: '0,00 đ (Free)', note: 'Đơn gửi đồ 100K hỗ trợ anh em tiện chuyến (Free 0 điểm theo quy chế Room).' },
      { label: 'Gửi kiện hàng vừa · 200.000đ', pts: '+0,25 / −0,25 đ', note: 'Khung hàng hóa 150K–249K tính tròn 0,25 điểm.' },
      { label: 'Gửi hàng nhanh · 350.000đ', pts: '+0,50 / −0,50 đ', note: 'Khung hàng hóa 250K–399K tính 0,50 điểm.' },
      { label: 'Lịch tỉnh ngoại tuyến · 1.350.000đ', pts: '+2,00 / −2,00 đ', note: 'Khung lịch tỉnh ngoại tuyến 1.100K–1.499K áp tự động 2,00 điểm.' }
    ]
  };

  const calcRoute = document.getElementById('calc-route');
  const calcTier = document.getElementById('calc-tier');
  const calcOutput = document.getElementById('calc-output');
  const calcNote = document.getElementById('calc-note');
  const calcResultBox = document.getElementById('calc-result-box');

  function populateTiers(routeKey, defaultIdx = 0) {
    const items = BAREM_CATALOG[routeKey] || BAREM_CATALOG['hl-hn'];
    if (!calcTier) return;
    calcTier.innerHTML = items.map((item, idx) =>
      `<option value="${idx}" ${idx === defaultIdx ? 'selected' : ''}>${item.label}</option>`
    ).join('');
    updateCalcOutput();
  }

  function updateCalcOutput() {
    if (!calcRoute || !calcTier) return;
    const items = BAREM_CATALOG[calcRoute.value] || BAREM_CATALOG['hl-hn'];
    const chosen = items[Number(calcTier.value)] || items[0];
    if (calcOutput) calcOutput.textContent = chosen.pts;
    if (calcNote) calcNote.textContent = chosen.note;
    if (calcResultBox) {
      calcResultBox.classList.add('pop');
      setTimeout(() => calcResultBox.classList.remove('pop'), 260);
    }
  }

  if (calcRoute && calcTier) {
    calcRoute.addEventListener('change', () => populateTiers(calcRoute.value, 0));
    calcTier.addEventListener('change', updateCalcOutput);
  }

  // 8. PRODUCT 02: 3D INTERACTIVE iPHONE TILT, ROUTE PRESETS & VOICE PREVIEW
  const iphoneStage = document.getElementById('iphone-3d-stage');
  const iphoneMockup = document.getElementById('iphone-mockup');

  if (iphoneStage && iphoneMockup) {
    iphoneStage.addEventListener('pointermove', e => {
      if (window.innerWidth < 900) return;
      const rect = iphoneStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = nx * 12;
      const rotX = -ny * 10;
      iphoneMockup.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      iphoneMockup.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      iphoneMockup.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });

    iphoneStage.addEventListener('pointerleave', () => {
      iphoneMockup.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  const IOS_PRESETS = {
    'hn-hl': {
      ms: '11.4 ms',
      route: 'Hà Nội ⇄ Hạ Long',
      time: '06:00 – 20:30',
      fare: '≥ 450.000đ / ≥ 1.100.000đ',
      title: 'Bao xe 5 chỗ Thanh Xuân → Bãi Cháy',
      detail: 'Đón 15:30 hôm nay · Cước 1.100.000đ · Cao tốc 5B',
      speech: 'Có lịch phù hợp mới: Bao xe 5 chỗ từ Thanh Xuân đi Bãi Cháy lúc 15 giờ 30, cước 1 triệu 100 nghìn đồng.'
    },
    'noibai': {
      ms: '9.8 ms',
      route: 'Nội Bài ⇄ Hạ Long · Cẩm Phả',
      time: '04:30 – 23:00',
      fare: '≥ 500.000đ / ≥ 1.200.000đ',
      title: 'Đón sảnh T2 Nội Bài về Hòn Gai',
      detail: 'Hạ cánh 17:15 · Bao xe riêng · Cước 1.250.000đ',
      speech: 'Có lịch sân bay mới: Bao xe đón sảnh T2 Nội Bài về Hòn Gai lúc 17 giờ 15, cước 1 triệu 250 nghìn đồng.'
    },
    'vip7': {
      ms: '12.1 ms',
      route: 'Quảng Ninh ⇄ Hà Nội (SUV 7 Chỗ)',
      time: '07:00 – 19:00',
      fare: '≥ 1.200.000đ (Xe riêng)',
      title: 'Bao xe 7 chỗ Tuần Châu → Hồ Tây',
      detail: 'Khởi hành 09:00 sáng mai · Gia đình 5 người · 1.200.000đ',
      speech: 'Có lịch xe 7 chỗ mới: Đón gia đình tại Tuần Châu đi Hồ Tây 9 giờ sáng mai, cước 1 triệu 200 nghìn đồng.'
    }
  };

  let currentSpeechText = IOS_PRESETS['hn-hl'].speech;
  const iosPresetBtns = document.querySelectorAll('.ios-preset-btn');
  const iosMsBadge = document.getElementById('ios-ms-badge');
  const iosFilterRoute = document.getElementById('ios-filter-route');
  const iosFilterTime = document.getElementById('ios-filter-time');
  const iosFilterFare = document.getElementById('ios-filter-fare');
  const iosMatchLatency = document.getElementById('ios-match-latency');
  const iosMatchTitle = document.getElementById('ios-match-title');
  const iosMatchDetail = document.getElementById('ios-match-detail');
  const iosMatchCard = document.getElementById('ios-match-card');
  const dynamicIsland = document.getElementById('dynamic-island');
  const voiceWaveBars = document.getElementById('voice-wave-bars');
  const btnVoicePreview = document.getElementById('btn-voice-preview');
  const iosVoiceStatus = document.getElementById('ios-voice-status');

  iosPresetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = IOS_PRESETS[btn.dataset.iosPreset];
      if (!preset) return;

      iosPresetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (iosMsBadge) iosMsBadge.textContent = preset.ms;
      if (iosFilterRoute) iosFilterRoute.textContent = preset.route;
      if (iosFilterTime) iosFilterTime.textContent = preset.time;
      if (iosFilterFare) iosFilterFare.textContent = preset.fare;
      if (iosMatchLatency) iosMatchLatency.textContent = `Phản hồi ${preset.ms}`;
      if (iosMatchTitle) iosMatchTitle.textContent = preset.title;
      if (iosMatchDetail) iosMatchDetail.textContent = preset.detail;
      currentSpeechText = preset.speech;

      if (dynamicIsland) {
        dynamicIsland.classList.add('island-ping');
        setTimeout(() => dynamicIsland.classList.remove('island-ping'), 420);
      }
      if (iosMatchCard) {
        iosMatchCard.classList.remove('ios-spring');
        void iosMatchCard.offsetWidth;
        iosMatchCard.classList.add('ios-spring');
      }
    });
  });

  if (btnVoicePreview) {
    btnVoicePreview.addEventListener('click', () => {
      if (iosVoiceStatus) {
        iosVoiceStatus.innerHTML = '<i class="fa-solid fa-volume-high"></i> Đang phát giọng đọc tiếng Việt...';
      }
      if (voiceWaveBars) voiceWaveBars.classList.add('speaking');
      btnVoicePreview.textContent = 'Đang đọc...';

      const resetVoiceUI = () => {
        if (iosVoiceStatus) {
          iosVoiceStatus.innerHTML = '<i class="fa-solid fa-volume-high"></i> Đọc lịch qua Bluetooth xe';
        }
        if (voiceWaveBars) voiceWaveBars.classList.remove('speaking');
        btnVoicePreview.textContent = 'Nghe thử';
      };

      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(currentSpeechText);
          utter.lang = 'vi-VN';
          utter.rate = 1.05;
          utter.onend = resetVoiceUI;
          utter.onerror = resetVoiceUI;
          window.speechSynthesis.speak(utter);
          setTimeout(resetVoiceUI, 6500);
          return;
        } catch {
          // Fallback to visual feedback
        }
      }
      setTimeout(resetVoiceUI, 2600);
    });
  }

  // 9. PRICING BILLING CYCLE TOGGLE (MONTHLY ⇄ QUARTERLY -20%)
  const billingBtns = document.querySelectorAll('.billing-btn');
  const proPriceAmount = document.getElementById('pro-price-amount');
  const proPriceUnit = document.getElementById('pro-price-unit');
  const proPriceNote = document.getElementById('pro-price-note');

  billingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      billingBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (proPriceAmount) {
        proPriceAmount.classList.add('price-flip');
        setTimeout(() => proPriceAmount.classList.remove('price-flip'), 240);
      }

      if (btn.dataset.billing === 'quarterly') {
        if (proPriceAmount) proPriceAmount.textContent = '239.000đ';
        if (proPriceUnit) proPriceUnit.textContent = '/ tháng (Gói Quý)';
        if (proPriceNote) proPriceNote.textContent = 'Thanh toán 3 tháng 717.000đ (tiết kiệm 180.000đ) — chỉ ~8.000đ/ngày vận hành.';
      } else {
        if (proPriceAmount) proPriceAmount.textContent = '299.000đ';
        if (proPriceUnit) proPriceUnit.textContent = '/ tháng';
        if (proPriceNote) proPriceNote.textContent = 'Chỉ tương đương ~10.000đ/ngày — không ràng buộc hợp đồng dài hạn, gia hạn linh hoạt.';
      }
    });
  });

  // 10. MODALS: REGISTRATION & INTERACTIVE DEMO TOUR
  const modalRegister = document.getElementById('modal-register');
  const modalDemo = document.getElementById('modal-demo');
  const leadProductSelect = document.getElementById('lead-product');
  const registerFormContainer = document.getElementById('register-form-container');
  const registerSuccessBox = document.getElementById('register-success-box');
  const partnerLeadForm = document.getElementById('partner-lead-form');
  const registerSuccessSummary = document.getElementById('register-success-summary');

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [modalRegister, modalDemo].forEach(m => m && m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const target = trigger.dataset.openModal;
      const preset = trigger.dataset.preset;

      if (target === 'demo') {
        openModal(modalDemo);
      } else if (target === 'register') {
        if (registerFormContainer) registerFormContainer.style.display = 'block';
        if (registerSuccessBox) registerSuccessBox.classList.remove('visible');
        if (leadProductSelect && preset) {
          leadProductSelect.value = preset;
        }
        openModal(modalRegister);
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  [modalRegister, modalDemo].forEach(backdrop => {
    if (!backdrop) return;
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllModals();
  });

  const demoToRegisterBtn = document.getElementById('demo-to-register-btn');
  if (demoToRegisterBtn) {
    demoToRegisterBtn.addEventListener('click', () => {
      closeAllModals();
      if (registerFormContainer) registerFormContainer.style.display = 'block';
      if (registerSuccessBox) registerSuccessBox.classList.remove('visible');
      if (leadProductSelect) leadProductSelect.value = 'ke-toan-ai';
      openModal(modalRegister);
    });
  }

  const demoTabBtns = document.querySelectorAll('.demo-tab-btn');
  const demoPanes = {
    step1: document.getElementById('demo-step1'),
    step2: document.getElementById('demo-step2'),
    step3: document.getElementById('demo-step3')
  };

  demoTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      demoTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      Object.values(demoPanes).forEach(p => p && p.classList.remove('active'));
      const activePane = demoPanes[btn.dataset.demoTab];
      if (activePane) activePane.classList.add('active');
    });
  });

  if (partnerLeadForm) {
    partnerLeadForm.addEventListener('submit', e => {
      e.preventDefault();
      const productText = leadProductSelect.options[leadProductSelect.selectedIndex]?.text || '';
      const nameVal = document.getElementById('lead-name')?.value.trim() || '';
      const phoneVal = document.getElementById('lead-phone')?.value.trim() || '';
      const noteVal = document.getElementById('lead-note')?.value.trim() || '';

      const GOOGLE_SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyRr01m0RpgLXwIavEqUe0z9z8BmZ0DlZDvWMJzabIjzX9Du0xnF6jOegHC3_40NGOj6w/exec';
      if (GOOGLE_SHEET_WEB_APP_URL) {
        const now = new Date();
        const pad = n => String(n).padStart(2, '0');
        const dateStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
        const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

        const payload = new URLSearchParams();
        payload.append('date', dateStr);
        payload.append('time', timeStr);
        payload.append('pickup', 'ĐỐI TÁC TECH');
        payload.append('dropoff', noteVal || 'Tư vấn triển khai');
        payload.append('type', productText);
        payload.append('name', nameVal);
        payload.append('phone', phoneVal);
        payload.append('price', 'Liên hệ');

        fetch(GOOGLE_SHEET_WEB_APP_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString()
        }).catch(() => {});
      }

      if (registerFormContainer) registerFormContainer.style.display = 'none';
      if (registerSuccessSummary) {
        registerSuccessSummary.textContent = `Cảm ơn ${nameVal} (${phoneVal}). Yêu cầu "${productText}" đã được ghi nhận — kỹ thuật viên HaLong Connect sẽ liên hệ hỗ trợ bạn ngay.`;
      }
      if (registerSuccessBox) registerSuccessBox.classList.add('visible');
      partnerLeadForm.reset();
    });
  }
});
