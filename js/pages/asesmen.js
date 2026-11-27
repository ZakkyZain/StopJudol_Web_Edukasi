// Halaman asesmen
VIEW.asesmen = function () {
  if (!S.pre)
    return formTes(
      'Asesmen mandiri',
      'Jawab sesuai pemahaman Anda saat ini. Pembahasan diberikan setelah evaluasi akhir.',
      (a) => (S.pre = a),
    );
  const n = score(S.pre),
    v = perDim(S.pre),
    low = DIM.filter((_, i) => v[i] < 100);
  app.innerHTML = `<h2>Pemahaman awal Anda</h2><div class="card"><div class="big">${n}</div><p><b>${level(n)}</b></p>${bars(v)}<p>${low.length ? 'Beri perhatian lebih pada: ' + low.join(', ') + '.' : 'Semua jawaban tepat. Materi tetap berguna untuk memperkuat pemahaman.'}</p><a class="btn" href="materi.html">Pelajari materi</a></div>`;
};

render();
