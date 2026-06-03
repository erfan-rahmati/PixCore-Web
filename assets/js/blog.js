// ========== داده‌های وبلاگ ==========
const blogPosts = [
    {
        id: 1,
        title: "۱۰ تکنیک طلایی برای افزایش سرعت سایت در سال ۲۰۲۵",
        excerpt: "سرعت سایت یکی از مهمترین فاکتورهای رتبه‌بندی در گوگل است. در این مقاله ۱۰ روش عملی برای افزایش سرعت سایت را آموزش می‌دهیم.",
        category: "webdesign",
        categoryName: "طراحی سایت",
        date: "۱۵ فروردین ۱۴۰۴",
        readTime: "۸ دقیقه",
        author: "عرفان رحمتی",
        views: "۳,۲۰۰",
        icon: "fas fa-globe"
    },
    {
        id: 2,
        title: "Flutter vs React Native: کدام برای پروژه شما مناسب است؟",
        excerpt: "مقایسه کامل دو فریمورک محبوب توسعه اپلیکیشن‌های موبایل و بررسی مزایا و معایب هر کدام برای انتخاب بهترین گزینه.",
        category: "app",
        categoryName: "اپلیکیشن",
        date: "۲۰ اسفند ۱۴۰۳",
        readTime: "۱۲ دقیقه",
        author: "عرفان رحمتی",
        views: "۲,۸۰۰",
        icon: "fas fa-mobile-alt"
    },
    {
        id: 3,
        title: "راهنمای جامع سئو فنی: از ۰ تا ۱۰۰",
        excerpt: "آموزش کامل سئو فنی شامل بهینه‌سازی ساختار سایت، شاخص‌های Core Web Vitals، نقشه سایت و فایل robots.txt.",
        category: "seo",
        categoryName: "سئو",
        date: "۵ اسفند ۱۴۰۳",
        readTime: "۱۵ دقیقه",
        author: "عرفان رحمتی",
        views: "۴,۵۰۰",
        icon: "fas fa-chart-line"
    },
    {
        id: 4,
        title: "معرفی معماری تمیز (Clean Architecture) در ASP.NET Core",
        excerpt: "آموزش پیاده‌سازی معماری تمیز در پروژه‌های ASP.NET Core برای داشتن کدهای تمیز، قابل نگهداری و مقیاس‌پذیر.",
        category: "programming",
        categoryName: "برنامه‌نویسی",
        date: "۲۱ بهمن ۱۴۰۳",
        readTime: "۱۰ دقیقه",
        author: "عرفان رحمتی",
        views: "۱,۹۰۰",
        icon: "fas fa-code"
    },
    {
        id: 5,
        title: "کاربرد هوش مصنوعی در صنعت کشاورزی: پروژه تشخیص برنج",
        excerpt: "بررسی کاربردهای هوش مصنوعی و پردازش تصویر در کشاورزی دقیق با معرفی پروژه موفق تشخیص کیفیت برنج با دقت ۹۶٪.",
        category: "ai",
        categoryName: "هوش مصنوعی",
        date: "۱۰ بهمن ۱۴۰۳",
        readTime: "۷ دقیقه",
        author: "عرفان رحمتی",
        views: "۲,۳۰۰",
        icon: "fas fa-brain"
    },
    {
        id: 6,
        title: "بهترین روش‌های بهینه‌سازی تصاویر برای سئو و تجربه کاربری",
        excerpt: "آموزش فشرده‌سازی تصاویر، استفاده از فرمت‌های مدرن WebP و lazy loading برای بهبود سرعت سایت و سئو.",
        category: "webdesign",
        categoryName: "طراحی سایت",
        date: "۲۸ دی ۱۴۰۳",
        readTime: "۶ دقیقه",
        author: "عرفان رحمتی",
        views: "۱,۷۰۰",
        icon: "fas fa-image"
    }
];

let currentCategory = 'all';
let currentSearch = '';

