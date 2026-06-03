// ========== داده‌های کامل ۶ مقاله ==========
const postsData = {
    1: {
        id: 1,
        title: "۱۰ تکنیک طلایی برای افزایش سرعت سایت در سال ۲۰۲۵",
        category: "طراحی سایت",
        categoryEn: "webdesign",
        date: "۱۵ فروردین ۱۴۰۴",
        readTime: "۸ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "برنامه‌نویس ارشد و مدیر فنی PixCore با بیش از ۵ سال تجربه در زمینه توسعه وب و بهینه‌سازی عملکرد.",
        views: "۳,۲۰۰",
        icon: "fas fa-globe",
        description: "سرعت سایت یکی از مهمترین فاکتورهای رتبه‌بندی در گوگل است. در این مقاله ۱۰ روش عملی برای افزایش سرعت سایت را آموزش می‌دهیم.",
        keywords: "سرعت سایت, بهینه سازی سایت, Core Web Vitals, PageSpeed",
        content: `
                    <p>سرعت بارگذاری سایت نه تنها بر تجربه کاربری تأثیر مستقیم دارد، بلکه یکی از مهمترین فاکتورهای رتبه‌بندی در موتورهای جستجو مانند گوگل است. در این مقاله به بررسی ۱۰ تکنیک عملی و اثبات‌شده برای افزایش سرعت سایت شما می‌پردازیم.</p>
                    
                    <h2>۱. استفاده از CDN (شبکه توزیع محتوا)</h2>
                    <p>CDN با توزیع محتوای سایت شما در سرورهای مختلف در سراسر جهان، زمان بارگذاری را برای کاربران مناطق مختلف کاهش می‌دهد. سرویس‌هایی مانند Cloudflare و AWS CloudFront گزینه‌های مناسبی هستند.</p>
                    
                    <h2>۲. بهینه‌سازی تصاویر</h2>
                    <p>تصاویر معمولاً بیشترین حجم یک صفحه وب را تشکیل می‌دهند. استفاده از فرمت‌های مدرن مانند WebP، فشرده‌سازی تصاویر و پیاده‌سازی Lazy Loading می‌تواند تأثیر چشمگیری در کاهش زمان بارگذاری داشته باشد.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-lightbulb" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>نکته مهم:</strong> ابزارهایی مانند TinyPNG و ImageOptim می‌توانند حجم تصاویر شما را بدون کاهش کیفیت محسوس، تا ۷۰٪ کاهش دهند.
                    </div>
                    
                    <h2>۳. کاهش درخواست‌های HTTP</h2>
                    <p>هر فایل CSS، JavaScript و تصویر یک درخواست HTTP جداگانه ایجاد می‌کند. با合并 فایل‌های CSS و JS و استفاده از اسپرایت برای تصاویر کوچک، تعداد درخواست‌ها را کاهش دهید.</p>
                    
                    <h2>۴. فعال کردن کش مرورگر</h2>
                    <p>با تنظیم هدرهای کش مناسب، مرورگر کاربران فایل‌های استاتیک را ذخیره کرده و در بازدیدهای بعدی نیازی به دانلود مجدد نیست.</p>
                    
                    <h2>۵. استفاده از DNS Prefetch و Preconnect</h2>
                    <p>این تکنیک‌ها به مرورگر اجازه می‌دهند قبل از درخواست واقعی، اتصال به دامنه‌های خارجی را برقرار کند.</p>
                    
                    <h3>کلام آخر</h3>
                    <p>بهینه‌سازی سرعت یک فرآیند مداوم است. با استفاده از ابزارهایی مانند Google PageSpeed Insights و GTmetrix می‌توانید عملکرد سایت خود را به طور مداوم پایش کنید.</p>
                `
    },
    2: {
        id: 2,
        title: "Flutter vs React Native: کدام برای پروژه شما مناسب است؟",
        category: "اپلیکیشن",
        categoryEn: "app",
        date: "۲۰ اسفند ۱۴۰۳",
        readTime: "۱۲ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "توسعه‌دهنده ارشد اپلیکیشن‌های موبایل با تخصص در Flutter و Swift.",
        views: "۲,۸۰۰",
        icon: "fas fa-mobile-alt",
        description: "مقایسه کامل دو فریمورک محبوب توسعه اپلیکیشن‌های موبایل و بررسی مزایا و معایب هر کدام.",
        keywords: "Flutter, React Native, توسعه اپلیکیشن موبایل, کراس پلتفرم",
        content: `
                    <p>انتخاب فریمورک مناسب برای توسعه اپلیکیشن موبایل یکی از مهمترین تصمیماتی است که تأثیر بلندمدتی بر پروژه شما خواهد داشت. در این مقاله به مقایسه دقیق دو فریمورک محبوب Flutter و React Native می‌پردازیم.</p>
                    
                    <h2>معرفی Flutter</h2>
                    <p>Flutter محصول گوگل است که از زبان Dart استفاده می‌کند. این فریمورک با رویکرد "همه چیز ویجت است" طراحی شده و امکان ساخت اپلیکیشن‌های زیبا با عملکرد بالا را فراهم می‌کند.</p>
                    
                    <h2>معرفی React Native</h2>
                    <p>React Native محصول فیسبوک است که از React و JavaScript استفاده می‌کند. این فریمورک به توسعه‌دهندگان وب اجازه می‌دهد با دانش قبلی خود اپلیکیشن موبایل بسازند.</p>
                    
                    <h2>مقایسه عملکرد</h2>
                    <p>Flutter از کامپایل به کد ماشین استفاده می‌کند در حالی که React Native از پل ارتباطی (Bridge) برای ارتباط با کدهای Native استفاده می‌کند. در نتیجه Flutter معمولاً عملکرد بهتری دارد.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-chart-line" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>نتیجه مقایسه:</strong> اگر عملکرد و انیمیشن‌های روان اولویت شماست، Flutter انتخاب بهتری است. اگر تیم شما تجربه JavaScript دارد، React Native گزینه مناسبی است.
                    </div>
                    
                    <h2>جامعه و پشتیبانی</h2>
                    <p>React Native به دلیل قدمت بیشتر و استفاده توسط شرکت‌های بزرگ، جامعه بزرگتری دارد. اما Flutter نیز به سرعت در حال رشد است و پشتیبانی گوگل را پشت سر خود دارد.</p>
                `
    },
    3: {
        id: 3,
        title: "راهنمای جامع سئو فنی: از ۰ تا ۱۰۰",
        category: "سئو",
        categoryEn: "seo",
        date: "۵ اسفند ۱۴۰۳",
        readTime: "۱۵ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "متخصص سئو و بهینه‌سازی سایت با بیش از ۴ سال تجربه در پروژه‌های بزرگ.",
        views: "۴,۵۰۰",
        icon: "fas fa-chart-line",
        description: "آموزش کامل سئو فنی شامل بهینه‌سازی ساختار سایت، Core Web Vitals، نقشه سایت و فایل robots.txt.",
        keywords: "سئو فنی, Core Web Vitals, بهینه سازی سایت, نقشه سایت",
        content: `
                    <p>سئو فنی پایه و اساس هر استراتژی موفق سئو است. در این راهنمای جامع، تمام جنبه‌های سئو فنی را به صورت گام به گام آموزش می‌دهیم.</p>
                    
                    <h2>۱. خزش و ایندکس</h2>
                    <p>اولین قدم در سئو فنی، اطمینان از این است که گوگل می‌تواند صفحات شما را پیدا کرده و ایندکس کند. استفاده از فایل robots.txt و نقشه سایت XML ضروری است.</p>
                    
                    <h2>۲. ساختار URL</h2>
                    <p>URLهای کوتاه، توصیفی و دارای کلمات کلیدی می‌توانند به درک بهتر محتوای صفحه توسط گوگل کمک کنند. از استفاده از کاراکترهای اضافی و پارامترهای غیرضروری خودداری کنید.</p>
                    
                    <h2>۳. Core Web Vitals</h2>
                    <p>معیارهای Core Web Vitals شامل Largest Contentful Paint (LCP)، First Input Delay (FID) و Cumulative Layout Shift (CLS) هستند که گوگل برای اندازه‌گیری تجربه کاربری از آنها استفاده می‌کند.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-chart-simple" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>مقادیر هدف Core Web Vitals:</strong><br>
                        LCP: کمتر از ۲.۵ ثانیه<br>
                        FID: کمتر از ۱۰۰ میلی‌ثانیه<br>
                        CLS: کمتر از ۰.۱
                    </div>
                    
                    <h2>۴. داده‌های ساختاریافته (Schema Markup)</h2>
                    <p>اضافه کردن داده‌های ساختاریافته به صفحات باعث می‌شود گوگل محتوای شما را بهتر درک کرده و نتایج غنی (Rich Snippets) را نمایش دهد.</p>
                `
    },
    4: {
        id: 4,
        title: "معماری تمیز (Clean Architecture) در ASP.NET Core",
        category: "برنامه‌نویسی",
        categoryEn: "programming",
        date: "۲۱ بهمن ۱۴۰۳",
        readTime: "۱۰ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "توسعه‌دهنده ارشد بک‌اند با تخصص در ASP.NET Core و معماری نرم‌افزار.",
        views: "۱,۹۰۰",
        icon: "fas fa-code",
        description: "آموزش پیاده‌سازی معماری تمیز در پروژه‌های ASP.NET Core برای داشتن کدهای تمیز، قابل نگهداری و مقیاس‌پذیر.",
        keywords: "Clean Architecture, ASP.NET Core, معماری نرم افزار, Domain Driven Design",
        content: `
                    <p>معماری تمیز (Clean Architecture) رویکردی برای طراحی نرم‌افزار است که لایه‌های مختلف برنامه را از یکدیگر جدا کرده و وابستگی‌ها را به سمت داخل هدایت می‌کند.</p>
                    
                    <h2>لایه‌های معماری تمیز</h2>
                    <ul>
                        <li><strong>لایه Domain:</strong> شامل موجودیت‌های کسب‌وکار و قوانین اصلی</li>
                        <li><strong>لایه Application:</strong> شامل موارد استفاده و واسط‌های لایه‌های بیرونی</li>
                        <li><strong>لایه Infrastructure:</strong> پیاده‌سازی دسترسی به داده و سرویس‌های خارجی</li>
                        <li><strong>لایه Presentation:</strong> API، UI و ورودی/خروجی برنامه</li>
                    </ul>
                    
                    <h2>مزایای استفاده از معماری تمیز</h2>
                    <p>این معماری باعث می‌شود کد شما تست‌پذیرتر، قابل نگهداری‌تر و مستقل از فریمورک‌ها و پایگاه داده باشد. همچنین تغییر در یک لایه تأثیر کمتری بر لایه‌های دیگر دارد.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-cube" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>اصل اصلی:</strong> وابستگی‌ها باید به سمت داخل باشند. لایه‌های داخلی نباید از لایه‌های بیرونی مطلع باشند.
                    </div>
                    
                    <h2>پیاده‌سازی در ASP.NET Core</h2>
                    <p>برای پیاده‌سازی این معماری در ASP.NET Core، پروژه خود را به چندین لایه مجزا تقسیم کنید و از Dependency Injection برای تزریق وابستگی‌ها استفاده نمایید.</p>
                `
    },
    5: {
        id: 5,
        title: "کاربرد هوش مصنوعی در صنعت کشاورزی: پروژه تشخیص برنج",
        category: "هوش مصنوعی",
        categoryEn: "ai",
        date: "۱۰ بهمن ۱۴۰۳",
        readTime: "۷ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "متخصص هوش مصنوعی و پردازش تصویر با تجربه در پروژه‌های صنعتی.",
        views: "۲,۳۰۰",
        icon: "fas fa-brain",
        description: "بررسی کاربردهای هوش مصنوعی و پردازش تصویر در کشاورزی دقیق با معرفی پروژه موفق تشخیص کیفیت برنج.",
        keywords: "هوش مصنوعی, پردازش تصویر, کشاورزی دقیق, تشخیص برنج, TensorFlow",
        content: `
                    <p>هوش مصنوعی و یادگیری ماشین انقلابی در صنعت کشاورزی ایجاد کرده‌اند. در این مقاله به بررسی پروژه موفق "برنجک" می‌پردازیم که با دقت ۹۶٪ کیفیت برنج را تشخیص می‌دهد.</p>
                    
                    <h2>چالش تشخیص کیفیت برنج</h2>
                    <p>به طور سنتی، تشخیص کیفیت برنج توسط کارشناسان خبره و به صورت چشمی انجام می‌شود که زمان‌بر و مستعد خطای انسانی است. هوش مصنوعی می‌تواند این فرآیند را خودکار کند.</p>
                    
                    <h2>روش پیاده‌سازی</h2>
                    <p>در این پروژه از شبکه‌های عصبی کانولوشنال (CNN) و کتابخانه TensorFlow استفاده شده است. بیش از ۱۰,۰۰۰ تصویر از دانه‌های برنج با کیفیت‌های مختلف جمع‌آوری و برچسب‌گذاری شد.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-microchip" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>دقت مدل نهایی:</strong> مدل پس از آموزش به دقت ۹۶٪ در تشخیص ۵ دسته مختلف کیفیت برنج دست یافت.
                    </div>
                    
                    <h2>نتایج و مزایا</h2>
                    <p>این سیستم می‌تواند سرعت تشخیص را تا ۲۰ برابر افزایش داده و هزینه‌های نیروی انسانی را کاهش دهد. همچنین خطای انسانی را به حداقل می‌رساند.</p>
                `
    },
    6: {
        id: 6,
        title: "بهترین روش‌های بهینه‌سازی تصاویر برای سئو و تجربه کاربری",
        category: "طراحی سایت",
        categoryEn: "webdesign",
        date: "۲۸ دی ۱۴۰۳",
        readTime: "۶ دقیقه",
        author: "عرفان رحمتی",
        authorBio: "طراح و توسعه‌دهنده فرانت‌اند با تخصص در بهینه‌سازی عملکرد.",
        views: "۱,۷۰۰",
        icon: "fas fa-image",
        description: "آموزش فشرده‌سازی تصاویر، استفاده از فرمت‌های مدرن WebP و lazy loading برای بهبود سرعت سایت و سئو.",
        keywords: "بهینه سازی تصاویر, WebP, Lazy Loading, سئو تصاویر",
        content: `
                    <p>تصاویر بخش جدایی‌ناپذیر هر سایتی هستند اما در عین حال بزرگترین عامل کندی صفحه نیز محسوب می‌شوند. در این مقاله روش‌های بهینه‌سازی تصاویر را آموزش می‌دهیم.</p>
                    
                    <h2>۱. انتخاب فرمت مناسب</h2>
                    <p>فرمت‌های مدرن مانند WebP و AVIF نسبت به JPEG و PNG کیفیت بالاتر با حجم کمتر ارائه می‌دهند. استفاده از این فرمت‌ها می‌تواند حجم تصاویر را تا ۳۰٪ کاهش دهد.</p>
                    
                    <h2>۲. فشرده‌سازی تصاویر</h2>
                    <p>ابزارهایی مانند TinyPNG، ImageOptim و Squoosh می‌توانند بدون کاهش کیفیت محسوس، حجم تصاویر را کاهش دهند.</p>
                    
                    <h2>۳. Lazy Loading</h2>
                    <p>با استفاده از Lazy Loading، تصاویر خارج از ناحیه دید کاربر تنها زمانی بارگذاری می‌شوند که کاربر به آنها اسکرول کند. این کار زمان بارگذاری اولیه صفحه را کاهش می‌دهد.</p>
                    
                    <div class="highlight-box">
                        <i class="fas fa-image" style="color: var(--accent); font-size: 20px; margin-bottom: 10px; display: block;"></i>
                        <strong>نکته سئو:</strong> حتماً از attribute alt برای تصاویر استفاده کنید. این متن به گوگل برای درک محتوای تصویر و به کاربران نابینا کمک می‌کند.
                    </div>
                    
                    <h2>۴. Responsive Images</h2>
                    <p>با استفاده از تگ <code>picture</code> یا attribute <code>srcset</code> می‌توانید نسخه‌های مختلف یک تصویر را برای دستگاه‌های با اندازه صفحه متفاوت ارائه دهید.</p>
                `
    }
};

