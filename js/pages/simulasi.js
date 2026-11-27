// Halaman simulasi
VIEW.simulasi = function () {
  latihan(
    'Simulasi modus',
    'Semua pesan di bawah ini rekaan untuk latihan. Apakah pesan ini aman atau modus judi online?',
    SIM,
    (s) => `<div class="msg"><b>${s[0]}</b><br>${s[1]}</div>`,
    [
      ['Modus judol', 1],
      ['Pesan biasa', 0],
    ],
    (s) => s[2],
    (s) => s[3],
    'sim',
    'cerita',
  );
};

render();
