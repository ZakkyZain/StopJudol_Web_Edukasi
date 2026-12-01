// Sambungan Supabase: login anonim, sinkron progres, dan muat seluruh konten dari database.
// Semua halaman menunggu `siap` (lihat render() di common.js) sebelum tampil.
const SB =
  typeof supabase !== 'undefined' && !SUPABASE_URL.startsWith('GANTI')
    ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
let userId = null;

async function pastikanLogin() {
  const {
    data: { session },
  } = await SB.auth.getSession();
  if (session) return session.user.id;
  const { data, error } = await SB.auth.signInAnonymously();
  if (error) throw error;
  return data.session.user.id;
}

// Dipanggil save() di common.js. Antrean memastikan urutan tulis terjaga dan mengembalikan promise.
let rantai = Promise.resolve();
window.pushRemote = () => {
  if (!SB || !userId) return Promise.resolve();
  const baris = { user_id: userId, pre: S.pre, post: S.post, read: S.read, sim: S.sim, kuis: S.kuis, cerita: S.cerita };
  rantai = rantai
    .then(() => SB.from('progress').upsert(baris))
    .then(({ error }) => error && console.warn('Simpan progres gagal:', error.message))
    .catch((e) => console.warn('Simpan progres gagal:', e.message || e));
  return rantai;
};

async function sinkronProgres() {
  const { data, error } = await SB.from('progress').select('*').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  if (data) {
    S = { pre: data.pre, post: data.post, read: data.read || [], sim: data.sim, kuis: data.kuis, cerita: data.cerita };
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  } else if (S.pre || S.post || S.read.length || S.sim !== null || S.kuis !== null || S.cerita !== null) {
    pushRemote(); // data lama di browser ini naik ke database
  }
}

async function ambil(tabel) {
  const { data, error } = await SB.from(tabel).select('*').order('urutan');
  if (error) throw new Error(tabel + ': ' + error.message);
  if (!data.length) throw new Error('Tabel ' + tabel + ' kosong. Jalankan file seed di supabase/.');
  return data;
}
const isi = (arr, rows, peta) => arr.splice(0, arr.length, ...rows.map(peta));

// Isi array global (didefinisikan kosong di js/data/*.js) dari tabel yang dibutuhkan halaman ini
async function muatKonten() {
  const t = [];
  const pakai = (ada, tabel, fn) => ada && t.push(ambil(tabel).then((r) => fn(r)));
  pakai(typeof BERITA !== 'undefined', 'berita', (r) => isi(BERITA, r, (x) => [x.tanggal, x.judul, x.ringkasan, x.sumber, x.url]));
  pakai(typeof ANGKA !== 'undefined', 'angka', (r) => isi(ANGKA, r, (x) => [x.nilai, x.label]));
  pakai(typeof KAMUS !== 'undefined', 'kamus', (r) => isi(KAMUS, r, (x) => [x.istilah, x.arti]));
  pakai(typeof TANYA !== 'undefined', 'tanya', (r) => isi(TANYA, r, (x) => [x.pertanyaan, x.jawaban]));
  pakai(typeof MATERI !== 'undefined', 'materi', (r) => isi(MATERI, r, (x) => [x.judul, x.isi]));
  pakai(typeof DIM !== 'undefined', 'dimensi', (r) => isi(DIM, r, (x) => x.nama));
  pakai(typeof TES !== 'undefined', 'soal_tes', (r) => isi(TES, r, (x) => [x.dimensi, x.pertanyaan, x.opsi, x.benar]));
  pakai(typeof KUIS !== 'undefined', 'kuis', (r) => isi(KUIS, r, (x) => [x.pernyataan, x.fakta, x.penjelasan]));
  pakai(typeof SIM !== 'undefined', 'simulasi', (r) => isi(SIM, r, (x) => [x.pengirim, x.isi, x.modus, x.penjelasan]));
  pakai(typeof CERITA !== 'undefined', 'cerita', (r) => {
    Object.keys(CERITA).forEach((k) => delete CERITA[k]);
    r.forEach((x) => (CERITA[x.kode] = x.akhir ? [x.teks, x.baik ? 1 : 0, x.umpan_balik] : [x.teks, ...x.pilihan]));
  });
  await Promise.all(t);
}

const siap = (async () => {
  if (!SB) throw new Error('Supabase belum diisi di js/config.js.');
  const konten = muatKonten();
  konten.catch(() => {}); // galat ditangani lewat await di bawah
  try {
    userId = await pastikanLogin();
    await sinkronProgres();
  } catch (e) {
    // Konten tetap tampil; progres hanya tersimpan di browser ini
    console.warn('Login atau sinkron progres gagal, memakai localStorage:', e.message || e);
  }
  await konten;
})();
siap.catch(() => {});
