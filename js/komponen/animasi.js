// Animasi (semua halaman): isi muncul bertahap saat terlihat, dan skor menghitung naik.
// Isi tidak pernah disembunyikan lewat CSS, jadi tetap terbaca bila animasi tidak berjalan.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // muncul dari bawah ketika pertama kali masuk layar, termasuk saat di-scroll
  const pengamat = new IntersectionObserver((daftar) => {
    daftar
      .filter((d) => d.isIntersecting)
      .forEach((d, i) => {
        pengamat.unobserve(d.target);
        d.target.animate([{ opacity: 0, transform: 'translateY(24px)' }, {}], {
          duration: 550,
          delay: Math.min(i * 90, 450),
          easing: 'cubic-bezier(.2,.7,.3,1)',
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
      const p = Math.min((t - mulai) / 900, 1);
      el.textContent = Math.round(akhir * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  };
  // dijalankan setiap kali isi halaman diganti (pindah soal, pilihan cerita, hasil tes)
  new MutationObserver((perubahan) => {
    // bagian yang sama persis dengan sebelumnya (misalnya judul kuis) tidak dianimasikan ulang
    const lama = new Set(perubahan.flatMap((m) => [...m.removedNodes]).map((n) => n.outerHTML));
    perubahan
      .flatMap((m) => [...m.addedNodes])
      .filter((n) => n.nodeType === 1 && !lama.has(n.outerHTML))
      .forEach((n) => {
        const bagian = n.matches('.tiles, .grid2, .stats') ? [...n.children] : [n];
        bagian.forEach((b) => pengamat.observe(b));
        n.querySelectorAll('.big').forEach(hitungNaik);
      });
  }).observe(app, { childList: true });
}
