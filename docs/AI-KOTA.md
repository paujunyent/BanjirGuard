# Tanya Ruru • Pulau Hujan 4.5.2

Luas tergenang (%) di layar berasal dari keluaran simulasi. Skor internal tetap memakai hitungan petak asli. Orientasi bangunan menentukan tapak, lalu model menerima jenis dasar tiap petak. Model dilatih ulang dengan simulasi air 4.5.1.

## Pertanyaan yang dijawab

Jika hanya satu perubahan dilakukan dan cuacanya sama, pilihan mana yang paling membantu kota ini? Model belajar memperkirakan **perubahan skor**. Angka yang dilihat siswa dihitung lagi dengan model air. Semua proses lokal dan dapat berjalan luring.

## Cara kerja

1. frontend/island.mjs menjalankan 60 menit simulasi dari kondisi awal yang sama. Setiap petak darat dengan sisa air minimal 20 mm di akhir masuk hitungan. Bangunan dihitung sekali walaupun menempati beberapa petak.
2. frontend/advisor.mjs menghasilkan pilihan hutan, taman, sumur resapan dan pohon di petak rumput atau beton yang cukup luas. Pilihan lain adalah membersihkan semua selokan tersumbat sekaligus. Tidak ada bangunan yang dibongkar. Aksi membersihkan tetap memerlukan partisipasi siswa.
3. Model memeriksa cuaca, aksi, koordinat, jarak ke tepi, air lokal, jumlah petak basah, petak bangunan basah, petak dekat ambang, selokan bersih, air berlebih di lingkungan 5 × 5, perubahan kapasitas resapan dan luas basah pada tapak. Dua fitur lain adalah luas tapak tindakan dan jumlah kedalaman di seluruh tapak. Total ada 15 fitur. Untuk pembersihan, koordinat dan lingkungan lokal memakai kisi tersumbat pertama sesuai urutan peta. Luas, jumlah petak basah dan jumlah kedalaman mencakup semua kisi tersumbat.
4. Model mengurutkan lokasi menurut prediksi perbaikan. Hingga empat lokasi teratas per jenis diuji ulang dalam simulasi. Pembersihan semua kisi hanya memiliki satu kandidat dan selalu ikut diuji jika ada genangan dan sumbatan. Hasil ditolak jika ada bangunan baru yang terdampak di akhir, jumlah petak tergenang di akhir atau puncaknya bertambah, atau skor tidak turun. Permainan menampilkan maksimal tiga jenis tindakan. Setiap hasil dibandingkan dengan kota awal secara terpisah.
5. Skor = 4 × bangunan terdampak + petak tergenang + jumlah kedalaman di atas ambang pada petak darat / 500. Perbaikan = skor sebelum dikurangi skor sesudah. Bobot ini pilihan desain pendidikan. Nilai ini tidak menyatakan biaya, peluang atau risiko lapangan. Saran dapat membantu tanpa menghapus semua genangan.

## Pelatihan dan evaluasi

Jalankan dari direktori BanjirGuard dengan Node.js. Tidak ada unduhan atau paket tambahan untuk pelatihan.

```sh
node ai/train-advisor.mjs
node tests/advisor.mjs
node tests/standalone.cjs
```

Benih 4217 menghasilkan 120 kota sintetis melalui variasi kampung dan lahan kosong. Program mencatat selisih hasil simulasi sebelum dan sesudah tindakan. Sebanyak 96 kota digunakan untuk latihan dan 24 kota lainnya untuk pengujian. Tidak ada tindakan dari kota uji yang dipakai untuk melatih. Model terdiri dari 48 pohon regresi berurutan dengan kedalaman maksimum 4, minimal 12 sampel per daun dan laju belajar 0,12. Setiap pohon mempelajari galat yang tersisa. Bobot berada di frontend/advisor-model.mjs dan metrik di ai/advisor-evaluation.json.

| Ukuran | Hasil |
| --- | ---: |
| Contoh latihan | 1.618 |
| Contoh uji | 404 |
| Galat absolut rata-rata model dalam poin | 2,573 |
| Galat absolut rata-rata jika selalu memakai rerata latihan | 5,404 |

