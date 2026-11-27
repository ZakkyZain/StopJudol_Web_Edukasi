// Halaman kamus
VIEW.kamus = function () {
  app.innerHTML = `<div class="grid2"><section><h2>Kamus istilah</h2><div class="card">${KAMUS.map((k) => `<p><b>${k[0]}</b><br>${k[1]}</p>`).join('')}</div></section><section><h2>Tanya jawab</h2>${TANYA.map((q) => `<details class="card"><summary>${q[0]}</summary><p style="margin-top:10px">${q[1]}</p></details>`).join('')}</section></div>`;
};

render();
