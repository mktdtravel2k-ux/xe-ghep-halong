/* ==========================================================================
   INTERACTIVE LOGIC & MOTION CHOREOGRAPHY - HALONG CONNECT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. STICKY HEADER, SCROLL PROGRESS LASER BAR & BACK-TO-TOP
    const header = document.querySelector('.header');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScrollUI = () => {
        const scrollTop = window.scrollY;
        if (header) {
            header.classList.toggle('scrolled', scrollTop > 24);
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 420);
        }
        if (scrollProgressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
            scrollProgressBar.style.width = `${progress}%`;
        }
    };

    window.addEventListener('scroll', handleScrollUI, { passive: true });
    handleScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 2. MOBILE MENU DRAWER WITH BACKDROP
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNavMenu = document.querySelector('.mobile-nav-menu');
    const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openMenu = () => {
        if (mobileNavMenu) mobileNavMenu.classList.add('open');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        if (mobileNavMenu) mobileNavMenu.classList.remove('open');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (mobileNavToggle) mobileNavToggle.addEventListener('click', openMenu);
    if (mobileNavClose) mobileNavClose.addEventListener('click', closeMenu);
    if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

    // 3. SCROLL REVEAL CHOREOGRAPHY (INTERSECTION OBSERVER)
    const revealItems = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = Number(entry.target.getAttribute('data-delay')) || 0;
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

        revealItems.forEach(el => revealObserver.observe(el));
    } else {
        revealItems.forEach(el => el.classList.add('revealed'));
    }

    // 4. ANIMATED HERO TRUST COUNTERS
    const counterEls = document.querySelectorAll('.counter-num');
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        if (!target) return;
        const duration = 1500;
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const currentVal = Math.round(target * eased);
            el.textContent = currentVal.toLocaleString('vi-VN');
            if (elapsed < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const counterObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counterEls.forEach(el => counterObs.observe(el));
    }

    // 5. MOUSE-TRACKING RADIAL SPOTLIGHT ON CARDS
    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    // 6. ROUTE SWAP LOGIC
    const pickupSelect = document.getElementById('pickup');
    const dropoffSelect = document.getElementById('dropoff');
    const swapRouteBtn = document.getElementById('swap-route');

    if (swapRouteBtn && pickupSelect && dropoffSelect) {
        swapRouteBtn.addEventListener('click', () => {
            const tempVal = pickupSelect.value;
            pickupSelect.value = dropoffSelect.value;
            dropoffSelect.value = tempVal;

            pickupSelect.style.borderColor = '#38BDF8';
            dropoffSelect.style.borderColor = '#38BDF8';
            setTimeout(() => {
                pickupSelect.style.borderColor = '';
                dropoffSelect.style.borderColor = '';
            }, 320);
        });
    }

    // 7. QUICK MODE PILLS & ANIMATED PRICE ESTIMATION
    const serviceType = document.getElementById('service-type');
    const seatsCount = document.getElementById('seats-count');
    const seatsLabel = document.getElementById('seats-label');
    const estimatedPriceEl = document.getElementById('estimated-price');
    const quickModePills = document.querySelectorAll('.mode-pill');
    const bookingCardBox = document.getElementById('booking-card-box');

    const PRICING = {
        ghep: 450000,
        'bao-5': 1100000,
        'bao-7': 1200000
    };

    let currentDisplayedPrice = 450000;
    let priceAnimFrame = null;

    function formatCurrency(amount) {
        return amount.toLocaleString('vi-VN') + 'đ';
    }

    function animatePriceChange(targetPrice) {
        if (!estimatedPriceEl) return;
        if (priceAnimFrame) cancelAnimationFrame(priceAnimFrame);

        const startPrice = currentDisplayedPrice;
        if (startPrice === targetPrice) {
            estimatedPriceEl.textContent = formatCurrency(targetPrice);
            return;
        }

        estimatedPriceEl.classList.add('bump');
        const duration = 320;
        const startTime = performance.now();

        const tick = (now) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = Math.round((startPrice + (targetPrice - startPrice) * eased) / 1000) * 1000;
            currentDisplayedPrice = val;
            estimatedPriceEl.textContent = formatCurrency(val);
            if (progress < 1) {
                priceAnimFrame = requestAnimationFrame(tick);
            } else {
                currentDisplayedPrice = targetPrice;
                estimatedPriceEl.textContent = formatCurrency(targetPrice);
                setTimeout(() => estimatedPriceEl.classList.remove('bump'), 140);
            }
        };
        priceAnimFrame = requestAnimationFrame(tick);
    }

    function syncQuickPills(type) {
        quickModePills.forEach(pill => {
            pill.classList.toggle('active', pill.dataset.quickType === type);
        });
    }

    function updatePrice() {
        if (!serviceType || !seatsCount || !estimatedPriceEl) return;

        const type = serviceType.value;
        syncQuickPills(type);
        let price = 0;

        if (type === 'ghep') {
            seatsCount.disabled = false;
            seatsCount.style.opacity = '1';
            if (seatsLabel) seatsLabel.style.opacity = '1';
            const numSeats = parseInt(seatsCount.value, 10) || 1;
            price = PRICING.ghep * numSeats;
        } else {
            seatsCount.disabled = true;
            seatsCount.style.opacity = '0.45';
            if (seatsLabel) seatsLabel.style.opacity = '0.45';
            price = PRICING[type] || 0;
        }

        animatePriceChange(price);
    }

    if (serviceType) serviceType.addEventListener('change', updatePrice);
    if (seatsCount) seatsCount.addEventListener('change', updatePrice);

    quickModePills.forEach(pill => {
        pill.addEventListener('click', () => {
            const chosenType = pill.dataset.quickType;
            if (serviceType && chosenType) {
                serviceType.value = chosenType;
                updatePrice();
            }
        });
    });

    // Default Date & Time
    const travelDateInput = document.getElementById('travel-date');
    if (travelDateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        travelDateInput.value = `${yyyy}-${mm}-${dd}`;
        travelDateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    }

    const travelTimeInput = document.getElementById('travel-time');
    if (travelTimeInput) {
        const now = new Date();
        now.setHours(now.getHours() + 2);
        travelTimeInput.value = `${String(now.getHours()).padStart(2, '0')}:00`;
    }

    updatePrice();

    // 8. PRICING CARDS -> SELECT & HIGHLIGHT BOOKING FORM
    document.querySelectorAll('.btn-pricing-select').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            if (serviceType && type) {
                serviceType.value = type;
                updatePrice();
                if (bookingCardBox) {
                    bookingCardBox.classList.add('highlight-pulse');
                    setTimeout(() => bookingCardBox.classList.remove('highlight-pulse'), 1400);
                }
            }
        });
    });

    // 9. BOOKING SUBMISSION & CONFIRMATION MODAL
    const bookingForm = document.getElementById('booking-form');
    const confirmModal = document.getElementById('confirm-modal');
    const modalClose = document.getElementById('modal-close');
    const btnModalDone = document.getElementById('btn-modal-done');

    const detailRoute = document.getElementById('modal-detail-route');
    const detailType = document.getElementById('modal-detail-type');
    const detailTime = document.getElementById('modal-detail-time');
    const detailName = document.getElementById('modal-detail-name');
    const detailPrice = document.getElementById('modal-detail-price');

    if (bookingForm && confirmModal) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const pickup = pickupSelect.value;
            const dropoff = dropoffSelect.value;
            const typeVal = serviceType.value;
            const dateVal = travelDateInput ? travelDateInput.value : '';
            const timeVal = travelTimeInput ? travelTimeInput.value : '';
            const nameVal = document.getElementById('passenger-name').value;
            const phoneVal = document.getElementById('passenger-phone').value;

            let typeText = 'Xe Ghép';
            if (typeVal === 'bao-5') typeText = 'Bao Xe 5 Chỗ (Xe Riêng)';
            if (typeVal === 'bao-7') typeText = 'Bao Xe 7 Chỗ (Xe Riêng)';
            if (typeVal === 'ghep') typeText = `Xe Ghép (${seatsCount.value} Ghế)`;

            let formattedDate = dateVal;
            if (dateVal) {
                const parts = dateVal.split('-');
                if (parts.length === 3) formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
            }

            if (detailRoute) detailRoute.textContent = `${pickup} ➔ ${dropoff}`;
            if (detailType) detailType.textContent = typeText;
            if (detailTime) detailTime.textContent = `${formattedDate} lúc ${timeVal}`;
            if (detailName) detailName.textContent = `${nameVal} (${phoneVal})`;

            let price = typeVal === 'ghep'
                ? PRICING.ghep * (parseInt(seatsCount.value, 10) || 1)
                : (PRICING[typeVal] || 0);

            if (detailPrice) detailPrice.textContent = formatCurrency(price);

            const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyRr01m0RpgLXwIavEqUe0z9z8BmZ0DlZDvWMJzabIjzX9Du0xnF6jOegHC3_40NGOj6w/exec";
            if (GOOGLE_SHEET_WEB_APP_URL) {
                const urlEncodedData = new URLSearchParams();
                urlEncodedData.append('date', formattedDate);
                urlEncodedData.append('time', timeVal);
                urlEncodedData.append('pickup', pickup);
                urlEncodedData.append('dropoff', dropoff);
                urlEncodedData.append('type', typeText);
                urlEncodedData.append('name', nameVal);
                urlEncodedData.append('phone', phoneVal);
                urlEncodedData.append('price', formatCurrency(price));

                fetch(GOOGLE_SHEET_WEB_APP_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: urlEncodedData.toString()
                }).catch(() => {});
            }

            confirmModal.classList.add('open');
        });
    }

    const closeModalFunc = () => {
        if (confirmModal) {
            confirmModal.classList.remove('open');
            if (bookingForm) bookingForm.reset();
            updatePrice();
        }
    };

    if (modalClose) modalClose.addEventListener('click', closeModalFunc);
    if (btnModalDone) btnModalDone.addEventListener('click', closeModalFunc);
    if (confirmModal) {
        confirmModal.addEventListener('click', (e) => {
            if (e.target === confirmModal) closeModalFunc();
        });
    }

    // 10. SUBTLE LIVE SOCIAL PROOF TOAST WITH REAL PASSENGER AVATARS
    const liveToast = document.getElementById('live-booking-toast');
    const toastAvatarImg = document.getElementById('toast-avatar-img');
    const toastCustomer = document.getElementById('toast-customer');
    const toastTrip = document.getElementById('toast-trip');
    const toastClose = document.getElementById('toast-close');

    const RECENT_BOOKINGS = [
        {
            name: 'Chị Thanh Hằng',
            avatar: 'assets/khach-thanh-hang.jpg?v=20261209v6',
            trip: 'Vừa đặt 2 ghế Xe ghép Cầu Giấy ➔ Bãi Cháy · 2 phút trước'
        },
        {
            name: 'Chị Thu Trang',
            avatar: 'assets/khach-thu-trang.jpg?v=20261209v6',
            trip: 'Vừa đặt Bao xe 5 chỗ Mỹ Đình ➔ Hạ Long · 4 phút trước'
        },
        {
            name: 'Anh Thành Minh',
            avatar: 'assets/khach-thanh-minh.jpg?v=20261209v6',
            trip: 'Vừa đặt 2 ghế Xe ghép Hòn Gai ➔ Thanh Xuân · 6 phút trước'
        },
        {
            name: 'Anh Hùng SG',
            avatar: 'assets/khach-hung-sg.jpg?v=20261209v6',
            trip: 'Vừa đặt Bao xe 7 chỗ Nội Bài ➔ Tuần Châu · 8 phút trước'
        }
    ];

    // Preload tiny portrait avatars (~8KB each) for zero-flicker swaps
    RECENT_BOOKINGS.forEach(item => {
        const preload = new Image();
        preload.src = item.avatar;
    });

    let toastDismissed = false;
    let toastIndex = 0;

    if (toastClose && liveToast) {
        toastClose.addEventListener('click', () => {
            toastDismissed = true;
            liveToast.classList.remove('show');
        });
    }

    function cycleBookingToast() {
        if (toastDismissed || !liveToast) return;
        const item = RECENT_BOOKINGS[toastIndex % RECENT_BOOKINGS.length];
        toastIndex++;
        if (toastAvatarImg) {
            toastAvatarImg.src = item.avatar;
            toastAvatarImg.alt = item.name;
        }
        if (toastCustomer) toastCustomer.textContent = item.name;
        if (toastTrip) toastTrip.textContent = item.trip;
        liveToast.classList.add('show');

        setTimeout(() => {
            if (liveToast) liveToast.classList.remove('show');
        }, 5600);
    }

    setTimeout(() => {
        cycleBookingToast();
        setInterval(cycleBookingToast, 13000);
    }, 4500);

    // 11. ACTIVE NAV LINK ON SCROLL
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = 'home';
        sections.forEach(section => {
            if (window.scrollY >= (section.offsetTop - 160)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
});
