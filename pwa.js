// ===== واجهة تثبيت التطبيق (مشتركة بين منشئ المواقع ومواقع الزبائن) =====
function appParts(d, tpl, slug) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const all = Object.assign({}, SiteTemplates.TPL, (window.RestaurantTemplates || {}).TPL);
  const color = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : ((all[tpl] || {}).accent || '#111111');
  const name = d.name || 'موقعي';
  const abs = u => u ? new URL(u, location.href).href : '';
  const icon = abs(d.appIcon || d.logo);
  const start = location.origin + location.pathname + location.search;
  const man = {
    name, short_name: name.length > 14 ? name.slice(0, 14) : name, id: start, start_url: start,
    scope: location.origin + location.pathname, display: 'standalone', orientation: 'portrait',
    background_color: '#ffffff', theme_color: color, lang: 'ar', dir: 'rtl',
    icons: icon ? [{ src: icon, sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: icon, sizes: '192x192', type: 'image/png', purpose: 'any' }] : []
  };
  const head = `<link rel="manifest" href="data:application/manifest+json,${encodeURIComponent(JSON.stringify(man))}">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="${esc(name)}">
${icon ? `<link rel="apple-touch-icon" href="${esc(icon)}">` : ''}
<style>#nsi{position:fixed;left:50%;transform:translateX(-50%);bottom:92px;z-index:95;display:none;align-items:center;gap:10px;background:#fff;color:#16211c;padding:10px 12px 10px 10px;border-radius:18px;box-shadow:0 18px 40px -12px rgba(0,0,0,.45);width:min(420px,calc(100% - 24px));font-family:inherit}
#nsi.on{display:flex}#nsi img{width:44px;height:44px;border-radius:12px;object-fit:cover;flex:none}
#nsi .t{flex:1;font-size:.92rem;line-height:1.5}#nsi .t b{display:block;font-size:1rem}
#nsi .go{background:${color};color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;cursor:pointer;font:inherit;font-weight:800}
#nsi .x{background:none;border:0;font-size:1.2rem;cursor:pointer;color:#888;padding:4px 6px}
#nsm{position:fixed;inset:0;z-index:99;display:none;background:rgba(0,0,0,.6);align-items:flex-end;justify-content:center;font-family:inherit}
#nsm.on{display:flex}
#nsm .bx{background:#fff;color:#16211c;width:min(440px,100%);border-radius:26px 26px 0 0;padding:20px 18px 96px;max-height:92vh;overflow-y:auto;animation:nsu .3s ease}
@keyframes nsu{from{transform:translateY(100%)}}
#nsm .hd{display:flex;align-items:center;gap:12px;margin-bottom:16px}
#nsm .hd img{width:56px;height:56px;border-radius:14px;object-fit:cover}
#nsm .hd b{font-size:1.15rem;display:block}#nsm .hd small{color:#6b7280}
#nsm .st{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:16px;background:#f4f5f7;margin-bottom:8px;font-size:.98rem;line-height:1.5}
#nsm .st .n{width:30px;height:30px;border-radius:50%;background:${color};color:#fff;display:grid;place-items:center;font-weight:800;flex:none}
#nsm .st .ic{width:42px;height:42px;border-radius:10px;background:#fff;display:grid;place-items:center;color:#007aff;flex:none;box-shadow:0 2px 6px rgba(0,0,0,.08)}
#nsm .st b{color:#111}
#nsm .ok{width:100%;margin-top:8px;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;background:#16211c;color:#fff;cursor:pointer}
#nsm .ar{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);color:${color};animation:nsb 1s infinite}
#nsm .ar span{display:block;text-align:center;font-weight:800;font-size:.85rem;margin-bottom:2px}
#nsm.top .ar{color:#fff;bottom:auto;top:6px;left:8px;right:auto;transform:rotate(180deg);animation:nst 1s infinite}#nsm.top .ar span{transform:rotate(180deg)}#nsm.top .bx{padding-bottom:24px}
@keyframes nst{50%{transform:rotate(180deg) translateY(10px)}}
@keyframes nsb{50%{transform:translate(-50%,10px)}}
@media (min-width:768px){#nsm .ar{color:#fff;bottom:auto;top:10px;left:auto;right:90px;transform:rotate(180deg)}#nsm .ar span{transform:rotate(180deg)}@keyframes nsb{50%{transform:rotate(180deg) translateY(10px)}}}</style>`;
  const ui = `<div id="nsi">${icon ? `<img src="${esc(icon)}" alt="">` : ''}<div class="t"><b>ثبّت تطبيق ${esc(name)}</b><span id="nsit">${esc(d.sub || 'للطلب بسرعة من شاشة جوالك')}</span></div><button class="go" id="nsig" type="button">تثبيت</button><button class="x" id="nsix" type="button" aria-label="إغلاق">✕</button></div>
<div id="nsm"><div class="bx">
<div class="hd">${icon ? `<img src="${esc(icon)}" alt="">` : ''}<div><b>ثبّت تطبيق ${esc(name)}</b><small>4 خطوات سريعة على الآيفون</small></div></div>
<div id="nss"><div class="st"><span class="n">1</span><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"><path d="M5 7h14M5 12h14M8 17h11"/></svg></span><span>اضغط زر <b>القائمة ☰</b> في شريط العنوان أسفل الشاشة</span></div>
<div class="st"><span class="n">2</span><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M8 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/></svg></span><span>اختر <b>مشاركة</b></span></div>
<div class="st"><span class="n">3</span><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg></span><span>اختر <b>إضافة إلى الصفحة الرئيسية</b></span></div>
<div class="st"><span class="n">4</span><span class="ic" style="width:auto;padding:0 12px;background:#0a84ff;color:#fff;border-radius:99px;font-weight:800;font-size:.9rem;height:34px">إضافة</span><span>اضغط <b>إضافة</b> في الأعلى</span></div>
<p style="font-size:.8rem;color:#6b7280;margin:4px 2px 0">في إصدارات iOS الأقدم: زر المشاركة <span style="display:inline-block;vertical-align:middle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M8 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/></svg></span> موجود مباشرة في أسفل الشاشة.</p>
</div><div id="nsc" style="display:none"><div class="st"><span class="n">1</span><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M8 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/></svg></span><span>اضغط زر <b>المشاركة</b> في شريط العنوان أعلى الشاشة</span></div>
<div class="st"><span class="n">2</span><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg></span><span>اختر <b>إضافة إلى الصفحة الرئيسية</b></span></div>
<div class="st"><span class="n">3</span><span class="ic" style="width:auto;padding:0 12px;background:#0a84ff;color:#fff;border-radius:99px;font-weight:800;font-size:.9rem;height:34px">إضافة</span><span>اضغط <b>إضافة</b></span></div>
<p style="font-size:.8rem;color:#6b7280;margin:4px 2px 0">إذا لم تجد زر المشاركة: اضغط زر <b>⋯</b> ثم <b>مشاركة</b>.</p></div>
<button class="ok" id="nsmok" type="button">فهمت</button>
</div><div class="ar" id="nsar"><span id="nsarl">زر القائمة ☰</span><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"/><path d="m5 13 7 7 7-7"/></svg></div></div>
<script>{
const K='nsi_${slug}',bar=document.getElementById('nsi');let ev=null;
const off=()=>false;
const sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone||!(matchMedia('(pointer: coarse)').matches||matchMedia('(max-width: 900px)').matches);
if('serviceWorker' in navigator)navigator.serviceWorker.register('${DEMO ? 'sw.js' : '/sw.js'}').catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;if(!sa&&!off())bar.classList.add('on')});
const ua=navigator.userAgent,inapp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Snapchat|Line\\//i.test(ua);
const ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const m=document.getElementById('nsm'),g=document.getElementById('nsig'),t=document.getElementById('nsit');
if(!sa&&!off()&&inapp){t.textContent='افتح الموقع في المتصفح: اضغط ⋯ ثم «فتح في المتصفح»';g.style.display='none';setTimeout(()=>bar.classList.add('on'),2500)}
else if(!sa&&!off()&&ios){t.textContent='أيقونة على شاشتك بخطوات سريعة';g.textContent='كيف؟';setTimeout(()=>bar.classList.add('on'),2500)}
const crios=/CriOS|EdgiOS|FxiOS/i.test(ua);if(crios){document.getElementById('nss').style.display='none';document.getElementById('nsc').style.display='';m.classList.add('top');document.getElementById('nsarl').textContent='زر المشاركة';m.querySelector('small').textContent='3 خطوات سريعة';}
g.onclick=async()=>{if(ios&&!ev){m.classList.add('on');return}if(!ev)return;ev.prompt();await ev.userChoice;ev=null;bar.classList.remove('on')};
document.getElementById('nsmok').onclick=()=>{m.classList.remove('on');bar.classList.remove('on')};
m.onclick=e=>{if(e.target===m)m.classList.remove('on')};
document.getElementById('nsix').onclick=()=>bar.classList.remove('on');
addEventListener('appinstalled',()=>bar.classList.remove('on'));
}<\/script>`;
  return { head, ui };
}
