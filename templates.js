// ===== قوالب مواقع الشركات والمحلات =====
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl = s => esc(s).replace(/\n/g, '<br>');
  function waNum(n) {
    let d = String(n || '').replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '964' + d.slice(1);
    return d;
  }
  function url(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^(https?:\/\/|data:image\/|img\/)/i.test(u)) return u;
    if (/^[\w.-]+\.[a-z]{2,}/i.test(u)) return 'https://' + u;
    return '';
  }
  function social(u, base) {
    u = String(u || '').trim().replace(/^@/, '');
    if (!u) return '';
    return url(u) || base + u;
  }

  const P = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/>',
    tt: '<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c0 3 2 5 5 5"/>',
    wa: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'
  };
  const ic = (n, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

  const BASE = `
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{font-family:'Tajawal',system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}
.wrap{width:min(1120px,92%);margin-inline:auto}
section{padding:80px 0}
.eyebrow{display:inline-block;font-size:.85rem;font-weight:700;color:var(--a);letter-spacing:.5px;margin-bottom:8px}
h2.title{font-size:clamp(1.6rem,4vw,2.3rem);font-weight:800;line-height:1.3;margin-bottom:14px}
.lead{font-size:1.08rem;opacity:.85;max-width:720px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:999px;font-weight:700;font-size:1rem;transition:.2s;cursor:pointer;border:2px solid transparent}
.btn-a{background:var(--a);color:#fff}.btn-a:hover{filter:brightness(1.08);transform:translateY(-2px)}
.btn-o{border-color:currentColor}.btn-o:hover{background:rgba(127,127,127,.12)}
.nav{position:sticky;top:0;z-index:50;backdrop-filter:blur(12px)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:70px;gap:16px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.2rem}
.lgc{width:50px;height:50px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.lgc img{width:100%;height:100%;object-fit:cover}
.lgc.fit img{width:72%;height:72%;object-fit:contain}
.links{display:flex;gap:26px;font-weight:500}.links a{opacity:.85}.links a:hover{opacity:1;color:var(--a)}
.menu-btn{display:none;background:none;border:0;color:inherit;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:22px;margin-top:38px}
.card{border-radius:18px;overflow:hidden;transition:.25s}
.card:hover{transform:translateY(-5px)}
.card .ph{aspect-ratio:16/10;object-fit:cover;width:100%}
.card .body{padding:22px}
.card h3{font-size:1.2rem;margin-bottom:6px}
.card p{opacity:.8;font-size:.97rem}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:34px}
.gal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;cursor:zoom-in;transition:.25s}
.gal img:hover{transform:scale(1.02)}
.contact{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin-top:34px}
.ci{display:flex;gap:14px;align-items:flex-start;padding:20px;border-radius:16px}
.ci .i{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--a);color:#fff}
.ci b{display:block;font-size:.85rem;opacity:.7;font-weight:500}.ci span{font-weight:700;word-break:break-word}
.soc{display:flex;gap:12px;justify-content:center;margin-top:16px}
.soc a{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(127,127,127,.35)}
.soc a:hover{background:var(--a);color:#fff;border-color:var(--a)}
footer{padding:40px 0;text-align:center;font-size:.92rem}
footer .made{opacity:.55;font-size:.8rem;margin-top:10px}
.fwa{position:fixed;bottom:20px;left:20px;z-index:60;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px rgba(37,211,102,.45)}
.fwa svg{width:28px;height:28px}
.lb{position:fixed;inset:0;background:rgba(0,0,0,.88);display:none;place-items:center;z-index:99;padding:20px}
.lb.on{display:grid}.lb img{max-height:90vh;border-radius:10px}
.reveal{opacity:0;transform:translateY(24px);transition:.7s ease}.reveal.in{opacity:1;transform:none}
.map{margin-top:22px;border-radius:16px;overflow:hidden;display:block;text-align:center;padding:14px;font-weight:700}
@media(min-width:1440px){body{zoom:1.12}}@media(min-width:1650px){body{zoom:1.25}}@media(min-width:1900px){body{zoom:1.4}}@media(min-width:2300px){body{zoom:1.6}}
@media(max-width:760px){
 section{padding:60px 0}
 .links{position:absolute;top:70px;inset-inline:0;flex-direction:column;gap:0;display:none;padding:8px 0}
 .links.on{display:flex}.links a{padding:12px 6%}
 .menu-btn{display:block}
}`;

  // ---------- القالب 1: فخم داكن ----------
  const luxe = {
    id: 'luxe', name: 'فخم داكن', accent: '#d4a64a',
    css: `
body.luxe{background:#0c111d;color:#e9ecf2}
.luxe .nav{background:rgba(12,17,29,.8);border-bottom:1px solid rgba(255,255,255,.07)}
.luxe .links{background:inherit}
@media(max-width:760px){.luxe .links{background:#0c111d}}
.luxe .hero{position:relative;min-height:88vh;display:grid;place-items:center;text-align:center;padding:100px 0;overflow:hidden}
.luxe .hero .bg{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.05)}
.luxe .hero .bg.none{background:radial-gradient(circle at 70% 20%,color-mix(in srgb,var(--a) 35%,transparent),transparent 55%),radial-gradient(circle at 15% 85%,color-mix(in srgb,var(--a) 20%,transparent),transparent 50%),#0c111d}
.luxe .hero::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,17,29,.55),rgba(12,17,29,.92))}
.luxe .hero .in{position:relative;z-index:2}
.luxe .hero .hl{width:96px;height:96px;object-fit:contain;margin:0 auto 22px;border-radius:22px;background:rgba(255,255,255,.06);padding:8px}
.luxe .hero h1{font-size:clamp(2.2rem,7vw,4.2rem);font-weight:800;line-height:1.2;margin-bottom:14px}
.luxe .hero h1 em{font-style:normal;color:var(--a)}
.luxe .hero p{font-size:1.2rem;opacity:.85;max-width:640px;margin:0 auto 32px}
.luxe .hero .btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.luxe .line{width:70px;height:3px;background:var(--a);margin:18px auto 0;border-radius:3px}
.luxe .about{text-align:center}.luxe .about .lead{margin:0 auto}
.luxe .srv{background:#111829}
.luxe .srv .head{text-align:center}
.luxe .card{background:#162036;border:1px solid rgba(255,255,255,.06)}
.luxe .card:hover{border-color:var(--a)}
.luxe .card .num{color:var(--a);font-weight:800;font-size:1.6rem;margin-bottom:6px}
.luxe .galw .head,.luxe .ct .head{text-align:center}
.luxe .ci{background:#162036;border:1px solid rgba(255,255,255,.06)}
.luxe .ci .i{color:#0c111d}
.luxe .btn-a{color:#0c111d}
.luxe .map{background:#162036;color:var(--a)}
.luxe footer{border-top:1px solid rgba(255,255,255,.07);background:#090d16}`,
    hero: c => `
<header class="hero" id="home">
  <div class="bg ${c.cover ? '' : 'none'}" ${c.cover ? `style="background-image:url('${esc(c.cover)}')"` : ''}></div>
  <div class="in wrap">
    ${c.logo ? `<img class="hl" src="${esc(c.logo)}" alt="">` : ''}
    <h1>${c.nameHtml}</h1>
    ${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
    <div class="btns">${c.waBtn}${c.svBtn}</div>
  </div>
</header>`
  };

  // ---------- القالب 2: نظيف فاتح ----------
  const clean = {
    id: 'clean', name: 'نظيف فاتح', accent: '#1f6feb',
    css: `
body.clean{background:#fff;color:#1b2433}
.clean .nav{background:rgba(255,255,255,.88);box-shadow:0 1px 0 #edf0f5}
@media(max-width:760px){.clean .links{background:#fff;box-shadow:0 10px 20px rgba(0,0,0,.06)}}
.clean .hero{padding:70px 0 90px;background:linear-gradient(180deg,color-mix(in srgb,var(--a) 7%,#fff),#fff)}
.clean .hero .wrap{display:grid;grid-template-columns:1.05fr 1fr;gap:50px;align-items:center}
.clean .hero .badge{display:inline-flex;align-items:center;gap:6px;background:color-mix(in srgb,var(--a) 12%,#fff);color:var(--a);padding:6px 14px;border-radius:999px;font-weight:700;font-size:.9rem;margin-bottom:18px}
.clean .hero h1{font-size:clamp(2rem,5.5vw,3.5rem);font-weight:800;line-height:1.25;margin-bottom:16px}
.clean .hero h1 em{font-style:normal;color:var(--a)}
.clean .hero p{font-size:1.15rem;color:#56627a;margin-bottom:30px}
.clean .hero .btns{display:flex;gap:12px;flex-wrap:wrap}
.clean .hero .btn-o{color:var(--a)}
.clean .hero .pic{position:relative}
.clean .hero .pic img,.clean .hero .pic .ph0{width:100%;aspect-ratio:4/3.4;object-fit:cover;border-radius:28px;box-shadow:0 30px 60px -20px rgba(20,40,80,.3)}
.clean .hero .pic .ph0{display:grid;place-items:center;background:linear-gradient(135deg,var(--a),color-mix(in srgb,var(--a) 50%,#000));color:#fff}
.clean .hero .pic .ph0 img{width:45%;height:auto;aspect-ratio:auto;box-shadow:none;background:none;object-fit:contain}
.clean .hero .pic .ph0 span{font-size:3rem;font-weight:800}
.clean .hero .pic::before{content:'';position:absolute;inset:-14px -14px 14px 14px;border:2px dashed color-mix(in srgb,var(--a) 40%,#fff);border-radius:32px;z-index:-1}
.clean .about .wrap{display:grid;grid-template-columns:1fr 1.4fr;gap:40px;align-items:start}
.clean .srv{background:#f6f8fb}
.clean .card{background:#fff;box-shadow:0 2px 0 #e9edf3,0 12px 30px -18px rgba(20,40,80,.25)}
.clean .card .ico{width:48px;height:48px;border-radius:14px;background:color-mix(in srgb,var(--a) 12%,#fff);color:var(--a);display:grid;place-items:center;margin-bottom:14px}
.clean .ci{background:#f6f8fb}
.clean .map{background:color-mix(in srgb,var(--a) 10%,#fff);color:var(--a)}
.clean footer{background:#0f1724;color:#c9d1de}
@media(max-width:860px){.clean .hero .wrap,.clean .about .wrap{grid-template-columns:1fr}.clean .hero .pic{order:-1}}`,
    hero: c => `
<header class="hero" id="home">
  <div class="wrap">
    <div>
      <span class="badge">${ic('star', 16)} ${esc(c.d.name || '')}</span>
      <h1>${c.d.slogan ? nl(c.d.slogan) : c.nameHtml}</h1>
      ${c.d.about ? `<p>${esc(String(c.d.about).slice(0, 170))}${String(c.d.about).length > 170 ? '…' : ''}</p>` : ''}
      <div class="btns">${c.waBtn}${c.svBtn}</div>
    </div>
    <div class="pic">${c.cover ? `<img src="${esc(c.cover)}" alt="">` : `<div class="ph0">${c.logo ? `<img src="${esc(c.logo)}" alt="">` : `<span>${esc((c.d.name || '?').trim().charAt(0))}</span>`}</div>`}</div>
  </div>
</header>`
  };

  // ---------- القالب 3: حيوي جريء ----------
  const bold = {
    id: 'bold', name: 'حيوي جريء', accent: '#e8572a',
    css: `
body.bold{background:#fffaf4;color:#221a14}
.bold .nav{background:rgba(255,250,244,.9)}
@media(max-width:760px){.bold .links{background:#fffaf4}}
.bold .nav .btn{padding:9px 18px;font-size:.92rem}
.bold .hero{padding:30px 0 80px}
.bold .hero .box{position:relative;background:var(--a);color:#fff;border-radius:36px;padding:70px 6%;overflow:hidden;display:grid;grid-template-columns:1.2fr 1fr;gap:40px;align-items:center}
.bold .hero .box::before{content:'';position:absolute;width:420px;height:420px;border-radius:50%;background:rgba(255,255,255,.1);top:-160px;left:-120px}
.bold .hero .box::after{content:'';position:absolute;width:260px;height:260px;border-radius:50%;border:40px solid rgba(255,255,255,.08);bottom:-120px;right:30%}
.bold .hero .txt{position:relative;z-index:2}
.bold .hero h1{font-size:clamp(2.3rem,7vw,4.4rem);font-weight:800;line-height:1.1;margin-bottom:16px}
.bold .hero h1 em{font-style:normal;opacity:.85}
.bold .hero p{font-size:1.2rem;opacity:.92;margin-bottom:30px}
.bold .hero .btns{display:flex;gap:12px;flex-wrap:wrap}
.bold .hero .btn-a{background:#fff;color:var(--a)}
.bold .hero .btn-o{color:#fff}
.bold .hero .pic{position:relative;z-index:2}
.bold .hero .pic img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:28px;transform:rotate(-3deg);border:8px solid rgba(255,255,255,.9);box-shadow:0 30px 50px -20px rgba(0,0,0,.45)}
.bold .hero .pic .lg{width:70%;margin:auto;aspect-ratio:1;display:grid;place-items:center;background:#fff;border-radius:50%;padding:12%}
.bold .hero .pic .lg img{border:0;transform:none;box-shadow:none;border-radius:0;object-fit:contain}
.bold .hero .pic .lg span{font-size:4rem;font-weight:800;color:var(--a)}
.bold .about .wrap{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center}
.bold .about .big{font-size:clamp(4rem,12vw,8rem);font-weight:800;color:var(--a);line-height:1;opacity:.9}
.bold .srv{background:#221a14;color:#fff8f0}
.bold .card{background:#2f251d;position:relative}
.bold .card .num{position:absolute;top:14px;left:18px;font-size:2.6rem;font-weight:800;color:var(--a);opacity:.9;line-height:1}
.bold .card .body{padding-top:26px}
.bold .card .ph+.body{padding-top:22px}
.bold .gal img{border-radius:22px}
.bold .gal img:nth-child(3n+1){transform:rotate(-1.5deg)}.bold .gal img:nth-child(3n+2){transform:rotate(1.5deg)}
.bold .ci{background:#fff;border:2px solid #f1e6da}
.bold .map{background:var(--a);color:#fff}
.bold footer{background:var(--a);color:#fff}
.bold .soc a{border-color:rgba(255,255,255,.5)}
.bold .soc a:hover{background:#fff;color:var(--a)}
@media(max-width:860px){.bold .hero .box{grid-template-columns:1fr;padding:50px 7%;text-align:center}.bold .hero .btns{justify-content:center}.bold .about .wrap{grid-template-columns:1fr;text-align:center}}`,
    hero: c => `
<header class="hero" id="home"><div class="wrap"><div class="box">
  <div class="txt">
    <h1>${c.nameHtml}</h1>
    ${c.d.slogan ? `<p>${nl(c.d.slogan)}</p>` : ''}
    <div class="btns">${c.waBtn}${c.svBtn}</div>
  </div>
  <div class="pic">${c.cover ? `<img src="${esc(c.cover)}" alt="">` : `<div class="lg">${c.logo ? `<img src="${esc(c.logo)}" alt="">` : `<span>${esc((c.d.name || '?').trim().charAt(0))}</span>`}</div>`}</div>
</div></div></header>`
  };

  const TPL = { luxe, clean, bold };

  function buildDoc(d, tplId, opts = {}) {
    const RT = window.RestaurantTemplates;
    if (RT && RT.TPL[tplId]) return RT.build(d || {}, tplId, opts);
    d = d || {};
    const t = TPL[tplId] || luxe;
    const a = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : t.accent;
    const logo = url(d.logo), cover = url(d.cover);
    const sv = (d.services || []).filter(s => s && (s.title || s.desc));
    const gal = (d.gallery || []).map(url).filter(Boolean);
    const wa = waNum(d.whatsapp);
    const waMsg = encodeURIComponent('مرحباً، تواصلت معكم من موقعكم');
    const waLink = wa ? `https://wa.me/${wa}?text=${waMsg}` : '';
    const name = d.name || 'اسم شركتك';
    const words = name.trim().split(/\s+/);
    const nameHtml = words.length > 1 ? esc(words.slice(0, -1).join(' ')) + ' <em>' + esc(words[words.length - 1]) + '</em>' : esc(name);
    const tgt = opts.preview ? ' target="_blank" rel="noopener"' : ' target="_blank" rel="noopener"';

    const c = {
      d, logo, cover, nameHtml,
      waBtn: waLink ? `<a class="btn btn-a" href="${waLink}"${tgt}>${ic('wa', 18)} تواصل عبر واتساب</a>` : '',
      svBtn: sv.length ? `<a class="btn btn-o" href="#services">خدماتنا</a>` : (d.phone ? `<a class="btn btn-o" href="tel:${esc(d.phone)}">${ic('phone', 18)} اتصل بنا</a>` : '')
    };

    const nav = [
      d.about && ['#about', 'من نحن'],
      sv.length && ['#services', 'خدماتنا'],
      gal.length && ['#gallery', 'أعمالنا'],
      ['#contact', 'تواصل معنا']
    ].filter(Boolean);

    const header = `
<nav class="nav"><div class="wrap">
  <a class="logo" href="#home">${logo ? `<span class="lgc${d.logoFit === 'contain' ? ' fit' : ''}"><img src="${esc(logo)}" alt=""></span>` : ''}<span>${esc(name)}</span></a>
  <div class="links" id="links">${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
  ${t.id === 'bold' && waLink ? `<a class="btn btn-a" href="${waLink}"${tgt}>اطلب الآن</a>` : ''}
  <button class="menu-btn" aria-label="القائمة" onclick="document.getElementById('links').classList.toggle('on')">${ic('menu', 26)}</button>
</div></nav>`;

    const about = d.about ? (t.id === 'bold'
      ? `<section class="about" id="about"><div class="wrap reveal"><div class="big">${esc(name.trim().charAt(0))}</div><div><span class="eyebrow">من نحن</span><h2 class="title">${esc(d.aboutTitle || 'تعرّف على ' + name)}</h2><p class="lead">${nl(d.about)}</p></div></div></section>`
      : t.id === 'clean'
        ? `<section class="about" id="about"><div class="wrap reveal"><div><span class="eyebrow">من نحن</span><h2 class="title">${esc(d.aboutTitle || 'قصتنا وما نقدمه')}</h2></div><p class="lead">${nl(d.about)}</p></div></section>`
        : `<section class="about" id="about"><div class="wrap reveal"><span class="eyebrow">من نحن</span><h2 class="title">${esc(d.aboutTitle || name)}</h2><p class="lead">${nl(d.about)}</p><div class="line"></div></div></section>`)
      : '';

    const services = sv.length ? `
<section class="srv" id="services"><div class="wrap">
  <div class="head reveal"><span class="eyebrow">ماذا نقدم</span><h2 class="title">خدماتنا</h2></div>
  <div class="grid">${sv.map((s, i) => {
      const im = url(s.img);
      const num = String(i + 1).padStart(2, '0');
      return `<div class="card reveal">${im ? `<img class="ph" src="${esc(im)}" alt="" loading="lazy">` : ''}
      ${t.id === 'bold' && !im ? `<div class="num">${num}</div>` : ''}
      <div class="body">${t.id === 'luxe' && !im ? `<div class="num">${num}</div>` : ''}${t.id === 'clean' && !im ? `<div class="ico">${ic('star', 22)}</div>` : ''}
      <h3>${esc(s.title)}</h3>${s.desc ? `<p>${nl(s.desc)}</p>` : ''}</div></div>`;
    }).join('')}</div>
</div></section>` : '';

    const gallery = gal.length ? `
<section class="galw" id="gallery"><div class="wrap">
  <div class="head reveal"><span class="eyebrow">معرض الصور</span><h2 class="title">من أعمالنا</h2></div>
  <div class="gal">${gal.map(g => `<img src="${esc(g)}" alt="" loading="lazy" onclick="lbx(this.src)">`).join('')}</div>
</div></section>` : '';

    const items = [
      d.phone && ['phone', 'الهاتف', d.phone, 'tel:' + String(d.phone).replace(/[^\d+]/g, '')],
      wa && ['wa', 'واتساب', d.whatsapp, waLink],
      d.email && ['mail', 'البريد', d.email, 'mailto:' + d.email],
      d.address && ['pin', 'العنوان', d.address, url(d.mapUrl) || ''],
      d.hours && ['clock', 'أوقات العمل', d.hours, '']
    ].filter(Boolean);
    const soc = [
      ['fb', social(d.facebook, 'https://facebook.com/')],
      ['ig', social(d.instagram, 'https://instagram.com/')],
      ['tt', social(d.tiktok, 'https://tiktok.com/@')]
    ].filter(s => s[1]);

    const contact = `
<section class="ct" id="contact"><div class="wrap">
  <div class="head reveal"><span class="eyebrow">نسعد بتواصلك</span><h2 class="title">تواصل معنا</h2></div>
  <div class="contact">${items.map(it => {
      const inner = `<div class="i">${ic(it[0])}</div><div><b>${it[1]}</b><span dir="auto">${nl(it[2])}</span></div>`;
      return it[3] ? `<a class="ci reveal" href="${esc(it[3])}"${/^https/.test(it[3]) ? tgt : ''}>${inner}</a>` : `<div class="ci reveal">${inner}</div>`;
    }).join('')}</div>
  ${url(d.mapUrl) ? `<a class="map" href="${esc(url(d.mapUrl))}"${tgt}>${ic('pin', 18)} افتح موقعنا على الخريطة</a>` : ''}
</div></section>`;

    const footer = `
<footer><div class="wrap">
  <div><b>${esc(name)}</b></div>
  ${soc.length ? `<div class="soc">${soc.map(s => `<a href="${esc(s[1])}"${tgt} aria-label="${s[0]}">${ic(s[0])}</a>`).join('')}</div>` : ''}
  <div class="made">© ${new Date().getFullYear()} جميع الحقوق محفوظة · صُمم بواسطة Neron Sites</div>
</div></footer>`;

    const fwa = waLink ? `<a class="fwa" href="${waLink}"${tgt} aria-label="واتساب">${ic('wa')}</a>` : '';
    const script = `<div class="lb" id="lb" onclick="this.classList.remove('on')"><img id="lbi" alt=""></div>
<script>function lbx(s){document.getElementById('lbi').src=s;document.getElementById('lb').classList.add('on')}
document.querySelectorAll('.links a').forEach(a=>a.onclick=()=>document.getElementById('links').classList.remove('on'));
(function(){var els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)});setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},2500)})();<\/script>`;

    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)}${d.slogan ? ' | ' + esc(String(d.slogan).split('\n')[0]) : ''}</title>
