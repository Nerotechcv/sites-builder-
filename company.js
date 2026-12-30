// ===== قوالب الشركات والمحلات (مستوحاة من Solstice و Aurora و DreamHome) =====
(function () {
  const { esc, nl, url, social, waNum, P } = window.SiteTemplates.h;
  Object.assign(P, {
    home: P.home || '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
    sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 7l3 3M19 4l2 2"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8"/>',
    clockb: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    arrow: P.arrow || '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    chev: '<polyline points="15 18 9 12 15 6"/>'
  });
  const ic = (n, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.star}</svg>`;
  const SICONS = ['home', 'building', 'bulb', 'sofa', 'shield', 'tool', 'key', 'award'];
  const accent = t => { const w = String(t).trim().split(/\s+/); if (w.length < 2) return esc(t); const k = Math.ceil(w.length / 2); return esc(w.slice(0, k).join(' ')) + ' <em>' + esc(w.slice(k).join(' ')) + '</em>'; };
  const price = p => { p = String(p ?? '').trim(); if (!p) return ''; return /^\d+$/.test(p) ? Number(p).toLocaleString('en') + ' د.ع' : esc(p); };

  const BASE = `
*{box-sizing:border-box;margin:0;padding:0;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:80px}
body{font-family:'Tajawal',system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased;overflow-x:clip;background:var(--bg);color:var(--tx)}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}
.wrap{width:min(1180px,92%);margin-inline:auto}
section{padding:84px 0}
.hd{text-align:center;margin-bottom:40px}
.eb{display:inline-flex;align-items:center;gap:10px;font-size:.85rem;font-weight:700;color:var(--a);letter-spacing:1px;margin-bottom:8px}
.eb::before,.eb::after{content:'';width:34px;height:1px;background:currentColor;opacity:.6}
.h2{font-size:clamp(1.8rem,4.5vw,2.7rem);line-height:1.3}.h2 em{font-style:normal;color:var(--a)}
.lead{font-size:1.06rem;color:var(--mut);max-width:640px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:var(--r,999px);font-weight:700;border:1.5px solid transparent;cursor:pointer;transition:.2s;white-space:nowrap}
.btn:hover{transform:translateY(-2px)}
.btn-a{background:var(--a);color:var(--on)}.btn-o{border-color:currentColor}
.nav{position:sticky;top:0;z-index:50;backdrop-filter:blur(12px)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:76px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.2rem}
.lgc{width:48px;height:48px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.lgc img{width:100%;height:100%;object-fit:cover}
.links{display:flex;gap:28px;font-weight:500}.links a:hover{color:var(--a)}
.mb{display:none;background:none;border:0;cursor:pointer;color:inherit}
.feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.feats div{display:flex;align-items:center;gap:12px;padding:20px 18px}
.feats svg{color:var(--a);flex:none}
.feats b{display:block;font-size:1rem}.feats small{color:var(--mut);font-size:.85rem}
.srv{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px}
.works{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px}
.about .wrap{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}
.about .pic img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--rc,20px)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;text-align:center}
.stats b{display:block;font-size:clamp(2rem,5vw,3rem);line-height:1.1;color:var(--a)}
.stats span{color:var(--mut)}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.gal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;cursor:zoom-in}
.cts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.ct{display:flex;gap:14px;align-items:center;padding:18px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.ct .i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--a);color:var(--on);flex:none}
.ct b{display:block;font-size:.82rem;color:var(--mut);font-weight:500}.ct span{font-weight:700;word-break:break-word}
.map{display:block;text-align:center;margin-top:16px;padding:14px;border-radius:14px;font-weight:700;background:var(--card);border:1px solid var(--line);color:var(--a)}
.soc{display:flex;gap:10px;justify-content:center;margin-top:14px}
.soc a{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line)}
.soc a:hover{background:var(--a);color:var(--on);border-color:var(--a)}
footer{padding:40px 0 30px;text-align:center}footer .m{opacity:.55;font-size:.8rem;margin-top:10px}
.fwa{position:fixed;bottom:20px;left:20px;z-index:60;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px rgba(37,211,102,.4)}
.lb{position:fixed;inset:0;background:rgba(0,0,0,.9);display:none;place-items:center;z-index:99;padding:20px}.lb.on{display:grid}.lb img{max-height:90vh;border-radius:12px}
.rv{opacity:0;transform:translateY(22px);transition:.7s}.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.rv{opacity:1;transform:none}}
@media(max-width:860px){
 section{padding:60px 0}
 .links{position:absolute;top:76px;inset-inline:0;flex-direction:column;gap:0;display:none;padding:8px 0;background:var(--bg)}
 .links.on{display:flex}.links a{padding:12px 6%}
 .mb{display:block}.nav .cta{display:none}
 .about .wrap{grid-template-columns:1fr}
 .feats{grid-template-columns:repeat(2,minmax(0,1fr))}
}`;

  // ---------- 1) فخم داكن (Solstice) ----------
  const solstice = {
    id: 'solstice', name: 'فخم داكن', accent: '#d4a85a', on: '#1a1206', font: 'Amiri:wght@400;700',
    css: `
