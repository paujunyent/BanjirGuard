# BanjirGuard 4.5.2 | Pulau Hujan

## Bantuan AI · 4.5.2

Codex memperbarui nama Bubu dan kontrol putar, menguji perilaku di Chrome dan menyiapkan kode untuk GitHub. Skenario permainan dan regresi resapan berasal dari 4.5.1.

## Bantuan AI • Revisi 4.5.1

Atas permintaan pengguna, Codex memeriksa versi 4.5, mencari rujukan UMY, menyalin pengukuran, melatih regresi, mengubah mesin air dan tampilan, melatih ulang model Ruru, menguji dan mendokumentasikan hasil. Pilihan normalisasi, jenis lahan, waktu basah efektif dan batas menit 30 adalah keputusan implementasi. Verifikasi manusia dan pengukuran dampak pada siswa tetap perlu dicatat terpisah.

## Bantuan AI • Revisi 4.5

Atas permintaan pengguna, Codex memeriksa arsip 4.4, menulis perubahan editor, penyimpanan, rendering, tampilan persentase dan label Tanya Ruru, memperbarui dokumentasi, serta menulis dan menjalankan uji otomatis. Model yang dilatih sebelumnya dipertahankan tanpa pelatihan ulang. Hasil uji perangkat lunak tercatat di CHECKLIST.md. Tim perlu memverifikasi aplikasi sebelum presentasi dan mencatat kontribusi manusia serta hasil uji siswa yang benar-benar dilakukan.

