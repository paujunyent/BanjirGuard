# BanjirGuard 4.5.2 | Pulau Hujan

## Mulai bermain

Buka **Pulau-Hujan.html** di Chrome atau Edge. Berkas ini bisa dimainkan tanpa internet. Untuk menjalankan server dan lab, gunakan **start.cmd** di Windows atau **bash start.sh** di Linux.

Di versi 4.5.2, Bubu memandu latihan pertama. Untuk mencoba kontrol baru, pilih **Bangun kota**, lalu **Kampung kecil** di pulau kosong. Klik salah satu rumah. Gunakan **R** atau **Putar** untuk memutarnya 90°. Klik **✓** atau tekan **Esc** untuk selesai. Seret rumah ke lokasi baru. Tombol panah melingkar di bawah mengubah sudut kamera.

Simpanan memakai kunci yang sama dengan 4.5.1. Gunakan alamat server dan profil peramban yang sama untuk melanjutkan kota lama. Berkas HTML yang dibuka dari jalur lain bisa memiliki penyimpanan yang berbeda.

## Resapan air pada versi 4.5.1

Pilih **Bangun kota → Kampung kecil → Turunkan hujan → Hujan deras**. Perhatikan **Daya serap tanah**. Setelah hujan, buka **Ke mana air pergi?** untuk melihat grafik. Kapasitas dihitung sebagai rata-rata lahan tanah yang memakai model. Air yang sudah meresap dihitung sebagai rata-rata seluruh kota.

Regresi linear menggunakan pola penurunan laju resapan dari pengukuran UMY. Angka laju tiap jenis lahan tetap mengikuti desain permainan. Model ini untuk belajar. Baca [panduan demo dan evaluasi](docs/Water-Regression-4.5.1.md).

## Bangun kota

Pilih **Lapangan** di Kotak benda. Tekan **Putar benda** atau **R** sekali. Ukurannya berubah dari 2 × 3 menjadi 3 × 2. Ketuk peta untuk memasang. Klik bangunan di peta untuk memilihnya. Tekan **Putar** di dekat bangunan atau **R** berulang kali. Klik **✓**, klik petak kosong atau tekan **Esc** untuk selesai. Seret untuk memindahkan. Setiap perubahan langsung tersimpan dan bisa diurungkan. Tiap putaran sebesar 90°. Jika ruangnya kurang, pindahkan benda dahulu. Panah melingkar di bawah tetap memutar kamera.

Tekan **Tanya Ruru** untuk memeriksa kota. Angka seperti **95,2%** berarti bagian dari seluruh kota yang tergenang di darat. Jumlah bangunan terdampak tetap ditampilkan terpisah. Ulangi cuaca yang sama setelah mengubah tata letak untuk membandingkan hasil.

[Belajar main • Jalur 14 gelembung](docs/JELAJAH.md) tersedia di berkas luring dan http://127.0.0.1:8765/v4.5.2/ setelah server dijalankan.

