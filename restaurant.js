// ===== قوالب المطاعم والكافيهات =====
(function () {
  const { esc, nl, url, social, waNum, P } = window.SiteTemplates.h;
  Object.assign(P, {
    chef: '<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.46.32-.84.73-1.04a4 4 0 0 0-2.14-7.59 5 5 0 0 0-9.18 0 4 4 0 0 0-2.14 7.59c.41.2.73.58.73 1.04V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    fork: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    home: '<path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    arrow: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'
  });
  const ic = (n, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const accent = t => { const w = String(t).trim().split(/\s+/); if (w.length < 3) return esc(t); const k = Math.ceil(w.length / 2); return esc(w.slice(0, k).join(' ')) + ' <em>' + esc(w.slice(k).join(' ')) + '</em>'; };
  const num = p => Number(String(p ?? '').replace(/[^\d]/g, '')) || 0;
  const price = p => { p = String(p ?? '').trim(); if (!p) return ''; return /^\d+$/.test(p) ? Number(p).toLocaleString('en') + ' د.ع' : esc(p); };

  const BASE = `
*{box-sizing:border-box;margin:0;padding:0;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:80px}
body{font-family:'Tajawal',system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased;overflow-x:clip}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}button,input,select{font:inherit;color:inherit}
.wrap{width:min(1180px,92%);margin-inline:auto}
section{padding:80px 0}
.eb{display:inline-flex;align-items:center;gap:10px;font-size:.85rem;font-weight:700;color:var(--a);letter-spacing:1px;margin-bottom:10px}
.eb::after{content:'';width:40px;height:1px;background:currentColor;opacity:.6}
.h2{font-size:clamp(1.8rem,4.5vw,2.8rem);line-height:1.3;margin-bottom:12px}
.h2 em{font-style:normal;color:var(--a)}
.lead{font-size:1.07rem;opacity:.82;max-width:640px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:999px;font-weight:700;border:1.5px solid transparent;cursor:pointer;transition:.2s;white-space:nowrap}
.btn:hover{transform:translateY(-2px)}
.btn-a{background:var(--a);color:var(--on)}
.btn-o{border-color:currentColor}
.nav{position:sticky;top:0;z-index:50;backdrop-filter:blur(12px)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:76px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.25rem}
.lgc{width:50px;height:50px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.lgc img{width:100%;height:100%;object-fit:cover}
.lgc.fit img{width:72%;height:72%;object-fit:contain}
.links{display:flex;gap:28px;font-weight:500}.links a:hover{color:var(--a)}
.mb{display:none;background:none;border:0;cursor:pointer}
.feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));text-align:center}
.feats div{padding:22px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;font-weight:700;font-size:.98rem}
.feats svg{color:var(--a)}
.about .wrap{display:grid;grid-template-columns:1.15fr 1fr;gap:50px;align-items:center}
.about .pic img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:22px}
.sig{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin-top:34px}
.sig .c{border-radius:20px;overflow:hidden;position:relative}
.sig .c img{width:100%;aspect-ratio:4/3;object-fit:cover;transition:.4s}
.sig .c:hover img{transform:scale(1.05)}
.sig .c .t{padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.sig .c b{display:block;font-size:1.08rem}.sig .c small{opacity:.7}
.sig .c .p{font-weight:800;color:var(--a);white-space:nowrap}
.chips{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;margin:26px 0 8px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip{flex:none;padding:9px 20px;border-radius:999px;border:1.5px solid rgba(127,127,127,.3);font-weight:700;cursor:pointer;background:none;transition:.2s}
.chip.on{background:var(--a);border-color:var(--a);color:var(--on)}
.mcat{margin-top:20px}.mcat h3{font-size:1.35rem;margin:18px 0 14px}
.mlist{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:14px}
.mi{display:flex;gap:14px;align-items:center;padding:12px;border-radius:18px}
.mi img{width:84px;height:84px;border-radius:14px;object-fit:cover;flex:none}
.mi .x{flex:1}.mi b{display:block;font-size:1.03rem}.mi small{display:block;opacity:.7;line-height:1.6}
.mi .r{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.mi .p{font-weight:800;color:var(--a);white-space:nowrap}
.add{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--a);color:var(--on);border:0;cursor:pointer;transition:.15s}
.add:active{transform:scale(.88)}
.cartb{position:fixed;bottom:20px;right:20px;z-index:65;display:none;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;border:0;background:var(--a);color:var(--on);font-weight:800;font-size:1rem;cursor:pointer;box-shadow:0 12px 30px -10px rgba(0,0,0,.45)}
.cartb.on{display:inline-flex}.cartb.bump{animation:bp .35s}
@keyframes bp{50%{transform:scale(1.12)}}
.cartb i{font-style:normal;background:var(--on);color:var(--a);min-width:24px;height:24px;border-radius:99px;display:grid;place-items:center;font-size:.85rem;padding:0 6px}
.cdr{position:fixed;inset:0;z-index:90;display:none}.cdr.on{display:block}
.cbg{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.cp{position:absolute;top:0;bottom:0;right:0;width:min(420px,100%);background:var(--pn,#fff);color:var(--pt,#1b1b1b);overflow-y:auto;padding:22px;display:flex;flex-direction:column;gap:12px;animation:sl .25s ease}
@keyframes sl{from{transform:translateX(100%)}}
.ch{display:flex;justify-content:space-between;align-items:center;font-size:1.3rem}
.ch button{background:none;border:0;font-size:1.4rem;cursor:pointer;color:inherit;width:40px;height:40px}
.cr{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(127,127,127,.2)}
.cr .n{flex:1}.cr .n b{display:block}.cr .n small{opacity:.7}
.q{display:flex;align-items:center;gap:6px}
.q button{width:32px;height:32px;border-radius:50%;border:1px solid rgba(127,127,127,.4);background:none;color:inherit;cursor:pointer;display:grid;place-items:center}
.q span{min-width:22px;text-align:center;font-weight:800}
.ctot{display:flex;justify-content:space-between;font-size:1.15rem;font-weight:800;padding:6px 0}
.ctot b{color:var(--a)}
.cp form{display:flex;flex-direction:column;gap:10px}
.cp label{display:flex;flex-direction:column;gap:5px;font-weight:700;font-size:.9rem}
.cp input,.cp textarea{padding:12px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:transparent;font-size:16px;color:inherit;outline:none;font-family:inherit}
.cp input:focus,.cp textarea:focus{border-color:var(--a)}
.cp .seg{display:flex;gap:8px}.cp .seg label{flex:1;flex-direction:row;align-items:center;justify-content:center;gap:6px;padding:10px;border:1px solid rgba(127,127,127,.35);border-radius:12px;cursor:pointer}
.cp .seg input{accent-color:var(--a)}
.cp .send{justify-content:center;border:0;background:#25d366;color:#fff;font-size:1.05rem}
.cempty{opacity:.7;text-align:center;padding:30px 0}
.bk2{display:grid;grid-template-columns:1fr 1.3fr;gap:40px;align-items:center}
.bform{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:26px;border-radius:24px}
.bform label{display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:.9rem}
.bform input,.bform select{padding:12px 14px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:transparent;font-size:16px;outline:none}
.bform input:focus,.bform select:focus{border-color:var(--a)}
.bform .full{grid-column:1/-1}
.bform button{grid-column:1/-1;justify-content:center;border:0}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin-top:30px}
.gal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;cursor:zoom-in}
.cts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:30px}
.ct{display:flex;gap:14px;align-items:center;padding:18px;border-radius:18px}
.ct .i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--a);color:var(--on);flex:none}
.ct b{display:block;font-size:.82rem;opacity:.7;font-weight:500}.ct span{font-weight:700;word-break:break-word}
.soc{display:flex;gap:10px;justify-content:center;margin-top:14px}
.soc a{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(127,127,127,.4)}
.soc a:hover{background:var(--a);color:var(--on);border-color:var(--a)}
footer{padding:40px 0 30px;text-align:center}
footer .m{opacity:.55;font-size:.8rem;margin-top:10px}
.fwa{position:fixed;bottom:20px;left:20px;z-index:60;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px rgba(37,211,102,.4)}
.lb{position:fixed;inset:0;background:rgba(0,0,0,.9);display:none;place-items:center;z-index:99;padding:20px}.lb.on{display:grid}.lb img{max-height:90vh;border-radius:12px}
.rv{opacity:0;transform:translateY(22px);transition:.7s}.rv.in{opacity:1;transform:none}
@media(min-width:1440px){body{zoom:1.12}}@media(min-width:1650px){body{zoom:1.25}}@media(min-width:1900px){body{zoom:1.4}}@media(min-width:2300px){body{zoom:1.6}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.rv{opacity:1;transform:none}}
@media(max-width:860px){
 section{padding:60px 0}
 .links{position:absolute;top:76px;inset-inline:0;flex-direction:column;gap:0;display:none;padding:8px 0}
 .links.on{display:flex}.links a{padding:12px 6%}
 .mb{display:block}.nav .cta{display:none}
 .about .wrap,.bk2{grid-template-columns:1fr}
 .feats{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:480px){.bform{grid-template-columns:1fr;padding:20px}}`;

  // ---------- 1) فخم ليلي (أسود وذهبي) ----------
  const noir = {
    id: 'noir', name: 'فخم ليلي', accent: '#e2b46a', on: '#1a1206', font: 'Amiri:wght@400;700',
    css: `
body.noir{background:#0c0a08;color:#efe8dc;--pn:#17130f;--pt:#efe8dc}
.noir .h2,.noir .hero h1,.noir .logo{font-family:'Amiri',serif;font-weight:700}
.noir .nav{background:rgba(12,10,8,.82);border-bottom:1px solid rgba(226,180,106,.12)}
@media(max-width:860px){.noir .links{background:#0c0a08}}
.noir .links a.on{color:var(--a)}
.noir .hero{position:relative;min-height:84vh;display:flex;align-items:center;overflow:hidden;padding:60px 0 120px}
.noir .hero .bg{position:absolute;inset:0;background-size:cover;background-position:left center}
.noir .hero .bg.none{background:radial-gradient(circle at 25% 40%,color-mix(in srgb,var(--a) 30%,transparent),transparent 50%),#0c0a08}
.noir .hero::after{content:'';position:absolute;inset:0;background:linear-gradient(270deg,#0c0a08 30%,rgba(12,10,8,.75) 55%,rgba(12,10,8,.15))}
.noir .hero .in{position:relative;z-index:2;max-width:560px}
.noir .hero .k{color:var(--a);letter-spacing:3px;font-size:.85rem;font-weight:700;margin-bottom:14px}
.noir .hero h1{font-size:clamp(2.6rem,7.5vw,4.8rem);line-height:1.15;margin-bottom:18px}
.noir .hero h1 em{font-style:normal;color:var(--a)}
.noir .hero p{font-size:1.15rem;opacity:.85;margin-bottom:30px}
.noir .hero .bt{display:flex;gap:12px;flex-wrap:wrap}
.noir .feats{position:relative;z-index:3;margin-top:-70px;background:rgba(22,18,14,.92);border:1px solid rgba(226,180,106,.25);border-radius:26px;backdrop-filter:blur(8px)}
.noir .feats div+div{border-inline-start:1px solid rgba(226,180,106,.15)}
.noir .about .pic img{border:1px solid rgba(226,180,106,.25)}
.noir .sig .c{background:#17130f;border:1px solid rgba(226,180,106,.18)}
.noir .menu{background:#110e0b}
.noir .chip{border-color:rgba(226,180,106,.35)}
.noir .mi{background:#17130f;border:1px solid rgba(226,180,106,.1)}
.noir .bform{background:#17130f;border:1px solid rgba(226,180,106,.25)}
.noir .bform select option{background:#17130f}
.noir .ct{background:#17130f;border:1px solid rgba(226,180,106,.12)}
.noir footer{border-top:1px solid rgba(226,180,106,.15)}
@media(max-width:860px){.noir .hero::after{background:linear-gradient(0deg,#0c0a08 35%,rgba(12,10,8,.55))}.noir .hero{align-items:flex-end;min-height:90vh}.noir .hero .bg{background-position:65% 30%}.noir .feats div:nth-child(3){border-inline-start:0}}`,
    hero: c => `
<header class="hero" id="home">
  <div class="bg ${c.cover ? '' : 'none'}" ${c.cover ? `style="background-image:url('${esc(c.cover)}')"` : ''}></div>
  <div class="wrap"><div class="in">
    <div class="k">${esc(c.d.tagline || 'مطبخ عصري · تجربة راقية')}</div>
    <h1>${c.nameHtml}</h1>
    ${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
    <div class="bt">${c.bookBtn}${c.menuBtn}</div>
  </div></div>
</header>`
  };

  // ---------- 2) حديقة (أخضر وكريمي) ----------
  const garden = {
    id: 'garden', name: 'أخضر دافئ', accent: '#0f4a32', on: '#fff', font: 'El+Messiri:wght@500;700',
    css: `
body.garden{background:#faf4e8;color:#1f2a22;--pn:#fffaf1;--pt:#1f2a22}
.garden .h2,.garden .hero h1,.garden .logo{font-family:'El Messiri',sans-serif;font-weight:700}
.garden .nav{background:var(--a);color:#fff}
.garden .nav .btn-a{background:#e9b949;color:#1f2a22}
@media(max-width:860px){.garden .links{background:var(--a)}}
.garden .hero{padding:50px 0 110px;background:linear-gradient(180deg,#faf4e8,#f5ead6)}
.garden .hero .wrap{display:grid;grid-template-columns:1fr 1.15fr;gap:30px;align-items:center}
.garden .hero h1{font-size:clamp(2.5rem,7vw,4.4rem);line-height:1.15;color:var(--a);margin-bottom:6px}
.garden .hero .sc{font-family:'El Messiri';font-size:clamp(1.6rem,4vw,2.4rem);color:#b7791f;margin-bottom:16px}
.garden .hero p{font-size:1.12rem;opacity:.85;margin-bottom:28px;max-width:480px}
.garden .hero .pic img,.garden .hero .pic .ph{width:100%;aspect-ratio:1.15;object-fit:cover;border-radius:50% 50% 30px 30px/40% 40% 30px 30px;box-shadow:0 30px 60px -25px rgba(15,74,50,.45)}
.garden .hero .pic .ph{background:radial-gradient(circle,#e9b949 0 25%,var(--a) 26%)}
.garden .feats{position:relative;z-index:3;margin-top:-70px;background:#fffaf1;border-radius:28px;box-shadow:0 20px 50px -25px rgba(0,0,0,.25)}
.garden .feats div+div{border-inline-start:1px solid #eee2cc}
.garden .about .pic img{border-radius:200px 200px 22px 22px}
.garden .sigw{background:var(--a);color:#fff;border-radius:60px 60px 0 0}
.garden .sigw .eb{color:#e9b949}.garden .sigw .h2 em{color:#e9b949}
.garden .sig .c{border:2px solid rgba(255,255,255,.18)}
.garden .sig .c img{aspect-ratio:1/1}
.garden .sig .c .t{position:absolute;inset:auto 0 0 0;background:linear-gradient(0deg,rgba(6,30,20,.9),transparent);color:#fff;padding-top:50px}
.garden .sig .c .p{color:#e9b949}
.garden .mi{background:#fffaf1;border:1px solid #efe3cc}
.garden .bookw{background:#f3e8d3}
.garden .bform{background:#fffaf1}
.garden .ct{background:#fffaf1;border:1px solid #efe3cc}
.garden footer{background:var(--a);color:#fff;border-radius:40px 40px 0 0}
@media(max-width:860px){.garden .hero .wrap{grid-template-columns:1fr}.garden .hero .pic{order:-1}.garden .feats div:nth-child(3){border-inline-start:0}}`,
    hero: c => `
<header class="hero" id="home"><div class="wrap">
  <div>
    <h1>${esc(c.d.name || 'اسم المطعم')}</h1>
    ${c.d.tagline ? `<div class="sc">${esc(c.d.tagline)}</div>` : ''}
    ${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
    <div style="display:flex;gap:12px;flex-wrap:wrap">${c.menuBtnA}${c.bookBtnO}</div>
  </div>
  <div class="pic">${c.cover ? `<img src="${esc(c.cover)}" alt="">` : '<div class="ph"></div>'}</div>
</div></header>`
  };

  // ---------- 3) تطبيق (أبيض وأخضر) ----------
  const app = {
    id: 'app', name: 'شكل تطبيق', accent: '#10352a', on: '#fff', font: '',
    css: `
body.app{background:#f7f6f2;color:#16211c;--pn:#fff;--pt:#16211c}
@media(max-width:860px){.app .cartb{bottom:96px}}
.app .h2{font-weight:800;font-size:clamp(1.5rem,4vw,2.1rem)}
.app .nav{background:rgba(247,246,242,.92)}
@media(max-width:860px){.app .links{background:#f7f6f2}}
.app .sr{display:flex;align-items:center;gap:10px;background:#fff;border-radius:999px;padding:12px 20px;box-shadow:0 6px 20px -12px rgba(0,0,0,.2);margin:6px 0 18px;color:#7a837e}
.app .sr input{border:0;outline:0;flex:1;background:none;font-size:16px;color:#16211c}
.app .srw{position:relative;z-index:20}
.app .sres{position:absolute;top:calc(100% - 10px);inset-inline:0;background:#fff;border-radius:20px;box-shadow:0 20px 40px -15px rgba(0,0,0,.35);padding:8px;display:none;max-height:360px;overflow-y:auto}
.app .sres.on{display:block}
.app .sr1{display:flex;align-items:center;gap:8px;padding:4px}
.app .srn{flex:1;display:flex;justify-content:space-between;align-items:center;gap:10px;background:none;border:0;padding:10px 12px;border-radius:12px;cursor:pointer;text-align:start;color:inherit}
.app .srn:hover{background:#f3f1ea}.app .srn small{color:var(--a);font-weight:800;white-space:nowrap}
.app .sres .add{flex:none;font-size:1.2rem;font-weight:700}
.app .sre{padding:16px;text-align:center;color:#7a837e}
.mi.hl{animation:hl 1.6s}
@keyframes hl{0%,40%{box-shadow:0 0 0 3px var(--a)}}
.app .hero{padding:10px 0 20px}
.app .ban{position:relative;border-radius:30px;overflow:hidden;min-height:380px;display:flex;align-items:center;background:var(--a);color:#fff}
.app .ban img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:left center}
.app .ban::after{content:'';position:absolute;inset:0;background:linear-gradient(270deg,rgba(10,30,22,.95) 35%,rgba(10,30,22,.3))}
.app .ban .in{position:relative;z-index:2;padding:40px 6%;max-width:560px}
.app .ban .k{color:#d9bb82;font-weight:700;margin-bottom:6px}
.app .ban h1{font-size:clamp(2rem,6vw,3.4rem);line-height:1.15;font-weight:800;margin-bottom:12px}
.app .ban p{opacity:.88;margin-bottom:22px}
.app .ban .btn-a{background:#b8975a;color:#fff}
.app .feats{display:none}
.app .cats{display:flex;gap:16px;overflow-x:auto;padding:24px 2px 6px;scrollbar-width:none}
.app .cats::-webkit-scrollbar{display:none}
.app .cats button{flex:none;display:flex;flex-direction:column;align-items:center;gap:8px;background:none;border:0;cursor:pointer;font-weight:600;font-size:.9rem}
.app .cats span{width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 6px 18px -10px rgba(0,0,0,.25);color:var(--a)}
.app .cats button.on span{background:var(--a);color:#fff}
.app section{padding:46px 0}
.app .sig{grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
.app .sig .c{background:#fff;box-shadow:0 10px 30px -18px rgba(0,0,0,.3)}
.app .sig .c .tag{position:absolute;top:12px;right:12px;background:var(--a);color:#fff;font-size:.72rem;font-weight:700;padding:3px 12px;border-radius:99px}
.app .mi{background:#fff;box-shadow:0 8px 24px -18px rgba(0,0,0,.3)}
.app .chips{display:none}
.app .promo{border-radius:28px;overflow:hidden;position:relative;background:var(--a);color:#fff;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;min-height:220px}
.app .promo .in{padding:30px 6%;position:relative;z-index:2}
.app .promo .in b{display:block;font-size:clamp(1.6rem,4.5vw,2.4rem);line-height:1.2;margin:4px 0 16px}
.app .promo img{width:100%;height:100%;object-fit:cover}
.app .promo .btn-a{background:#b8975a;color:#fff}
.app .bform{background:#fff;box-shadow:0 10px 30px -20px rgba(0,0,0,.3)}
.app .ct{background:#fff}
.app footer{padding-bottom:110px}
.app .tab{position:fixed;bottom:0;inset-inline:0;z-index:70;background:#fff;box-shadow:0 -6px 24px -10px rgba(0,0,0,.2);display:none;grid-template-columns:repeat(5,1fr);align-items:end;padding:8px 6px 12px;border-radius:24px 24px 0 0}
.app .tab a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:.72rem;font-weight:700;color:#55605a}
.app .tab .mid{margin-top:-34px}
.app .tab .mid span{width:66px;height:66px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;border:5px solid #f7f6f2}
.app .fwa{display:none}
@media(max-width:860px){.app .tab{display:grid}.app .promo{grid-template-columns:1fr}.app .promo img{height:180px}}
@media(min-width:861px){.app footer{padding-bottom:40px}.app .fwa{display:grid}}`,
    hero: c => `
<header class="hero" id="home"><div class="wrap">
  <div class="srw"><label class="sr">${ic('search')}<input id="q" type="search" placeholder="ابحث عن طبق…" oninput="srch(this.value)" autocomplete="off"></label><div class="sres" id="sres"></div></div>
  <div class="ban">${c.cover ? `<img src="${esc(c.cover)}" alt="">` : ''}
    <div class="in"><div class="k">${esc(c.d.tagline || 'أكل طيب · مزاج طيب')}</div>
    <h1>${c.d.slogan ? nl(c.d.slogan) : esc(c.d.name || '')}</h1>
    <div style="display:flex;gap:10px;flex-wrap:wrap">${c.bookBtn || c.menuBtnA}</div></div>
  </div>
  <div class="cats" id="cats">
    <button class="on" onclick="pick('all',this)"><span>${ic('fork', 26)}</span>كل المنيو</button>
    ${c.cats.map((m, i) => `<button onclick="pick('c${i}',this)"><span>${ic(['chef', 'leaf', 'fork', 'book', 'users'][i % 5], 26)}</span>${esc(m.cat)}</button>`).join('')}
  </div>
</div></header>`
  };

  const TPL = { noir, garden, app };
  Object.values(TPL).forEach(t => t.type = 'restaurant');

  function build(d, tplId, opts) {
    const t = TPL[tplId] || noir;
    const a = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : t.accent;
    const on = /^#[0-9a-f]{6}$/i.test(d.color || '') ? contrast(a) : t.on;
    const logo = url(d.logo), cover = url(d.cover), inside = url(d.inside);
    const cats = (d.menu || []).map(m => ({ cat: m.cat || 'القائمة', items: (m.items || []).filter(i => i && (i.name || '').trim()) })).filter(m => m.items.length);
    const all = cats.flatMap(m => m.items);
    all.forEach((it, k) => it._k = k);
    let sig = all.filter(i => i.star && url(i.img));
    if (sig.length < 4) sig = sig.concat(all.filter(i => !i.star && url(i.img))).slice(0, 4);
    const gal = (d.gallery || []).map(url).filter(Boolean);
    const wa = waNum(d.whatsapp);
    const waL = m => wa ? `https://wa.me/${wa}?text=${encodeURIComponent(m)}` : '';
    const name = d.name || 'اسم المطعم';
    const w = name.trim().split(/\s+/);
    const nameHtml = w.length > 1 ? esc(w.slice(0, -1).join(' ')) + ' <em>' + esc(w[w.length - 1]) + '</em>' : esc(name);
    const tg = ' target="_blank" rel="noopener"';
    const booking = d.booking !== false && wa;
    const delivery = d.delivery !== false && wa;

    const c = {
      d, logo, cover, nameHtml, cats,
      bookBtn: booking ? `<a class="btn btn-a" href="#book">احجز طاولة ${ic('arrow', 18)}</a>` : '',
      bookBtnO: booking ? `<a class="btn btn-o" href="#book">احجز طاولة</a>` : '',
      menuBtn: `<a class="btn btn-o" href="#menu">${ic('book', 18)} شاهد المنيو</a>`,
      menuBtnA: `<a class="btn btn-a" href="#menu">شاهد المنيو ${ic('arrow', 18)}</a>`
    };

    const nav = [['#about', 'من نحن'], ['#menu', 'المنيو'], booking && ['#book', 'الحجز'], gal.length && ['#gallery', 'الصور'], ['#contact', 'تواصل']].filter(Boolean);
    const header = `<nav class="nav"><div class="wrap">
  <a class="logo" href="#home">${logo ? `<span class="lgc${d.logoFit === 'contain' ? ' fit' : ''}"><img src="${esc(logo)}" alt=""></span>` : ''}<span>${esc(name)}</span></a>
  <div class="links" id="links">${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
  ${booking ? `<a class="btn btn-a cta" href="#book">احجز طاولة</a>` : (delivery ? `<a class="btn btn-a cta" href="${waL('مرحباً، أريد أن أطلب')}"${tg}>اطلب الآن</a>` : '')}
  <button class="mb" aria-label="القائمة" onclick="document.getElementById('links').classList.toggle('on')"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
</div></nav>`;

    const feats = `<div class="wrap"><div class="feats rv">
  <div>${ic('chef', 34)}أطباق الشيف</div><div>${ic('leaf', 34)}مكونات طازجة</div>
  <div>${ic('fork', 34)}أجواء مميزة</div><div>${delivery ? ic('bike', 34) + 'توصيل سريع' : ic('cal', 34) + 'حجز سهل'}</div>
</div></div>`;

    const about = d.about || inside ? `<section class="about" id="about"><div class="wrap">
  ${inside ? `<div class="pic rv"><img src="${esc(inside)}" alt="" loading="lazy"></div>` : ''}
  <div class="rv"><span class="eb">${esc(d.aboutKicker || 'قصتنا')}</span><h2 class="h2">${accent(d.aboutTitle || 'مكان يجمع الطعم الطيب والأجواء الجميلة')}</h2>${d.about ? `<p class="lead">${nl(d.about)}</p>` : ''}
  <div style="margin-top:24px">${c.menuBtnA}</div></div>
</div></section>` : '';

    const sigS = sig.length ? `<section class="sigw" id="sig"><div class="wrap">
  <div class="rv"><span class="eb">الأكثر طلباً</span><h2 class="h2">أطباقنا <em>المميزة</em></h2></div>
  <div class="sig">${sig.map((i, k) => `<div class="c rv">${t.id === 'app' ? `<span class="tag">${['الأكثر مبيعاً', 'اختيار الشيف', 'مميز', 'جديد'][k % 4]}</span>` : ''}<img src="${esc(url(i.img))}" alt="" loading="lazy">
    <div class="t"><div><b>${esc(i.name)}</b>${i.desc ? `<small>${esc(i.desc)}</small>` : ''}</div>${i.price ? `<span class="p">${price(i.price)}</span>` : ''}</div></div>`).join('')}</div>
</div></section>` : '';

    const menu = cats.length ? `<section class="menu" id="menu"><div class="wrap">
  <div class="rv"><span class="eb">قائمة الطعام</span><h2 class="h2">المنيو</h2></div>
  ${cats.length > 1 ? `<div class="chips"><button class="chip on" onclick="pick('all',this)">الكل</button>${cats.map((m, i) => `<button class="chip" onclick="pick('c${i}',this)">${esc(m.cat)}</button>`).join('')}</div>` : ''}
  ${cats.map((m, i) => `<div class="mcat" data-c="c${i}"><h3>${esc(m.cat)}</h3><div class="mlist">${m.items.map(it => `
    <div class="mi" id="it${it._k}" data-n="${esc((it.name + ' ' + (it.desc || '')).toLowerCase())}">${url(it.img) ? `<img src="${esc(url(it.img))}" alt="" loading="lazy">` : ''}
      <div class="x"><b>${esc(it.name)}</b>${it.desc ? `<small>${esc(it.desc)}</small>` : ''}</div>
      <div class="r">${it.price ? `<span class="p">${price(it.price)}</span>` : ''}${delivery ? `<button class="add" type="button" onclick="cAdd(${it._k})" aria-label="أضف ${esc(it.name)} للطلب">${ic('plus', 18)}</button>` : ''}</div>
    </div>`).join('')}</div></div>`).join('')}
</div></section>` : '';

    const promo = t.id === 'app' && d.offer ? `<div class="wrap"><div class="promo rv"><div class="in"><span style="color:#d9bb82;font-weight:700">عرض خاص</span><b>${esc(d.offer)}</b>${delivery ? `<a class="btn btn-a" href="${waL('مرحباً، أريد الاستفادة من العرض: ' + d.offer)}"${tg}>اطلب الآن</a>` : ''}</div>${sig[0] ? `<img src="${esc(url(sig[sig.length - 1].img))}" alt="">` : ''}</div></div>` :
      d.offer ? `<div class="wrap" style="padding-top:40px"><div class="rv" style="background:var(--a);color:var(--on);border-radius:24px;padding:26px 6%;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><b style="font-size:1.4rem">${esc(d.offer)}</b>${delivery ? `<a class="btn" style="background:var(--on);color:var(--a)" href="${waL('مرحباً، أريد الاستفادة من العرض: ' + d.offer)}"${tg}>اطلب الآن</a>` : ''}</div></div>` : '';

    const book = booking ? `<section class="bookw" id="book"><div class="wrap bk2">
  <div class="rv"><span class="eb">الحجز</span><h2 class="h2">احجز <em>طاولتك</em></h2><p class="lead">اختر اليوم والوقت وعدد الأشخاص، وسنؤكد حجزك عبر واتساب.</p></div>
  <form class="bform rv" onsubmit="return bk(event)">
    <label class="full">الاسم<input id="bn" required placeholder="اسمك"></label>
    <label>التاريخ<input id="bd" type="date" required></label>
    <label>الوقت<input id="bt" type="time" required></label>
    <label class="full">عدد الأشخاص<select id="bg">${[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(n => `<option ${n === 2 ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <button class="btn btn-a" type="submit">${ic('cal', 18)} تأكيد الحجز عبر واتساب</button>
  </form>
</div></section>` : '';

    const galS = gal.length ? `<section id="gallery"><div class="wrap"><div class="rv"><span class="eb">من أجوائنا</span><h2 class="h2">معرض الصور</h2></div>
  <div class="gal">${gal.map(g => `<img src="${esc(g)}" alt="" loading="lazy" onclick="lbx(this.src)">`).join('')}</div></div></section>` : '';

    const items = [
      d.phone && ['phone', 'الهاتف', d.phone, 'tel:' + String(d.phone).replace(/[^\d+]/g, '')],
      wa && ['wa', 'واتساب', d.whatsapp, waL('مرحباً')],
      d.address && ['pin', 'العنوان', d.address, url(d.mapUrl)],
      d.hours && ['clock', 'أوقات العمل', d.hours, '']
    ].filter(Boolean);
    const soc = [['fb', social(d.facebook, 'https://facebook.com/')], ['ig', social(d.instagram, 'https://instagram.com/')], ['tt', social(d.tiktok, 'https://tiktok.com/@')]].filter(s => s[1]);
    const contact = `<section id="contact"><div class="wrap"><div class="rv"><span class="eb">زورونا</span><h2 class="h2">تواصل معنا</h2></div>
  <div class="cts">${items.map(i => { const x = `<div class="i">${ic(i[0])}</div><div><b>${i[1]}</b><span dir="auto">${nl(i[2])}</span></div>`; return i[3] ? `<a class="ct rv" href="${esc(i[3])}"${/^https/.test(i[3]) ? tg : ''}>${x}</a>` : `<div class="ct rv">${x}</div>`; }).join('')}</div>
</div></section>`;
    const footer = `<footer><div class="wrap"><b style="font-size:1.15rem">${esc(name)}</b>
  ${soc.length ? `<div class="soc">${soc.map(s => `<a href="${esc(s[1])}"${tg} aria-label="${s[0]}">${ic(s[0])}</a>`).join('')}</div>` : ''}
  <div class="m">© ${new Date().getFullYear()} جميع الحقوق محفوظة · صُمم بواسطة Neron Sites</div></div></footer>`;
    const fwa = wa ? `<a class="fwa" href="${waL('مرحباً')}"${tg} aria-label="واتساب">${ic('wa', 28)}</a>` : '';
    const tab = t.id === 'app' ? `<nav class="tab"><a href="#home">${ic('home', 22)}الرئيسية</a><a href="#menu">${ic('book', 22)}المنيو</a>
  <a class="mid" href="#menu" ${delivery ? 'onclick="event.preventDefault();cOpen()"' : ''}><span>${ic('bag', 26)}</span>طلبي</a>
  <a href="${booking ? '#book' : '#contact'}">${ic('cal', 22)}الحجز</a><a href="#contact">${ic('phone', 22)}تواصل</a></nav>` : '';

    const dine = !!(opts && opts.dine);
    const cart = (delivery || dine) ? `<button class="cartb" id="cartb" type="button" onclick="cOpen()">${ic('bag', 20)} طلبي <i id="cn">0</i></button>
<div class="cdr" id="cdr"><div class="cbg" onclick="cClose()"></div><div class="cp">
  <div class="ch"><b>طلبي</b><button type="button" onclick="cClose()" aria-label="إغلاق">✕</button></div>
  <div id="cok" style="display:none;text-align:center;padding:30px 6px"><div style="width:76px;height:76px;border-radius:50%;background:#17a34a;color:#fff;display:grid;place-items:center;margin:0 auto 16px;font-size:2.2rem">✓</div><b style="font-size:1.3rem;display:block;margin-bottom:8px">تم إرسال طلبك</b><p id="cokt" style="opacity:.8;line-height:1.8"></p><button class="btn btn-a" type="button" style="margin-top:18px;justify-content:center;border:0" onclick="cClose()">تمام</button></div>
  <div id="cbody">
  <div id="cl"></div>
  <div class="ctot" id="ctw">المجموع <b id="ct"></b></div>
  <form id="cf" onsubmit="return cSend(event)">
    <div class="seg"${delivery && dine ? '' : ' style="display:none"'}>${delivery ? `<label><input type="radio" name="ty" value="توصيل" checked onchange="cTy()"> توصيل</label>` : ''}${dine ? `<label><input type="radio" name="ty" value="داخل المطعم" ${delivery ? '' : 'checked'} onchange="cTy()"> داخل المطعم</label>` : ''}</div>
    <label id="ctbw">رقم الطاولة<input id="ctb" inputmode="numeric" maxlength="6" placeholder="مثال: 5" style="font-size:1.2rem;font-weight:800;text-align:center"></label>
    <label id="cnmw">الاسم<input id="cnm" autocomplete="name"></label>
    <label id="cphw">رقم الهاتف<input id="cph" type="tel" autocomplete="tel" style="direction:ltr;text-align:right"></label>
    <label id="cadw">العنوان<textarea id="cad" rows="2" placeholder="المنطقة، الشارع، أقرب نقطة دالة"></textarea></label>
    <label>ملاحظات (اختياري)<input id="cno" placeholder="مثال: بدون بصل"></label>
    <div id="cerr" style="color:#dc2626;font-weight:700;font-size:.9rem"></div>
    <button class="btn send" id="csb" type="submit"></button>
  </form>
  </div>
</div></div>` : '';
    const script = `<div class="lb" id="lb" onclick="this.classList.remove('on')"><img id="lbi" alt=""></div>
<script>{
const W=${JSON.stringify(wa)};
const IT=${JSON.stringify(all.map(i => ({ n: i.name, p: num(i.price), s: (i.name + ' ' + (i.desc || '')).toLowerCase() }))).replace(/</g, '\\u003c')};
const C={};const $=i=>document.getElementById(i);const F=n=>n.toLocaleString('en')+' د.ع';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
function cDraw(){const ks=Object.keys(C).filter(k=>C[k]>0);let n=0,t=0;ks.forEach(k=>{n+=C[k];t+=C[k]*IT[k].p});
 if(!$('cartb'))return;$('cn').textContent=n;$('cartb').classList.toggle('on',n>0);
 $('cl').innerHTML=ks.length?ks.map(k=>'<div class="cr"><div class="n"><b></b><small>'+(IT[k].p?F(IT[k].p):'')+'</small></div><div class="q"><button type="button" onclick="cAdd('+k+',1)">+</button><span>'+C[k]+'</span><button type="button" onclick="cAdd('+k+',-1)">−</button></div></div>').join(''):'<div class="cempty">لم تضف أي طبق بعد</div>';
 $('cl').querySelectorAll('.cr b').forEach((b,i)=>b.textContent=IT[ks[i]].n);
 $('ct').textContent=t?F(t):'';$('ctw').style.display=t?'':'none';$('cf').style.display=n?'':'none'}
window.cAdd=(k,d)=>{C[k]=Math.max(0,(C[k]||0)+(d||1));cDraw();if(!d){const b=$('cartb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}};
const DINE=${dine},API=${JSON.stringify((opts && opts.api) || '')},SLUG=${JSON.stringify((opts && opts.slug) || '')},TBL=(new URLSearchParams(location.search).get('t')||'').replace(/[^0-9a-zA-Z-]/g,'').slice(0,6);
const WAI='${ic('wa', 20).replace(/'/g, "\\'")}';
window.cOpen=()=>{$('cnm').value=$('cnm').value||ls('ns_nm');$('cph').value=$('cph').value||ls('ns_ph');$('cad').value=$('cad').value||ls('ns_ad');$('cok').style.display='none';$('cbody').style.display='';cDraw();cTy();$('cdr').classList.add('on')};
window.cClose=()=>$('cdr').classList.remove('on');
const tyv=()=>{const r=document.querySelector('[name=ty]:checked');return r?r.value:''};
window.cTy=()=>{const t=tyv(),din=t==='داخل المطعم',del=t==='توصيل';
 $('ctbw').style.display=din?'':'none';$('ctb').required=din;
 ['cnm','cph'].forEach(i=>{$(i+'w').style.display=din?'none':'';$(i).required=!din});
 $('cadw').style.display=del?'':'none';$('cad').required=del;
 $('csb').innerHTML=din?'✓ تأكيد الطلب':WAI+' إرسال الطلب عبر واتساب';$('csb').style.background=din?'var(--a)':'';$('csb').style.color=din?'var(--on)':'';$('cerr').textContent=''};
if(DINE&&TBL){const r=document.querySelector('[name=ty][value="داخل المطعم"]');if(r){r.checked=true;const tb=$('ctb');tb.value=TBL;tb.readOnly=true}}
window.cSend=e=>{e.preventDefault();const ks=Object.keys(C).filter(k=>C[k]>0);if(!ks.length)return false;let t=0;
 const ty=tyv();
 if(ty==='داخل المطعم'){
  const items=ks.map(k=>{t+=C[k]*IT[k].p;return {n:IT[k].n,q:C[k],p:IT[k].p}});
  if(!API){$('cerr').textContent='هذه معاينة فقط، الطلب يعمل في الموقع المنشور';return false}
  const b=$('csb');b.disabled=true;b.textContent='جارِ الإرسال…';
  const body={action:'order',slug:SLUG,table:$('ctb').value.trim(),items,total:t,note:$('cno').value.trim()};
  (async()=>{try{const r=API==='demo'?await window.parent.api(body):await (await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)})).json();
   if(!r.ok)throw new Error(r.error||'');
   Object.keys(C).forEach(k=>delete C[k]);cDraw();$('cno').value='';
   $('cokt').textContent='رقم طلبك #'+r.no+' · طاولة '+body.table+'. سيصلك طلبك قريباً.';$('cbody').style.display='none';$('cok').style.display='';
  }catch(x){$('cerr').textContent=x.message||'تعذر إرسال الطلب، حاول مرة أخرى'}finally{b.disabled=false;cTy()}})();
  return false}
 const lines=ks.map((k,i)=>{const s=C[k]*IT[k].p;t+=s;return (i+1)+') '+IT[k].n+' × '+C[k]+(s?' = '+F(s):'')});
 let m='طلب جديد من الموقع\\n\\n'+lines.join('\\n')+(t?'\\n\\nالمجموع: '+F(t):'')+'\\n\\nنوع الطلب: '+ty+'\\nالاسم: '+$('cnm').value+'\\nالهاتف: '+$('cph').value;
 if(ty==='توصيل')m+='\\nالعنوان: '+$('cad').value;if($('cno').value)m+='\\nملاحظات: '+$('cno').value;
 ls('ns_nm',$('cnm').value);ls('ns_ph',$('cph').value);ls('ns_ad',$('cad').value);
 const u='https://wa.me/'+W+'?text='+encodeURIComponent(m);const w=window.open(u,'_blank');if(!w)location.href=u;return false};
window.lbx=s=>{document.getElementById('lbi').src=s;document.getElementById('lb').classList.add('on')};
window.pick=(c,b)=>{b.parentNode.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('.mcat').forEach(m=>m.style.display=c==='all'||m.dataset.c===c?'':'none');if(b.closest('.cats'))document.getElementById('menu').scrollIntoView({behavior:'smooth'})};
window.srch=v=>{v=v.trim().toLowerCase();const r=$('sres');if(!r)return;
 if(!v){r.classList.remove('on');return}
 const m=IT.map((x,k)=>[x,k]).filter(([x])=>x.s.includes(v)).slice(0,8);
 r.innerHTML=m.length?m.map(([x,k])=>'<div class="sr1"><button type="button" class="srn" onclick="goIt('+k+')"><b></b><small>'+(x.p?F(x.p):'')+'</small></button>'+($('cartb')?'<button type="button" class="add" onclick="cAdd('+k+')" aria-label="أضف">+</button>':'')+'</div>').join(''):'<div class="sre">لا توجد نتائج</div>';
 r.querySelectorAll('.srn b').forEach((b,i)=>b.textContent=m[i][0].n);r.classList.add('on')};
window.goIt=k=>{const e=$('it'+k);$('sres').classList.remove('on');if(!e)return;document.querySelectorAll('.mcat').forEach(c=>c.style.display='');e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('hl');void e.offsetWidth;e.classList.add('hl')};
document.addEventListener('click',e=>{if(!e.target.closest('.srw')){const r=$('sres');if(r)r.classList.remove('on')}});
window.bk=e=>{e.preventDefault();const g=id=>document.getElementById(id).value;const m='مرحباً، أريد حجز طاولة\\nالاسم: '+g('bn')+'\\nالتاريخ: '+g('bd')+'\\nالوقت: '+g('bt')+'\\nعدد الأشخاص: '+g('bg');const u='https://wa.me/'+W+'?text='+encodeURIComponent(m);const w=window.open(u,'_blank');if(!w)location.href=u;return false};
const bd=document.getElementById('bd');if(bd){const t=new Date();bd.min=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
document.querySelectorAll('.links a').forEach(a=>a.onclick=()=>document.getElementById('links').classList.remove('on'));
const els=document.querySelectorAll('.rv');if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>io.observe(e))}setTimeout(()=>els.forEach(e=>e.classList.add('in')),2500);
}<\/script>`;

    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)}${d.slogan ? ' | ' + esc(String(d.slogan).split('\n')[0]) : ''}</title>
<meta name="description" content="${esc(String(d.about || d.slogan || '').slice(0, 160))}">
<meta property="og:title" content="${esc(name)}">${cover ? `<meta property="og:image" content="${esc(cover)}">` : ''}
${logo ? `<link rel="icon" href="${esc(logo)}">` : ''}<meta name="theme-color" content="${a}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800${t.font ? '&family=' + t.font : ''}&display=swap" rel="stylesheet">
<style>${BASE}${t.css}:root{--a:${a};--on:${on}}</style></head>
<body class="${t.id}">${header}${t.hero(c)}${feats}${about}${sigS}${promo}${menu}${book}${galS}${contact}${footer}${fwa}${cart}${tab}${script}</body></html>`;
  }
  function contrast(hex) {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#1a1206' : '#ffffff';
  }

  const IMG = {
    noir: { cover: 'img/r-hero1.jpg', inside: 'img/r-inside1.jpg' },
    garden: { cover: 'img/r-hero2.jpg', inside: 'img/r-inside2.jpg' },
    app: { cover: 'img/r-hero1.jpg', inside: 'img/r-inside2.jpg' }
  };
  function sample(tplId) {
    const im = IMG[tplId] || IMG.noir;
    return {
      name: 'مطعم الريحانة', kind: 'مطعم', aboutKicker: 'قصتنا', aboutTitle: 'مكان يجمع الطعم الطيب والأجواء الجميلة', tagline: 'مطبخ عصري · أجواء راقية',
      slogan: 'أطباق مميزة تُحضَّر بحب، في أجواء دافئة تجمعك مع من تحب',
      about: 'نقدم تجربة طعام مختلفة تجمع بين النكهات الشرقية والعالمية، بمكونات طازجة يومياً وفريق طهاة محترف، في مكان مريح يناسب العائلات والأصدقاء.',
      cover: im.cover, inside: im.inside,
      whatsapp: '07700000000', phone: '07700000000', address: 'بغداد - الكرادة، شارع 62', hours: 'يومياً من 12 ظهراً حتى 12 ليلاً',
      offer: 'خصم 20% على كل الطلبات يوم الجمعة',
      booking: true, delivery: true, instagram: '', facebook: '',
      menu: [
        { cat: 'الأطباق الرئيسية', items: [
          { name: 'ستيك لحم مشوي', desc: 'قطعة لحم طرية مع صوص الفطر والخضار', price: '25000', img: 'img/r-steak.jpg', star: true },
          { name: 'سلمون مشوي', desc: 'سلمون طازج مع الأعشاب والليمون', price: '22000', img: 'img/r-salmon.jpg', star: true },
          { name: 'ريزوتو الروبيان', desc: 'أرز كريمي مع روبيان مشوي', price: '24000', img: 'img/r-lobster.jpg', star: true },
          { name: 'ريب آي مشوي', desc: 'مع زبدة الثوم والأعشاب', price: '27000', img: 'img/r-ribeye.jpg' }
        ] },
        { cat: 'المعكرونة والشوربات', items: [
          { name: 'باستا ألفريدو', desc: 'فيتوتشيني بصوص الكريمة والجبن', price: '14000', img: 'img/r-alfredo.jpg' },
          { name: 'سباغيتي بالطماطم', desc: 'صوص طماطم طازج وريحان', price: '12000', img: 'img/r-pasta.jpg' },
          { name: 'شوربة اليوم', desc: 'تُحضّر طازجة كل يوم', price: '6000', img: 'img/r-soup.jpg' }
        ] },
        { cat: 'السلطات', items: [
          { name: 'سلطة يونانية', desc: 'خضار طازجة مع جبنة الفيتا والزيتون', price: '8000', img: 'img/r-salad.jpg' },
          { name: 'وعاء الكينوا', desc: 'كينوا مع أفوكادو وخضار', price: '10000', img: 'img/r-bowl.jpg' }
        ] },
        { cat: 'الحلويات', items: [
          { name: 'كيكة الشوكولاتة الذائبة', desc: 'تقدم دافئة مع آيس كريم', price: '7000', img: tplId === 'garden' ? 'img/r-cake.jpg' : 'img/r-lava.jpg', star: true },
          { name: 'لافا مع الفراولة', desc: 'شوكولاتة غنية وفراولة طازجة', price: '7500', img: 'img/r-dessert.jpg' }
        ] }
      ],
      gallery: []
    };
  }

  window.RestaurantTemplates = { TPL, build, sample };
})();
