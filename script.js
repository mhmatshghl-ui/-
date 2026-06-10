/* ===== Course Data & LocalStorage Setup ===== */
var defaultCourses = [
    { id: 1, title: "أساسيات البرمجة بلغة بايثون", desc: "تعلّم أساسيات البرمجة والخوارزميات وهياكل البيانات باستخدام لغة بايثون من الصفر حتى بناء مشاريع تطبيقية حقيقية", category: "programming", categoryLabel: "البرمجة", duration: "40 ساعة", level: "مبتدئ", levelClass: "beginner", image: "image/بايثون.png" },
    { id: 2, title: "تصميم واجهات المستخدم (UI Design)", desc: "احترف تصميم واجهات المستخدم وتجربة المستخدم باستخدام أحدث الأدوات والمبادئ التصميمية لإنشاء تصاميم احترافية وجذابة", category: "web", categoryLabel: "تطوير الويب", duration: "35 ساعة", level: "مبتدئ", levelClass: "beginner", image: "image/تصميم واجهة.png" },
    { id: 3, title: "الأمن السيبراني وحماية الأنظمة", desc: "دورة شاملة في أمن المعلومات وحماية الأنظمة والشبكات من التهديدات الإلكترونية مع تطبيقات عملية وسيناريوهات واقعية", category: "cybersecurity", categoryLabel: "الأمن السيبراني", duration: "50 ساعة", level: "متوسط", levelClass: "intermediate", image: "image/الامن السيبراني.png" },
    { id: 4, title: "الاختراق الأخلاقي واختبار الثغرات", desc: "تعلم تقنيات الاختراق الأخلاقي واكتشاف الثغرات الأمنية وتقييم مدى حماية الأنظمة وفقًا لمعايير الأمن السيبراني العالمية", category: "cybersecurity", categoryLabel: "الأمن السيبراني", duration: "60 ساعة", level: "متقدم", levelClass: "advanced", image: "image/ثغرات.png" },
    { id: 5, title: "الذكاء الاصطناعي وتعلم الآلة", desc: "استكشف عالم الذكاء الاصطناعي وتعلم الآلة وبناء النماذج التنبؤية ومعالجة البيانات الضخمة باستخدام Python و TensorFlow", category: "ai", categoryLabel: "الذكاء الاصطناعي", duration: "70 ساعة", level: "متقدم", levelClass: "advanced", image: "image/ذكاء اصطناعي.png" },
    { id: 6, title: "قواعد البيانات SQL", desc: "تعلّم تصميم وإدارة قواعد البيانات العلائقية باستخدام SQL مع تطبيقات عملية في إنشاء الاستعلامات وتحسين الأداء", category: "databases", categoryLabel: "قواعد البيانات", duration: "30 ساعة", level: "مبتدئ", levelClass: "beginner", image: "image/بيانات.png" },
    { id: 7, title: "تطبيقات الحاسوب", desc: "دورة شاملة في استخدام تطبيقات الحاسوب الأساسية والمتقدمة بما يشمل برامج أوفيس وإدارة الملفات والأنظمة التشغيلية وتطبيقات الإنتاجية المهنية", category: "apps", categoryLabel: "التطبيقات", duration: "30 ساعة", level: "مبتدئ", levelClass: "beginner", image: "image/تطبيقات.png" },
    { id: 8, title: "الشبكات", desc: "تعلّم أساسيات الشبكات وبروتوكولات الاتصال وتصميم وإدارة البنية التحتية للشبكات مع إعداد خوادم وأجهزة التوجيه وأساسيات Cisco", category: "networks", categoryLabel: "الشبكات", duration: "45 ساعة", level: "متوسط", levelClass: "intermediate", image: "image/الشبكات.png" }
];

var COURSE_DB_KEY = 'innovation_hall_courses';
if (!localStorage.getItem(COURSE_DB_KEY)) { localStorage.setItem(COURSE_DB_KEY, JSON.stringify(defaultCourses)); }
function getCourses() { return JSON.parse(localStorage.getItem(COURSE_DB_KEY)) || []; }
function saveCoursesToDB(courses) { localStorage.setItem(COURSE_DB_KEY, JSON.stringify(courses)); }

