# BanjirGuard 4.5.2 | Pulau Hujan

## Resapan air pada versi 4.5.1

Pilih **Bangun kota → Kampung kecil → Turunkan hujan → Hujan deras**. Perhatikan **Daya serap tanah**. Setelah hujan, buka **Ke mana air pergi?** untuk melihat grafik. Kapasitas dihitung sebagai rata-rata lahan tanah yang memakai model. Air yang sudah meresap dihitung sebagai rata-rata seluruh kota.

Regresi linear menggunakan pola penurunan laju resapan dari pengukuran UMY. Angka laju tiap jenis lahan tetap mengikuti desain permainan. Model ini untuk belajar. Baca [panduan demo dan evaluasi](Water-Regression-4.5.1.md).

## Bangun kota

Pilih **Lapangan** di Kotak benda. Tekan **Putar benda** atau **R** sekali. Ukurannya berubah dari 2 × 3 menjadi 3 × 2. Ketuk peta untuk memasang. Klik bangunan di peta untuk memilihnya. Tekan **Putar** di dekat bangunan atau **R** berulang kali. Klik **✓**, klik petak kosong atau tekan **Esc** untuk selesai. Seret untuk memindahkan. Setiap perubahan langsung tersimpan dan bisa diurungkan. Tiap putaran sebesar 90°. Jika ruangnya kurang, pindahkan benda dahulu. Panah melingkar di bawah tetap memutar kamera.

Tekan **Tanya Ruru** untuk memeriksa kota. Angka seperti **95,2%** berarti bagian dari seluruh kota yang tergenang di darat. Jumlah bangunan terdampak tetap ditampilkan terpisah. Ulangi cuaca yang sama setelah mengubah tata letak untuk membandingkan hasil.

[Belajar main • Jalur 14 gelembung](JELAJAH.md) tersedia di berkas luring dan http://127.0.0.1:8765/v4.5.2/ setelah server dijalankan.

