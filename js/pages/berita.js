// Halaman berita
VIEW.berita = function () {
  app.innerHTML = `<h2>Berita dan data judi online</h2><p class="mut">Ringkasan berita hingga 26 November 2026. Daftar ini tidak diperbarui otomatis.</p><h3>Data PPATK, Januari–Juni 2026</h3><div class="stats">${ANGKA.map((a) => `<div class="card"><b>${a[0]}</b><br>${a[1]}</div>`).join('')}</div><p class="mut">Perputaran dana bukan jumlah kerugian pemain. Sumber: <a href="${BERITA.find((b) => b[3] === 'Siaran pers PPATK')[4]}" target="_blank" rel="noopener">siaran pers PPATK, 4 Agustus 2026</a>.</p><div class="grid2">${BERITA.map(kartuBerita).join('')}</div>`;
};

render();
