import { AppService } from '../../services/AppService.js';
import { encryptValue, decryptValue } from '../../utils/encryption.js';

const appService = new AppService();
const state = {
  language: 'en',
  theme: 'dark',
  user: null,
  currentView: 'home',
};

const translations = {
  en: {
    loading: 'Preparing the city intelligence layer…',
    nav: { home: 'Home', dashboard: 'Dashboard', leaderboard: 'Leaderboard', admin: 'Admin', login: 'Login' },
    hero: { badge: 'AI-powered civic cleanups', title: 'Smart waste detection & reporting for cleaner cities.', subtitle: 'Report waste instantly, earn rewards, and help municipalities respond faster with AI-assisted insights.', cta1: 'Report Waste', cta2: 'Explore Platform', stat1: 'Reports submitted', stat2: '% faster resolution', stat3: 'Tons cleaned' },
    sections: { how: 'How it works', howDesc: 'Three effortless steps from detection to cleanup.', features: 'Premium features', featuresDesc: 'Everything built for speed, trust, and measurable impact.', gallery: 'Showcase', galleryDesc: 'A premium experience across desktop, tablet, and mobile.', testimonials: 'Community stories' },
    steps: { oneTitle: 'Capture', oneText: 'Upload images, video, or voice notes directly from your device.', twoTitle: 'AI Analyze', twoText: 'The platform classifies waste, estimates severity, and creates a report summary.', threeTitle: 'Act', threeText: 'Municipal teams receive actionable intelligence and track the cleanup in real time.' },
    features: { geoTitle: 'Live maps', geoText: 'Clustered markers, heat maps, and satellite layers keep the city view clear.', securityTitle: 'Secure by design', securityText: 'Sensitive entries are encrypted locally and validated before submission.', rewardsTitle: 'Reward loops', rewardsText: 'Earn coins, badges, and leaderboard points for contributing valuable data.' },
    impact: { title: 'Environmental impact in motion', text: 'The platform transforms civic data into measurable environmental progress with AI-backed routing and smarter scheduling.', item1: 'Cleaner public spaces', item2: 'Smarter dispatching', item3: 'Community-powered accountability' },
    faq: { title: 'Frequently asked questions' },
    contact: { title: 'Start your clean city mission', send: 'Send inquiry' },
    dashboard: { welcome: 'Welcome back', subtitle: 'Your city operations dashboard is live.', newReport: 'New report', coins: 'Coins', level: 'Level', reports: 'Reports', acceptance: 'Acceptance', analytics: 'Analytics', live: 'Live', recentReports: 'Recent reports', missions: 'Missions', notifications: 'Notifications', map: 'Nearby reports' },
    leaderboard: { title: 'Community leaderboard' },
    admin: { title: 'Administration console', users: 'Users', reports: 'Reports', acceptance: 'Acceptance', manage: 'Manage queue' },
    auth: { loginTitle: 'Welcome back', login: 'Login', register: 'Register', forgot: 'Forgot Password', loginBtn: 'Login' },
    report: { title: 'New waste report', description: 'Description', category: 'Waste category', priority: 'Priority', severity: 'Severity', files: 'Files', tags: 'Tags', location: 'Location', submit: 'Submit report' },
    reportStatus: { pending: 'Pending', review: 'In Review', accepted: 'Accepted', rejected: 'Rejected', assigned: 'Assigned', cleaning: 'Cleaning Started', completed: 'Completed' },
    empty: 'No entries yet',
  },
  ar: {
    loading: 'يتم تحضير طبقة ذكاء المدينة…',
    nav: { home: 'الرئيسية', dashboard: 'لوحة التحكم', leaderboard: 'المتصدرون', admin: 'الإدارة', login: 'تسجيل الدخول' },
    hero: { badge: 'تنظيف حضري مدعوم بالذكاء الاصطناعي', title: 'كشف وتقديم النفايات الذكية من أجل مدن أنظف.', subtitle: 'أبلغ عن النفايات على الفور، واكسب المكافآت، وساعد البلديات على الاستجابة بسرعة باستخدام رؤى مدعومة بالذكاء الاصطناعي.', cta1: 'الإبلاغ عن النفايات', cta2: 'استكشف المنصة', stat1: 'تقارير مقدمة', stat2: '% أسرع في الحل', stat3: 'طنًا تم تنظيفه' },
    sections: { how: 'كيف يعمل', howDesc: 'ثلاث خطوات سلسة من الكشف إلى التنظيف.', features: 'ميزات متميزة', featuresDesc: 'كل شيء مصمم من أجل السرعة والثقة والأثر القابل للقياس.', gallery: 'معرض', galleryDesc: 'تجربة مميزة على سطح المكتب والتابلت والجوال.', testimonials: 'قصص المجتمع' },
    steps: { oneTitle: 'التقاط', oneText: 'قم بتحميل الصور أو الفيديو أو ملاحظات صوتية مباشرة من جهازك.', twoTitle: 'تحليل الذكاء الاصطناعي', twoText: 'تصنف المنصة النفايات وتقدّر الخطورة وتُنشئ ملخصًا للتقرير.', threeTitle: 'التنفيذ', threeText: 'تتلقى الفرق البلدية معلومات عملية وتتبع التنظيف في الوقت الفعلي.' },
    features: { geoTitle: 'خرائط مباشرة', geoText: 'علامات متجمعة وخريطة حرارة وطبقات قمرية تبقي منظور المدينة واضحًا.', securityTitle: 'آمن من البداية', securityText: 'يُشفر المحتوى الحسّاس محليًا ويُتحقق منه قبل الإرسال.', rewardsTitle: 'حلقة المكافآت', rewardsText: 'اكسب عملات وشارات ونقاطًا في لوحة المتصدرين للمساهمة ببيانات قيمة.' },
    impact: { title: 'الأثر البيئي في حركة', text: 'تحول المنصة البيانات المدنية إلى تقدم بيئي قابل للقياس عبر التوجيه المدعوم بالذكاء الاصطناعي وجدولة أكثر ذكاءً.', item1: 'أماكن عامة أنظف', item2: 'توجيه ذكي', item3: 'مساءلة مدعومة من المجتمع' },
    faq: { title: 'الأسئلة الشائعة' },
    contact: { title: 'ابدأ مهمتك في مدينة نظيفة', send: 'إرسال الاستفسار' },
    dashboard: { welcome: 'مرحبًا بعودتك', subtitle: 'لوحة عمليات المدينة حية الآن.', newReport: 'تقرير جديد', coins: 'عملات', level: 'المستوى', reports: 'التقارير', acceptance: 'القبول', analytics: 'التحليلات', live: 'مباشر', recentReports: 'أحدث التقارير', missions: 'المهام', notifications: 'الإشعارات', map: 'التقارير القريبة' },
    leaderboard: { title: 'لوحة المتصدرين المجتمعية' },
    admin: { title: 'وحدة الإدارة', users: 'المستخدمون', reports: 'التقارير', acceptance: 'القبول', manage: 'إدارة الطابور' },
    auth: { loginTitle: 'مرحبًا بعودتك', login: 'تسجيل الدخول', register: 'إنشاء حساب', forgot: 'نسيت كلمة المرور', loginBtn: 'تسجيل الدخول' },
    report: { title: 'تقرير نفايات جديد', description: 'الوصف', category: 'فئة النفايات', priority: 'الأولوية', severity: 'الخطورة', files: 'الملفات', tags: 'الوسوم', location: 'الموقع', submit: 'إرسال التقرير' },
    reportStatus: { pending: 'قيد الانتظار', review: 'قيد المراجعة', accepted: 'مقبول', rejected: 'مرفوض', assigned: 'معيّن', cleaning: 'بدأ التنظيف', completed: 'مكتمل' },
    empty: 'لا توجد عناصر بعد',
  },
};

