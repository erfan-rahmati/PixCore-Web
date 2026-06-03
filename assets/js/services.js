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


// ========== مودال و فرم (فقط در صورت وجود المان‌ها اجرا شود) ==========
document.addEventListener('DOMContentLoaded', function () {
    // عناصر مودال نوع پروژه
    const projectModal = document.getElementById('projectTypeModal');
    const projectTriggerBtn = document.getElementById('projectTypeTriggerBtn');
    const closeProjectModal = document.getElementById('closeProjectModal');
    const cancelProjectModal = document.getElementById('cancelProjectModal');
    const confirmProjectModal = document.getElementById('confirmProjectModal');
    const projectCheckboxes = document.querySelectorAll('.project-checkbox');
    const projectDisplay = document.getElementById('projectTypeDisplay');
    const projectHidden = document.getElementById('projectType');

    // عناصر مودال مدت زمان
    const deadlineModal = document.getElementById('deadlineModal');
    const deadlineTriggerBtn = document.getElementById('deadlineTriggerBtn');
    const closeDeadlineModal = document.getElementById('closeDeadlineModal');
    const cancelDeadlineModal = document.getElementById('cancelDeadlineModal');
    const confirmDeadlineModal = document.getElementById('confirmDeadlineModal');
    const deadlineRadios = document.querySelectorAll('input[name="deadlineRadio"]');
    const deadlineDisplay = document.getElementById('deadlineDisplay');
    const deadlineHidden = document.getElementById('deadline');

    // بودجه
    const budgetInput = document.getElementById('budget');

    // فقط اگر مودال‌ها وجود داشتند اجرا کن
    if (projectModal && deadlineModal) {
        function closeProjectModalFunc() {
            projectModal.classList.remove('active');
        }
        function closeDeadlineModalFunc() {
            deadlineModal.classList.remove('active');
        }

        if (projectTriggerBtn) {
            projectTriggerBtn.addEventListener('click', () => projectModal.classList.add('active'));
        }
        if (deadlineTriggerBtn) {
            deadlineTriggerBtn.addEventListener('click', () => deadlineModal.classList.add('active'));
        }
        if (closeProjectModal) closeProjectModal.addEventListener('click', closeProjectModalFunc);
        if (cancelProjectModal) cancelProjectModal.addEventListener('click', closeProjectModalFunc);
        if (closeDeadlineModal) closeDeadlineModal.addEventListener('click', closeDeadlineModalFunc);
        if (cancelDeadlineModal) cancelDeadlineModal.addEventListener('click', closeDeadlineModalFunc);

        // کلیک خارج از مودال
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeProjectModalFunc();
        });
        deadlineModal.addEventListener('click', (e) => {
            if (e.target === deadlineModal) closeDeadlineModalFunc();
        });

        // تأیید نوع پروژه
        if (confirmProjectModal) {
            confirmProjectModal.addEventListener('click', () => {
                const selected = [];
                const selectedTexts = [];
                projectCheckboxes.forEach(cb => {
                    if (cb.checked) {
                        selected.push(cb.value);
                        const parent = cb.closest('.modal-checkbox-option');
                        const textSpan = parent.querySelector('.option-text');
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

        // تأیید مدت زمان
        if (confirmDeadlineModal) {
            confirmDeadlineModal.addEventListener('click', () => {
                let selectedValue = null, selectedText = null;
                deadlineRadios.forEach(radio => {
                    if (radio.checked) {
                        selectedValue = radio.value;
                        const parent = radio.closest('.modal-radio-option');
                        const textSpan = parent.querySelector('.option-text');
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
    }

    // فرمت بودجه
    function formatNumberWithCommas(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    if (budgetInput) {
        budgetInput.addEventListener('input', function (e) {
            let value = this.value.replace(/,/g, '').replace(/[^0-9]/g, '');
            this.value = value ? formatNumberWithCommas(parseInt(value, 10)) : '';
        });
    }

    // ارسال فرم
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname');
            const phone = document.getElementById('phone');
            const projectDisplay = document.getElementById('projectTypeDisplay');
            const deadlineDisplay = document.getElementById('deadlineDisplay');
            const projectHidden = document.getElementById('projectType');
            const deadlineHidden = document.getElementById('deadline');

            if (!fullname?.value || !phone?.value) {
                alert('❌ لطفاً نام و نام خانوادگی و شماره تماس را وارد کنید!');
                return;
            }

            alert('✅ درخواست شما با موفقیت ثبت شد.\nدر اسرع وقت با شما تماس خواهیم گرفت.');

            contactForm.reset();
            if (projectDisplay) projectDisplay.innerText = 'انتخاب کنید';
            if (deadlineDisplay) deadlineDisplay.innerText = 'انتخاب کنید';
            if (projectHidden) projectHidden.value = '';
            if (deadlineHidden) deadlineHidden.value = '';

            document.querySelectorAll('.project-checkbox').forEach(cb => cb.checked = false);
            document.querySelectorAll('input[name="deadlineRadio"]').forEach(radio => radio.checked = false);
            if (budgetInput) budgetInput.value = '';
        });
    }
});