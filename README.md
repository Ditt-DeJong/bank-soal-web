# Bank Soal Perkuliahan Interaktif

Aplikasi web latihan dan simulasi ujian perkuliahan berbasis React, TypeScript, Tailwind CSS, dan KaTeX. Seluruh instruksi soal menggunakan Bahasa Indonesia kecuali bagian soal yang memang membutuhkan bahasa asing seperti General English.

Demo produksi: https://bank-soal-web.vercel.app

## Cakupan Mata Kuliah

Saat ini tersedia **8 mata kuliah**, **37 bab**, **800 soal**, **41 contoh soal terjawab**, dan **106 poin rumus/kaidah**:

| Mata Kuliah | Bab | Jumlah Soal | Contoh Terjawab |
| --- | :---: | :---: | :---: |
| Pendidikan Agama Islam (`agama`) | 4 | 100 | 5 |
| Akuntansi Dasar (`akuntansi`) | 4 | 100 | 5 |
| Dasar Teknologi Informasi (`dti`) | 6 | 100 | 5 |
| Makroekonomi (`ekonomi`) | 4 | 100 | 5 |
| General English (`english`) | 3 | 100 | 5 |
| Matematika Pemrograman (`matpem`) | 8 | 100 | 6 |
| Pendidikan Pancasila (`pancasila`) | 3 | 100 | 5 |
| Sistem Informasi Manajemen (`sim`) | 5 | 100 | 5 |

## Fitur Utama

- **Latihan Campuran & Per Bab**: pilih sesi campuran lintas bab, fokus pada satu bab tertentu, atau spesifik per bentuk soal (`mcq`, `multi-select`, `true-false`, `matching`, `fill-blank`, `journal-entry`, `truth-table`, `ordering`).
- **Mode Latihan dengan Bantuan Gratis**: pembahasan langsung setelah menjawab, plus akses gratis ke **Rumus & Kaidah**, **Petunjuk Konsep**, dan **50:50 Hapus 2 Opsi**.
- **Mode Ujian (Timer)**: simulasi ujian berbatas waktu (`10`, `15`, atau `20` menit) dengan tombol penanda ragu dan tanpa bantuan agar evaluasi tetap adil.
- **Contoh Soal Terjawab**: panduan cara menjawab tiap bentuk soal lengkap dengan pembahasannya.
- **Ringkasan Rumus & Kaidah**: lembar referensi yang bersumber dari materi kuliah dengan pencarian cepat dan filter per bab.
- **Sinkronisasi Cloud Opsional**: progres dan riwayat sesi dapat disinkronkan lintas perangkat menggunakan Supabase (Email + Password), atau tetap dipakai langsung dalam mode tamu (penyimpanan lokal browser).

## Menjalankan Secara Lokal

1. Instal dependensi:

   ```bash
   npm install
   ```

2. Salin `.env.example` menjadi `.env.local`, lalu isi variabel Supabase jika ingin mengaktifkan sinkronisasi akun lintas perangkat:

   ```bash
   cp .env.example .env.local
   ```

   Jika variabel tidak diisi, aplikasi tetap berjalan normal dengan penyimpanan lokal browser (`localStorage`).

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Validasi seluruh bank soal dan build produksi:

   ```bash
   node scripts/validateBank.mjs
   npx tsc --noEmit
   npm run build
   ```
