(function () {
  const S = window.SITE, N = S.nhom, page = document.body.dataset.page;
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const vn = (x, d = 1) => Number(x).toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* ---------- Header: Sản phẩm, Thành viên | Logo · STD · Nhóm 8 - 26C06 · Trang chủ | Hoạt động, Hợp đồng ---------- */
  const L = [['san-pham.html', 'Sản phẩm', 'sp'], ['thanh-vien.html', 'Thành viên', 'tv'], ['hoat-dong.html', 'Hoạt động', 'hd'], ['hop-dong.html', 'Hợp đồng', 'hdg']];
  const a = ([h, t, k]) => `<a href="${h}" class="${k === page ? 'on' : ''}">${t}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header class="hd"><div class="in">
    <nav class="side l">${L.slice(0, 2).map(a).join('')}</nav>
    <a class="home" href="index.html" aria-label="Trang chủ"><img src="assets/logo.svg" alt="Logo nhóm"><span class="std">${N.viet}</span><small>Nhóm 8 - ${N.lop}</small><b>Trang chủ</b></a>
    <nav class="side r">${L.slice(2).map(a).join('')}</nav>
    <button class="burger" aria-label="Mở menu">☰</button></div></header>
    <nav class="mnav">${L.map(a).join('')}</nav>`);
  const hd = $('.hd'), setH = () => { if (!hd.classList.contains('mini')) document.documentElement.style.setProperty('--hdh', hd.offsetHeight + 'px'); };
  setH(); addEventListener('resize', setH);
  $('.burger').onclick = () => $('.mnav').classList.toggle('open');
  document.body.insertAdjacentHTML('beforeend', `<footer class="ft"><div class="wrap"><span>© 2026 Nhóm ${N.ma} · ${N.ten} · Lớp ${N.lop} · Môn ${N.mon}</span><span>${N.truong}</span></div></footer>`);

  /* ---------- Nút Quay lại: về trang trước nếu đến từ trong web, không thì về trang cha ---------- */
  if (page !== 'home') {
    const parent = page === 'hd' && new URLSearchParams(location.search).get('id') ? 'hoat-dong.html' : 'index.html';
    document.body.insertAdjacentHTML('beforeend', `<button class="back" aria-label="Quay lại"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>Quay lại</button>`);
    const bk = $('.back');
    bk.onclick = () => { let same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) { } if (same && history.length > 1) history.back(); else location.href = parent; };
    let ly = 0; addEventListener('scroll', () => { const y = scrollY; bk.classList.toggle('hide', y > 300 && y > ly); ly = y; }, { passive: true });
  }
  let lastY = 0; addEventListener('scroll', () => { hd.classList.toggle('mini', scrollY > 80); lastY = scrollY; }, { passive: true });

  /* ---------- Nền động kiểu iPhone ---------- */
  const R = (a, b) => a + Math.random() * (b - a), P = v => `${R(-v, v).toFixed(1)}vw`;
  window.aur = (el, cs, n = 8) => {
    if (!el) return; let h = '';
    for (let i = 0; i < n; i++) { const s = R(26, 52);
      h += `<i style="left:${R(-10, 85)}%;top:${R(-10, 80)}%;width:${s}vw;height:${s}vw;background:radial-gradient(circle at 40% 40%,${cs[i % cs.length]},transparent 68%);--d:${R(16, 30).toFixed(1)}s;--dl:-${R(0, 20).toFixed(1)}s;--x1:${P(14)};--y1:${P(10)};--x2:${P(16)};--y2:${P(12)};--x3:${P(12)};--y3:${P(10)};--s1:${R(1, 1.25).toFixed(2)};--s2:${R(.85, 1.15).toFixed(2)}"></i>`; }
    el.innerHTML = h;
  };
  const PAGE = { sp: ['#0f4c6e', '#1aa3a8', '#0a2236', '#5fd0c9', '#2b5fa8'], hd: ['#5a1f4a', '#c2577a', '#2a0f2a', '#e3a07a', '#7a2f5e'], hdg: ['#1b2a52', '#c9a45c', '#0d1426', '#e8d3a0', '#3a4a7a'] };
  if (PAGE[page]) { document.body.insertAdjacentHTML('afterbegin', '<div class="pagebg"><div class="aur" id="pbg"></div></div>'); aur($('#pbg'), PAGE[page], 7); }
  $$('[data-aur]').forEach(e => aur(e, e.dataset.aur.split(','), +(e.dataset.n || 8)));


  /* ---------- Vệt sao băng theo chuột ---------- */
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cv = document.createElement('canvas'); cv.className = 'trail'; document.body.appendChild(cv);
    const cx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio, 2); let pts = [], sp = [], run = false;
    const rs = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }; rs(); addEventListener('resize', rs);
    const fr = now => {
      cx.clearRect(0, 0, innerWidth, innerHeight); const L = 420; pts = pts.filter(p => now - p.t < L); sp = sp.filter(p => now - p.t < 800); cx.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], k = 1 - (now - b.t) / L;
        cx.strokeStyle = `rgba(${201 + 48 * k | 0},${226 + 29 * k | 0},${101 + 114 * k | 0},${(k * .7).toFixed(3)})`; cx.lineWidth = .4 + k * 2.6; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      const h = pts.at(-1); if (h) { const k = 1 - (now - h.t) / L, g = cx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 9); g.addColorStop(0, `rgba(255,252,230,${.95 * k})`); g.addColorStop(1, 'rgba(201,226,101,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(h.x, h.y, 9, 0, 7); cx.fill(); }
      sp.forEach(p => { const k = 1 - (now - p.t) / 800; p.x += p.vx; p.y += p.vy; cx.fillStyle = `rgba(249,240,200,${(k * .8).toFixed(3)})`; cx.beginPath(); cx.arc(p.x, p.y, p.r * k, 0, 7); cx.fill(); });
      if (pts.length || sp.length) requestAnimationFrame(fr); else { run = false; cx.clearRect(0, 0, innerWidth, innerHeight); } };
    addEventListener('pointermove', e => { const t = performance.now(); pts.push({ x: e.clientX, y: e.clientY, t });
      if (Math.random() < .3) sp.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * .5, vy: Math.random() * .5 + .15, t, r: Math.random() * 1.3 + .5 });
      if (!run) { run = true; requestAnimationFrame(fr); } }, { passive: true });
  }

  /* ---------- Hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  window.reveal = () => $$('.rv:not(.in)').forEach(e => io.observe(e)); reveal();

  /* ---------- Xem ảnh lớn ---------- */
  document.body.insertAdjacentHTML('beforeend', `<div class="lb" role="dialog" aria-modal="true"><div class="bar"><span id="lbt"></span><button id="lbx" aria-label="Đóng">×</button></div><div class="sc"><img id="lbi" alt=""></div><button class="nv p" aria-label="Trang trước">‹</button><button class="nv n" aria-label="Trang sau">›</button></div>`);
  let LB = [], LI = 0; const lb = $('.lb');
  const lbShow = () => { $('#lbi').src = LB[LI].src; $('#lbt').textContent = LB[LI].t; $$('.lb .nv').forEach(b => b.style.display = LB.length > 1 ? '' : 'none'); lb.querySelector('.sc').scrollTop = 0; };
  window.openLB = (list, i) => { LB = list; LI = i; lbShow(); lb.classList.add('on'); document.body.style.overflow = 'hidden'; };
  const lbClose = () => { lb.classList.remove('on'); document.body.style.overflow = ''; };
  $('#lbx').onclick = lbClose; $('.lb .p').onclick = () => { LI = (LI + LB.length - 1) % LB.length; lbShow(); }; $('.lb .n').onclick = () => { LI = (LI + 1) % LB.length; lbShow(); };
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight') $('.lb .n').click(); if (e.key === 'ArrowLeft') $('.lb .p').click(); });
  window.docGrid = (f) => {
    const list = Array.from({ length: f.so }, (_, i) => ({ src: `assets/doc/${f.anh}_${i + 1}.jpg`, t: f.so > 1 ? `${f.ten} · Trang ${i + 1}/${f.so}` : f.ten }));
    const id = 'g' + Math.random().toString(36).slice(2, 8); window.__lb = window.__lb || {}; window.__lb[id] = list;
    return `<div class="docs ${f.mot ? 'one' : f.rong ? 'wide' : ''}">${list.map((p, i) => `<button class="pg" onclick="openLB(__lb['${id}'],${i})" aria-label="${esc(p.t)}"><img loading="lazy" src="${p.src}" alt="${esc(p.t)}">${f.so > 1 ? `<span>${i + 1}</span>` : ''}</button>`).join('')}</div>`;
  };

  /* ---------- Biểu đồ SVG ---------- */
  const C = ['#c9e265', '#7fd1c8', '#f49ac1', '#f0c94a', '#b9a6ff', '#ff8f70'];
  const CH = window.CH = {
    bars(items, o = {}) { const n = o.n || items.reduce((s, x) => s + x[1], 0), mx = Math.max(...items.map(x => x[1])), W = 520, rh = 40, H = items.length * rh;
      return `<svg class="chart" viewBox="0 0 ${W} ${H}">${items.map(([l, v], i) => { const w = (W - 190) * v / mx, hi = o.hi ? o.hi.includes(i) : i === items.findIndex(x => x[1] === mx);
        return `<text x="0" y="${i * rh + 24}" style="fill:var(--tx)">${esc(l)}</text><rect x="120" y="${i * rh + 9}" width="${W - 190}" height="20" rx="10" fill="rgba(249,255,215,.07)"/><rect x="120" y="${i * rh + 9}" width="${w.toFixed(1)}" height="20" rx="10" fill="${hi ? (o.c || C[0]) : 'rgba(249,255,215,.38)'}"/><text x="${W}" y="${i * rh + 24}" text-anchor="end" style="fill:var(--tx);font-weight:600">${Math.round(v / n * 100)}%</text><text x="${W - 46}" y="${i * rh + 24}" text-anchor="end">${v}</text>`; }).join('')}</svg>`; },
    donut(items, o = {}) { const n = items.reduce((s, x) => s + x[1], 0), r = 70, cx = 90, cy = 90, L = 2 * Math.PI * r; let off = 0;
      const arcs = items.map(([l, v], i) => { const d = v / n * L, s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${(o.c || C)[i % 6]}" stroke-width="26" stroke-dasharray="${d - 2} ${L - d + 2}" stroke-dashoffset="${-off}" transform="rotate(-90 ${cx} ${cy})"/>`; off += d; return s; }).join('');
      return `<div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap"><svg class="chart" viewBox="0 0 180 180" style="width:170px;flex:none">${arcs}<text x="90" y="88" text-anchor="middle" style="fill:var(--tx);font:500 30px var(--disp)">${o.big || n}</text><text x="90" y="108" text-anchor="middle" style="font-size:11px">${o.sub || 'người'}</text></svg>
        <div style="flex:1;min-width:150px">${items.map(([l, v], i) => `<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(249,255,215,.08);font-size:.9rem"><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${(o.c || C)[i % 6]};margin-right:8px"></i>${esc(l)}</span><b>${Math.round(v / n * 100)}%</b></div>`).join('')}</div></div>`; },
    stack(items, cs) { const n = items.reduce((s, x) => s + x[1], 0); let x = 0;
      return `<div style="display:flex;height:46px;border-radius:14px;overflow:hidden">${items.map(([l, v], i) => { const w = v / n * 100; return `<div title="${esc(l)}: ${v}" style="width:${w}%;background:${cs[i]};display:grid;place-items:center;color:#14140e;font-weight:700;font-size:.9rem">${w > 9 ? Math.round(w) + '%' : ''}</div>`; }).join('')}</div>
        <div class="lg">${items.map(([l, v], i) => `<span><i style="background:${cs[i]}"></i>${esc(l)} · ${v}</span>`).join('')}</div>`; },
    cols(labels, vals, o = {}) { const W = 520, H = 220, mx = o.max || Math.max(...vals), bw = (W - 40) / vals.length;
      return `<svg class="chart" viewBox="0 0 ${W} ${H + 30}">${vals.map((v, i) => { const h = (H - 30) * v / mx, x = 30 + i * bw + bw * .18, w = bw * .64, c = o.hi && o.hi.includes(i) ? (o.c || C[2]) : 'rgba(249,255,215,.35)';
        return `<rect x="${x}" y="${H - h}" width="${w}" height="${h}" rx="8" fill="${c}"/><text x="${x + w / 2}" y="${H - h - 8}" text-anchor="middle" style="fill:var(--tx);font-weight:600">${o.fmt ? o.fmt(v) : v}</text><text x="${x + w / 2}" y="${H + 20}" text-anchor="middle">${esc(labels[i])}</text>`; }).join('')}<line x1="20" x2="${W}" y1="${H}" y2="${H}" stroke="rgba(249,255,215,.25)"/>${o.ref ? `<line x1="20" x2="${W}" y1="${H - (H - 30) * o.ref / mx}" y2="${H - (H - 30) * o.ref / mx}" stroke="${C[3]}" stroke-dasharray="6 6"/><text x="${W}" y="${H - (H - 30) * o.ref / mx - 8}" text-anchor="end" style="fill:${C[3]}">${o.refT}</text>` : ''}</svg>`; },
    xy(o) { const W = 560, H = 300, l = 50, b = 40, t = 14, r = 14, X = v => l + (v - o.x0) / (o.x1 - o.x0) * (W - l - r), Y = v => H - b - (v - o.y0) / (o.y1 - o.y0) * (H - b - t);
      let g = ''; o.yt.forEach(v => g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(249,255,215,.08)"/><text x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`);
      o.xt.forEach(v => g += `<text x="${X(v)}" y="${H - b + 20}" text-anchor="middle">${String(v).replace('.', ',')}</text>`);
      g += `<text x="${(W + l) / 2}" y="${H - 2}" text-anchor="middle">${o.xl}</text><text x="12" y="${t + 4}" style="font-size:11px">${o.yl}</text>`;
      (o.lines || []).forEach(s => g += `<path d="${s.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${s.c}" stroke-width="${s.w || 2.5}" ${s.dash ? 'stroke-dasharray="7 6"' : ''} stroke-linecap="round"/>` + (s.t ? `<text x="${X(s.pts.at(-1)[0]) - 4}" y="${Y(s.pts.at(-1)[1]) - 10}" text-anchor="end" style="fill:${s.c}">${s.t}</text>` : ''));
      (o.dots || []).forEach(s => s.pts.forEach(p => { if (p[2]) g += `<line x1="${X(p[0])}" x2="${X(p[0])}" y1="${Y(p[1] - p[2])}" y2="${Y(p[1] + p[2])}" stroke="${s.c}" stroke-width="2"/>`; g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5.5" fill="${s.c}" stroke="#111" stroke-width="2"/>`; if (s.lab) g += `<text x="${X(p[0]) + 9}" y="${Y(p[1]) + 4}" style="fill:var(--tx);font-size:11px">${vn(p[1])}</text>`; }));
      return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>${o.lg ? `<div class="lg">${o.lg.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>` : ''}`; }
  };

  /* ---------- Khối nội dung theo loại tệp ---------- */
  const T = S.tn, K = S.ks;
  const BLOCK = {
    doc: f => `<h2 class="bt">${esc(f.ten)}</h2>${docGrid(f)}`,
    video: () => `<h2 class="bt">Video thí nghiệm</h2><div class="vids">
      <figure><video controls playsinline preload="none" poster="assets/doc/tn-ac-poster.jpg"><source src="assets/video/tn-ac.mp4" type="video/mp4"></video><figcaption>TN-A và TN-C</figcaption></figure>
      <figure><video controls playsinline preload="none" poster="assets/doc/tn-b-poster.jpg"><source src="assets/video/tn-b.mp4" type="video/mp4"></video><figcaption>TN-B phần 1</figcaption></figure></div>`,
    tn: () => {
      const xs = T.muc, n = xs.length, mx = xs.reduce((s, x) => s + x, 0) / n, my = T.aTB.reduce((s, x) => s + x, 0) / n;
      const k = xs.reduce((s, x, i) => s + (x - mx) * (T.aTB[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), b0 = my - k * mx;
      const row = (lab, arr, tb, sd, ex) => `<tr><td>${lab}</td>${arr.map(v => `<td>${v}</td>`).join('')}<td><b>${vn(tb)}</b></td><td>${vn(sd)}</td>${ex ?? ''}</tr>`;
      return `<h2 class="bt">Số liệu thí nghiệm 09/11</h2>
      <div class="kpis"><div class="kpi"><b>0,5 ml/L</b><span>Mức đèn đỏ: Chén tráng lại đã còn chất tẩy (TN-C).</span></div><div class="kpi"><b>61,4 ppm</b><span>Tăng thêm cho mỗi 1 ml nước rửa trong 1 lít nước; R² = 0,998 (TN-A).</span></div><div class="kpi"><b>1,5 ml</b><span>Nước rửa mỗi chén mang sang thau xả (TN-B phần 1).</span></div><div class="kpi"><b>131 chén</b><span>Thau 2 lít chạm ngưỡng đèn đỏ (Mô hình TN-B).</span></div></div>
      <div class="cgrid" style="margin-top:18px">
        <div class="cc"><h3>TN-A · Số đo tăng đều theo lượng nước rửa</h3><p class="q">Trung bình 3 lần pha, vạch dọc là độ lệch chuẩn; Đường đứt là đường hồi quy.</p>${CH.xy({ x0: 0, x1: 5.2, y0: 0, y1: 400, xt: xs, yt: [0, 100, 200, 300, 400], xl: 'Nước rửa chén (ml/L)', yl: 'ppm', lines: [{ pts: [[0, b0], [5.2, b0 + k * 5.2]], c: C[1], dash: 1, w: 2, t: `y = ${vn(k)}x + ${vn(b0)}` }], dots: [{ pts: xs.map((x, i) => [x, T.aTB[i], T.aSD[i]]), c: C[0], lab: 1 }] })}</div>
        <div class="cc"><h3>TN-C · Chén tráng lại từ mức nào còn chất tẩy</h3><p class="q">Số đo 50 ml nước tráng chén; Vượt đường vàng (Ngưỡng phát hiện 49 ppm) là còn chất tẩy.</p>${CH.cols(xs.map(x => String(x).replace('.', ',') + ' ml/L'), T.cTB, { max: 100, hi: [1, 2, 3, 4, 5], c: C[2], fmt: v => vn(v), ref: T.nguongC, refT: 'Ngưỡng 49 ppm' })}</div>
        <div class="cc"><h3>TN-B phần 1 · Nước mỗi chén mang theo</h3><p class="q">Cân Chén 1 sau khi nhúng nước rửa, 10 lần (1 g ≈ 1 ml); Trung bình 1,5 ml, độ lệch chuẩn 0,97.</p>${CH.cols(T.bCan.map((_, i) => 'Lần ' + (i + 1)), T.bCan, { max: 5, hi: T.bCan.map((_, i) => i), c: C[3], fmt: v => v + ' g', ref: T.bTB, refT: 'TB 1,5 ml' })}</div>
        <div class="cc"><h3>TN-B phần 2 · Thau xả bẩn dần theo số chén</h3><p class="q">Thau 2 lít; Chấm là số đo, đường là mô hình; Lệch lớn nhất 1,9 ppm.</p>${CH.xy({ x0: 0, x1: 85, y0: 40, y1: 70, xt: T.bLuot, yt: [40, 50, 60, 70], xl: 'Số chén', yl: 'ppm', lines: [{ pts: T.bLuot.map((x, i) => [x, T.bMH[i]]), c: C[1], w: 2.5 }], dots: [{ pts: T.bLuot.map((x, i) => [x, T.bDo[i]]), c: C[3] }], lg: [[C[3], 'Số đo'], [C[1], 'Mô hình']] })}</div>
      </div>
      <div class="cgrid" style="margin-top:18px">
        <div class="cc"><h3>Thông tin chung</h3><div class="tw"><table>${T.chung.map(r => `<tr><td class="l mu">${r[0]}</td><td class="l">${r[1]}</td></tr>`).join('')}</table></div></div>
        <div class="cc"><h3>Kết quả nối 3 thí nghiệm</h3><div class="tw"><table>${T.ketQua.map(r => `<tr><td class="l mu">${r[0]}</td><td class="l"><b>${r[1]}</b></td></tr>`).join('')}</table></div></div></div>
      <div class="cc" style="margin-top:18px"><h3>Bảng số đo TN-A và TN-C (ppm)</h3><div class="tw"><table>
        <tr><th rowspan="2">Mức (ml/L)</th><th colspan="5">TN-A · Nước trong ca</th><th colspan="5">TN-C · 50 ml nước tráng chén</th></tr>
        <tr><th>Pha 1</th><th>Pha 2</th><th>Pha 3</th><th>TB</th><th>ĐLC</th><th>Pha 1</th><th>Pha 2</th><th>Pha 3</th><th>TB</th><th>ĐLC</th></tr>
        <tr><td>Chén 3 sạch</td><td>43</td><td>43</td><td>43</td><td>—</td><td>—</td><td>46</td><td>46</td><td>46</td><td><b>46,0</b></td><td>0,0</td></tr>
        ${xs.map((x, i) => `<tr><td>${String(x).replace('.', ',')}</td>${T.a[i].map(v => `<td>${v}</td>`).join('')}<td><b>${vn(T.aTB[i])}</b></td><td>${vn(T.aSD[i])}</td>${T.c[i].map(v => `<td>${v}</td>`).join('')}<td><b class="${T.cTB[i] > T.nguongC ? 'rd' : ''}">${vn(T.cTB[i])}</b></td><td>${vn(T.cSD[i])}</td></tr>`).join('')}
      </table></div></div>
      <div class="cgrid" style="margin-top:18px">
        <div class="cc"><h3>Bảng TN-B phần 2</h3><div class="tw"><table><tr><th>Số chén</th>${T.bLuot.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>Số đo</th>${T.bDo.map(v => `<td><b>${v}</b></td>`).join('')}</tr><tr><th>Mô hình</th>${T.bMH.map(v => `<td>${vn(v)}</td>`).join('')}</tr></table></div></div>
        <div class="cc"><h3>Kiểm tra bút đo (Nước máy)</h3><div class="tw"><table><tr><th></th>${T.but.nhan.map(v => `<th>${v}</th>`).join('')}</tr><tr><td class="l mu">ppm</td>${T.but.ppm.map(v => `<td><b>${v}</b></td>`).join('')}</tr><tr><td class="l mu">°C</td>${T.but.c.map(v => `<td>${v}</td>`).join('')}</tr></table></div></div></div>`;
    },
    ks: () => { const q = K.cau, cs = [C[0], C[1], 'rgba(249,255,215,.35)'];
      return `<div class="ksb"><h2 class="bt">Kết quả khảo sát</h2>
      <div class="kpis"><div class="kpi"><b>83</b><span>Thực khách trả lời Google Form 7 câu.</span></div><div class="kpi"><b>66%</b><span>Lo nhiều về độ sạch chén dĩa (Mức 4–5).</span></div><div class="kpi"><b>86%</b><span>Sẽ quét mã QR để xem chỉ số nước xả.</span></div><div class="kpi"><b>82%</b><span>Ưu tiên quán có chỉ số cao hơn.</span></div></div>
      <div class="cgrid" style="margin-top:18px">
        <div class="cc"><h3>Ai đã trả lời khảo sát?</h3><p class="q">${q[0].q}</p>${CH.donut(q[0].a)}</div>
        <div class="cc"><h3>Thực khách lo thế nào về độ sạch chén dĩa?</h3><p class="q">${q[2].q}; Chỉ 11% gần như không lo.</p>${CH.cols(q[2].a.map(x => 'Mức ' + x[0]), q[2].a.map(x => x[1]), { hi: [3, 4], c: C[2] })}</div>
        <div class="cc"><h3>Gần một nửa chưa từng thấy khu rửa chén</h3><p class="q">${q[3].q} 48% không thấy hoặc không nhớ: Khách không tự kiểm chứng được.</p>${CH.donut(q[3].a, { c: [C[1], C[2], C[3]] })}</div>
        <div class="cc"><h3>Mỗi tuần ăn ngoài mấy bữa?</h3><p class="q">${q[1].q}</p>${CH.bars(q[1].a, { c: C[1] })}</div>
        <div class="cc"><h3>Có quét mã QR xem chỉ số không?</h3><p class="q">${q[4].q}</p>${CH.stack(q[4].a, cs)}<h3 style="margin-top:22px">Ưu tiên quán có chỉ số cao hơn</h3><p class="q">${q[5].q}</p>${CH.stack(q[5].a, [C[2], C[3], 'rgba(249,255,215,.35)'])}</div>
        <div class="cc"><h3>Chịu đi xa thêm để ăn quán sạch</h3><p class="q">${q[6].q} 61% chịu đi thêm từ 5 phút.</p>${CH.bars(q[6].a, { hi: [2, 3], c: C[3] })}</div>
      </div>
      <div class="cc" style="margin-top:18px"><h3>Ăn ngoài ít cũng lo không kém</h3><p class="q">So sánh người ăn ngoài từ 3 bữa/tuần với người ăn 0–2 bữa/tuần (%): Hai nhóm gần như ngang nhau, mối lo về chén dĩa là phổ biến.</p>
        ${CH.xy({ x0: 0, x1: 4, y0: 0, y1: 100, xt: [], yt: [0, 25, 50, 75, 100], xl: '', yl: '%', dots: [] }).replace('</svg>', K.nhom.chi.map((c, i) => { const X = v => 50 + v / 4 * 496, Y = v => 260 - v / 100 * 246; const w = 40; return `<rect x="${X(i + .5) - w - 3}" y="${Y(K.nhom.v[0][i])}" width="${w}" height="${260 - Y(K.nhom.v[0][i])}" rx="6" fill="${C[0]}"/><rect x="${X(i + .5) + 3}" y="${Y(K.nhom.v[1][i])}" width="${w}" height="${260 - Y(K.nhom.v[1][i])}" rx="6" fill="${C[4]}"/><text x="${X(i + .5) - w / 2 - 3}" y="${Y(K.nhom.v[0][i]) - 6}" text-anchor="middle" style="fill:var(--tx);font-weight:600">${K.nhom.v[0][i]}</text><text x="${X(i + .5) + w / 2 + 3}" y="${Y(K.nhom.v[1][i]) - 6}" text-anchor="middle" style="fill:var(--tx);font-weight:600">${K.nhom.v[1][i]}</text><text x="${X(i + .5)}" y="282" text-anchor="middle">${c}</text>`; }).join('') + '</svg>')}
        <div class="lg"><span><i style="background:${C[0]}"></i>${K.nhom.ten[0]}</span><span><i style="background:${C[4]}"></i>${K.nhom.ten[1]}</span></div></div>
      <p class="mu" style="font-size:.86rem;margin-top:14px">Mẫu thuận tiện, sinh viên chiếm 69,9%; Câu về quét QR và ưu tiên quán là ý định tự khai, chưa phải hành vi thật.</p></div>`; }
  };
  window.BLOCK = BLOCK;
  window.miniChart = () => `<svg viewBox="0 0 120 90" style="width:100%;height:100%;background:linear-gradient(135deg,#3a1f3f,#1f2a4a)">${[29, 35, 9, 10, 46, 40, 14].map((v, i) => `<rect x="${12 + i * 14}" y="${78 - v * 1.4}" width="9" height="${v * 1.4}" rx="3" fill="${C[i % 5]}"/>`).join('')}</svg>`;

  /* ---------- Trang Hoạt động: level map + trang chi tiết ---------- */
  if (page === 'hd') {
    const A = S.hoatDong, id = new URLSearchParams(location.search).get('id'), out = $('#out');
    const thumb = x => x.ve === 'ks' ? miniChart() : `<img src="assets/${x.anh}" alt="" loading="lazy">`;
    const cur = A.findIndex(x => x.id === id);
    if (cur >= 0) {
      const x = A[cur], pv = A[cur - 1], nx = A[cur + 1];
      document.title = x.ten + ' · Nhóm 08';
      out.innerHTML = `<section class="det"><div class="wrap">
        <nav class="prog" aria-label="Hoạt động ${cur + 1} trên ${A.length}">${A.map((y, i) => `<a href="?id=${y.id}" class="${i <= cur ? 'lit' : ''}${i < cur ? ' seg' : ''}${i === cur ? ' cur' : ''}" title="${esc(y.ten)}" aria-label="${esc(y.ten)}"></a>`).join('')}</nav><h1>${esc(x.ten)}</h1><p class="lead">${esc(x.noiDung)}</p>
        ${x.tep.map(f => `<div class="blk rv">${BLOCK[f.loai](f)}</div>`).join('')}
        <div class="pn">${pv ? `<a class="btn" href="?id=${pv.id}">← ${esc(pv.ten)}</a>` : '<span></span>'}${nx ? `<a class="btn" href="?id=${nx.id}">${esc(nx.ten)} →</a>` : ''}</div></div></section>`;
    } else {
      out.innerHTML = `<section class="lvh"><div class="wrap"><h1 class="rv">Lộ Trình Thực Hiện Đồ Án</h1><p class="lead rv">Các hoạt động họp nhóm, thực nghiệm, khảo sát thực tế và tổng hợp báo cáo. Toàn bộ các buổi họp đều được lập biên bản và lưu trữ tập trung trên Drive nhóm.</p></div></section>
        <section class="lvm"><div class="map" id="map"><svg class="path" id="path"></svg>
        ${A.map((x, i) => `<a class="lv ${i % 2 ? 'r' : 'l'}" style="animation-delay:${i * .08}s" href="?id=${x.id}"><span class="node"><b>${String(i + 1).padStart(2, '0')}</b><i>✓</i></span><span class="lc"><span class="th">${thumb(x)}</span><span class="tx"><small>${x.ngay}</small><strong>${esc(x.ten)}</strong><em>${esc(x.the)}</em></span></span></a>`).join('')}</div></section>`;
      const draw = () => { const map = $('#map'), mb = map.getBoundingClientRect(), ns = $$('#map .node').map(n => { const r = n.getBoundingClientRect(); return [r.left - mb.left + r.width / 2, r.top - mb.top + r.height / 2]; });
        let d = `M${ns[0][0]} ${ns[0][1]}`; for (let i = 1; i < ns.length; i++) { const [x0, y0] = ns[i - 1], [x1, y1] = ns[i], my = (y0 + y1) / 2; d += ` C${x0} ${my},${x1} ${my},${x1} ${y1}`; }
        const p = $('#path'); p.setAttribute('viewBox', `0 0 ${mb.width} ${mb.height}`); p.innerHTML = `<defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c99a"/><stop offset=".5" stop-color="#e0809f"/><stop offset="1" stop-color="#b9a6ff"/></linearGradient></defs><path d="${d}" fill="none" stroke="rgba(249,255,215,.12)" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#lg1)" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>`; };
      requestAnimationFrame(draw); addEventListener('resize', draw); addEventListener('load', draw);
    }
    reveal();
  }

  /* ---------- Trang Hợp đồng: hiện nguyên file ---------- */
  if (page === 'hdg') $('#hdct').innerHTML = docGrid({ ten: 'Hợp đồng Thành lập Nhóm', anh: 'hopdong', so: 6, mot: 1 }).replace('docs one', 'docs one hdg');
})();
