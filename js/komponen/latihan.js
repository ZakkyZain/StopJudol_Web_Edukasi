// Latihan bertahap: dipakai Kuis dan Simulasi
function latihan(title, intro, items, view, labels, answer, why, key, next) {
  let i = 0,
    b = 0;
  const step = () => {
    if (i === items.length) {
      S[key] = Math.round((b / items.length) * 100);
      save();
      app.innerHTML = `<h2>${title} selesai</h2><div class="card${key === 'kuis' ? ' tinggi tengah' : ''}">${key === 'kuis' ? `<div class="gambar">${ART.materi[4]}</div>` : ''}<div class="big">${S[key]}</div><p>${b} dari ${items.length} jawaban tepat.</p><div class="row"><a class="btn" href="${url(next)}">Lanjut ke ${next}</a><button class="alt" id="again">Ulangi</button></div></div>`;
      $('#again').onclick = () => {
        i = 0;
        b = 0;
        step();
      };
      return;
    }
    const it = items[i];
    const kuis = key === 'kuis';
    const atas = kuis
      ? `<div class="langkah" aria-hidden="true">${items.map((_, n) => `<i class="${n <= i ? 'isi' : ''}"></i>`).join('')}</div>`
      : '';
    app.innerHTML = `<h2>${title}</h2><p>${intro}</p><div class="card${kuis ? ' tinggi' : ''}">${atas}<p class="mut">${i + 1} dari ${items.length}</p>${kuis ? `<div class="gambar">${KUIS_ART[i]}</div>` : ''}${view(it)}<div class="row jawab">${labels.map(([t, v]) => `<button class="alt" data-v="${v}">${t}</button>`).join('')}</div><div id="out" aria-live="polite"></div></div>`;
    app.querySelectorAll('[data-v]').forEach(
      (x) =>
        (x.onclick = () => {
          const ok = (x.dataset.v === '1') === answer(it);
          if (ok) b++;
          app.querySelectorAll('[data-v]').forEach((y) => (y.disabled = true));
          const benar = labels.find((l) => l[1] === (answer(it) ? 1 : 0))[0];
          $('#out').innerHTML =
            `<div class="fb ${ok ? 'y' : 'n'}"><b>${ok ? 'Tepat.' : 'Belum tepat.'}</b> Jawaban: ${benar}. ${why(it)}</div><button id="nx">${i + 1 === items.length ? 'Lihat hasil' : 'Berikutnya'}</button>`;
          $('#nx').onclick = () => {
            i++;
            step();
          };
        }),
    );
  };
  step();
}