function init() {
  bootstrap();
  bindEvents();
  preload();
  setTimeout(() => {
    document.getElementById('loading-screen').style.display = 'none';
    document.getElementById('app-shell').classList.remove('d-none');
  }, 1200);
}

async function bootstrap() {
  await appService.initializeSeed();
  const settings = await appService.getSettings();
  state.language = settings.language || localStorage.getItem('ecoclean-lang') || 'en';
  state.theme = settings.theme || localStorage.getItem('ecoclean-theme') || 'dark';
  applyLanguage();
  applyTheme();
  await renderDashboard();
  renderLeaderboard();
  renderAdmin();
  initCharts();
  initMap();
  initParticles();
  AOS.init({ duration: 800, once: true });
  initHeroTyping();
  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();
  document.getElementById('back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    Swal.fire({ icon: 'success', title: t('contact.send'), text: 'Thanks for reaching out.' });
  });
}

function preload() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
}

function t(key) {
  const parts = key.split('.');
  let value = translations[state.language];
  for (const part of parts) value = value?.[part];
  return value || key;
}

function bindEvents() {
  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', () => switchView(link.dataset.route));
  });
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);
  document.getElementById('auth-button').addEventListener('click', () => openModal('authModal'));
  document.getElementById('hero-report-btn').addEventListener('click', () => openReportModal());
  document.getElementById('hero-demo-btn').addEventListener('click', () => switchView('dashboard'));
  document.getElementById('fab-report').addEventListener('click', openReportModal);
  document.getElementById('open-report-form').addEventListener('click', openReportModal);
  document.querySelectorAll('.auth-tab').forEach((tab) => tab.addEventListener('click', () => activateAuthTab(tab.dataset.authTab)));
  document.getElementById('auth-form').addEventListener('submit', handleAuthSubmit);
  document.getElementById('report-form').addEventListener('submit', handleReportSubmit);
  document.getElementById('use-location-btn').addEventListener('click', () => getCurrentLocation());
  document.getElementById('report-files').addEventListener('change', previewFiles);
  document.getElementById('report-description').addEventListener('input', simulateAI);
  document.getElementById('report-category').addEventListener('change', simulateAI);
  document.getElementById('report-priority').addEventListener('change', simulateAI);
  document.getElementById('report-severity').addEventListener('change', simulateAI);
  document.getElementById('report-tags').addEventListener('input', simulateAI);
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.getElementById('htmlRoot').setAttribute('dir', state.language === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (key.includes('.')) {
      const parts = key.split('.');
      let value = translations[state.language];
      for (const part of parts) value = value?.[part];
      if (value) element.textContent = value;
    } else if (translations[state.language][key]) {
      element.textContent = translations[state.language][key];
    }
  });
}

