// Formulir dan penilaian tes: dipakai Asesmen dan Evaluasi
const score = (a) => Math.round((a.filter((x, i) => x === TES[i][3]).length / TES.length) * 100);
const perDim = (a) =>
  DIM.map((_, d) => {
    const q = TES.map((t, i) => [t, i]).filter(([t]) => t[0] === d);
    return Math.round((q.filter(([t, i]) => a[i] === t[3]).length / q.length) * 100);
  });
const level = (n) => (n >= 80 ? 'Baik' : n >= 60 ? 'Cukup' : 'Perlu ditingkatkan');
function formTes(title, intro, onDone) {
  app.innerHTML = `<h2>${title}</h2><p>${intro}</p><form id="f">${TES.map((t, i) => `<fieldset class="card"><legend class="mut">Soal ${i + 1} dari ${TES.length}</legend><p><b>${t[1]}</b></p>${t[2].map((o, j) => `<label class="opt"><input type="radio" name="q${i}" id="q${i}-${j}" value="${j}" required><span>${o}</span></label>`).join('')}</fieldset>`).join('')}<button>Kirim jawaban</button></form>`;
  $('#f').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    onDone(TES.map((_, i) => +fd.get('q' + i)));
    save();
    render();
  };
}
const bars = (v) =>
  DIM.map(
    (d, i) =>
      `<div>${d} <b>${v[i]}%</b><div class="bar"><i style="width:${v[i]}%"></i></div></div>`,
  ).join('');
