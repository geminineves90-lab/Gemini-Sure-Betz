const U = 'https://' + 'uiuimxnanbdlmoqsvaur' + '.supabase.co';
const K = 'sb_publishable_g-CzMp5h5VPGpz7Af_aOlw_Uj023w0A';
const ADM = 'geminineves90@gmail.com';
let tok = localStorage.getItem('t') || '', em = localStorage.getItem('e') || '', gms = [], flt = 'All', rt = '';

const $ = id => document.getElementById(id);
const isA = () => em.toLowerCase() === ADM.toLowerCase();
const mk = (tag, cls, txt) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (txt !== undefined) el.textContent = txt;
  return el;
};

$('wa-link').href = 'https://' + 'wa.me/256747920030?text=Hello%20Gemini-Sure-Betz';
$('btn-share').onclick = () => window.open('https://' + 'wa.me/?text=' + encodeURIComponent('Get daily winning game packages free on Gemini-Sure-Betz: ' + location.href), '_blank');

if (location.hash.includes('type=recovery')) {
  rt = new URLSearchParams(location.hash.slice(1)).get('access_token') || '';
  if (rt) { $('auth-box').classList.add('hidden'); $('reset-box').classList.remove('hidden'); }
}

$('btn-forgot').onclick = async () => {
  const m = $('email').value.trim();
  if (!m) { $('msg').style.color = '#f87171'; $('msg').innerText = 'Enter your email first.'; return; }
  $('msg').style.color = '#7dd3fc'; $('msg').innerText = 'Sending reset link...';
  const r = await fetch(U + '/auth/v1/recover', { method: 'POST', headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: m }) });
  $('msg').style.color = r.ok ? '#38bdf8' : '#f87171';
  $('msg').innerText = r.ok ? 'Reset link sent! Check your email.' : 'Failed to send link.';
};

$('btn-save-pass').onclick = async () => {
  const p = $('new-pass').value;
  if (p.length < 6) { $('reset-msg').innerText = 'Min 6 characters'; return; }
  const r = await fetch(U + '/auth/v1/user', { method: 'PUT', headers: { apikey: K, Authorization: 'Bearer ' + rt, 'Content-Type': 'application/json' }, body: JSON.stringify({ password: p }) });
  if (r.ok) {
    location.hash = ''; $('reset-box').classList.add('hidden'); $('auth-box').classList.remove('hidden');
    $('msg').style.color = '#38bdf8'; $('msg').innerText = 'Password saved! Sign in now.';
  } else { $('reset-msg').innerText = 'Link expired.'; }
};

function openApp() {
  $('auth-box').classList.add('hidden');
  $('app-box').classList.remove('hidden');
  $('admin-box').classList.toggle('hidden', !isA());
  getG();
}

function openAuth() {
  tok = ''; em = '';
  localStorage.removeItem('t'); localStorage.removeItem('e');
  $('auth-box').classList.remove('hidden');
  $('app-box').classList.add('hidden');
}

$('btn-signup').onclick = async () => {
  $('msg').style.color = '#7dd3fc'; $('msg').innerText = 'Creating account...';
  const r = await fetch(U + '/auth/v1/signup', { method: 'POST', headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('email').value.trim(), password: $('password').value }) });
  const d = await r.json();
  $('msg').style.color = r.ok ? '#38bdf8' : '#f87171';
  $('msg').innerText = r.ok ? 'Account created! Tap Sign In.' : (d.msg || d.message || 'Sign up error');
};

$('btn-signin').onclick = async () => {
  $('msg').style.color = '#7dd3fc'; $('msg').innerText = 'Signing in...';
  const r = await fetch(U + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('email').value.trim(), password: $('password').value }) });
  const d = await r.json();
  if (!r.ok) { $('msg').style.color = '#f87171'; $('msg').innerText = d.error_description || d.msg || 'Invalid login'; }
  else { tok = d.access_token; em = d.user.email; localStorage.setItem('t', tok); localStorage.setItem('e', em); $('msg').innerText = ''; openApp(); }
};

$('btn-signout').onclick = openAuth;

$('btn-post').onclick = async () => {
  const match_title = $('slip').value.trim(), prediction = $('bcode').value.trim() || '-', odds = $('odds').value.trim();
  if (!match_title || !odds) return alert('Enter games and total odds');
  const r = await fetch(U + '/rest/v1/games', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ package_name: $('pkg').value, match_title, prediction, odds }) });
  if (!r.ok) alert('Failed to post');
  else { alert('Posted!'); $('slip').value = ''; $('bcode').value = ''; $('odds').value = ''; getG(); }
};

$('tabs').onclick = e => {
  if (!e.target.classList.contains('tab')) return;
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  flt = e.target.dataset.pkg;
  drawG();
};

function drawG() {
  const box = $('list'); box.innerHTML = '';
  const s = flt === 'All' ? gms : gms.filter(g => g.package_name === flt);
  if (!s.length) { box.textContent = 'No games in this package yet.'; return; }
  s.forEach(g => {
    const c = mk('div', 'card');
    c.appendChild(mk('span', 'badge', g.package_name));
    c.appendChild(mk('div', 'games-txt', g.match_title));
    if (g.prediction && g.prediction !== '-') {
      const cb = mk('div', 'code-box');
      cb.appendChild(mk('span', '', 'Code: ' + g.prediction));
      const cp = mk('button', 'copy-btn', 'Copy Code');
      cp.onclick = () => { navigator.clipboard.writeText(g.prediction); cp.textContent = 'Copied!'; setTimeout(() => cp.textContent = 'Copy Code', 1500); };
      cb.appendChild(cp);
      c.appendChild(cb);
    }
    c.appendChild(mk('div', 'odds-box', 'Total Odds: ' + g.odds));
    if (isA()) {
      const db = mk('button', 'del', 'Delete');
      db.onclick = async () => { if (confirm('Delete?') && (await fetch(U + '/rest/v1/games?id=eq.' + g.id, { method: 'DELETE', headers: { apikey: K, Authorization: 'Bearer ' + tok } })).ok) getG(); };
      c.appendChild(db);
    }
    box.appendChild(c);
  });
}

async function getG() {
  const r = await fetch(U + '/rest/v1/games?select=*&order=created_at.desc', { headers: { apikey: K, Authorization: 'Bearer ' + tok } });
  if (!r.ok) { openAuth(); return; }
  gms = await r.json();
  drawG();
}

if (tok && !rt) openApp();
