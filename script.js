/* Finku - Manajemen Keuangan (tanpa library, data di localStorage) */
(function () {
  'use strict';

  const KEY = 'finku-v3';
  const OLD_KEYS = ['finku-v2'];
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- Kategori ---------- */
  const BASE_CATS = [
    { id: 'makanan', name: 'Makanan & Minuman', type: 'expense', icon: 'food', color: '#f97316' },
    { id: 'transport', name: 'Transportasi', type: 'expense', icon: 'car', color: '#3b82f6' },
    { id: 'belanja', name: 'Belanja', type: 'expense', icon: 'bag', color: '#ec4899' },
    { id: 'tagihan', name: 'Tagihan & Utilitas', type: 'expense', icon: 'bolt', color: '#eab308' },
    { id: 'rumah', name: 'Rumah & Sewa', type: 'expense', icon: 'home', color: '#8b5cf6' },
    { id: 'kesehatan', name: 'Kesehatan', type: 'expense', icon: 'heart', color: '#ef4444' },
    { id: 'pendidikan', name: 'Pendidikan', type: 'expense', icon: 'book', color: '#14b8a6' },
    { id: 'hiburan', name: 'Hiburan', type: 'expense', icon: 'gift', color: '#06b6d4' },
    { id: 'lain_k', name: 'Lainnya', type: 'expense', icon: 'dots', color: '#64748b' },
    { id: 'gaji', name: 'Gaji', type: 'income', icon: 'briefcase', color: '#059669' },
    { id: 'bisnis', name: 'Bisnis', type: 'income', icon: 'trend', color: '#10b981' },
    { id: 'investasi', name: 'Investasi', type: 'income', icon: 'chart', color: '#0ea5e9' },
    { id: 'hadiah', name: 'Hadiah & Bonus', type: 'income', icon: 'gift', color: '#a855f7' },
    { id: 'lain_p', name: 'Lainnya', type: 'income', icon: 'dots', color: '#64748b' }
  ];
  const TRANSFER = { id: 'transfer', name: 'Transfer', type: 'transfer', icon: 'swap', color: '#64748b' };
  const COLORS = ['#f97316', '#3b82f6', '#ec4899', '#eab308', '#8b5cf6', '#14b8a6', '#ef4444', '#06b6d4', '#10b981', '#a855f7', '#64748b', '#0ea5e9'];
  const CAT_ICONS = ['food', 'car', 'bag', 'bolt', 'home', 'heart', 'book', 'gift', 'briefcase', 'trend', 'chart', 'piggy', 'phone', 'cash', 'bank', 'card', 'star', 'tag', 'repeat', 'dots'];
  const KEYWORDS = [
    { id: 'transport', w: ['grab', 'gojek', 'gocar', 'goride', 'bensin', 'pertalite', 'pertamax', 'parkir', ' tol ', 'ojek', 'ojol', 'krl', 'busway', 'transjakarta', 'kereta', 'taksi', 'servis motor'] },
    { id: 'makanan', w: ['makan', 'kopi', 'bakso', 'nasi', ' mie', 'warteg', 'jajan', 'sarapan', 'resto', 'gofood', 'grabfood', 'shopeefood', 'minum', 'boba', 'seblak', 'ayam', 'roti', 'snack'] },
    { id: 'belanja', w: ['belanja', 'shopee', 'tokopedia', 'lazada', 'baju', 'sepatu', 'indomaret', 'alfamart', 'supermarket'] },
    { id: 'tagihan', w: ['listrik', ' pln', 'token', 'pdam', 'pulsa', 'internet', 'wifi', 'indihome', 'paket data', 'bpjs', 'tagihan'] },
    { id: 'rumah', w: [' kos', 'kontrakan', 'sewa', 'kpr', 'perabot', 'galon'] },
    { id: 'kesehatan', w: ['obat', 'dokter', 'apotek', 'klinik', 'rumah sakit', 'vitamin'] },
    { id: 'pendidikan', w: ['buku', 'kursus', ' spp', 'kuliah', 'sekolah', 'udemy'] },
    { id: 'hiburan', w: ['netflix', 'spotify', 'nonton', 'bioskop', 'game', 'youtube', 'steam', 'konser', 'liburan'] },
    { id: 'gaji', w: ['gaji', 'salary', 'payroll'] },
    { id: 'bisnis', w: ['jualan', 'omzet', 'penjualan', 'proyek', 'freelance'] },
    { id: 'investasi', w: ['dividen', 'saham', 'reksa', 'bunga', 'crypto', 'emas'] },
    { id: 'hadiah', w: ['bonus', ' thr', 'hadiah', 'angpao', 'cashback'] }
  ];
  const WALLET_KINDS = { cash: ['Tunai', 'cash'], bank: ['Rekening bank', 'bank'], ewallet: ['E-Wallet', 'phone'] };

  const VIEWS = {
    dashboard: ['Dashboard', 'Ringkasan keuangan Anda'],
    transaksi: ['Transaksi', 'Catat dan kelola pemasukan, pengeluaran, dan transfer'],
    dompet: ['Dompet', 'Saldo setiap dompet dan transfer antar dompet'],
    anggaran: ['Anggaran', 'Batas pengeluaran bulanan dan harian per kategori'],
    tabungan: ['Tabungan & Wishlist', 'Target keuangan dan barang incaran'],
    utang: ['Utang & Cicilan', 'Utang, piutang, dan cicilan berjalan'],
    kalender: ['Kalender', 'Transaksi, jatuh tempo, dan hari gajian per tanggal'],
    laporan: ['Laporan', 'Analisis arus kas dan insight otomatis'],
    pengaturan: ['Pengaturan', 'Profil, siklus gajian, kategori, dan data']
  };
  const VIEW_ORDER = ['dashboard', 'transaksi', 'dompet', 'anggaran', 'tabungan', 'utang', 'kalender', 'laporan', 'pengaturan'];
  const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const MS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  /* ---------- Util ---------- */
  const rupiah = n => (n < 0 ? '-' : '') + 'Rp ' + Math.round(Math.abs(n)).toLocaleString('id-ID');
  const short = n => {
    const a = Math.abs(n);
    if (a >= 1e9) return (n / 1e9).toFixed(1).replace('.0', '') + ' M';
    if (a >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + ' jt';
    if (a >= 1e3) return Math.round(n / 1e3) + ' rb';
    return String(Math.round(n));
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls) => '<svg class="ic ' + (cls || '') + '"><use href="#i-' + id + '"/></svg>';
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = n => String(n).padStart(2, '0');
  const sum = arr => arr.reduce((a, b) => a + b, 0);
  const dObj = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const dStr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayStr = () => dStr(new Date());
  const nowTime = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const addDays = (s, n) => { const d = dObj(s); d.setDate(d.getDate() + n); return dStr(d); };
  const diffDays = (a, b) => Math.round((dObj(b) - dObj(a)) / 864e5);
  const ymOf = d => d.slice(0, 7);
  const curYM = () => todayStr().slice(0, 7);
  const ymLabel = ym => { const p = ym.split('-'); return MONTHS[+p[1] - 1] + ' ' + p[0]; };
  const shiftYM = (ym, delta) => { const p = ym.split('-').map(Number); const d = new Date(p[0], p[1] - 1 + delta, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const fmtDate = d => { const p = d.split('-'); return +p[2] + ' ' + MS[+p[1] - 1] + ' ' + p[0]; };
  const fmtShort = d => { const p = d.split('-'); return +p[2] + ' ' + MS[+p[1] - 1]; };
  const fmtLong = d => DAYS[dObj(d).getDay()] + ', ' + fmtDate(d);
  const fmtBytes = b => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB';
  const parseTags = s => {
    const out = [];
    (s || '').toLowerCase().split(/[\s,#]+/).forEach(t => { t = t.trim().slice(0, 20); if (t && !out.includes(t)) out.push(t); });
    return out.slice(0, 8);
  };

  /* ---------- State ---------- */
  let cache = null;
  function blank() {
    return {
      v: 3, tx: [],
      wallets: [
        { id: 'w_cash', name: 'Tunai', kind: 'cash', opening: 0 },
        { id: 'w_bank', name: 'Rekening Bank', kind: 'bank', opening: 0 },
        { id: 'w_ewallet', name: 'E-Wallet', kind: 'ewallet', opening: 0 }
      ],
      budgets: {}, goals: [], presets: [], recurring: [], debts: [], installments: [], wishlist: [], customCats: [], hiddenCats: [],
      settings: { name: 'Pengguna', theme: 'light', themeSet: false, payday: 1, bigTx: 500000, backupAt: 0, createdAt: Date.now(), snoozeUntil: 0, lastWallet: 'w_cash' }
    };
  }
  function normalize(d) {
    const b = blank();
    const o = Object.assign(b, d);
    o.settings = Object.assign(blank().settings, (d && d.settings) || {});
    ['tx', 'wallets', 'goals', 'presets', 'recurring', 'debts', 'installments', 'wishlist', 'customCats', 'hiddenCats'].forEach(k => { if (!Array.isArray(o[k])) o[k] = blank()[k]; });
    if (!o.wallets.length) o.wallets = blank().wallets;
    if (!o.budgets || typeof o.budgets !== 'object') o.budgets = {};
    Object.keys(o.budgets).forEach(k => {
      const v = o.budgets[k];
      if (typeof v === 'number') o.budgets[k] = { m: v, d: 0 };
      else if (!v || typeof v !== 'object') delete o.budgets[k];
    });
    const ids = o.wallets.map(w => w.id), w0 = ids[0];
    o.tx.forEach(t => {
      if (!ids.includes(t.wallet)) t.wallet = w0;
      if (t.type === 'transfer' && !ids.includes(t.to)) t.to = w0;
      if (!Array.isArray(t.tags)) t.tags = [];
      if (!t.time) t.time = '';
    });
    o.debts.forEach(x => { if (!Array.isArray(x.payments)) x.payments = []; });
    o.recurring.forEach(r => { if (!r.day) r.day = Math.min(28, +String(r.next || '2000-01-01').slice(8) || 1); });
    const pd = parseInt(o.settings.payday, 10);
    o.settings.payday = pd >= 1 && pd <= 28 ? pd : 1;
    if (!ids.includes(o.settings.lastWallet)) o.settings.lastWallet = w0;
    return o;
  }
  function load() {
    const keys = [KEY].concat(OLD_KEYS);
    for (let i = 0; i < keys.length; i++) {
      try {
        const raw = localStorage.getItem(keys[i]);
        if (!raw) continue;
        const d = JSON.parse(raw);
        if (d && Array.isArray(d.tx)) {
          const o = normalize(d);
          if (!d.settings || !d.settings.themeSet) o.settings.theme = 'light';
          return o;
        }
      } catch (e) { /* abaikan */ }
    }
    return blank();
  }
  let S = load();
  function save() {
    cache = null;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Gagal menyimpan: penyimpanan browser penuh atau diblokir'); }
  }

  /* ---------- Undo ---------- */
  const undoStack = [];
  function snap(label) {
    undoStack.push({ label, data: JSON.stringify(S) });
    if (undoStack.length > 25) undoStack.shift();
    updateUndoBtn();
  }
  function updateUndoBtn() { const b = $('#btnUndo'); if (b) b.disabled = !undoStack.length; }
  function undo() {
    const u = undoStack.pop();
    if (!u) return toast('Tidak ada yang bisa diurungkan');
    const keep = S.settings;
    S = normalize(JSON.parse(u.data));
    S.settings = keep;
    save(); applyTheme(); render(); updateUndoBtn();
    toast('Diurungkan: ' + u.label);
  }
  function mutate(label, fn, msg) {
    snap(label);
    fn();
    save(); render();
    if (msg) toast(msg, { undo: true });
  }

  /* ---------- Kategori & dompet ---------- */
  const allCats = () => BASE_CATS.concat(S.customCats);
  const cat = id => id === 'transfer' ? TRANSFER : (allCats().find(c => c.id === id) || BASE_CATS[8]);
  const catsOf = (type, withHidden) => allCats().filter(c => c.type === type && (withHidden || !S.hiddenCats.includes(c.id)));
  const catOfTx = t => t.type === 'transfer' ? TRANSFER : cat(t.cat);
  const walletOf = id => S.wallets.find(w => w.id === id);
  const walletName = id => (walletOf(id) || { name: '-' }).name;
  const validWallet = id => walletOf(id) ? id : S.wallets[0].id;
  const catOptions = (type, selected) => {
    const list = catsOf(type);
    if (selected && !list.some(c => c.id === selected)) { const c = allCats().find(x => x.id === selected && x.type === type); if (c) list.push(c); }
    return list.map(c => '<option value="' + c.id + '"' + (c.id === selected ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('');
  };
  const walletOptions = selected => S.wallets.map(w => '<option value="' + w.id + '"' + (w.id === selected ? ' selected' : '') + '>' + esc(w.name) + '</option>').join('');
  function suggestCat(note, type) {
    const n = ' ' + note.toLowerCase() + ' ';
    if (n.trim().length < 3) return null;
    const vis = catsOf(type);
    const custom = S.customCats.filter(c => c.type === type && vis.some(v => v.id === c.id) && c.name.length >= 3);
    for (let i = 0; i < custom.length; i++) if (n.includes(custom[i].name.toLowerCase())) return custom[i].id;
    for (let i = 0; i < KEYWORDS.length; i++) {
      const k = KEYWORDS[i];
      if (vis.some(c => c.id === k.id) && k.w.some(w => n.includes(w))) return k.id;
    }
    return null;
  }

  /* ---------- Periode (siklus gajian) ---------- */
  const payday = () => S.settings.payday || 1;
  function periodRange(key) {
    const p = key.split('-').map(Number), P = payday();
    return [key + '-' + pad(P), dStr(new Date(p[0], p[1], P - 1))];
  }
  function periodOf(date) {
    const ym = date.slice(0, 7);
    return +date.slice(8) >= payday() ? ym : shiftYM(ym, -1);
  }
  const curPeriod = () => periodOf(todayStr());
  function periodLabel(key) {
    if (payday() === 1) return ymLabel(key);
    const r = periodRange(key);
    return fmtShort(r[0]) + ' - ' + fmtShort(r[1]) + ' ' + r[1].slice(0, 4);
  }
  function inPeriod(key) {
    if (!cache) {
      cache = {};
      S.tx.forEach(t => { const k = periodOf(t.date); (cache[k] || (cache[k] = [])).push(t); });
    }
    return cache[key] || [];
  }
  function periodOptions(sel, withAll) {
    const set = new Set(S.tx.map(t => periodOf(t.date)));
    set.add(curPeriod());
    if (sel && sel !== 'all') set.add(sel);
    let h = withAll ? '<option value="all"' + (sel === 'all' ? ' selected' : '') + '>Semua periode</option>' : '';
    h += Array.from(set).sort().reverse().map(k => '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + esc(periodLabel(k)) + '</option>').join('');
    return h;
  }

  /* ---------- Hitungan ---------- */
  function totals(list) {
    let inc = 0, exp = 0;
    list.forEach(t => { if (t.type === 'income') inc += t.amount; else if (t.type === 'expense') exp += t.amount; });
    return { inc, exp, net: inc - exp };
  }
  function spentByCat(list) {
    const m = {};
    list.forEach(t => { if (t.type === 'expense') m[t.cat] = (m[t.cat] || 0) + t.amount; });
    return m;
  }
  function balances() {
    const b = {};
    S.wallets.forEach(w => { b[w.id] = +w.opening || 0; });
    S.tx.forEach(t => {
      if (t.type === 'income') b[t.wallet] += t.amount;
      else if (t.type === 'expense') b[t.wallet] -= t.amount;
      else if (t.type === 'transfer') { b[t.wallet] -= t.amount; b[t.to] += t.amount; }
    });
    return b;
  }
  const paidOf = d => sum(d.payments.map(p => p.amount));
  const remainOf = d => Math.max(0, d.amount - paidOf(d));
  function nextDue(inst) {
    const today = todayStr(), day = Math.min(28, Math.max(1, +inst.day || 1));
    let c = curYM() + '-' + pad(day);
    if (c < today) c = shiftYM(curYM(), 1) + '-' + pad(day);
    return c;
  }
  function safeToSpend() {
    const key = curPeriod(), r = periodRange(key), today = todayStr();
    const left = Math.max(1, diffDays(today, r[1]) + 1);
    const list = inPeriod(key), spent = spentByCat(list);
    const bud = Object.keys(S.budgets).filter(id => S.budgets[id].m > 0);
    let remain, basis;
    if (bud.length) { remain = sum(bud.map(id => S.budgets[id].m)) - sum(bud.map(id => spent[id] || 0)); basis = 'budget'; }
    else { remain = totals(list).net; basis = 'net'; }
    const todaySpent = sum(list.filter(t => t.type === 'expense' && t.date === today).map(t => t.amount));
    return { perDay: Math.max(0, remain) / left, remain, left, basis, todaySpent };
  }
  function runRecurring() {
    let n = 0;
    const today = todayStr();
    S.recurring.forEach(r => {
      if (r.active === false) return;
      let guard = 0;
      while (r.next <= today && guard++ < 60) {
        S.tx.push({ id: uid(), date: r.next, time: '', type: r.type, cat: r.cat, amount: r.amount, note: r.name, wallet: validWallet(r.wallet), tags: ['rutin'], auto: true });
        r.next = shiftYM(r.next.slice(0, 7), 1) + '-' + pad(r.day);
        n++;
      }
    });
    if (n) save();
    return n;
  }

  /* ---------- UI dasar ---------- */
  let toastTimer;
  function toast(msg, opts) {
    const t = $('#toast');
    if (!t) return;
    t.innerHTML = '<span>' + esc(msg) + '</span>' + (opts && opts.undo ? '<button type="button" class="toast-btn" data-act="undo">Urungkan</button>' : '');
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, opts && opts.undo ? 5500 : 2600);
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', S.settings.theme);
    $('#themeIcon').setAttribute('href', S.settings.theme === 'dark' ? '#i-sun' : '#i-moon');
    $('#avatar').textContent = (S.settings.name || 'U').trim().charAt(0).toUpperCase();
  }

  let modalSubmit = null;
  function openModal(title, html, onSubmit, onOpen) {
    closeDD();
    $('#modalTitle').textContent = title;
    const f = $('#modalForm');
    f.innerHTML = html;
    modalSubmit = onSubmit || null;
    enhanceSelects(f);
    $('#modalWrap').hidden = false;
    if (onOpen) onOpen(f);
    const first = f.querySelector('input:not([type=hidden]):not([type=radio]):not([type=checkbox]), .dd-btn');
    if (first && window.innerWidth > 700) setTimeout(() => first.focus(), 30);
  }
  function closeModal() { $('#modalWrap').hidden = true; modalSubmit = null; closeDD(); }
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalWrap').addEventListener('mousedown', e => { if (e.target.id === 'modalWrap') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modalWrap').hidden) closeModal(); });
  $('#modalForm').addEventListener('submit', e => {
    e.preventDefault();
    if (modalSubmit) modalSubmit(new FormData(e.target));
  });
  const actionsHTML = label => '<div class="modal-actions"><button type="button" class="btn" data-close>Batal</button><button type="submit" class="btn btn-primary">' + label + '</button></div>';
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });

  /* Dropdown kustom (pengganti select bawaan browser) */
  let ddPop = null, ddOpen = null;
  function closeDD() {
    if (ddPop) { ddPop.remove(); ddPop = null; }
    if (ddOpen) { ddOpen.classList.remove('open'); ddOpen = null; }
  }
  function openDD(btn, sel) {
    closeDD();
    ddOpen = btn; btn.classList.add('open');
    ddPop = document.createElement('div');
    ddPop.className = 'dd-pop';
    Array.from(sel.options).forEach((o, i) => {
      const it = document.createElement('button');
      it.type = 'button';
      const on = i === sel.selectedIndex;
      it.className = 'dd-item' + (on ? ' on' : '');
      it.innerHTML = '<span>' + esc(o.text) + '</span>' + (on ? icon('check', 'sm') : '');
      it.addEventListener('click', () => {
        const changed = sel.selectedIndex !== i;
        sel.selectedIndex = i;
        btn.querySelector('.dd-label').textContent = o.text;
        closeDD();
        if (changed) sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      ddPop.appendChild(it);
    });
    document.body.appendChild(ddPop);
    const r = btn.getBoundingClientRect(), vh = window.innerHeight, vw = window.innerWidth;
    const w = Math.min(Math.max(r.width, 210), vw - 16);
    const left = Math.max(8, Math.min(r.left, vw - w - 8));
    const below = vh - r.bottom - 14, above = r.top - 14;
    const down = below >= Math.min(ddPop.scrollHeight, 220) || below >= above;
    ddPop.style.width = w + 'px';
    ddPop.style.left = left + 'px';
    ddPop.style.maxHeight = Math.max(140, Math.min(340, down ? below : above)) + 'px';
    if (down) ddPop.style.top = (r.bottom + 6) + 'px';
    else ddPop.style.bottom = (vh - r.top + 6) + 'px';
    const cur = ddPop.querySelector('.on');
    if (cur) ddPop.scrollTop = Math.max(0, cur.offsetTop - 60);
  }
  function enhanceSelects(root) {
    $$('select.select', root).forEach(sel => {
      if (sel.dataset.dd) return;
      sel.dataset.dd = '1';
      const wrap = document.createElement('div');
      wrap.className = 'dd';
      if (sel.style.maxWidth) wrap.style.maxWidth = sel.style.maxWidth;
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      sel.classList.add('dd-native');
      sel.tabIndex = -1;
      sel.setAttribute('aria-hidden', 'true');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dd-btn';
      btn.innerHTML = '<span class="dd-label"></span><svg class="ic sm dd-chev"><use href="#i-chev"/></svg>';
      wrap.appendChild(btn);
      const label = () => { const o = sel.options[sel.selectedIndex]; btn.querySelector('.dd-label').textContent = o ? o.text : ''; };
      label();
      sel.addEventListener('dd-refresh', label);
      btn.addEventListener('click', () => { if (ddOpen === btn) closeDD(); else openDD(btn, sel); });
    });
  }
  document.addEventListener('click', e => { if (ddPop && !e.target.closest('.dd-pop') && !e.target.closest('.dd-btn')) closeDD(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDD(); });
  window.addEventListener('scroll', e => { if (ddPop && !ddPop.contains(e.target)) closeDD(); }, true);
  window.addEventListener('resize', closeDD);

  /* Dialog konfirmasi (pengganti confirm bawaan browser) */
  function askConfirm(title, msg, okLabel, typed) {
    return new Promise(resolve => {
      const w = $('#confirmWrap'), inp = $('#confirmInput'), ok = $('#confirmOk');
      $('#confirmTitle').textContent = title;
      $('#confirmMsg').textContent = msg;
      ok.textContent = okLabel || 'Hapus';
      if (typed) { inp.hidden = false; inp.value = ''; inp.placeholder = 'Ketik ' + typed + ' untuk melanjutkan'; ok.disabled = true; }
      else { inp.hidden = true; ok.disabled = false; }
      inp.oninput = () => { ok.disabled = inp.value.trim().toUpperCase() !== typed; };
      w.hidden = false;
      const done = v => {
        w.hidden = true;
        w.removeEventListener('click', onClick);
        document.removeEventListener('keydown', onKey);
        resolve(v);
      };
      const onClick = e => {
        if (e.target.closest('#confirmOk')) { if (!ok.disabled) done(true); }
        else if (e.target.closest('#confirmCancel') || e.target === w) done(false);
      };
      const onKey = e => { if (e.key === 'Escape') done(false); else if (e.key === 'Enter' && !ok.disabled && !typed) done(true); };
      w.addEventListener('click', onClick);
      document.addEventListener('keydown', onKey);
      setTimeout(() => (typed ? inp : $('#confirmCancel')).focus(), 30);
    });
  }
  async function del(label, doneMsg, title, msg, fn) {
    if (await askConfirm(title, msg, 'Hapus')) mutate(label, fn, doneMsg);
  }

  /* ---------- Komponen kecil ---------- */
  const btn = (act, id, label, ic, cls) => '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + '>' + (ic ? icon(ic, 'sm') : '') + label + '</button>';
  const ibtn = (act, id, ic, label) => '<button type="button" class="icon-btn sm" data-act="' + act + '" data-id="' + esc(id) + '" aria-label="' + label + '" title="' + label + '">' + icon(ic, 'sm') + '</button>';
  const stat = (label, val, ic, cls, note) =>
    '<div class="card stat"><div class="stat-top"><span>' + label + '</span><span class="chip-ic ' + cls + '">' + icon(ic) + '</span></div><div class="stat-val">' + val + '</div><div class="stat-note">' + esc(note) + '</div></div>';
  const emptyBox = (ic, msg) => '<div class="empty">' + icon(ic) + '<div>' + msg + '</div></div>';
  const catChip = c => '<span class="chip-ic" style="background:' + c.color + '22;color:' + c.color + '">' + icon(c.icon) + '</span>';
  const statusOf = pct => pct >= 100 ? 'over' : pct >= 80 ? 'warn' : 'ok';
  const sel = (id, opts, extra) => '<select class="select" id="' + id + '" ' + (extra || '') + '>' + opts + '</select>';

  function txRow(t, o) {
    o = o || {};
    const c = catOfTx(t), inc = t.type === 'income', tr = t.type === 'transfer';
    const title = tr ? 'Transfer' + (t.note ? ': ' + t.note : '') : (t.note || c.name);
    const parts = [];
    if (tr) parts.push(esc(walletName(t.wallet)) + ' &rarr; ' + esc(walletName(t.to)));
    else parts.push(esc(c.name), esc(walletName(t.wallet)));
    if (o.date) parts.push(fmtDate(t.date));
    if (t.time) parts.push(esc(t.time));
    const tags = t.tags.length ? '<div class="tagrow">' + t.tags.map(g => '<button type="button" class="tagchip" data-act="tagFilter" data-id="' + esc(g) + '">#' + esc(g) + '</button>').join('') + '</div>' : '';
    const acts = o.acts ? '<div class="tx-acts">' + ibtn('dupTx', t.id, 'copy', 'Duplikat') + ibtn('editTx', t.id, 'edit', 'Ubah') + ibtn('delTx', t.id, 'trash', 'Hapus') + '</div>' : '';
    return '<div class="tx">' + catChip(c) + '<div class="tx-main"><b>' + esc(title) + '</b><span>' + parts.join(' &middot; ') + '</span>' + tags + acts + '</div>' +
      '<div class="tx-amt ' + (inc ? 'pos' : tr ? 'muted' : 'neg') + '">' + (inc ? '+' : tr ? '' : '-') + rupiah(t.amount) + '</div></div>';
  }

  /* ---------- Grafik ---------- */
  function niceStep(raw) {
    const p = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    const n = raw / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
  }
  function barChart(labels, inc, exp) {
    const W = 640, H = 230, L = 46, B = 28, T = 10, n = labels.length;
    const max = Math.max(100000, Math.max.apply(null, inc), Math.max.apply(null, exp));
    const step = niceStep(max / 4), top = step * Math.ceil(max / step);
    const ph = H - B - T, pw = W - L - 8, gw = pw / n, dense = n > 14;
    const bw = dense ? Math.max(3, gw / 2.5) : Math.min(26, gw / 3);
    let g = '';
    for (let v = 0; v <= top; v += step) {
      const y = T + ph - (v / top) * ph;
      g += '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '"/><text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + short(v) + '</text>';
    }
    for (let i = 0; i < n; i++) {
      const cx = L + gw * i + gw / 2, hi = (inc[i] / top) * ph, he = (exp[i] / top) * ph;
      const tip = '<title>' + esc(labels[i]) + ' - Masuk ' + rupiah(inc[i]) + ', Keluar ' + rupiah(exp[i]) + '</title>';
      g += '<rect x="' + (cx - bw - 1) + '" y="' + (T + ph - hi) + '" width="' + bw + '" height="' + hi + '" rx="' + (dense ? 1.5 : 5) + '" fill="var(--green)">' + tip + '</rect>';
      g += '<rect x="' + (cx + 1) + '" y="' + (T + ph - he) + '" width="' + bw + '" height="' + he + '" rx="' + (dense ? 1.5 : 5) + '" fill="var(--red)">' + tip + '</rect>';
      if (!dense || i % 5 === 0 || i === n - 1) g += '<text x="' + cx + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(labels[i]) + '</text>';
    }
    return '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik pemasukan dan pengeluaran">' + g + '</svg>';
  }
  function donut(map) {
    const entries = Object.entries(map).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);
    const total = sum(entries.map(e => e[1]));
    if (!total) return emptyBox('pie', 'Belum ada pengeluaran');
    let acc = 0, segs = '';
    entries.forEach(e => {
      const pct = (e[1] / total) * 100, len = Math.max(pct - 0.6, 0.1);
      segs += '<circle r="15.9155" cx="21" cy="21" fill="none" stroke="' + cat(e[0]).color + '" stroke-width="5.5" stroke-dasharray="' + len + ' ' + (100 - len) + '" stroke-dashoffset="' + (25 - acc) + '"><title>' + esc(cat(e[0]).name) + ' ' + rupiah(e[1]) + '</title></circle>';
      acc += pct;
    });
    const leg = entries.slice(0, 6).map(e => '<div><i style="background:' + cat(e[0]).color + '"></i><span>' + esc(cat(e[0]).name) + '</span><span>' + Math.round((e[1] / total) * 100) + '%</span></div>').join('');
    return '<div class="donut-wrap"><svg class="donut" viewBox="0 0 42 42"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="var(--surface2)" stroke-width="5.5"/>' + segs +
      '<text x="21" y="21.5" text-anchor="middle" class="donut-center">' + short(total) + '</text><text x="21" y="26" text-anchor="middle" class="donut-sub">Pengeluaran</text></svg><div class="dlegend">' + leg + '</div></div>';
  }

  /* ---------- Insight otomatis ---------- */
  function insights() {
    const out = [], today = todayStr(), key = curPeriod(), r = periodRange(key);
    if (!S.tx.length) return [{ tone: 'info', text: 'Catat beberapa transaksi dan insight otomatis akan muncul di sini.' }];
    const exps = S.tx.filter(t => t.type === 'expense');
    const w1 = exps.filter(t => t.date > addDays(today, -7) && t.date <= today);
    const w0 = exps.filter(t => t.date > addDays(today, -14) && t.date <= addDays(today, -7));
    const m1 = Object.entries(spentByCat(w1)).sort((a, b) => b[1] - a[1])[0];
    if (m1) out.push({ tone: 'info', text: 'Kategori paling boros 7 hari terakhir: ' + cat(m1[0]).name + ' (' + rupiah(m1[1]) + ').' });
    const s1 = sum(w1.map(t => t.amount)), s0 = sum(w0.map(t => t.amount));
    if (s0 > 0 && s1 > 0) {
      const p = Math.round(((s1 - s0) / s0) * 100);
      out.push({ tone: p > 20 ? 'warn' : p < 0 ? 'good' : 'info', text: 'Pengeluaran 7 hari terakhir ' + (p >= 0 ? 'naik ' : 'turun ') + Math.abs(p) + '% dibanding 7 hari sebelumnya.' });
    }
    const elapsed = Math.min(diffDays(r[0], r[1]) + 1, Math.max(1, diffDays(r[0], today) + 1));
    const pk = shiftYM(key, -1), pr = periodRange(pk), pend = addDays(pr[0], elapsed - 1);
    const prevSpent = sum(inPeriod(pk).filter(t => t.type === 'expense' && t.date <= pend).map(t => t.amount));
    const tt = totals(inPeriod(key));
    if (prevSpent > 0 && tt.exp > 0) {
      const p = Math.round(((tt.exp - prevSpent) / prevSpent) * 100);
      out.push({ tone: p > 15 ? 'warn' : p < 0 ? 'good' : 'info', text: 'Pengeluaran periode ini ' + Math.abs(p) + '% ' + (p >= 0 ? 'lebih tinggi' : 'lebih rendah') + ' dari periode lalu pada rentang hari yang sama.' });
    }
    if (tt.exp > 0) out.push({ tone: 'info', text: 'Rata-rata pengeluaran harian periode ini ' + rupiah(tt.exp / elapsed) + '.' });
    if (tt.inc > 0) {
      const rate = Math.round((tt.net / tt.inc) * 100);
      if (tt.net < 0) out.push({ tone: 'warn', text: 'Pengeluaran melebihi pemasukan sebesar ' + rupiah(-tt.net) + ' pada periode ini.' });
      else out.push({ tone: rate >= 20 ? 'good' : 'info', text: 'Anda menyisihkan ' + rate + '% dari pemasukan periode ini.' });
    }
    const spent = spentByCat(inPeriod(key));
    Object.keys(S.budgets).filter(id => S.budgets[id].m > 0).map(id => ({ id, pct: ((spent[id] || 0) / S.budgets[id].m) * 100 })).filter(b => b.pct >= 80).sort((a, b) => b.pct - a.pct).slice(0, 2)
      .forEach(b => out.push({ tone: 'warn', text: 'Anggaran ' + cat(b.id).name + (b.pct >= 100 ? ' sudah terlampaui (' : ' hampir habis (') + Math.round(b.pct) + '%).' }));
    S.debts.filter(d => remainOf(d) > 0 && d.due).forEach(d => {
      const n = diffDays(today, d.due);
      if (n < 0) out.push({ tone: 'warn', text: (d.kind === 'utang' ? 'Utang ke ' : 'Piutang dari ') + d.person + ' sudah lewat jatuh tempo ' + (-n) + ' hari.' });
      else if (n <= 7) out.push({ tone: 'warn', text: (d.kind === 'utang' ? 'Utang ke ' : 'Piutang dari ') + d.person + ' jatuh tempo ' + (n === 0 ? 'hari ini.' : n + ' hari lagi.') });
    });
    S.installments.filter(i => i.paid < i.tenor).forEach(i => {
      const n = diffDays(today, nextDue(i));
      if (n <= 7) out.push({ tone: 'warn', text: 'Cicilan ' + i.name + ' jatuh tempo ' + (n === 0 ? 'hari ini.' : n + ' hari lagi.') });
    });
    const ready = S.wishlist.filter(w => !w.done && w.plan <= today).length;
    if (ready) out.push({ tone: 'good', text: ready + ' item wishlist sudah melewati masa tunda dan siap dipertimbangkan.' });
    return out;
  }

  /* ---------- State tampilan ---------- */
  let dashPeriod = curPeriod(), dashChart = 'bulan', reportYear = new Date().getFullYear();
  let filters = { q: '', type: 'all', cat: 'all', wallet: 'all', period: 'all', from: '', to: '', min: '', max: '' };
  let txLimit = 50, txTab = 'semua', calYM = curYM(), calSel = todayStr();

  /* ---------- Tampilan: Dashboard ---------- */
  function backupBanner() {
    const st = S.settings;
    if (!S.tx.length && !S.debts.length && !S.goals.length) return '';
    const last = Math.max(st.backupAt || 0, st.createdAt || 0), days = Math.floor((Date.now() - last) / 864e5);
    if (days < 7 || Date.now() < (st.snoozeUntil || 0)) return '';
    return '<div class="card banner"><span class="chip-ic bg-amber">' + icon('shield') + '</span><div class="banner-text"><b>Saatnya mencadangkan data</b><div class="muted">' +
      (st.backupAt ? 'Cadangan terakhir ' + days + ' hari lalu.' : 'Data Anda belum pernah dicadangkan.') + ' Data hanya tersimpan di browser ini.</div></div>' +
      '<div class="banner-acts">' + btn('backup', null, 'Cadangkan', 'download', 'btn-primary sm') + btn('snooze', null, 'Nanti', null, 'sm') + '</div></div>';
  }
  function vDashboard() {
    const key = dashPeriod, list = inPeriod(key), tt = totals(list), isCur = key === curPeriod();
    const prev = totals(inPeriod(shiftYM(key, -1)));
    const bal = balances(), totalBal = sum(Object.values(bal));
    const delta = (a, b) => b === 0 ? periodLabel(key) : (a >= b ? '+' : '') + Math.round(((a - b) / b) * 100) + '% dari periode lalu';
    const sts = isCur ? safeToSpend() : null;
    const spent = spentByCat(list);
    const bud = Object.keys(S.budgets).filter(id => S.budgets[id].m > 0).map(id => ({ id, limit: S.budgets[id].m, spent: spent[id] || 0 }))
      .map(b => Object.assign(b, { pct: (b.spent / b.limit) * 100 })).sort((a, b) => b.pct - a.pct).slice(0, 4);
    let chart;
    if (dashChart === 'hari') {
      const r = periodRange(key), map = {}, labels = [], inc = [], exp = [];
      list.forEach(t => { if (t.type === 'transfer') return; const o = map[t.date] || (map[t.date] = { i: 0, e: 0 }); if (t.type === 'income') o.i += t.amount; else o.e += t.amount; });
      for (let d = r[0]; d <= r[1]; d = addDays(d, 1)) { const o = map[d] || { i: 0, e: 0 }; labels.push(String(+d.slice(8))); inc.push(o.i); exp.push(o.e); }
      chart = barChart(labels, inc, exp);
    } else {
      const labels = [], inc = [], exp = [];
      for (let i = 5; i >= 0; i--) { const k = shiftYM(key, -i), t = totals(inPeriod(k)); labels.push(MS[+k.slice(5) - 1]); inc.push(t.inc); exp.push(t.exp); }
      chart = barChart(labels, inc, exp);
    }
    const recent = list.slice().sort(cmpTx).slice(0, 6);
    const ins = insights().slice(0, 4);
    const presets = S.presets.length
      ? S.presets.map(p => '<button type="button" class="chip-btn" data-act="usePreset" data-id="' + p.id + '"><span>' + esc(p.name) + '</span><b class="' + (p.type === 'income' ? 'pos' : '') + '">' + (p.type === 'income' ? '+' : '') + rupiah(p.amount) + '</b></button>').join('')
      : '<span class="muted">Belum ada preset. Simpan transaksi langganan (kopi, parkir, makan siang) agar bisa dicatat sekali klik.</span>';
    return backupBanner() +
      (S.tx.length ? '' : '<div class="card welcome"><div class="chip-ic bg-blue">' + icon('wallet') + '</div><h2>Selamat datang di Finku</h2><p>Belum ada data. Mulai dengan mencatat transaksi pertama, lalu atur dompet, anggaran, dan target tabungan.</p>' + btn('addTx', null, 'Catat transaksi pertama', 'plus', 'btn-primary') + '</div>') +
      '<div class="toolbar no-print">' + sel('dashPeriod', periodOptions(key, false)) + '</div>' +
      '<div class="grid g4">' +
      stat('Total saldo', rupiah(totalBal), 'wallet', 'bg-blue', S.wallets.length + ' dompet') +
      stat('Pemasukan', rupiah(tt.inc), 'down', 'bg-green', delta(tt.inc, prev.inc)) +
      stat('Pengeluaran', rupiah(tt.exp), 'up', 'bg-red', delta(tt.exp, prev.exp)) +
      stat('Sisa aman harian', sts ? rupiah(sts.perDay) : '-', 'target', 'bg-amber', sts ? sts.left + ' hari tersisa, hari ini terpakai ' + rupiah(sts.todaySpent) : 'Hanya untuk periode berjalan') + '</div>' +
      '<div class="card" style="margin-top:18px"><h3>Catat cepat <span class="h3-acts">' + btn('addPreset', null, 'Preset', 'plus', 'sm') + (S.presets.length ? btn('managePresets', null, 'Kelola', null, 'sm') : '') + '</span></h3><div class="chips">' + presets + '</div></div>' +
      '<div class="grid g2" style="margin-top:18px"><div class="card"><h3>Arus kas <span class="seg mini">' +
      '<button type="button" data-act="chartMode" data-id="bulan" class="' + (dashChart === 'bulan' ? 'on' : '') + '">Per periode</button><button type="button" data-act="chartMode" data-id="hari" class="' + (dashChart === 'hari' ? 'on' : '') + '">Harian</button></span></h3>' +
      '<div class="legend"><span><i style="background:var(--green)"></i>Pemasukan</span><span><i style="background:var(--red)"></i>Pengeluaran</span></div>' + chart + '</div>' +
      '<div class="card"><h3>Pengeluaran per kategori</h3>' + donut(spent) + '</div></div>' +
      '<div class="grid g2e" style="margin-top:18px"><div class="card"><h3>Dompet ' + btn('goto', 'dompet', 'Kelola', null, 'sm') + '</h3>' +
      S.wallets.map(w => '<div class="tx"><span class="chip-ic bg-blue">' + icon(WALLET_KINDS[w.kind] ? WALLET_KINDS[w.kind][1] : 'wallet') + '</span><div class="tx-main"><b>' + esc(w.name) + '</b><span>' + (WALLET_KINDS[w.kind] ? WALLET_KINDS[w.kind][0] : '') + '</span></div><div class="tx-amt ' + (bal[w.id] < 0 ? 'neg' : '') + '">' + rupiah(bal[w.id]) + '</div></div>').join('') + '</div>' +
      '<div class="card"><h3>Insight otomatis ' + btn('goto', 'laporan', 'Lainnya', null, 'sm') + '</h3>' + insightList(ins) + '</div></div>' +
      '<div class="grid g2e" style="margin-top:18px"><div class="card"><h3>Transaksi terbaru ' + btn('goto', 'transaksi', 'Lihat semua', null, 'sm') + '</h3>' +
      (recent.length ? recent.map(t => txRow(t, { date: true })).join('') : emptyBox('list', 'Belum ada transaksi pada periode ini')) + '</div>' +
      '<div class="card"><h3>Status anggaran ' + btn('goto', 'anggaran', 'Kelola', null, 'sm') + '</h3>' + (bud.length ? bud.map(b => budgetRow(b, null, true)).join('') : emptyBox('chart', 'Belum ada anggaran')) + '</div></div>';
  }
  function insightList(ins) {
    const ic = { info: 'bulb', warn: 'alert', good: 'check' };
    return ins.length ? ins.map(i => '<div class="ins ' + i.tone + '"><span class="chip-ic">' + icon(ic[i.tone] || 'bulb') + '</span><div>' + esc(i.text) + '</div></div>').join('') : emptyBox('bulb', 'Belum ada insight');
  }

  /* ---------- Tampilan: Transaksi ---------- */
  const cmpTx = (a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')) || (b.id > a.id ? 1 : -1);
  function filtered() {
    const f = filters, q = f.q.trim().toLowerCase().replace(/^#/, '');
    const pr = f.period === 'all' ? null : periodRange(f.period);
    const mn = f.min === '' ? null : +f.min, mx = f.max === '' ? null : +f.max;
    return S.tx.filter(t => {
      if (f.type !== 'all' && t.type !== f.type) return false;
      if (f.cat !== 'all' && t.cat !== f.cat) return false;
      if (f.wallet !== 'all' && t.wallet !== f.wallet && t.to !== f.wallet) return false;
      if (pr && (t.date < pr[0] || t.date > pr[1])) return false;
      if (f.from && t.date < f.from) return false;
      if (f.to && t.date > f.to) return false;
      if (mn !== null && t.amount < mn) return false;
      if (mx !== null && t.amount > mx) return false;
      if (q && ((t.note || '') + ' ' + catOfTx(t).name + ' ' + walletName(t.wallet) + ' ' + t.tags.join(' ')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(cmpTx);
  }
  const filterActive = () => { const f = filters; return f.q || f.type !== 'all' || f.cat !== 'all' || f.wallet !== 'all' || f.period !== 'all' || f.from || f.to || f.min !== '' || f.max !== ''; };
  function vTransaksi() {
    const tabs = '<div class="tabs"><button type="button" data-act="tab" data-id="semua" class="' + (txTab === 'semua' ? 'on' : '') + '">Semua transaksi</button><button type="button" data-act="tab" data-id="rutin" class="' + (txTab === 'rutin' ? 'on' : '') + '">Transaksi rutin</button></div>';
    if (txTab === 'rutin') return tabs + vRutin();
    const list = filtered(), tt = totals(list), shown = list.slice(0, txLimit);
    const typeOpts = [['all', 'Semua jenis'], ['income', 'Pemasukan'], ['expense', 'Pengeluaran'], ['transfer', 'Transfer']].map(o => '<option value="' + o[0] + '"' + (filters.type === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('');
    const catOpts = '<option value="all">Semua kategori</option>' + allCats().map(c => '<option value="' + c.id + '"' + (filters.cat === c.id ? ' selected' : '') + '>' + esc(c.name) + (c.type === 'income' ? ' (masuk)' : '') + '</option>').join('');
    const walOpts = '<option value="all">Semua dompet</option>' + S.wallets.map(w => '<option value="' + w.id + '"' + (filters.wallet === w.id ? ' selected' : '') + '>' + esc(w.name) + '</option>').join('');
    let rows = '', last = '';
    shown.forEach(t => { if (t.date !== last) { last = t.date; rows += '<div class="day-head">' + fmtLong(t.date) + '</div>'; } rows += txRow(t, { acts: true }); });
    return tabs + '<div class="card"><div class="toolbar"><div class="grow">' + icon('search') + '<input class="input" id="fQ" data-filter="q" placeholder="Cari catatan, kategori, dompet, atau #tag" value="' + esc(filters.q) + '"></div>' +
      btn('transfer', null, 'Transfer', 'swap') + btn('csvTx', null, 'CSV', 'download') + btn('addTx', null, 'Tambah', 'plus', 'btn-primary') + '</div>' +
      '<div class="toolbar">' + sel('fType', typeOpts, 'data-filter="type"') + sel('fCat', catOpts, 'data-filter="cat"') + sel('fWallet', walOpts, 'data-filter="wallet"') + sel('fPeriod', periodOptions(filters.period, true), 'data-filter="period"') + '</div>' +
      '<div class="filter-grid"><label>Dari tanggal<input class="input" type="date" id="fFrom" data-filter="from" value="' + esc(filters.from) + '"></label><label>Sampai tanggal<input class="input" type="date" id="fTo" data-filter="to" value="' + esc(filters.to) + '"></label>' +
      '<label>Nominal minimum<input class="input" type="number" inputmode="numeric" min="0" id="fMin" data-filter="min" placeholder="0" value="' + esc(filters.min) + '"></label><label>Nominal maksimum<input class="input" type="number" inputmode="numeric" min="0" id="fMax" data-filter="max" placeholder="tanpa batas" value="' + esc(filters.max) + '"></label></div>' +
      '<div class="legend" style="margin:14px 0 6px"><span>' + list.length + ' transaksi</span><span class="pos">Masuk ' + rupiah(tt.inc) + '</span><span class="neg">Keluar ' + rupiah(tt.exp) + '</span><span>Selisih <b class="' + (tt.net >= 0 ? 'pos' : 'neg') + '">' + rupiah(tt.net) + '</b></span>' + (filterActive() ? btn('resetFilters', null, 'Reset filter', 'x', 'sm') : '') + '</div>' +
      (list.length ? rows + (list.length > txLimit ? '<div style="text-align:center;margin-top:14px">' + btn('moreTx', null, 'Tampilkan lebih banyak (' + (list.length - txLimit) + ' lagi)') + '</div>' : '') : emptyBox('list', filterActive() ? 'Tidak ada transaksi yang cocok' : 'Belum ada transaksi. Klik "Tambah" untuk mulai.')) + '</div>';
  }
  function vRutin() {
    const items = S.recurring.map(r => {
      const c = cat(r.cat), inc = r.type === 'income', on = r.active !== false;
      return '<div class="tx">' + catChip(c) + '<div class="tx-main"><b>' + esc(r.name) + '</b><span>Tiap tanggal ' + r.day + ' &middot; ' + esc(c.name) + ' &middot; ' + esc(walletName(r.wallet)) + '</span><span>Berikutnya: ' + fmtDate(r.next) + '</span>' +
        '<div class="tx-acts">' + ibtn('toggleRec', r.id, on ? 'pause' : 'play', on ? 'Jeda' : 'Aktifkan') + ibtn('editRec', r.id, 'edit', 'Ubah') + ibtn('delRec', r.id, 'trash', 'Hapus') + '</div></div>' +
        '<div><div class="tx-amt ' + (inc ? 'pos' : 'neg') + '">' + (inc ? '+' : '-') + rupiah(r.amount) + '</div><span class="badge ' + (on ? 'bg-green' : 'bg-amber') + '">' + (on ? 'Aktif' : 'Dijeda') + '</span></div></div>';
    }).join('');
    return '<div class="card"><h3>Transaksi rutin ' + btn('addRec', null, 'Tambah rutin', 'plus', 'btn-primary sm') + '</h3><p class="muted" style="margin:-6px 0 12px">Cicilan, kos, langganan digital, atau gaji bulanan. Transaksi dibuat otomatis saat aplikasi dibuka pada atau setelah tanggalnya.</p>' +
      (items || emptyBox('repeat', 'Belum ada transaksi rutin')) + '</div>';
  }

  /* ---------- Tampilan: Dompet ---------- */
  function vDompet() {
    const bal = balances(), total = sum(Object.values(bal));
    const cards = S.wallets.map(w => {
      const k = WALLET_KINDS[w.kind] || WALLET_KINDS.cash, n = S.tx.filter(t => t.wallet === w.id || t.to === w.id).length;
      return '<div class="card"><div class="goal-head"><span class="chip-ic bg-blue">' + icon(k[1]) + '</span><b>' + esc(w.name) + '</b>' + ibtn('editWallet', w.id, 'edit', 'Ubah') + ibtn('delWallet', w.id, 'trash', 'Hapus') + '</div>' +
        '<div class="stat-val ' + (bal[w.id] < 0 ? 'neg' : '') + '">' + rupiah(bal[w.id]) + '</div><div class="stat-note">' + k[0] + ' &middot; saldo awal ' + rupiah(+w.opening || 0) + ' &middot; ' + n + ' transaksi</div></div>';
    }).join('');
    return '<div class="toolbar"><div style="flex:1"></div>' + btn('transfer', null, 'Transfer', 'swap') + btn('addWallet', null, 'Dompet baru', 'plus', 'btn-primary') + '</div>' +
      '<div class="grid g3" style="margin-bottom:18px">' + stat('Total saldo', rupiah(total), 'wallet', 'bg-blue', S.wallets.length + ' dompet') +
      stat('Dompet terbesar', rupiah(Math.max.apply(null, Object.values(bal))), 'trend', 'bg-green', walletName(Object.keys(bal).sort((a, b) => bal[b] - bal[a])[0])) +
      stat('Transfer tercatat', String(S.tx.filter(t => t.type === 'transfer').length), 'swap', 'bg-amber', 'Tidak dihitung sebagai pemasukan atau pengeluaran') + '</div>' +
      '<div class="grid g3">' + cards + '</div>';
  }

  /* ---------- Tampilan: Anggaran ---------- */
  function budgetRow(b, key, compact) {
    const c = cat(b.id), pct = Math.round(b.pct), st = statusOf(b.pct);
    const label = st === 'over' ? 'Melebihi' : st === 'warn' ? 'Hampir habis' : 'Aman';
    const bcls = st === 'over' ? 'bg-red' : st === 'warn' ? 'bg-amber' : 'bg-green';
    let daily = '';
    if (!compact && b.d > 0 && key === curPeriod()) {
      const td = sum(inPeriod(key).filter(t => t.type === 'expense' && t.cat === b.id && t.date === todayStr()).map(t => t.amount)), dp = (td / b.d) * 100;
      daily = '<div class="prog-head" style="margin:12px 0 6px"><span class="muted">Hari ini: ' + rupiah(td) + ' dari ' + rupiah(b.d) + '</span><b>' + Math.round(dp) + '%</b></div><div class="bar ' + statusOf(dp) + '"><i style="width:' + Math.min(100, dp) + '%"></i></div>';
    }
    return '<div class="budget-item"><div class="prog-head"><div class="cell-cat">' + catChip(c) + esc(c.name) + '</div><div style="display:flex;align-items:center;gap:8px"><span class="badge ' + bcls + '">' + label + '</span>' +
      (compact ? '' : ibtn('editBudget', b.id, 'edit', 'Ubah') + ibtn('delBudget', b.id, 'trash', 'Hapus')) + '</div></div>' +
      '<div class="bar ' + st + '"><i style="width:' + Math.min(100, pct) + '%"></i></div>' +
      '<div class="prog-head" style="margin:8px 0 0"><span class="muted">' + rupiah(b.spent) + ' dari ' + rupiah(b.limit) + ' per bulan</span><b>' + pct + '%</b></div>' + daily + '</div>';
  }
  function vAnggaran() {
    const key = dashPeriod, spent = spentByCat(inPeriod(key));
    const items = Object.keys(S.budgets).map(id => ({ id, limit: S.budgets[id].m, d: S.budgets[id].d, spent: spent[id] || 0 }))
      .map(b => Object.assign(b, { pct: b.limit ? (b.spent / b.limit) * 100 : 0 }));
    const totLimit = sum(items.map(i => i.limit)), totSpent = sum(items.map(i => i.spent)), over = items.filter(i => i.pct >= 100).length;
    const sts = key === curPeriod() ? safeToSpend() : null;
    return '<div class="toolbar">' + sel('dashPeriod', periodOptions(key, false)) + '<div style="flex:1"></div>' + btn('addBudget', null, 'Atur anggaran', 'plus', 'btn-primary') + '</div>' +
      '<div class="grid g4">' + stat('Total anggaran', rupiah(totLimit), 'target', 'bg-blue', items.length + ' kategori') +
      stat('Terpakai', rupiah(totSpent), 'up', 'bg-red', totLimit ? Math.round((totSpent / totLimit) * 100) + '% dari anggaran' : '-') +
      stat('Sisa', rupiah(Math.max(0, totLimit - totSpent)), 'check', 'bg-green', over ? over + ' kategori melebihi batas' : 'Semua kategori aman') +
      stat('Sisa aman harian', sts ? rupiah(sts.perDay) : '-', 'calendar', 'bg-amber', sts ? (sts.basis === 'budget' ? 'Sisa anggaran dibagi ' + sts.left + ' hari' : 'Dari sisa pemasukan, ' + sts.left + ' hari') : 'Hanya untuk periode berjalan') + '</div>' +
      '<div class="card" style="margin-top:18px"><h3>Anggaran per kategori &middot; ' + esc(periodLabel(key)) + '</h3>' +
      (items.length ? items.sort((a, b) => b.pct - a.pct).map(b => budgetRow(b, key)).join('') : emptyBox('chart', 'Belum ada anggaran. Klik "Atur anggaran" untuk memulai.')) + '</div>';
  }

  /* ---------- Tampilan: Tabungan & Wishlist ---------- */
  function vTabungan() {
    const totT = sum(S.goals.map(g => g.target)), totS = sum(S.goals.map(g => g.saved)), today = todayStr();
    const goals = S.goals.map(g => {
      const pct = g.target ? Math.min(100, Math.round((g.saved / g.target) * 100)) : 0, done = g.saved >= g.target, left = Math.max(0, g.target - g.saved);
      let hint = '';
      if (done) hint = 'Target tercapai';
      else if (g.deadline) {
        const now = new Date(), d = dObj(g.deadline), mths = Math.max(1, (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth());
        hint = 'Perlu sekitar ' + rupiah(left / mths) + ' per bulan';
      }
      return '<div class="card"><div class="goal-head"><span class="chip-ic ' + (done ? 'bg-green' : 'bg-blue') + '">' + icon(done ? 'check' : 'target') + '</span><b>' + esc(g.name) + '</b>' + ibtn('editGoal', g.id, 'edit', 'Ubah') + ibtn('delGoal', g.id, 'trash', 'Hapus') + '</div>' +
        '<div class="bar ' + (done ? 'ok' : '') + '"><i style="width:' + pct + '%"></i></div><div class="goal-nums"><span><b>' + rupiah(g.saved) + '</b> <span class="muted">terkumpul</span></span><b>' + pct + '%</b></div>' +
        '<div class="muted" style="font-size:13px;margin-bottom:14px">Target ' + rupiah(g.target) + (g.deadline ? ' &middot; ' + fmtDate(g.deadline) : '') + '<br>' + hint + '</div>' + btn('fundGoal', g.id, 'Tambah dana', 'plus', 'block') + '</div>';
    }).join('');
    const pend = S.wishlist.filter(w => !w.done);
    const wish = S.wishlist.slice().sort((a, b) => (a.done - b.done) || a.plan.localeCompare(b.plan)).map(w => {
      const wait = diffDays(today, w.plan), ready = wait <= 0;
      return '<div class="card' + (w.done ? ' faded' : '') + '"><div class="goal-head"><span class="chip-ic ' + (w.done ? 'bg-blue' : ready ? 'bg-green' : 'bg-amber') + '">' + icon(w.done ? 'check' : 'star') + '</span><b>' + esc(w.name) + '</b>' + (w.done ? '' : ibtn('editWish', w.id, 'edit', 'Ubah')) + ibtn('delWish', w.id, 'trash', 'Hapus') + '</div>' +
        '<div class="stat-val" style="font-size:21px">' + rupiah(w.price) + '</div><div class="stat-note" style="margin:6px 0 14px">Rencana beli ' + fmtDate(w.plan) + '</div>' +
        (w.done ? '<span class="badge bg-blue">Sudah dibeli</span>' : '<div style="display:flex;align-items:center;gap:10px;justify-content:space-between"><span class="badge ' + (ready ? 'bg-green' : 'bg-amber') + '">' + (ready ? 'Boleh dibeli' : 'Tunda ' + wait + ' hari lagi') + '</span>' + btn('buyWish', w.id, 'Beli', 'check', 'sm') + '</div>') + '</div>';
    }).join('');
    return '<div class="toolbar"><div style="flex:1"></div>' + btn('addGoal', null, 'Target baru', 'plus', 'btn-primary') + '</div>' +
      '<div class="grid g3" style="margin-bottom:18px">' + stat('Total terkumpul', rupiah(totS), 'piggy', 'bg-green', S.goals.length + ' target') + stat('Total target', rupiah(totT), 'target', 'bg-blue', 'Gabungan semua target') +
      stat('Progres keseluruhan', (totT ? Math.round((totS / totT) * 100) : 0) + '%', 'trend', 'bg-amber', 'Sisa ' + rupiah(Math.max(0, totT - totS))) + '</div>' +
      (S.goals.length ? '<div class="grid g3">' + goals + '</div>' : '<div class="card">' + emptyBox('piggy', 'Belum ada target tabungan') + '</div>') +
      '<div class="toolbar" style="margin-top:28px"><h2 class="sec-title">Wishlist &amp; aturan tunda beli</h2><div style="flex:1"></div>' + btn('addWish', null, 'Tambah wishlist', 'plus') + '</div>' +
      '<p class="muted" style="margin:-8px 0 14px">Tunda pembelian sampai tanggal rencana untuk menyaring belanja impulsif. Total incaran: ' + rupiah(sum(pend.map(w => w.price))) + '.</p>' +
      (S.wishlist.length ? '<div class="grid g3">' + wish + '</div>' : '<div class="card">' + emptyBox('star', 'Belum ada barang incaran') + '</div>');
  }

  /* ---------- Tampilan: Utang & Cicilan ---------- */
  function vUtang() {
    const today = todayStr();
    const utang = sum(S.debts.filter(d => d.kind === 'utang').map(remainOf)), piutang = sum(S.debts.filter(d => d.kind === 'piutang').map(remainOf));
    const active = S.installments.filter(i => i.paid < i.tenor);
    const debts = S.debts.slice().sort((a, b) => (remainOf(a) === 0) - (remainOf(b) === 0) || (a.due || '9').localeCompare(b.due || '9')).map(d => {
      const rem = remainOf(d), paid = paidOf(d), pct = d.amount ? Math.round((paid / d.amount) * 100) : 0, lunas = rem === 0, isU = d.kind === 'utang';
      const od = d.due && !lunas ? diffDays(today, d.due) : null;
      const hist = d.payments.length ? '<details><summary>Riwayat bayar (' + d.payments.length + ')</summary>' + d.payments.slice().sort((a, b) => b.date.localeCompare(a.date)).map(p => '<div class="pay-line"><span>' + fmtDate(p.date) + '</span><b>' + rupiah(p.amount) + '</b>' + ibtn('delPay', d.id + '|' + p.id, 'x', 'Hapus pembayaran') + '</div>').join('') + '</details>' : '';
      return '<div class="card' + (lunas ? ' faded' : '') + '"><div class="goal-head"><span class="chip-ic ' + (isU ? 'bg-red' : 'bg-green') + '">' + icon(isU ? 'up' : 'down') + '</span><b>' + esc(d.person) + '<div class="muted" style="font-weight:400;font-size:12.5px">' + (isU ? 'Utang saya' : 'Piutang') + (d.note ? ' &middot; ' + esc(d.note) : '') + '</div></b>' + ibtn('editDebt', d.id, 'edit', 'Ubah') + ibtn('delDebt', d.id, 'trash', 'Hapus') + '</div>' +
        '<div class="bar ' + (lunas ? 'ok' : '') + '"><i style="width:' + Math.min(100, pct) + '%"></i></div><div class="goal-nums"><span><b>' + rupiah(rem) + '</b> <span class="muted">sisa dari ' + rupiah(d.amount) + '</span></span><b>' + pct + '%</b></div>' +
        '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span class="badge ' + (lunas ? 'bg-green' : od !== null && od < 0 ? 'bg-red' : od !== null && od <= 7 ? 'bg-amber' : 'bg-blue') + '">' + (lunas ? 'Lunas' : od === null ? 'Tanpa tenggat' : od < 0 ? 'Lewat ' + (-od) + ' hari' : od === 0 ? 'Jatuh tempo hari ini' : 'Jatuh tempo ' + fmtDate(d.due)) + '</span>' + (lunas ? '' : btn('payDebt', d.id, isU ? 'Bayar' : 'Terima', 'check', 'sm')) + '</div>' + hist + '</div>';
    }).join('');
    const insts = S.installments.map(i => {
      const pct = Math.round((i.paid / i.tenor) * 100), done = i.paid >= i.tenor, nd = nextDue(i);
      return '<div class="card' + (done ? ' faded' : '') + '"><div class="goal-head"><span class="chip-ic bg-amber">' + icon('card') + '</span><b>' + esc(i.name) + '<div class="muted" style="font-weight:400;font-size:12.5px">' + rupiah(i.monthly) + ' per bulan &middot; tanggal ' + i.day + '</div></b>' + ibtn('editInst', i.id, 'edit', 'Ubah') + ibtn('delInst', i.id, 'trash', 'Hapus') + '</div>' +
        '<div class="bar ' + (done ? 'ok' : '') + '"><i style="width:' + pct + '%"></i></div><div class="goal-nums"><span><b>Cicilan ' + Math.min(i.paid + 1, i.tenor) + '</b> <span class="muted">dari ' + i.tenor + ' bulan</span></span><b>' + pct + '%</b></div>' +
        '<div class="muted" style="font-size:13px;margin-bottom:12px">Sisa tanggungan ' + rupiah((i.tenor - i.paid) * i.monthly) + (done ? '' : ' &middot; berikutnya ' + fmtDate(nd)) + '</div>' +
        (done ? '<span class="badge bg-green">Lunas</span>' : btn('payInst', i.id, 'Bayar cicilan ke-' + (i.paid + 1), 'check', 'block')) + '</div>';
    }).join('');
    return '<div class="grid g4" style="margin-bottom:18px">' + stat('Utang saya', rupiah(utang), 'up', 'bg-red', S.debts.filter(d => d.kind === 'utang' && remainOf(d) > 0).length + ' belum lunas') +
      stat('Piutang', rupiah(piutang), 'down', 'bg-green', S.debts.filter(d => d.kind === 'piutang' && remainOf(d) > 0).length + ' belum lunas') +
      stat('Cicilan per bulan', rupiah(sum(active.map(i => i.monthly))), 'card', 'bg-amber', active.length + ' cicilan berjalan') +
      stat('Sisa cicilan', rupiah(sum(active.map(i => (i.tenor - i.paid) * i.monthly))), 'target', 'bg-blue', 'Total tanggungan cicilan') + '</div>' +
      '<div class="toolbar"><h2 class="sec-title">Utang &amp; piutang</h2><div style="flex:1"></div>' + btn('addDebt', null, 'Catat utang/piutang', 'plus', 'btn-primary') + '</div>' +
      '<p class="muted" style="margin:-8px 0 14px">Dicatat terpisah dari arus kas harian, lengkap dengan riwayat bayar.</p>' +
      (S.debts.length ? '<div class="grid g3">' + debts + '</div>' : '<div class="card">' + emptyBox('users', 'Belum ada catatan utang atau piutang') + '</div>') +
      '<div class="toolbar" style="margin-top:28px"><h2 class="sec-title">Cicilan</h2><div style="flex:1"></div>' + btn('addInst', null, 'Tambah cicilan', 'plus') + '</div>' +
      (S.installments.length ? '<div class="grid g3">' + insts + '</div>' : '<div class="card">' + emptyBox('card', 'Belum ada cicilan') + '</div>');
  }

  /* ---------- Tampilan: Kalender ---------- */
  function calEvents(ym) {
    const ev = {}, p = ym.split('-').map(Number), dim = new Date(p[0], p[1], 0).getDate(), end = ym + '-' + pad(dim);
    const add = (d, o) => { (ev[d] || (ev[d] = [])).push(o); };
    if (payday() <= dim) add(ym + '-' + pad(payday()), { k: 'pay', text: payday() > 1 ? 'Hari gajian, awal periode baru' : 'Awal periode baru' });
    S.debts.forEach(d => { if (d.due && d.due.slice(0, 7) === ym && remainOf(d) > 0) add(d.due, { k: 'due', text: 'Jatuh tempo ' + (d.kind === 'utang' ? 'utang ke ' : 'piutang dari ') + d.person + ' (' + rupiah(remainOf(d)) + ')' }); });
    if (ym >= curYM()) S.installments.forEach(i => { if (i.paid < i.tenor) add(ym + '-' + pad(Math.min(28, +i.day || 1)), { k: 'due', text: 'Cicilan ' + i.name + ' (' + rupiah(i.monthly) + ')' }); });
    S.recurring.forEach(r => {
      if (r.active === false) return;
      let d = r.next, g = 0;
      while (d <= end && g++ < 60) { if (d >= ym + '-01') add(d, { k: 'due', text: 'Transaksi rutin: ' + r.name + ' (' + rupiah(r.amount) + ')' }); d = shiftYM(d.slice(0, 7), 1) + '-' + pad(r.day); }
    });
    return ev;
  }
  function vKalender() {
    const p = calYM.split('-').map(Number), dim = new Date(p[0], p[1], 0).getDate(), startDow = (new Date(p[0], p[1] - 1, 1).getDay() + 6) % 7;
    const map = {}, today = todayStr(), ev = calEvents(calYM);
    S.tx.forEach(t => {
      if (t.date.slice(0, 7) !== calYM || t.type === 'transfer') return;
      const o = map[t.date] || (map[t.date] = { inc: 0, exp: 0, big: false });
      if (t.type === 'income') o.inc += t.amount; else { o.exp += t.amount; if (t.amount >= S.settings.bigTx) o.big = true; }
    });
    let cells = '';
    for (let i = 0; i < startDow; i++) cells += '<span class="cal-cell out"></span>';
    for (let d = 1; d <= dim; d++) {
      const ds = calYM + '-' + pad(d), o = map[ds], e = ev[ds] || [];
      const dots = (o && o.inc ? '<i class="d-inc"></i>' : '') + (o && o.exp ? '<i class="d-exp"></i>' : '') + (e.some(x => x.k === 'due') ? '<i class="d-due"></i>' : '') + (e.some(x => x.k === 'pay') ? '<i class="d-pay"></i>' : '');
      cells += '<button type="button" class="cal-cell' + (ds === today ? ' today' : '') + (ds === calSel ? ' sel' : '') + (o && o.big ? ' big' : '') + '" data-act="calSel" data-id="' + ds + '"><span>' + d + '</span><span class="cal-dots">' + dots + '</span></button>';
    }
    const dayTx = S.tx.filter(t => t.date === calSel).sort(cmpTx), dayEv = ev[calSel] || [], dt = totals(dayTx);
    return '<div class="card"><div class="cal-top">' + ibtn('calNav', '-1', 'chevl', 'Bulan sebelumnya') + '<h3 style="margin:0;flex:1;justify-content:center">' + ymLabel(calYM) + '</h3>' + ibtn('calNav', '1', 'chevr', 'Bulan berikutnya') + btn('calToday', null, 'Hari ini', null, 'sm') + '</div>' +
      '<div class="cal-head">' + ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(x => '<span>' + x + '</span>').join('') + '</div><div class="cal-grid">' + cells + '</div>' +
      '<div class="legend" style="margin-top:14px"><span><i style="background:var(--green)"></i>Pemasukan</span><span><i style="background:var(--red)"></i>Pengeluaran</span><span><i style="background:var(--amber)"></i>Jatuh tempo</span><span><i style="background:var(--primary)"></i>Gajian</span><span><i class="ring"></i>Transaksi besar</span></div></div>' +
      '<div class="card" style="margin-top:18px"><h3>' + fmtLong(calSel) + ' ' + btn('addTxOn', calSel, 'Tambah', 'plus', 'sm') + '</h3>' +
      dayEv.map(x => '<div class="ins ' + (x.k === 'due' ? 'warn' : 'info') + '"><span class="chip-ic">' + icon(x.k === 'due' ? 'clock' : 'calendar') + '</span><div>' + esc(x.text) + '</div></div>').join('') +
      (dayTx.length ? '<div class="legend" style="margin:8px 0 0"><span class="pos">Masuk ' + rupiah(dt.inc) + '</span><span class="neg">Keluar ' + rupiah(dt.exp) + '</span></div>' + dayTx.map(t => txRow(t, { acts: true })).join('') : (dayEv.length ? '' : emptyBox('calendar', 'Tidak ada transaksi pada tanggal ini'))) + '</div>';
  }

  /* ---------- Tampilan: Laporan ---------- */
  function vLaporan() {
    const y = reportYear, keys = [];
    for (let m = 1; m <= 12; m++) keys.push(y + '-' + pad(m));
    const per = keys.map(k => Object.assign({ k }, totals(inPeriod(k))));
    const tI = sum(per.map(p => p.inc)), tE = sum(per.map(p => p.exp));
    const spent = {};
    keys.forEach(k => { const m = spentByCat(inPeriod(k)); Object.keys(m).forEach(c => { spent[c] = (spent[c] || 0) + m[c]; }); });
    const totalSp = sum(Object.values(spent)), top = Object.entries(spent).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const years = Array.from(new Set(S.tx.map(t => +t.date.slice(0, 4)).concat([new Date().getFullYear()]))).sort().reverse();
    const cur = dashPeriod, a = spentByCat(inPeriod(cur)), b = spentByCat(inPeriod(shiftYM(cur, -1)));
    const cmpRows = Array.from(new Set(Object.keys(a).concat(Object.keys(b)))).sort((x, z) => (a[z] || 0) - (a[x] || 0)).map(id => {
      const dlt = (b[id] || 0) === 0 ? null : Math.round((((a[id] || 0) - b[id]) / b[id]) * 100);
      return '<tr><td><div class="cell-cat">' + catChip(cat(id)) + esc(cat(id).name) + '</div></td><td class="num">' + rupiah(a[id] || 0) + '</td><td class="num">' + rupiah(b[id] || 0) + '</td><td class="num ' + (dlt === null ? '' : dlt > 0 ? 'neg' : 'pos') + '">' + (dlt === null ? '-' : (dlt > 0 ? '+' : '') + dlt + '%') + '</td></tr>';
    }).join('');
    return '<div class="toolbar no-print">' + sel('repYear', years.map(v => '<option' + (v === y ? ' selected' : '') + '>' + v + '</option>').join('')) + '<div style="flex:1"></div>' + btn('print', null, 'Cetak laporan', 'print') + btn('csvYear', null, 'Ekspor CSV', 'download') + '</div>' +
      '<div class="grid g3">' + stat('Pemasukan ' + y, rupiah(tI), 'down', 'bg-green', 'Rata-rata ' + rupiah(tI / 12) + ' per periode') + stat('Pengeluaran ' + y, rupiah(tE), 'up', 'bg-red', 'Rata-rata ' + rupiah(tE / 12) + ' per periode') +
      stat('Selisih bersih', rupiah(tI - tE), 'wallet', 'bg-blue', tI ? 'Rasio tabungan ' + Math.round(((tI - tE) / tI) * 100) + '%' : '-') + '</div>' +
      '<div class="card" style="margin-top:18px"><h3>Insight otomatis</h3>' + insightList(insights()) + '</div>' +
      '<div class="card" style="margin-top:18px"><h3>Arus kas per periode ' + y + '</h3><div class="legend"><span><i style="background:var(--green)"></i>Pemasukan</span><span><i style="background:var(--red)"></i>Pengeluaran</span></div>' + barChart(keys.map(k => MS[+k.slice(5) - 1]), per.map(p => p.inc), per.map(p => p.exp)) + '</div>' +
      '<div class="grid g2e" style="margin-top:18px"><div class="card"><h3>Ringkasan per periode</h3><div class="table-wrap"><table><thead><tr><th>Periode</th><th class="num">Masuk</th><th class="num">Keluar</th><th class="num">Selisih</th></tr></thead><tbody>' +
      per.map(p => '<tr><td>' + esc(payday() === 1 ? MONTHS[+p.k.slice(5) - 1] : periodLabel(p.k)) + '</td><td class="num pos">' + rupiah(p.inc) + '</td><td class="num neg">' + rupiah(p.exp) + '</td><td class="num"><b class="' + (p.net >= 0 ? 'pos' : 'neg') + '">' + rupiah(p.net) + '</b></td></tr>').join('') +
      '<tr><td><b>Total</b></td><td class="num pos"><b>' + rupiah(tI) + '</b></td><td class="num neg"><b>' + rupiah(tE) + '</b></td><td class="num"><b>' + rupiah(tI - tE) + '</b></td></tr></tbody></table></div></div>' +
      '<div class="card"><h3>Kategori terbesar ' + y + '</h3>' + (top.length ? top.map(e => { const c = cat(e[0]), p = Math.round((e[1] / totalSp) * 100); return '<div class="budget-item"><div class="prog-head"><div class="cell-cat">' + catChip(c) + esc(c.name) + '</div><b>' + rupiah(e[1]) + '</b></div><div class="bar"><i style="width:' + p + '%;background:' + c.color + '"></i></div><div class="muted" style="font-size:12.5px;margin-top:6px">' + p + '% dari total pengeluaran</div></div>'; }).join('') : emptyBox('pie', 'Belum ada data')) + '</div></div>' +
      '<div class="card" style="margin-top:18px"><h3>Perbandingan antar-periode</h3><p class="muted" style="margin:-6px 0 10px">' + esc(periodLabel(cur)) + ' dibanding ' + esc(periodLabel(shiftYM(cur, -1))) + '. Ganti periode lewat Dashboard.</p>' +
      (cmpRows ? '<div class="table-wrap"><table><thead><tr><th>Kategori</th><th class="num">Periode ini</th><th class="num">Sebelumnya</th><th class="num">Selisih</th></tr></thead><tbody>' + cmpRows + '</tbody></table></div>' : emptyBox('chart', 'Belum ada pengeluaran untuk dibandingkan')) + '</div>';
  }

  /* ---------- Tampilan: Pengaturan ---------- */
  function vPengaturan() {
    const st = S.settings, q = storageInfo();
    const paydayOpts = Array.from({ length: 28 }, (_, i) => '<option value="' + (i + 1) + '"' + (st.payday === i + 1 ? ' selected' : '') + '>' + (i === 0 ? 'Tanggal 1 (kalender biasa)' : 'Tanggal ' + (i + 1)) + '</option>').join('');
    const catRows = type => allCats().filter(c => c.type === type).map(c => {
      const hid = S.hiddenCats.includes(c.id);
      return '<div class="tx' + (hid ? ' faded' : '') + '">' + catChip(c) + '<div class="tx-main"><b>' + esc(c.name) + '</b><span>' + (c.custom ? 'Kategori sendiri' : 'Bawaan') + (hid ? ' &middot; disembunyikan' : '') + '</span></div>' +
        '<div class="acts">' + ibtn('toggleCat', c.id, hid ? 'eyeoff' : 'eye', hid ? 'Tampilkan' : 'Sembunyikan') + (c.custom ? ibtn('delCat', c.id, 'trash', 'Hapus') : '') + '</div></div>';
    }).join('');
    const tagCount = {};
    S.tx.forEach(t => t.tags.forEach(g => { tagCount[g] = (tagCount[g] || 0) + 1; }));
    const tags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);
    const row = (t, d, c) => '<div class="setting-row"><div><b>' + t + '</b><p>' + d + '</p></div>' + c + '</div>';
    return '<div class="card" style="max-width:820px"><h3>Umum</h3>' +
      row('Nama profil', 'Ditampilkan pada avatar', '<input class="input" id="setName" style="max-width:240px" value="' + esc(st.name) + '">') +
      row('Tema tampilan', 'Mode terang atau gelap', sel('setTheme', '<option value="light"' + (st.theme === 'light' ? ' selected' : '') + '>Terang</option><option value="dark"' + (st.theme === 'dark' ? ' selected' : '') + '>Gelap</option>', 'style="max-width:240px"')) +
      row('Siklus gajian', 'Periode bulanan dimulai pada tanggal ini (misalnya 25), tidak harus tanggal 1', sel('setPayday', paydayOpts, 'style="max-width:240px"')) +
      row('Batas transaksi besar', 'Pengeluaran sebesar ini atau lebih ditandai di kalender', '<input class="input" type="number" min="1" id="setBig" style="max-width:240px" value="' + st.bigTx + '">') + '</div>' +
      '<div class="card" style="max-width:820px;margin-top:18px"><h3>Kategori ' + btn('addCat', null, 'Kategori baru', 'plus', 'sm') + '</h3><div class="sub-title">Pengeluaran</div>' + catRows('expense') + '<div class="sub-title">Pemasukan</div>' + catRows('income') + '</div>' +
      '<div class="card" style="max-width:820px;margin-top:18px"><h3>Tag</h3><p class="muted" style="margin:-6px 0 12px">Tambahkan tag saat mencatat transaksi (misalnya #darurat, #kebutuhan, #impulsif). Klik tag untuk memfilter.</p>' +
      (tags.length ? '<div class="chips">' + tags.map(g => '<button type="button" class="tagchip big" data-act="tagFilter" data-id="' + esc(g[0]) + '">#' + esc(g[0]) + ' <b>' + g[1] + '</b></button>').join('') + '</div>' : '<span class="muted">Belum ada tag yang dipakai.</span>') + '</div>' +
      '<div class="card" style="max-width:820px;margin-top:18px"><h3>Data &amp; keamanan</h3>' +
      row('Penggunaan penyimpanan', 'Estimasi memori localStorage yang dipakai Finku (batas browser sekitar 5 MB)', '<div style="min-width:200px;flex:1;max-width:280px"><div class="bar ' + (q.pct > 80 ? 'over' : q.pct > 50 ? 'warn' : 'ok') + '"><i style="width:' + Math.max(1, q.pct) + '%"></i></div><div class="muted" style="font-size:12.5px;margin-top:6px">' + fmtBytes(q.bytes) + ' dari ~5 MB (' + q.pct.toFixed(1) + '%)</div></div>') +
      row('Cadangkan data', st.backupAt ? 'Cadangan terakhir ' + fmtDate(dStr(new Date(st.backupAt))) : 'Belum pernah dicadangkan. Unduh seluruh data sebagai file JSON.', btn('backup', null, 'Unduh cadangan', 'download')) +
      row('Pulihkan data', 'Impor file cadangan JSON (menggantikan data saat ini)', '<label class="btn" style="cursor:pointer">' + icon('upload', 'sm') + 'Pilih file<input type="file" id="fileRestore" accept="application/json,.json" hidden></label>') +
      row('Hapus semua data', 'Menghapus seluruh data. Perlu konfirmasi dua kali.', btn('reset', null, 'Hapus semua', 'trash', 'btn-danger')) + '</div>' +
      '<p class="muted" style="margin-top:14px;max-width:820px">Seluruh data disimpan di browser ini (localStorage) dan tidak dikirim ke server mana pun. Tekan <b>?</b> untuk melihat pintasan keyboard.</p>';
  }
  function storageInfo() {
    let bytes = 0;
    try { bytes = (localStorage.getItem(KEY) || '').length * 2; } catch (e) { /* abaikan */ }
    const quota = 5 * 1024 * 1024;
    return { bytes, quota, pct: Math.min(100, (bytes / quota) * 100) };
  }

  /* ---------- Form ---------- */
  function txForm(src, mode) {
    if (src && src.type === 'transfer') return transferForm(src, mode);
    const edit = mode === 'edit';
    const t = src ? Object.assign({}, src) : { type: 'expense', date: todayStr(), time: nowTime(), cat: '', amount: '', note: '', wallet: S.settings.lastWallet, tags: [] };
    if (mode === 'dup') { t.date = todayStr(); t.time = nowTime(); }
    if (!t.cat || !allCats().some(c => c.id === t.cat && c.type === t.type)) t.cat = (catsOf(t.type)[0] || {}).id;
    const used = {};
    S.tx.forEach(x => x.tags.forEach(g => { used[g] = (used[g] || 0) + 1; }));
    const sug = ['darurat', 'kebutuhan', 'impulsif'].concat(Object.keys(used).sort((a, b) => used[b] - used[a])).filter((g, i, a) => a.indexOf(g) === i).slice(0, 8);
    openModal(edit ? 'Ubah transaksi' : mode === 'dup' ? 'Duplikat transaksi' : 'Transaksi baru',
      '<input type="hidden" name="type" value="' + t.type + '">' +
      '<div class="seg" id="typeSeg"><button type="button" data-t="expense" class="exp ' + (t.type === 'expense' ? 'on' : '') + '">Pengeluaran</button><button type="button" data-t="income" class="inc ' + (t.type === 'income' ? 'on' : '') + '">Pemasukan</button></div>' +
      '<div class="field"><label>Jumlah (Rp)</label><input class="input" name="amount" type="number" inputmode="decimal" min="1" step="any" required value="' + esc(t.amount) + '" placeholder="0"></div>' +
      '<div class="field"><label>Catatan</label><input class="input" name="note" maxlength="80" value="' + esc(t.note) + '" placeholder="Contoh: grab ke kantor"><div class="hint" id="catHint"></div></div>' +
      '<div class="row2"><div class="field"><label>Kategori</label><select class="select" name="cat" id="catSel">' + catOptions(t.type, t.cat) + '</select></div>' +
      '<div class="field"><label>Dompet</label><select class="select" name="wallet">' + walletOptions(validWallet(t.wallet)) + '</select></div></div>' +
      '<div class="row2"><div class="field"><label>Tanggal</label><input class="input" name="date" type="date" required value="' + t.date + '"></div>' +
      '<div class="field"><label>Jam</label><input class="input" name="time" type="time" value="' + esc(t.time || '') + '"></div></div>' +
      '<div class="field"><label>Tag</label><input class="input" name="tags" placeholder="#darurat #kebutuhan" value="' + esc(t.tags.map(x => '#' + x).join(' ')) + '"><div class="chips" id="tagChips">' +
      sug.map(g => '<button type="button" class="tagchip' + (t.tags.includes(g) ? ' on' : '') + '" data-tag="' + esc(g) + '">#' + esc(g) + '</button>').join('') + '</div></div>' +
      (edit ? '' : '<label class="check"><input type="checkbox" name="aspreset"> Simpan sebagai preset sekali klik</label>') + actionsHTML(edit ? 'Simpan' : 'Tambah'),
      fd => {
        const rec = { type: fd.get('type'), amount: parseFloat(fd.get('amount')), cat: fd.get('cat'), wallet: fd.get('wallet'), date: fd.get('date'), time: fd.get('time') || '', note: (fd.get('note') || '').trim(), tags: parseTags(fd.get('tags')) };
        if (!(rec.amount > 0)) return toast('Jumlah harus lebih dari nol');
        if (!rec.date) return toast('Tanggal wajib diisi');
        const aspreset = fd.get('aspreset');
        closeModal();
        mutate(edit ? 'Ubah transaksi' : 'Tambah transaksi', () => {
          if (edit) Object.assign(src, rec); else S.tx.push(Object.assign({ id: uid() }, rec));
          S.settings.lastWallet = rec.wallet;
          if (aspreset) S.presets.push({ id: uid(), name: rec.note || cat(rec.cat).name, amount: rec.amount, type: rec.type, cat: rec.cat, wallet: rec.wallet });
        }, edit ? 'Transaksi diperbarui' : 'Transaksi ditambahkan');
      },
      form => {
        const cs = $('#catSel', form), note = form.querySelector('[name=note]'), typeIn = form.querySelector('[name=type]');
        let touched = false;
        cs.addEventListener('change', () => { touched = true; $('#catHint').textContent = ''; });
        $('#typeSeg').addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          $$('#typeSeg button').forEach(x => x.classList.toggle('on', x === b));
          typeIn.value = b.dataset.t;
          cs.innerHTML = catOptions(b.dataset.t);
          cs.dispatchEvent(new Event('dd-refresh'));
          touched = false; $('#catHint').textContent = '';
        });
        if (!edit && mode !== 'dup') note.addEventListener('input', () => {
          if (touched) return;
          const id = suggestCat(note.value, typeIn.value);
          if (id && cs.value !== id) { cs.value = id; cs.dispatchEvent(new Event('dd-refresh')); $('#catHint').textContent = 'Kategori disarankan: ' + cat(id).name; }
        });
        $('#tagChips').addEventListener('click', e => {
          const b = e.target.closest('[data-tag]'); if (!b) return;
          const inp = form.querySelector('[name=tags]'), cur = parseTags(inp.value), i = cur.indexOf(b.dataset.tag);
          if (i >= 0) cur.splice(i, 1); else cur.push(b.dataset.tag);
          inp.value = cur.map(x => '#' + x).join(' ');
          b.classList.toggle('on', i < 0);
        });
      });
  }
  function transferForm(src, mode) {
    if (S.wallets.length < 2) return toast('Tambahkan minimal 2 dompet untuk transfer');
    const edit = mode === 'edit';
    const t = src ? Object.assign({}, src) : { date: todayStr(), time: nowTime(), amount: '', note: '', wallet: S.wallets[0].id, to: S.wallets[1].id, tags: [] };
    if (mode === 'dup') { t.date = todayStr(); t.time = nowTime(); }
    openModal(edit ? 'Ubah transfer' : 'Transfer antar dompet',
      '<div class="row2"><div class="field"><label>Dari dompet</label><select class="select" name="wallet">' + walletOptions(t.wallet) + '</select></div><div class="field"><label>Ke dompet</label><select class="select" name="to">' + walletOptions(t.to) + '</select></div></div>' +
      '<div class="field"><label>Jumlah (Rp)</label><input class="input" name="amount" type="number" inputmode="decimal" min="1" step="any" required value="' + esc(t.amount) + '" placeholder="0"></div>' +
      '<div class="row2"><div class="field"><label>Tanggal</label><input class="input" name="date" type="date" required value="' + t.date + '"></div><div class="field"><label>Jam</label><input class="input" name="time" type="time" value="' + esc(t.time || '') + '"></div></div>' +
      '<div class="field"><label>Catatan</label><input class="input" name="note" maxlength="80" value="' + esc(t.note) + '" placeholder="Opsional"></div>' +
      '<p class="muted" style="margin-bottom:14px;font-size:13px">Transfer tidak dihitung sebagai pemasukan maupun pengeluaran.</p>' + actionsHTML(edit ? 'Simpan' : 'Transfer'),
      fd => {
        const rec = { type: 'transfer', cat: 'transfer', wallet: fd.get('wallet'), to: fd.get('to'), amount: parseFloat(fd.get('amount')), date: fd.get('date'), time: fd.get('time') || '', note: (fd.get('note') || '').trim(), tags: [] };
        if (!(rec.amount > 0)) return toast('Jumlah harus lebih dari nol');
        if (rec.wallet === rec.to) return toast('Dompet asal dan tujuan harus berbeda');
        closeModal();
        mutate('Transfer', () => { if (edit) Object.assign(src, rec); else S.tx.push(Object.assign({ id: uid() }, rec)); }, edit ? 'Transfer diperbarui' : 'Transfer dicatat');
      });
  }
  function walletForm(w) {
    openModal(w ? 'Ubah dompet' : 'Dompet baru',
      '<div class="field"><label>Nama dompet</label><input class="input" name="name" required maxlength="30" value="' + esc(w ? w.name : '') + '" placeholder="Contoh: Dana, BCA, Dompet harian"></div>' +
      '<div class="row2"><div class="field"><label>Jenis</label><select class="select" name="kind">' + Object.keys(WALLET_KINDS).map(k => '<option value="' + k + '"' + (w && w.kind === k ? ' selected' : '') + '>' + WALLET_KINDS[k][0] + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>Saldo awal (Rp)</label><input class="input" name="opening" type="number" inputmode="decimal" step="any" value="' + (w ? w.opening : 0) + '"></div></div>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), kind: fd.get('kind'), opening: parseFloat(fd.get('opening')) || 0 };
        if (!rec.name) return toast('Nama dompet wajib diisi');
        closeModal();
        mutate('Dompet', () => { if (w) Object.assign(w, rec); else S.wallets.push(Object.assign({ id: 'w_' + uid() }, rec)); }, 'Dompet disimpan');
      });
  }
  function typeCatFields(t) {
    return '<div class="row2"><div class="field"><label>Jenis</label><select class="select" name="type" id="pType"><option value="expense"' + (t.type === 'expense' ? ' selected' : '') + '>Pengeluaran</option><option value="income"' + (t.type === 'income' ? ' selected' : '') + '>Pemasukan</option></select></div>' +
      '<div class="field"><label>Kategori</label><select class="select" name="cat" id="pCat">' + catOptions(t.type, t.cat) + '</select></div></div>';
  }
  function bindTypeCat(form) {
    $('#pType', form).addEventListener('change', e => { const c = $('#pCat', form); c.innerHTML = catOptions(e.target.value); c.dispatchEvent(new Event('dd-refresh')); });
  }
  function presetForm() {
    const t = { type: 'expense', cat: (catsOf('expense')[0] || {}).id };
    openModal('Preset cepat',
      '<div class="field"><label>Nama</label><input class="input" name="name" required maxlength="30" placeholder="Contoh: Kopi, Parkir, Makan siang"></div>' +
      '<div class="field"><label>Jumlah (Rp)</label><input class="input" name="amount" type="number" inputmode="decimal" min="1" step="any" required placeholder="18000"></div>' +
      typeCatFields(t) + '<div class="field"><label>Dompet</label><select class="select" name="wallet">' + walletOptions(S.settings.lastWallet) + '</select></div>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), amount: parseFloat(fd.get('amount')), type: fd.get('type'), cat: fd.get('cat'), wallet: fd.get('wallet') };
        if (!rec.name || !(rec.amount > 0)) return toast('Lengkapi nama dan jumlah');
        closeModal();
        mutate('Preset', () => { S.presets.push(Object.assign({ id: uid() }, rec)); }, 'Preset disimpan');
      }, bindTypeCat);
  }
  function managePresets() {
    const draw = () => S.presets.length ? S.presets.map(p => '<div class="tx"><div class="tx-main"><b>' + esc(p.name) + '</b><span>' + esc(cat(p.cat).name) + ' &middot; ' + esc(walletName(p.wallet)) + '</span></div><div class="tx-amt">' + rupiah(p.amount) + '</div>' + ibtn('delPreset', p.id, 'trash', 'Hapus') + '</div>').join('') : emptyBox('bolt', 'Belum ada preset');
    openModal('Kelola preset', '<div id="presetList">' + draw() + '</div><div class="modal-actions"><button type="button" class="btn" data-close>Tutup</button></div>', null,
      () => { $('#presetList').addEventListener('click', e => { const b = e.target.closest('[data-act=delPreset]'); if (!b) return; e.stopPropagation(); mutate('Hapus preset', () => { S.presets = S.presets.filter(p => p.id !== b.dataset.id); }, null); $('#presetList').innerHTML = draw(); }); });
  }
  function recForm(r) {
    const t = r ? r : { type: 'expense', cat: (catsOf('expense')[0] || {}).id, name: '', amount: '', wallet: S.settings.lastWallet, next: todayStr() };
    openModal(r ? 'Ubah transaksi rutin' : 'Transaksi rutin baru',
      '<div class="field"><label>Nama</label><input class="input" name="name" required maxlength="40" value="' + esc(t.name) + '" placeholder="Contoh: Kos, Netflix, Gaji"></div>' +
      '<div class="field"><label>Jumlah (Rp)</label><input class="input" name="amount" type="number" inputmode="decimal" min="1" step="any" required value="' + esc(t.amount) + '"></div>' +
      typeCatFields(t) + '<div class="row2"><div class="field"><label>Dompet</label><select class="select" name="wallet">' + walletOptions(validWallet(t.wallet)) + '</select></div>' +
      '<div class="field"><label>' + (r ? 'Tanggal berikutnya' : 'Mulai tanggal') + '</label><input class="input" name="next" type="date" required value="' + t.next + '"></div></div>' +
      '<p class="muted" style="margin-bottom:14px;font-size:13px">Diulang tiap bulan pada tanggal yang sama (maksimal tanggal 28).</p>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), amount: parseFloat(fd.get('amount')), type: fd.get('type'), cat: fd.get('cat'), wallet: fd.get('wallet'), next: fd.get('next') };
        if (!rec.name || !(rec.amount > 0) || !rec.next) return toast('Lengkapi data transaksi rutin');
        rec.day = Math.min(28, +rec.next.slice(8));
        closeModal();
        let made = 0;
        mutate('Transaksi rutin', () => {
          if (r) Object.assign(r, rec); else S.recurring.push(Object.assign({ id: uid(), active: true }, rec));
          made = runRecurring();
        }, null);
        toast('Transaksi rutin disimpan' + (made ? ', ' + made + ' transaksi dibuat' : ''), { undo: true });
      }, bindTypeCat);
  }
  function budgetForm(id) {
    const avail = id ? [cat(id)] : catsOf('expense').filter(c => !(c.id in S.budgets));
    if (!avail.length) return toast('Semua kategori sudah punya anggaran');
    const b = id ? S.budgets[id] : { m: '', d: '' };
    openModal(id ? 'Ubah anggaran' : 'Atur anggaran',
      '<div class="field"><label>Kategori</label><select class="select" name="cat">' + avail.map(c => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>Batas per bulan (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="m" required value="' + (b.m || '') + '"></div>' +
      '<div class="field"><label>Batas per hari (Rp, opsional)</label><input class="input" type="number" inputmode="numeric" min="0" name="d" value="' + (b.d || '') + '"></div>' + actionsHTML('Simpan'),
      fd => {
        const m = parseFloat(fd.get('m')), d = parseFloat(fd.get('d')) || 0;
        if (!(m > 0)) return toast('Batas bulanan harus lebih dari nol');
        closeModal();
        mutate('Anggaran', () => { S.budgets[fd.get('cat')] = { m, d }; }, 'Anggaran disimpan');
      });
  }
  function goalForm(g) {
    openModal(g ? 'Ubah target' : 'Target baru',
      '<div class="field"><label>Nama target</label><input class="input" name="name" required maxlength="40" value="' + esc(g ? g.name : '') + '" placeholder="Contoh: Dana darurat"></div>' +
      '<div class="row2"><div class="field"><label>Target (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="target" required value="' + (g ? g.target : '') + '"></div>' +
      '<div class="field"><label>Terkumpul (Rp)</label><input class="input" type="number" inputmode="numeric" min="0" name="saved" value="' + (g ? g.saved : 0) + '"></div></div>' +
      '<div class="field"><label>Tenggat</label><input class="input" type="date" name="deadline" value="' + (g ? g.deadline || '' : '') + '"></div>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), target: parseFloat(fd.get('target')), saved: parseFloat(fd.get('saved') || 0), deadline: fd.get('deadline') };
        if (!rec.name || !(rec.target > 0)) return toast('Lengkapi nama dan target');
        closeModal();
        mutate('Target', () => { if (g) Object.assign(g, rec); else S.goals.push(Object.assign({ id: uid() }, rec)); }, 'Target disimpan');
      });
  }
  function recordForm(title, ok, defAmount, note, catId, onDone, extra) {
    openModal(title,
      (defAmount === null ? '<div class="field"><label>Jumlah (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="amt" required></div>' : '<div class="field"><label>Jumlah (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="amt" required value="' + defAmount + '"></div>') +
      '<div class="field"><label>Dompet</label><select class="select" name="wallet">' + walletOptions(S.settings.lastWallet) + '</select></div>' +
      '<label class="check"><input type="checkbox" name="rec" checked> Catat juga sebagai pengeluaran (' + esc(cat(catId).name) + ')</label>' + (extra || '') + actionsHTML(ok),
      fd => {
        const a = parseFloat(fd.get('amt'));
        if (!(a > 0)) return toast('Jumlah tidak valid');
        closeModal();
        onDone(a, !!fd.get('rec'), fd.get('wallet'));
      });
    void note;
  }
  const pushExpense = (a, wallet, note, catId, tag) => S.tx.push({ id: uid(), date: todayStr(), time: nowTime(), type: 'expense', cat: catId, amount: a, note, wallet, tags: tag ? [tag] : [] });
  function fundForm(g) {
    recordForm('Tambah dana: ' + g.name, 'Tambahkan', null, '', 'lain_k', (a, rec, wallet) => {
      mutate('Tambah dana', () => { g.saved += a; if (rec) pushExpense(a, wallet, 'Tabungan: ' + g.name, 'lain_k', 'tabungan'); }, 'Dana ditambahkan');
    });
  }
  function wishForm(w) {
    openModal(w ? 'Ubah wishlist' : 'Wishlist baru',
      '<div class="field"><label>Nama barang</label><input class="input" name="name" required maxlength="50" value="' + esc(w ? w.name : '') + '"></div>' +
      '<div class="row2"><div class="field"><label>Harga (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="price" required value="' + (w ? w.price : '') + '"></div>' +
      '<div class="field"><label>Rencana beli</label><input class="input" type="date" name="plan" required value="' + (w ? w.plan : addDays(todayStr(), 7)) + '"></div></div>' +
      '<p class="muted" style="margin-bottom:14px;font-size:13px">Tanggal bawaan 7 hari ke depan sebagai masa tunda untuk menyaring belanja impulsif.</p>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), price: parseFloat(fd.get('price')), plan: fd.get('plan') };
        if (!rec.name || !(rec.price > 0) || !rec.plan) return toast('Lengkapi data wishlist');
        closeModal();
        mutate('Wishlist', () => { if (w) Object.assign(w, rec); else S.wishlist.push(Object.assign({ id: uid(), done: false }, rec)); }, 'Wishlist disimpan');
      });
  }
  function buyWishForm(w) {
    recordForm('Beli: ' + w.name, 'Tandai dibeli', w.price, '', 'belanja', (a, rec, wallet) => {
      mutate('Beli wishlist', () => { w.done = true; if (rec) pushExpense(a, wallet, w.name, 'belanja', 'wishlist'); }, 'Ditandai sudah dibeli');
    });
  }
  function debtForm(d) {
    openModal(d ? 'Ubah catatan' : 'Utang / piutang baru',
      '<div class="row2"><div class="field"><label>Jenis</label><select class="select" name="kind"><option value="utang"' + (d && d.kind === 'utang' ? ' selected' : '') + '>Utang saya</option><option value="piutang"' + (d && d.kind === 'piutang' ? ' selected' : '') + '>Piutang (saya meminjamkan)</option></select></div>' +
      '<div class="field"><label>Nama orang</label><input class="input" name="person" required maxlength="40" value="' + esc(d ? d.person : '') + '"></div></div>' +
      '<div class="field"><label>Jumlah (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="amount" required value="' + (d ? d.amount : '') + '"></div>' +
      '<div class="row2"><div class="field"><label>Tanggal</label><input class="input" type="date" name="date" required value="' + (d ? d.date : todayStr()) + '"></div><div class="field"><label>Jatuh tempo</label><input class="input" type="date" name="due" value="' + (d && d.due ? d.due : '') + '"></div></div>' +
      '<div class="field"><label>Catatan</label><input class="input" name="note" maxlength="60" value="' + esc(d ? d.note : '') + '"></div>' + actionsHTML('Simpan'),
      fd => {
        const rec = { kind: fd.get('kind'), person: fd.get('person').trim(), amount: parseFloat(fd.get('amount')), date: fd.get('date'), due: fd.get('due') || '', note: (fd.get('note') || '').trim() };
        if (!rec.person || !(rec.amount > 0)) return toast('Lengkapi nama dan jumlah');
        closeModal();
        mutate('Utang/piutang', () => { if (d) Object.assign(d, rec); else S.debts.push(Object.assign({ id: uid(), payments: [] }, rec)); }, 'Catatan disimpan');
      });
  }
  function payDebtForm(d) {
    const isU = d.kind === 'utang', rem = remainOf(d);
    openModal((isU ? 'Bayar utang ke ' : 'Terima dari ') + d.person,
      '<p class="muted" style="margin-bottom:14px">Sisa ' + rupiah(rem) + '</p><div class="field"><label>Jumlah (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" max="' + rem + '" name="amt" required value="' + rem + '"></div>' +
      '<div class="field"><label>Tanggal</label><input class="input" type="date" name="date" required value="' + todayStr() + '"></div>' + actionsHTML('Simpan'),
      fd => {
        const a = Math.min(parseFloat(fd.get('amt')), rem);
        if (!(a > 0)) return toast('Jumlah tidak valid');
        closeModal();
        mutate('Pembayaran', () => { d.payments.push({ id: uid(), date: fd.get('date'), amount: a }); }, remainOf(d) - a <= 0 ? 'Lunas' : 'Pembayaran dicatat');
      });
  }
  function instForm(i) {
    openModal(i ? 'Ubah cicilan' : 'Cicilan baru',
      '<div class="field"><label>Nama cicilan</label><input class="input" name="name" required maxlength="40" value="' + esc(i ? i.name : '') + '" placeholder="Contoh: Motor, HP, Paylater"></div>' +
      '<div class="row2"><div class="field"><label>Cicilan per bulan (Rp)</label><input class="input" type="number" inputmode="numeric" min="1" name="monthly" required value="' + (i ? i.monthly : '') + '"></div>' +
      '<div class="field"><label>Tenor (bulan)</label><input class="input" type="number" inputmode="numeric" min="1" max="360" name="tenor" required value="' + (i ? i.tenor : '') + '"></div></div>' +
      '<div class="row2"><div class="field"><label>Sudah dibayar (kali)</label><input class="input" type="number" inputmode="numeric" min="0" name="paid" value="' + (i ? i.paid : 0) + '"></div>' +
      '<div class="field"><label>Jatuh tempo (tanggal)</label><input class="input" type="number" inputmode="numeric" min="1" max="28" name="day" required value="' + (i ? i.day : 1) + '"></div></div>' + actionsHTML('Simpan'),
      fd => {
        const rec = { name: fd.get('name').trim(), monthly: parseFloat(fd.get('monthly')), tenor: parseInt(fd.get('tenor'), 10), paid: parseInt(fd.get('paid'), 10) || 0, day: Math.min(28, Math.max(1, parseInt(fd.get('day'), 10) || 1)) };
        if (!rec.name || !(rec.monthly > 0) || !(rec.tenor > 0)) return toast('Lengkapi data cicilan');
        rec.paid = Math.min(rec.paid, rec.tenor);
        closeModal();
        mutate('Cicilan', () => { if (i) Object.assign(i, rec); else S.installments.push(Object.assign({ id: uid() }, rec)); }, 'Cicilan disimpan');
      });
  }
  function payInstForm(i) {
    recordForm('Bayar cicilan ke-' + (i.paid + 1) + ': ' + i.name, 'Bayar', i.monthly, '', 'tagihan', (a, rec, wallet) => {
      mutate('Bayar cicilan', () => { i.paid = Math.min(i.tenor, i.paid + 1); if (rec) pushExpense(a, wallet, 'Cicilan ' + i.name + ' (' + i.paid + '/' + i.tenor + ')', 'tagihan', 'cicilan'); }, i.paid + 1 >= i.tenor ? 'Cicilan lunas' : 'Cicilan dibayar');
    });
  }
  function catForm() {
    openModal('Kategori baru',
      '<div class="field"><label>Nama kategori</label><input class="input" name="name" required maxlength="24"></div>' +
      '<div class="field"><label>Jenis</label><select class="select" name="type"><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select></div>' +
      '<div class="field"><label>Warna</label><div class="swatches">' + COLORS.map((c, i) => '<label class="sw"><input type="radio" name="color" value="' + c + '"' + (i === 0 ? ' checked' : '') + '><i style="background:' + c + '"></i></label>').join('') + '</div></div>' +
      '<div class="field"><label>Ikon</label><div class="swatches">' + CAT_ICONS.map((c, i) => '<label class="isw"><input type="radio" name="icon" value="' + c + '"' + (i === 0 ? ' checked' : '') + '>' + icon(c) + '</label>').join('') + '</div></div>' + actionsHTML('Simpan'),
      fd => {
        const name = fd.get('name').trim(), type = fd.get('type');
        if (!name) return toast('Nama kategori wajib diisi');
        if (allCats().some(c => c.type === type && c.name.toLowerCase() === name.toLowerCase())) return toast('Kategori dengan nama itu sudah ada');
        closeModal();
        mutate('Kategori', () => { S.customCats.push({ id: 'c_' + uid(), name, type, icon: fd.get('icon'), color: fd.get('color'), custom: true }); }, 'Kategori ditambahkan');
      });
  }
  function shortcutsModal() {
    const rows = [['n', 'Transaksi baru'], ['/', 'Cari transaksi'], ['1 - 9', 'Pindah halaman sesuai urutan menu'], ['Ctrl + Z', 'Urungkan perubahan terakhir'], ['?', 'Tampilkan pintasan ini'], ['Esc', 'Tutup dialog']];
    openModal('Pintasan keyboard', rows.map(r => '<div class="setting-row" style="padding:10px 0"><span>' + r[1] + '</span><kbd>' + r[0] + '</kbd></div>').join('') + '<div class="modal-actions"><button type="button" class="btn" data-close>Tutup</button></div>');
  }

  /* ---------- Ekspor & cadangan ---------- */
  function download(name, text, mime) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function exportCSV(list, name) {
    const q = v => '"' + String(v).replace(/"/g, '""') + '"';
    const lines = ['Tanggal,Jam,Jenis,Kategori,Dompet,Tujuan,Catatan,Tag,Jumlah'];
    list.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(t => lines.push([t.date, t.time || '', t.type === 'income' ? 'Pemasukan' : t.type === 'expense' ? 'Pengeluaran' : 'Transfer', q(catOfTx(t).name), q(walletName(t.wallet)), q(t.type === 'transfer' ? walletName(t.to) : ''), q(t.note || ''), q(t.tags.join(' ')), t.amount].join(',')));
    download(name, '﻿' + lines.join('\n'), 'text/csv;charset=utf-8');
    toast('CSV diunduh');
  }
  function backup() {
    download('cadangan-finku-' + todayStr() + '.json', JSON.stringify(S, null, 2), 'application/json');
    S.settings.backupAt = Date.now(); save(); render();
    toast('Cadangan diunduh');
  }

  /* ---------- Aksi ---------- */
  const A = {
    addTx() { closeSidebar(); txForm(); },
    addTxOn(date) { txForm({ type: 'expense', date, time: nowTime(), cat: '', amount: '', note: '', wallet: S.settings.lastWallet, tags: [] }, 'tpl'); },
    editTx(id) { txForm(S.tx.find(x => x.id === id), 'edit'); },
    dupTx(id) { txForm(S.tx.find(x => x.id === id), 'dup'); },
    delTx(id) { del('Hapus transaksi', 'Transaksi dihapus', 'Hapus transaksi?', 'Transaksi ini akan dihapus. Anda masih bisa mengurungkannya sesaat setelahnya.', () => { S.tx = S.tx.filter(x => x.id !== id); }); },
    moreTx() { txLimit += 50; render(); },
    csvTx() { exportCSV(filtered(), 'transaksi-finku.csv'); },
    csvYear() { exportCSV(S.tx.filter(x => x.date.startsWith(String(reportYear))), 'transaksi-finku-' + reportYear + '.csv'); },
    resetFilters() { filters = { q: '', type: 'all', cat: 'all', wallet: 'all', period: 'all', from: '', to: '', min: '', max: '' }; txLimit = 50; render(); },
    tab(id) { txTab = id; render(); },
    tagFilter(id) { filters = { q: '#' + id, type: 'all', cat: 'all', wallet: 'all', period: 'all', from: '', to: '', min: '', max: '' }; txTab = 'semua'; txLimit = 50; go('transaksi'); },
    goto(id) { go(id); },
    transfer() { transferForm(); },
    addWallet() { walletForm(); },
    editWallet(id) { walletForm(walletOf(id)); },
    delWallet(id) {
      if (S.wallets.length <= 1) return toast('Minimal harus ada satu dompet');
      if (S.tx.some(t => t.wallet === id || t.to === id)) return toast('Dompet masih dipakai transaksi');
      del('Hapus dompet', 'Dompet dihapus', 'Hapus dompet?', 'Dompet "' + walletName(id) + '" akan dihapus.', () => { S.wallets = S.wallets.filter(w => w.id !== id); });
    },
    addPreset() { presetForm(); },
    managePresets() { managePresets(); },
    usePreset(id) {
      const p = S.presets.find(x => x.id === id); if (!p) return;
      mutate('Preset ' + p.name, () => { S.tx.push({ id: uid(), date: todayStr(), time: nowTime(), type: p.type, cat: p.cat, amount: p.amount, note: p.name, wallet: validWallet(p.wallet), tags: [] }); }, 'Tercatat: ' + p.name + ' ' + rupiah(p.amount));
    },
    addRec() { recForm(); },
    editRec(id) { recForm(S.recurring.find(r => r.id === id)); },
    toggleRec(id) {
      const r = S.recurring.find(x => x.id === id);
      mutate('Transaksi rutin', () => { r.active = r.active === false; if (r.active) { const t = todayStr(); let g = 0; while (r.next < t && g++ < 60) r.next = shiftYM(r.next.slice(0, 7), 1) + '-' + pad(r.day); } }, r.active === false ? 'Transaksi rutin dijeda' : 'Transaksi rutin diaktifkan');
    },
    delRec(id) { del('Hapus transaksi rutin', 'Transaksi rutin dihapus', 'Hapus transaksi rutin?', 'Transaksi yang sudah tercatat tidak ikut terhapus.', () => { S.recurring = S.recurring.filter(r => r.id !== id); }); },
    addBudget() { budgetForm(); },
    editBudget(id) { budgetForm(id); },
    delBudget(id) { del('Hapus anggaran', 'Anggaran dihapus', 'Hapus anggaran?', 'Batas anggaran kategori ini akan dihapus.', () => { delete S.budgets[id]; }); },
    addGoal() { goalForm(); },
    editGoal(id) { goalForm(S.goals.find(g => g.id === id)); },
    delGoal(id) { del('Hapus target', 'Target dihapus', 'Hapus target?', 'Target tabungan beserta progresnya akan dihapus.', () => { S.goals = S.goals.filter(g => g.id !== id); }); },
    fundGoal(id) { fundForm(S.goals.find(g => g.id === id)); },
    addWish() { wishForm(); },
    editWish(id) { wishForm(S.wishlist.find(w => w.id === id)); },
    buyWish(id) {
      const w = S.wishlist.find(x => x.id === id);
      if (diffDays(todayStr(), w.plan) > 0) askConfirm('Masih dalam masa tunda', 'Rencana beli "' + w.name + '" baru tanggal ' + fmtDate(w.plan) + '. Yakin ingin membelinya sekarang?', 'Tetap beli').then(ok => { if (ok) buyWishForm(w); });
      else buyWishForm(w);
    },
    delWish(id) { del('Hapus wishlist', 'Wishlist dihapus', 'Hapus dari wishlist?', 'Item ini akan dihapus.', () => { S.wishlist = S.wishlist.filter(w => w.id !== id); }); },
    addDebt() { debtForm(); },
    editDebt(id) { debtForm(S.debts.find(d => d.id === id)); },
    delDebt(id) { del('Hapus catatan', 'Catatan dihapus', 'Hapus catatan?', 'Catatan beserta riwayat bayarnya akan dihapus.', () => { S.debts = S.debts.filter(d => d.id !== id); }); },
    payDebt(id) { payDebtForm(S.debts.find(d => d.id === id)); },
    delPay(id) { const p = id.split('|'); mutate('Hapus pembayaran', () => { const d = S.debts.find(x => x.id === p[0]); if (d) d.payments = d.payments.filter(x => x.id !== p[1]); }, 'Pembayaran dihapus'); },
    addInst() { instForm(); },
    editInst(id) { instForm(S.installments.find(i => i.id === id)); },
    delInst(id) { del('Hapus cicilan', 'Cicilan dihapus', 'Hapus cicilan?', 'Catatan cicilan ini akan dihapus.', () => { S.installments = S.installments.filter(i => i.id !== id); }); },
    payInst(id) { payInstForm(S.installments.find(i => i.id === id)); },
    calNav(id) { calYM = shiftYM(calYM, +id); calSel = calYM === curYM() ? todayStr() : calYM + '-01'; render(); },
    calToday() { calYM = curYM(); calSel = todayStr(); render(); },
    calSel(id) { calSel = id; render(); },
    chartMode(id) { dashChart = id; render(); },
    backup() { backup(); },
    snooze() { S.settings.snoozeUntil = Date.now() + 3 * 864e5; save(); render(); },
    undo() { undo(); },
    theme() { S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark'; S.settings.themeSet = true; save(); applyTheme(); if (currentView() === 'pengaturan') render(); },
    shortcuts() { shortcutsModal(); },
    addCat() { catForm(); },
    toggleCat(id) { mutate('Kategori', () => { S.hiddenCats = S.hiddenCats.includes(id) ? S.hiddenCats.filter(x => x !== id) : S.hiddenCats.concat(id); }, null); },
    delCat(id) {
      if (S.tx.some(t => t.cat === id)) return toast('Kategori dipakai transaksi, sembunyikan saja');
      del('Hapus kategori', 'Kategori dihapus', 'Hapus kategori?', 'Kategori "' + cat(id).name + '" akan dihapus.', () => {
        const type = cat(id).type;
        S.customCats = S.customCats.filter(c => c.id !== id); delete S.budgets[id];
        S.presets.forEach(p => { if (p.cat === id) p.cat = type === 'income' ? 'lain_p' : 'lain_k'; });
        S.recurring.forEach(p => { if (p.cat === id) p.cat = type === 'income' ? 'lain_p' : 'lain_k'; });
      });
    },
    print() { window.print(); },
    async reset() {
      if (!(await askConfirm('Hapus semua data?', 'Seluruh transaksi, dompet, anggaran, target, utang, dan pengaturan data akan dihapus.', 'Lanjutkan'))) return;
      if (!(await askConfirm('Yakin sepenuhnya?', 'Langkah terakhir. Disarankan mengunduh cadangan dulu. Ketik HAPUS untuk menghapus semuanya.', 'Hapus semua', 'HAPUS'))) return;
      mutate('Hapus semua data', () => { const keep = S.settings; S = blank(); S.settings = Object.assign(S.settings, { name: keep.name, theme: keep.theme, themeSet: keep.themeSet, payday: keep.payday, bigTx: keep.bigTx }); }, 'Semua data dihapus');
    }
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = A[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el.dataset.id, el); }
  });

  /* ---------- Render & routing ---------- */
  const currentView = () => { const h = (location.hash || '#dashboard').slice(1); return VIEWS[h] ? h : 'dashboard'; };
  const closeSidebar = () => { $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); };
  function go(v) { if (currentView() === v && location.hash === '#' + v) render(); else location.hash = '#' + v; }
  function render() {
    const v = currentView();
    $('#viewTitle').textContent = VIEWS[v][0];
    $('#viewSub').textContent = VIEWS[v][1];
    document.title = VIEWS[v][0] + ' - Finku';
    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.view === v));
    const fn = { dashboard: vDashboard, transaksi: vTransaksi, dompet: vDompet, anggaran: vAnggaran, tabungan: vTabungan, utang: vUtang, kalender: vKalender, laporan: vLaporan, pengaturan: vPengaturan }[v];
    closeDD();
    $('#view').innerHTML = fn();
    enhanceSelects($('#view'));
    updateUndoBtn();
  }
  window.addEventListener('hashchange', () => { closeSidebar(); render(); window.scrollTo(0, 0); });
  $('#btnMenu').addEventListener('click', () => { $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); });
  $('#scrim').addEventListener('click', closeSidebar);

  const view = $('#view');
  let fTimer = 0;
  function setFilter(el) { filters[el.dataset.filter] = el.value; txLimit = 50; render(); }
  view.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.filter && el.tagName === 'INPUT' && el.type !== 'date') {
      const id = el.id, pos = el.selectionStart;
      clearTimeout(fTimer);
      fTimer = setTimeout(() => { setFilter(el); const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { /* number */ } } }, 180);
    } else if (el.id === 'setName') { S.settings.name = el.value; save(); applyTheme(); }
  });
  view.addEventListener('change', e => {
    const el = e.target, id = el.id;
    if (el.dataset.filter && (el.tagName === 'SELECT' || el.type === 'date')) setFilter(el);
    else if (id === 'dashPeriod') { dashPeriod = el.value; render(); }
    else if (id === 'repYear') { reportYear = +el.value; render(); }
    else if (id === 'setTheme') { S.settings.theme = el.value; S.settings.themeSet = true; save(); applyTheme(); }
    else if (id === 'setPayday') { S.settings.payday = +el.value; save(); dashPeriod = curPeriod(); filters.period = 'all'; render(); toast('Siklus gajian diperbarui'); }
    else if (id === 'setBig') { const v = parseFloat(el.value); if (v > 0) { S.settings.bigTx = v; save(); toast('Batas transaksi besar disimpan'); } }
    else if (id === 'fileRestore') {
      const f = el.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = async () => {
        let d;
        try { d = JSON.parse(r.result); if (!d || !Array.isArray(d.tx)) throw new Error('format'); } catch (err) { return toast('File cadangan tidak valid'); }
        if (!(await askConfirm('Pulihkan data?', 'Data saat ini akan diganti dengan isi file cadangan (' + d.tx.length + ' transaksi).', 'Pulihkan'))) return;
        mutate('Pulihkan data', () => { const keep = S.settings; S = normalize(d); S.settings = Object.assign(S.settings, { theme: keep.theme, themeSet: keep.themeSet, name: S.settings.name || keep.name }); dashPeriod = curPeriod(); }, 'Data dipulihkan');
        applyTheme();
      };
      r.readAsText(f);
    }
  });

  /* Pintasan keyboard */
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'select' || tag === 'textarea' || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); undo(); return; }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!$('#modalWrap').hidden || !$('#confirmWrap').hidden) return;
    if (e.key === 'n') { e.preventDefault(); txForm(); }
    else if (e.key === '/') {
      e.preventDefault(); txTab = 'semua';
      go('transaksi');
      setTimeout(() => { const q = $('#fQ'); if (q) q.focus(); }, 60);
    } else if (e.key === '?') shortcutsModal();
    else if (e.key >= '1' && e.key <= '9') { const v = VIEW_ORDER[+e.key - 1]; if (v) go(v); }
  });

  /* ---------- Mulai ---------- */
  applyTheme();
  const generated = runRecurring();
  render();
  if (generated) toast(generated + ' transaksi rutin dibuat otomatis');
})();