Lihat [Tanya Ruru, cara kerja dan hasil uji](docs/AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.

# BanjirGuard 3.0
Simulasi Interaktif Banjir Perkotaan dan Eksplorasi Indeks Risiko Berbasis Machine Learning

## Urutan membaca
- [Daftar pemeriksaan dan batas pengujian](CHECKLIST.md)
- [Panduan kelas dan presentasi](docs/PANDUAN.md)
- [Arsitektur, API, penyimpanan dan reproduksi](docs/TEKNIS.md)
- [Model, grafik dan evaluasi dampak](docs/EVALUASI.md)
- [Rubrik, templat kontribusi dan log AI](docs/AOL.md)

## Jalankan

Ekstrak semua berkas lalu klik dua kali start.cmd di Windows. Pemandu tim ada di docs/PANDUAN.md dan catatan evaluasi di docs/EVALUASI.md.

Dari direktori hasil ekstraksi, gunakan Python 3.11–3.14 dan perintah python backend/server.py --open (Windows) atau python3 backend/server.py --open (WSL). Alamat http://127.0.0.1:8765. Hentikan dengan Ctrl+C. Tidak perlu jaringan atau pelatihan ulang. Bila port dipakai, atur variabel BG_PORT. Jika AI tidak tersedia, periksa ai/models/model.json dan mulai ulang. Gunakan folder yang bisa ditulis agar SQLite berfungsi. Jangan membuka index.html langsung.

Uji dengan python tests/smoke.py dan node tests/water.mjs. Untuk pelatihan lengkap buat lingkungan virtual baru, aktifkan, jalankan python -m pip install -r requirements.txt lalu python ai/training/train.py "jalur/archive (1).zip" --full dari akar proyek. Untuk versi ringan gunakan tanpa --full. Jangan gunakan hasil uji sebelumnya untuk mengubah model. Jangan memuat joblib dari pihak lain. Demo hanya membaca JSON. Gunakan requirements.lock untuk lingkungan pelatihan Python 3.12. Pelatihan ulang dilakukan di salinan terpisah.

## Demo lima menit
1. Menit pertama. Klik Mulai Eksperimen. Tebak sisa di B. Kedua kota menerima 30 mm/jam selama satu jam.
2. Ganti beton jadi taman dan jalankan. Jeda lalu lanjutkan. Bandingkan 18 mm di A dengan 12 mm di B. Ke mana 6 mm itu pergi? Pilih Tanah, lalu simpan.
3. Lanjut ke saluran. Kali ini luas resapan tetap, kapasitas berubah dari 8 ke 14 mm/jam. Sisa sama dengan putaran taman, tetapi 6 mm tambahan keluar melalui saluran. Buka Riwayat untuk membandingkan.
4. Uji Model AI. Periksa profil identik, ubah satu skor, lalu buka seluruh masukan. Apa yang bisa disimpulkan jika skor berubah?
5. Tantangan pertama. Coba taman dan saluran dengan Rp100 juta rekaan. Jelaskan kedua jalur air. Apa data yang harus diminta dari warga? Coba mode umum untuk penjelasan teknis.

## Teknis
Modul JS asli, WebGL2 dan denah Canvas 2D, Python HTTP lokal dan SQLite. GET /api/model memberi skema, profil dan metrik. POST /api/predict menerima objek 20 fitur persis seperti skema. Hanya nilai teramati di data latih diterima. GET dan POST /api/history membaca atau membuat catatan. PATCH dan DELETE /api/history/{id} mengganti judul atau menghapus. Ekspor berupa JSON lokal. Versi lama ditampilkan sebagai arsip. Kondisi terakhir juga disimpan di localStorage. Bersihkan data situs setelah memakai komputer bersama. Jangan masukkan data pribadi. Tab dan Enter untuk kontrol. Seret peta untuk menggeser. Gunakan tombol 2D atau pengaturan sistem untuk mengurangi gerakan. Geometri lokal dibuat dengan kode, tanpa aset unduhan.

Ada 24 langkah tetap, durasi langkah h = jam / 24. Mulai W=0. Setiap langkah A=W+r h, I=min(A,20 g h), D=min(A-I,d h), W=A-I-D. g fraksi resapan, r hujan dan d kapasitas saluran dalam mm/jam. I,D,W dalam mm rata-rata kawasan. Jumlah hujan = jumlah I + jumlah D + W. Angka rekaan. Tanah tidak jenuh, campuran seragam, debit konstan. Tidak ada elevasi, luapan hilir atau aliran dari hulu. Peta bersifat ilustratif, bukan kedalaman di jalan.

|Kontrol|Satuan|Fitur kandidat|Rentang|Arah|Transformasi|Bukti|Status|
|---|---|---|---|---|---|---|---|
|Hujan|mm/jam|MonsoonIntensity|0–80 di UI|tidak diketahui|tidak ada|tanpa kalibrasi|terpisah|
|Durasi|jam|tidak ada|1–4|tidak diketahui|tidak ada|tidak ada kolom|terpisah|
|Resapan|%|Deforestation|0–100|tidak diketahui|tidak ada|tanpa kalibrasi|terpisah|
|Saluran|mm/jam|DrainageSystems|0–40|tidak diketahui|tidak ada|tanpa kalibrasi|terpisah|
|Skor AI|tanpa satuan|sesuai features|support per kolom|makna fisik belum diketahui|identitas|nilai latih|aktif|

## Model dan evaluasi
ZIP pengguna, rujukan https://www.kaggle.com/datasets/naiyakhalid/flood-prediction-dataset . Lisensi dan asal geografis belum terverifikasi. Jangan distribusikan ulang data mentah. flood.csv dipilih karena memuat label dan 20 skor tanpa ID. train.csv adalah varian lain, test.csv tanpa label, sample_submission.csv hanya contoh. Tidak ada kolom waktu atau lokasi. Pembagian per profil unik 70/15/15 seed 42. Lihat ai/evaluation/audit.json untuk generator pembagian, ukuran dan sidik berkas. Jangan membandingkan hasil lintas pembagian seolah identik. Versi ringan membandingkan rerata dan regresi jumlah. Versi lengkap menambah linear bebas, pohon berkedalaman 8 dan 40 pohon acak berkedalaman 12 dengan dua pekerja. MAE validasi terendah, toleransi seri 1e-12 mengutamakan regresi jumlah. Parameter dibekukan sebelum uji. Waktu dalam detik per kelompok prediksi. Lihat metrics.json untuk hasil nyata. Grafik versi lengkap memakai galat prediksi dikurangi label, dan kenaikan MAE validasi setelah pengacakan. Korelasi antarfitur bisa mengaburkan kepentingan. Tidak membuktikan kausalitas.

Label tampak mengikuti penjumlahan skor. Periksa apakah cara membuat target membocorkan jawabannya. Model dapat mempelajari rumus tanpa bukti kejadian banjir. Bandingkan reference di JSON dengan API hingga 1e-12 dan tampilan sampai 0,0005. Tidak ada ukuran dampak belajar yang teramati. Kuis kelas bukan penelitian. Minta izin sekolah dan wali sebelum penelitian anak.

## Bukti AoL dan pekerjaan tim
Formulir menyebut COMP6065001, nama berkas COMP6056001. Konfirmasikan kode dan apakah MAE/RMSE/R² dapat menggantikan ketentuan akurasi 85%. R² bukan akurasi. Tidak ada klasifikasi buatan.
- Komunikasi 10%. Presentasikan masalah SDG 11, demo dua putaran, batas AI dan pertanyaan warga. Rekaman atau presentasi tim belum ada.
- Kerja sama 10%. Salin per anggota untuk 3–5 orang. Nama ___ NIM ___ peran ___ keputusan dan alasan ___ bukti berkas/komit ___ pengujian ___ persetujuan semua anggota ___.
- Desain aplikasi 50%. Tinjau kode, jalankan pengujian, jelaskan alternatif dan hasil secara mandiri. Lampirkan bukti nyata.
- Laporan 30%. Kerangka PKM-KC/PKM-RE untuk disesuaikan dengan format dosen. Latar dan definisi masalah, tinjauan pustaka, tujuan, rancangan dan metode, hasil dan pembanding, pembahasan keterbatasan, kesimpulan, biaya dan jadwal bila diperlukan, pustaka dan lampiran.
- Log bantuan AI. ChatGPT/Codex menerima prompt BanjirGuard v2 dan permintaan implementasi. Bantuan meliputi audit, kode, geometri, pelatihan acuan, contoh uji dan draf panduan. Tim wajib menilai, memverifikasi, mengubah dan mengintegrasikan sendiri. Analisis masalah, formulasi AI, desain, keputusan implementasi dan evaluasi tetap milik mahasiswa. Menurut pembaruan tim, dosen mencabut batas persentase bantuan AI. Ketentuan verifikasi, tanggung jawab, deklarasi dan penilaian lain tetap berlaku. Catat kontribusi nyata, prompt, alat, perubahan, persentase dan tanda tangan pada formulir asli. Deklarasi dan pengesahan anggota belum diisi.

## Rujukan dan kegunaannya
- Bank Dunia, NUFReP, konteks risiko banjir perkotaan Indonesia. https://documents1.worldbank.org/curated/en/099092923014512675/pdf/P1736710a4e3cc0f609800062cef92791ec.pdf
- USGS, limpasan dan urbanisasi. https://www.usgs.gov/water-science-school/science/runoff-surface-and-overland-water-runoff
- USGS, peresapan air hujan. https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle
- EPA, pembersihan sistem saluran air hujan. https://www.epa.gov/system/files/documents/2021-11/bmp-storm-drain-system-cleaning.pdf
- Scikit-learn, interpretasi kepentingan permutasi. https://scikit-learn.org/stable/modules/permutation_importance

## Pemeriksaan rilis Windows
Dari akar BanjirGuard, jalankan python tests/smoke.py, python tests/learning.py dan node tests/water.mjs. Uji peramban opsional memerlukan Node 24, Playwright dan Google Chrome. Di salinan pengembangan gunakan npm install --no-save playwright lalu node tests/chrome.cjs. Jika python tidak tersedia di PATH, isi variabel BG_PYTHON dengan jalur interpreter. Pengujian menggunakan port 18972 dan basis data sementara. Jangan gunakan hasil uji otomatis sebagai bukti dampak belajar.

Rujuk docs/AOL.md untuk pemetaan rubrik, pernyataan bantuan AI dan templat kontribusi. Versi Windows ini menyertakan model portabel JSON. Detail pemulihan, sumber metrik, perbedaan lingkungan dan cara membaca grafik validasi ada di docs/EVALUASI.md.