var GOOGLE_FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSctgsJKB51ic6GKX6jf1GkAdwharyhDTsbliPU-LFonHGo7oA/viewform?usp=publish-editor";
function openCourseForm(courseName) { window.open(GOOGLE_FORM_LINK, '_blank'); }

// ===== Trainers Database =====
var defaultTrainers = [
    { id: 1, name: "المهندس عاطف الحلو", desc: "خبير في البرمجة وتطوير البرمجيات، يمتلك خبرة واسعة في تدريس لغات البرمجة المتعددة وتطوير الحلول التقنية المتكاملة، ويتميز بأسلوبه العملي في توصيل المفاهيم البرمجية المعقدة ببساطة ووضوح", gender: "male" },
    { id: 2, name: "المهندسة رندة القدومي", desc: "متخصصة في الأمن السيبراني وحماية المعلومات، مع خبرة عملية واسعة في اختبار الاختراق وتأمين الأنظمة والشبكات، وتعمل على نقل خبرتها الميدانية إلى الطلاب من خلال سيناريوهات واقعية وتطبيقات عملية", gender: "female" },
    { id: 3, name: "المهندسة لينا أبو فضالة", desc: "خبيرة في الذكاء الاصطناعي وتعلم الآلة، مع خبرة متميزة في تطوير النماذج التنبؤية ومعالجة البيانات الضخمة، وتسعى لتمكين الطلاب من فهم وتطبيق تقنيات الذكاء الاصطناعي في حلول واقعية مبتكرة", gender: "female" }
];
var TRAINER_DB_KEY = 'innovation_hall_trainers';
if (!localStorage.getItem(TRAINER_DB_KEY)) { localStorage.setItem(TRAINER_DB_KEY, JSON.stringify(defaultTrainers)); }
function getTrainers() { return JSON.parse(localStorage.getItem(TRAINER_DB_KEY)) || []; }
function saveTrainersToDB(trainers) { localStorage.setItem(TRAINER_DB_KEY, JSON.stringify(trainers)); }

// ===== Activities Database =====
var defaultActivities = [
    { id: 1, title: "هاكاثون الإبداع التقني", desc: "مسابقة برمجية على مدار 48 ساعة لتطوير حلول تقنية مبتكرة", date: "15 محرم 1446هـ", image: "image/1.png" },
    { id: 2, title: "ورشة الأمن السيبراني", desc: "ورشة تفاعلية لتعلم أساسيات حماية الأنظمة والشبكات", date: "5 صفر 1446هـ", image: "image/2.png" },
    { id: 3, title: "مسابقة البرمجة التنافسية", desc: "مسابقة تنافسية في حل المشكلات البرمجية بخوارزميات متقدمة", date: "20 ربيع الأول 1446هـ", image: "image/3.png" }
];
var ACTIVITY_DB_KEY = 'innovation_hall_activities';
if (!localStorage.getItem(ACTIVITY_DB_KEY)) { localStorage.setItem(ACTIVITY_DB_KEY, JSON.stringify(defaultActivities)); }
function getActivities() { return JSON.parse(localStorage.getItem(ACTIVITY_DB_KEY)) || []; }
function saveActivitiesToDB(activities) { localStorage.setItem(ACTIVITY_DB_KEY, JSON.stringify(activities)); }

/* ===== Loading Screen ===== */
window.addEventListener("load", function () {
    var loadScreen = document.getElementById("loading-screen");
    if(loadScreen) {
        document.body.classList.add("loading");
        setTimeout(function () { loadScreen.classList.add("hidden"); document.body.classList.remove("loading"); }, 2000);
    }
});

