// Isi materi belajar
const MATERI = [
  [
    'Mengapa pemain cenderung rugi',
    '<p>Penyelenggara mengatur permainan agar total pembayaran kepada pemain lebih kecil daripada total taruhan. Kemenangan sesekali membuat orang bertahan.</p><p><b>Contoh ilustrasi:</b> bila sebuah permainan rata-rata mengembalikan 90% taruhan, maka total taruhan Rp1.000.000 rata-rata menyisakan kerugian Rp100.000. Memutar ulang saldo membuat total taruhan, dan kerugian, terus bertambah. Pada situs ilegal, tidak ada jaminan angka pengembalian yang diklaim itu benar.</p><p>Kekalahan beruntun tidak membuat kemenangan "sudah waktunya". Keyakinan itu disebut <i>gambler\'s fallacy</i>.</p>',
  ],
  [
    'Mengenali modus promosi',
    '<ul><li>Janji pasti menang, "pola gacor", atau jam hoki.</li><li>Bonus deposit atau saldo gratis, biasanya dengan syarat penarikan.</li><li>Testimoni dan tangkapan layar kemenangan.</li><li>Promosi disamarkan sebagai game, lowongan, atau komentar biasa.</li><li>Tautan pendek, ajakan pindah ke chat pribadi, dan desakan "hari ini saja".</li><li>Permintaan transfer ke rekening atau e-wallet atas nama perorangan.</li></ul>',
  ],
  [
    'Dampak yang sering diremehkan',
    '<p><b>Keuangan:</b> tabungan habis, utang, termasuk pinjaman online.<br><b>Psikologis:</b> cemas, sulit tidur, merasa bersalah.<br><b>Sosial:</b> berbohong, konflik keluarga, kepercayaan hilang.<br><b>Studi dan kerja:</b> konsentrasi dan kinerja turun.</p><p>Waspadai tanda ini: taruhan makin besar, gelisah saat berhenti, mengejar kekalahan, dan menyembunyikan aktivitas.</p>',
  ],
  [
    'Aturan hukum di Indonesia',
    '<p><b>KUHP (UU 1/2023), berlaku sejak 2 Januari 2026.</b> Pasal 426 mengatur pihak yang menawarkan atau menyelenggarakan judi tanpa izin. Pasal 427 mengatur orang yang ikut bermain, dengan ancaman penjara paling lama 3 tahun atau denda paling banyak kategori III (Rp50 juta).</p><p><b>UU ITE (UU 1/2024) Pasal 27 ayat (2)</b> melarang penyebaran atau pemberian akses informasi elektronik bermuatan perjudian. Ketentuan pidana dapat disesuaikan oleh peraturan yang lebih baru, jadi periksa naskah resmi terkini.</p>',
  ],
  [
    'Melindungi diri dan orang terdekat',
    '<ul><li>Jangan klik tautan atau mencoba "sekali saja".</li><li>Blokir dan laporkan akun serta situs promosi.</li><li>Jaga OTP, PIN, dan data identitas.</li><li>Jika sudah terlanjur: berhenti deposit, minta orang tepercaya membantu mengelola uang, hapus aplikasi, dan cari bantuan profesional.</li><li>Jangan percaya jasa "pengembali dana judi" yang meminta bayaran di muka.</li><li>Saat mendampingi teman: dengarkan, jangan mempermalukan, jangan menalangi taruhan.</li></ul>',
  ],
];
const slider = (id, label, min, max, step, val) =>
  `<label for="${id}">${label}: <b id="${id}v"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
MATERI[0][1] += `<div class="card" id="kalk"><h3>Kalkulator kerugian rata-rata</h3><p class="mut">Ilustrasi matematis dengan taruhan tetap. Hasil tiap orang bisa berbeda, dan angka pengembalian situs ilegal tidak dapat dipercaya.</p>${slider('kb', 'Taruhan per putaran', 1000, 50000, 1000, 5000)}${slider('kn', 'Jumlah putaran', 40, 2000, 40, 400)}${slider('kr', 'Asumsi tingkat pengembalian', 80, 99, 1, 90)}<div id="kout" aria-live="polite"></div></div>`;
// Pendalaman materi: ditambahkan ke topik yang sudah ada
const WHO =
  '<a href="https://www.who.int/news-room/fact-sheets/detail/gambling" target="_blank" rel="noopener">lembar fakta WHO tentang perjudian</a>';
const intinya = (t) => `<div class="fb y"><b>Intinya:</b> ${t}</div>`;
[
  `<h4>Peluang tidak punya ingatan</h4><p>Pada permainan acak yang tiap putarannya berdiri sendiri, hasil sebelumnya tidak mengubah peluang putaran berikutnya. Orang mudah melihat pola pada deretan hasil acak, lalu menganggap pola itu bisa ditebak.</p><h4>Menang sesekali bukan berarti untung</h4><p>Hitung selisih seluruh uang yang disetor dengan seluruh uang yang benar-benar ditarik. Seseorang bisa mengingat satu kemenangan besar, tetapi lupa pada banyak deposit kecil yang jumlahnya lebih besar.</p><h4>Pada situs ilegal, risikonya berlapis</h4><p>Pemain tidak bisa memeriksa cara kerja permainan. Tidak ada jaminan saldo yang tampil di layar dapat ditarik.</p>` +
    intinya(
      'semakin banyak taruhan pada permainan yang menguntungkan penyelenggara, semakin besar kerugian yang diperkirakan.',
    ),
  `<h4>Alur jebakan yang perlu dikenali</h4><ol><li><b>Memancing perhatian:</b> iklan, komentar, atau pesan dengan janji hasil cepat.</li><li><b>Membangun percaya:</b> testimoni, tangkapan layar, atau "admin" yang ramah.</li><li><b>Menurunkan hambatan:</b> modal kecil, bonus, dan pendaftaran singkat.</li><li><b>Mendorong deposit berulang:</b> syarat penarikan, bonus lanjutan, dan batas waktu.</li></ol><h4>Menyamar sebagai hal lain</h4><p>Promosi bisa dikemas sebagai gim, undian, tawaran kerja, atau tips penghasilan. Periksa intinya: apakah ada uang yang dipertaruhkan dengan harapan mendapat lebih banyak dari hasil yang tidak pasti?</p><h4>Tiga pertanyaan sebelum bertindak</h4><p>Siapa pengirimnya? Apa yang diminta dari saya: uang, data, atau klik? Mengapa saya didesak sekarang?</p>` +
    intinya(
      'jeda sebelum mengklik. Janji untung pasti ditambah desakan waktu adalah tanda bahaya.',
    ),
  `<h4>Contoh rantai dampak (rekaan)</h4><p>Seorang pekerja memakai uang belanja untuk deposit. Kekurangannya ditutup dengan pinjaman. Untuk menyembunyikannya ia mulai berbohong, tidurnya terganggu, dan pekerjaannya ikut terdampak.</p><h4>Orang lain ikut menanggung</h4><p>Keluarga dan orang terdekat dapat terdampak lewat kebutuhan pokok yang tidak terpenuhi, konflik, dan hilangnya kepercayaan.</p><h4>Kapan menjadi gangguan?</h4><p>Menurut ${WHO}, gangguan berjudi dalam ICD-11 ditandai oleh kendali yang terganggu, judi yang makin diutamakan dibanding hal lain, dan tetap berjudi meski berdampak buruk. Penilaiannya dilakukan tenaga profesional. Kerugian tetap bisa terjadi walaupun seseorang belum memenuhi kriteria tersebut.</p>` +
    intinya('tidak perlu menunggu parah untuk mencari bantuan.'),
  `<h4>Membedakan peran</h4><div class="tbl"><table><tr><th>Peran</th><th>Aturan terkait</th></tr><tr><td>Menawarkan atau menyelenggarakan judi tanpa izin</td><td>KUHP Pasal 426</td></tr><tr><td>Ikut bermain judi tanpa izin</td><td>KUHP Pasal 427</td></tr><tr><td>Menyebarkan atau memberi akses muatan judi secara elektronik</td><td>UU ITE Pasal 27 ayat (2)</td></tr></table></div><h4>Rekening dan promosi</h4><p>Meminjamkan atau menjual rekening, serta menerima bayaran untuk menyebar tautan, dapat menyeret Anda ke proses hukum. Akibatnya bergantung pada fakta tiap kasus.</p><h4>Jika menghadapi masalah hukum</h4><p>Simpan bukti, jangan menghapus percakapan yang relevan, dan minta bantuan penasihat atau lembaga bantuan hukum.</p>` +
    intinya('peran yang tampak kecil, seperti membagikan tautan, tetap punya risiko.'),
  `<h4>Kurangi paparan dan akses</h4><p>Gunakan fitur blokir, bisukan, dan lapor di media sosial. Matikan penyimpanan otomatis data pembayaran dan aktifkan notifikasi transaksi.</p><h4>Siapkan rencana saat muncul dorongan</h4><ul><li>Tunda keputusan dan jauhkan akses ke uang.</li><li>Hubungi satu orang tepercaya.</li><li>Pindah ke kegiatan lain yang sudah direncanakan.</li></ul><h4>Bantuan profesional</h4><p>Menurut ${WHO}, terapi perilaku kognitif dan wawancara motivasional jangka panjang termasuk pendekatan yang paling efektif. Anda bisa mulai bertanya ke psikolog, psikiater, atau fasilitas kesehatan terdekat.</p>` +
    intinya('pencegahan lebih kuat bila akses dibatasi dan ada orang yang mendukung.'),
].forEach((x, i) => (MATERI[i][1] += x));
// Topik tambahan
MATERI.push(
  [
    'Mengapa sulit berhenti',
    '<p>Berhenti bukan sekadar soal niat. Ada pengalaman dan keadaan yang bisa mendorong seseorang terus bermain.</p><h4>Jebakan cara berpikir</h4><ul><li><b>Merasa memegang kendali:</b> mengira jam atau cara menekan tombol menentukan hasil acak.</li><li><b>Hampir menang:</b> hasil yang tampak nyaris berhasil terasa seperti kemajuan, padahal tetap kalah.</li><li><b>Mengingat yang manis saja:</b> kemenangan lebih berkesan daripada deretan kekalahan.</li><li><b>Merasa sudah terlanjur:</b> uang yang hilang dijadikan alasan menambah taruhan.</li></ul><h4>Faktor di sekitar kita</h4><p>Menurut ' +
      WHO +
      ', peristiwa hidup yang berat, tekanan sosial, akses yang mudah, dan promosi yang gencar termasuk faktor risiko. Judi online dapat tersedia hampir kapan saja dan di mana saja.</p><h4>Rasa malu</h4><p>Malu dan takut dihakimi dapat menghalangi orang mencari bantuan. Karena itu cara orang sekitar merespons sangat berarti.</p>' +
      intinya('sulit berhenti bukan alasan untuk menyerah, tetapi alasan untuk mencari dukungan.'),
  ],
  [
    'Menjaga rekening dan data pribadi',
    '<p>Jaringan judi membutuhkan jalur untuk menerima dan memindahkan uang. Rekening dan identitas orang lain bisa menjadi sasarannya.</p><h4>Tawaran yang harus ditolak</h4><ul><li>Dibayar untuk membuka rekening lalu menyerahkannya.</li><li>Diminta meminjamkan e-wallet atau akun pembayaran.</li><li>Diminta mengirim foto KTP dan swafoto untuk urusan yang tidak jelas.</li><li>Diminta membagikan OTP, PIN, atau kata sandi.</li></ul><h4>Jika terlanjur menyerahkan</h4><ol><li>Segera hubungi bank atau penyedia e-wallet lewat kanal resmi.</li><li>Ganti PIN dan kata sandi.</li><li>Simpan bukti percakapan dan transaksi.</li><li>Laporkan ke pihak berwenang.</li></ol><h4>Waspadai penipuan lanjutan</h4><p>Pihak yang menjanjikan uang kembali dengan meminta biaya di muka, OTP, atau akses akun patut dicurigai.</p>' +
      intinya('rekening dan identitas Anda hanya untuk Anda gunakan sendiri.'),
  ],
  [
    'Mendampingi dan memulihkan',
    '<p>Pemulihan butuh waktu. Pendamping dapat membantu tanpa harus menanggung semuanya sendirian.</p><h4>Memulai percakapan</h4><p>Pilih waktu tenang. Sampaikan hal yang Anda lihat, bukan label. Contoh: "Aku lihat belakangan kamu sering gelisah soal uang. Mau cerita?"</p><h4>Yang membantu dan yang perlu dihindari</h4><div class="tbl"><table><tr><th>Membantu</th><th>Hindari</th></tr><tr><td>Mendengarkan sampai selesai</td><td>Mempermalukan di depan orang lain</td></tr><tr><td>Menyepakati batas yang jelas soal uang</td><td>Memberi uang tunai untuk menutup taruhan</td></tr><tr><td>Menawarkan menemani ke profesional</td><td>Memaksa berjanji lalu mengancam</td></tr></table></div><h4>Menata keuangan</h4><p>Catat semua utang dan kewajiban, dahulukan kebutuhan pokok, dan jangan mengambil pinjaman baru untuk berjudi. Jika kambuh, anggap itu tanda bahwa rencana dan dukungan perlu diperkuat.</p><h4>Jaga diri pendamping</h4><p>Lindungi keuangan Anda dan cari dukungan untuk diri sendiri.</p>' +
      intinya('dukungan yang baik itu hangat sekaligus punya batas.'),
  ],
);
MATERI[5][1] = MATERI[5][1].replace(
  '<h4>Rasa malu</h4>',
  '<h4>Kenali pemicu pribadi</h4><p>Dorongan sering muncul pada situasi tertentu. Mencatat kapan ia datang membantu kita bersiap.</p><div class="tbl"><table><tr><th>Pemicu</th><th>Pilihan respons</th></tr><tr><td>Baru menerima gaji atau uang saku</td><td>Sisihkan kebutuhan pokok lebih dulu</td></tr><tr><td>Bosan atau sendirian pada malam hari</td><td>Jauhkan ponsel dan rencanakan kegiatan lain</td></tr><tr><td>Stres atau terdesak kebutuhan uang</td><td>Bicarakan masalahnya dengan orang tepercaya</td></tr><tr><td>Melihat iklan atau ajakan teman</td><td>Blokir, tolak singkat, lalu tinggalkan percakapan</td></tr></table></div><h4>Rasa malu</h4>',
);
MATERI[6][1] = MATERI[6][1].replace(
  '<h4>Jika terlanjur',
  '<h4>Mengapa ini berbahaya</h4><p>Transaksi di rekening Anda tercatat atas nama Anda. Bila dipakai orang lain, Anda bisa kehilangan kendali atas uang yang keluar masuk, mengalami pemblokiran, atau diminta memberi keterangan. Imbalan di awal tidak sebanding dengan risikonya.</p><h4>Contoh kasus rekaan</h4><p>Seorang mahasiswa ditawari imbalan untuk membuka rekening "keperluan toko online", lalu diminta menyerahkan kartu, PIN, dan akses aplikasinya. Penjelasan itu tidak mengubah faktanya: ia kehilangan kendali atas rekeningnya. Pilihan yang aman adalah menolak.</p><h4>Kebiasaan yang melindungi</h4><ul><li>Gunakan kata sandi berbeda untuk akun penting.</li><li>Aktifkan verifikasi dua langkah bila tersedia.</li><li>Periksa mutasi rekening secara berkala.</li><li>Pasang aplikasi hanya dari sumber resmi.</li></ul><h4>Jika terlanjur',
);
MATERI[7][1] = MATERI[7][1].replace(
  '<h4>Menata keuangan</h4>',
  '<h4>Contoh percakapan (rekaan)</h4><p><b>Dina:</b> "Aku khawatir. Kamu beberapa kali pinjam uang dan terlihat susah tidur. Aku tidak mau menghakimi."<br><b>Bayu:</b> "Aku malu. Uangnya habis buat main."<br><b>Dina:</b> "Terima kasih sudah jujur. Kita pikirkan satu langkah dulu. Mau aku temani mencari bantuan?"</p><p>Dina menyampaikan yang ia amati, mendengarkan, lalu menawarkan langkah kecil yang nyata.</p><h4>Langkah kecil minggu pertama</h4><ol><li>Hentikan deposit dan hapus akses ke situs atau aplikasi judi.</li><li>Pilih satu orang tepercaya sebagai tempat bercerita.</li><li>Buat daftar kebutuhan pokok, utang, dan tanggal jatuh tempo.</li><li>Cari jadwal konsultasi dengan tenaga profesional.</li></ol><h4>Menata keuangan</h4>',
);
