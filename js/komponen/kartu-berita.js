// Kartu berita: dipakai Beranda dan Berita
const kartuBerita = (b) =>
  `<article class="card news">${THUMB[BERITA.indexOf(b)]}<div><p class="mut" style="margin:0">${b[0]}</p><h3>${b[1]}</h3><p>${b[2]}</p><a href="${b[4]}" target="_blank" rel="noopener">Baca di ${b[3]}</a></div></article>`;
