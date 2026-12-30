// ===== إعدادات منشئ المواقع =====
// ضع هنا رابط Apps Script بعد النشر (Deploy > Web app). ما دام فارغاً يعمل الموقع بوضع التجربة.
const API_URL = 'https://script.google.com/macros/s/AKfycbyty9fyo8rqKkYAKvea41yC7uol8ihfjj1IaZib-QgXNDu3K9F8OZIVwuMV5kUEOew/exec';

// العنوان الذي تظهر عليه مواقع الزبائن (بدون / في النهاية)
const SITE_DOMAIN = 'https://site.neronpower.com';

// رقم واتساب للمبيعات
const SALES_WHATSAPP = '9647780647277';

const DEMO = !/^https:\/\/script\.google\.com\//.test(API_URL);

function siteUrl(slug) {
  if (DEMO) return new URL('site.html?s=' + encodeURIComponent(slug), location.href).href;
  return SITE_DOMAIN + '/' + slug;
}

async function api(body) {
  if (DEMO) return demoApi(body);
  const r = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body)
  });
  return r.json();
}

// ===== وضع التجربة (بدون Google Sheet) =====
// كلمة سر الزبون التجريبية: DEMO — الوكيل: demo / demo — المدير: admin
const _mem = {};
function _get(k, d) { try { const v = localStorage.getItem('ns_' + k); return v ? JSON.parse(v) : d; } catch (e) { return _mem[k] ?? d; } }
function _set(k, v) { _mem[k] = v; try { localStorage.setItem('ns_' + k, JSON.stringify(v)); } catch (e) {} }

async function demoApi(p) {
  await new Promise(r => setTimeout(r, 300));
  const pw = _get('passwords', [{ password: 'DEMO', agent: 'demo', buyer: 'زبون تجريبي', created: new Date().toISOString(), slug: '', status: 'active', app: true, dine: true }]);
  const sites = _get('sites', {});
  const agents = _get('agents', [{ agent: 'demo', agentPass: 'demo', active: true }]);
  const find = x => pw.find(r => r.password.toUpperCase() === String(x || '').trim().toUpperCase());
  switch (p.action) {
    case 'login': {
      const r = find(p.password);
      if (!r) return { ok: false, error: 'كلمة السر غير صحيحة' };
      if (r.status === 'stopped') return { ok: false, error: 'كلمة السر موقوفة' };
      return { ok: true, buyer: r.buyer, app: !!r.app, dine: !!r.dine, site: r.slug && sites[r.slug] ? { slug: r.slug, ...sites[r.slug] } : null };
    }
    case 'checkSlug': {
      const s = String(p.slug || '');
      const r = find(p.password);
      return { ok: true, free: !sites[s] || (r && r.slug === s) };
    }
    case 'save': {
      const r = find(p.password);
      if (!r) return { ok: false, error: 'كلمة السر غير صالحة' };
      if (r.slug && r.slug !== p.slug) return { ok: false, error: 'كلمة السر مربوطة بالرابط ' + r.slug };
      if (sites[p.slug] && r.slug !== p.slug) return { ok: false, error: 'هذا الرابط محجوز، اختر اسماً آخر' };
      sites[p.slug] = { type: p.type, template: p.template, data: p.data };
      r.slug = p.slug; _set('sites', sites); _set('passwords', pw);
      return { ok: true, slug: p.slug, data: p.data };
    }
    case 'get': {
      const s = sites[p.slug];
      const o = s && pw.find(r => r.slug === p.slug);
      return s ? { ok: true, ...s, app: !!(o && o.app), dine: !!(o && o.dine) } : { ok: false, error: 'not found' };
    }
    case 'agentLogin': {
      const a = agents.find(x => x.agent === p.agent && x.agentPass === p.pass);
      if (!a) return { ok: false, error: 'بيانات الوكيل غير صحيحة' };
      if (!a.active) return { ok: false, error: 'حسابك موقوف' };
      return { ok: true, sales: pw.filter(r => r.agent === p.agent) };
    }
    case 'createPass': {
      let agent = p.asAgent || 'admin';
      if (p.adminPass !== 'admin') {
        const a = agents.find(x => x.agent === p.agent && x.agentPass === p.pass && x.active);
        if (!a) return { ok: false, error: 'غير مسموح' };
        agent = a.agent;
      }
      const np = 'S-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      pw.push({ password: np, agent, buyer: p.buyer, created: new Date().toISOString(), slug: '', status: 'active' });
      _set('passwords', pw);
      return { ok: true, password: np };
    }
    case 'admin':
      if (p.adminPass !== 'admin') return { ok: false, error: 'كلمة سر المدير غير صحيحة' };
      return { ok: true, agents, passwords: pw };
    case 'addAgent':
      if (p.adminPass !== 'admin') return { ok: false, error: 'غير مسموح' };
      if (agents.find(a => a.agent === p.agent)) return { ok: false, error: 'الوكيل موجود' };
      agents.push({ agent: p.agent, agentPass: p.agentPass, active: true }); _set('agents', agents);
      return { ok: true };
    case 'toggleAgent': {
      const a = agents.find(x => x.agent === p.agent); if (a) a.active = !a.active; _set('agents', agents);
      return { ok: true };
    }
    case 'toggleDine': {
      const r = find(p.password); if (r) r.dine = !r.dine; _set('passwords', pw);
      return { ok: true };
    }
    case 'order': {
      const o = pw.find(r => r.slug === p.slug);
      if (!o || !o.dine) return { ok: false, error: 'الطلب من الطاولة غير متاح حالياً' };
      if (!String(p.table || '').trim()) return { ok: false, error: 'اكتب رقم الطاولة' };
      const orders = _get('orders', []);
      const no = orders.filter(x => x.slug === p.slug).length + 1;
      orders.push({ id: Math.random().toString(36).slice(2, 10), slug: p.slug, no, table: p.table, items: p.items, total: p.total, note: p.note, status: 'new', created: Date.now() });
      _set('orders', orders);
      return { ok: true, no };
    }
    case 'orders': {
      const r = find(p.password);
      if (!r || !r.slug) return { ok: false, error: 'كلمة السر غير صحيحة' };
      if (!r.dine) return { ok: false, error: 'ميزة الطلب من الطاولة غير مفعّلة' };
      const s2 = sites[r.slug];
      return { ok: true, slug: r.slug, name: (s2 && s2.data && s2.data.name) || r.slug, orders: _get('orders', []).filter(x => x.slug === r.slug), now: Date.now() };
    }
    case 'ordersDay':
    case 'clearOrders': {
      const r = find(p.password); if (!r || !r.slug) return { ok: false, error: 'كلمة السر غير صحيحة' };
      const dk = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
      const all = _get('orders', []), mine = o => o.slug === r.slug && dk(o.created) === p.day;
      if (p.action === 'ordersDay') return { ok: true, day: p.day, orders: all.filter(mine) };
      _set('orders', all.filter(o => !mine(o))); return { ok: true, deleted: all.filter(mine).length };
    }
    case 'orderStatus': {
      const orders = _get('orders', []); const o = orders.find(x => x.id === p.id); if (o) o.status = p.status; _set('orders', orders);
      return { ok: true };
    }
    case 'toggleApp': {
      const r = find(p.password); if (r) r.app = !r.app; _set('passwords', pw);
      return { ok: true };
    }
    case 'togglePass': {
      const r = find(p.password); if (r) r.status = r.status === 'stopped' ? 'active' : 'stopped'; _set('passwords', pw);
      return { ok: true };
    }
  }
  return { ok: false, error: 'unknown' };
}
