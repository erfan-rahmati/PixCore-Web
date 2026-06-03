// ========== تایپرایتر ==========
const texts = ['بهبود رتبه گوگل', 'افزایش فروش آنلاین', 'اتوماسیون کسب‌وکار', 'حضور دیجیتال حرفه‌ای'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedWordSpan = document.getElementById('typedWord');

function typeEffect() {
    const currentText = texts[textIndex];
    if (isDeleting) {
        typedWordSpan.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedWordSpan.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeEffect, 500);
        return;
    }
    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}
typeEffect();

// ========== دارک/لایت مود (نسخه یکپارچه و اصلاح شده) ==========
(function () {
    // دریافت المان‌ها
    const themeToggle = document.getElementById('themeToggle');
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const mobileThemeIcon = document.getElementById('mobileThemeIcon');

    // تابع به‌روزرسانی آیکون‌ها
    function updateAllIcons(isDark) {
        if (themeIcon) {
            if (isDark) {
                themeIcon.className = 'fas fa-sun';
            } else {
                themeIcon.className = 'fas fa-moon';
            }
        }
        if (mobileThemeIcon) {
            if (isDark) {
                mobileThemeIcon.className = 'fas fa-sun';
            } else {
                mobileThemeIcon.className = 'fas fa-moon';
            }
        }
    }

    // تابع اعمال تم
    function applyTheme(isDark) {
        if (isDark) {
            document.body.classList.remove('light');
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            document.body.classList.add('light');
            localStorage.setItem('theme', 'light');
        }
        updateAllIcons(isDark);
    }

    // تابع تغییر تم
    function toggleTheme() {
        const isCurrentlyDark = document.body.classList.contains('dark');
        applyTheme(!isCurrentlyDark);
    }

    // اعمال تم ذخیره شده در localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    // اتصال رویداد به دکمه دسکتاپ
    if (themeToggle) {
        themeToggle.onclick = function (e) {
            e.preventDefault();
            toggleTheme();
        };
    }

    // اتصال رویداد به دکمه موبایل
    if (mobileThemeToggle) {
        mobileThemeToggle.onclick = function (e) {
            e.preventDefault();
            toggleTheme();
        };
    }
})();

// ========== منوی موبایل ==========
(function () {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const closeMobileNav = document.getElementById('closeMobileNav');

    function openMenu() {
        if (mobileNav) mobileNav.classList.add('open');
        if (mobileOverlay) mobileOverlay.classList.add('active');
        if (hamburgerBtn) hamburgerBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (mobileNav) mobileNav.classList.remove('open');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        if (hamburgerBtn) hamburgerBtn.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburgerBtn) hamburgerBtn.onclick = openMenu;
    if (closeMobileNav) closeMobileNav.onclick = closeMenu;
    if (mobileOverlay) mobileOverlay.onclick = closeMenu;

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.onclick = closeMenu;
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1024) closeMenu();
    });
})();

// ========== انیمیشن شمارنده (Counter) با Intersection Observer ==========
const counters = document.querySelectorAll('.counter');
let started = false;

