# BanjirGuard 4.5.2 | Pulau Hujan

## Cara tercepat

Ekstrak ZIP. Klik dua kali **Pulau-Hujan.html** di dalam folder BanjirGuard. Cukup gunakan Chrome atau Edge. Mode permainan ini bisa dijalankan tanpa Python, internet atau pemasangan paket.

## Fitur server untuk tim dan pengajar

Jalankan **start.cmd** di Windows dengan Python 3.11–3.14. Biarkan terminal terbuka. Buka http://127.0.0.1:8765/v4.5.2/ jika peramban belum terbuka. Jika versi lama masih berjalan, hentikan dulu dari terminalnya dengan Ctrl+C. Di WSL gunakan `python3 backend/server.py --open` dari folder BanjirGuard. Buka http://127.0.0.1:8765/lab.html langsung untuk mengakses eksperimen dua kota, model AI, riwayat, pelajaran dan misi lama. Kembali dengan tombol **Kota 3D**. Jangan membuka frontend/index.html secara langsung.

## Resapan air pada versi 4.5.1

Pilih **Bangun kota → Kampung kecil → Turunkan hujan → Hujan deras**. Perhatikan **Daya serap tanah**. Setelah hujan, buka **Ke mana air pergi?** untuk melihat grafik. Kapasitas dihitung sebagai rata-rata lahan tanah yang memakai model. Air yang sudah meresap dihitung sebagai rata-rata seluruh kota.

Regresi linear menggunakan pola penurunan laju resapan dari pengukuran UMY. Angka laju tiap jenis lahan tetap mengikuti desain permainan. Model ini untuk belajar. Baca [panduan demo dan evaluasi](docs/Water-Regression-4.5.1.md).

## Bangun kota

Pilih **Lapangan** di Kotak benda. Tekan **Putar benda** atau **R** sekali. Ukurannya berubah dari 2 × 3 menjadi 3 × 2. Ketuk peta untuk memasang. Klik bangunan di peta untuk memilihnya. Tekan **Putar** di dekat bangunan atau **R** berulang kali. Klik **✓**, klik petak kosong atau tekan **Esc** untuk selesai. Seret untuk memindahkan. Setiap perubahan langsung tersimpan dan bisa diurungkan. Tiap putaran sebesar 90°. Jika ruangnya kurang, pindahkan benda dahulu. Panah melingkar di bawah tetap memutar kamera.

Tekan **Tanya Ruru** untuk memeriksa kota. Angka seperti **95,2%** berarti bagian dari seluruh kota yang tergenang di darat. Jumlah bangunan terdampak tetap ditampilkan terpisah. Ulangi cuaca yang sama setelah mengubah tata letak untuk membandingkan hasil.

## Jelajah Pulau Hujan

Ketuk **Belajar main** untuk membuka jalur 14 gelembung. Geser ke samping, seret dengan tetikus, putar roda tetikus atau gunakan dua tombol panah. Jika memakai papan ketik, fokuskan gelembung lalu gunakan panah kiri dan kanan serta Enter. Gelembung kuning menunjukkan kegiatan berikutnya. Semua kegiatan bisa dicoba dalam urutan bebas.

- **Mulai bersama Bubu** membuka latihan delapan langkah. Selesaikan hujan terakhir untuk mendapatkan tanda centang.
- Gelembung 2–13 mengajakmu membandingkan pilihan. Ketuk setiap tombol percobaan di atas gambar kota. Kolom Awal adalah kondisi acuan, kolom Uji mengikuti pilihanmu. Pilih **Lihat genangan** untuk melihat keadaan setelah satu jam. Semua angka berasal dari permainan.
- Setelah mencoba semua pilihan, jawab pertanyaan Ruru. Jawaban keliru bisa dicoba lagi. Tanda centang muncul setelah jawaban tepat. Pilih **Lanjut** atau **Lihat jalur**.
- **Tantangan Ruru** membandingkan kampung awal, saran AI yang paling membantu dari pilihan yang diuji, lalu tindakan tambahan yang dipilih setelah perubahan pertama.
- Tanda centang tersimpan pada peramban ini jika penyimpanan diizinkan. Latihan memakai kota terpisah. Saat 14 gelembung selesai, pilih **Bangun kota** untuk mencoba idemu di pulau sendiri.

## Kuis dan suara

