// Halaman cerita
VIEW.cerita = function () {
  const show = (k) => {
    const n = CERITA[k],
      end = k[0] === 'x';
    if (end) {
      S.cerita = k;
      save();
    }
    app.innerHTML = `<h2>Cerita Raka</h2><p>Tokoh dan kejadian ini rekaan. Pilih tindakan Raka.</p><div class="banner"><img class="art" src="assets/img/cerita.jpg" alt="Seseorang murung di depan ponsel retak bertanda peringatan" width="800" height="597"></div><div class="card story" aria-live="polite"><p>${n[0]}</p>${
      end
        ? `<div class="fb ${n[1] ? 'y' : 'n'}">${n[2]}</div><button class="alt" id="ulang">Coba pilihan lain</button><a class="btn" href="kuis.html">Lanjut ke kuis</a>`
        : n
            .slice(1)
            .map((c) => `<button class="alt" data-go="${c[1]}">${c[0]}</button>`)
            .join('')
    }</div>`;
    app.querySelectorAll('[data-go]').forEach((x) => (x.onclick = () => show(x.dataset.go)));
    if (end) $('#ulang').onclick = () => show('a');
  };
  show('a');
};

render();
