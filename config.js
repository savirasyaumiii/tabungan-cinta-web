// Tempel dua alamat di antara tanda kutip.
// 1) Alamat skrip (hasil "Deploy", berakhiran /exec)
window.URL_SKRIP = 'https://script.google.com/macros/s/AKfycbwdt07e4KODggBwy5j4dtUL6ZaoXkbkv_ENlnydU9Jsq6_h1fJlf8KRHJTX-DoC651N7A/exec';
// 2) Alamat Google Sheet kalian (boleh dikosongkan)
window.URL_SHEET = '';

// Nama website
document.title = 'Tabungan Cinta';
document.querySelector('h1').textContent = '🍵 Tabungan Cinta 💗';
document.querySelector('meta[name="apple-mobile-web-app-title"]').content = 'Tabungan Cinta';

// Saldo dipisah per tabungan. Hanya milik berdua yang dijumlahkan.
document.addEventListener('DOMContentLoaded', () => {
  const st = el('style', '.funds{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}@media(min-width:700px){.funds{grid-template-columns:repeat(2,minmax(0,1fr))}}.funds .wide{grid-column:1/-1;text-align:center;margin:4px 0 0}.fund{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--p);color:var(--pt)}.fund h3{margin:0;padding:8px 12px;background:var(--g);color:var(--gt);font-size:1rem}.fund div{padding:2px 12px;font-size:.86rem}.fund .saldo{padding-top:8px;font-size:1.35rem;font-weight:700}.fund .info{padding-bottom:10px}.total{background:var(--g);color:var(--gt);border-radius:14px;padding:12px}.total b{display:block;font-size:1.3rem}');
  document.head.append(st);
  const lama = render;
  const jumlah = (n, k) => all().filter(t => t.fund === n && t.type === k).reduce((s, t) => s + t.amount, 0);
  const kartu = n => {
    const t = data.targets[n] || 0, v = balance(n), c = el('article', null, 'fund'), p = el('div', null, 'info');
    p.append(bar(t ? v / t * 100 : 0), el('div', t ? `Target ${rp(t)} · ${Math.round(v / t * 100)}%` : 'Target belum diisi'));
    c.append(el('h3', n), el('div', rp(v), 'saldo'), el('div', `Disetor ${rp(jumlah(n, 'Setor'))} · Diambil ${rp(jumlah(n, 'Ambil'))}`), p);
    return c;
  };
  render = () => {
    lama();
    const total = el('div', 'Total bersama (tabungan + darurat)', 'total wide');
    total.append(el('b', rp(balance('Tabungan Berdua') + balance('Darurat Berdua'))));
    $('kpi').className = 'funds';
    $('kpi').replaceChildren(...['Tabungan Vira', 'Tabungan Alip', 'Darurat Vira', 'Darurat Alip'].map(kartu), el('h2', 'Milik berdua', 'wide'), kartu('Tabungan Berdua'), kartu('Darurat Berdua'), total);
  };
  render();
});


// Tampilan menu samping
document.addEventListener('DOMContentLoaded', () => {
  const css = 'main{max-width:900px;margin:0 auto 0 84px;padding:16px 12px 90px}body.kunci main{margin:auto}body.kunci nav{display:none}h1{font-size:1.05rem}header button{white-space:nowrap;padding:6px 10px;font-size:.85rem}nav{position:fixed;left:0;top:0;bottom:0;width:84px;overflow:auto;background:var(--card);border-right:1px solid var(--line);padding:12px 6px;display:flex;flex-direction:column;gap:6px}nav .m{display:grid;justify-items:center;gap:2px;border:0;background:none;padding:9px 0;border-radius:14px;font-size:.7rem;flex:none}nav .m span{font-size:1.35rem}nav .m[aria-current=page]{background:var(--g);color:var(--gt);font-weight:700}nav .swatches{display:grid;grid-template-columns:1fr 1fr;gap:8px;justify-items:center}nav .swatches button{width:28px;height:28px}.page{font-size:1.7rem;margin:12px 0 0}.hero{background:var(--g);color:var(--gt);border-radius:22px;padding:20px;margin-top:10px}.hero .big{font-size:1.9rem;font-weight:800;margin:4px 0;overflow-wrap:anywhere}.hero .bar{background:#0003;margin:12px 0}.hero .bar i{background:var(--p)}.circle{width:128px;height:128px;border-radius:50%;background:var(--card);color:var(--ink);display:grid;place-content:center;text-align:center;margin-top:14px}.circle b{font-size:2rem}.stat b{display:block;font-size:1.35rem}';
  document.head.append(el('style', css));
  const main = document.querySelector('main'), grid = document.querySelector('.grid'), top = document.querySelector('.top');
  const cols = [...grid.children], s2 = [...cols[1].querySelectorAll(':scope>section')];
  const div = (cls, ...isi) => { const d = el('div', null, cls); d.append(...isi); return d; };
  const nama = el('strong', 'vira & alip · uang berdua'), total = el('div', '', 'big'), sub = el('div'), garis = el('div'), persen = el('b');
  const stat = t => { const s = el('section', t, 'stat'), b = el('b'); s.append(b); return [s, b]; };
  const [k1, kurang] = stat('Kekurangan'), [k2, bulan] = stat('Disetor bulan ini (berdua)'), [k3, jumlah] = stat('Jumlah catatan');
  const hero = div('hero', nama, total, sub, garis, div('circle', persen, el('span', 'tercapai')));
  const menu = [['Ringkasan', '🏠', [hero, k1, k2, k3, s2[3]]], ['Tabungan', '💳', [top, s2[0]]], ['Catat', '📝', [...cols[0].children]], ['Grafik', '🥧', [s2[1], s2[2]]], ['Riwayat', '📄', [...cols[2].children]]];
  const nav = el('nav'), views = [], tombol = [];
  const buka = i => { views.forEach((v, j) => v.hidden = i !== j); tombol.forEach((b, j) => b.setAttribute('aria-current', i === j ? 'page' : 'false')); scrollTo(0, 0); };
  menu.forEach(([judul, ikon, isi], i) => {
    const b = el('button', null, 'm'); b.type = 'button'; b.append(el('span', ikon), judul); b.onclick = () => buka(i);
    tombol.push(b); views.push(div('view', el('h2', judul, 'page'), ...isi));
  });
  nav.append(...tombol, $('swatches'));
  grid.remove(); main.append(...views); document.body.prepend(nav);
  gate = show => { $('gate').hidden = !show; document.body.classList.toggle('kunci', show); views.forEach((v, i) => v.style.display = show ? 'none' : ''); };
  gate(!$('gate').hidden || (!kode && URL_SKRIP.startsWith('https://')));
  buka(0);
  const lama = render;
  render = () => {
    lama();
    const B = ['Tabungan Berdua', 'Darurat Berdua'], t = B.reduce((a, f) => a + balance(f), 0), g = B.reduce((a, f) => a + (data.targets[f] || 0), 0), p = g ? Math.floor(t / g * 100) : 0;
    const d = new Date(), ym = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    total.textContent = rp(t);
    sub.textContent = g ? `terkumpul dari ${rp(g)}` : 'target belum diisi';
    garis.replaceChildren(bar(p));
    persen.textContent = g ? p + '%' : '–';
    kurang.textContent = g ? rp(Math.max(0, g - t)) : 'Isi target dulu';
    bulan.textContent = rp(all().filter(x => x.type === 'Setor' && B.includes(x.fund) && x.date.startsWith(ym)).reduce((a, x) => a + x.amount, 0));
    jumlah.textContent = all().length;
  };
  render();
});