Pilih **Kuis** tepat di bawah **Bangun kota**. Kerjakan sepuluh soal awal, pilih **Bangun kota**, lalu coba hujan. Gunakan panah Kembali di kiri atas dan buka **Kuis** lagi untuk sepuluh soal akhir. Tetap di tab yang sama tanpa memuat ulang. Simpan pasangan skor jika ingin melihat rekap atau mengekspor JSON. Tombol pengeras suara mengaktifkan atau mematikan bunyi tombol, kicau burung dan suara cuaca. Suara dimulai setelah interaksi pertama. Gerimis terdengar ringan, hujan deras lebih rapat, sungai meluap bergemuruh. Jeda menghentikan suara cuaca dan kicau burung kembali setelah simulasi selesai. Kuis baru berisi cerita pencegahan banjir tanpa hitungan. Jawaban tepat berwarna hijau dengan tanda centang. Jawaban keliru berwarna merah dengan tanda silang dan jawaban tepat ikut ditampilkan. Baca alasannya lalu tekan **Soal berikutnya** atau **Lihat hasil**. Hasil versi sebelumnya tetap terpisah karena umpan balik langsung juga membantu siswa belajar selama kuis. Pengaturan tersimpan jika peramban mengizinkan penyimpanan lokal.

## Coba saran AI dan selokan

1. Pilih **Bangun kota**, pulau kosong lalu **Kampung kecil**. Tekan **Turunkan hujan** dan pilih **Hujan deras**. Amati bangunan yang terdampak.
2. Ketuk burung hantu **Ruru** pada tombol **Tanya Ruru** saat simulasi atau **Tanya Ruru untuk cuaca ini** di laporan. Saat hujan, Ruru menghentikan waktu sejenak. Tutup percakapan untuk kembali atau pilih saran untuk kembali membangun. Ketuk teks untuk menampilkan seluruh kalimat. Kamu juga bisa memilih **Tanya Ruru** di layar membangun lalu menentukan cuaca. Pilih satu saran untuk menyorot lokasi. Perubahan hanya terjadi jika kamu menyetujuinya. Tanda silang membatalkan saran. Gunakan **Urungkan** untuk membatalkan perubahan yang sudah diterapkan.
3. Ketuk tombol sampah **Bersihkan semua** di editor. Semua selokan tersumbat langsung bersih. **Urungkan** mengembalikan semuanya sekaligus. Jika Ruru menyarankan pembersihan, bingkai kuning menyorot semua selokan tersumbat. Tekan **Bersihkan** untuk menerapkannya. Di dunia nyata, laporkan kepada orang dewasa atau petugas.
4. Jalankan hujan yang sama. Bandingkan hasil dengan laporan sebelumnya. Mengapa air masih bisa menggenang walaupun sampah sudah diangkat? Coba tambahkan taman lalu uji kembali.
5. Untuk mencoba dari awal, pilih **Air → Selokan**. Setiap selokan baru tersumbat. Ketuk petak tersumbat dengan alat Selokan atau tekan ikon sampah untuk membersihkan semuanya. Angka pada tombol menunjukkan jumlah selokan tersumbat.
6. Gunakan **← Kembali** di kiri atas untuk keluar dari jendela, kembali dari hujan ke editor atau dari editor ke menu utama. Untuk layar kecil gunakan ikon panah.

AI menguji beberapa pilihan dalam permainan. Hasilnya bukan jaminan kota bebas banjir. Jika persentase genangan tetap, berkurangnya air yang melebihi ambang genangan juga bisa menjadi perbaikan.

## Percobaan pertama

1. Tekan **Belajar main → Mulai bersama Bubu**. Bersama Bubu, pilih tebakanmu. Pasang selokan di petak kuning lalu tekan **Turunkan hujan**. Biarkan kisinya tertutup sampah dulu.
2. Tanam pohon, bersihkan semua selokan, lalu tambahkan taman. Setelah setiap perubahan, jalankan hujan yang sama. Ikuti bingkai kuning atau tombol di panel latihan. Amati air yang meresap, air yang keluar, dan persentase genangan. Ketiganya bisa berubah dengan cara berbeda.
3. Tekan **Bangun kota**. Pilih satu dari tiga pulau. Mulailah dengan tanah kosong atau kampung kecil. Latihan tidak mengganti pulau yang kamu simpan.
4. Seret benda dari Kota, Alam, atau Air. Bisa juga pilih benda lalu ketuk petaknya. Seret benda ke area kosong atau tukar dua benda yang sama ukurannya. Menempatkan benda baru dari kotak mengganti semua benda yang tersentuh. Ketuk petak mana pun dari sebuah benda untuk menghapus seluruh tapak dengan penghapus. Bingkai merah berarti penempatan tidak diizinkan. Pakai penghapus atau tombol urungkan. Di ponsel geser daftar benda ke samping. Tombol kotak menampilkan denah dari atas. Panah melingkar di bawah memutar kamera tepat 90° tiap tekan. Gunakan + untuk memperbesar, lalu aktifkan panah empat arah dan seret untuk menjelajah. Pilih kembali benda untuk membangun.
5. Tekan **Turunkan hujan**. Pilih Gerimis, Hujan deras, atau Sungai meluap. Coba sambungkan aliran dari hulu ke tepi pulau lain. Tambahkan selokan, kolam atau tanggul. Uji kembali dengan cuaca yang sama. Apakah ada rumah yang kini bebas genangan? Apakah air berkumpul di tempat lain?