Galat ini mengukur prediksi selisih skor untuk aksi pada peta sintetis sejenis. Belum ada pengujian terhadap kota nyata, bukti manfaat pendidikan, atau jaminan bahwa daftar pendek memuat solusi optimum. Pencarian hanya satu langkah. Genangan lokal di luar bangunan masih dapat bergeser. Hasil siswa tidak menjadi data pelatihan. Model AI tabular lama tetap terpisah.

## Contoh untuk presentasi

Buat Kampung kecil baru dan uji Hujan deras. Hasil awal adalah 88,3% wilayah tergenang dan 57 bangunan. Tekan Bersihkan semua, lalu jalankan Hujan deras lagi tanpa perubahan lain. Hasil menjadi 87,5% wilayah tergenang dan 56 bangunan. Selokan bersih membuka aliran keluar, sedangkan taman mengizinkan air masuk ke tanah. Diskusikan mengapa keduanya dapat membantu dengan cara berbeda.

## Selokan, kuis dan audio

- Kunci drain mewakili sumbatan penuh. Kapasitas aliran keluar lokal nol. Kunci clear memakai batas 560 mm per jam pada satu petak, dibatasi air tersedia. Ini penyederhanaan permainan. Dalam kenyataan sumbatan dapat bersifat sebagian. Memindahkan selokan mempertahankan keadaannya. Selokan lama dari simpanan 4.1 tetap bersih. Satu klik membersihkan semua kisi tersumbat dalam satu perubahan peta yang bisa diurungkan. Kampung baru dan benda baru selalu dimulai tersumbat.
- frontend/quiz.mjs memuat dua tahap dengan sepuluh kasus berpasangan. Kedua tahap menguji keputusan, bukan perhitungan. Kunci bg-prevention-43 memisahkan hasil dari penilaian sebelumnya. Data lama tetap berada pada kunci lama. Jawaban langsung dikunci dan diberi warna, simbol dan alasan. Umpan balik juga diberikan pada tahap awal. Perubahan skor tidak dapat dikaitkan hanya dengan kegiatan di kota. Kesetaraan tingkat kesulitan kedua tahap belum diuji dengan siswa.
- frontend/sound.mjs menyusun kicau sintetis berdurasi 32 detik dengan dua pola panggilan, desir latar dan suara pendek Ruru, suara tetesan ringan, hujan rapat dan arus berfrekuensi rendah menggunakan Web Audio. Tidak ada berkas audio eksternal. Pemutaran dimulai setelah tindakan pengguna. Jeda, mute dan tab tersembunyi menghentikan latar.
- Server membuka /v4.5.2/ dan menggunakan no-store untuk berkas permainan agar pembaruan tidak memakai modul 4.0 atau 4.1 yang tersimpan. Gunakan alamat server yang sama untuk mempertahankan akses ke penyimpanan lokal.

## Latihan terpandu

Setiap baris mengulang hujan deras selama satu jam simulasi dengan kondisi awal air yang sama. Pada peta latihan, halaman beton menggantikan satu selokan kampung. Empat selokan tersumbat tersedia sejak awal dan siswa menambahkan satu lagi.

| Keadaan | Luas tergenang | Rerata meresap (mm) | Rerata keluar (mm) |
| --- | ---: | ---: | ---: |
| Lima selokan tersumbat | 88,3% | 29,55 | 5,02 |
| Tambah satu pohon | 88,3% | 29,67 | 5,01 |
| Bersihkan semua selokan | 87,5% | 29,67 | 9,11 |
| Tambah taman | 87,5% | 30,58 | 9,08 |

Satu pohon meningkatkan resapan tanpa cukup mengurangi kedalaman hingga melewati ambang hitungan 20 mm. Aliran keluar tetap ada selama saluran tersumbat karena sungai di tepi juga bisa membuang air. Pembersihan membuka jalur keluar lain. Pada langkah terakhir, cekungan taman membantu menahan air dan menyerapnya.

## Ruru

frontend/owl.mjs menggambar burung hantu, kedipan, gerak paruh dan teks bertahap. Pengaturan kurangi gerakan menampilkan dialog lengkap. Teks dipilih dari kalimat yang ditulis untuk permainan sesuai tindakan dengan skor terbaik, kondisi kering atau keadaan tanpa pilihan yang membaik. Model pohon regresi memeringkat opsi. Dialog tidak mengirimkan data ke layanan bahasa eksternal. Suara Ruru berupa seruan pendek dengan dialog tertulis.
