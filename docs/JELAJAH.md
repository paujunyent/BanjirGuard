# Jelajah Pulau Hujan • Panduan teknis dan pengajaran

Kolom Luas tergenang (%) memakai luas seluruh kota sebagai pembagi. Untuk membandingkan dua desain, amati juga jumlah bangunan terdampak dan air yang meresap.

Setiap gelembung dapat dibuka langsung. Awali dengan pertanyaan mengenai dampak perubahan di tempat lain. Misalnya, jika bukit tidak tergenang, ke mana air berpindah? Minta siswa membuat prediksi sebelum melihat kolom Uji.

| Urutan | Kegiatan | Apa yang diamati |
| --- | --- | --- |
| 1 | Mulai bersama Bubu | Pasang selokan, tanam pohon, bersihkan kisi dan buat taman dalam empat uji hujan. |
| 2 | Pohon dan akar | Bandingkan beton, rumput dan pohon dengan luas yang sama. |
| 3 | Taman resapan | Bandingkan taman cekung dan area bermain. |
| 4 | Selokan bersih | Bandingkan menambah kisi tertutup dan membuka semua kisi. |
| 5 | Sumur resapan | Amati perbedaan sumur dan pasir. |
| 6 | Hutan dan kebun | Pertimbangkan luas serta jenis penutup tanah. |
| 7 | Halaman sekolah | Bandingkan lapangan, area bermain dan aspal. |
| 8 | Sawah dan rawa | Perhatikan klasifikasi daratan dan perairan. |
| 9 | Kolam dan waduk | Amati tampungan serta paparan bangunan. |
| 10 | Jalur sungai | Pulihkan alur sungai yang terputus atau beri jembatan. |
| 11 | Bukit dan tanggul | Periksa pemindahan genangan ke tetangga. |
| 12 | Lokasi bangunan | Bandingkan letak sekolah di dekat hulu dan tengah pulau. |
| 13 | Uji tiga cuaca | Pisahkan dampak cuaca dari dampak pembangunan. |
| 14 | Tantangan Ruru | Lakukan dua pencarian tindakan AI berurutan pada kampung yang sama. |

## Interpretasi

Angka adalah keluaran simulasi edukatif. Saat luapan di kegiatan 11, peta awal memiliki 21,4% wilayah kota tergenang dan 18 bangunan terdampak. Setelah penambahan bukit menjadi 22,9% dan 21 bangunan. Karena ukuran dan sifat tapak berbeda, kegiatan ini membandingkan rancangan dan bukan estimasi kausal per satuan luas. Mengganti daratan dengan perairan juga mengubah jumlah petak darat yang bisa dihitung. Gunakan beberapa indikator. Tidak ada klaim lapangan atau pengukuran dampak terhadap siswa.

## Pemeliharaan

- frontend/trail.mjs menyimpan isi, peta percobaan, jalur SVG dan evaluasi pemahaman. frontend/play.mjs membuka jalur serta menangani latihan asli. frontend/play.css mengatur tampilan. Peta percobaan memakai frontend/island.mjs dan frontend/scene.mjs yang juga dipakai editor.
- Satu pilihan menjalankan 60 langkah dari kondisi awal. Hasil dan peta disimpan sementara selama percobaan. Pencarian terakhir menggunakan frontend/advisor.mjs dua kali. Bobot model dan API lama tetap sama.
- bgJourney44 menyimpan himpunan nomor kegiatan selesai mulai dari nol. Pengulangan tidak menambah hitungan. Tanpa izin penyimpanan, kemajuan bertahan selama sesi. Hasil ini terpisah dari penilaian awal dan akhir, basis data dan tiga slot kota. Pemindahan berkas luring atau perubahan alamat dapat mengubah ruang penyimpanan.
- Jalankan node tests/standalone.cjs setelah mengubah modul. Jalankan node tests/trial-maps.mjs untuk memeriksa kesesuaian 40 kondisi terhadap solver. Gunakan node tests/trail.cjs dan node tests/pulau.cjs untuk pengujian Chrome dengan Playwright. Variabel BG_PYTHON dapat menunjuk ke Python. BG_SHOTS dapat menunjuk folder yang sudah tersedia.
