// Soal asesmen/evaluasi, kuis, simulasi, dan cerita
const DIM = ['Cara kerja', 'Modus', 'Dampak', 'Hukum', 'Pencegahan'];
// [dimensi, soal, opsi, indeks benar]
const TES = [
  [
    0,
    'Siapa yang diuntungkan oleh sistem judi online dalam jangka panjang?',
    [
      'Pemain yang paling rajin',
      'Penyelenggara, karena sistem dirancang menguntungkan mereka',
      'Pemain dengan modal besar',
      'Peluangnya seimbang',
    ],
    1,
  ],
  [
    0,
    'Setelah kalah lima kali berturut-turut pada permainan acak, peluang menang berikutnya…',
    [
      'Pasti naik',
      'Naik sedikit',
      'Tidak bisa dianggap naik hanya karena sebelumnya kalah',
      'Menjadi 100%',
    ],
    2,
  ],
  [
    1,
    'Mana yang merupakan tanda promosi judi online terselubung?',
    [
      'Janji "pasti cuan", bonus deposit, dan tautan pendek',
      'Pengumuman jadwal kuliah',
      'Struk belanja',
      'Undangan rapat warga',
    ],
    0,
  ],
  [
    1,
    'Seseorang mengirim tangkapan layar "menang puluhan juta". Sikap yang tepat?',
    [
      'Percaya karena ada bukti',
      'Mencoba dengan modal kecil',
      'Tidak percaya begitu saja, karena mudah dipalsukan atau dipilih yang menang saja',
      'Membagikannya ke teman',
    ],
    2,
  ],
  [
    2,
    'Apa arti "mengejar kekalahan" (chasing losses)?',
    [
      'Berhenti setelah kalah',
      'Terus bertaruh untuk mengembalikan uang yang hilang',
      'Mencatat pengeluaran',
      'Melaporkan situs',
    ],
    1,
  ],
  [
    2,
    'Dampak judi online dapat mengenai…',
    [
      'Hanya keuangan pemain',
      'Hanya ponsel pemain',
      'Keuangan, kesehatan mental, hubungan, dan pekerjaan atau studi',
      'Tidak ada jika taruhannya kecil',
    ],
    2,
  ],
  [
    3,
    'Menurut hukum Indonesia, orang yang ikut bermain judi tanpa izin…',
    [
      'Tidak bisa dipidana, hanya bandar',
      'Dapat dipidana',
      'Hanya ditegur jika taruhannya kecil',
      'Bebas jika situsnya di luar negeri',
    ],
    1,
  ],
  [
    3,
    'Mempromosikan tautan judi online di media sosial dengan imbalan…',
    [
      'Aman karena hanya iklan',
      'Aman jika memakai akun kedua',
      'Berisiko pidana',
      'Boleh jika pengikutnya sedikit',
    ],
    2,
  ],
  [
    4,
    'Anda menemukan situs judi online. Langkah paling tepat?',
    [
      'Mendaftar untuk memeriksa',
      'Melaporkannya melalui aduankonten.id',
      'Membagikan tautannya sebagai peringatan',
      'Membalas iklannya',
    ],
    1,
  ],
  [
    4,
    'Teman bercerita terlilit utang karena judol. Respons terbaik?',
    [
      'Mempermalukannya agar jera',
      'Meminjamkan uang untuk menebus kekalahan',
      'Mendengarkan tanpa menghakimi dan membantunya mencari pertolongan',
      'Menjauhinya',
    ],
    2,
  ],
];
// [pernyataan, fakta?, penjelasan]
const KUIS = [
  [
    'Ada jam tertentu ketika slot online pasti lebih mudah menang.',
    false,
    'Klaim "jam gacor" adalah umpan promosi. Tidak ada jaminan menang.',
  ],
  [
    'Kemenangan di awal dapat membuat seseorang terdorong terus bermain.',
    true,
    'Pengalaman menang menumbuhkan harapan bahwa kemenangan akan terulang.',
  ],
  [
    'Bermain dengan nominal kecil tidak melanggar hukum.',
    false,
    'Pasal 427 KUHP tidak memberi pengecualian berdasarkan besar taruhan.',
  ],
  ['Kalah berkali-kali berarti kemenangan besar sudah dekat.', false, "Ini gambler's fallacy."],
  ['Rekening yang diduga menampung dana judi dapat dilaporkan.', true, 'Gunakan cekrekening.id.'],
  [
    'Influencer yang mempromosikan judi pasti aman karena hanya beriklan.',
    false,
    'Menyebarkan muatan perjudian berisiko pidana.',
  ],
  [
    'Hasil yang nyaris menang menandakan kemenangan akan segera datang.',
    false,
    'Hampir menang tetap berarti kalah. Itu bukan tanda bahwa putaran berikutnya akan menang.',
  ],
  [
    'Meminjamkan rekening kepada orang lain demi imbalan dapat menyeret pemiliknya ke proses hukum.',
    true,
    'Transaksi tercatat atas nama pemilik rekening. Akibat hukumnya bergantung pada fakta tiap kasus.',
  ],
  [
    'Promosi judi online bisa disamarkan sebagai gim atau tawaran kerja.',
    true,
    'Periksa intinya: apakah uang dipertaruhkan demi hasil yang tidak pasti, atau Anda diminta menyebarkan tautannya?',
  ],
  [
    'Saat mendampingi teman, mendengarkan tanpa mempermalukannya lebih membantu.',
    true,
    'Mendengarkan membuka jalan untuk mencari bantuan. Tetap beri batas, misalnya tidak menalangi taruhan.',
  ],
];
// [pengirim, isi, modus?, penjelasan]. Semua nama dan pesan fiktif.
const SIM = [
  [
    'Nomor tak dikenal',
    'Kak, modal 20rb bisa WD 2 juta! Pola gacor malam ini, daftar lewat [tautan-fiktif]. Slot terbatas!',
    true,
    'Janji untung besar, istilah "gacor" dan "WD", tautan, serta desakan waktu.',
  ],
  [
    'Admin Koperasi Kampus',
    'Rapat anggota dipindah ke Jumat pukul 13.00 di ruang serbaguna. Agenda ada di papan pengumuman.',
    false,
    'Hanya informasi. Tidak meminta uang, data, atau klik tautan.',
  ],
  [
    'Akun komentar @rina_contoh',
    'Awalnya iseng, sekarang bisa beli motor dari game ini 😍 cek link di bio ya',
    true,
    'Testimoni pribadi yang tak bisa diverifikasi, disamarkan sebagai "game", lalu diarahkan ke tautan.',
  ],
  [
    'Lowongan "Admin Santai"',
    'Gaji 500rb per hari, tugas cuma sebar link permainan berhadiah ke grup. Tanpa pengalaman.',
    true,
    'Upah tak wajar untuk menyebar tautan. Anda bisa dijadikan promotor judi.',
  ],
  [
    'Teman sekelas',
    'Besok jadi kerja kelompok? Aku bawa laptop.',
    false,
    'Percakapan biasa tanpa ciri promosi.',
  ],
  [
    'CS "Bonus Member"',
    'Selamat! Saldo gratis 100rb. Untuk mencairkan, deposit dulu 50rb ke e-wallet atas nama pribadi.',
    true,
    '"Gratis" tetapi harus deposit ke rekening perorangan.',
  ],
  [
    'Ibu',
    'Nak, uang kos bulan ini sudah Ibu transfer. Jangan lupa makan, ya.',
    false,
    'Menyebut uang dan transfer, tetapi tidak meminta uang, data, atau klik tautan.',
  ],
  [
    'Kenalan baru di grup',
    'Mau 300rb tanpa kerja? Pinjamkan rekeningmu buat tampung dana game slot. Kirim kartu ATM dan PIN-nya ya.',
    true,
    'Imbalan untuk menyerahkan rekening, kartu, dan PIN. Rekening Anda bisa dipakai menampung dana judi.',
  ],
  [
    'Info Layanan Bank',
    'Pengingat: jangan berikan OTP, PIN, atau kata sandi kepada siapa pun, termasuk yang mengaku petugas bank.',
    false,
    'Tidak meminta apa pun dan justru mengingatkan untuk menjaga data. Bila ragu soal pengirim, hubungi bank lewat kanal resmi.',
  ],
  [
    'Tim "Pemulihan Dana"',
    'Kalah main slot? Uang Anda bisa kami tarik kembali. Transfer biaya admin 250rb dulu, lalu kirim kode OTP.',
    true,
    'Penipuan lanjutan yang menyasar pemain yang kalah: meminta biaya di muka dan OTP.',
  ],
];
// Cerita bercabang: tiap simpul = [narasi, [pilihan, tujuan]...]. Tujuan berawalan "x" adalah akhir cerita.
const CERITA = {
  a: [
    'Uang kos Raka jatuh tempo minggu depan dan masih kurang. Sebuah pesan masuk: "Modal 50rb, pasti WD 500rb malam ini!"',
    ['Blokir pengirim dan laporkan', 'x1'],
    ['Coba sekali saja, nominalnya kecil', 'b'],
  ],
  b: [
    'Raka menang Rp150.000 di percobaan pertama. Ia mulai berpikir ini cara cepat melunasi uang kos.',
    ['Berhenti, hapus akun, dan ceritakan ke teman', 'x2'],
    ['Naikkan deposit selagi "hoki"', 'c'],
  ],
  c: [
    'Saldo habis, termasuk sebagian uang kos. Muncul tawaran bonus jika deposit lagi.',
    ['Berhenti dan jujur kepada orang tepercaya', 'x3'],
    ['Pinjam uang untuk mengejar kekalahan', 'x4'],
  ],
  x1: [
    'Raka tidak kehilangan uang. Ia lalu membicarakan kekurangan uang kos dengan keluarga dan pemilik kos.',
    1,
    'Memutus kontak sejak awal adalah pilihan paling aman.',
  ],
  x2: [
    'Raka berhenti sebelum rugi. Temannya membantu menjaga komitmennya.',
    1,
    'Berhenti itu baik. Kemenangan awal bukan tanda akan menang lagi, dan ikut bermain tetap berisiko hukum.',
  ],
  x3: [
    'Uang yang hilang tidak kembali, tetapi kerugian tidak bertambah. Raka menyusun rencana pembayaran dengan dukungan keluarga.',
    1,
    'Belum terlambat untuk berhenti dan meminta bantuan.',
  ],
  x4: [
    'Kekalahan berlanjut. Raka kini menanggung utang dan mulai menutupinya dari orang terdekat.',
    0,
    'Mengejar kekalahan memperbesar kerugian. Langkah berikutnya: stop deposit, bicara dengan orang tepercaya, cari bantuan.',
  ],
};
