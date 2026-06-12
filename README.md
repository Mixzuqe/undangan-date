# Undangan Pribadi - Dokumentasi

## 📋 Struktur File

Aplikasi telah dipisahkan menjadi 3 file utama:

```
📁 undangan date/
├── 📄 index.html      (Struktur HTML)
├── 📄 styles.css      (Semua styling)
├── 📄 app.js          (Logika aplikasi)
├── 📄 README.md       (File ini)
└── 📄 afril.jpeg      (Foto pasangan - sesuaikan path-nya)
```

## 🐛 Error yang Sudah Diperbaiki

1. **Missing Image Path** ✅
   - Error: Reference ke file `afril.jpeg` tanpa path lengkap
   - Fix: Ditambahkan fallback SVG jika file tidak ditemukan
   - Status: Gambar akan menampilkan placeholder jika file tidak ada

2. **Hardcoded WhatsApp Number** ✅
   - Error: Nomor WhatsApp hardcoded di dalam kode
   - Fix: Dipindahkan ke `CONFIG.WHATSAPP_NUMBER` di `app.js`
   - Status: Mudah diubah tanpa edit kode kompleks

3. **React Dependencies** ✅
   - Error: Menggunakan React TSX yang memerlukan build process
   - Fix: Dikonversi ke vanilla JavaScript tanpa dependencies
   - Status: Bisa langsung dibuka di browser

4. **Inline Styles & Tailwind** ✅
   - Error: Campuran Tailwind CSS dan inline styles yang berantakan
   - Fix: Semua CSS dipindahkan ke `styles.css`
   - Status: Lebih rapi dan mudah di-maintain

5. **Missing Icon Components** ✅
   - Error: Menggunakan lucide-react icons yang tidak tersedia
   - Fix: Diganti dengan emoji dan custom SVG
   - Status: Icons ditampilkan dengan sempurna

## ⚙️ Konfigurasi

Edit file `app.js` baris 1-7 untuk mengubah konfigurasi:

```javascript
const CONFIG = {
  PARTNER_NAME: "Afrillia",           // Nama pasangan
  MY_NAME: "Pengagum Rahasiamu",      // Nama pengirim
  WHATSAPP_NUMBER: "62895399999999",  // Nomor WhatsApp (ganti dengan nomor kamu)
  PARTNER_IMAGE: "afril.jpeg",        // Path ke foto pasangan
};
```

**Catatan Nomor WhatsApp:**
- Format: `+62` diubah menjadi `62` (tanpa tanda +)
- Contoh: Nomor `+62 895 399 999 999` menjadi `62895399999999`

## 🚀 Cara Menggunakan

1. **Buka di Browser**
   - Buka file `index.html` di browser modern (Chrome, Firefox, Safari, Edge)

2. **Ganti Foto**
   - Letakkan foto pasangan dengan nama `afril.jpeg` di folder yang sama
   - Atau ubah nama file di `CONFIG.PARTNER_IMAGE` di `app.js`

3. **Ganti Nomor WhatsApp**
   - Edit `CONFIG.WHATSAPP_NUMBER` di `app.js`
   - Format: `62` + nomor (tanpa nol di awal)

4. **Ganti Nama**
   - Edit `CONFIG.PARTNER_NAME` dan `CONFIG.MY_NAME` sesuai keinginan

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 🎨 Features

1. **Step-by-Step Flow**
   - Envelope opening
   - Romantic question
   - Celebration animation
   - Date/time selection
   - Activity selection
   - Dress code selection
   - Personal message
   - Ticket generation

2. **Interactive Elements**
   - Hover animations
   - Click animations
   - Particle effects
   - Runaway "No" button
   - Share functionality

3. **Share Options**
   - Native share (WhatsApp, Telegram, Facebook)
   - Screenshot capability
   - Direct WhatsApp link

## 📝 Catatan Penting

1. **Foto Pasangan**
   - Letakkan di folder yang sama dengan `index.html`
   - Ukuran optimal: 400x400px
   - Format: JPEG atau PNG

2. **Nomor WhatsApp**
   - Pastikan nomor benar
   - Format harus `62` bukan `+62`
   - Test dengan klik tombol WhatsApp sebelum kirim ke pasangan

3. **Mobile Responsif**
   - Aplikasi sudah responsive untuk semua ukuran layar
   - Desktop: maksimal 28rem (448px) lebar
   - Mobile: fullscreen

## 🔧 Troubleshooting

**Foto tidak muncul:**
- Pastikan nama file `afril.jpeg` sama persis (case-sensitive)
- Pastikan file di folder yang sama dengan `index.html`
- Cek console browser untuk error messages

**WhatsApp tidak terbuka:**
- Periksa nomor di `CONFIG.WHATSAPP_NUMBER`
- Pastikan format `62...` tanpa `+`
- Test dengan nomor sederhana terlebih dahulu

**Styling tidak muncul:**
- Pastikan `styles.css` di folder yang sama
- Refresh browser (Ctrl+F5)
- Clear browser cache

## 📞 Support

Untuk bantuan lebih lanjut, cek console browser:
- Buka DevTools (F12)
- Klik tab Console
- Error messages akan ditampilkan di sana

---

**Created with ❤️**
Version: 1.0
Last Updated: 2026-06-12
