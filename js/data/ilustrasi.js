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
// Gambar materi berupa file di assets/img/materi/ (urutannya sejajar dengan MATERI)
const gambarMateri = ([file, ket]) =>
  `<img class="art" src="assets/img/materi/${file}.svg" alt="${ket}" width="480" height="300">`;
const ART = {
  materi: [
    [
      'rugi',
      'Contoh rata-rata: saldo Rp100 ribu dengan pengembalian 90 persen yang diputar ulang menjadi Rp90 ribu, Rp81 ribu, lalu Rp72,9 ribu',
    ],
    [
      'modus',
      'Satu pesan promosi dengan empat tanda bahaya: janji pasti, umpan bonus, desakan waktu, dan tautan samaran',
    ],
    [
      'dampak',
      'Deretan domino roboh: dampak keuangan, psikologis, sosial, serta studi dan kerja saling berkaitan',
    ],
    [
      'hukum',
      'Ringkasan aturan: menawarkan atau menyelenggarakan judi KUHP Pasal 426, ikut bermain KUHP Pasal 427, menyebarkan muatan judi secara elektronik UU ITE Pasal 27 ayat 2. Cek naskah resmi terbaru',
    ],
    [
      'lindungi',
      'Empat pelindung: blokir akun promosi, laporkan situsnya, rahasiakan OTP dan PIN, punya teman cerita',
    ],
    [
      'sulit-berhenti',
      'Lingkaran pasang taruhan, merasa hampir menang, tetap kalah, lalu ingin balas kekalahan. Diputus dengan mencari dukungan',
    ],
    [
      'rekening',
      'Rekening, KTP, dan kode OTP: jangan dipinjamkan, dikirim untuk hal tidak jelas, atau dibacakan ke siapa pun',
    ],
    [
      'mendampingi',
      'Contoh percakapan: Dina menyampaikan yang ia lihat, Bayu mengaku malu, Dina mengajak memikirkan satu langkah dulu',
    ],
  ].map(gambarMateri),
};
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
  // 7. hampir menang
  svg(
    'Tiga kotak permainan: dua simbol sama dan satu berbeda',
    '#eee8f6',
    [35, 95, 155]
      .map(
        (x) =>
          `<rect x="${x}" y="35" width="50" height="70" rx="8" fill="#fff" stroke="#16302f" stroke-width="4"/>`,
      )
      .join('') +
      '<circle cx="60" cy="70" r="15" fill="#6c5b9c"/><circle cx="120" cy="70" r="15" fill="#6c5b9c"/><path d="M180 52l17 31h-34z" fill="#d9822b"/>' +
      teks(120, 130, 'nyaris sama...', 13, '#16302f'),
  ),
  // 8. meminjamkan rekening demi imbalan
  svg(
    'Kartu rekening berpindah di antara dua orang disertai koin imbalan',
    '#e4eefb',
    person(40, 65, '#2f6f9f') +
      person(200, 65, '#d9822b') +
      '<rect x="88" y="62" width="64" height="42" rx="6" fill="#0b6e62" stroke="#16302f" stroke-width="3"/><path d="M88 76h64" stroke="#16302f" stroke-width="7"/><path d="M98 92h27" stroke="#fff" stroke-width="5"/>' +
      '<path d="M94 45h50M135 36l11 9-11 9M146 122H98M107 113l-11 9 11 9" stroke="#16302f" stroke-width="4" fill="none"/>' +
      coin(165, 122),
  ),
  // 9. promosi disamarkan
  svg(
    'Koper kerja dan stik gim dengan tanda tanya',
    '#fdf0d5',
    '<path d="M48 55V42h38v13" stroke="#16302f" stroke-width="6" fill="none"/><rect x="25" y="55" width="84" height="62" rx="9" fill="#a8744c" stroke="#16302f" stroke-width="4"/><path d="M25 82h84" stroke="#16302f" stroke-width="4"/>' +
      '<rect x="132" y="62" width="86" height="48" rx="24" fill="#2f6f9f" stroke="#16302f" stroke-width="4"/><path d="M151 86h22M162 75v22" stroke="#fff" stroke-width="6"/><circle cx="193" cy="79" r="5" fill="#ffd166"/><circle cx="203" cy="94" r="5" fill="#ffd166"/>' +
      teks(121, 46, '?', 38, '#16302f'),
  ),
  // 10. mendampingi teman
  svg(
    'Dua orang sedang bercakap-cakap',
    '#e5f3e9',
    person(55, 88, '#0b6e62') +
      person(185, 88, '#6c5b9c') +
      '<path d="M62 12h50a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H88L72 66V52H62a10 10 0 0 1-10-10V22a10 10 0 0 1 10-10z" fill="#fff" stroke="#16302f" stroke-width="3"/>' +
      '<path d="M130 24h50a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10h-2v13l-18-13h-30a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10z" fill="#fff" stroke="#16302f" stroke-width="3"/>' +
      teks(87, 37, '...', 24, '#16302f') +
      teks(155, 46, '...', 24, '#16302f'),
  ),
];