/* ===== Navigation ===== */
var navbar = document.getElementById("navbar"); var menuToggle = document.getElementById("menu-toggle"); var navLinks = document.getElementById("nav-links"); var navOverlay = document.getElementById("nav-overlay"); var navLinkItems = document.querySelectorAll(".nav-link");
if(menuToggle) { menuToggle.addEventListener("click", function () { menuToggle.classList.toggle("active"); navLinks.classList.toggle("active"); navOverlay.classList.toggle("active"); document.body.classList.toggle("loading"); }); }
if(navOverlay) navOverlay.addEventListener("click", closeMenu);
navLinkItems.forEach(function (l) { l.addEventListener("click", closeMenu); });
function closeMenu() { if(!menuToggle) return; menuToggle.classList.remove("active"); navLinks.classList.remove("active"); navOverlay.classList.remove("active"); document.body.classList.remove("loading"); }
if(navbar) window.addEventListener("scroll", function () { navbar.classList.toggle("scrolled", window.scrollY > 50); });

/* Active Nav Link */
var sections = document.querySelectorAll("section[id]");
function updateActiveLink() { var scrollY = window.pageYOffset; sections.forEach(function (section) { var top = section.offsetTop - 100; var height = section.offsetHeight; var id = section.getAttribute("id"); if (scrollY >= top && scrollY < top + height) { navLinkItems.forEach(function (link) { link.classList.remove("active"); if (link.getAttribute("href") === "#" + id) link.classList.add("active"); }); } }); }
window.addEventListener("scroll", updateActiveLink);

/* ===== Dark Mode ===== */
var themeToggle = document.getElementById("theme-toggle"); var htmlEl = document.documentElement; var savedTheme = localStorage.getItem("theme") || "light"; htmlEl.setAttribute("data-theme", savedTheme); updateThemeIcon(savedTheme);
if(themeToggle) { themeToggle.addEventListener("click", function () { var current = htmlEl.getAttribute("data-theme"); var next = current === "dark" ? "light" : "dark"; htmlEl.setAttribute("data-theme", next); localStorage.setItem("theme", next); updateThemeIcon(next); }); }
function updateThemeIcon(theme) { if(!themeToggle) return; themeToggle.querySelector("i").className = theme === "dark" ? "fas fa-sun" : "fas fa-moon"; }

/* ===== Particles ===== */
var canvas = document.getElementById("particle-canvas");
if(canvas) { var ctx = canvas.getContext("2d"); var particles = []; var particleCount = 50; var maxDist = 140; function resizeCanvas() { var hero = document.getElementById("hero"); if(!hero) return; canvas.width = hero.offsetWidth; canvas.height = hero.offsetHeight; } resizeCanvas(); window.addEventListener("resize", resizeCanvas); for (var i = 0; i < particleCount; i++) { particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 2 + 0.8, o: Math.random() * 0.5 + 0.15 }); } function animateParticles() { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(function (p, idx) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > canvas.width) p.vx *= -1; if (p.y < 0 || p.y > canvas.height) p.vy *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = "rgba(212,175,55," + p.o + ")"; ctx.fill(); for (var j = idx + 1; j < particles.length; j++) { var dx = p.x - particles[j].x, dy = p.y - particles[j].y; var dist = Math.sqrt(dx * dx + dy * dy); if (dist < maxDist) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = "rgba(212,175,55," + ((1 - dist / maxDist) * 0.12) + ")"; ctx.lineWidth = 0.5; ctx.stroke(); } } }); requestAnimationFrame(animateParticles); } animateParticles(); }

/* ===== Scroll & Counter Animations ===== */
var scrollObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add("visible"); scrollObserver.unobserve(entry.target); } }); }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
document.querySelectorAll(".scroll-animate").forEach(function (el) { scrollObserver.observe(el); });
var achievementsAnimated = new Set(); var achievementObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting && !achievementsAnimated.has(entry.target)) { achievementsAnimated.add(entry.target); animateCounter(entry.target); } }); }, { threshold: 0.3 });
document.querySelectorAll(".achievement-number").forEach(function (el) { achievementObserver.observe(el); });
function animateCounter(element) { var target = parseInt(element.getAttribute("data-target")); var current = 0, steps = 50, increment = target / steps; var timer = setInterval(function () { current += increment; if (current >= target) { current = target; clearInterval(timer); } element.textContent = Math.floor(current).toLocaleString("ar-SA"); }, 1800 / steps); }

