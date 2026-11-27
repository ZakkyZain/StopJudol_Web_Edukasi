// Halaman materi
const menit = (h) => Math.max(1, Math.round(h.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 180));
const rp = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
// Rata-rata matematis: rugi = total taruhan x (1 - tingkat pengembalian)
const rugi = (bet, n, rtp) => bet * n * (1 - rtp / 100);
function kalkulator() {
  const el = $('#kalk');
  if (!el) return;
  const draw = () => {
    const b = +$('#kb').value,
      n = +$('#kn').value,
      r = +$('#kr').value,
      max = rugi(b, n, r);
    $('#kbv').textContent = rp(b);
    $('#knv').textContent = n;
    $('#krv').textContent = r + '%';
    $('#kout').innerHTML =
      `<p>Total taruhan <b>${rp(b * n)}</b>, rata-rata kerugian <b style="color:var(--stop)">${rp(max)}</b>.</p><svg class="art" viewBox="0 0 300 130" role="img" aria-label="Grafik rata-rata kerugian pada seperempat sampai seluruh putaran">${[
        1, 2, 3, 4,
      ]
        .map((i) => {
          const h = i * 22;
          return `<rect x="${(i - 1) * 72 + 18}" y="${108 - h}" width="48" height="${max ? h : 0}" fill="var(--stop)"/><text x="${(i - 1) * 72 + 42}" y="${102 - h}" text-anchor="middle" font-size="10" fill="var(--fg)">${rp((max * i) / 4)}</text><text x="${(i - 1) * 72 + 42}" y="123" text-anchor="middle" font-size="10" fill="var(--mut)">${Math.round((n * i) / 4)} putaran</text>`;
        })
        .join('')}</svg>`;
  };
  el.querySelectorAll('input').forEach((x) => (x.oninput = draw));
  draw();
}

VIEW.materi = function () {
  app.innerHTML = `<h2>Materi singkat</h2><p>${S.read.length} dari ${MATERI.length} topik selesai.</p><div class="grid2">${MATERI.map((m, i) => `<details class="card" id="m${i}"><summary>${m[0]}${S.read.includes(i) ? ' ✓' : ''} <span class="mut">(sekitar ${menit(m[1])} menit)</span></summary><div style="margin-top:12px">${ART.materi[i]}${m[1]}<button data-m="${i}" ${S.read.includes(i) ? 'disabled' : ''}>${S.read.includes(i) ? 'Sudah selesai' : 'Tandai selesai'}</button></div></details>`).join('')}</div><a class="btn alt" href="simulasi.html">Lanjut ke simulasi</a>`;
  kalkulator();
  app.querySelectorAll('[data-m]').forEach(
    (b) =>
      (b.onclick = () => {
        const i = +b.dataset.m;
        S.read.push(i);
        save();
        VIEW.materi();
      }),
  );
};

render();
