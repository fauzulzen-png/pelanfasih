# Pelan-Pelan Fasih, web belajar keluarga

Alamat yang dituju: `https://pelanfasih.onrender.com` (kalau namanya masih kosong)

## Memasang di Render
1. Simpan folder ini di repo GitHub **privat**.
2. Di Render: **New > Blueprint**, sambungkan GitHub, pilih repo ini. Render membaca `render.yaml`.
3. Render menanyakan dua isian:
   - `GEMINI_API_KEY`: kunci dari aistudio.google.com
   - `FAMILY_PASSWORD`: kata sandi keluarga, minimal 8 huruf. Tiga kata acak mudah diketik dan sulit ditebak.
4. Tunggu sampai statusnya **Live**, buka alamatnya, lalu uji mikrofon.
5. Di Chrome HP: menu titik tiga > **Tambahkan ke layar utama**.

## Mengganti
- Nama alamat: ubah `name: pelanfasih` di `render.yaml` sebelum langkah 2.
- Kata sandi: ubah `FAMILY_PASSWORD` di Render. Semua HP harus masuk lagi, kemajuan belajar tetap ada.
- Batas AI per hari: tambahkan `DAILY_LIMIT` (bawaannya 600). Hitungannya mulai lagi setiap server menyala ulang, jadi pasang juga batas belanja di Google.
- Model: tambahkan `GEMINI_MODEL` (bawaannya `gemini-3.5-flash-lite`).

## Isi folder
- `server.mjs`: kata sandi dan penyaji file
- `gemini.mjs`: panggilan ke Gemini
- `app/`: aplikasi, gambar, suara, dan font. Hanya terbuka setelah masuk.
- `buka/`: halaman masuk dan ikon. Bisa dilihat siapa saja.

Jangan pernah menulis kunci atau kata sandi di file mana pun dalam folder ini.
