// Diisi dari tabel dimensi, soal_tes, kuis, simulasi, dan cerita di Supabase (js/supabase.js).
// DIM:    [nama dimensi]
// TES:    [indeks dimensi, soal, opsi, indeks benar]
// KUIS:   [pernyataan, fakta?, penjelasan]
// SIM:    [pengirim, isi, modus?, penjelasan]
// CERITA: { kode: [narasi, [pilihan, tujuan]...] } atau, untuk akhir (kode berawalan "x"): [narasi, baik?(1/0), umpan balik]
const DIM = [];
const TES = [];
const KUIS = [];
const SIM = [];
const CERITA = {};