// تابع رندر کردن بلاگ‌ها (نسخه اصلاح شده با لینک صحیح)
function renderBlogs() {
    const blogGrid = document.getElementById('blogGrid');
    let filteredPosts = blogPosts;

    if (currentCategory !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === currentCategory);
    }

    if (currentSearch.trim() !== '') {
        filteredPosts = filteredPosts.filter(post =>
            post.title.includes(currentSearch) ||
            post.excerpt.includes(currentSearch)
        );
    }

    if (filteredPosts.length === 0) {
        blogGrid.innerHTML = `<div style="text-align: center; padding: 60px; grid-column: 1/-1;">متاسفانه مقاله‌ای یافت نشد.</div>`;
        return;
    }

    blogGrid.innerHTML = filteredPosts.map(post => `
        <div class="blog-card" data-category="${post.category}" data-id="${post.id}">
            <div class="blog-image">
                <i class="${post.icon}"></i>
                <span class="blog-category">${post.categoryName}</span>
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                    <span><i class="fas fa-clock"></i> ${post.readTime}</span>
                    <span><i class="fas fa-eye"></i> ${post.views} بازدید</span>
                </div>
                <h3 class="blog-title">
                    <a href="blog-single.html?id=${post.id}">${post.title}</a>
                </h3>
                <p class="blog-excerpt">${post.excerpt.substring(0, 120)}...</p>
                <a href="blog-single.html?id=${post.id}" class="blog-readmore">
                    ادامه مطلب <i class="fas fa-arrow-left"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// تابع رندر پست‌های محبوب
function renderPopularPosts() {
    const popularPostsDiv = document.getElementById('popularPosts');
    const topPosts = [...blogPosts].sort((a, b) => parseInt(b.views) - parseInt(a.views)).slice(0, 4);
    popularPostsDiv.innerHTML = topPosts.map(post => `
                <a href="blog-single.html?id=${post.id}" class="popular-post">
                    <div class="popular-post-icon">
                        <i class="${post.icon}"></i>
                    </div>
                    <div class="popular-post-info">
                        <h4>${post.title.substring(0, 45)}...</h4>
                        <span>${post.date}</span>
                    </div>
                </a>
            `).join('');
}

// تابع رندر برچسب‌ها
function renderTags() {
    const tagsCloud = document.getElementById('tagsCloud');
    const tags = ['برنامه‌نویسی', 'طراحی سایت', 'اپلیکیشن', 'سئو', 'هوش مصنوعی', 'لاراول', 'فلاتر', 'ری‌اکت'];
    tagsCloud.innerHTML = tags.map(tag => `<a href="#" class="tag" data-tag="${tag}">${tag}</a>`).join('');
}

// رویدادهای جستجو و دسته‌بندی
document.getElementById('searchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderBlogs();
});

document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderBlogs();
    });
});

// ========== دارک/لایت مود ==========
(function () {
    const themeToggle = document.getElementById('themeToggle');
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const mobileThemeIcon = document.getElementById('mobileThemeIcon');

    function updateIcons(isDark) {
        if (themeIcon) {
            themeIcon.classList.remove(isDark ? 'fa-moon' : 'fa-sun');
            themeIcon.classList.add(isDark ? 'fa-sun' : 'fa-moon');
        }
        if (mobileThemeIcon) {
            mobileThemeIcon.classList.remove(isDark ? 'fa-moon' : 'fa-sun');
            mobileThemeIcon.classList.add(isDark ? 'fa-sun' : 'fa-moon');
        }
    }

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.remove('light');
        document.body.classList.add('dark');
        updateIcons(true);
    }

    function toggleTheme() {
        if (document.body.classList.contains('light')) {
            document.body.classList.remove('light');
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            updateIcons(true);
        } else {
            document.body.classList.remove('dark');
            document.body.classList.add('light');
            localStorage.setItem('theme', 'light');
            updateIcons(false);
        }
    }

    if (themeToggle) themeToggle.onclick = toggleTheme;
    if (mobileThemeToggle) mobileThemeToggle.onclick = toggleTheme;
})();

// ========== منوی موبایل ==========
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');
const closeMobileNav = document.getElementById('closeMobileNav');

function openMobileMenu() {
    if (mobileNav) mobileNav.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('active');
    if (hamburgerBtn) hamburgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    if (mobileNav) mobileNav.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('active');
    if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    document.body.style.overflow = '';
}

if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileMenu);
if (closeMobileNav) closeMobileNav.addEventListener('click', closeMobileMenu);
if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) closeMobileMenu();
});

// مقداردهی اولیه
renderBlogs();
renderPopularPosts();
renderTags();