body.solstice{--bg:#0b0a09;--tx:#ece6dc;--mut:#a59d90;--card:#15130f;--line:rgba(212,168,90,.18);--r:6px}
.solstice .h2,.solstice h1,.solstice .logo span,.solstice .wk b{font-family:'Amiri',serif;font-weight:700}
.solstice .nav{background:rgba(11,10,9,.85);border-bottom:1px solid var(--line)}
.solstice .hero{padding:50px 0 70px;position:relative;overflow:hidden}
.solstice .hero .wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:40px;align-items:center}
.solstice .hero h1{font-size:clamp(2.4rem,6vw,4rem);line-height:1.2;margin-bottom:10px}
.solstice .hero h1 em{display:block;font-style:normal;color:var(--a)}
.solstice .hero .ln{width:180px;height:2px;background:linear-gradient(90deg,transparent,var(--a),transparent);margin:14px 0 18px}
.solstice .hero p{color:var(--mut);font-size:1.12rem;margin-bottom:28px}
.solstice .hero .pic{position:relative}
.solstice .hero .pic img,.solstice .hero .pic .ph{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;box-shadow:0 30px 70px -20px rgba(212,168,90,.35)}
.solstice .hero .pic .ph{background:radial-gradient(circle at 60% 40%,rgba(212,168,90,.35),transparent 60%),#15130f}
.solstice .hero .pic::after{content:'';position:absolute;inset:-12px 12px 12px -12px;border:1px solid var(--line);border-radius:8px;z-index:-1}
.solstice .feats{border:1px solid var(--line);border-radius:6px;background:var(--card)}
.solstice .feats div+div{border-inline-start:1px solid var(--line)}
.solstice .sv{background:linear-gradient(180deg,#191611,#100e0b);border:1px solid var(--line);border-radius:6px;padding:30px 22px;text-align:center;transition:.3s}
.solstice .sv:hover{border-color:var(--a);transform:translateY(-4px)}
.solstice .sv .i{color:var(--a);margin:0 auto 14px;width:max-content}
.solstice .sv h3{font-size:1.15rem;margin-bottom:6px}.solstice .sv p{color:var(--mut);font-size:.95rem}
.solstice .sv .ln{width:40px;height:2px;background:var(--a);margin:14px auto 0;border-radius:2px}
.solstice .sv img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:4px;margin-bottom:16px}
.solstice .wk{position:relative;border-radius:6px;overflow:hidden;border:1px solid var(--line)}
.solstice .wk img{width:100%;aspect-ratio:4/5;object-fit:cover;transition:.5s}
.solstice .wk:hover img{transform:scale(1.05)}
.solstice .wk .t{position:absolute;inset:auto 0 0 0;padding:60px 18px 20px;text-align:center;background:linear-gradient(0deg,rgba(8,7,6,.95),transparent)}
.solstice .wk b{display:block;font-size:1.5rem}.solstice .wk small{color:var(--a);font-size:.95rem}
.solstice .wk .p{display:block;color:#fff;font-weight:800;margin-top:4px}
.solstice .about .pic img{border-radius:6px;border:1px solid var(--line)}
.solstice .stw{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.solstice .stats b{font-family:'Amiri',serif}
.solstice .cta{text-align:center}
.solstice .cta .btn{padding:16px 40px;font-size:1.1rem}
.solstice footer{border-top:1px solid var(--line)}
@media(max-width:860px){.solstice .hero .wrap{grid-template-columns:1fr}.solstice .hero .pic{order:-1}.solstice .feats div:nth-child(3){border-inline-start:0}}`,
    hero: c => `<header class="hero" id="home"><div class="wrap">
  <div class="rv"><h1>${c.titleHtml}</h1><div class="ln"></div>${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
  <div style="display:flex;gap:12px;flex-wrap:wrap">${c.worksBtnA}${c.waBtnO}</div></div>
  <div class="pic rv">${c.cover ? `<img src="${esc(c.cover)}" alt="">` : '<div class="ph"></div>'}</div>
</div></header>`
  };

  // ---------- 2) فاتح راقٍ (Aurora) ----------
  const aurora = {
    id: 'aurora', name: 'فاتح راقٍ', accent: '#b97a45', on: '#fff', font: 'Amiri:ital,wght@0,400;0,700;1,400',
    css: `
body.aurora{--bg:#f8f4ee;--tx:#2a2420;--mut:#7a6f66;--card:#fff;--line:#eadfd2;--dk:#23392f;--r:10px;--rc:18px}
.aurora .h2,.aurora h1,.aurora .logo span,.aurora .pc b,.aurora .cat h3{font-family:'Amiri',serif;font-weight:700}
.aurora .nav{background:rgba(248,244,238,.9)}
.aurora .nav .btn-a{background:var(--dk)}
.aurora .hero{padding:30px 0 40px}
.aurora .hero .box{position:relative;border-radius:24px;overflow:hidden;min-height:480px;display:flex;align-items:center;background:#efe6da}
.aurora .hero .box img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:left center}
.aurora .hero .box::after{content:'';position:absolute;inset:0;background:linear-gradient(270deg,rgba(248,244,238,.97) 32%,rgba(248,244,238,.7) 50%,rgba(248,244,238,0) 75%)}
.aurora .hero .in{position:relative;z-index:2;padding:40px 5%;max-width:560px}
.aurora .hero .sc{font-family:'Amiri',serif;font-style:italic;color:var(--a);font-size:clamp(1.6rem,4vw,2.3rem);line-height:1.2}
.aurora .hero h1{font-size:clamp(2.4rem,6vw,4rem);line-height:1.15;margin:6px 0 12px;color:var(--tx)}
.aurora .hero p{color:var(--mut);font-size:1.12rem;margin-bottom:26px}
.aurora .cat{position:relative;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 18px 40px -26px rgba(60,40,20,.45);min-height:260px}
.aurora .cat img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:.5s}
.aurora .cat:hover img{transform:scale(1.05)}
.aurora .cat .t{position:relative;z-index:2;padding:22px;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,0));height:60%}
.aurora .cat h3{font-size:1.6rem;line-height:1.2}.aurora .cat p{color:var(--mut);font-size:.95rem}
.aurora .cat .go{position:absolute;z-index:2;bottom:16px;left:16px;width:42px;height:42px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center}
.aurora .cat.noimg{min-height:0;padding:26px}.aurora .cat.noimg .t{background:none;height:auto;padding:0}.aurora .cat.noimg .i{color:var(--a);margin-bottom:10px}
.aurora .feats{background:#fff;border:1px dashed var(--line);border-radius:18px}
.aurora .feats div+div{border-inline-start:1px dashed var(--line)}
.aurora .pc{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 14px 34px -24px rgba(60,40,20,.45);transition:.3s}
.aurora .pc:hover{transform:translateY(-4px)}
.aurora .pc img{width:100%;aspect-ratio:4/3;object-fit:cover}
.aurora .pc .t{padding:16px 18px}
.aurora .pc b{display:block;font-size:1.35rem;line-height:1.3}.aurora .pc small{color:var(--mut)}
.aurora .pc .p{display:block;margin-top:6px;font-weight:800;color:var(--a);font-size:1.1rem}
.aurora .pc .p i{font-style:normal;color:var(--mut);font-weight:500;font-size:.85rem;margin-inline-end:4px}
.aurora .stw{background:#fff;border-radius:24px;padding:36px 20px;border:1px solid var(--line)}
.aurora .stats b{font-family:'Amiri',serif}
.aurora .cta .box{background:var(--dk);color:#fff;border-radius:24px;padding:50px 6%;text-align:center}
.aurora .cta .h2{color:#fff}.aurora .cta .h2 em{color:#e0b07c}
.aurora .cta .btn{background:var(--a);color:#fff;margin-top:18px;padding:15px 36px}
.aurora footer{background:var(--dk);color:#efe6da}
@media(max-width:860px){.aurora .hero .box::after{background:linear-gradient(0deg,rgba(248,244,238,.97) 45%,rgba(248,244,238,.3))}.aurora .hero .box{align-items:flex-end;min-height:560px}.aurora .feats div:nth-child(3){border-inline-start:0}}`,
    hero: c => `<header class="hero" id="home"><div class="wrap"><div class="box">
  ${c.cover ? `<img src="${esc(c.cover)}" alt="">` : ''}
  <div class="in rv">${c.d.tagline ? `<div class="sc">${esc(c.d.tagline)}</div>` : ''}<h1>${esc(c.d.name || '')}</h1>${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
  <div style="display:flex;gap:12px;flex-wrap:wrap">${c.worksBtnA}${c.waBtnO}</div></div>
</div></div></header>`
  };

  // ---------- 3) عصري كحلي (DreamHome) ----------
  const estate = {
    id: 'estate', name: 'عصري كحلي', accent: '#e3b45c', on: '#14202f', font: '',
    css: `
body.estate{--bg:#f4f6f9;--tx:#14202f;--mut:#667085;--card:#fff;--line:#e4e8ef;--nv:#0f1b2d;--rc:18px}
.estate .h2{font-weight:800}
.estate .nav{background:var(--nv);color:#fff}
@media(max-width:860px){.estate .links{background:var(--nv)}}
.estate .hero{position:relative;background:var(--nv);color:#fff;padding:70px 0 140px;overflow:hidden}
.estate .hero .bg{position:absolute;inset:0;background-size:cover;background-position:left center}
.estate .hero::after{content:'';position:absolute;inset:0;background:linear-gradient(270deg,rgba(15,27,45,.97) 30%,rgba(15,27,45,.6) 55%,rgba(15,27,45,.1))}
.estate .hero .in{position:relative;z-index:2;max-width:580px}
.estate .hero .k{letter-spacing:3px;font-size:.85rem;font-weight:700;opacity:.85;margin-bottom:10px}
.estate .hero h1{font-size:clamp(2.6rem,7vw,4.4rem);line-height:1.1;font-weight:800;margin-bottom:16px}
.estate .hero h1 em{font-style:normal;color:var(--a)}
.estate .hero p{opacity:.88;font-size:1.12rem;margin-bottom:28px}
.estate .fw{position:relative;z-index:3;margin-top:-80px}
.estate .feats{background:#fff;color:var(--tx);border-radius:20px;box-shadow:0 30px 60px -20px rgba(15,27,45,.45);text-align:center;border-bottom:4px solid var(--a)}
.estate .feats div{flex-direction:column;justify-content:center;gap:6px;padding:24px 18px}
.estate .feats div+div{border-inline-start:1px solid var(--line)}
.estate .feats svg{width:54px;height:54px;padding:12px;border-radius:50%;background:#fbf3e3;color:#b8862d}
.estate .feats small{color:var(--mut)}
.estate .hd{text-align:start;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
.estate .eb::after{display:none}
.estate .sv{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px;transition:.3s}
.estate .sv:hover{box-shadow:0 20px 40px -25px rgba(15,27,45,.35);transform:translateY(-3px)}
.estate .sv .i{width:52px;height:52px;border-radius:50%;background:#fbf3e3;color:#b8862d;display:grid;place-items:center;margin-bottom:14px}
.estate .sv h3{font-size:1.15rem;margin-bottom:4px}.estate .sv p{color:var(--mut);font-size:.95rem}
.estate .sv img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;margin-bottom:14px}
.estate .wk{background:var(--nv);color:#fff;border-radius:16px;overflow:hidden;box-shadow:0 20px 40px -25px rgba(15,27,45,.6);transition:.3s}
.estate .wk:hover{transform:translateY(-4px)}
.estate .wk .im{position:relative}.estate .wk img{width:100%;aspect-ratio:16/11;object-fit:cover}
.estate .wk .tg{position:absolute;top:12px;left:12px;background:var(--a);color:var(--on);font-weight:800;font-size:.8rem;padding:3px 12px;border-radius:99px}
.estate .wk .hr{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;background:rgba(15,27,45,.5);display:grid;place-items:center}
.estate .wk .t{padding:14px 18px 18px}
.estate .wk small{display:flex;align-items:center;gap:6px;opacity:.75}
.estate .wk b{display:block;font-size:1.15rem;margin:2px 0}
.estate .wk .p{font-size:1.35rem;font-weight:800;color:var(--a)}
.estate .about .pic img{border-radius:0 24px 24px 0}
.estate .stw{background:var(--nv);color:#fff;border-radius:24px;padding:34px 20px}
.estate .stats span{color:rgba(255,255,255,.7)}
.estate .cta .box{background:var(--nv);color:#fff;border-radius:24px;padding:44px 6%;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.estate .cta .h2{color:#fff}
.estate footer{background:var(--nv);color:#fff}
@media(max-width:860px){.estate .hero::after{background:linear-gradient(0deg,rgba(15,27,45,.97) 40%,rgba(15,27,45,.55))}.estate .hero{padding-top:200px}.estate .feats div:nth-child(3){border-inline-start:0}}`,
    hero: c => `<header class="hero" id="home">${c.cover ? `<div class="bg" style="background-image:url('${esc(c.cover)}')"></div>` : ''}
  <div class="wrap"><div class="in rv">${c.d.tagline ? `<div class="k">${esc(c.d.tagline)}</div>` : ''}<h1>${c.nameHtml}</h1>${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
  <div style="display:flex;gap:12px;flex-wrap:wrap">${c.worksBtnA}${c.waBtnO}</div></div></div></header>`
  };

  const TPL = { solstice, aurora, estate };
  Object.values(TPL).forEach(t => t.type = 'company');
  const ALIAS = { luxe: 'solstice', clean: 'aurora', bold: 'estate' };

  function build(d, tplId) {
    const t = TPL[ALIAS[tplId] || tplId] || solstice;
    const a = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : t.accent;
    const on = /^#[0-9a-f]{6}$/i.test(d.color || '') ? contrast(a) : t.on;
    const logo = url(d.logo), cover = url(d.cover), inside = url(d.inside);
    const sv = (d.services || []).filter(s => s && (s.title || s.desc));
    const wk = (d.works || []).filter(w => w && (w.title || url(w.img)));
    const st = (d.stats || []).filter(s => s && s.num);
    const gal = (d.gallery || []).map(url).filter(Boolean);
    const feats = (d.features && d.features.length ? d.features : ['جودة عالية|نهتم بكل التفاصيل', 'خبرة طويلة|سنوات من العمل', 'أسعار مناسبة|قيمة تستحق', 'دعم مستمر|نحن معك دائماً']).slice(0, 4);
    const wa = waNum(d.whatsapp), waL = m => wa ? `https://wa.me/${wa}?text=${encodeURIComponent(m)}` : '';
    const name = d.name || 'اسم الشركة';
    const w = name.trim().split(/\s+/);
    const nameHtml = w.length > 1 ? esc(w.slice(0, -1).join(' ')) + ' <em>' + esc(w[w.length - 1]) + '</em>' : esc(name);
    const titleHtml = d.tagline ? esc(d.tagline).replace(/^(.+?)(\s+\S+\s+\S+)$/, (m, x, y) => x + '<em>' + y.trim() + '</em>') : nameHtml;
    const tg = ' target="_blank" rel="noopener"';
    const worksT = d.worksTitle || 'أعمالنا';
    const c = {
      d, cover, nameHtml, titleHtml,
      worksBtnA: wk.length ? `<a class="btn btn-a" href="#works">${esc(d.worksBtn || 'شاهد ' + worksT)} ${ic('arrow', 18)}</a>` : (sv.length ? `<a class="btn btn-a" href="#services">خدماتنا ${ic('arrow', 18)}</a>` : ''),
      waBtnO: wa ? `<a class="btn btn-o" href="${waL('مرحباً، أريد الاستفسار')}"${tg}>${ic('wa', 18)} تواصل معنا</a>` : ''
    };
    const nav = [['#about', 'من نحن'], sv.length && ['#services', 'خدماتنا'], wk.length && ['#works', worksT], gal.length && ['#gallery', 'الصور'], ['#contact', 'تواصل']].filter(Boolean);
    const header = `<nav class="nav"><div class="wrap">
  <a class="logo" href="#home">${logo ? `<span class="lgc"><img src="${esc(logo)}" alt=""></span>` : ''}<span>${esc(name)}</span></a>
  <div class="links" id="links">${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
  ${wa ? `<a class="btn btn-a cta" href="${waL('مرحباً، أريد طلب عرض سعر')}"${tg}>${esc(d.ctaBtn || 'اطلب عرض سعر')}</a>` : ''}
  <button class="mb" aria-label="القائمة" onclick="document.getElementById('links').classList.toggle('on')"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
</div></nav>`;
    const fIcons = ['award', 'clockb', 'tag', 'shield'];
    const featsH = `<div class="wrap ${t.id === 'estate' ? 'fw' : ''}" style="${t.id === 'estate' ? '' : 'padding-top:10px'}"><div class="feats rv">${feats.map((f, i) => { const [b, s] = String(f).split('|'); return `<div>${ic(fIcons[i % 4], 30)}<span><b>${esc(b)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></div>`; }).join('')}</div></div>`;
    const hd = (k, h, extra = '') => `<div class="hd rv"><div><span class="eb">${esc(k)}</span><h2 class="h2">${accent(h)}</h2></div>${extra}</div>`;
    const servicesH = sv.length ? `<section id="services"><div class="wrap">${hd(d.servicesKicker || 'ماذا نقدم', d.servicesTitle || 'خدماتنا المميزة')}
  <div class="srv">${sv.map((s, i) => { const im = url(s.img);
      if (t.id === 'aurora') return `<div class="cat rv ${im ? '' : 'noimg'}">${im ? `<img src="${esc(im)}" alt="" loading="lazy">` : ''}<div class="t">${im ? '' : `<div class="i">${ic(SICONS[i % 8], 30)}</div>`}<h3>${esc(s.title)}</h3>${s.desc ? `<p>${nl(s.desc)}</p>` : ''}</div>${im && wa ? `<a class="go" href="${waL('مرحباً، أريد الاستفسار عن: ' + s.title)}"${tg} aria-label="استفسار">${ic('arrow', 18)}</a>` : ''}</div>`;
      return `<div class="sv rv">${im ? `<img src="${esc(im)}" alt="" loading="lazy">` : `<div class="i">${ic(SICONS[i % 8], 34)}</div>`}<h3>${esc(s.title)}</h3>${s.desc ? `<p>${nl(s.desc)}</p>` : ''}${t.id === 'solstice' ? '<div class="ln"></div>' : ''}</div>`;
    }).join('')}</div></div></section>` : '';
    const worksH = wk.length ? `<section id="works"><div class="wrap">${hd(d.worksKicker || 'من أعمالنا', d.worksHead || worksT, t.id === 'estate' && wa ? `<a class="btn btn-o" style="color:var(--tx)" href="${waL('مرحباً، أريد معرفة المزيد')}"${tg}>عرض الكل ${ic('arrow', 16)}</a>` : '')}
  <div class="works">${wk.map(x => { const im = url(x.img);
      if (t.id === 'aurora') return `<div class="pc rv">${im ? `<img src="${esc(im)}" alt="" loading="lazy">` : ''}<div class="t"><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}${x.price ? `<span class="p"><i>من</i>${price(x.price)}</span>` : ''}</div></div>`;
      if (t.id === 'estate') return `<div class="wk rv"><div class="im">${im ? `<img src="${esc(im)}" alt="" loading="lazy">` : ''}${x.tag ? `<span class="tg">${esc(x.tag)}</span>` : ''}<span class="hr">${ic('heart', 16)}</span></div><div class="t">${x.sub ? `<small>${ic('pin', 14)} ${esc(x.sub)}</small>` : ''}<b>${esc(x.title)}</b>${x.price ? `<span class="p">${price(x.price)}</span>` : ''}</div></div>`;
      return `<div class="wk rv">${im ? `<img src="${esc(im)}" alt="" loading="lazy">` : ''}<div class="t"><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}${x.price ? `<span class="p">${price(x.price)}</span>` : ''}</div></div>`;
    }).join('')}</div></div></section>` : '';
    const aboutH = d.about || inside ? `<section class="about" id="about"><div class="wrap">
  ${inside ? `<div class="pic rv"><img src="${esc(inside)}" alt="" loading="lazy"></div>` : ''}
  <div class="rv"><span class="eb">${esc(d.aboutKicker || 'من نحن')}</span><h2 class="h2" style="margin-bottom:14px">${accent(d.aboutTitle || 'نبني معك ما تحلم به')}</h2>${d.about ? `<p class="lead">${nl(d.about)}</p>` : ''}
  ${wa ? `<div style="margin-top:24px"><a class="btn btn-a" href="${waL('مرحباً، أريد معرفة المزيد')}"${tg}>${ic('wa', 18)} تحدث معنا</a></div>` : ''}</div>
</div></section>` : '';
    const statsH = st.length ? `<section style="padding-top:0"><div class="wrap"><div class="stw rv"><div class="stats">${st.slice(0, 4).map(s => `<div><b>${esc(s.num)}</b><span>${esc(s.label || '')}</span></div>`).join('')}</div></div></div></section>` : '';
    const galH = gal.length ? `<section id="gallery" style="padding-top:0"><div class="wrap">${hd(d.galleryKicker || 'معرض الصور', d.galleryTitle || 'لقطات من عملنا')}<div class="gal">${gal.map(g => `<img src="${esc(g)}" alt="" loading="lazy" onclick="lbx(this.src)">`).join('')}</div></div></section>` : '';
    const ctaH = wa ? `<section class="cta" style="padding-top:0"><div class="wrap"><div class="box rv">${t.id === 'solstice' ? `<h2 class="h2" style="margin-bottom:22px">${accent(d.ctaTitle || 'لنصنع شيئاً استثنائياً معاً')}</h2>` : `<h2 class="h2">${accent(d.ctaTitle || 'ابدأ مشروعك معنا اليوم')}</h2>`}<a class="btn btn-a" href="${waL('مرحباً، أريد البدء معكم')}"${tg}>${esc(d.ctaBtn || 'اطلب عرض سعر')} ${ic('arrow', 18)}</a></div></div></section>` : '';
    const items = [
      d.phone && ['phone', 'الهاتف', d.phone, 'tel:' + String(d.phone).replace(/[^\d+]/g, '')],
      wa && ['wa', 'واتساب', d.whatsapp, waL('مرحباً')],
      d.email && ['mail', 'البريد', d.email, 'mailto:' + d.email],
      d.address && ['pin', 'العنوان', d.address, url(d.mapUrl)],
      d.hours && ['clock', 'أوقات العمل', d.hours, '']
    ].filter(Boolean);
    const soc = [['fb', social(d.facebook, 'https://facebook.com/')], ['ig', social(d.instagram, 'https://instagram.com/')], ['tt', social(d.tiktok, 'https://tiktok.com/@')]].filter(s => s[1]);
    const contactH = `<section id="contact" style="padding-top:${wa ? '0' : '84px'}"><div class="wrap">${hd('نسعد بتواصلك', 'تواصل معنا')}
  <div class="cts">${items.map(i => { const x = `<div class="i">${ic(i[0], 20)}</div><div><b>${i[1]}</b><span dir="auto">${nl(i[2])}</span></div>`; return i[3] ? `<a class="ct rv" href="${esc(i[3])}"${/^https/.test(i[3]) ? tg : ''}>${x}</a>` : `<div class="ct rv">${x}</div>`; }).join('')}</div>
  ${url(d.mapUrl) ? `<a class="map" href="${esc(url(d.mapUrl))}"${tg}>${ic('pin', 18)} افتح موقعنا على الخريطة</a>` : ''}
</div></section>`;
    const footer = `<footer><div class="wrap"><b style="font-size:1.15rem">${esc(name)}</b>${soc.length ? `<div class="soc">${soc.map(s => `<a href="${esc(s[1])}"${tg} aria-label="${s[0]}">${ic(s[0], 20)}</a>`).join('')}</div>` : ''}
  <div class="m">© ${new Date().getFullYear()} جميع الحقوق محفوظة · صُمم بواسطة Neron Sites</div></div></footer>`;
    const fwa = wa ? `<a class="fwa" href="${waL('مرحباً')}"${tg} aria-label="واتساب">${ic('wa', 28)}</a>` : '';
    const script = `<div class="lb" id="lb" onclick="this.classList.remove('on')"><img id="lbi" alt=""></div>
<script>{window.lbx=s=>{document.getElementById('lbi').src=s;document.getElementById('lb').classList.add('on')};
document.querySelectorAll('.links a').forEach(a=>a.onclick=()=>document.getElementById('links').classList.remove('on'));
const els=document.querySelectorAll('.rv');if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>io.observe(e))}setTimeout(()=>els.forEach(e=>e.classList.add('in')),2500);}<\/script>`;
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)}${d.slogan ? ' | ' + esc(String(d.slogan).split('\n')[0]) : ''}</title>
<meta name="description" content="${esc(String(d.about || d.slogan || '').slice(0, 160))}">
<meta property="og:title" content="${esc(name)}">${cover ? `<meta property="og:image" content="${esc(cover)}">` : ''}
${logo ? `<link rel="icon" href="${esc(logo)}">` : ''}<meta name="theme-color" content="${a}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800${t.font ? '&family=' + t.font : ''}&display=swap" rel="stylesheet">
<style>${BASE}${t.css}:root{--a:${a};--on:${on}}</style></head>
<body class="${t.id}">${header}${t.hero(c)}${featsH}${servicesH}${worksH}${aboutH}${statsH}${galH}${ctaH}${contactH}${footer}${fwa}${script}</body></html>`;
  }
  function contrast(hex) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#1a1206' : '#ffffff'; }

  function sample(id) {
    const base = { whatsapp: '07700000000', phone: '07700000000', address: 'بغداد - المنصور، شارع 14 رمضان', hours: 'السبت - الخميس، 9 صباحاً - 9 مساءً', facebook: '', instagram: '', gallery: [] };
    if (id === 'aurora') return Object.assign(base, {
      name: 'أورورا للأثاث', tagline: 'أعد تعريف منزلك', slogan: 'أثاث وديكور فاخر بتصاميم عصرية تناسب كل بيت',
      cover: 'img/a-hero.jpg', inside: 'img/a-p-dining.jpg', aboutKicker: 'من نحن', aboutTitle: 'تصاميم خالدة لحياة عصرية',
      about: 'نختار لكم أجود أنواع الأثاث والديكور من خامات ممتازة، مع خدمة التوصيل والتركيب، حتى يصبح بيتك كما حلمت به.',
      servicesKicker: 'تسوّق حسب القسم', servicesTitle: 'أقسامنا',
      services: [{ title: 'الكنب', desc: 'راحة عصرية', img: 'img/a-sofa.jpg' }, { title: 'ديكورات المنزل', desc: 'لمسات أنيقة', img: 'img/a-decor.jpg' }, { title: 'الإضاءة', desc: 'مجموعة راقية', img: 'img/a-light.jpg' }],
      worksTitle: 'الأكثر مبيعاً', worksKicker: 'اختياراتنا لبيتك', worksBtn: 'تسوّق الآن', ctaTitle: 'حوّل مساحتك اليوم', ctaBtn: 'اطلب الآن',
      works: [{ title: 'كنبة فاخرة', price: '499000', img: 'img/a-p-sofa.jpg' }, { title: 'سرير خشبي', price: '699000', img: 'img/a-p-bed.jpg' }, { title: 'ديكور جداري', price: '89000', img: 'img/a-p-wall.jpg' }, { title: 'طقم سفرة', price: '299000', img: 'img/a-p-dining.jpg' }],
      features: ['توصيل مجاني|لكل الطلبات', 'جودة ممتازة|مصنوع بعناية', 'إرجاع سهل|خلال 14 يوماً', 'دعم دائم|خدمة مخصصة'],
      stats: [{ num: '5000+', label: 'زبون سعيد' }, { num: '300+', label: 'منتج' }, { num: '10', label: 'سنوات خبرة' }]
    });
    if (id === 'estate') return Object.assign(base, {
      name: 'دار الأحلام العقارية', tagline: 'ابحث عن بيتك المثالي', slogan: 'منازل وشقق حديثة في أفضل المواقع، مع خدمة موثوقة من البداية حتى الاستلام',
      cover: 'img/e-hero.jpg', inside: 'img/e-about.jpg', aboutKicker: 'من نحن', aboutTitle: 'نبني معاً غداً أفضل',
      about: 'لسنا مجرد شركة عقارات، نحن شريكك في إيجاد المكان المثالي لتسميه بيتاً، بثقة وشفافية وخدمة متميزة.',
      servicesKicker: 'خدماتنا', servicesTitle: 'كل ما تحتاجه في مكان واحد',
      services: [{ title: 'بيع العقارات', desc: 'منازل وشقق بمواصفات عالية' }, { title: 'الإيجار', desc: 'خيارات تناسب كل الميزانيات' }, { title: 'الاستشارات', desc: 'نساعدك في اتخاذ القرار الصحيح' }, { title: 'إدارة الأملاك', desc: 'نهتم بعقارك نيابة عنك' }],
      worksTitle: 'عقاراتنا', worksKicker: 'عقارات مميزة', worksHead: 'استكشف عروضنا المميزة', worksBtn: 'استكشف العقارات', ctaTitle: 'احصل على أحدث العروض العقارية', ctaBtn: 'تواصل معنا',
      works: [{ title: 'فيلا 4 غرف · 3 حمامات', sub: 'بغداد - المنصور', price: '750000000', tag: 'للبيع', img: 'img/e-l1.jpg' }, { title: 'فيلا 5 غرف · 4 حمامات', sub: 'بغداد - الجادرية', price: '980000000', tag: 'للبيع', img: 'img/e-l2.jpg' }, { title: 'شقة 3 غرف · 2 حمام', sub: 'بغداد - زيونة', price: '620000000', tag: 'للبيع', img: 'img/e-l3.jpg' }],
      features: ['وكالة موثوقة|منذ 2010', 'صفقات آمنة|أمان تام', 'دعم دائم|نحن هنا دائماً', 'أفضل سعر|مضمون'],
      stats: [{ num: '10K+', label: 'عميل سعيد' }, { num: '5K+', label: 'عقار مباع' }, { num: '4.9', label: 'تقييم العملاء' }, { num: '15+', label: 'سنوات خبرة' }]
    });
    return Object.assign(base, {
      name: 'سولستيس للتصميم الداخلي', tagline: 'حوّل مساحتك إلى فخامة خالدة', slogan: 'تصميم عصري · جودة عالية · مصمم خصيصاً لك',
      cover: 'img/s-hero.jpg', inside: 'img/s-living.jpg', aboutKicker: 'من نحن', aboutTitle: 'نصمم مساحات تعكس ذوقك',
      about: 'فريق من المصممين والمهندسين يحوّل أفكارك إلى مساحات فاخرة ومريحة، من الفكرة الأولى حتى آخر لمسة.',
      servicesKicker: 'ماذا نقدم', servicesTitle: 'خدماتنا',
      services: [{ title: 'تصميم سكني', desc: 'ديكورات منزلية مخصصة' }, { title: 'تصميم تجاري', desc: 'مكاتب ومحلات تجارية' }, { title: 'تصميم الإضاءة', desc: 'حلول إضاءة مميزة' }, { title: 'اختيار الأثاث', desc: 'مجموعات منتقاة بعناية' }],
      worksTitle: 'مشاريعنا', worksKicker: 'مشاريع مميزة', worksBtn: 'اكتشف مشاريعنا', ctaTitle: 'لنصنع شيئاً استثنائياً', ctaBtn: 'ابدأ رحلتك',
      works: [{ title: 'غرفة المعيشة', sub: 'أناقة عصرية', img: 'img/s-living.jpg' }, { title: 'المطبخ', sub: 'بسيط وعملي', img: 'img/s-kitchen.jpg' }, { title: 'غرفة النوم', sub: 'راحة وأناقة', img: 'img/s-bedroom.jpg' }],
      features: ['تصاميم حصرية|لكل مشروع', 'تنفيذ دقيق|بأيدي محترفين', 'خامات فاخرة|جودة مضمونة', 'متابعة كاملة|حتى التسليم'],
      stats: [{ num: '200+', label: 'مشروع منجز' }, { num: '15+', label: 'سنوات خبرة' }, { num: '98%', label: 'رضا العملاء' }]
    });
  }

  window.CompanyTemplates = { TPL, build, sample, ALIAS };
})();
