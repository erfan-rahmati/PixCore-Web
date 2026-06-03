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

// ========== ارسال فرم تماس ==========
const contactForm = document.getElementById('contactFormPage');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const phone = document.getElementById('contactPhone').value;
        const message = document.getElementById('contactMessage').value;

        if (!name || !email || !phone || !message) {
            alert('❌ لطفاً تمام فیلدهای مورد نیاز را پر کنید!');
            return;
        }

        alert('✅ پیام شما با موفقیت ارسال شد.\nدر اسرع وقت با شما تماس خواهیم گرفت.');
        contactForm.reset();
    });
}