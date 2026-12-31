# Pelan-Pelan Fasih, web belajar keluarga

Alamat yang dituju: `https://pelanfasih.onrender.com` (kalau namanya masih kosong)

## Memasang di Render
1. Simpan folder ini di repo GitHub **privat**.
2. Buka https://render.com/deploy?repo=https://github.com/fauzulzen-png/pelanfasih (repo privat: **New > Blueprint**, lalu pilih repo ini).
3. Isi `FAMILY_PASSWORD`: kata sandi keluarga, minimal 8 huruf. Tiga kata acak mudah diketik dan sulit ditebak.
4. Tunggu sampai statusnya **Live**, buka alamatnya, lalu uji mikrofon.
5. Di Chrome HP: menu titik tiga > **Tambahkan ke layar utama**.

## Menambah Gemini (boleh belakangan)
Di Render, buka layanan `pelanfasih` > **Environment**, tambahkan `GEMINI_API_KEY` dari aistudio.google.com. Sebelum itu, mikrofon memakai pengenal suara Chrome dan Arif menjawab dari naskah.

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
