# Evaluasi teknis dan rencana pengukuran belajar

## Apa yang diuji
Regresi terawasi mengestimasi FloodProbability dengan 20 skor tabel. Keluaran dinamai Indeks Risiko Banjir Simulasi tanpa satuan. Dataset acuan adalah flood.csv sebanyak 50.000 baris. Tidak ada nilai hilang, profil identik, label berlawanan untuk profil sama, atau profil flood.csv yang persis sama dengan profil train.csv maupun test.csv pada pemeriksaan kolom prediktor. Ketiadaan duplikat tidak membuktikan independensi sumber. Tidak ada penanda waktu atau wilayah untuk evaluasi lintas lokasi. Definisi target, geografi, arah fisik skor dan lisensi belum terverifikasi. Data asli tidak disertakan.

## Hasil model bg-9cf6a233-sk
Satu pembagian berbasis profil, PCG64 seed 42, memberi 35.000 latih, 7.500 validasi dan 7.500 uji. Semua kandidat memakai pembagian sama. MAE validasi terendah menjadi dasar pemilihan. Selisih hingga 10⁻¹² dianggap seri, dengan prioritas pada model jumlah yang sederhana. Tidak ada penyetelan ambang kelas.

|Model|MAE validasi|RMSE validasi|R² validasi|Waktu latih, detik|
|---|---:|---:|---:|---:|
|Rerata|0,039947|0,050179|−0,000135|0,0342|
|Jumlah skor|8,302 × 10⁻¹⁷|1,040 × 10⁻¹⁶|1,000|0,0425|
|Linear bebas|1,387 × 10⁻¹⁶|1,595 × 10⁻¹⁶|1,000|0,0477|
|Pohon kedalaman 8|0,034944|0,044012|0,230601|0,1647|
|40 pohon kedalaman 12|0,024232|0,030611|0,627814|2,3129|

Setelah pemilihan, regresi jumlah diuji sekali pada 7.500 profil. MAE 8,2423 × 10⁻¹⁷, RMSE 1,0342 × 10⁻¹⁶ dan R² 1,000. Inferensi numerik seluruh kelompok uji memerlukan 0,00162 detik, tanpa jaringan atau waktu HTTP. Waktu berlaku pada perangkat pelatihan. MAE adalah rerata besar kesalahan. RMSE memberikan bobot yang lebih besar pada kesalahan besar. R² membandingkan kesalahan kuadrat dengan variasi label. R² bukan akurasi klasifikasi. Minta dosen menetapkan cara menilai ketentuan akurasi 85% untuk regresi.

Koefisien terlatih sekitar 0,005 dengan konstanta mendekati nol. Contoh profil berjumlah 90 sehingga indeks sekitar 0,450. Mengurangi satu fitur sebesar 10 menurunkan indeks 0,050. Kecocokan mendekati presisi mesin menunjukkan bahwa model dapat meniru rumus pelabelan. Ini menimbulkan risiko bahwa tugas hanya mengulang definisi target. Proses pembuatan label sebenarnya belum dikonfirmasi. Tidak ada pengujian terhadap kejadian banjir teramati. Tanpa observasi kejadian, kalibrasi, serta validasi lintas wilayah dan waktu, klaim peluang atau peringatan dini tidak dapat dipertahankan.

## Asal artefak
Pelatihan dan pengujian akhir dilakukan di Linux dengan scikit-learn 1.8.0. ZIP awal tidak dapat ditransfer kembali ke Windows. Paket ini memakai ekspor numerik yang direkonstruksi dari koefisien dan log run tersebut, dengan nama kolom, profil dan himpunan nilai dari checkpoint Windows untuk pembagian sama. Tidak menyertakan berkas biner joblib awal. Skrip train.py --full menghasilkan ulang pipeline joblib, JSON dan grafik PNG. Angka di metrics.json ditranskripsikan dari keluaran asli, bukan pengukuran baru di Windows. Verifikasi Windows mencocokkan SHA-256 ZIP dan CSV, mengulang least squares hanya pada data latih, memeriksa koefisien sampai 10⁻¹², seluruh dukungan skor dan indeks profil, serta menguji ulang MAE validasi. Data uji tidak dipakai ulang untuk pemilihan atau evaluasi model Windows.

Grafik berikut dibangun ulang pada validasi. Titik yang sama bertumpuk. Residu didefinisikan sebagai prediksi dikurangi target. Pengacakan satu kolom lima kali mengukur kenaikan MAE. Fitur berkorelasi dapat saling menggantikan dan pengacakan dapat menghasilkan kombinasi tidak lazim. Kepentingan ini tidak menunjukkan kausalitas.

- [Prediksi terhadap label](../ai/evaluation/prediksi.svg)
- [Residu](../ai/evaluation/residu.svg)
- [Kepentingan permutasi](../ai/evaluation/permutasi.svg)

## Dampak sosial yang dapat diukur
Belum ada peserta, perubahan nilai belajar atau dampak lapangan yang terukur. Uji perangkat lunak dengan jawaban otomatis hanya membuktikan alur data. Jangan memasukkan hasil uji tersebut ke laporan dampak.

Pertanyaan evaluasi adalah apakah peserta bisa menjelaskan ke mana air berpindah, mengendalikan variabel, menerapkan batas kapasitas pada contoh baru dan membedakan indeks dengan prakiraan. Kuis berisi dua bentuk sepuluh soal dengan topik sejajar. Kesetaraan tingkat kesulitan belum diuji secara psikometris.

1. Sebelum kegiatan penelitian dengan anak, minta persetujuan sekolah, izin wali dan kesediaan anak. Sediakan pilihan belajar tanpa menyimpan hasil. Hindari pengumpulan nama, kontak dan lokasi.
2. Mulai dengan penyimpanan kosong pada perangkat kegiatan. Kerjakan kuis awal sendiri. Jangan memuat ulang tab. Gunakan dua putaran dan kegiatan AI yang sama bagi semua peserta. Kembali ke Kuis untuk soal akhir. Simpan hanya jika diizinkan. Periksa rekap dan ekspor JSON anonim. Hapus pasangan dari perangkat setelah pemindahan yang disetujui. Tentukan penanggung jawab dan tanggal penghapusan salinan ekspor.
3. Satu pasangan lengkap adalah unit analisis. Hitung perubahan per pasangan sebagai skor akhir dikurangi awal, dari −10 sampai +10. Laporkan jumlah pasangan, rerata perubahan, jumlah membaik, tetap dan menurun serta ketepatan tiap topik sebelum dan sesudah. Laporkan soal penerapan baru secara terpisah. Gunakan python analisis.py "hasil-belajar.json" untuk menghitung dari satu ekspor. Hindari menghitung dua kali ekspor berulang. Catat jumlah sesi tidak selesai secara agregat hanya bila diizinkan.
4. Diskusikan efek latihan, perbedaan kesulitan, pengaruh guru, seleksi sukarela, pengulangan peserta dan tidak adanya kelompok kontrol. Jangan menyimpulkan kausalitas. Pertimbangkan uji retensi tertunda dengan izin baru. Tidak ada estimasi penurunan risiko banjir dari kuis.
