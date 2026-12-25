---
name: kakhayana-frontend
description: Buat, ubah, atau tinjau halaman dan komponen React serta Tailwind CSS untuk web Kakhayana dengan mengikuti sistem desain dan aturan aset proyek.
---

# Kakhayana Frontend

1. Baca `AGENTS.md` dan `DESIGN.md` dari root proyek. Periksa implementasi di `src/` dan dependensi di `package.json` sebelum memilih komponen atau pola baru.
2. Susun halaman sesuai tugas pengguna. Mulai dari konten utama dan tindakan yang dibutuhkan. Pasang navigasi dan tombol hanya jika punya tujuan yang berfungsi. Hapus badge dekoratif, subjudul yang mengulang judul, dan kartu yang hanya membungkus satu elemen.
3. Gunakan HTML semantik dalam JSX dan API React seperlunya untuk interaksi. Susun layout dan state visual dengan utility serta varian Tailwind, seperti `sm:` dan `focus-visible:`. Pakai token `brand-green`, `brand-orange`, dan `brand-red` sesuai konteks. Definisikan token yang disepakati di `src/index.css` melalui `@theme`.
4. Gunakan logo Scape Mates dari `src/assets/scape-mates-logo.png` pada latar terang agar tulisan tetap terbaca. Periksa kecocokan aset lain dan copy publik terhadap aturan proyek.
5. Jalankan `npm run build` setelah mengubah frontend. Jika bisa menjalankan browser, buka halaman yang berubah pada ukuran seluler dan desktop, lalu uji interaksi utama, fokus keyboard, dan keterbacaan. Laporkan hasil yang benar-benar diperiksa.
