// Market ürün çizimleri (elle çizilmiş SVG, 64x64). Anahtar: ürün adı küçük harf.
// Recraft bağlı olmadığı için Claude tarafından elle çizildi (2026-12-03).
// Tarz: düz renk, konturlu değil, 2-4 ton, hafif parlama. Açık ve koyu temada okunacak renkler.
(() => {
const S = (b) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
const EDGE = `stroke="rgba(0,0,0,.18)" stroke-width="1.2"`;

// Poşet paket: renk, üst bant, pencere içi (pencere: x20-44, y24-48)
const bag = (c, band, inside, win = "#fffbeb") => S(`
  <path d="M15 14h34l-1 5 3 35a5 5 0 0 1-5 6H18a5 5 0 0 1-5-6l3-35z" fill="${c}" ${EDGE}/>
  <path d="M15 8h34v6H15z" fill="${band}"/>
  <path d="M15 11h34" stroke="#fff" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/>
  <rect x="20" y="24" width="24" height="24" rx="5" fill="${win}"/>
  ${inside}`);
const dots = (c, r = 2.6) => [[26, 30], [32, 29], [38, 31], [25, 37], [31, 36], [38, 38], [27, 43], [33, 43], [39, 44]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");

// Kavanoz: kapak, içerik rengi, etiket üstü çizim (etiket: x17-47, y30-46, merkez 32,38)
const jar = (lid, fill, extra) => S(`
  <rect x="19" y="8" width="26" height="9" rx="2" fill="${lid}"/>
  <path d="M17 17h30v36a7 7 0 0 1-7 7H24a7 7 0 0 1-7-7z" fill="${fill}" ${EDGE}/>
  <rect x="17" y="29" width="30" height="18" fill="#fff"/>
  <path d="M21.5 20v6M21.5 50v5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
  ${extra}`);

// Plastik şişe (su şişesi biçimi): kapak, gövde, etiket, etiket çizimi
const bottle = (cap, body, label, extra = "") => S(`
  <rect x="26" y="4" width="12" height="6" rx="1.5" fill="${cap}"/>
  <path d="M27 10h10v4l5 6v36a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V20l5-6z" fill="${body}" ${EDGE}/>
  <rect x="22" y="29" width="20" height="18" fill="${label}"/>
  <path d="M26.5 22v5M26.5 50v6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  ${extra}`);

// Karton kutu (süt kutusu biçimi): gövde, bant
const carton = (band, extra = "") => S(`
  <rect x="23" y="5" width="18" height="5" rx="1" fill="#cbd5e1"/>
  <path d="M18 24l5-14h18l5 14z" fill="#e2e8f0"/>
  <path d="M32 10v14" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="18" y="24" width="28" height="35" rx="2" fill="#f8fafc"/>
  <path d="M18 38c5-3 9-3 14 0s9 3 14 0v15a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2z" fill="${band}"/>
  <rect x="18" y="24" width="28" height="35" rx="2" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
  ${extra}`);

// Köpük tabak (et): içerik
const tray = (inside) => S(`
  <path d="M6 30h52l-4 22a4 4 0 0 1-4 3H14a4 4 0 0 1-4-3z" fill="#e2e8f0" ${EDGE}/>
  ${inside}
  <path d="M8 31h48" stroke="#fff" stroke-width="2" opacity=".6"/>`);

window.IKON = {
  // ---------------- Kahvaltı ----------------
  "su": S(`
    <rect x="27" y="4" width="10" height="6" rx="1.5" fill="#1d4ed8"/>
    <rect x="28" y="10" width="8" height="3" fill="#93c5fd"/>
    <path d="M28 13h8c0 3 6 4 6 11v32a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V24c0-7 6-8 6-11z" fill="#dbeafe" ${EDGE}/>
    <path d="M22 31h20v13H22z" fill="#2563eb"/>
    <path d="M32 33.5c-2.2 3-3.2 4.4-3.2 5.9a3.2 3.2 0 0 0 6.4 0c0-1.5-1-2.9-3.2-5.9z" fill="#fff"/>
    <path d="M22 49h20M22 53h20" stroke="#93c5fd" stroke-width="1.5"/>
    <path d="M26.5 22v6M26.5 47v8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`),

  "süt": carton("#3b82f6", `<path d="M18 38c5-3 9-3 14 0s9 3 14 0" stroke="#93c5fd" stroke-width="2" fill="none"/>`),

  "ekmek": S(`
    <path d="M7 41c0-11 11-19 25-19s25 8 25 19c0 6-3 10-8 10H15c-5 0-8-4-8-10z" fill="#b45309"/>
    <path d="M10 40c0-9 10-16 22-16s22 7 22 16c0 4-2 7-6 7H16c-4 0-6-3-6-7z" fill="#f59e0b"/>
    <path d="M19 31l5 6M30 28l4 7M41 30l4 6" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M14 36c2-4 6-7 10-8" stroke="#fde68a" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/>`),

  "yumurta": S(`
    <ellipse cx="21" cy="37" rx="10" ry="13" fill="#e9c49a"/>
    <ellipse cx="43" cy="37" rx="10" ry="13" fill="#d6a46f"/>
    <ellipse cx="32" cy="43" rx="11" ry="14" fill="#fdf1dc" ${EDGE}/>
    <ellipse cx="28" cy="36" rx="3" ry="4.5" fill="#fff" opacity=".8"/>
    <ellipse cx="18" cy="31" rx="2" ry="3" fill="#fff" opacity=".5"/>
    <ellipse cx="40" cy="31" rx="2" ry="3" fill="#fff" opacity=".4"/>`),

  "peynir": S(`
    <path d="M7 38l38-19 12 10z" fill="#fde047"/>
    <path d="M7 38h50v14H7z" fill="#facc15"/>
    <circle cx="17" cy="44" r="3" fill="#eab308"/>
    <circle cx="30" cy="47" r="2.2" fill="#eab308"/>
    <circle cx="44" cy="43" r="3.4" fill="#eab308"/>
    <ellipse cx="38" cy="29" rx="3" ry="1.6" fill="#eab308"/>
    <path d="M7 52h50" stroke="#ca8a04" stroke-width="2"/>`),

  "zeytin": S(`
    <path d="M44 10c-6 2-10 7-11 12" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M40 12c4-5 10-6 14-4-3 4-9 6-14 4z" fill="#84cc16"/>
    <ellipse cx="23" cy="40" rx="11" ry="14" transform="rotate(-20 23 40)" fill="#3f3f46" stroke="#71717a" stroke-width="1.2"/>
    <ellipse cx="42" cy="40" rx="11" ry="14" transform="rotate(18 42 40)" fill="#4d7c0f"/>
    <ellipse cx="19" cy="34" rx="2.5" ry="4" transform="rotate(-20 19 34)" fill="#fff" opacity=".35"/>
    <ellipse cx="39" cy="34" rx="2.5" ry="4" transform="rotate(18 39 34)" fill="#fff" opacity=".4"/>`),

  "tereyağı": S(`
    <path d="M10 30l10-8h34l-10 8z" fill="#fde68a"/>
    <path d="M44 30l10-8v20l-10 8z" fill="#fcd34d"/>
    <rect x="10" y="30" width="34" height="20" fill="#facc15"/>
    <path d="M10 38h34v12H10z" fill="#2563eb"/>
    <path d="M44 38l10-8v12l-10 8z" fill="#1d4ed8"/>
    <path d="M15 44h16" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`),

  "bal": jar("#b45309", "#f59e0b", `
    <path d="M32 31.5l5.6 3.2v6.6L32 44.5l-5.6-3.2v-6.6z" fill="#fbbf24" stroke="#d97706" stroke-width="1.6"/>
    <path d="M32 31.5v-1" stroke="#d97706" stroke-width="1.6"/>`),

  "reçel": jar("#dc2626", "#be123c", `
    <path d="M32 33c-5 0-7 2.5-7 5 0 4 4 7 7 8 3-1 7-4 7-8 0-2.5-2-5-7-5z" fill="#ef4444"/>
    <path d="M27 33l5 2 5-2-2.5-2.5L32 32l-2.5-1.5z" fill="#22c55e"/>
    <g fill="#fde68a"><circle cx="29.5" cy="38" r=".9"/><circle cx="34.5" cy="38" r=".9"/><circle cx="32" cy="41.5" r=".9"/></g>`),

  "yoğurt": S(`
    <rect x="11" y="16" width="42" height="7" rx="2" fill="#2563eb"/>
    <path d="M13 23h38l-4 32a5 5 0 0 1-5 4H22a5 5 0 0 1-5-4z" fill="#f8fafc" ${EDGE}/>
    <path d="M14.5 34c6-3 11-3 17 0s11 3 18 0l-1.6 13c-6 3-11 3-16 0s-11-3-16 0z" fill="#3b82f6"/>
    <path d="M20 27v4" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>`),

  "çay": S(`
    <ellipse cx="32" cy="57" rx="19" ry="4.5" fill="#dc2626"/>
    <ellipse cx="32" cy="56" rx="15" ry="3" fill="#fee2e2"/>
    <path d="M23.5 20h17c-1 4-3 7-3 12 0 6 6 11 6 17 0 2-2 4-4 4H24.5c-2 0-4-2-4-4 0-6 6-11 6-17 0-5-2-8-3-12z" fill="#b91c1c"/>
    <path d="M22 12h20c0 6-4 10-4 20 0 6 6 11 6 17 0 2-2 4-4 4H24c-2 0-4-2-4-4 0-6 6-11 6-17 0-10-4-14-4-20z" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <path d="M26 24c1 3 1 6 0 9" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round" fill="none"/>`),

  "kahve": bag("#78350f", "#451a03", `
    <ellipse cx="32" cy="36" rx="7" ry="9.5" transform="rotate(25 32 36)" fill="#92400e"/>
    <path d="M29 28c4 4 2 12 6 16" stroke="#451a03" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),

  "sucuk": S(`
    <path d="M14 46C10 30 20 14 34 14s24 14 18 30" stroke="#7f1d1d" stroke-width="12" stroke-linecap="round" fill="none"/>
    <path d="M14 46C10 30 20 14 34 14s24 14 18 30" stroke="#b91c1c" stroke-width="8" stroke-linecap="round" fill="none"/>
    <g fill="#fecaca"><circle cx="16" cy="34" r="1.2"/><circle cx="24" cy="21" r="1.2"/><circle cx="36" cy="16" r="1.2"/><circle cx="47" cy="22" r="1.2"/><circle cx="52" cy="34" r="1.2"/></g>
    <path d="M14 50l-3 7M52 48l3 7" stroke="#a8a29e" stroke-width="1.8" stroke-linecap="round"/>`),

  // ---------------- Meyve & Sebze ----------------
  "domates": S(`
    <circle cx="32" cy="37" r="21" fill="#ef4444"/>
    <path d="M16 30c3-6 9-10 16-10" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M32 13v7" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 19l-9-3 4 6-8 2 9 2 4 5 4-5 9-2-8-2 4-6z" fill="#22c55e"/>`),

  "salatalık": S(`
    <rect x="6" y="25" width="52" height="16" rx="8" transform="rotate(-30 32 33)" fill="#15803d"/>
    <rect x="10" y="28" width="44" height="5" rx="2.5" transform="rotate(-30 32 33)" fill="#4ade80" opacity=".55"/>
    <g fill="#bbf7d0"><circle cx="20" cy="42" r="1.1"/><circle cx="28" cy="39" r="1.1"/><circle cx="36" cy="33" r="1.1"/><circle cx="44" cy="28" r="1.1"/><circle cx="25" cy="45" r="1.1"/><circle cx="41" cy="35" r="1.1"/></g>
    <path d="M53 17l4-3" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>`),

  "patates": S(`
    <path d="M12 36c0-12 10-20 22-19s19 8 19 18-8 19-21 19S12 46 12 36z" fill="#c08552"/>
    <path d="M18 32c3-7 9-10 16-10" stroke="#dbb08a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g fill="#8b5a2b"><circle cx="25" cy="40" r="1.6"/><circle cx="38" cy="30" r="1.6"/><circle cx="42" cy="44" r="1.6"/><circle cx="31" cy="48" r="1.3"/></g>`),

  "soğan": S(`
    <path d="M32 8c0 6-2 8-2 12M32 8c1 5 4 8 4 12" stroke="#65a30d" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <path d="M32 18c-14 6-20 14-20 23 0 10 9 16 20 16s20-6 20-16c0-9-6-17-20-23z" fill="#b45309"/>
    <path d="M32 21c-8 6-11 13-11 20s4 13 11 15M32 21c8 6 11 13 11 20s-4 13-11 15" stroke="#f59e0b" stroke-width="2" fill="none"/>
    <path d="M29 57l-2 4M32 57v4M35 57l2 4" stroke="#78350f" stroke-width="1.5" stroke-linecap="round"/>`),

  "sarımsak": S(`
    <path d="M32 8c-1 4 0 7 0 10" stroke="#a3a3a3" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 16c-13 4-20 13-20 23 0 11 9 17 20 17s20-6 20-17c0-10-7-19-20-23z" fill="#fafaf9" ${EDGE}/>
    <path d="M32 18c-7 6-9 14-9 21s3 14 9 17M32 18c7 6 9 14 9 21s-3 14-9 17" stroke="#d6d3d1" stroke-width="2" fill="none"/>
    <path d="M18 36c1-5 4-9 8-12" stroke="#f5d0fe" stroke-width="2.5" stroke-linecap="round" fill="none"/>`),

  "biber": S(`
    <path d="M46 12c-3 0-5 2-6 5" stroke="#166534" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M38 16c5 0 9 3 9 8 0 14-12 30-30 33-4 1-6-2-3-4 12-7 17-18 17-30 0-5 3-7 7-7z" fill="#22c55e"/>
    <path d="M39 22c1 10-5 20-14 27" stroke="#86efac" stroke-width="2.5" stroke-linecap="round" fill="none"/>`),

  "limon": S(`
    <path d="M8 36c4-12 14-18 24-18s20 6 24 18c-4 12-14 18-24 18S12 48 8 36z" fill="#facc15"/>
    <path d="M6 36l4-1M58 36l-4-1" stroke="#eab308" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 31c4-5 9-7 14-7" stroke="#fef08a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M40 14c4-3 9-3 12 0-4 2-8 3-12 0z" fill="#22c55e"/>`),

  "maydanoz": S(`
    <path d="M32 58V32M32 58l-9-24M32 58l9-24" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#16a34a"><circle cx="22" cy="28" r="7"/><circle cx="42" cy="28" r="7"/><circle cx="32" cy="22" r="8"/><circle cx="16" cy="20" r="5"/><circle cx="48" cy="20" r="5"/><circle cx="26" cy="13" r="5.5"/><circle cx="38" cy="13" r="5.5"/></g>
    <g fill="#4ade80"><circle cx="30" cy="19" r="2.5"/><circle cx="20" cy="26" r="2"/><circle cx="40" cy="25" r="2"/></g>
    <rect x="28" y="46" width="8" height="5" rx="1.5" fill="#dc2626"/>`),

  "marul": S(`
    <circle cx="32" cy="36" r="22" fill="#4d7c0f"/>
    <path d="M14 38c0-12 8-20 18-20s18 8 18 20c-4-4-8-5-12-3-3-5-9-5-12 0-4-2-8-1-12 3z" fill="#65a30d"/>
    <path d="M18 44c2-10 8-16 14-16s12 6 14 16c-4-3-9-3-14 1-5-4-10-4-14-1z" fill="#a3e635"/>
    <path d="M32 30v26" stroke="#d9f99d" stroke-width="2" stroke-linecap="round"/>`),

  "havuç": S(`
    <path d="M44 20c-14 4-28 18-32 34 0 2 2 3 3 2 16-6 28-18 32-32z" fill="#f97316"/>
    <path d="M22 44l5 2M28 36l5 3M35 29l4 3" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/>
    <path d="M44 20c2-6 6-10 11-12M45 21c5-2 10-2 13 0M44 20c0-6-2-10-6-13" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" fill="none"/>`),

  "elma": S(`
    <path d="M32 20c-6-4-20-3-21 12-1 14 8 25 16 25 3 0 4-1 5-1s2 1 5 1c8 0 17-11 16-25-1-15-15-16-21-12z" fill="#dc2626"/>
    <path d="M32 21c0-5-1-9-3-12" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M33 15c4-6 11-7 15-5-3 5-10 7-15 5z" fill="#22c55e"/>
    <path d="M17 30c1-4 4-6 8-7" stroke="#fca5a5" stroke-width="3" stroke-linecap="round" fill="none"/>`),

  "muz": S(`
    <path d="M10 22c4 18 18 30 38 28 5-1 7-4 5-6-18 2-31-8-36-24-2-4-8-3-7 2z" fill="#facc15"/>
    <path d="M14 24c5 14 16 23 32 23" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M10 22l-1-6 4-1 2 5" fill="#65a30d"/>
    <path d="M53 44l3 1" stroke="#713f12" stroke-width="3" stroke-linecap="round"/>`),

  "portakal": S(`
    <circle cx="32" cy="36" r="21" fill="#f97316"/>
    <g fill="#fb923c"><circle cx="24" cy="30" r="1.3"/><circle cx="38" cy="28" r="1.3"/><circle cx="44" cy="40" r="1.3"/><circle cx="30" cy="46" r="1.3"/><circle cx="20" cy="42" r="1.3"/><circle cx="36" cy="38" r="1.3"/></g>
    <path d="M17 30c3-6 8-10 15-10" stroke="#fed7aa" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M32 16c3-6 9-8 14-6-3 5-9 7-14 6z" fill="#16a34a"/>`),

  "üzüm": S(`
    <path d="M32 6v8" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M33 10c5-4 11-4 15-1-4 4-10 4-15 1z" fill="#16a34a"/>
    <g fill="#7e22ce"><circle cx="24" cy="20" r="6"/><circle cx="36" cy="19" r="6"/><circle cx="18" cy="30" r="6"/><circle cx="30" cy="30" r="6"/><circle cx="42" cy="29" r="6"/>
      <circle cx="24" cy="40" r="6"/><circle cx="36" cy="40" r="6"/><circle cx="30" cy="50" r="6"/></g>
    <g fill="#c084fc"><circle cx="22" cy="18" r="1.6"/><circle cx="28" cy="28" r="1.6"/><circle cx="34" cy="38" r="1.6"/><circle cx="28" cy="48" r="1.6"/></g>`),

  // ---------------- Et & Tavuk ----------------
  "tavuk": S(`
    <circle cx="14" cy="45" r="5.2" fill="#a8a29e"/><circle cx="19" cy="50" r="5.2" fill="#a8a29e"/>
    <path d="M28 36l-10 10" stroke="#a8a29e" stroke-width="7.5" stroke-linecap="round"/>
    <circle cx="14" cy="45" r="4" fill="#fafaf9"/><circle cx="19" cy="50" r="4" fill="#fafaf9"/>
    <path d="M28 36l-10 10" stroke="#fafaf9" stroke-width="5" stroke-linecap="round"/>
    <path d="M42 7c10 0 15 8 15 15 0 11-10 18-18 20l-8 3-6-6 3-8c2-9 3-24 14-24z" fill="#c2410c"/>
    <path d="M44 10c7 1 10 6 10 11 0 8-7 13-13 15" stroke="#fb923c" stroke-width="3" stroke-linecap="round" fill="none"/>`),

  "kıyma": tray(`
    <path d="M12 31c2-7 8-9 13-8 3-4 10-5 14-1 5-2 12 0 13 9z" fill="#b91c1c"/>
    <path d="M17 28c2 1 3 0 4 1M26 25c1 2 3 1 4 2M35 26c2 0 2 2 4 2M44 27c1 1 2 0 3 2M22 30h2M31 29h2M40 30h2" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round"/>`),

  "kuşbaşı": tray(`
    <rect x="12" y="21" width="11" height="10" rx="2" fill="#b91c1c"/><rect x="24" y="18" width="11" height="12" rx="2" fill="#dc2626"/>
    <rect x="36" y="20" width="11" height="11" rx="2" fill="#b91c1c"/><rect x="45" y="23" width="9" height="8" rx="2" fill="#dc2626"/>
    <path d="M14 24h6M27 22h5M39 24h5" stroke="#fecaca" stroke-width="1.6" stroke-linecap="round"/>`),

  "balık": S(`
    <path d="M6 34c8-12 22-16 34-12 6 2 10 6 12 10l8-8v20l-8-8c-2 4-6 8-12 10-12 4-26 0-34-12z" fill="#60a5fa"/>
    <path d="M8 34c8 8 20 11 32 8" stroke="#bfdbfe" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M24 22c4-6 10-7 14-6-2 3-5 5-8 7" fill="#3b82f6"/>
    <circle cx="16" cy="31" r="2.6" fill="#1e3a8a"/><circle cx="16.8" cy="30.2" r=".9" fill="#fff"/>
    <path d="M24 28c2 3 2 9 0 12" stroke="#2563eb" stroke-width="2" stroke-linecap="round" fill="none"/>`),

  // ---------------- Temel gıda ----------------
  "pirinç": bag("#16a34a", "#15803d", [[26, 30, 20], [32, 29, -30], [38, 31, 40], [25, 37, -10], [31, 36, 60], [38, 38, -40], [27, 43, 30], [33, 43, -20], [39, 44, 10]]
    .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="3" transform="rotate(${r} ${x} ${y})" fill="#fff" stroke="#a8a29e" stroke-width=".8"/>`).join(""), "#f0fdf4"),

  "makarna": S(`
    <rect x="14" y="7" width="36" height="52" rx="3" fill="#1d4ed8"/>
    <rect x="20" y="14" width="24" height="27" rx="2" fill="#fef3c7"/>
    <path d="M23 14v27M26.5 14v27M30 14v27M33.5 14v27M37 14v27M40.5 14v27" stroke="#f59e0b" stroke-width="2"/>
    <rect x="14" y="46" width="36" height="7" fill="#facc15"/>
    <rect x="14" y="7" width="36" height="52" rx="3" fill="none" stroke="#1e3a8a" stroke-width="1.5"/>`),

  "un": bag("#fde68a", "#d97706", `
    <path d="M32 46V28" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/>
    <g fill="#d97706"><ellipse cx="29" cy="31" rx="2" ry="3.4" transform="rotate(-30 29 31)"/><ellipse cx="35" cy="31" rx="2" ry="3.4" transform="rotate(30 35 31)"/>
      <ellipse cx="29" cy="37" rx="2" ry="3.4" transform="rotate(-30 29 37)"/><ellipse cx="35" cy="37" rx="2" ry="3.4" transform="rotate(30 35 37)"/>
      <ellipse cx="32" cy="27" rx="1.8" ry="3"/></g>`, "#fff"),

  "şeker": bag("#0ea5e9", "#0369a1", `
    <rect x="23" y="33" width="9" height="9" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>
    <rect x="32" y="33" width="9" height="9" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>
    <rect x="27.5" y="25" width="9" height="9" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>`, "#e0f2fe"),

  "tuz": S(`
    <path d="M22 10h20l2 6H20z" fill="#94a3b8"/>
    <g fill="#475569"><circle cx="27" cy="13" r="1.2"/><circle cx="32" cy="13" r="1.2"/><circle cx="37" cy="13" r="1.2"/></g>
    <path d="M20 16h24l3 38a5 5 0 0 1-5 6H22a5 5 0 0 1-5-6z" fill="#f8fafc" ${EDGE}/>
    <path d="M18.5 36h27l1 14h-29z" fill="#2563eb"/>
    <path d="M24 22v8" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>`),

  "ayçiçek yağı": bottle("#dc2626", "#fbbf24", "#fff", `
    <g fill="#f59e0b"><circle cx="32" cy="33.5" r="2.6"/><circle cx="32" cy="42.5" r="2.6"/><circle cx="27.5" cy="38" r="2.6"/><circle cx="36.5" cy="38" r="2.6"/>
      <circle cx="28.8" cy="34.8" r="2.4"/><circle cx="35.2" cy="34.8" r="2.4"/><circle cx="28.8" cy="41.2" r="2.4"/><circle cx="35.2" cy="41.2" r="2.4"/></g>
    <circle cx="32" cy="38" r="3" fill="#78350f"/>`),

  "zeytinyağı": bottle("#365314", "#65a30d", "#fef9c3", `
    <ellipse cx="32" cy="39" rx="4" ry="5" fill="#3f6212"/>
    <path d="M33 33c2-3 5-4 7-3-2 2-4 3-7 3z" fill="#16a34a"/>`),

  "mercimek": bag("#ea580c", "#9a3412", dots("#f97316", 2.6)),
  "nohut": bag("#ca8a04", "#854d0e", dots("#eab308", 3)),
  "bulgur": bag("#92400e", "#78350f", dots("#d97706", 1.9) + dots("#b45309", 1).replace(/cx="(\d+)"/g, (m, x) => `cx="${+x + 2}"`)),

  "salça": S(`
    <rect x="14" y="14" width="36" height="6" rx="2" fill="#a3a3a3"/>
    <path d="M14 20h36v34a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#dc2626" ${EDGE}/>
    <rect x="14" y="28" width="36" height="20" fill="#fff"/>
    <circle cx="32" cy="39" r="6.5" fill="#ef4444"/>
    <path d="M32 32.5l-3-1 1.5 2-2.5 1 3 .5 1 2 1-2 3-.5-2.5-1 1.5-2z" fill="#22c55e"/>
    <path d="M14 24h36M14 52h36" stroke="#b91c1c" stroke-width="1.5"/>`),

  // ---------------- Atıştırmalık & İçecek ----------------
  "bisküvi": S(`
    <rect x="9" y="17" width="40" height="30" rx="4" transform="rotate(-8 29 32)" fill="#b45309"/>
    <rect x="15" y="20" width="40" height="30" rx="4" transform="rotate(6 35 35)" fill="#f59e0b" ${EDGE}/>
    <g fill="#b45309"><circle cx="24" cy="28" r="1.6"/><circle cx="35" cy="29" r="1.6"/><circle cx="46" cy="30" r="1.6"/>
      <circle cx="23" cy="38" r="1.6"/><circle cx="34" cy="39" r="1.6"/><circle cx="45" cy="40" r="1.6"/></g>`),

  "çikolata": S(`
    <rect x="12" y="8" width="40" height="48" rx="3" fill="#78350f"/>
    <path d="M12 21h40M12 34h40M25.3 8v33M38.6 8v33" stroke="#451a03" stroke-width="2"/>
    <path d="M10 38h44v18a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#dc2626"/>
    <path d="M10 38l6 3 6-3 6 3 6-3 6 3 6-3 6 3 2-1" stroke="#991b1b" stroke-width="1.5" fill="none"/>
    <path d="M17 50h30" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),

  "cips": bag("#dc2626", "#facc15", `
    <path d="M23 36c3-7 10-9 16-6 2 6-2 12-9 13-4 0-7-3-7-7z" fill="#facc15" stroke="#d97706" stroke-width="1.2"/>
    <path d="M28 33c2-1 4-1 6 0M27 38c2 0 4 0 6-1" stroke="#d97706" stroke-width="1" stroke-linecap="round"/>`),

  "kuruyemiş": bag("#65a30d", "#3f6212", `
    <ellipse cx="27" cy="32" rx="4.5" ry="3.2" fill="#b45309"/><ellipse cx="37" cy="33" rx="4" ry="3" fill="#92400e"/>
    <ellipse cx="31" cy="40" rx="4.6" ry="3.4" fill="#d97706"/><ellipse cx="25" cy="43" rx="3" ry="2.4" fill="#78350f"/><ellipse cx="38" cy="42" rx="3.6" ry="2.6" fill="#b45309"/>`, "#fefce8"),

  "meyve suyu": S(`
    <path d="M40 4l-4 14" stroke="#e5e7eb" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 4l-4 14" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="2 2"/>
    <rect x="17" y="16" width="30" height="44" rx="3" fill="#f97316" ${EDGE}/>
    <path d="M17 16h30l-3-5H20z" fill="#fb923c"/>
    <circle cx="32" cy="40" r="9" fill="#fff"/>
    <circle cx="32" cy="40" r="6.5" fill="#fb923c"/>
    <path d="M32 33.5v13M25.5 40h13M27.4 35.4l9.2 9.2M36.6 35.4l-9.2 9.2" stroke="#fed7aa" stroke-width="1.2"/>`),

  "ayran": S(`
    <ellipse cx="32" cy="14" rx="16" ry="4" fill="#cbd5e1"/>
    <path d="M16 14h32l-4 41a5 5 0 0 1-5 5H25a5 5 0 0 1-5-5z" fill="#f8fafc" ${EDGE}/>
    <ellipse cx="32" cy="14" rx="16" ry="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <path d="M18 32h28l-1.5 16h-25z" fill="#0ea5e9"/>
    <path d="M24 38c3-2 5 2 8 0s5 2 8 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`),

  // Maden suyu: küçük şeffaf pet şişe, yeşil kapak, kabarcıklı etiket
  "maden suyu": bottle("#16a34a", "#dcfce7", "#16a34a", `
    <g fill="none" stroke="#fff" stroke-width="1.4"><circle cx="28" cy="41" r="2.2"/><circle cx="33" cy="35" r="1.6"/><circle cx="36.5" cy="41.5" r="2.6"/></g>`),

  "dondurma": S(`
    <path d="M20 32l12 28 12-28z" fill="#d97706"/>
    <path d="M23 36l14 10M27 34l13 9M24 42l9-8M28 49l9-12" stroke="#92400e" stroke-width="1.4"/>
    <circle cx="25" cy="27" r="8" fill="#f9a8d4"/><circle cx="39" cy="27" r="8" fill="#fde68a"/><circle cx="32" cy="17" r="8.5" fill="#92400e"/>
    <path d="M28 13c1-2 3-3 5-3" stroke="#d6a46f" stroke-width="2" stroke-linecap="round" fill="none"/>`),

  "kakao": S(`
    <rect x="15" y="9" width="34" height="8" rx="2" fill="#451a03"/>
    <rect x="15" y="17" width="34" height="41" rx="3" fill="#92400e" ${EDGE}/>
    <rect x="15" y="27" width="34" height="20" fill="#fef3c7"/>
    <ellipse cx="32" cy="37" rx="8" ry="6" fill="#78350f"/>
    <path d="M24 37h16M28 32c-1 3-1 7 0 10M36 32c1 3 1 7 0 10" stroke="#b45309" stroke-width="1.3" fill="none"/>`),

  // ---------------- Temizlik ----------------
  "çamaşır deterjanı": S(`
    <rect x="21" y="7" width="13" height="8" rx="2" fill="#f97316"/>
    <path d="M13 23c0-5 3-8 8-8h15l11 9v32a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#06b6d4" ${EDGE}/>
    <rect x="38" y="25" width="6" height="16" rx="3" fill="#0e7490"/>
    <rect x="17" y="31" width="17" height="20" rx="2" fill="#fff"/>
    <circle cx="23" cy="38" r="3.2" fill="#67e8f9"/><circle cx="29" cy="43" r="2.4" fill="#22d3ee"/><circle cx="23.5" cy="46" r="1.8" fill="#67e8f9"/>`),

  "bulaşık deterjanı": S(`
    <path d="M29 4h6l1 6h-8z" fill="#facc15"/>
    <rect x="25" y="10" width="14" height="6" rx="1.5" fill="#eab308"/>
    <path d="M24 16h16l4 8v32a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V24z" fill="#22c55e" ${EDGE}/>
    <rect x="20" y="32" width="24" height="16" fill="#fff"/>
    <path d="M27 40c0-3 2-5 5-6 0 3 3 4 3 7a4 4 0 0 1-8-1z" fill="#facc15"/>
    <path d="M24.5 24v5" stroke="#bbf7d0" stroke-width="2" stroke-linecap="round"/>`),

  "tuvalet kağıdı": S(`
    <ellipse cx="12" cy="34" rx="7" ry="18" fill="#cbd5e1"/>
    <path d="M12 16h32v36H12z" fill="#e2e8f0"/>
    <path d="M12 16h32M12 52h32" stroke="#94a3b8" stroke-width="1.5"/>
    <ellipse cx="44" cy="34" rx="8" ry="18" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>
    <ellipse cx="44" cy="34" rx="3.4" ry="7.5" fill="#94a3b8"/>
    <path d="M12 52h9v8h-9z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M12 56h9" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2 2"/>
    <path d="M22 18v32M32 18v32" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2 3"/>`),

  "peçete": S(`
    <path d="M20 22c2-10 6-14 12-14s10 4 12 14z" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M32 9c-2 4-2 9 0 13" stroke="#cbd5e1" stroke-width="1.4" fill="none"/>
    <rect x="8" y="22" width="48" height="34" rx="4" fill="#0ea5e9" ${EDGE}/>
    <rect x="18" y="19" width="28" height="7" rx="3.5" fill="#0369a1"/>
    <path d="M14 46c6-4 12 4 18 0s12-4 18 0" stroke="#bae6fd" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),

  "sabun": S(`
    <rect x="8" y="30" width="44" height="24" rx="10" fill="#f472b6" ${EDGE}/>
    <rect x="14" y="34" width="32" height="9" rx="4.5" fill="#f9a8d4"/>
    <circle cx="44" cy="18" r="7" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="54" cy="28" r="4" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="32" cy="22" r="4.5" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5"/>
    <circle cx="42" cy="15.5" r="2" fill="#fff"/>`),

  "şampuan": S(`
    <rect x="23" y="5" width="18" height="10" rx="3" fill="#6d28d9"/>
    <rect x="23" y="12" width="18" height="3" fill="#5b21b6"/>
    <path d="M22 15h20c4 0 6 3 6 7v32a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V22c0-4 2-7 6-7z" fill="#a78bfa" ${EDGE}/>
    <rect x="16" y="30" width="32" height="18" fill="#fff"/>
    <path d="M26 44c-1-6 6-8 6-12 0 4 7 6 6 12" stroke="#8b5cf6" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M21 20v6" stroke="#ede9fe" stroke-width="2.4" stroke-linecap="round"/>`),

  "diş macunu": S(`
    <path d="M8 26h36l10 6v4l-10 6H8z" fill="#f8fafc" ${EDGE}/>
    <path d="M8 26h12v16H8z" fill="#2563eb"/>
    <path d="M20 30h22" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
    <rect x="54" y="30" width="5" height="8" rx="1.5" fill="#1d4ed8"/>
    <path d="M10 52h40" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
    <path d="M38 52v-6M42 52v-6M46 52v-6" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round"/>`),

  "çöp poşeti": S(`
    <path d="M26 16c-2-5 1-9 6-9s8 4 6 9" stroke="#334155" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M26 16h12c10 6 16 16 16 26 0 12-10 18-22 18S10 54 10 42c0-10 6-20 16-26z" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
    <path d="M28 16l4 6 4-6" stroke="#475569" stroke-width="2" fill="none"/>
    <path d="M18 36c1-6 5-11 9-14" stroke="#64748b" stroke-width="3" stroke-linecap="round" fill="none"/>`)
};

// Katalog dışı kelimeler → mevcut çizim
window.IKON_ALIAS = {
  "kaşar": "peynir", "beyaz peynir": "peynir", "lor": "peynir", "labne": "peynir",
  "simit": "ekmek", "pide": "ekmek", "lavaş": "ekmek", "bazlama": "ekmek", "poğaça": "ekmek", "açma": "ekmek",
  "dana": "kuşbaşı", "kuzu": "kuşbaşı", "et": "kuşbaşı", "biftek": "kuşbaşı", "köfte": "kıyma", "hindi": "tavuk", "piliç": "tavuk",
  "sosis": "sucuk", "pastırma": "sucuk", "salam": "sucuk",
  "mandalina": "portakal", "greyfurt": "portakal", "turşu": "salatalık", "kabak": "salatalık",
  "yağ": "ayçiçek yağı", "sıvı yağ": "ayçiçek yağı", "mısırözü": "ayçiçek yağı",
  "fasulye": "nohut", "barbunya": "nohut", "pekmez": "bal", "tahin": "bal", "ketçap": "salça", "mayonez": "salça",
  "kraker": "bisküvi", "kek": "bisküvi", "gofret": "çikolata", "lokum": "çikolata",
  "fındık": "kuruyemiş", "fıstık": "kuruyemiş", "ceviz": "kuruyemiş", "badem": "kuruyemiş", "çekirdek": "kuruyemiş",
  "soda": "maden suyu", "kola": "maden suyu", "gazoz": "maden suyu", "süt tozu": "süt", "kefir": "ayran",
  "deterjan": "çamaşır deterjanı", "yumuşatıcı": "çamaşır deterjanı", "çamaşır suyu": "çamaşır deterjanı",
  "mendil": "peçete", "ıslak mendil": "peçete", "kağıt havlu": "tuvalet kağıdı", "havlu kağıt": "tuvalet kağıdı",
  "sıvı sabun": "sabun", "duş jeli": "şampuan", "diş fırçası": "diş macunu", "çöp torbası": "çöp poşeti",
  "baharat": "tuz", "karabiber": "tuz", "pul biber": "tuz", "nescafe": "kahve", "türk kahvesi": "kahve"
};
})();
