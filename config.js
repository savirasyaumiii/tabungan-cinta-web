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
