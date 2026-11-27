// Semua ilustrasi SVG
// Ilustrasi orisinal, digambar dengan SVG
const svg = (label, bg, body) =>
  `<svg class="art" viewBox="0 0 240 150" role="img" aria-label="${label}"><rect width="240" height="150" fill="${bg}"/>${body}</svg>`;
const person = (x, y, c) =>
  `<circle cx="${x}" cy="${y}" r="15" fill="#f2c29b"/><path d="M${x - 25} ${y + 58}q0-40 25-40t25 40z" fill="${c}"/>`;
const coin = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="11" fill="#ffd166" stroke="#b8860b" stroke-width="3"/>`;
const phone = (x, y, inner) =>
  `<rect x="${x}" y="${y}" width="70" height="116" rx="10" fill="#16302f"/><rect x="${x + 5}" y="${y + 10}" width="60" height="94" rx="4" fill="#f4faf8"/>${inner}`;
const warn = (x, y) =>
  `<path d="M${x} ${y}l26 45h-52z" fill="#e5483d"/><path d="M${x} ${y + 15}v15M${x} ${y + 36}v3" stroke="#fff" stroke-width="5"/>`;
const ART = {
  materi: [
    svg(
      'Timbangan yang lebih berat ke pihak penyelenggara',
      '#e4eefb',
      '<path d="M120 30v100M85 132h70" stroke="#16302f" stroke-width="7"/><path d="M45 38L195 76" stroke="#16302f" stroke-width="6"/><path d="M25 80h40M45 38L25 80M45 38l20 42M175 120h40M195 76l-20 44M195 76l20 44" stroke="#16302f" stroke-width="3" fill="none"/>' +
        coin(45, 69) +
        coin(186, 108) +
        coin(204, 108) +
        coin(195, 93),
    ),
    svg(
      'Kail pancing dengan umpan koin di depan ponsel',
      '#fdf0d5',
      phone(30, 22, '<path d="M45 55h40M45 70h40M45 85h25" stroke="#9bb5b0" stroke-width="6"/>') +
        '<path d="M175 0v82q0 24-22 24-20 0-20-20l10 8" stroke="#16302f" stroke-width="5" fill="none"/>' +
        coin(175, 54),
    ),
    svg(
      'Seseorang termenung di samping dompet kosong',
      '#eee8f6',
      person(75, 60, '#6c5b9c') +
        '<rect x="135" y="78" width="74" height="48" rx="7" fill="#7a4e2d"/><rect x="175" y="92" width="40" height="20" rx="5" fill="#a5714a"/><path d="M95 32q8-20 22-8t28-6" stroke="#16302f" stroke-width="3" fill="none" stroke-dasharray="5 5"/>',
    ),
    svg(
      'Palu hakim',
      '#f6e9e2',
      '<g transform="rotate(-32 115 70)"><rect x="75" y="38" width="80" height="34" rx="6" fill="#8a5a36"/><rect x="108" y="72" width="14" height="66" rx="5" fill="#a8744c"/></g><rect x="135" y="116" width="76" height="16" rx="4" fill="#16302f"/>',
    ),
    svg(
      'Perisai bercentang melindungi dua orang',
      '#e5f3e9',
      person(48, 75, '#0b6e62') +
        person(192, 75, '#d9822b') +
        '<path d="M120 22l42 15v37q-4 36-42 56-38-20-42-56V37z" fill="#1d7a3a"/><path d="M101 74l14 14 27-30" stroke="#fff" stroke-width="9" fill="none"/>',
    ),
  ],
};
ART.materi.push(
  svg(
    'Lingkaran panah yang mengurung seseorang',
    '#eee8f6',
    person(120, 62, '#6c5b9c') +
      '<path d="M63 75a57 57 0 0 1 100-37M177 75a57 57 0 0 1-100 37" stroke="#16302f" stroke-width="7" fill="none"/><path d="M152 42h22V20zM88 108H66v22z" fill="#16302f"/>',
  ),
  svg(
    'Kartu bank dilindungi gembok',
    '#e4eefb',
    '<rect x="35" y="45" width="120" height="76" rx="10" fill="#2f6f9f"/><path d="M35 67h120" stroke="#16302f" stroke-width="13"/><path d="M52 100h45" stroke="#fff" stroke-width="7"/><path d="M164 80V65a17 17 0 0 1 34 0v15" stroke="#16302f" stroke-width="8" fill="none"/><rect x="154" y="78" width="54" height="43" rx="7" fill="#e5483d"/>',
  ),
  svg(
    'Dua orang berbincang dengan balon percakapan',
    '#e5f3e9',
    person(62, 75, '#0b6e62') +
      person(178, 75, '#d9822b') +
      '<path d="M72 18h96v38h-37l-14 14v-14H72z" fill="#fff" stroke="#16302f" stroke-width="4"/><path d="M92 37h56" stroke="#1d7a3a" stroke-width="6" stroke-dasharray="10 8"/>',
  ),
);
// Thumbnail orisinal per berita (urutan sama dengan BERITA)
const teks = (x, y, t, n, c) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-weight="800" fill="${c}">${t}</text>`;
const kartuBank = (x, y) =>
  `<rect x="${x}" y="${y}" width="76" height="48" rx="7" fill="#2f6f9f"/><path d="M${x} ${y + 13}h76" stroke="#16302f" stroke-width="9"/>`;
