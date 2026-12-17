# StopJudol

Media edukasi tentang bahaya judi online untuk mahasiswa dan masyarakat umum. Pengguna mengukur pemahaman awal, belajar lewat materi, berlatih mengenali modus, lalu membandingkan skor awal dan akhir.

> StopJudol adalah media edukasi, bukan alat diagnosis kecanduan dan bukan nasihat hukum.

**Demo:** https://stopjudol-edu.netlify.app

## Fitur

| Halaman | Isi |
|---|---|
| Beranda | Ringkasan progres, lencana, dan berita terbaru |
| Asesmen | 10 soal pemahaman awal, hasil per aspek |
| Materi | 8 topik belajar dan kalkulator kerugian rata-rata |
| Simulasi | Bedakan pesan biasa dan modus judi online |
| Cerita | Cerita bercabang "Raka": pilihan menentukan akhir |
| Kuis | Pernyataan mitos atau fakta |
| Evaluasi | Soal yang sama dengan asesmen, lalu skor awal vs akhir dan N-gain |
| Berita | Data PPATK dan ringkasan berita |
| Kamus | Istilah dan tanya jawab |

Evaluasi baru terbuka setelah asesmen, materi, simulasi, cerita, dan kuis selesai. Perubahan skor dihitung dengan N-gain ternormalisasi (Hake).

## Arsitektur

- **Front end:** HTML, CSS, dan JavaScript biasa. Tanpa framework dan tanpa proses build.
- **Backend dan database:** [Supabase](https://supabase.com) (PostgreSQL, autentikasi anonim, Row Level Security). Tidak ada server sendiri.
- **Hosting:** Netlify, deploy otomatis dari GitHub.

Alur data:
1. Saat halaman dibuka, `js/supabase.js` login anonim (tanpa email) dan memuat konten dari tabel.
2. Halaman menunggu semua data selesai dimuat, lalu tampil. Bila gagal, tampil pesan galat dan tombol "Coba lagi".
3. Setiap perubahan progres disimpan ke tabel `progress`. Salinan juga disimpan di `localStorage`.

## Struktur proyek

```
.
├── index.html, asesmen.html, materi.html, ...   Halaman
├── css/                                         Gaya (base, komponen, per halaman)
├── js/
│   ├── config.js                                URL dan anon key Supabase (tidak di-commit)
│   ├── config.example.js                        Template config.js
│   ├── supabase.js                              Login anonim, muat konten, simpan progres
│   ├── common.js                                Navigasi, progres, render
│   ├── data/                                    Array kosong, diisi dari database
│   │   └── ilustrasi.js                         Ilustrasi SVG (tetap di kode)
│   ├── komponen/                                Komponen bersama
│   └── pages/                                   Logika tiap halaman
├── supabase/
│   ├── schema.sql                               Tabel dan RLS
│   ├── seed.sql                                 Berita, angka PPATK, kamus, tanya jawab
│   ├── seed_konten.sql                          Soal, kuis, simulasi, cerita, materi
│   └── README.md                                Panduan setup Supabase
├── scripts/gen-config.js                        Membuat js/config.js saat build di Netlify
└── netlify.toml                                 Konfigurasi Netlify
```

## Database

| Tabel | Isi | Akses dari browser |
|---|---|---|
| `progress` | Progres tiap pengguna | Baca dan tulis baris sendiri |
| `berita`, `angka`, `kamus`, `tanya` | Konten Berita dan Kamus | Baca saja |
| `dimensi`, `soal_tes`, `kuis`, `simulasi`, `cerita`, `materi` | Konten belajar | Baca saja |

Row Level Security aktif di semua tabel. Konten diubah lewat Table Editor Supabase, tanpa mengubah kode. Aturan pengisian tiap tabel ada di [`supabase/README.md`](supabase/README.md).

## Menjalankan secara lokal

Prasyarat: akun Supabase gratis dan Node.js (hanya untuk menjalankan server lokal).

1. Buat project di Supabase.
2. Buka **Authentication → Sign In / Providers**, aktifkan **Allow anonymous sign-ins**, lalu Save.
3. Di **SQL Editor**, jalankan berurutan: `supabase/schema.sql`, `supabase/seed.sql`, `supabase/seed_konten.sql`.
4. Salin `js/config.example.js` menjadi `js/config.js`, lalu isi:
   ```js
   const SUPABASE_URL = 'https://xxxx.supabase.co';
   const SUPABASE_ANON_KEY = 'anon public key Anda';
   ```
   Ambil nilainya dari **Project Settings → API**.
5. Jalankan server lokal. Jangan membuka file HTML dengan klik dua kali.
   ```
   npx serve .
   ```
6. Buka alamat yang ditampilkan, biasanya `http://localhost:3000`.

## Deploy ke Netlify

1. Push repositori ke GitHub, lalu hubungkan ke Netlify.
2. Di Netlify, buka **Project configuration → Environment variables** (di tampilan baru bernama **Keys and secrets**). Tambah dua variabel:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
3. Biarkan scope bawaan (All scopes). Opsi scope khusus hanya ada di paket berbayar dan tidak diperlukan.
4. Deploy ulang. `netlify.toml` menjalankan `node scripts/gen-config.js`, yang membuat `js/config.js` dari variabel tersebut.
5. Di log build harus muncul `js/config.js dibuat dari environment variable.`

## Keamanan

- Hanya URL dan **anon public key** yang dipakai di front end. Keduanya memang terlihat di browser. Keamanan data dijaga oleh RLS, bukan kerahasiaan key.
- Jangan pernah menaruh `service_role` key atau password database di repositori atau di Netlify untuk situs ini.
- Pengguna tidak memberi nama atau email. Progres terikat ke akun anonim di browser yang dipakai.
- Browser tidak punya izin menulis ke tabel konten. Jangan membuka izin tulis untuk role `anon`, karena kolom `materi.isi` ditampilkan sebagai HTML.

## Batasan

- Login anonim terikat browser. Menghapus data browser atau berganti perangkat membuat progres lama tidak terbuka.
- Situs tidak berjalan tanpa Supabase.
- Soal dikirim ke browser, jadi kunci jawaban bisa dilihat lewat DevTools.
- Ilustrasi per topik materi ada di `js/data/ilustrasi.js` dan terikat urutan topik. Menambah topik baru berarti menambah ilustrasinya juga.
- Berita dan data PPATK tidak diperbarui otomatis. Perbarui lewat Table Editor.

## Bantuan dan pelaporan

- Konseling: Healing119 Kemenkes, telepon 119 ekstensi 8, https://www.healing119.id
- Lapor konten judi: WhatsApp 0811-9224-545, https://aduankonten.id
- Lapor rekening mencurigakan: https://cekrekening.id

## Pembuat
1. Zakky Zain Alfi Syahri	24051214209
2. Naila Arvisco Setyawan	24051214155
3. Erico dhandy setiawan	24051214181
4. Arvy Revaldy S T	24051214227