## Kotak benda

Lebar × panjang diukur sesuai sumbu peta awal. Putaran kamera mempertahankan posisi dan ukuran setiap benda.

| Tapak | Benda |
| --- | --- |
| 1 × 1 | Rumah, jalan, beton, rumput, pasir, pohon, kolam, sungai, jembatan, selokan, tanggul, sumur resapan |
| 2 × 1 | Toko, halte |
| 2 × 2 | Apartemen, sekolah, area main, rawa |
| 3 × 2 | Taman, rumah sakit (RS), pasar, kebun |
| 4 × 2 | Sawah, bukit |
| 2 × 3 | Lapangan |
| 3 × 3 | Hutan, waduk |

## Simpanan

Jika riwayat versi 4.0 masih tersedia pada alamat yang sama, permainan mencoba memperluas peta lama. Benda bisa bergeser ke ruang terdekat. Susunan padat yang tidak muat perlu dibuat ulang. Versi 4.5 dapat membaca simpanan lama dari profil, alamat dan port peramban yang sama. Perubahan disimpan terpisah agar salinan 4.4 tetap utuh. Berkas HTML yang baru diunduh bisa memiliki penyimpanan sendiri.

Pulau tersimpan otomatis di peramban yang sama jika penyimpanan lokal diizinkan. File luring dan alamat server memiliki tempat simpan terpisah. Memindahkan file, menghapus data peramban atau menutup mode privat dapat menghilangkan simpanan. Tombol Ulang meminta konfirmasi sebelum mengganti pulau. Tidak perlu mengisi nama anak.

## Untuk guru dan pengembang

Dunia 25 × 25 memiliki 27 jenis benda dan permukaan. Waktu berjalan satu menit simulasi per 0,3 detik. Di tiap menit, empat langkah menghitung hujan, tambahan air dari hulu, resapan, aliran keluar dan perpindahan ke empat tetangga. Perpindahan mengikuti selisih tinggi permukaan air dan dibatasi oleh jumlah air yang tersedia. Petak saluran di tepi dapat membuang air keluar, kecuali sumber hulu saat luapan. Selokan terhubung ke saluran pembuangan bawah tanah imajiner. Bukit dan tanggul menaikkan tanah. Kolam dan sungai punya ruang penampung di bawah permukaan.

Sisa air 20 mm per petak darat menandai genangan dalam permainan. Kolam, sungai, rawa, waduk dan jembatan tidak ikut dihitung. Tinggi air diperbesar secara visual. Nilai hujan, resapan, tinggi dan aliran adalah parameter latihan. Model ini menyederhanakan perubahan daya serap dan mengabaikan kecepatan aliran nyata dan jaringan pipa setempat. Tidak ada prediksi bencana, kerusakan gedung atau kedalaman banjir di lokasi nyata. Angka permainan berasal dari model air per petak. Model AI di halaman lab tetap terpisah.

Kode permainan berada di frontend/island.mjs (air), blocks.mjs dan scene.mjs (grafis), play.mjs (kontrol), play.css dan index.html. Jalankan `node tests/standalone.cjs` setelah mengubah kode untuk memperbarui berkas luring. Uji logika dengan `node tests/pulau.mjs`. Uji peramban memerlukan Playwright dan Chrome. Gunakan `node tests/pulau.cjs` serta `node tests/offline.cjs` dan `node tests/revision.cjs`. Tes lab 3.0 kini membuka lab.html. Model saran kota dilatih ulang untuk aksi pembersihan bersama. Model lab tidak berubah. Lihat docs/AI-KOTA.md dan jalankan juga node tests/advisor.mjs serta node tests/features.cjs.