const gembok = (x, y) =>
  `<path d="M${x - 14} ${y}v-14a14 14 0 0 1 28 0v14" stroke="#16302f" stroke-width="7" fill="none"/><rect x="${x - 23}" y="${y}" width="46" height="36" rx="6" fill="#e5483d"/>`;
const THUMB = [
  svg(
    'Ilustrasi rekening diblokir',
    '#f6e9e2',
    kartuBank(25, 30) +
      kartuBank(43, 47) +
      gembok(105, 75) +
      coin(65, 120) +
      coin(88, 124) +
      teks(180, 72, '322', 40, '#16302f') +
      teks(180, 94, 'rekening diblokir', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi konten ditindak',
    '#e5f3e9',
    '<rect x="22" y="28" width="104" height="90" rx="8" fill="#16302f"/><rect x="28" y="44" width="92" height="68" fill="#f4faf8"/><circle cx="74" cy="78" r="24" stroke="#e5483d" stroke-width="8" fill="none"/><path d="M57 61l34 34" stroke="#e5483d" stroke-width="8"/>' +
      teks(181, 72, '4 juta+', 29, '#16302f') +
      teks(181, 94, 'konten ditindak', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi bank memblokir rekening',
    '#e4eefb',
    '<path d="M22 55l54-30 54 30z" fill="#16302f"/><path d="M38 62v45M62 62v45M90 62v45M114 62v45" stroke="#16302f" stroke-width="10"/><path d="M22 116h108" stroke="#16302f" stroke-width="10"/>' +
      gembok(116, 88) +
      teks(188, 72, '39.923', 27, '#16302f') +
      teks(188, 94, 'rekening diblokir', 11, '#16302f'),
  ),
  svg(
    'Ilustrasi pemantauan 24 jam',
    '#eee8f6',
    '<circle cx="72" cy="75" r="45" fill="#fff" stroke="#16302f" stroke-width="7"/><path d="M72 46v31l22 13" stroke="#e5483d" stroke-width="7" fill="none"/>' +
      teks(180, 72, '24 jam', 28, '#16302f') +
      teks(180, 94, 'pemantauan', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi kode pembayaran diblokir',
    '#e5f3e9',
    '<path d="M30 35h32v32H30zM82 35h32v32H82zM30 87h32v32H30z" fill="none" stroke="#16302f" stroke-width="9"/><path d="M80 87h14v14H80zM100 105h16v16h-16z" fill="#16302f"/>' +
      gembok(112, 90) +
      teks(180, 72, 'QRIS', 30, '#16302f') +
      teks(180, 94, 'disalahgunakan', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi bantuan sosial ditinjau',
    '#fdf0d5',
    '<rect x="28" y="62" width="82" height="58" rx="5" fill="#a5714a"/><path d="M28 80h82M69 62v58" stroke="#16302f" stroke-width="5"/>' +
      warn(108, 30) +
      teks(180, 72, 'Bansos', 26, '#16302f') +
      teks(180, 94, 'ditindaklanjuti', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi bola dan deposit judi saat Piala Dunia',
    '#fdf0d5',
    '<circle cx="68" cy="75" r="43" fill="#fff" stroke="#16302f" stroke-width="5"/><path d="M68 58l17 12-7 20H58l-7-20zM68 58V33M85 70l24-8M78 90l15 21M58 90l-15 21M51 70l-24-8" stroke="#16302f" stroke-width="4" fill="none"/>' +
      warn(112, 86) +
      teks(184, 72, 'Rp1,02 T', 25, '#16302f') +
      teks(184, 94, 'deposit terkait', 12, '#16302f'),
  ),
  svg(
    'Ilustrasi wajah palsu untuk verifikasi',
    '#f6e9e2',
    person(72, 62, '#6c5b9c') +
      '<path d="M25 40V22h20M99 22h20v18M25 108v18h20M99 126h20v-18" stroke="#e5483d" stroke-width="6" fill="none"/>' +
      teks(180, 72, 'Deepfake', 23, '#16302f') +
      teks(180, 94, 'modus verifikasi', 12, '#16302f'),
  ),
];
// Latihan bertahap dengan umpan balik langsung (dipakai kuis dan simulasi)
// Ilustrasi kuis: urutannya sejajar dengan KUIS dan tidak membocorkan jawaban
const KUIS_ART = [
  // 1. jam tertentu lebih mudah menang
  svg(
    'Jam dinding, ponsel, dan tanda tanya',
    '#eee8f6',
    '<circle cx="68" cy="75" r="46" fill="#fff" stroke="#16302f" stroke-width="7"/><path d="M68 45v30l23 15" stroke="#6c5b9c" stroke-width="7" fill="none"/>' +
      phone(142, 17, teks(177, 91, '?', 48, '#6c5b9c')),
  ),
  // 2. kemenangan awal mendorong terus bermain
  svg(
    'Piala kemenangan dikelilingi panah berulang',
    '#fdf0d5',
    '<path d="M97 45h46v22q0 25-23 25t-23-25z" fill="#ffd166" stroke="#16302f" stroke-width="4"/><path d="M97 52H83q0 22 18 23M143 52h14q0 22-18 23M120 92v17M101 112h38" stroke="#16302f" stroke-width="5" fill="none"/>' +
      '<path d="M66 99a60 60 0 0 1 8-62M174 51a60 60 0 0 1-8 62" stroke="#0b6e62" stroke-width="7" fill="none"/><path d="M63 31l23-4-4 23zM177 119l-23 4 4-23z" fill="#0b6e62"/>',
  ),
  // 3. nominal kecil dan hukum
  svg(
    'Satu koin kecil di samping palu hakim',
    '#f6e9e2',
    coin(55, 105) +
      teks(55, 80, 'Rp kecil', 13, '#16302f') +
      '<g transform="rotate(-32 160 65)"><rect x="125" y="35" width="72" height="32" rx="6" fill="#8a5a36"/><rect x="154" y="67" width="14" height="62" rx="5" fill="#a8744c"/></g><rect x="135" y="122" width="78" height="14" rx="4" fill="#16302f"/>',
  ),
  // 4. kalah berkali-kali lalu menang
  svg(
    'Deretan kekalahan diikuti hasil yang belum diketahui',
    '#e4eefb',
    [28, 72, 116, 160]
      .map(
        (x) =>
          `<rect x="${x - 18}" y="55" width="36" height="42" rx="6" fill="#fff" stroke="#16302f" stroke-width="3"/><path d="M${x - 8} 68l16 16M${x + 8} 68l-16 16" stroke="#e5483d" stroke-width="5"/>`,
      )
      .join('') +
      '<rect x="188" y="51" width="40" height="50" rx="6" fill="#ffd166" stroke="#16302f" stroke-width="3"/>' +
      teks(208, 87, '?', 30, '#16302f') +
      teks(94, 126, 'kalah, kalah, kalah...', 13, '#16302f'),
  ),
  // 5. melaporkan rekening penampung
  svg(
    'Kartu rekening diperiksa dengan kaca pembesar',
    '#e5f3e9',
    '<rect x="30" y="35" width="130" height="82" rx="10" fill="#2f6f9f"/><path d="M30 58h130" stroke="#16302f" stroke-width="13"/><path d="M46 94h55" stroke="#fff" stroke-width="7"/>' +
      '<circle cx="160" cy="84" r="32" fill="#fff" fill-opacity=".85" stroke="#16302f" stroke-width="7"/><path d="M183 108l26 26" stroke="#16302f" stroke-width="11"/>' +
      coin(150, 84) +
      coin(170, 84),
  ),
  // 6. influencer mempromosikan judi
  svg(
    'Seseorang berpromosi dengan pengeras suara di media sosial',
    '#fdf0d5',
    person(55, 70, '#d9822b') +
      '<path d="M88 75l45-25v62L88 91z" fill="#e5483d" stroke="#16302f" stroke-width="4"/><path d="M100 95l8 26" stroke="#16302f" stroke-width="8"/><path d="M145 63l15-9M148 81h18M145 99l15 9" stroke="#16302f" stroke-width="5"/>' +
      '<rect x="172" y="50" width="52" height="62" rx="8" fill="#fff" stroke="#16302f" stroke-width="3"/><path d="M198 91c-27-17-9-35 0-21 9-14 27 4 0 21z" fill="#e5483d"/>',
  ),
];
