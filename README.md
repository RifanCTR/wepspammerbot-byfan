# FAN TOOLS - Local Development Guide

## DISCLAIMER / PERINGATAN

Website ini merupakan proyek pribadi yang dibuat untuk keperluan pembelajaran, pengujian, dan pengembangan, bukan untuk tujuan komersial.

Dilarang menggunakan layanan ini untuk aktivitas spam, penipuan, penyalahgunaan sistem, maupun tindakan yang melanggar hukum.

Segala bentuk penyalahgunaan fitur, termasuk pengiriman pesan secara berlebihan melalui Discord Webhook maupun Bot, sepenuhnya menjadi tanggung jawab pengguna dan dapat mengakibatkan akun atau bot dibatasi hingga diblokir oleh platform terkait.

---

## Tentang Project

FAN TOOLS merupakan kumpulan alat pengujian API Discord yang dikemas dalam satu direktori web utama.

Project ini memiliki tiga layanan utama:

1. **Discord WebHooks** (`/Public/Discord-WebHooks`)  
   Berjalan pada port `3001`. Digunakan untuk menguji Discord Webhook dengan memasukkan URL Webhook dan pesan yang ingin dikirim.

2. **Discord Bot API** (`/Public/Discord`)  
   Berjalan pada port `3000`. Menyediakan dashboard pengujian Discord Bot menggunakan Bot Token, pemilihan server (Guild), pemilihan channel, serta pengiriman pesan teks maupun media.

3. **Main Directory**  
   Berjalan pada port `8080`. Merupakan halaman utama yang mengintegrasikan seluruh tools dalam satu direktori.

---

## Akses Website

Setelah seluruh server berhasil dijalankan, buka browser dan akses:

```bash
http://localhost:8080
```

---

## Instalasi di Windows / macOS / Linux

**Persyaratan:**
- Node.js
- Git

**1. Masuk ke direktori project:**

```bash
cd path/ke/folder/project
```

**2. Install seluruh dependensi:**

```bash
npm run install-all
```

**3. Jalankan seluruh server:**

```bash
npm start
```

**4. Buka website melalui browser:**

```bash
http://localhost:8080
```

Untuk menghentikan seluruh server, tekan `Ctrl + C` pada terminal.

---

## Instalasi di Termux (Android)

Disarankan mengunduh Termux melalui F-Droid.

**1. Update package dan install Node.js serta Git:**

```bash
pkg update && pkg upgrade -y
pkg install nodejs git -y
```

**2. Clone repository:**

```bash
git clone [https://github.com/username/nama-repo.git](https://github.com/RifanCTR/wepspammerbot-byfan.git)
```

**3. Masuk ke direktori project:**

```bash
cd nama-repo
```

**4. Install seluruh dependensi:**

```bash
npm run install-all
```

**5. Jalankan seluruh server:**

```bash
npm start
```

**6. Buka browser Android dan akses:**

```bash
http://localhost:8080
```

atau

```bash
http://127.0.0.1:8080
```

Untuk menghentikan server, tekan tombol `CTRL` pada baris tombol tambahan Termux, kemudian tekan `C`.

---

## Troubleshooting

| Error | Solusi |
|---|---|
| `npm not found` | Pastikan Node.js sudah terinstal. |
| `EADDRINUSE` | Port sedang digunakan oleh proses lain. |
| Halaman web blank | Pastikan Main Web Server pada port `8080` berhasil dijalankan. |
| Dependencies error | Jalankan kembali `npm run install-all`. |

---

## License & Usage

Project ini ditujukan untuk penggunaan pribadi, pembelajaran, dan pengembangan.

Pengguna bertanggung jawab atas seluruh aktivitas yang dilakukan menggunakan tools ini. Pengembang tidak bertanggung jawab atas penyalahgunaan layanan atau pelanggaran ketentuan platform pihak ketiga.
