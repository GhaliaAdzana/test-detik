# Catatan penggunaan AI

## 1. Tools AI

Saya mengerjakan tes ini di Cursor. Asisten AI di dalam editor itu yang membantu menerjemahkan frame Figma menjadi komponen Next.js, menyesuaikan layout, dan merapikan kode setelah saya tinjau hasilnya di browser.

Saya membuka frame Figma yang diminta, membandingkannya dengan halaman lokal yang sudah jalan, lalu meminta perbaikan pada bagian yang kurang tepat.

## 2. Menangani AI slop

Logo mitra di sidebar (ABC, DW, Hoax, dan Pasang Mata) sempat dirender selebar kolom, sekitar 334px. Di Figma logo itu kecil dan rata kiri. Penyebabnya ada di flex column: `align-items` bawaan adalah `stretch`, jadi gambar dengan lebar otomatis ikut melebar mengikuti kolom.

Saya bandingkan langsung dengan frame-nya, lalu ukuran logo dikembalikan ke ukuran aslinya dan diratakan ke kiri dengan `self-start`. Tinggi tiap logo tetap mengikuti desain. Thumbnail berita di bawahnya tidak dihapus, karena gambar itu memang ada di frame.

Kasus serupa terjadi di ads sidebar halaman depan. Slot iklan ikut ter-render, padahal di Figma kedua iklan itu disembunyikan. Iklan di halaman detail tetap ada, karena di frame detail keduanya terlihat. Saya cek status layer-nya dulu, baru memutuskan mana yang ditampilkan.

## 3. Pembagian peran

Yang saya pegang sendiri:

- Membaca brief dan menjaga batasannya: Next.js App Router, TypeScript, Tailwind, tanpa UI kit.
- Meninjau hasil di browser pada lebar mobile dan desktop, lalu membandingkannya dengan Figma.
- Menentukan perbaikan saat hasil AI tidak sesuai. Contohnya logo sidebar yang melebar, iklan yang tidak seharusnya muncul, footer mobile yang harus di tengah, slider detikevent yang harus center-snap, hover navigasi yang harus hijau seperti item aktif, tag populer yang menjadi dua kolom di mobile, serta font body mobile yang menjadi 14px beserta jarak atas-bawahnya.
- Memecah commit secara bertahap.
- Menyiapkan repositori GitHub dan deploy di Vercel. Root directory proyek ini adalah akar repo.

Yang dibantu AI:

- Menyusun sebagian besar komponen, halaman index, halaman detail, dan bagian komentar.
- Mengunduh aset dari Figma, mengoptimalkan gambar, dan mendaftarkan warna serta ukuran teks di theme Tailwind.
- Menerapkan perbaikan kode setelah saya tunjukkan bagian yang salah.

Saya meninjau setiap perubahan sebelum di-commit, dan saya bisa menjelaskan pilihan di kode itu saat wawancara. `"use client"` hanya dipakai pada bagian yang benar-benar butuh interaksi, misalnya slider video, daftar isi, aksi artikel, dan kolom komentar.
