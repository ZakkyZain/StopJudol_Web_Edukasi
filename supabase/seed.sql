-- Data awal dari js/data/berita.js dan kamus.js. Aman dijalankan sekali; ulang = data ganda.

insert into public.berita (urutan, tanggal, judul, ringkasan, sumber, url) values
  (1, '16 November 2026', 'Bareskrim usut pencucian uang dari judi online', 'Dari kasus sebuah situs judi, polisi memblokir 322 rekening dan menyita aset sekitar Rp28 miliar. Saat berita terbit, penyidikan masih berkembang dan belum ada tersangka yang disebutkan.', 'Suara Surabaya', 'https://www.suarasurabaya.net/kelanakota/2026/bareskrim-bongkar-pencucian-uang-dari-judi-online-sita-aset-rp28-miliar/'),
  (2, '14 November 2026', 'Komdigi: lebih dari 4 juta konten judi online ditindak', 'Angka ini mencakup periode 20 Oktober 2024 sampai 10 November 2026.', 'Okezone', 'https://news.okezone.com/read/2026/11/14/337/3254022/komdigi-take-down-4-juta-lebih-konten-judol-dalam-periode-oktober-2024-hingga-november-2026'),
  (3, '6 November 2026', 'OJK: 39.923 rekening terkait judi online diblokir', 'Data hingga awal November 2026. OJK juga meminta bank menelusuri dan menutup rekening lain yang cocok dengan nomor identitas pihak terindikasi.', 'Fortune Indonesia', 'https://www.fortuneidn.com/news/ojk-blokir-39-923-rekening-judi-online-dan-selamatkan-rp967-5-miliar-dana-scam-00-ccw2k-45bz7w'),
  (4, '4 November 2026', 'Komdigi: pemantauan konten judi berjalan 24 jam', 'Wakil Menteri Komdigi menyampaikan pemantauan dilakukan dalam tiga shift. Ia juga menyebut pelaku memakai kecerdasan buatan untuk membuat tautan dan menyiapkan jalur cadangan saat situs ditutup.', 'ANTARA', 'https://www.antaranews.com/berita/5832127/wamen-pemerintah-perkuat-mitigasi-dan-kolaborasi-berantas-judi-online'),
  (5, '14 Oktober 2026', 'QRIS pedagang yang disalahgunakan untuk judol terancam dicabut', 'Ketua Asosiasi Sistem Pembayaran Indonesia menyatakan QRIS pedagang yang terbukti dipakai untuk judi online akan dicabut dan rekening terkait diblokir.', 'Suara.com', 'https://www.suara.com/bisnis/2026/10/15/073555/qris-pedagang-yang-dipakai-untuk-judi-online-rekening-bisa-diblokir'),
  (6, '18 Agustus 2026', 'Penerima bansos terindikasi judol ditindaklanjuti', 'Berdasarkan data PPATK, tercatat 1.494.652 keluarga penerima bantuan sembako terindikasi judi online dan 794.475 keluarga PKH terindikasi memakai bantuan untuk judol. Kemensos menangguhkan bantuan triwulan III sambil menunggu verifikasi. Terindikasi belum berarti terbukti.', 'ANTARA', 'https://www.antaranews.com/berita/5700231/kemensos-gandeng-polri-tindaklanjuti-penerima-bansos-bermain-judol'),
  (7, '4 Agustus 2026', 'PPATK soroti judi online saat Piala Dunia 2026', 'PPATK mencatat deposit terkait Piala Dunia sekitar Rp1,02 triliun pada pertengahan Juni sampai Juli. Salah satu modusnya memakai rekening dan identitas orang lain. Jangan pinjamkan rekening atau akses pembayaran Anda.', 'Siaran pers PPATK', 'https://www.ppatk.go.id/siaran_pers/read/1642/judi-online-membajak-piala-dunia-2026-deposit-tembus-rp-1-triliun.html'),
  (8, '24 Juli 2026', 'PPATK: deepfake dipakai untuk mengelabui verifikasi bank', 'Seperti diberitakan Katadata, PPATK menyebut jaringan judi online memakai deepfake dan identitas bermasalah untuk melewati verifikasi, serta memanfaatkan rekening milik pihak lain.', 'Katadata', 'https://katadata.co.id/digital/teknologi/6a6310ec2e43b/ppatk-ungkap-ai-deepfake-dipakai-jaringan-judol-untuk-kelabui-bank');

insert into public.angka (urutan, nilai, label) values
  (1, 'Rp86,82 T', 'perputaran dana'),
  (2, 'Rp22,05 T', 'total deposit'),
  (3, '226,76 juta', 'transaksi deposit');

insert into public.kamus (urutan, istilah, arti) values
  (1, 'Deposit', 'Menyetor uang ke akun judi.'),
  (2, 'WD (withdraw)', 'Penarikan saldo. Sering dipakai sebagai janji dalam promosi.'),
  (3, 'Gacor', 'Istilah promosi untuk mengesankan permainan sedang mudah menang.'),
  (4, 'Maxwin', 'Istilah untuk kemenangan maksimum, dipakai sebagai umpan.'),
  (5, 'RTP', 'Return to Player: persentase teoretis taruhan yang kembali ke pemain dalam jangka panjang.'),
  (6, 'Rekening penampung', 'Rekening untuk menerima atau memutar dana, bisa atas nama orang lain.'),
  (7, 'Chasing losses', 'Terus bertaruh demi mengembalikan kekalahan.'),
  (8, 'Gambler''s fallacy', 'Keliru mengira hasil acak sebelumnya membuat hasil tertentu lebih mungkin terjadi berikutnya.');

insert into public.tanya (urutan, pertanyaan, jawaban) values
  (1, 'Bisakah uang yang sudah kalah dikejar dengan bermain lagi?', 'Bermain lagi berisiko menambah kerugian. Waspadai juga pihak yang meminta biaya dengan janji mengembalikan uang.'),
  (2, 'Bolehkah meminjamkan rekening atau e-wallet ke orang lain?', 'Jangan. Rekening dan identitas Anda bisa dipakai untuk menampung dana judi atau kejahatan lain.'),
  (3, 'Saya melihat promosi judi di komentar. Apa yang harus dilakukan?', 'Jangan klik atau bagikan. Gunakan fitur lapor di platform, lalu adukan melalui aduankonten.id.'),
  (4, 'Bagaimana membuka pembicaraan dengan teman yang terjerat?', 'Pilih waktu tenang, sampaikan kekhawatiran tanpa menghakimi, dengarkan, dan tawarkan menemani mencari bantuan.');
