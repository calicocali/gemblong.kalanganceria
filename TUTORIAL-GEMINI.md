# Menyalakan Kalcer AI (Gemini gratis)

Kode AI sudah terpasang (`api/chat.js`). Kamu tinggal mengisi kunci.

## 1. Buat API key
1. Buka https://aistudio.google.com/apikey dan login akun Google.
2. Klik **Create API key**, lalu salin. Biasanya diawali `AQ.`
3. Jangan tempel kunci di `index.html`, GitHub, atau chat mana pun.

Tidak perlu memasang billing untuk paket gratis.

## 2. Upload ke Vercel
Cara lewat GitHub (bisa dari HP atau laptop):
1. Ekstrak zip.
2. Di github.com buat repository baru, pilih **uploading an existing file**, lalu seret **isi** folder (bukan zipnya). `index.html` dan folder `api` harus ada di halaman utama repository.
3. Di vercel.com pilih **Add New > Project**, import repository itu, Framework Preset: **Other**, lalu **Deploy**.

Kalau situsmu sudah ada di Vercel, cukup perbarui file di repository yang lama.

## 3. Isi Environment Variables
Di Vercel: **Project > Settings > Environment Variables**

| Name | Value |
|---|---|
| `GEMINI_API_KEY` | kunci dari langkah 1 |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` |

`ALLOWED_ORIGIN` tidak perlu diisi. Setelah disimpan, buka **Deployments**, klik titik tiga pada deploy terbaru, pilih **Redeploy**.

## 4. Tes
Buka `https://NAMA-SITUSMU.vercel.app/api/chat`. Yang benar:

    {"ready":true,"hasKey":true,"hasModel":true}

`ready:true` artinya variabel terisi, belum tentu kuncinya valid. Jadi buka situs, klik **K > Kalcer AI**, lalu kirim "rekomendasi dong".

## Kalau gagal
Cek **Vercel > Logs**, cari `gemini_error`.

| Gejala | Solusi |
|---|---|
| `/api/chat` 404 | folder `api` tidak di halaman utama repository |
| `hasKey:false` / `hasModel:false` | variabel belum diisi atau belum Redeploy |
| 400 / 401 / 403 | buat kunci baru di AI Studio, ganti, Redeploy |
| 404 di log | nama model salah atau sudah tidak tersedia |
| 429 | kuota gratis habis sementara, tunggu |

Membuka `index.html` langsung dari file tidak akan menyalakan AI; harus lewat Vercel.

## Perlu tahu
- Di paket gratis, isi chat bisa dipakai Google untuk meningkatkan produknya. Jangan minta pelanggan menulis data pribadi di chat.
- Kuota gratis terbatas. Lihat angkanya di AI Studio.
- Paket Hobby Vercel ditujukan untuk pemakaian non-komersial. Untuk toko yang berjualan, cek syaratnya.
- Kalau harga atau jam buka berubah, ubah juga bagian `KNOWLEDGE` di `api/chat.js`.
