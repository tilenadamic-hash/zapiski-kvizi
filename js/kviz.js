(() => {
'use strict';
const PRAG = 51;
const B = window.BANKA, VSA = {};
for (const [b, d] of Object.entries(B)) for (const q of d.v) VSA[q.id] = Object.assign(q, {b});
const beri = (k, p) => { try { return JSON.parse(localStorage.getItem('zapiski.' + k)) ?? p; } catch { return p; } };
const pisi = (k, v) => { try { v === null ? localStorage.removeItem('zapiski.' + k) : localStorage.setItem('zapiski.' + k, JSON.stringify(v)); } catch {} };
const mesaj = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vprasanj = n => { const m = n % 100; return n + ' ' + (m === 1 ? 'vprašanje' : m === 2 ? 'vprašanji' : m === 3 || m === 4 ? 'vprašanja' : 'vprašanj'); };
const stevilo = s => { s = String(s).trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.'); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN; };
// stanje znanja: {id: 1 pravilno / 0 napačno} pri zadnjem odgovoru
const zabelezi = (id, ok) => { const z = beri('znanje', {}); z[id] = ok ? 1 : 0; pisi('znanje', z); };
const odgovorjeno = (q, a) => q.o ? !!(a && a.length) : a != null && a !== '';
const pravilno = (q, a) => odgovorjeno(q, a) && (q.o ? a.length === q.c.length && a.every(i => q.c.includes(i)) : Math.abs(stevilo(a) - q.n) <= q.tol + 1e-9);
const resitev = q => q.o ? q.c.map(i => q.o[i]).join('; ') : q.n_txt + (q.enota ? ' ' + q.enota : '');

function kviz(el) {
  const banke = el.dataset.banke.split(' '), veliki = 'veliki' in el.dataset, kljuc = 'seja.' + (veliki ? 'veliki' : banke[0]);
  let S = null, tipke = null;
  const $ = s => el.querySelector(s), $$ = s => [...el.querySelectorAll(s)];
  const shrani = () => pisi(kljuc, S);
  const fokus = s => { const f = $(s); if (f) { f.tabIndex = -1; f.focus({preventScroll: true}); } const y = el.getBoundingClientRect().top; if (y < 0) scrollBy(0, y - 80); };

  function nastavitve() {
    tipke = null; S = null;
    const z = beri('znanje', {}), stara = beri(kljuc, null);
    const nad = stara && stara.ids.every(i => VSA[i]) ? stara : null;
    el.innerHTML = (nad ? `<div class="nadaljuj"><p>Imate nedokončan ${nad.nacin === 'izpit' ? 'izpit' : 'kviz'}: odgovorjenih ${nad.ids.filter(i => odgovorjeno(VSA[i], nad.odg[i])).length} od ${nad.ids.length}.</p><button data-nad>Nadaljuj</button></div>` : '') +
      `<form><fieldset><legend>Teme</legend>${banke.map(b => `<div class="banka">${veliki ? `<label class="vrsta"><input type="checkbox" data-vse="${b}" checked><strong>${B[b].predmet}: ${B[b].naslov}</strong><small>${B[b].v.length}</small></label><details><summary>Izberi teme</summary>` : ''}<div class="${veliki ? 'teme' : ''}">${B[b].teme.map((t, i) => `<label class="vrsta"><input type="checkbox" name="tema" value="${b}|${i}" checked><span>${t}</span><small>${B[b].v.filter(q => q.t === i).length}</small></label>`).join('')}</div>${veliki ? '</details>' : ''}</div>`).join('')}</fieldset>
      <fieldset><legend>Način</legend><label class="vrsta"><input type="radio" name="nacin" value="vaja" ${veliki ? '' : 'checked'}><span>Vaja – odgovor in razlaga takoj</span></label><label class="vrsta"><input type="radio" name="nacin" value="izpit" ${veliki ? 'checked' : ''}><span>Izpit – rezultat na koncu, meja ${PRAG} %</span></label></fieldset>
      <fieldset><label class="vrsta"><input type="checkbox" name="napacna"><span>Samo vprašanja z napačnim zadnjim odgovorom</span><small data-nap></small></label></fieldset>
      <fieldset class="vrstica"><label for="st-${banke[0]}">Število vprašanj</label><select id="st-${banke[0]}" name="st"></select></fieldset>
      <div class="vrstica"><button data-start>Začni</button><span role="status" data-izbrano></span></div></form>`;
    const f = $('form');
    const izbor = () => {
      const t = new Set($$('[name=tema]:checked').map(x => x.value));
      const v = banke.flatMap(b => B[b].v.filter(q => t.has(b + '|' + q.t)));
      return {vse: v, nap: v.filter(q => z[q.id] === 0)};
    };
    const osvezi = () => {
      if (veliki) for (const x of $$('[data-vse]')) { const t = $$(`[name=tema]`).filter(y => y.value.startsWith(x.dataset.vse + '|')), n = t.filter(y => y.checked).length; x.checked = n === t.length; x.indeterminate = n > 0 && n < t.length; }
      const {vse, nap} = izbor(); $('[data-nap]').textContent = nap.length;
      f.napacna.disabled = !nap.length; if (!nap.length) f.napacna.checked = false;
      const n = (f.napacna.checked ? nap : vse).length, prej = f.st.value;
      const moz = (veliki ? [20, 40, 60, 100, 200] : [10, 20, 30, 40]).filter(x => x < n);
      f.st.innerHTML = moz.map(x => `<option>${x}</option>`).join('') + `<option value="vse">Vsa (${n})</option>`;
      f.st.value = prej && [...f.st.options].some(o => o.value === prej) ? prej : 'vse';
      $('[data-start]').disabled = !n; $('[data-izbrano]').textContent = n ? '' : 'Izberite vsaj eno temo.';
    };
    f.onchange = e => { const b = e.target.dataset.vse; if (b) for (const y of $$('[name=tema]')) if (y.value.startsWith(b + '|')) y.checked = e.target.checked; osvezi(); };
    f.onsubmit = e => { e.preventDefault(); const {vse, nap} = izbor(); let v = mesaj(f.napacna.checked ? nap : vse); if (f.st.value !== 'vse') v = v.slice(0, +f.st.value); zacni(v.map(q => q.id), f.nacin.value); };
    if (nad) $('[data-nad]').onclick = () => { S = nad; vprasanje(); };
    osvezi();
  }

  function zacni(ids, nacin) {
    S = {ids, nacin, i: 0, odg: {}, prev: {}, red: {}};
    for (const id of ids) if (VSA[id].o) S.red[id] = mesaj(VSA[id].o.keys());
    shrani(); vprasanje();
  }

  function vprasanje() {
    const id = S.ids[S.i], q = VSA[id], vaja = S.nacin === 'vaja', konec = vaja && S.prev[id], a = S.odg[id], n = S.ids.length;
    const st = S.ids.filter(x => vaja ? S.prev[x] : odgovorjeno(VSA[x], S.odg[x])).length, zadnje = S.i === n - 1, vec = q.o && q.c.length > 1;
    const ok = pravilno(q, a);
    el.innerHTML = `<div class="stanje"><span>Vprašanje ${S.i + 1} od ${n}</span><span>${vaja ? `Pravilnih ${S.ids.filter(x => S.prev[x] && pravilno(VSA[x], S.odg[x])).length} od ${st}` : `Odgovorjenih ${st}`}</span></div>
      <progress max="${n}" value="${st}" aria-label="Napredek"></progress>
      <p class="tema">${veliki ? B[q.b].predmet + ' – ' : ''}${B[q.b].teme[q.t]}</p><h3 class="vpr" style="color:inherit">${q.q}</h3>
      ${vec ? '<p class="navodilo">Možnih je več pravilnih odgovorov.</p>' : ''}
      ${q.o ? `<div class="odg">${S.red[id].map((o, k) => { const iz = a && a.includes(o), pr = q.c.includes(o), r = konec ? (pr ? 'ok' : iz ? 'ne' : '') : ''; return `<button type="button" data-o="${o}" class="${r}" aria-pressed="${!!iz}" ${konec ? 'disabled' : ''}><b>${'ABCDEF'[k]}</b><span>${q.o[o]}</span>${r ? `<em class="z">${pr ? (vec && !iz ? 'Manjka' : 'Pravilno') : 'Napačno'}</em>` : ''}</button>`; }).join('')}</div>`
        : `<div class="odg"><label class="vrstica"><span>Odgovor</span><input type="text" inputmode="text" autocomplete="off" size="10" ${konec ? 'disabled' : ''}><span>${q.enota || ''}</span></label><p class="navodilo" role="status" data-opozorilo></p></div>`}
      ${konec ? `<div class="razlaga ${ok ? 'd' : 'n'}" role="status"><strong>${ok ? 'Pravilno' : 'Napačno. Pravilen odgovor: ' + resitev(q)}</strong>${q.e}</div>` : ''}
      <div class="vrstica">${S.i ? '<button type="button" class="mirno" data-nazaj>Nazaj</button>' : ''}${vaja && !konec ? `<button type="button" data-preveri ${odgovorjeno(q, a) ? '' : 'disabled'}>Preveri</button>` : zadnje ? '' : '<button type="button" data-naprej>Naprej</button>'}${vaja ? (zadnje && konec ? '<button type="button" data-oddaj>Rezultat</button>' : '') : `<button type="button" class="${zadnje ? '' : 'mirno'}" data-oddaj>Oddaj izpit</button>`}<span role="status" data-potrdi></span></div>
      <details class="pregled" ${S.odprt ? 'open' : ''}><summary>Vsa vprašanja</summary><div class="stevilke">${S.ids.map((x, k) => `<button type="button" data-k="${k}" class="${(vaja ? S.prev[x] : odgovorjeno(VSA[x], S.odg[x])) ? 'da' : ''}" ${k === S.i ? 'aria-current="true"' : ''}>${k + 1}</button>`).join('')}</div></details>
      <p><button type="button" class="mirno" data-izhod>Shrani in izstopi</button></p>`;
    const pojdi = k => { S.i = k; shrani(); vprasanje(); fokus('.vpr'); };
    const preveri = () => { if (!odgovorjeno(q, S.odg[id])) return; if (!q.o && isNaN(stevilo(S.odg[id]))) { $('[data-opozorilo]').textContent = 'Vpišite število, na primer 1,3.'; return; } S.prev[id] = 1; zabelezi(id, pravilno(q, S.odg[id])); shrani(); vprasanje(); ($('[data-naprej]') || $('[data-oddaj]'))?.focus(); };
    const izberi = o => { if (konec) return; let x = S.odg[id] || []; S.odg[id] = vec ? (x.includes(o) ? x.filter(y => y !== o) : [...x, o]) : [o]; shrani(); if (vaja && !vec) preveri(); else { vprasanje(); $(`[data-o="${o}"]`).focus(); } };
    for (const b of $$('[data-o]')) b.onclick = () => izberi(+b.dataset.o);
    const vn = $('.odg input');
    if (vn) { vn.value = a ?? ''; vn.oninput = () => { S.odg[id] = vn.value.trim(); shrani(); const p = $('[data-preveri]'); if (p) p.disabled = !S.odg[id]; }; }
    if (vn && !konec) vn.setAttribute('aria-label', 'Odgovor' + (q.enota ? ' v enoti ' + q.enota : ''));
    const na = (s, f) => { const b = $(s); if (b) b.onclick = f; };
    na('[data-preveri]', preveri); na('[data-naprej]', () => pojdi(S.i + 1)); na('[data-nazaj]', () => pojdi(S.i - 1)); na('[data-izhod]', () => { shrani(); nastavitve(); });
    let potrjeno = false;
    na('[data-oddaj]', () => { const m = S.ids.filter(x => !(vaja ? S.prev[x] : odgovorjeno(VSA[x], S.odg[x]))).length; if (m && !potrjeno) { potrjeno = true; $('[data-potrdi]').textContent = `Brez odgovora: ${vprasanj(m)}. Za oddajo kliknite še enkrat.`; return; } rezultat(); });
    for (const b of $$('[data-k]')) b.onclick = () => pojdi(+b.dataset.k);
    $('details.pregled').ontoggle = e => { S.odprt = e.target.open; };
    tipke = e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target === vn) { if (e.key === 'Enter') { e.preventDefault(); vaja ? preveri() : zadnje || pojdi(S.i + 1); } return; }
      if (e.target.closest?.('button,a,summary') && (e.key === 'Enter' || e.key === ' ')) return;
      const k = /^[1-6]$/.test(e.key) ? +e.key - 1 : 'abcdef'.indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && k >= 0 && q.o && k < q.o.length) izberi(S.red[id][k]);
      else if (e.key === 'Enter') { if (vaja && !konec) preveri(); else if (!zadnje) pojdi(S.i + 1); }
    };
  }

  function rezultat() {
    tipke = null; const R = S; pisi(kljuc, null);
    const ok = R.ids.filter(i => pravilno(VSA[i], R.odg[i]) && (R.nacin === 'izpit' || R.prev[i])), nap = R.ids.filter(i => !ok.includes(i));
    if (R.nacin === 'izpit') for (const i of R.ids) if (odgovorjeno(VSA[i], R.odg[i])) zabelezi(i, ok.includes(i));
    const d = ok.length / R.ids.length * 100, od = Math.floor(d), opr = d >= PRAG;
    if (R.nacin === 'izpit' && !veliki) { const r = beri('rezultati', {}); r[banke[0]] = Math.max(r[banke[0]] || 0, od); pisi('rezultati', r); }
    const red = Object.values(B).flatMap(b => b.v.map(q => q.id)), sk = new Map(); for (const i of [...R.ids].sort((x, y) => red.indexOf(x) - red.indexOf(y))) { const q = VSA[i], k = veliki ? `${B[q.b].predmet}: ${B[q.b].naslov}` : B[q.b].teme[q.t], s = sk.get(k) || [0, 0]; s[1]++; if (ok.includes(i)) s[0]++; sk.set(k, s); }
    const tvoj = (q, a) => !odgovorjeno(q, a) ? 'brez odgovora' : q.o ? a.map(i => q.o[i]).join('; ') : '<span data-vnos></span>';
    el.innerHTML = `<h3 class="vpr" style="color:inherit">Rezultat</h3><div class="ocena">${od} %</div><p>${ok.length} od ${R.ids.length} pravilnih. ${opr ? 'Opravljeno' : 'Ni opravljeno'} (meja ${PRAG} %).</p>
      <ul class="poteme">${[...sk].map(([k, [x, y]]) => `<li><span>${k}</span><span>${x} / ${y}</span><progress max="${y}" value="${x}"></progress></li>`).join('')}</ul>
      <div class="vrstica">${nap.length ? `<button data-ponovi>Ponovi napačna (${nap.length})</button>` : ''}<button class="mirno" data-nov>Nov kviz</button></div>
      ${nap.length ? `<h4>Napačni odgovori</h4><ol class="napake">${nap.map(i => { const q = VSA[i]; return `<li><p><strong>${q.q}</strong></p><p data-id="${i}">Vaš odgovor: ${tvoj(q, R.odg[i])}</p><p>Pravilno: <strong>${resitev(q)}</strong></p><p>${q.e}</p></li>`; }).join('')}</ol>` : ''}`;
    for (const s of $$('[data-vnos]')) s.textContent = R.odg[s.parentNode.dataset.id];
    $('[data-ponovi]')?.addEventListener('click', () => zacni(mesaj(nap), 'vaja'));
    $('[data-nov]').onclick = nastavitve; fokus('.vpr');
  }
  document.addEventListener('keydown', e => { if (tipke && el.offsetParent) tipke(e); });
  nastavitve();
}