// دریافت ID از URL
const urlParams = new URLSearchParams(window.location.search);
const postId = parseInt(urlParams.get('id')) || 1;
const post = postsData[postId];

// به‌روزرسانی تگ‌های SEO
if (post) {
    document.title = `${post.title} | PixCore وبلاگ`;
    document.getElementById('metaDescription').setAttribute('content', post.description);
    document.getElementById('metaKeywords').setAttribute('content', post.keywords);
    document.getElementById('ogTitle').setAttribute('content', post.title);
    document.getElementById('ogDescription').setAttribute('content', post.description);
    document.getElementById('canonicalUrl').setAttribute('href', `https://pixcore.ir/blog-single.html?id=${postId}`);
}

// رندر صفحه
function renderBlogSingle() {
    if (!post) return;

    const container = document.getElementById('blogSingleContainer');
    const relatedPosts = Object.values(postsData).filter(p => p.id !== postId && p.category === post.category).slice(0, 3);

    container.innerHTML = `
                <div class="back-to-blog">
                    <a href="blog.html" class="back-link"><i class="fas fa-arrow-right"></i> بازگشت به وبلاگ</a>
                </div>
                
                <article>
                    <div class="blog-header">
                        <div class="blog-category-badge">${post.category}</div>
                        <h1 class="blog-title-single">${post.title}</h1>
                        <div class="blog-meta-single">
                            <span><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                            <span><i class="fas fa-clock"></i> زمان مطالعه: ${post.readTime}</span>
                            <span><i class="fas fa-eye"></i> ${post.views} بازدید</span>
                            <span><i class="fas fa-user"></i> نویسنده: ${post.author}</span>
                        </div>
                        <div class="blog-featured-icon">
                            <i class="${post.icon}"></i>
                        </div>
                    </div>
                    
                    <div class="blog-content-single">
                        ${post.content}
                        
                        <div class="blog-tags">
                            <span class="blog-tag">${post.category}</span>
                            <span class="blog-tag">آموزش</span>
                            <span class="blog-tag">تخصصی</span>
                            <span class="blog-tag">PixCore</span>
                        </div>
                    </div>
                    
                    <div class="author-box">
                        <div class="author-avatar">
                            <i class="fas fa-user-tie"></i>
                        </div>
                        <div class="author-info">
                            <h4>${post.author}</h4>
                            <p>${post.authorBio}</p>
                            <p style="margin-top: 8px;"><i class="fas fa-envelope" style="color: var(--accent);"></i> ${post.author === "عرفان رحمتی" ? "erfan@pixcore.ir" : "info@pixcore.ir"}</p>
                        </div>
                    </div>
                </article>
                
                ${relatedPosts.length > 0 ? `
                <div class="related-posts">
                    <h3 class="related-title">مقالات مرتبط</h3>
                    <div class="related-grid">
                        ${relatedPosts.map(p => `
                            <a href="blog-single.html?id=${p.id}" class="related-card">
    <i class="${p.icon}"></i>
    <h4>${p.title}</h4>
    <p>${p.description.substring(0, 80)}...</p>
    <span class="read-more-btn">
        ادامه مطلب <i class="fas fa-arrow-left"></i>
    </span>
</a>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
            `;
}

renderBlogSingle();

// دارک/لایت مود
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

// منوی موبایل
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
document.querySelectorAll('.mobile-nav-link').forEach(link => link.addEventListener('click', closeMobileMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 1024) closeMobileMenu(); });