function applyTheme() {
  document.body.classList.toggle('light', state.theme === 'light');
  document.getElementById('theme-toggle').innerHTML = state.theme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

async function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ecoclean-theme', state.theme);
  await appService.saveSettings({ id: 'settings', language: state.language, theme: state.theme });
  applyTheme();
  toastr.success(state.theme === 'light' ? 'Light mode enabled' : 'Dark mode enabled');
}

async function toggleLanguage() {
  state.language = state.language === 'en' ? 'ar' : 'en';
  localStorage.setItem('ecoclean-lang', state.language);
  await appService.saveSettings({ id: 'settings', language: state.language, theme: state.theme });
  applyLanguage();
  toastr.success(state.language === 'ar' ? 'تم تغيير اللغة' : 'Language changed');
}

function switchView(route) {
  document.querySelectorAll('.view').forEach((view) => view.classList.remove('active'));
  document.getElementById(`${route}-view`)?.classList.add('active');
  state.currentView = route;
}

function openModal(modalId) {
  const modalElement = document.getElementById(modalId);
  if (!modalElement) return;
  const ModalCtor = window.bootstrap?.Modal;
  if (ModalCtor) {
    const modalInstance = ModalCtor.getInstance(modalElement) || new ModalCtor(modalElement);
    modalInstance.show();
  } else {
    modalElement.classList.add('show');
    modalElement.style.display = 'block';
  }
}

function closeModal(modalId) {
  const modalElement = document.getElementById(modalId);
  if (!modalElement) return;
  const ModalCtor = window.bootstrap?.Modal;
  if (ModalCtor) {
    const modalInstance = ModalCtor.getInstance(modalElement);
    modalInstance?.hide();
  } else {
    modalElement.classList.remove('show');
    modalElement.style.display = 'none';
  }
}

function openReportModal() {
  openModal('reportModal');
  simulateAI();
}

function activateAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((button) => button.classList.toggle('active', button.dataset.authTab === tab));
  const nameInput = document.getElementById('auth-name');
  const submitButton = document.getElementById('auth-submit');
  const passwordStrength = document.getElementById('password-strength');
  if (tab === 'register') {
    nameInput.style.display = 'block';
    submitButton.textContent = t('auth.register');
    passwordStrength.innerHTML = '<small>Use 8+ chars with symbols and numbers.</small>';
  } else {
    nameInput.style.display = 'none';
    submitButton.textContent = t('auth.loginBtn');
    passwordStrength.innerHTML = '';
  }
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const tab = document.querySelector('.auth-tab.active').dataset.authTab;
  const name = document.getElementById('auth-name').value;
  const email = document.getElementById('auth-email').value;
  const password = document.getElementById('auth-password').value;
  if (tab === 'register') {
    if (!isStrongPassword(password)) {
      Swal.fire({ icon: 'error', title: 'Weak password', text: 'Use 8+ characters, a number, and a symbol.' });
      return;
    }
    appService.register({ name, email, password }).then((user) => {
      if (user) {
        state.user = user;
        Swal.fire({ icon: 'success', title: 'Account created' });
        closeModal('authModal');
      }
    });
  } else {
    appService.login(email, password).then((user) => {
      if (user) {
        state.user = user;
        Swal.fire({ icon: 'success', title: 'Welcome back' });
        closeModal('authModal');
        renderDashboard();
      } else {
        Swal.fire({ icon: 'error', title: 'Invalid credentials' });
      }
    });
  }
}