Lihat [Tanya Ruru, cara kerja dan hasil uji](AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](../MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.

# BanjirGuard • Panduan tim dan pengajar

## Masalah yang hendak dijelaskan
Di jalan yang sering tergenang, dua usulan warga bisa sama-sama masuk akal. Sebagian ingin mengganti beton dengan taman. Sebagian ingin memperbaiki saluran. Jika hujan pada dua hari berbeda, membandingkan foto genangan saja tidak bisa memisahkan efek tindakan dari perubahan hujan. BanjirGuard menyediakan dua kampung fiktif dengan kondisi awal sama sehingga pelajar bisa mengubah satu faktor, mengukur dua jalur air dan mendiskusikan batas kesimpulannya.

Tujuan SDG 11 adalah mendukung literasi warga tentang limpasan perkotaan. Aplikasi belum mengukur pengurangan banjir, kerugian atau biaya di lingkungan nyata. Anggaran di permainan sepenuhnya rekaan. Untuk diskusi RT/RW gunakan contoh jalan fiktif. Tanyakan data hujan, tanah, elevasi, kondisi saluran, titik keluar dan akses warga yang perlu diperiksa sebelum mengajukan perubahan.

## Demo lima menit
|Waktu|Tindakan|Alasan|
|---|---|---|
|0–1|Mulai Eksperimen. Minta seorang siswa menyatakan dugaan sebelum mengganti beton.|Pisahkan dugaan dari pengamatan.|
|1–2|Ubah beton, jalankan, jeda lalu lanjut. Bandingkan dan simpan sebagai Taman.|Minta siswa mencari ke mana 6 mm berpindah.|
|2–3|Lanjut ke saluran. Pilih dugaan, perbesar saluran, jalankan dan simpan sebagai Saluran.|Sisa sama, tetapi jalur air berbeda.|
|3–4|Uji Model AI. Buka semua masukan, ubah DrainageSystems dari 10 ke 0.|Indeks berubah dari 0,450 ke 0,400. Arti fisik dua skor belum diketahui.|
|4–5|Tantangan pertama. Gunakan satu taman dan satu perbaikan saluran. Jalankan dan jawab Keduanya.|Bandingkan dampak gabungan dengan perkiraan awal. Tanyakan batas model.|

Kuis dilakukan terpisah dari demo singkat. Untuk mengganti tingkat penjelasan pada Belajar dan Tentang AI, klik Mode Anak atau Mode Umum. Klik logo untuk kembali ke beranda. Pada ponsel, Kota A dan Kota B berbagi jam yang sama. Gunakan tombol rotasi, zoom, Pusatkan atau 2D. Seret untuk menggeser peta. Kenali objek menjelaskan empat elemen. Dengan keyboard, gunakan Tab, tombol panah pada pilihan, dan Enter. Pengaturan pengurangan gerakan menghilangkan animasi hujan.

## Kunci pengamatan
Semua nilai dalam mm rata-rata kawasan untuk satu jam, hujan 30 mm/jam, air awal nol. Daya resap tanah terbuka diasumsikan 20 mm/jam. Kota A memiliki 20% resapan dan kapasitas saluran 8 mm/jam. Taman menambah 30 poin persentase resapan. Saluran baru menambah 6 mm/jam.

|Kondisi|Meresap|Tersalur|Sisa|
|---|---:|---:|---:|
|Awal|4|8|18|
|Taman|10|8|12|
|Saluran|4|14|12|
|Keduanya|10|14|6|

Setiap baris berjumlah 30. Di Eksplorasi bebas coba hujan 2 mm/jam dan taman 50%. Kedua kota dapat menyerap seluruh air karena 2 lebih kecil dari 4 maupun 10. Tambahan kapasitas tidak selalu mengubah hasil. Peta menunjukkan ilustrasi kawasan, bukan sebaran air per rumah. Ukuran petak bukan pengukuran luas geometris.

## Cara memodifikasi dengan aman
1. frontend/water.mjs berisi step, budget dan mission. Ubah satu parameter rekaan, prediksi dampaknya, lalu perbarui uji numerik. Jika persamaan atau interpretasi berubah, naikkan versi air-1 di frontend/app.mjs agar catatan lama tetap historis.
2. frontend/terrain.mjs menggambar kota WebGL2. frontend/city.mjs menjadi denah Canvas ringan untuk mode 2D. Kedua kanvas memakai sudut, urutan waktu dan pola hujan deterministik yang sama. Perubahan gambar tidak boleh memengaruhi budget.
3. frontend/app.mjs menangani navigasi, keadaan, perbandingan, riwayat dan urutan respons asinkron AI. frontend/quiz.mjs memisahkan penilaian belajar dari metrik model. Untuk mengganti butir, pilihan pertama di setiap daftar sumber adalah jawaban benar. positions menentukan urutan tampilan. Ubah versi penyimpanan bila mengganti instrumen.
4. backend/server.py menjalankan server loopback dan SQLite. Demo memuat model.json sekali saat proses dimulai. Jangan mengganti file ini dengan model yang tidak diketahui asalnya. Setelah perubahan mulai ulang server dan bandingkan profil referensi dengan API.
5. ai/training/train.py untuk reproduksi penuh pada Python 3.12 di lingkungan terpisah. Salin proyek, pasang requirements.lock, jalankan python ai/training/train.py "jalur/archive (1).zip" --full. Jangan gunakan hasil uji akhir untuk menyetel model. Skrip verify.py memeriksa data dan parameter versi ini pada latih dan validasi, serta menggambar grafik SVG. Jalankan hanya terhadap versi yang sesuai. Saat bereksperimen dengan data baru, buat pemisahan dan nomor versi baru.

## Penyimpanan dan privasi
Riwayat disimpan dalam riwayat.sqlite di direktori proyek. Simpan judul tanpa nama orang. Pilih dua catatan untuk membandingkan sisa B. Buka, Ganti nama, Ekspor dan Hapus berlaku pada satu catatan. Salinan JSON yang diekspor perlu dihapus terpisah. Peramban menyimpan keadaan terakhir dan lencana secara lokal. Menghapus catatan SQLite tidak menghapus data situs. Hapus data situs setelah sesi di perangkat bersama. Riwayat tidak memiliki pemisahan pengguna. Jangan membuka server ke jaringan publik.

## Tanya jawab presentasi
**Mengapa memakai AI jika rumusnya sederhana?** Tujuannya menguji apa yang dipelajari sistem dari label. Pembanding sederhana mengungkap hubungan aritmetis. Kegunaan AI di sini adalah kegiatan literasi data. Nilai indeks tidak menggerakkan hujan.

**Mengapa bukan model hutan acak?** Model jumlah lebih sederhana dan galat validasinya lebih kecil. Perbandingan memakai data dan metrik yang sama.

**Apakah taman pasti lebih baik?** Dua intervensi memberi sisa sama pada contoh. Hasil bergantung pada asumsi, biaya, tanah dan saluran. Aplikasi tidak memilih proyek lapangan.

**Apa yang akan menggugurkan klaim kalian?** Jika siswa hanya menghafal angka dan gagal pada soal pemindahan konsep, manfaat belajar belum kuat. Jika pengamatan dunia nyata tidak cocok, jangan menafsirkan indeks sebagai prakiraan lokal.
## Pembaruan versi 3.0

Di layar awal gunakan Sudut untuk mengubah elevasi. Klik sekolah, jembatan, saluran, halaman atau rumah untuk membuka penjelasan. Jika 3D tidak didukung, denah 2D tetap menjalankan perhitungan yang sama. Tekan 2D untuk beralih secara manual dan Coba 3D untuk kembali.

Di Belajar, geser satu parameter dan tekan Coba perubahan. Jawab pertanyaan lalu buka Diskusi warga. Pilih Gang Kenanga, Jalan Sawo atau Lapangan Anggrek untuk membandingkan taman dan saluran dengan data rekaan. Tanyakan mengapa pilihan dengan sisa air sama belum tentu memiliki biaya dan kelayakan yang sama.

Di Riwayat, pilih dua judul dan tekan Bandingkan. Baca kolom perubahan dari catatan pertama ke kedua. Tabel memakai urutan tampilan terbaru dahulu. Periksa durasi dan waktu pengamatan sebelum membandingkan. Di Tentang AI, pilih Prediksi, Residu dan Pengacakan. Jelaskan kepada kelas bahwa model belajar dari label tabel, sedangkan kota mengikuti neraca air.
