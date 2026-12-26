/**
 * Shared Navigation Shell, Toast, and Live Clock for all inner pages.
 */
window.AppUI = {
  initShell(activePage, title, subtitle) {
    const user = window.Auth.requireAuth();
    if (!user) return null;
    const db = window.AppDB.load();
    const pendingCount = db.leaves.filter(l => l.status.startsWith('pending_')).length;

    const links = [
      { id: 'dashboard', href: 'dashboard.html', icon: 'layout-dashboard', label: 'ප්‍රධාන පුවරුව (Dashboard)' },
      { id: 'teachers', href: 'teachers.html', icon: 'users', label: 'ගුරු මණ්ඩලය & QR' },
      { id: 'scanner', href: 'scanner.html', icon: 'scan-line', label: 'QR ස්කෑනරය (Scan)' },
      { id: 'reports', href: 'reports.html', icon: 'bar-chart-3', label: 'වාර්තා (Reports)' },
      { id: 'leave', href: 'leave.html', icon: 'calendar-check-2', label: 'නිවාඩු අනුමැතිය', badge: pendingCount },
      { id: 'settings', href: 'settings.html', icon: 'database-backup', label: 'දත්ත Backup & සැකසුම්' }
    ];

    const navEl = document.getElementById('sidebar-nav');
    if (navEl) {
      navEl.innerHTML = links.map(l => `
        <a href="${l.href}" class="nav-item ${l.id === activePage ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-saffron-50 transition">
          <i data-lucide="${l.icon}" class="w-4 h-4 text-temple-600"></i>
          <span>${l.label}</span>
          ${l.badge ? `<span class="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-700">${l.badge}</span>` : ''}
        </a>
      `).join('');
    }

    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('sidebar-user-name', user.name);
    setText('sidebar-user-role', user.roleLabel);
    setText('sidebar-avatar', user.avatar || 'ගු');
    setText('page-title', title);
    setText('page-subtitle', subtitle);

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => window.Auth.logout());

    const menuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (menuBtn && sidebar && backdrop) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
        backdrop.classList.toggle('hidden');
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
      });
    }

    this.startClock();
    if (window.lucide) window.lucide.createIcons();
    return user;
  },
  startClock() {
    const update = () => {
      const now = new Date();
      const lt = document.getElementById('live-time');
      const ld = document.getElementById('live-date');
      const sc = document.getElementById('scanner-clock');
      const sd = document.getElementById('scanner-date');
      if (lt) lt.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
      if (ld) ld.textContent = now.toLocaleDateString('si-LK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      if (sc) sc.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
      if (sd) sd.textContent = now.toLocaleDateString('si-LK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };
    update();
    setInterval(update, 1000);
  },
  toast(msg, type = 'success') {
    let box = document.getElementById('toast-container');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toast-container';
      box.className = 'fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none no-print';
      document.body.appendChild(box);
    }
    const colors = {
      success: 'bg-emerald-800 text-white border-emerald-600',
      error: 'bg-rose-800 text-white border-rose-600',
      info: 'bg-temple-800 text-white border-saffron-500'
    };
    const el = document.createElement('div');
    el.className = `toast-enter pointer-events-auto rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${colors[type] || colors.info}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  },
  leaveBadge(status) {
    const map = {
      pending_section: ['අංශ ප්‍රධාන නිර්දේශයට', 'bg-amber-100 text-amber-800 border-amber-200'],
      pending_vp: ['උප ප්‍රධාන අනුමැතියට', 'bg-sky-100 text-sky-800 border-sky-200'],
      pending_principal: ['ප්‍රධානාචාර්ය අනුමැතියට', 'bg-indigo-100 text-indigo-800 border-indigo-200'],
      approved: ['අනුමතයි', 'bg-emerald-100 text-emerald-800 border-emerald-200'],
      rejected: ['ප්‍රතික්ෂේපයි', 'bg-rose-100 text-rose-800 border-rose-200']
    };
    const [label, cls] = map[status] || [status, 'bg-slate-100 text-slate-700 border-slate-200'];
    return `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap ${cls}">${label}</span>`;
  }
};
