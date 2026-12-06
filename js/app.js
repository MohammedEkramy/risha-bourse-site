/* ريشة — منطق الواجهة */
const state = { species: '', category: '', q: '', sort: 'default', shown: 24, all: [], meta: null };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const fmt = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n || 0);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ago = (iso) => t('ago', Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000)));

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' → ' + r.status);
  return r.json();
}

/* ---------- سباركلاين ---------- */
function sparkline(history, up) {
  const h = (history && history.length > 1) ? history : [1, 1];
  const min = Math.min(...h), max = Math.max(...h);
  const span = (max - min) || 1;
  const pts = h.map((v, i) => [ (i / (h.length - 1)) * 100, 30 - ((v - min) / span) * 26 ]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = d + ` L100 34 L0 34 Z`;
  const col = up ? '#3BD98B' : '#FF6F61';
  const gid = 'g' + Math.random().toString(36).slice(2, 7);
  return `<svg class="spark" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${area}" fill="url(#${gid})"/>
    <path d="${d}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- المؤشر ---------- */
function renderIndex(idx) {
  $('#indexValue').textContent = fmt(idx.cap);
  const ch = $('#indexChange');
  const up = idx.change >= 0;
  ch.className = 'index-card__change num ' + (up ? 'chg up' : 'chg down');
  ch.textContent = (up ? '▲ ' : '▼ ') + Math.abs(idx.change).toFixed(2) + '%';
  $('#indexMeta').textContent = t('liveNote', fmt(idx.count), ago(idx.updatedAt));

  const movers = $('#movers');
  const g = idx.gainers[0], l = idx.losers[0];
  movers.innerHTML = [
    g ? `<div class="mover up"><small>${t('topGainers')}</small><b>▲ ${Math.abs(g.change).toFixed(2)}%</b><div style="font-size:12px;color:var(--muted)">${esc(window.LANG === 'ar' ? g.nameAr : g.nameEn)}</div></div>` : '',
    l ? `<div class="mover down"><small>${t('topLosers')}</small><b>▼ ${Math.abs(l.change).toFixed(2)}%</b><div style="font-size:12px;color:var(--muted)">${esc(window.LANG === 'ar' ? l.nameAr : l.nameEn)}</div></div>` : ''
  ].join('');
}

function renderTicker(rows) {
  const pick = rows.filter((_, i) => i % 7 === 0).slice(0, 40);
  const item = (m) => `<span class="tick"><span class="tick__dot"></span><b>${esc(window.LANG === 'ar' ? m.nameAr : m.nameEn)}</b>
    <span class="num">${fmt(m.price)}</span>
    <span class="${m.change >= 0 ? 'up' : 'down'}">${m.change >= 0 ? '▲' : '▼'}${Math.abs(m.change).toFixed(2)}%</span></span>`;
  const html = pick.map(item).join('');
  $('#tickerTrack').innerHTML = html + html;
}

/* ---------- شرائح الأنواع ---------- */
function renderSpeciesChips() {
  const box = $('#speciesChips');
  const species = Object.entries(state.meta.species);
  const counts = {};
  state.all.forEach(m => { counts[m.species] = (counts[m.species] || 0) + 1; });
  const chips = [`<button class="chip ${state.species === '' ? 'is-active' : ''}" data-sp=""><b>${t('allSpecies')}</b> <span>${fmt(state.all.length)}</span></button>`];
  species.forEach(([key, s]) => {
    chips.push(`<button class="chip ${state.species === key ? 'is-active' : ''}" data-sp="${key}">
      <img src="${s.img}" alt="${esc(s.en)}" loading="lazy" /><b>${esc(window.LANG === 'ar' ? s.ar : s.en)}</b> <span>${fmt(counts[key] || 0)}</span></button>`);
  });
  box.innerHTML = chips.join('');
  $$('.chip', box).forEach(c => c.onclick = () => { state.species = c.dataset.sp; state.shown = 24; renderSpeciesChips(); renderBoard(); });
}

/* ---------- اللوحة ---------- */
function filtered() {
  let rows = state.all.slice();
  if (state.species) rows = rows.filter(m => m.species === state.species);
  if (state.category) rows = rows.filter(m => m.category === state.category);
  if (state.q) { const s = state.q.toLowerCase(); rows = rows.filter(m => (m.nameAr + ' ' + m.nameEn).toLowerCase().includes(s)); }
  if (state.sort === 'change') rows.sort((a, b) => Math.abs(b.change) - Math.abs(a.change));
  else if (state.sort === 'price') rows.sort((a, b) => b.price - a.price);
  else if (state.sort === 'name') rows.sort((a, b) => (window.LANG === 'ar' ? a.nameAr : a.nameEn).localeCompare(window.LANG === 'ar' ? b.nameAr : b.nameEn, window.LANG));
  return rows;
}

function rowHTML(m) {
  const up = m.change >= 0;
  const name = window.LANG === 'ar' ? m.nameAr : m.nameEn;
  const alt = window.LANG === 'ar' ? m.nameEn : m.nameAr;
  const img = m.image || ('/img/mutation/' + encodeURIComponent(m.id) + '.svg');
  return `<div class="row" data-id="${esc(m.id)}">
    <div class="mut">
      <img src="${esc(img)}" alt="${esc(name)}" loading="lazy" />
      <div style="min-width:0"><div class="mut__name">${esc(name)}</div><div class="mut__en">${esc(alt)}</div></div>
    </div>
    <div class="col-species"><span class="sp"><i style="background:${m.species === 'budgie' ? '#3BD98B' : m.species === 'cockatiel' ? '#E9B44C' : m.species === 'lovebird' ? '#FF6F61' : m.species === 'macaw' ? '#8FD3FF' : '#C6A6FF'}"></i>${t('sp')[m.species] || m.species}</span></div>
    <div class="col-inh"><span class="tag tag--${esc(m.category)}">${t('inh')[m.category] || esc(m.category)}</span></div>
    <div class="price">${fmt(m.price)}<small>${t('cur')}</small></div>
    <div><span class="chg ${up ? 'up' : 'down'}">${up ? '▲' : '▼'} ${Math.abs(m.change).toFixed(2)}%</span></div>
    <div>${sparkline(m.history, up)}</div>
  </div>`;
}

function renderBoard() {
  const rows = filtered();
  const slice = rows.slice(0, state.shown);
  const board = $('#board');
  board.innerHTML = `<div class="board__head">
      <span>${t('thMutation')}</span><span>${t('thSpecies')}</span><span>${t('thInh')}</span>
      <span>${t('thPrice')}</span><span>${t('thChange')}</span><span>${t('thTrend')}</span>
    </div>` + (slice.length ? slice.map(rowHTML).join('') : `<div style="padding:40px;text-align:center;color:var(--muted)">${t('emptyBoard')}</div>`);
  $('#boardCount').textContent = t('countOf', fmt(Math.min(state.shown, rows.length)), fmt(rows.length));
  $('#loadMore').style.display = rows.length > state.shown ? '' : 'none';
  $$('.row', board).forEach(r => r.onclick = () => openModal(r.dataset.id));
}

/* ---------- المودال ---------- */
function openModal(id) {
  const m = state.all.find(x => x.id === id);
  if (!m) return;
  const up = m.change >= 0;
  const name = window.LANG === 'ar' ? m.nameAr : m.nameEn;
  const alt = window.LANG === 'ar' ? m.nameEn : m.nameAr;
  const img = m.image || ('/img/mutation/' + encodeURIComponent(m.id) + '.svg');
  $('#modalBody').innerHTML = `
    <div class="mhead">
      <img src="${esc(img)}" alt="${esc(name)}" />
      <div><h3>${esc(name)}</h3><p>${esc(alt)}</p></div>
    </div>
    <div class="mgrid">
      <div><small>${t('thPrice')}</small><b>${fmt(m.price)} ${t('cur')}</b></div>
      <div><small>${t('thChange')}</small><b class="${up ? 'chg up' : 'chg down'}">${up ? '▲' : '▼'} ${Math.abs(m.change).toFixed(2)}%</b></div>
      <div><small>${t('species')}</small><b style="font-family:var(--font-ar);font-size:14px">${t('sp')[m.species] || esc(m.species)}</b></div>
      <div><small>${t('category')}</small><b style="font-family:var(--font-ar);font-size:14px">${t('inh')[m.category] || esc(m.category)}</b></div>
      <div><small>${t('rarity')}</small><b>${'★'.repeat(m.rarity || 3)}</b></div>
      <div><small>${t('updated')}</small><b style="font-family:var(--font-ar);font-size:13px">${esc(ago(m.updatedAt))}</b></div>
    </div>
    ${sparkline(m.history, up)}
    <p class="mnote">${esc(window.LANG === 'ar' ? (m.noteAr || '') : (m.noteEn || ''))}</p>
    <p class="mnote" style="color:var(--muted);font-size:12.5px;margin-top:10px">${t('priceNote')}</p>`;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() { $('#modal').hidden = true; document.body.style.overflow = ''; }

/* ---------- السوق / العيادات / المنتجات / الطلبات ---------- */
function renderListings(rows) {
  $('#marketGrid').innerHTML = rows.map(l => `
    <article class="card reveal">
      <div class="card__media">
        <img src="${esc(l.image || '/img/budgie-1.jpg')}" alt="${esc(l.titleAr)}" loading="lazy" />
        <span class="card__badge">${t('sp')[l.species] || ''} · ${esc(l.mutationAr || '')}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${esc(window.LANG === 'ar' ? l.titleAr : (l.titleEn || l.titleAr))}</h3>
        <p style="font-size:13px;color:var(--muted)">${esc(l.descAr || '')}</p>
        <div class="card__meta">
          <span>◉ ${esc(l.city)}</span><span>${t('qty')}: ${esc(l.qty)}</span><span>${t('age')}: ${esc(l.age)}</span>
          <span class="pill ${l.verified ? '' : 'pill--alert'}">${l.verified ? '✓ ' + t('verified') : t('unverified')}</span>
        </div>
        <div class="card__foot">
          <span class="card__price">${fmt(l.price)}<small>${t('cur')}</small></span>
          <span class="contact">${esc(l.phone)}</span>
        </div>
      </div>
    </article>`).join('');
}

function renderClinics(rows) {
  $('#clinicsGrid').innerHTML = rows.map(c => `
    <article class="card card--clinic reveal">
      <div class="card__media">
        <div class="clinic__icon">✚</div>
        <h3 class="card__title">${esc(c.nameAr)}</h3>
        <p style="font-size:13px;color:var(--muted);margin-top:6px">${esc(c.vet)}</p>
      </div>
      <div class="card__body">
        <div class="card__meta">
          <span>◉ ${esc(c.city)} — ${esc(c.area)}</span>
          <span class="stars">★ ${esc(c.rating)}</span>
          ${c.emergency ? `<span class="pill pill--alert">${t('emergency')} 24/7</span>` : ''}
        </div>
        <p style="font-size:13px;color:#B9C8C3">${esc(c.servicesAr)}</p>
        <div class="card__foot">
          <span style="font-size:12.5px;color:var(--muted)">${t('hours')}: ${esc(c.hours)}</span>
          <span class="contact">${esc(c.phone)}</span>
        </div>
      </div>
    </article>`).join('');
}

function renderProducts(rows) {
  $('#productsGrid').innerHTML = rows.map(p => `
    <article class="card reveal">
      <div class="card__body" style="padding-top:20px">
        <span class="pill">${esc(p.category)}</span>
        <h3 class="card__title">${esc(window.LANG === 'ar' ? p.nameAr : (p.nameEn || p.nameAr))}</h3>
        <p style="font-size:13px;color:var(--muted)">${esc(p.descAr || '')}</p>
        <div class="card__foot">
          <span class="card__price">${fmt(p.price)}<small>${t('cur')}</small></span>
          <span style="font-size:12.5px;color:var(--muted)">${t('stock')}: ${fmt(p.stock)}</span>
        </div>
      </div>
    </article>`).join('');
}

function renderRequests(rows) {
  $('#requestsGrid').innerHTML = rows.map(r => `
    <article class="card reveal">
      <div class="card__body" style="padding-top:20px">
        <span class="pill">${t('sp')[r.species] || ''} · ${esc(r.mutationAr || '')}</span>
        <h3 class="card__title">${esc(r.titleAr)}</h3>
        <p style="font-size:13px;color:var(--muted)">${esc(r.noteAr || '')}</p>
        <div class="card__meta">
          <span>◉ ${esc(r.city)}</span><span>${t('qty')}: ${esc(r.qty)}</span><span>${t('budget')}: ${fmt(r.budget)} ${t('cur')}</span>
        </div>
        <div class="card__foot">
          <span style="font-size:12.5px;color:var(--muted)">${t('buyer')}: ${esc(r.buyer)}</span>
          <span class="contact">${esc(r.phone)}</span>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- حركات ---------- */
function observeReveals() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}
function countUp(el, target, dur = 1200) {
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- التهيئة ---------- */
async function boot() {
  applyLang(window.LANG);

  const [meta, idx, mutations] = await Promise.all([
    getJSON('/api/meta'), getJSON('/api/index'), getJSON('/api/mutations/all')
  ]);
  state.meta = meta;
  state.all = mutations.rows;
  renderTicker(state.all);
  renderIndex(idx);
  renderSpeciesChips();
  renderBoard();

  const [listings, clinics, products, requests] = await Promise.all([
    getJSON('/api/listings'), getJSON('/api/clinics'), getJSON('/api/products'), getJSON('/api/requests')
  ]);
  renderListings(listings.rows);
  renderClinics(clinics.rows);
  renderProducts(products.rows);
  renderRequests(requests.rows);

  // شرائح الهيرو
  $('#heroStrip').innerHTML = Object.entries(meta.species).map(([k, s]) => {
    const n = state.all.filter(m => m.species === k).length;
    return `<a class="strip-card" href="#bourse" data-sp="${k}"><img src="${s.img}" alt="${esc(s.en)}" loading="lazy" />
      <span><b>${esc(window.LANG === 'ar' ? s.ar : s.en)}</b>${fmt(n)} ${t('statMutations')}</span></a>`;
  }).join('');
  $$('#heroStrip .strip-card').forEach(a => a.onclick = (e) => {
    e.preventDefault(); state.species = a.dataset.sp; state.shown = 24;
    renderSpeciesChips(); renderBoard(); document.getElementById('bourse').scrollIntoView({ behavior: 'smooth' });
  });

  countUp($('#statMutations'), meta.counts.mutations);
  countUp($('#statSpecies'), Object.keys(meta.species).length);
  countUp($('#statListings'), meta.counts.listings);
  countUp($('#statClinics'), meta.counts.clinics);

  observeReveals();
  $('.hero__inner').classList.add('in');
}

/* ---------- أحداث ---------- */
$('#langBtn').onclick = () => {
  applyLang(window.LANG === 'ar' ? 'en' : 'ar');
  renderTicker(state.all); renderSpeciesChips(); renderBoard();
  if (state.meta) {
    $('#heroStrip').innerHTML = Object.entries(state.meta.species).map(([k, s]) => {
      const n = state.all.filter(m => m.species === k).length;
      return `<a class="strip-card" href="#bourse" data-sp="${k}"><img src="${s.img}" alt="${esc(s.en)}" loading="lazy" />
        <span><b>${esc(window.LANG === 'ar' ? s.ar : s.en)}</b>${fmt(n)} ${t('statMutations')}</span></a>`;
    }).join('');
    $$('#heroStrip .strip-card').forEach(a => a.onclick = (e) => {
      e.preventDefault(); state.species = a.dataset.sp; state.shown = 24; renderSpeciesChips(); renderBoard();
      document.getElementById('bourse').scrollIntoView({ behavior: 'smooth' });
    });
  }
  getJSON('/api/index').then(renderIndex);
  document.querySelectorAll('.section__head h2').forEach(h => h.style.letterSpacing = window.LANG === 'ar' ? '-.01em' : '-.02em');
};
$('#searchInput').oninput = (e) => { state.q = e.target.value.trim(); state.shown = 24; renderBoard(); };
$('#categorySelect').onchange = (e) => { state.category = e.target.value; state.shown = 24; renderBoard(); };
$('#sortSelect').onchange = (e) => { state.sort = e.target.value; renderBoard(); };
$('#loadMore').onclick = () => { state.shown += 24; renderBoard(); };
$('#burger').onclick = () => $('#mainNav').classList.toggle('is-open');
$$('[data-close]').forEach(el => el.onclick = closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('scroll', () => {
  $('#siteHead').classList.toggle('is-stuck', window.scrollY > 12);
}, { passive: true });

boot().catch(err => {
  console.error(err);
  document.getElementById('board').innerHTML = `<div style="padding:40px;text-align:center;color:var(--red)">تعذّر تحميل البيانات. تأكد أن السيرفر يعمل (node server.js).</div>`;
});