function startCounters() {
    if (started) return;
    started = true;
    counters.forEach(counter => {
        const updateCounter = () => {
            const target = parseInt(counter.getAttribute('data-target'));
            const current = parseInt(counter.innerText);
            const increment = target / 50;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 25);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}

const statsContainer = document.getElementById('statsContainer');
if (statsContainer) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(statsContainer);
}

// ==================== داده‌های سوالات متداول ====================
const faqsData = [
    { question: 'برای شروع یک پروژه چقدر زمان نیاز است؟', answer: 'زمان شروع پروژه بستگی به پیچیدگی و حجم کار دارد. معمولاً پس از جلسه مشاوره و توافقات اولیه، ظرف ۳ تا ۷ روز کاری پروژه آغاز می‌شود. برای پروژه‌های فوری می‌توانیم هماهنگی‌های لازم را انجام دهیم.', icon: '⏱️' },
    { question: 'آیا کدهای پروژه تحویل داده می‌شود؟', answer: 'بله، صد در صد. تمام کدها و مستندات فنی پروژه به صورت کامل در اختیار شما قرار می‌گیرد. همچنین خروجی نهایی بدون هیچ وابستگی به تیم PixCore خواهد بود.', icon: '💻' },
    { question: 'آیا امکان تغییرات بعد از تحویل پروژه وجود دارد؟', answer: 'بله. تا ۳ ماه پس از تحویل، تغییرات جزئی به صورت رایگان انجام می‌شود. تغییرات اساسی نیز با توافق قبلی قابل انجام است.', icon: '🔄' },
    { question: 'برای اپلیکیشن موبایل از چه تکنولوژی‌هایی استفاده می‌کنید؟', answer: 'بر اساس نیاز پروژه، از Flutter برای ساخت اپلیکیشن‌های Cross-Platform و Swift برای iOS و Kotlin برای اندروید استفاده می‌کنیم تا بهترین تجربه کاربری ارائه شود.', icon: '📱' },
    { question: 'آیا پروژه‌های هوش مصنوعی هم انجام می‌دهید؟', answer: 'بله، تیم PixCore در حوزه پردازش تصویر، تشخیص الگو و مدل‌های یادگیری عمیق تخصص دارد. پروژه برنجک یکی از نمونه کارهای موفق ما در این زمینه است.', icon: '🧠' },
    { question: 'چطور می‌توانم از امنیت سایت یا اپلیکیشن مطمئن شوم؟', answer: 'ما از استانداردهای امنیتی روز دنیا استفاده می‌کنیم. رمزنگاری اطلاعات، محافظت در برابر حملات SQL Injection و XSS، و پیاده‌سازی احراز هویت امن از اولویت‌های ما است.', icon: '🔒' },
    { question: 'آیا قرارداد رسمی برای همکاری دارید؟', answer: 'بله، برای هر پروژه یک قرارداد رسمی و قانونی تنظیم می‌شود که شامل جزئیات پروژه، مبلغ، زمان تحویل و شرایط فسخ می‌باشد تا اطمینان خاطر کامل داشته باشید.', icon: '📄' },
    { question: 'پشتیبانی بعد از تحویل پروژه چگونه است؟', answer: 'بسته به نوع پروژه، بین ۳ تا ۱۲ ماه پشتیبانی رایگان ارائه می‌شود. این پشتیبانی شامل رفع باگ، آموزش کار با سیستم و اعمال تغییرات جزئی است.', icon: '🎧' }
];

function createFaqItem(faq, index) {
    const item = document.createElement('div');
    item.className = 'faq-item';
    item.innerHTML = `
        <button class="faq-question" data-index="${index}">
            <div class="faq-question-content">
                <span class="faq-icon">${faq.icon}</span>
                <h3 class="faq-question-text">${faq.question}</h3>
            </div>
            <div class="faq-arrow">
                <i class="fas fa-chevron-down"></i>
            </div>
        </button>
        <div class="faq-answer" data-answer="${index}">
            <div class="faq-answer-content">
                <p>${faq.answer}</p>
            </div>
        </div>
    `;
    return item;
}

document.addEventListener('DOMContentLoaded', function () {
    const column1 = document.getElementById('faqColumn1');
    const column2 = document.getElementById('faqColumn2');

    if (column1 && column2) {
        faqsData.slice(0, 4).forEach((faq, idx) => {
            column1.appendChild(createFaqItem(faq, idx));
        });
        faqsData.slice(4, 8).forEach((faq, idx) => {
            column2.appendChild(createFaqItem(faq, idx + 4));
        });

        document.querySelectorAll('.faq-question').forEach(button => {
            button.addEventListener('click', function () {
                const answerDiv = this.parentElement.querySelector('.faq-answer');
                const arrow = this.querySelector('.faq-arrow');

                document.querySelectorAll('.faq-answer').forEach(answer => {
                    if (answer !== answerDiv) {
                        answer.classList.remove('show');
                        const otherBtn = answer.parentElement.querySelector('.faq-question');
                        const otherArrow = otherBtn?.querySelector('.faq-arrow');
                        otherBtn?.classList.remove('active');
                        otherArrow?.classList.remove('rotated');
                    }
                });

                answerDiv.classList.toggle('show');
                this.classList.toggle('active');
                arrow.classList.toggle('rotated');
            });
        });
    }
});

// ==================== داده‌های پلن‌های قیمتی ====================
const pricingData = {
    website: {
        name: 'طراحی سایت',
        icon: '🌐',
        plans: [
            { id: 'basic', name: 'اقتصادی', price: 8500000, desc: 'مناسب برای شروع', features: ['وردپرسی', '۵ صفحه', 'پشتیبانی ۱ ماهه', 'سئوی پایه'], popular: false },
            { id: 'pro', name: 'حرفه‌ای', price: 18500000, desc: 'پرطرفدارترین', features: ['اختصاصی با Laravel/React', 'نامحدود صفحه', 'پشتیبانی ۳ ماهه', 'سئوی پیشرفته', 'داشبورد مدیریت', 'گواهی SSL'], popular: true },
            { id: 'enterprise', name: 'سازمانی', price: 35000000, desc: 'راهکار کامل', features: ['پلتفرم پیشرفته', 'نامحدود صفحه', 'پشتیبانی ۶ ماهه', 'سئوی تخصصی', 'داشبورد سفارشی', 'مشاوره فنی ارشد'], popular: false }
        ]
    },
    app: {
        name: 'طراحی اپلیکیشن',
        icon: '📱',
        plans: [
            { id: 'basic', name: 'اقتصادی', price: 12500000, desc: 'اپلیکیشن ساده', features: ['یک پلتفرم (iOS/Android)', '۵ صفحه', 'پشتیبانی ۱ ماهه', 'آپلود در استور'], popular: false },
            { id: 'pro', name: 'حرفه‌ای', price: 25000000, desc: 'کراس پلتفرم', features: ['هر دو پلتفرم (Flutter)', 'نامحدود صفحه', 'پشتیبانی ۳ ماهه', 'آپدیت رایگان ۳ ماه', 'پنل مدیریت'], popular: true },
            { id: 'enterprise', name: 'Native', price: 48000000, desc: 'Native iOS & Android', features: ['Swift & Kotlin', 'طراحی اختصاصی', 'پشتیبانی ۶ ماهه', 'آپدیت رایگان ۶ ماه', 'مشاوره UX'], popular: false }
        ]
    },
    ai: {
        name: 'هوش مصنوعی',
        icon: '🧠',
        plans: [
            { id: 'basic', name: 'پایه', price: 15000000, desc: 'پردازش ساده', features: ['مدل آماده', 'پردازش تصویر پایه', 'پشتیبانی ۱ ماهه'], popular: false },
            { id: 'pro', name: 'حرفه‌ای', price: 35000000, desc: 'مدل سفارشی', features: ['مدل اختصاصی', 'دقت بالا', 'پشتیبانی ۳ ماهه', 'مستندات کامل'], popular: true },
            { id: 'enterprise', name: 'پیشرفته', price: 75000000, desc: 'راهکار صنعتی', features: ['مدل پیچیده', 'داده‌کاوی', 'پشتیبانی ۶ ماهه', 'استقرار روی سرور'], popular: false }
        ]
    },
    seo: {
        name: 'سئو و بهینه‌سازی',
        icon: '📈',
        plans: [
            { id: 'basic', name: 'پایه', price: 2500000, desc: 'سئو داخلی', features: ['بهینه‌سازی محتوا', 'کلمات کلیدی', 'گزارش ماهانه'], popular: false },
            { id: 'pro', name: 'حرفه‌ای', price: 5500000, desc: 'سئو کامل', features: ['سئو داخلی و خارجی', 'لینک‌سازی', 'تحلیل رقبا', 'گزارش هفتگی'], popular: true },
            { id: 'enterprise', name: 'پیشرفته', price: 12000000, desc: 'سئو تخصصی', features: ['همه موارد بالا', 'استراتژی محتوا', 'مشاوره تخصصی', 'ضمانت نتیجه'], popular: false }
        ]
    }
};

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function createPlanCard(plan, serviceType) {
    const popularClass = plan.popular ? 'popular' : '';
    const popularBadge = plan.popular ? '<div class="popular-badge">🔶 محبوب ترین</div>' : '';
    const popularBtnClass = plan.popular ? 'popular-btn' : '';

    let featuresHtml = '';
    plan.features.forEach(feature => {
        featuresHtml += `
            <div class="feature-item">
                <i class="fas fa-check-circle"></i>
                <span>${feature}</span>
            </div>
        `;
    });

    return `
        <div class="pricing-card ${popularClass}">
            ${popularBadge}
            <div class="pricing-card-inner">
                <h3 class="plan-name">${plan.name}</h3>
                <p class="plan-desc">${plan.desc}</p>
                <div class="plan-price">
                    <span class="price-amount">${formatPrice(plan.price)}</span>
                    <span class="price-unit">تومان</span>
                </div>
                <p class="price-note">پرداخت یکجا - قیمت ثابت</p>
                
                <div class="plan-features">
                    ${featuresHtml}
                </div>
                
                <div class="plan-btn-wrapper">
                    <a href="#contact" class="plan-btn ${popularBtnClass}">
                        <span>درخواست همکاری</span>
                        <i class="fas fa-arrow-left"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderPricing(serviceType) {
    const pricingGrid = document.getElementById('pricingGrid');
    if (!pricingGrid) return;

    const service = pricingData[serviceType];
    if (!service) return;

    let plansHtml = '';
    service.plans.forEach(plan => {
        plansHtml += createPlanCard(plan, serviceType);
    });

    pricingGrid.innerHTML = plansHtml;

    // 🔹 اضافه کنید: به‌روزرسانی اسلایدر بعد از رندر
    setTimeout(() => {
        if (typeof updatePricingSlider === 'function') {
            updatePricingSlider();
        } else {
            // اگر تابع جداگانه نداریم، یک رویداد resize شبیه‌سازی می‌کنیم
            window.dispatchEvent(new Event('resize'));
        }
    }, 100);
}

function setActiveTab(activeService) {
    const tabs = document.querySelectorAll('.service-tab');
    tabs.forEach(tab => {
        const service = tab.getAttribute('data-service');
        if (service === activeService) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    renderPricing('website');

    const tabs = document.querySelectorAll('.service-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const service = this.getAttribute('data-service');
            if (service) {
                setActiveTab(service);
                renderPricing(service);
            }
        });
    });
});

// ========== اسلایدر قیمت‌ها در موبایل (فقط با تاچ) ==========
(function initPricingSlider() {
    let pricingGrid = document.getElementById('pricingGrid');
    const dotsContainer = document.getElementById('pricingSliderDots');

    if (!pricingGrid) return;

    let currentIndex = 0;
    let totalCards = 0;
    let scrollAmount = 0;
    let observer = null;

    // تابع به‌روزرسانی اسلایدر
    function updateSlider() {
        const isMobile = window.innerWidth <= 650;

        if (isMobile) {
            const cards = pricingGrid.querySelectorAll('.pricing-card');
            totalCards = cards.length;

            if (totalCards === 0) return;

            // محاسبه عرض اسکرول
            const firstCard = cards[0];
            const cardWidth = firstCard.offsetWidth;
            const computedStyle = getComputedStyle(pricingGrid);
            const gap = parseInt(computedStyle.gap) || 16;
            scrollAmount = cardWidth + gap;

            // ایجاد دات‌ها
            if (dotsContainer) {
                dotsContainer.innerHTML = '';
                for (let i = 0; i < totalCards; i++) {
                    const dot = document.createElement('span');
                    dot.classList.add('slider-dot-pricing');
                    if (i === 0) dot.classList.add('active');
                    dot.addEventListener('click', (function (idx) {
                        return function () {
                            scrollToCard(idx);
                        };
                    })(i));
                    dotsContainer.appendChild(dot);
                }
            }

            // تابع اسکرول به کارت مشخص
            function scrollToCard(index) {
                if (index < 0) index = 0;
                if (index >= totalCards) index = totalCards - 1;
                currentIndex = index;
                pricingGrid.scrollTo({
                    left: currentIndex * scrollAmount,
                    behavior: 'smooth'
                });
                updateDots();
            }

            // به‌روزرسانی دات فعال
            function updateDots() {
                if (!dotsContainer) return;
                const dots = dotsContainer.querySelectorAll('.slider-dot-pricing');
                dots.forEach((dot, i) => {
                    if (i === currentIndex) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }

            // تشخیص اسکرول دستی با استفاده از requestAnimationFrame
            let scrollTimeout;
            pricingGrid.addEventListener('scroll', function () {
                if (scrollTimeout) clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    const scrollPosition = pricingGrid.scrollLeft;
                    const newIndex = Math.round(scrollPosition / scrollAmount);
                    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalCards) {
                        currentIndex = newIndex;
                        updateDots();
                    }
                }, 50);
            });

        } else {
            if (dotsContainer) dotsContainer.innerHTML = '';
        }
    }

    // با MutationObserver منتظر تغییرات pricingGrid باشیم (چون توسط renderPricing پر می‌شود)
    const observerConfig = { childList: true, subtree: true };
    const callback = function (mutationsList, observer) {
        for (let mutation of mutationsList) {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                setTimeout(updateSlider, 100);
                break;
            }
        }
    };

    observer = new MutationObserver(callback);
    observer.observe(pricingGrid, observerConfig);

    // اجرا اولیه بعد از لود صفحه
    setTimeout(updateSlider, 500);

    // هنگام تغییر سایز صفحه
    window.addEventListener('resize', () => setTimeout(updateSlider, 100));
})();

// ========== اسلایدر نظرات مشتریان ==========
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');

    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() { showSlide(currentIndex + 1); resetAutoSlide(); }
    function prevSlide() { showSlide(currentIndex - 1); resetAutoSlide(); }
    function startAutoSlide() { autoInterval = setInterval(nextSlide, 5000); }
    function resetAutoSlide() { clearInterval(autoInterval); startAutoSlide(); }
    function stopAutoSlide() { clearInterval(autoInterval); }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => { showSlide(index); resetAutoSlide(); });
    });

    const container = document.querySelector('.testimonials-container');
    if (container) {
        container.addEventListener('mouseenter', stopAutoSlide);
        container.addEventListener('mouseleave', startAutoSlide);
    }

    startAutoSlide();
});

// ========== اسلایدر مقالات (نسخه با translateX مثبت) ==========
(function () {

    const slider = document.getElementById('sliderItems');
    const prevBtn = document.getElementById('prevSlider');
    const nextBtn = document.getElementById('nextSlider');
    const dotsContainer = document.getElementById('sliderDots');

    if (!slider || !prevBtn || !nextBtn) return;

    const items = document.querySelectorAll('.blog-card');
    const itemCount = items.length;
    let currentIndex = 0;
    let autoTimer;

    function getItemsPerView() {
        if (window.innerWidth < 700) return 1;
        if (window.innerWidth < 1000) return 2;
        return 3;
    }

    function getItemWidth() {
        const container = slider.parentElement;
        const gap = 25;
        const perView = getItemsPerView();
        return (container.clientWidth - (perView - 1) * gap) / perView;
    }

    function getMaxIndex() {
        return itemCount - getItemsPerView();
    }

    // محاسبه مقدار حرکت با translateX مثبت (برای حرکت از راست به چپ)
    function getTranslateValue() {
        const width = getItemWidth();
        const gap = 25;
        // استفاده از مقدار مثبت برای حرکت از راست به چپ
        return currentIndex * (width + gap);
    }

    function updateSlider() {
        const move = getTranslateValue();
        // استفاده از translateX مثبت (بدون علامت منفی)
        slider.style.transform = `translateX(${move}px)`;
        slider.style.transition = 'transform 0.4s ease-in-out';

        const dots = document.querySelectorAll('.slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // حرکت به چپ (صفحه بعدی)
    function slideLeft() {
        const max = getMaxIndex();
        if (currentIndex < max) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSlider();
        resetAuto();
    }

    // حرکت به راست (صفحه قبلی)
    function slideRight() {
        const max = getMaxIndex();
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = max;
        }
        updateSlider();
        resetAuto();
    }

    function buildDots() {
        if (!dotsContainer) return;
        const dotCount = itemCount - getItemsPerView() + 1;
        dotsContainer.innerHTML = '';
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('slider-dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.onclick = () => {
                currentIndex = i;
                updateSlider();
                resetAuto();
            };
            dotsContainer.appendChild(dot);
        }
    }

    function startAuto() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(slideLeft, 5000);
    }

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    function stopAuto() {
        clearInterval(autoTimer);
    }

    // اتصال دکمه‌ها
    prevBtn.onclick = slideRight;
    nextBtn.onclick = slideLeft;

    window.onresize = function () {
        buildDots();
        updateSlider();
    };

    const container = document.querySelector('.blog-slider-main');
    if (container) {
        container.onmouseenter = stopAuto;
        container.onmouseleave = startAuto;
    }

    buildDots();
    updateSlider();
    startAuto();

})();

// ==================== مودال و فرم درخواست همکاری ====================
document.addEventListener('DOMContentLoaded', function () {
    const projectModal = document.getElementById('projectTypeModal');
    const projectTriggerBtn = document.getElementById('projectTypeTriggerBtn');
    const closeProjectModal = document.getElementById('closeProjectModal');
    const cancelProjectModal = document.getElementById('cancelProjectModal');
    const confirmProjectModal = document.getElementById('confirmProjectModal');
    const projectCheckboxes = document.querySelectorAll('.project-checkbox');
    const projectDisplay = document.getElementById('projectTypeDisplay');
    const projectHidden = document.getElementById('projectType');

    const deadlineModal = document.getElementById('deadlineModal');
    const deadlineTriggerBtn = document.getElementById('deadlineTriggerBtn');
    const closeDeadlineModal = document.getElementById('closeDeadlineModal');
    const cancelDeadlineModal = document.getElementById('cancelDeadlineModal');
    const confirmDeadlineModal = document.getElementById('confirmDeadlineModal');
    const deadlineRadios = document.querySelectorAll('input[name="deadlineRadio"]');
    const deadlineDisplay = document.getElementById('deadlineDisplay');
    const deadlineHidden = document.getElementById('deadline');

    const budgetInput = document.getElementById('budget');

    if (projectTriggerBtn) {
        projectTriggerBtn.addEventListener('click', () => projectModal.classList.add('active'));
    }
    if (deadlineTriggerBtn) {
        deadlineTriggerBtn.addEventListener('click', () => deadlineModal.classList.add('active'));
    }

    function closeProjectModalFunc() { projectModal.classList.remove('active'); }
    function closeDeadlineModalFunc() { deadlineModal.classList.remove('active'); }

    if (closeProjectModal) closeProjectModal.addEventListener('click', closeProjectModalFunc);
    if (cancelProjectModal) cancelProjectModal.addEventListener('click', closeProjectModalFunc);
    if (closeDeadlineModal) closeDeadlineModal.addEventListener('click', closeDeadlineModalFunc);
    if (cancelDeadlineModal) cancelDeadlineModal.addEventListener('click', closeDeadlineModalFunc);

    if (projectModal) {
        projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModalFunc(); });
    }
    if (deadlineModal) {
        deadlineModal.addEventListener('click', (e) => { if (e.target === deadlineModal) closeDeadlineModalFunc(); });
    }

    if (confirmProjectModal) {
        confirmProjectModal.addEventListener('click', () => {
            const selected = [], selectedTexts = [];
            projectCheckboxes.forEach(cb => {
                if (cb.checked) {
                    selected.push(cb.value);
                    const parent = cb.closest('.modal-checkbox-option');
                    const textSpan = parent?.querySelector('.option-text');
                    if (textSpan) selectedTexts.push(textSpan.innerText);
                }
            });
            if (selected.length === 0) {
                if (projectDisplay) projectDisplay.innerText = 'انتخاب کنید';
                if (projectHidden) projectHidden.value = '';
            } else {
                if (projectDisplay) projectDisplay.innerText = selectedTexts.join('، ');
                if (projectHidden) projectHidden.value = selected.join(',');
            }
            closeProjectModalFunc();
        });
    }

    if (confirmDeadlineModal) {
        confirmDeadlineModal.addEventListener('click', () => {
            let selectedValue = null, selectedText = null;
            deadlineRadios.forEach(radio => {
                if (radio.checked) {
                    selectedValue = radio.value;
                    const parent = radio.closest('.modal-radio-option');
                    const textSpan = parent?.querySelector('.option-text');
                    if (textSpan) selectedText = textSpan.innerText;
                }
            });
            if (selectedValue) {
                if (deadlineDisplay) deadlineDisplay.innerText = selectedText;
                if (deadlineHidden) deadlineHidden.value = selectedValue;
            } else {
                if (deadlineDisplay) deadlineDisplay.innerText = 'انتخاب کنید';
                if (deadlineHidden) deadlineHidden.value = '';
            }
            closeDeadlineModalFunc();
        });
    }

    function formatNumberWithCommas(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    if (budgetInput) {
        budgetInput.addEventListener('input', function (e) {
            let value = this.value.replace(/,/g, '').replace(/[^0-9]/g, '');
            this.value = value ? formatNumberWithCommas(parseInt(value, 10)) : '';
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const fullname = document.getElementById('fullname')?.value;
            const phone = document.getElementById('phone')?.value;
            const projectType = projectHidden?.value || '';
            const deadline = deadlineHidden?.value || '';
            const budget = document.getElementById('budget')?.value;
            const description = document.getElementById('description')?.value;

            if (!fullname || !phone || !projectType || !deadline || !description) {
                alert('❌ لطفاً تمام فیلدهای required را پر کنید!');
                return;
            }

            alert('✅ درخواست شما با موفقیت ثبت شد.\nدر اسرع وقت با شما تماس خواهیم گرفت.');

            contactForm.reset();
            if (projectDisplay) projectDisplay.innerText = 'انتخاب کنید';
            if (deadlineDisplay) deadlineDisplay.innerText = 'انتخاب کنید';
            if (projectHidden) projectHidden.value = '';
            if (deadlineHidden) deadlineHidden.value = '';
            projectCheckboxes.forEach(cb => cb.checked = false);
            deadlineRadios.forEach(radio => radio.checked = false);
            if (budgetInput) budgetInput.value = '';
        });
    }
});