function isStrongPassword(password) {
  return /(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}/.test(password);
}

function previewFiles(event) {
  const preview = document.getElementById('file-preview');
  preview.innerHTML = '';
  Array.from(event.target.files).forEach((file) => {
    const item = document.createElement('div');
    item.className = 'preview-item';
    item.innerHTML = `<span>${file.name}</span><small>${(file.size / 1024).toFixed(1)} KB</small>`;
    preview.appendChild(item);
  });
}

function simulateAI() {
  const description = document.getElementById('report-description').value;
  const category = document.getElementById('report-category').value;
  const priority = document.getElementById('report-priority').value;
  const severity = document.getElementById('report-severity').value;
  const tags = document.getElementById('report-tags').value;
  const confidence = Math.min(0.99, 0.72 + description.length / 180 + (priority === 'urgent' ? 0.08 : 0));
  const summary = `Detected ${category} waste with ${priority} priority and ${severity} severity. ${tags ? 'Tags: ' + tags : 'No tags provided.'}`;
  document.getElementById('ai-summary').innerHTML = `<strong>AI Summary</strong><p>${summary}</p><p>Confidence: ${(confidence * 100).toFixed(0)}%</p>`;
}

async function handleReportSubmit(event) {
  event.preventDefault();
  const payload = {
    id: crypto.randomUUID(),
    userId: state.user?.id || 'demo-user',
    description: document.getElementById('report-description').value,
    category: document.getElementById('report-category').value,
    priority: document.getElementById('report-priority').value,
    severity: document.getElementById('report-severity').value,
    tags: document.getElementById('report-tags').value.split(',').map((tag) => tag.trim()).filter(Boolean),
    location: { lat: 24.4539, lng: 54.3773 },
    files: [],
    status: 'Pending',
    ai: { confidence: 0.93, quantity: 'Medium', difficulty: 'Moderate', municipalityPriority: 'High', summary: 'Local AI detected a report requiring attention.' },
  };
  await appService.createReport(payload);
  Swal.fire({ icon: 'success', title: 'Report submitted', text: 'Your report has been queued locally.' });
  await renderDashboard();
}

function getCurrentLocation() {
  if (!navigator.geolocation) {
    Swal.fire({ icon: 'error', title: 'Geolocation unsupported' });
    return;
  }
  navigator.geolocation.getCurrentPosition((position) => {
    toastr.success('Location captured');
    console.log(position.coords);
  });
}

async function renderDashboard() {
  const users = await appService.listUsers();
  const reports = await appService.listReports();
  const notifications = await appService.listNotifications();
  const user = state.user || users[0];
  document.getElementById('profile-balance').textContent = user?.coins || 0;
  document.getElementById('profile-level').textContent = user?.level || 1;
  document.getElementById('profile-reports').textContent = user?.reports || 0;
  document.getElementById('profile-acceptance').textContent = `${Math.round(((user?.acceptedReports || 0) / Math.max(1, user?.reports || 1)) * 100)}%`;
  document.getElementById('report-list').innerHTML = reports.slice(0, 5).map((report) => `
    <div class="report-card glass mb-2">
      <div class="d-flex justify-content-between align-items-center">
        <strong>${report.description}</strong>
        <span class="badge bg-success">${t(`reportStatus.${report.status.toLowerCase().replace(/\s+/g, '')}`) || report.status}</span>
      </div>
      <small>${report.category} • ${report.priority}</small>
    </div>`).join('') || `<div class="text-muted">${t('empty')}</div>`;
  document.getElementById('mission-list').innerHTML = [
    { title: 'Daily mission', text: 'Report 3 waste spots' },
    { title: 'Weekly mission', text: 'Capture 2 high-quality images' },
  ].map((item) => `<div class="report-card glass mb-2"><strong>${item.title}</strong><p>${item.text}</p></div>`).join('');
  document.getElementById('notification-list').innerHTML = notifications.length ? notifications.slice(0, 4).map((n) => `<div class="report-card glass mb-2"><strong>${n.title}</strong><p>${n.message}</p></div>`).join('') : `<div class="text-muted">${t('empty')}</div>`;
  document.getElementById('auth-button').textContent = user ? user.name : t('nav.login');
}

