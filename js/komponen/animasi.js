// Animasi (semua halaman): isi muncul saat di-scroll atau diganti, dan skor menghitung naik.
// Saat halaman baru dibuka, isi yang sudah terlihat langsung tampil agar pindah halaman tidak terasa lambat.
// Isi tidak pernah disembunyikan lewat CSS, jadi tetap terbaca bila animasi tidak berjalan.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // muncul dari bawah ketika pertama kali masuk layar, termasuk saat di-scroll
  const pengamat = new IntersectionObserver((daftar) => {
    daftar
      .filter((d) => d.isIntersecting)
      .forEach((d, i) => {
        pengamat.unobserve(d.target);
        d.target.animate([{ opacity: 0, transform: 'translateY(12px)' }, {}], {
          duration: 300,
          delay: Math.min(i * 40, 160),
          easing: 'ease-out',
          fill: 'backwards',
        });
      });
  });
  const hitungNaik = (el) => {
    const akhir = Number(el.textContent);
    if (!akhir) return;
    let mulai;
    const langkah = (t) => {
      mulai ??= t;
      const p = Math.min((t - mulai) / 500, 1);
      el.textContent = Math.round(akhir * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  };
  let halamanBaru = true;
  // dijalankan setiap kali isi halaman diganti (pindah soal, pilihan cerita, hasil tes)
  new MutationObserver((perubahan) => {
    // bagian yang sama persis dengan sebelumnya (misalnya judul kuis) tidak dianimasikan ulang
    const lama = new Set(perubahan.flatMap((m) => [...m.removedNodes]).map((n) => n.outerHTML));
    perubahan
      .flatMap((m) => [...m.addedNodes])
      .filter((n) => n.nodeType === 1 && !lama.has(n.outerHTML))
      .forEach((n) => {
        const bagian = n.matches('.tiles, .grid2, .stats') ? [...n.children] : [n];
        bagian
          .filter((b) => !halamanBaru || b.getBoundingClientRect().top >= innerHeight)
          .forEach((b) => pengamat.observe(b));
        n.querySelectorAll('.big').forEach(hitungNaik);
      });
    halamanBaru = false;
  }).observe(app, { childList: true });
}
