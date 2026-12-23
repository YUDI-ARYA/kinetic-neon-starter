---
name: kinetic-neon-editor
description: Mengubah video talking-head mentah menjadi video vertikal 9:16 bergaya kinetic typography dark-neon modern menggunakan Remotion lengkap dengan auto-subtitle dan efek suara (SFX).
---

# Aturan Desain & Animasi (Style Guide)

1. **Resolusi & FPS:** 1080x1920 (9:16), 30fps.
2. **Palet Warna:**
   - Background gelap: `#0B0F0E` dengan pola *subtle grid* garis tipis `#1A2622`.
   - Warna Aksen Utama (Acid Green): `#A3FF12` dengan efek `box-shadow` / `drop-shadow` berpendar (*glow*).
   - Warna Teks Utama: `#FFFFFF` (Font tebal seperti *Montserrat* atau *Inter* ExtraBold).
   - Warna Alert/Bahaya: `#FF3B30` (untuk kata negatif seperti "MARAH", "RUGI", "SALAH").
3. **Aturan Gerak (Physics):**
   - Dilarang menggunakan animasi linear kaku. Wajib gunakan fungsi `spring()` Remotion dengan `damping: 14, stiffness: 120` agar gerakan memantul halus (*snappy*).
4. **Aturan Audio & Efek Suara (SFX):**
   - Pastikan semua file SFX tersedia di folder `public/sfx/` (diunduh gratis dari Pixabay atau Mixkit) sebelum merender:
     - `public/sfx/whoosh.mp3` → diputar pada setiap pergantian adegan/transisi (`<Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />`).
     - `public/sfx/pop.mp3` → diputar saat teks kata kunci atau *node card* muncul (`<Audio src={staticFile('sfx/pop.mp3')} volume={0.35} />`).
     - `public/sfx/bass-drop.mp3` → diputar saat penekanan angka besar, statistik, atau poin utama (`<Audio src={staticFile('sfx/bass-drop.mp3')} volume={0.45} />`).
5. **Pola Visual Dinamis (Ganti setiap 2-4 detik):**
   - **Pola A (Talking Head + Kinetic Text):** Video pembicara di-scale 1.05x perlahan (*slow push-in*), teks kata kunci muncul besar di area atas atau bawah (*safe zone* TikTok/Reels) diiringi `pop.mp3`.
   - **Pola B (Node Card):** Muncul 2-3 kartu UI gelap ber-border hijau neon (`#A3FF12`) yang terhubung garis animasi SVG diiringi `whoosh.mp3` dan `pop.mp3`.
   - **Pola C (Full-Screen Data/B-Roll):** Potong video pembicara sejenak (2-3 detik), tampilkan grafik batang animasi atau foto B-Roll penuh dengan angka *counter* berjalan (`interpolate`) diiringi `bass-drop.mp3`, lalu kembali ke pembicara.

# Checklist Sebelum Eksekusi Kode
- Cek keberadaan folder `public/sfx/` beserta tiga file (`whoosh.mp3`, `pop.mp3`, `bass-drop.mp3`). Jika salah satu belum ada, beri peringatan kepada pengguna agar mengunduhnya dari Pixabay/Mixkit dan menyimpannya ke `public/sfx/`.
- Gunakan `staticFile()` dari `remotion` untuk memanggil seluruh aset video, gambar, dan file `.mp3` di folder `public/`.