Lihat [Tanya Ruru, cara kerja dan hasil uji](AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](../MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.

Bantuan AI versi 4.0 mencakup desain, pemrograman, pengujian dan penulisan panduan untuk Pulau Hujan. Tim perlu mencatat penggunaan dan verifikasi yang benar-benar dilakukan.

# Berkas kerja AoL COMP6065001 • periksa kode dengan dosen
Nama berkas asesmen menyebut COMP6056001. Isi formulir menyebut COMP6065001. Gunakan kode yang dikonfirmasi kelas.

## Pemetaan bukti
|Bobot|Bukti yang tersedia|Yang perlu dilengkapi mahasiswa|
|---|---|---|
|Komunikasi 10%|PANDUAN.md, dua putaran terkontrol dan pertanyaan presentasi|Presentasi langsung atau video sesuai ketentuan kelas. Setiap anggota berlatih menjelaskan satu keputusan.|
|Kerja sama 10%|Templat di bawah|3–5 anggota mencatat kontribusi masing-masing dan menyepakatinya.|
|Desain aplikasi 50%|Kode sumber, model, grafik, EVALUASI.md, uji browser dan API|Periksa sendiri hasil, tunjukkan perubahan, bahas kelemahan label dan cara dosen menilai regresi.|
|Laporan 30%|Kerangka dan rujukan di README.md, catatan teknis, panduan evaluasi|Susun PKM-KC atau PKM-RE sesuai arahan dosen. Jangan mengisi hasil penelitian yang belum dilakukan.|

## Rancangan argumen laporan
- Pendahuluan. Hubungkan masalah banjir perkotaan dan drainase Indonesia dengan SDG 11. Bedakan dampak fisik banjir dengan kebutuhan literasi yang dapat ditangani aplikasi. Verifikasi kebutuhan pengguna secara mandiri.
- Rumusan masalah. Bagaimana mengisolasi efek satu intervensi dan menunjukkan keterbatasan model data kepada peserta? Tetapkan indikator sebelum kegiatan.
- Kajian pustaka. Gunakan pemetaan lima sumber di README untuk konteks Indonesia, limpasan, infiltrasi, saluran dan interpretasi model. Periksa sumber, tahun dan gaya sitasi sebelum penyerahan.
- Metode. Jelaskan anggaran air, dua profil AI, audit, data latih/validasi/uji, pembanding dan desain pengukuran belajar. Jelaskan mengapa skor tabel tidak memengaruhi neraca air.
- Hasil. Bedakan keluaran simulasi, metrik regresi, uji aplikasi dan data peserta jika tersedia. Sertakan kegagalan, keterbatasan dan alternatif.
- Diskusi dan penutup. Jelaskan temuan formula label, pengujian independen yang dibutuhkan dan batas dampak sosial. Lengkapi jadwal, biaya, referensi, lampiran serta format terbaru yang diwajibkan dosen.

## Catatan penggunaan AI
Tim menyampaikan bahwa dosen mencabut batas persentase bantuan AI. Tidak ada klaim bahwa persyaratan lainnya dicabut. Deklarasi resmi tetap perlu diserahkan. Bantuan di bawah ini merupakan draf teknis untuk diverifikasi, dimodifikasi dan dipertanggungjawabkan oleh tim.

|Bagian|Alat dan ringkasan instruksi|Bantuan aktual|
|---|---|---|
|Ide dan perumusan|ChatGPT/Codex, prompt BanjirGuard v2 dan permintaan pengembangan lengkap|Kerangka masalah, eksperimen terkontrol, batas penggunaan indeks dan rencana pengukuran.|
|Kode dan data|ChatGPT/Codex, implementasi dan pemulihan|Pemrograman Python dan JS, audit, pelatihan lima model, evaluasi, pemulihan parameter numerik, pengujian dan pengemasan.|
|Gambar dan visualisasi|ChatGPT/Codex, prioritas desain profesional|Geometri Canvas melalui kode, tata letak responsif dan grafik validasi. Tidak menggunakan foto peserta.|
|Penulisan|ChatGPT/Codex, dokumentasi dan presentasi|Materi bahasa Indonesia, kuis, panduan, kerangka presentasi, analisis dan catatan keterbatasan.|

Salin prompt asli dan catatan perubahan yang benar-benar digunakan ke formulir deklarasi BINUS. Tambahkan penggunaan alat lain oleh tim. Isi estimasi aktual jika kolom formulir masih meminta, tanpa mengarang angka. Tidak ada tanda tangan atau persetujuan yang dibuat oleh aplikasi.

## Templat kontribusi per anggota
Nama __________ NIM __________ Peran __________

|Tanggal|Pekerjaan pribadi|Keputusan, alasan dan alternatif|Bukti berkas/komit|Verifikasi rekan|
|---|---|---|---|---|
| | | | | |
| | | | | |

Bagian keluaran AI yang saya periksa dan ubah __________
Uji yang saya jalankan dan hasilnya __________
Persetujuan seluruh anggota dan tanggal __________
## Tambahan log versi 3.0
Permintaan penyelesaian seluruh fitur mencakup pengembangan setelah MVP. ChatGPT/Codex mengaudit versi 2.0, mengimplementasikan WebGL2, pembandingan, pembelajaran dan diskusi warga, merangkai dashboard dan rekap, menambahkan pengujian lengkap, menjalankan uji Chrome dan memperbarui dokumentasi. Tim tetap perlu membedakan bantuan ini dari perubahan dan pengujian yang benar-benar dilakukan anggota.

## Catatan bantuan AI untuk revisi 4.1

Pengguna menentukan perubahan menu, enam ukuran tapak, dimensi peta, putaran kamera dan efek suara. Asisten AI mengembangkan dan menjalankan kode, menyusun sembilan benda tambahan, menentukan ukuran sekolah, mendesain kampung awal, menyesuaikan latihan, menyusun tes dan dokumentasi. Bobot model pembelajaran mesin tidak diubah. Angka permainan berasal dari simulasi, hasil tes peramban berasal dari otomasi. Tidak ada respons peserta atau data dampak baru. Tim mahasiswa tetap perlu memahami kode dan mencatat kontribusi, uji mandiri serta ketentuan dosen yang berlaku.

## Bantuan AI 4.2

Pengguna menentukan sasaran pembelajaran dan fitur. Asisten AI membuat agen rekomendasi, data simulasi dan kode pelatihan, menjalankan pelatihan, menggambar sampah dengan geometri, menyusun suara dan melodi, menulis skenario kuis, menambahkan navigasi serta melakukan pengujian otomatis dan dokumentasi. Parameter skor dan kondisi saluran ditetapkan sebagai pilihan desain. Tidak ada pengukuran pada siswa atau klaim pengurangan banjir di dunia nyata. Tim mahasiswa perlu memeriksa hasil sendiri sebelum mengatribusikan pekerjaan dan mempresentasikan batas model.

## Bantuan AI 4.3

Pengguna menentukan perubahan pembelajaran dan interaksi. Asisten AI merancang dan mengimplementasikan tokoh asli Ruru, efek kicau dan seruan, delapan langkah tutorial, warna dan alasan kuis, perubahan tindakan selokan, pelatihan ulang model saran, pengujian dan dokumentasi. Tidak ada aset permainan lain yang disalin. Belum ada data siswa untuk menilai efek pembelajaran. Skor 4.3 dipisahkan dari skor 4.2 karena umpan balik langsung mengubah kondisi penilaian.

## Bantuan AI • Revisi 4.4

Pengguna menentukan konsep jalur bergelembung, warna aplikasi dan cakupan pencegahan banjir. Asisten AI mengembangkan peta interaktif, percobaan dan pertanyaan, integrasi simulasi, pengujian dan dokumentasi. Ilustrasi memakai elemen aplikasi dan kode SVG/CSS asli. Hasil simulasi dan penyelesaian otomatis tidak mewakili data belajar siswa.
