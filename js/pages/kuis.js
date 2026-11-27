// Halaman kuis
VIEW.kuis = function () {
  latihan(
    'Kuis interaktif',
    'Tentukan apakah pernyataan berikut mitos atau fakta.',
    KUIS,
    (q) => `<h3>${q[0]}</h3>`,
    [
      ['Fakta', 1],
      ['Mitos', 0],
    ],
    (q) => q[1],
    (q) => q[2],
    'kuis',
    'evaluasi',
  );
};

render();
