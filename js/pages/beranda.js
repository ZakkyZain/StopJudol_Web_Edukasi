// Halaman beranda
VIEW.beranda = function () {
  const d = done(),
    next = PAGES.find((p) => d[p[0]] === false);
  const tile = (href, art, t, x) =>
    `<a href="${url(href)}">${art}<div><b>${t}</b><br><span class="mut">${x}</span></div></a>`;
  // Gambar Beranda ada di folder assets/img/. Untuk mengganti, timpa file dengan nama yang sama.
  const gambar = (file, ket, w, h) =>
    `<img class="art" src="assets/img/${file}.jpg" alt="${ket}" width="${w}" height="${h}">`;
  const badge = (on, t) => `<span class="badge${on ? ' on' : ''}">${on ? '✓ ' : ''}${t}</span>`;
  app.innerHTML = `<div class="hero"><div><h1>Kenali modusnya sebelum terjebak.</h1><p>Ukur pemahaman, pelajari cara kerja judi online, latih kewaspadaan, lalu lihat perkembangan Anda.</p><a class="btn" href="${url(next ? next[0] : 'evaluasi')}">${!S.pre ? 'Mulai asesmen mandiri' : next ? 'Lanjutkan belajar' : 'Lihat hasil evaluasi'}</a></div>${gambar('beranda-utama', 'Rambu Stop Judol dikelilingi simbol perjudian', 1050, 696)}</div><div class="tiles">${tile('materi', gambar('materi', 'Timbangan dengan uang terbakar di satu sisi', 800, 597), 'Materi singkat', MATERI.length + ' topik dan kalkulator kerugian')}${tile('simulasi', gambar('simulasi', 'Koin pada kail pancing di samping ponsel berisi formulir masuk', 800, 597), 'Simulasi modus', 'Bedakan jebakan dari pesan biasa')}${tile('cerita', gambar('cerita', 'Seseorang murung di depan ponsel retak bertanda peringatan', 800, 597), 'Cerita Raka', 'Pilihan Anda menentukan akhirnya')}${tile('evaluasi', gambar('evaluasi', 'Dua orang mengacungkan jempol di samping perisai bercentang', 800, 597), 'Evaluasi', 'Bandingkan skor awal dan akhir')}</div><div class="card"><h3>Lencana Anda</h3><div class="badges">${badge(d.asesmen, 'Kenal Diri')}${badge(d.materi, 'Pembelajar')}${badge(S.sim >= 80, 'Peka Modus')}${badge(d.cerita, 'Penentu Pilihan')}${badge(S.kuis >= 80, 'Pemecah Mitos')}${badge(d.evaluasi, 'Tuntas')}</div></div><h2 style="margin-top:24px">Berita terbaru</h2><div class="grid2">${BERITA.slice(0, 2).map(kartuBerita).join('')}</div><a class="btn alt" href="berita.html">Semua berita</a>`;
};

render();