<meta name="description" content="${esc(String(d.about || d.slogan || '').slice(0, 160))}">
<meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(String(d.slogan || d.about || '').slice(0, 160))}">
${cover || logo ? `<meta property="og:image" content="${esc(cover || logo)}">` : ''}
${logo ? `<link rel="icon" href="${esc(logo)}">` : ''}
<meta name="theme-color" content="${a}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>${BASE}${t.css}:root{--a:${a}}</style></head>
<body class="${t.id}">${header}${t.hero(c)}${about}${services}${gallery}${contact}${footer}${fwa}${script}</body></html>`;
  }

  const SAMPLE = {
    name: 'شركة النور للطاقة',
    slogan: 'حلول طاقة شمسية متكاملة لبيتك ومشروعك',
    about: 'نقدم منذ سنوات تصميم وتركيب منظومات الطاقة الشمسية للمنازل والمحلات والمشاريع، مع ضمان وصيانة دورية وفريق فني محترف.',
    phone: '07700000000', whatsapp: '07700000000', address: 'بغداد - المنصور، شارع 14 رمضان', hours: 'السبت - الخميس، 9 صباحاً - 9 مساءً',
    services: [
      { title: 'تركيب المنظومات', desc: 'تصميم وتركيب منظومات بجميع القدرات.' },
      { title: 'الصيانة الدورية', desc: 'فحص وتنظيف الألواح والبطاريات.' },
      { title: 'استشارات مجانية', desc: 'نحسب احتياجك ونقترح الأنسب لك.' }
    ],
    facebook: 'neronpower', instagram: 'neronpower'
  };

  Object.values(TPL).forEach(t => t.type = 'company');
  window.SiteTemplates = { TPL, buildDoc, SAMPLE, waNum, h: { esc, nl, url, social, waNum, ic, P, BASE } };
})();
