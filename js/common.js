// Penyimpanan progres, navigasi, dan fungsi bersama
const KEY = 'stopjudol-v1';
let S = { pre: null, post: null, read: [], sim: null, kuis: null, cerita: null };
try {
  Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
  drawNav();
};
const $ = (s) => document.querySelector(s),
  app = $('#app');
const done = () => ({
  asesmen: !!S.pre,
  materi: S.read.length === MATERI.length,
  simulasi: S.sim !== null,
  cerita: S.cerita !== null,
  kuis: S.kuis !== null,
  evaluasi: !!S.post,
});
const PAGES = [
  ['beranda', 'Beranda'],
  ['asesmen', 'Asesmen'],
  ['materi', 'Materi'],
  ['simulasi', 'Simulasi'],
  ['cerita', 'Cerita'],
  ['kuis', 'Kuis'],
  ['evaluasi', 'Evaluasi'],
  ['berita', 'Berita'],
  ['kamus', 'Kamus'],
];
const url = (k) => (k === 'beranda' ? 'index.html' : k + '.html');
const route = () => $('#app').dataset.page;
function drawNav() {
  const d = done(),
    r = route();
  const t = Object.values(d),
    p = Math.round((t.filter(Boolean).length / t.length) * 100);
  $('#nav').innerHTML =
    '<div class="tabs">' +
    PAGES.map(
      ([k, n]) =>
        `<a href="${url(k)}"${k === r ? ' aria-current="page"' : ''}>${n}${d[k] ? '<i class="cek" role="img" aria-label="selesai"></i>' : ''}</a>`,
    ).join('') +
    `</div><div class="mut prog">Progres belajar ${p}%<div class="bar"><i style="width:${p}%"></i></div></div>`;
  // geser deretan tab agar tab aktif terlihat di layar sempit
  const bx = $('.tabs'),
    on = bx.querySelector('[aria-current]');
  bx.scrollLeft +=
    on.getBoundingClientRect().left -
    bx.getBoundingClientRect().left -
    (bx.clientWidth - on.offsetWidth) / 2;
}

// Tiap file di js/pages/ mengisi VIEW untuk halamannya, lalu memanggil render()
const VIEW = {};
function render() {
  drawNav();
  VIEW[route()]();
  scrollTo(0, 0);
}