// podstran predmeta: skripta in kviz se izbereta z naslovom za #
const pogledi = [...document.querySelectorAll('.pogled')];
function pokazi() {
  if (!pogledi.length) return;
  const h = decodeURIComponent(location.hash.slice(1)), cilj = h ? document.getElementById(h) : null;
  const p = cilj?.closest('.pogled') || pogledi[0];
  for (const x of pogledi) x.hidden = x !== p;
  for (const a of document.querySelectorAll('[data-pogled]')) a.dataset.pogled === p.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (cilj && cilj !== p) cilj.scrollIntoView(); else scrollTo({top: 0, behavior: 'instant'});
}
addEventListener('hashchange', pokazi);
document.querySelectorAll('.kviz').forEach(kviz);
if (matchMedia('(max-width:52rem)').matches) document.querySelectorAll('.kazalo').forEach(d => d.open = false);
pokazi();
const z = beri('znanje', {}), r = beri('rezultati', {});
document.querySelectorAll('.napredek').forEach(e => {
  const v = B[e.dataset.banka].v, n = v.filter(q => z[q.id] === 1).length;
  if (v.some(q => q.id in z)) e.textContent = `Znate ${n} od ${v.length}` + (r[e.dataset.banka] != null ? `, najboljši izpit ${r[e.dataset.banka]} %` : '');
});
})();