/* ===== Course Rendering & Filtering ===== */
var coursesGrid = document.getElementById("courses-grid"); var courseSearch = document.getElementById("course-search"); var courseFilters = document.getElementById("course-filters"); var noResults = document.getElementById("no-results"); var currentFilter = "all"; var currentSearch = "";
function renderCourses(courses) { if(!coursesGrid) return; coursesGrid.innerHTML = ""; if (courses.length === 0) { noResults.classList.add("visible"); return; } noResults.classList.remove("visible"); courses.forEach(function (course, index) { var card = document.createElement("div"); card.className = "course-card"; card.style.animationDelay = (index * 0.1) + "s"; card.innerHTML = '<div class="course-image"><img src="' + course.image + '" alt="' + course.title + '" loading="lazy"><span class="course-level ' + course.levelClass + '">' + course.level + '</span><span class="course-category-badge">' + course.categoryLabel + '</span></div><div class="course-body"><h3>' + course.title + '</h3><p>' + course.desc + '</p><div class="course-meta"><span><i class="fas fa-clock"></i> ' + course.duration + '</span><span><i class="fas fa-signal"></i> ' + course.level + '</span></div><button class="course-enroll" onclick="openCourseForm(\'' + course.title.replace(/'/g, "\\'") + '\')">سجّل الآن</button></div>'; coursesGrid.appendChild(card); }); }
renderCourses(getCourses());
if(courseFilters) courseFilters.addEventListener("click", function (e) { if (e.target.classList.contains("filter-btn")) { courseFilters.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); }); e.target.classList.add("active"); currentFilter = e.target.getAttribute("data-filter"); filterCourses(); } });
if(courseSearch) courseSearch.addEventListener("input", function () { currentSearch = this.value.trim().toLowerCase(); filterCourses(); });
function filterCourses() { var courses = getCourses(); var filtered = courses.filter(function (c) { var matchCat = currentFilter === "all" || c.category === currentFilter; var matchSearch = currentSearch === "" || c.title.toLowerCase().indexOf(currentSearch) !== -1 || c.desc.toLowerCase().indexOf(currentSearch) !== -1 || c.categoryLabel.indexOf(currentSearch) !== -1; return matchCat && matchSearch; }); renderCourses(filtered); }

/* ===== Testimonials Carousel ===== */
var track = document.getElementById("testimonials-track");
if(track) { var cards = track.querySelectorAll(".testimonial-card"); var prevBtn = document.getElementById("prev-btn"); var nextBtn = document.getElementById("next-btn"); var dotsContainer = document.getElementById("testimonials-dots"); var currentSlide = 0; var totalSlides = cards.length; var autoSlideInterval; for (var d = 0; d < totalSlides; d++) { var dot = document.createElement("span"); dot.className = "dot" + (d === 0 ? " active" : ""); dot.setAttribute("data-index", d); dotsContainer.appendChild(dot); } var dots = dotsContainer.querySelectorAll(".dot"); function goToSlide(index) { if (index < 0) index = totalSlides - 1; if (index >= totalSlides) index = 0; currentSlide = index; track.style.transform = "translateX(" + (currentSlide * 100) + "%)"; dots.forEach(function (dot, i) { dot.classList.toggle("active", i === currentSlide); }); } prevBtn.addEventListener("click", function () { goToSlide(currentSlide + 1); resetAutoSlide(); }); nextBtn.addEventListener("click", function () { goToSlide(currentSlide - 1); resetAutoSlide(); }); dotsContainer.addEventListener("click", function (e) { if (e.target.classList.contains("dot")) { goToSlide(parseInt(e.target.getAttribute("data-index"))); resetAutoSlide(); } }); function startAutoSlide() { autoSlideInterval = setInterval(function () { goToSlide(currentSlide + 1); }, 5000); } function resetAutoSlide() { clearInterval(autoSlideInterval); startAutoSlide(); } startAutoSlide(); var slider = document.querySelector(".testimonials-slider"); if(slider) { slider.addEventListener("mouseenter", function () { clearInterval(autoSlideInterval); }); slider.addEventListener("mouseleave", function () { startAutoSlide(); }); var touchStartX = 0; slider.addEventListener("touchstart", function (e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true }); slider.addEventListener("touchend", function (e) { var diff = touchStartX - e.changedTouches[0].screenX; if (Math.abs(diff) > 50) { goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1); resetAutoSlide(); } }, { passive: true }); } }

