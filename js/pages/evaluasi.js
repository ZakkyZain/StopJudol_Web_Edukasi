// Halaman evaluasi
// N-gain ternormalisasi (Hake); tidak terdefinisi bila skor awal 100
const ngain = (a, b) => (a === 100 ? null : (b - a) / (100 - a));

VIEW.evaluasi = function () {
  const d = done(),
    kurang = ['asesmen', 'materi', 'simulasi', 'cerita', 'kuis'].filter((k) => !d[k]);
  if (kurang.length) {
    const tahap = [
      ['asesmen', 'Asesmen mandiri', '10 soal untuk mengukur pemahaman awal'],
      ['materi', 'Materi singkat', 'Tandai selesai semua topik'],
      ['simulasi', 'Simulasi modus', 'Bedakan pesan biasa dan jebakan'],
      ['cerita', 'Cerita Raka', 'Selesaikan satu alur cerita'],
      ['kuis', 'Kuis interaktif', 'Tentukan mitos atau fakta'],
    ];
    app.innerHTML = `<h2>Evaluasi belum terbuka</h2><div class="card tinggi"><div class="gambar"><img class="art" src="assets/img/evaluasi.jpg" alt="Dua orang mengacungkan jempol di samping perisai bercentang" width="800" height="597"></div><p><b>${tahap.length - kurang.length} dari ${tahap.length} tahap selesai.</b> Selesaikan semuanya untuk membuka evaluasi akhir.</p><ul class="tahap">${tahap.map(([k, nama, ket]) => `<li><div><b>${nama}</b><br><span class="mut">${ket}</span></div>${d[k] ? '<span class="badge on">Selesai</span>' : `<a class="btn alt" href="${url(k)}">Kerjakan</a>`}</li>`).join('')}</ul></div>`;
    return;
  }
  if (!S.post)
    return formTes(
      'Evaluasi akhir',
      'Soalnya sama dengan asesmen awal agar hasilnya bisa dibandingkan.',
      (a) => (S.post = a),
    );
  const a = score(S.pre),
    b = score(S.post),
    g = ngain(a, b),
    va = perDim(S.pre),
    vb = perDim(S.post);
  const kat =
    g === null
      ? 'Tidak dihitung (skor awal sudah 100)'
      : g < 0
        ? g.toFixed(2) + ' (menurun)'
        : g.toFixed(2) + ' (' + (g >= 0.7 ? 'tinggi' : g >= 0.3 ? 'sedang' : 'rendah') + ')';
  app.innerHTML = `<h2>Hasil evaluasi</h2><div class="card"><div class="row" style="gap:32px"><div>Awal<div class="big">${a}</div></div><div>Akhir<div class="big">${b}</div></div></div><p><b>${level(b)}</b>. Perubahan ${b - a > 0 ? '+' : ''}${b - a} poin. N-gain: ${kat}.</p><p class="mut">Simulasi: ${S.sim}. Kuis: ${S.kuis}.</p><div class="tbl"><table><tr><th>Aspek</th><th>Awal</th><th>Akhir</th></tr>${DIM.map((x, i) => `<tr><td>${x}</td><td>${va[i]}%</td><td>${vb[i]}%</td></tr>`).join('')}</table></div></div><h3>Pembahasan</h3>${TES.map((t, i) => `<div class="card"><p><b>${i + 1}. ${t[1]}</b></p>${S.post[i] !== t[3] ? `<div class="opt wrong">Jawaban Anda: ${t[2][S.post[i]]}</div>` : ''}<div class="opt right">Jawaban tepat: ${t[2][t[3]]}</div></div>`).join('')}<button class="alt" id="reset">Hapus hasil dan mulai ulang</button>`;
  $('#reset').onclick = async () => {
    S = { pre: null, post: null, read: [], sim: null, kuis: null, cerita: null };
    save();
    await pushRemote(); // tunggu database selesai sebelum pindah halaman
    location.href = 'index.html';
  };
};

render();
