# BelajarPas

BelajarPas adalah prototipe kuis gaya belajar fiktif untuk siswa SMA dan mahasiswa, dibuat untuk tugas praktik dengan bantuan Google AI Studio.

## Alur kuis

Pengguna menjawab 8 pertanyaan, lalu mengisi nama dan email dummy sebelum melihat hasil. Hasil merangkum kecenderungan visual, auditori, atau kinestetik disertai tips singkat. Jika hasil seri, kategori yang seri dijelaskan.

Hasil adalah bahan eksplorasi, bukan diagnosis atau label tetap.

## Fitur

- **Navigasi lompat soal**: daftar soal (desktop) dan nomor langkah (HP) bisa diklik untuk meninjau atau mengubah jawaban. Soal yang belum terjangkau tetap terkunci.
- **Diagram sebaran hasil**: diagram donat berwarna untuk Visual, Auditori, dan Kinestetik.
- **Rencana Belajar 5 Hari**: lima sesi Senin–Jumat yang disusun dari hasilmu. Jika hasil seri, aktivitas dari gaya yang seri dipakai bergantian. Sesi bisa dicentang selama halaman terbuka.
- **Tinjau Jawabanmu**: daftar jawaban per soal beserta kategorinya.
- **Salin Ringkasan & Cetak/PDF**: ringkasan teks (tanpa email dummy) disalin ke clipboard, dan tampilan cetak tanpa tombol maupun navigasi.

## Data dan privasi

Sesuai rancangan, isian nama dan email hanya dummy. Aplikasi berjalan di browser tanpa login, penyimpanan data, basis data, API, atau layanan eksternal.

## Teknologi

React, TypeScript, dan Vite. Prototipe dibuat dengan Google AI Studio menggunakan Gemini.

## Menjalankan secara lokal

Setelah kode aplikasi tersedia di repositori, siapkan Node.js dan npm. Jalankan `npm install`, lalu `npm run dev`, dan buka alamat lokal yang ditampilkan.

Pemeriksaan: `npm run lint` (TypeScript) dan `npm test` (tes logika kuis dan rencana belajar).

## Proses dan status

Instruksi utama: buat kuis 8 soal dengan pilihan visual, auditori, dan kinestetik; tampilkan hasil dan tips; minta nama dan email dummy sebelum hasil; serta jangan simpan atau kirim data.

Prototipe telah dihasilkan di Google AI Studio. Pengujian manual alur kuis dan tampilan desktop/HP masih diperlukan. Tautan demo atau tangkapan layar dapat ditambahkan setelah tersedia.