function renderLeaderboard() {
  const list = document.getElementById('leaderboard-list');
  list.innerHTML = [
    { name: 'Noor', city: 'Abu Dhabi', points: 9850 },
    { name: 'Lina', city: 'Dubai', points: 8800 },
    { name: 'Omar', city: 'Sharjah', points: 7600 },
  ].map((entry, idx) => `<div class="report-card glass mb-2"><strong>#${idx + 1} ${entry.name}</strong><p>${entry.city} • ${entry.points} pts</p></div>`).join('');
}

function renderAdmin() {
  const users = document.getElementById('admin-users');
  const reports = document.getElementById('admin-reports');
  const acceptance = document.getElementById('admin-acceptance');
  users.textContent = '24';
  reports.textContent = '126';
  acceptance.textContent = '89%';
  document.getElementById('admin-report-list').innerHTML = [
    { title: 'Urgent road waste', status: 'Pending' },
    { title: 'Riverfront litter', status: 'Assigned' },
  ].map((item) => `<div class="report-card glass mb-2"><strong>${item.title}</strong><p>${item.status}</p></div>`).join('');
}

function initCharts() {
  const impactCtx = document.getElementById('impactChart');
  const dashboardCtx = document.getElementById('dashboardChart');
  const adminCtx = document.getElementById('adminChart');
  if (!impactCtx || !dashboardCtx || !adminCtx) return;
  new Chart(impactCtx, { type: 'doughnut', data: { labels: ['Plastics', 'Organics', 'Mixed'], datasets: [{ data: [42, 28, 30], backgroundColor: ['#34d399', '#60a5fa', '#f59e0b'] }] }, options: { plugins: { legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text') } } } } });
  new Chart(dashboardCtx, { type: 'line', data: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], datasets: [{ label: 'Reports', data: [12, 22, 19, 30, 26, 35, 41], borderColor: '#34d399', tension: 0.35, fill: true, backgroundColor: 'rgba(52,211,153,0.15)' }] }, options: { plugins: { legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text') } } }, scales: { x: { ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted') } }, y: { ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted') } } } } });
  new Chart(adminCtx, { type: 'bar', data: { labels: ['Users', 'Reports', 'Acceptance'], datasets: [{ label: 'Admin metrics', data: [24, 126, 89], backgroundColor: ['#60a5fa', '#34d399', '#f59e0b'] }] }, options: { plugins: { legend: { display: false } }, scales: { x: { ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted') } }, y: { ticks: { color: getComputedStyle(document.body).getPropertyValue('--muted') } } } } });
}

function initHeroTyping() {
  const heroCopy = document.querySelector('.hero-copy');
  if (!heroCopy) return;
  if (window.Typed) {
    new window.Typed(heroCopy, { strings: ['Report waste instantly.', 'Earn rewards.', 'Make cities cleaner.'], typeSpeed: 60, loop: true });
    return;
  }
  const phrases = ['Report waste instantly.', 'Earn rewards.', 'Make cities cleaner.'];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const tick = () => {
    const current = phrases[phraseIndex];
    heroCopy.textContent = current.substring(0, charIndex);
    if (!deleting && charIndex < current.length) {
      charIndex += 1;
    } else if (deleting && charIndex > 0) {
      charIndex -= 1;
    } else {
      deleting = !deleting;
      if (!deleting) {
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    const speed = deleting ? 35 : 70;
    setTimeout(tick, speed);
  };
  tick();
}

function initParticles() {
  if (window.particlesJS) {
    particlesJS('particles-js', { particles: { number: { value: 55 }, color: { value: '#34d399' }, size: { value: 2.5 }, move: { enable: true, speed: 1.2 } }, interactivity: { events: { onhover: { enable: true, mode: 'repulse' } } }, retina_detect: true });
  }
}

function initMap() {
  const mapContainer = document.getElementById('map-container');
  if (!mapContainer || !window.L) return;
  const map = L.map('map-container').setView([24.4539, 54.3773], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
  L.marker([24.4539, 54.3773]).addTo(map).bindPopup('Reported waste cluster');
}

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollTop / height) * 100 : 0;
  document.getElementById('scroll-progress').style.width = `${progress}%`;
  document.getElementById('back-to-top').style.display = progress > 10 ? 'grid' : 'none';
}

window.addEventListener('DOMContentLoaded', init);