/* ===== Lightbox ===== */
var lightbox = document.getElementById("lightbox");
if(lightbox) { var lightboxImg = document.getElementById("lightbox-img"); var lightboxTitle = document.getElementById("lightbox-title"); var lightboxDesc = document.getElementById("lightbox-desc"); var lightboxDate = document.getElementById("lightbox-date"); document.querySelectorAll(".activity-card").forEach(function (card) { card.addEventListener("click", function () { lightboxImg.src = this.querySelector("img").src; lightboxImg.alt = this.getAttribute("data-title"); lightboxTitle.textContent = this.getAttribute("data-title"); lightboxDesc.textContent = this.getAttribute("data-desc"); lightboxDate.innerHTML = '<i class="fas fa-calendar"></i> ' + this.getAttribute("data-date"); lightbox.classList.add("active"); document.body.style.overflow = "hidden"; }); }); document.querySelector(".lightbox-close").addEventListener("click", closeLightbox); lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); }); document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lightbox.classList.contains("active")) closeLightbox(); }); function closeLightbox() { lightbox.classList.remove("active"); document.body.style.overflow = ""; } }

/* ===== Back to Top ===== */
var backToTop = document.getElementById("back-to-top");
if(backToTop) { window.addEventListener("scroll", function () { backToTop.classList.toggle("visible", window.scrollY > 500); }); backToTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); }); }

/* ===== Contact Form ===== */
var contactForm = document.getElementById("contact-form");
if(contactForm) { var formSuccess = document.getElementById("form-success"); contactForm.addEventListener("submit", function (e) { e.preventDefault(); var name = document.getElementById("name").value.trim(); var email = document.getElementById("email").value.trim(); var phone = document.getElementById("phone").value.trim(); var subject = document.getElementById("subject").value; var message = document.getElementById("message").value.trim(); if (!name || !email || !phone || !subject || !message) return; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return; var btn = contactForm.querySelector("button[type='submit']"); btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...'; btn.disabled = true; setTimeout(function () { formSuccess.classList.add("visible"); contactForm.reset(); btn.innerHTML = '<i class="fas fa-paper-plane"></i> إرسال الرسالة'; btn.disabled = false; setTimeout(function () { formSuccess.classList.remove("visible"); }, 5000); }, 1500); }); }

/* ===== Year & Smooth Scroll ===== */
var yearEl = document.getElementById("current-year"); if (yearEl) yearEl.textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) { anchor.addEventListener("click", function (e) { e.preventDefault(); var id = this.getAttribute("href"); if (id === "#") return; var target = document.querySelector(id); if (target) window.scrollTo({ top: target.offsetTop - (navbar ? navbar.offsetHeight : 0), behavior: "smooth" }); }); });


/* =========================================================================================
   ===== AUTHENTICATION & ADMIN SYSTEM =============
   ========================================================================================= */
var Auth = {
    dbKey: 'innovation_hall_users_csv',
    sessionKey: 'innovation_hall_session',
    init: function() {
        if (!localStorage.getItem(this.dbKey)) {
            var adminPass = this.hashPassword("admin123"); 
            var csvContent = "المدير,admin@tech.jo," + adminPass + ",admin," + new Date().toLocaleDateString('ar-SA') + "\n";
            localStorage.setItem(this.dbKey, csvContent);
        }
        this.bindEvents();
        this.updateUI();
        // تم تعطيل الفحص هنا لكي لا يتم طرد الأدمن من صفحة admin.html
    },

    hashPassword: function(password) { var hash = 0, i, chr; if (password.length === 0) return hash.toString(); for (i = 0; i < password.length; i++) { chr = password.charCodeAt(i); hash = ((hash << 5) - hash) + chr; hash |= 0; } return 'hash_' + Math.abs(hash).toString(16); },
    getUsers: function() { var csv = localStorage.getItem(this.dbKey); if (!csv) return []; return csv.trim().split('\n').map(function(row) { var cols = row.split(','); return { name: cols[0], email: cols[1], password: cols[2], role: cols[3], date: cols[4] }; }); },
    saveUser: function(user) { var csv = localStorage.getItem(this.dbKey); var newRow = user.name + "," + user.email + "," + user.password + "," + user.role + "," + user.date + "\n"; csv += newRow; localStorage.setItem(this.dbKey, csv); },

    register: function(e) { 
        e.preventDefault(); var name = document.getElementById('reg-name').value.trim(); var email = document.getElementById('reg-email').value.trim(); var pass = document.getElementById('reg-password').value; var confirm = document.getElementById('reg-confirm').value; var errorEl = document.getElementById('register-error'); errorEl.style.display = 'none'; errorEl.textContent = ''; 
        if (!name || !email || !pass || !confirm) { errorEl.textContent = 'يرجى تعبئة جميع الحقول'; errorEl.style.display = 'block'; return; } if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errorEl.textContent = 'صيغة البريد الإلكتروني غير صحيحة'; errorEl.style.display = 'block'; return; } if (pass.length < 6) { errorEl.textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'; errorEl.style.display = 'block'; return; } if (pass !== confirm) { errorEl.textContent = 'كلمتا المرور غير متطابقتين'; errorEl.style.display = 'block'; return; } 
        var users = this.getUsers(); var exists = users.some(function(u) { return u.email === email; }); if (exists) { errorEl.textContent = 'هذا البريد الإلكتروني مسجل مسبقاً'; errorEl.style.display = 'block'; return; } 
        var newUser = { name: name, email: email, password: this.hashPassword(pass), role: 'user', date: new Date().toLocaleDateString('ar-SA') }; this.saveUser(newUser); 
        var card = document.querySelector('.auth-card'); card.innerHTML = '<div style="padding: 20px; text-align: center;"><i class="fas fa-check-circle" style="font-size: 48px; color: #22c55e; margin-bottom: 16px; display: block;"></i><h3 style="margin-bottom:8px">تم إنشاء الحساب بنجاح!</h3><p style="margin: 16px 0; color: var(--text-secondary);">سيتم تحويلك لصفحة تسجيل الدخول...</p></div>'; 
        setTimeout(function(){ Auth.redirectTo('login'); }, 2000); 
    },

    login: function(e) { 
        e.preventDefault(); var email = document.getElementById('login-email').value.trim(); var pass = document.getElementById('login-password').value; var errorEl = document.getElementById('login-error'); errorEl.style.display = 'none'; errorEl.textContent = ''; 
        if (!email || !pass) { errorEl.textContent = 'يرجى إدخال البريد وكلمة المرور'; errorEl.style.display = 'block'; return; } 
        var users = this.getUsers(); var hashedPass = this.hashPassword(pass); var user = users.find(function(u) { return u.email === email && u.password === hashedPass; }); 
        if (!user) { errorEl.textContent = 'البريد الإلكتروني أو كلمة المرور غير صحيحة'; errorEl.style.display = 'block'; return; } 
        sessionStorage.setItem(this.sessionKey, JSON.stringify({ name: user.name, email: user.email, role: user.role })); 
        if (user.role === 'admin') { this.redirectTo('admin'); } else { this.redirectTo('home'); } 
    },

    logout: function() { sessionStorage.removeItem(this.sessionKey); this.redirectTo('login'); },
    getSession: function() { var data = sessionStorage.getItem(this.sessionKey); return data ? JSON.parse(data) : null; },

    checkAdminPage: function() {
        var path = window.location.pathname;
        if (path.includes('admin')) {
            var session = this.getSession();
            if (!session || session.role !== 'admin') {
                window.location.href = 'login.html';
                return;
            }
            this.loadDashboard();
        }
    },

    loadDashboard: function() {
        var users = this.getUsers();
        var courses = getCourses();
        var usersTbody = document.getElementById('users-tbody');
        var coursesTbody = document.getElementById('courses-tbody');
        var totalUsersEl = document.getElementById('total-users');
        var totalCoursesEl = document.getElementById('total-courses');

        if(totalUsersEl) totalUsersEl.textContent = users.length;
        if(totalCoursesEl) totalCoursesEl.textContent = courses.length;

        if(usersTbody) {
            usersTbody.innerHTML = '';
            users.forEach(function(user) {
                var roleClass = user.role === 'admin' ? 'admin-role' : 'user-role';
                var roleName = user.role === 'admin' ? 'مدير' : 'مستخدم';
                usersTbody.innerHTML += '<tr><td>' + user.name + '</td><td>' + user.email + '</td><td><span class="badge-role ' + roleClass + '">' + roleName + '</span></td><td>' + user.date + '</td></tr>';
            });
        }

        if(coursesTbody) {
            coursesTbody.innerHTML = '';
            courses.forEach(function(course) {
                coursesTbody.innerHTML += '<tr><td><img src="' + course.image + '" alt="" class="course-img"></td><td>' + course.title + '</td><td>' + course.level + '</td><td>' + course.duration + '</td><td class="action-btns"><button class="btn-edit" onclick="Auth.editCourse(' + course.id + ')"><i class="fas fa-edit"></i> تعديل</button><button class="btn-danger" onclick="Auth.deleteCourse(' + course.id + ')"><i class="fas fa-trash"></i> حذف</button></td></tr>';
            });
        }
    },

    showCourseForm: function() { var container = document.getElementById('course-form-container'); if(container) { container.style.display = 'block'; document.getElementById('course-form-title').textContent = 'إضافة دورة جديدة'; document.getElementById('course-form').reset(); document.getElementById('course-id').value = ''; } },
    hideCourseForm: function() { var container = document.getElementById('course-form-container'); if(container) container.style.display = 'none'; },
    
    editCourse: function(id) {
        var courses = getCourses();
        var course = courses.find(function(c) { return c.id === id; });
        if(!course) return;
        
        this.showCourseForm();
        document.getElementById('course-form-title').textContent = 'تعديل الدورة: ' + course.title;
        document.getElementById('course-id').value = course.id;
        document.getElementById('course-title').value = course.title;
        document.getElementById('course-desc').value = course.desc;
        document.getElementById('course-category').value = course.category;
        document.getElementById('course-category-label').value = course.categoryLabel;
        document.getElementById('course-duration').value = course.duration;
        document.getElementById('course-level').value = course.level;
        document.getElementById('course-image').value = course.image;
    },

    saveCourse: function(e) {
        e.preventDefault();
        var id = document.getElementById('course-id').value;
        var level = document.getElementById('course-level').value;
        var levelClass = level === 'مبتدئ' ? 'beginner' : (level === 'متوسط' ? 'intermediate' : 'advanced');

        var courseData = {
            id: id ? parseInt(id) : Date.now(),
            title: document.getElementById('course-title').value,
            desc: document.getElementById('course-desc').value,
            category: document.getElementById('course-category').value,
            categoryLabel: document.getElementById('course-category-label').value,
            duration: document.getElementById('course-duration').value,
            level: level,
            levelClass: levelClass,
            image: document.getElementById('course-image').value
        };

        var courses = getCourses();
        if(id) {
            courses = courses.map(function(c) { return c.id === parseInt(id) ? courseData : c; });
        } else {
            courses.push(courseData);
        }
        
        saveCoursesToDB(courses);
        this.hideCourseForm();
        this.loadDashboard();
        alert('تم حفظ الدورة بنجاح!');
    },

    deleteCourse: function(id) {
        if(confirm('هل أنت متأكد من حذف هذه الدورة؟')) {
            var courses = getCourses().filter(function(c) { return c.id !== id; });
            saveCoursesToDB(courses);
            this.loadDashboard();
            alert('تم حذف الدورة!');
        }
    },

    updateUI: function() {
        var session = this.getSession(); var authNav = document.getElementById('auth-nav'); if (!authNav) return;
        if (session) {
            if (session.role === 'admin') {
                authNav.innerHTML = '<a href="admin.html" class="btn btn-primary btn-sm"><i class="fas fa-cogs"></i> لوحة التحكم</a><button onclick="Auth.logout()" class="btn btn-secondary btn-sm">خروج</button>';
            } else {
                authNav.innerHTML = '<span class="nav-user">مرحباً، ' + session.name + '</span><button onclick="Auth.logout()" class="btn btn-secondary btn-sm">خروج</button>';
            }
        } else {
            authNav.innerHTML = '<a href="login.html" class="btn btn-primary btn-sm">تسجيل الدخول</a>';
        }
    },

    redirectTo: function(page) { if (page === 'admin') window.location.href = 'admin.html'; else if (page === 'login') window.location.href = 'login.html'; else if (page === 'register') window.location.href = 'register.html'; else window.location.href = 'index.html'; },
    bindEvents: function() { var loginForm = document.getElementById('login-form'); if (loginForm) loginForm.addEventListener('submit', this.login.bind(this)); var registerForm = document.getElementById('register-form'); if (registerForm) registerForm.addEventListener('submit', this.register.bind(this)); }
};

// ================= Inline Admin Panel Logic (Edit Mode) =================
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. تشغيل نظام الدخول
    Auth.init();

    // 2. تشغيل زر الأدمن في الصفحة الرئيسية
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const adminModal = document.getElementById('admin-modal');
    const adminModalClose = document.getElementById('admin-modal-close');
    const adminPasswordInput = document.getElementById('admin-password-input');
    const adminSubmitBtn = document.getElementById('admin-submit-btn');
    const adminError = document.getElementById('admin-error');
    const adminToolbar = document.getElementById('admin-toolbar');
    const adminLogoutBtn = document.getElementById('admin-logout-btn');
    const adminSaveBtn = document.getElementById('admin-save-btn');

    if(adminLoginBtn) {
        const ADMIN_PASSWORD = 'admin123';

        adminLoginBtn.addEventListener('click', function() {
            adminModal.classList.add('active');
            adminPasswordInput.value = '';
            adminError.style.display = 'none';
        });

        if(adminModalClose) adminModalClose.addEventListener('click', function() { adminModal.classList.remove('active'); });

        if(adminSubmitBtn) {
            adminSubmitBtn.addEventListener('click', function() {
                if (adminPasswordInput.value === ADMIN_PASSWORD) {
                    document.body.classList.add('admin-mode');
                    adminToolbar.classList.add('active');
                    adminLoginBtn.style.display = 'none';
                    document.querySelectorAll('.editable').forEach(function(el) { el.setAttribute('contenteditable', 'true'); });
                    adminModal.classList.remove('active');
                } else {
                    adminError.style.display = 'block';
                }
            });
        }

        if(adminLogoutBtn) {
            adminLogoutBtn.addEventListener('click', function() {
                document.body.classList.remove('admin-mode');
                adminToolbar.classList.remove('active');
                adminLoginBtn.style.display = 'block';
                document.querySelectorAll('.editable').forEach(function(el) { el.setAttribute('contenteditable', 'false'); });
            });
        }

        if(adminSaveBtn) {
            adminSaveBtn.addEventListener('click', function() {
                const savedData = {};
                document.querySelectorAll('.editable').forEach(function(el) {
                    if(el.id) savedData[el.id] = el.innerHTML;
                });
                localStorage.setItem('techCreativityData', JSON.stringify(savedData));
                alert('تم حفظ التعديلات بنجاح!');
            });
        }
    }

    // 3. تحميل التعديلات النصية المحفوظة
    const savedData = localStorage.getItem('techCreativityData');
    if(savedData) {
        try {
            const data = JSON.parse(savedData);
            for(const id in data) {
                const el = document.getElementById(id);
                if(el) el.innerHTML = data[id];
            }
        } catch(e) {}
    }
});