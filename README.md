<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='64' fill='%23059669'/%3E%3Ccircle cx='256' cy='160' r='40' fill='%23ffffff' opacity='.85'/%3E%3Ccircle cx='256' cy='256' r='40' fill='%23ffffff' opacity='.85'/%3E%3Ccircle cx='256' cy='352' r='40' fill='%23ffffff' opacity='.85'/%3E%3C/svg%3E">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='64' fill='%23059669'/%3E%3Ccircle cx='256' cy='160' r='40' fill='%23ffffff' opacity='.85'/%3E%3Ccircle cx='256' cy='256' r='40' fill='%23ffffff' opacity='.85'/%3E%3Ccircle cx='256' cy='352' r='40' fill='%23ffffff' opacity='.85'/%3E%3C/svg%3E" width="120" height="120" alt="Tasbih Digital">
  </picture>
</p>

<h1 align="center">تسبيح · Tasbih Digital</h1>

<p align="center">
  <em>Aplikasi dzikir digital premium — minimalis, ringan, dan siap pakai kapan saja.</em>
</p>

<p align="center">
  <a href="#">
    <img src="https://img.shields.io/badge/PWA-Ready-059669?style=flat-square&logo=pwa" alt="PWA Ready">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Offline-Supported-10b981?style=flat-square" alt="Offline Supported">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Zero_Deps-Tailwind_Only-047857?style=flat-square" alt="Zero Dependencies">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Mobile_First-Responsive-064e3b?style=flat-square" alt="Mobile First">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/License-MIT-f0f5f0?style=flat-square&color=8a9e8a" alt="MIT License">
  </a>
</p>

---

## 📋 Daftar Isi

- [Tentang](#-tentang)
- [Fitur](#-fitur)
- [Sekilas Arsitektur](#-sekilas-arsitektur)
- [Tech Stack](#-tech-stack)
- [Struktur Proyek](#-struktur-proyek)
- [Panduan Penggunaan](#-panduan-penggunaan)
- [Data & Persistensi](#-data--persistensi)
- [PWA / Installable](#-pwa--installable)
- [Performa](#-performa)
- [Kompatibilitas Browser](#-kompatibilitas-browser)
- [Berkontribusi](#-berkontribusi)
- [Lisensi](#-lisensi)

---

## 🌿 Tentang

**Tasbih Digital** adalah aplikasi dzikir berbasis web yang dirancang sebagai companion spiritual sehari-hari.

Dibangun dengan prinsip *mobile-first*, *zero framework overhead*, dan *perhatian terhadap detail visual* — aplikasi ini terasa ringan di tangan, nyaman di mata, dan siap digunakan kapan saja tanpa perlu koneksi internet setelah load pertama.

> Bukan sekadar counter. Teman dzikir yang selalu ada di home screen.

---

## ✨ Fitur

### 🎯 Core Experience

| Fitur | Detail |
|---|---|
| **Counter Utama** | Angka besar dengan animasi `scale` halus tiap tap. Font tabular untuk kenyamanan baca. |
| **Tombol Tap** | Lingkaran 200px dengan gradien emerald, ripple effect, `navigator.vibrate()` (12ms), dan Web Audio API sound. |
| **Undo** | Riwayat tap tersimpan — tekan undo untuk kembali ke hitungan sebelumnya tanpa kehilangan data. |
| **Reset** | Tidak langsung reset. Modal konfirmasi mencegah penghapusan tidak sengaja. |

### 🎯 Target & Progress

| Fitur | Detail |
|---|---|
| **Multi Target** | Pilih 33, 99, 100, atau input kustom (hingga 99.999). |
| **Progress Bar** | Animasi `cubic-bezier` 0.4s. Berubah warna emerald → gold saat target tercapai. |
| **Completion Badge** | Badge "✦ Target Tercapai" dengan `scale-in` animation dan `glow` effect. |
| **Celebration** | 28 partikel meledak dari pusat layar via Web Animations API. Tanpa library tambahan. |

### 📊 Statistik & Riwayat

| Fitur | Detail |
|---|---|
| **Hari Ini** | Total tap hari ini (reset otomatis tiap tengah malam). |
| **Total Keseluruhan** | Akumulasi semua tap sejak pertama kali digunakan. |
| **Target Selesai** | Jumlah target yang pernah berhasil dicapai. |
| **Streak Harian** | Hitung hari berturut-turut penggunaan aplikasi. |
| **Riwayat Target** | 10 pencapaian target terakhir dengan timestamp + nama sesi. |

### 🧠 Multi Sesi Dzikir

| Sesi | Deskripsi |
|---|---|
| **Subuh** | Dzikir pagi — terpisah dari sesi lain. |
| **Dzuhur** | Dzikir siang hari. |
| **Ashar** | Dzikir sore. |
| **Maghrib** | Dzikir petang. |
| **Isya** | Dzikir malam. |
| **Bebas** | Sesi umum tanpa ikatan waktu. |

Setiap sesi memiliki **counter, target, dan riwayat undo sendiri**. Cocok untuk dzikir sunnah terstruktur.

### 🎨 Tampilan

| Fitur | Detail |
|---|---|
| **Dark Mode** | Palet deep dark green, nyaman di mata di ruang gelap. |
| **Light Mode** | Palet off-white dengan aksen soft emerald. |
| **Auto Theme** | Deteksi otomatis `prefers-color-scheme` sistem operasi. |
| **Glassmorphism** | Backdrop blur 12-24px pada elemen kaca. |
| **Smooth Animation** | Setiap transisi menggunakan `cubic-bezier(0.4, 0, 0.2, 1)`. |
| **Loading Screen** | Animasi "Bismillah" dengan bead pulsing 1.2s. |

### 🔔 Pengingat Dzikir

Aktifkan notifikasi periodik dari Pengaturan:

- Setiap **30 menit**
- Setiap **1 jam**
- Setiap **2 jam**
- Setiap **4 jam**

Notifikasi menggunakan browser `Notification API`. Ikon aplikasi sudah termasuk.

### ⚙️ Lainnya

| Fitur | Detail |
|---|---|
| **PWA** | `manifest.json` + Service Worker. Bisa di-*install* ke home screen. |
| **Offline** | Service Worker meng-cache semua asset statis + Tailwind CDN. |
| **Persistensi** | `localStorage` — semua data tetap utuh meskipun browser ditutup. |
| **Keyboard** | `Spasi` = Tap, `Escape` = Tutup modal. |
| **Focus Trap** | Tab terperangkap di dalam modal, kembali ke tombol semula saat ditutup. |
| **Accessibility** | `aria-label`, `aria-live`, `role="dialog"`, `:focus-visible`. |

---

## 🏗 Sekilas Arsitektur

```
┌─────────────────────────────────────────┐
│            loading-screen                │  Fade out 1s → "Bismillah"
├─────────────────────────────────────────┤
│              app-container               │  max-width: 480px, centered
│  ┌───────────────────────────────────┐  │
│  │          app-header               │  │  Stats · Title · Settings · Theme
│  ├───────────────────────────────────┤  │
│  │          counter-section          │  │  Flex: 1 (pusat vertikal)
│  │  ┌─────────────────────────────┐  │  │
│  │  │       counter-value         │  │  │  clamp(72px, 20vw, 120px)
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │     completion-badge        │  │  │  "✦ Target Tercapai"
│  │  └─────────────────────────────┘  │  │
│  ├───────────────────────────────────┤  │
│  │         progress-section          │  │  Bar + persentase + sisa
│  ├───────────────────────────────────┤  │
│  │         session-section           │  │  Subuh · Dzuhur · Ashar · Maghrib · Isya · Bebas
│  ├───────────────────────────────────┤  │
│  │         target-section            │  │  33 · 99 · 100 · Custom
│  ├───────────────────────────────────┤  │
│  │           tap-section             │  │  ⏺ Tombol utama 200px
│  ├───────────────────────────────────┤  │
│  │         bottom-controls           │  │  Undo · Reset
│  └───────────────────────────────────┘  │
│            statistik (modal)            │  Bottom sheet
│            pengaturan (modal)           │  Bottom sheet
│            reset (dialog)               │  Centered dialog
│            custom target (dialog)       │  Centered dialog
│          celebration (overlay)          │  Particle burst
└─────────────────────────────────────────┘
```

**Aliran Data:**

```
Tap → pointerdown → handleTap()
  ├─ createRipple()       → CSS animation → remove on 'animationend'
  ├─ classList.pressing   → transform scale(0.94)
  ├─ playTapSound()       → Web Audio API → oscillator 600→1200→800 Hz
  ├─ vibrate()            → navigator.vibrate(12)
  └─ incrementCounter()
       ├─ session.history.push(old)
       ├─ session.count++
       ├─ dailyCount++ / totalCount++
       ├─ updateDailyLog()
       ├─ updateStreak()
       ├─ updateCounterDisplay()  → pop animation
       ├─ updateProgress()        → width transition
       ├─ checkCompletion()       → badge + celebration + save
       └─ saveState()             → localStorage
```

---

## 🛠 Tech Stack

| Teknologi | Peran |
|---|---|
| **HTML5** | Semantic markup, ARIA, meta tags PWA |
| **CSS3** | Custom Properties (35+ variabel), Flexbox, Grid, Animations `@keyframes`, Glassmorphism `backdrop-filter`, `clamp()`, Media Queries, `prefers-reduced-motion` |
| **Tailwind CSS** | CDN — digunakan minimal untuk utility dasar |
| **Vanilla JS (ES6+)** | IIFE pattern, `fetch`, `Promise.allSettled`, `Object.assign`, Arrow functions, Template literals |
| **Web Audio API** | `AudioContext`, `OscillatorNode`, `GainNode` — sound synthesis tanpa file |
| **Web Animations API** | `element.animate()` — particle celebration tanpa library |
| **Notification API** | `Notification.requestPermission()` — pengingat dzikir |
| **localStorage** | Persistensi state, theme, reminder, statistik |
| **Service Worker** | Cache-first untuk static assets, network-first untuk lainnya |

**Zero framework dependencies.** Satu-satunya *external request* adalah Tailwind CSS CDN yang sudah di-cache oleh Service Worker.

---

## 📁 Struktur Proyek

```
tasbih-digital/
├── index.html          # 243 baris — struktur utama aplikasi
├── style.css           # 1071 baris — seluruh styling + animasi
├── script.js           # 958 baris — logika aplikasi (IIFE)
├── sw.js               # 68 baris — service worker (cache + offline)
├── manifest.json       # 24 baris — PWA manifest
├── README.md           # dokumentasi
└── .nojekyll           # (opsional) disable Jekyll di GitHub Pages
```

Semua file **static**. Tidak perlu build tool, bundler, atau package manager.

---

## 🚀 Panduan Penggunaan

### Instalasi

```bash
# Clone repositori
git clone https://github.com/salzcill-cmd/tasbih-digital.git

# Buka langsung di browser
cd tasbih
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Tidak perlu `npm install`, `yarn`, atau `npx`.

### Cara Pakai

1. Buka `index.html` di browser (Chrome / Firefox / Safari / Edge)
2. Tap tombol hijau besar untuk **menghitung**
3. Pilih **target** (33 / 99 / 100 / Custom) — progress bar akan terisi
4. Ganti **sesi dzikir** sesuai waktu (Subuh, Dzuhur, Ashar, Maghrib, Isya, Bebas)
5. Buka **statistik** dari ikon kiri header untuk lihat riwayat
6. Aktifkan **pengingat dzikir** dari ikon settings kanan header
7. Install ke **home screen** untuk akses cepat seperti aplikasi native

### Pintasan Keyboard

| Tombol | Aksi |
|---|---|
| `Spasi` | Tap (hitung) |
| `Escape` | Tutup modal |

---

## 💾 Data & Persistensi

Semua data disimpan di **`localStorage`** dengan key `tasbih_data`.

### Struktur Data

```json
{
  "sessions": {
    "Subuh":   { "count": 0, "history": [], "target": 33 },
    "Dzuhur":  { "count": 0, "history": [], "target": 33 },
    "Ashar":   { "count": 0, "history": [], "target": 33 },
    "Maghrib": { "count": 0, "history": [], "target": 33 },
    "Isya":    { "count": 0, "history": [], "target": 99 },
    "Bebas":   { "count": 0, "history": [], "target": 33 }
  },
  "activeSession": "Bebas",
  "dailyCount": 0,
  "totalCount": 0,
  "completedTargets": 0,
  "streak": 0,
  "lastActiveDate": "2026-05-28",
  "dailyLog": { "2026-05-28": 150 },
  "soundEnabled": true,
  "vibrateEnabled": true,
  "completedSessions": [
    { "date": "2026-05-28T14:30:00.000Z", "target": 33, "count": 33, "session": "Bebas" }
  ]
}
```

### Kebersihan Data

- Entri `dailyLog` yang lebih dari **90 hari** otomatis dihapus saat aplikasi dimuat
- `completedSessions` dibatasi maksimal **100 entri** terbaru
- Riwayat undo (`history`) per sesi bersifat sementara — hilang saat sesi di-reset

### Migrasi Otomatis

Jika sebelumnya menggunakan format data lama (tanpa sessions), data akan otomatis dipindahkan ke sesi **Bebas** saat pertama kali menjalankan versi baru. Tidak ada data yang hilang.

---

## 📲 PWA / Installable

Aplikasi bisa di-*install* ke home screen smartphone/desktop seperti aplikasi native.

### manifest.json

| Properti | Nilai |
|---|---|
| `name` | Tasbih Digital |
| `short_name` | Tasbih |
| `display` | `standalone` (tanpa address bar) |
| `orientation` | `portrait` |
| `theme_color` | `#059669` |
| `background_color` | `#f0f5f0` |
| Icons | SVG inline — 3 manik tasbih di atas hijau |

### Service Worker

| Event | Strategy |
|---|---|
| `install` | Cache static assets + fetch & cache Tailwind CDN |
| `activate` | Hapus cache lama, `clients.claim()` |
| `fetch` | `Cache First` untuk static, `Network First` untuk sisanya |

Aplikasi tetap berfungsi **offline** setelah load pertama.

---

## ⚡ Performa

| Metrik | Target |
|---|---|
| **First Load** | < 2s (3G) — hanya 1 request eksternal (Tailwind CDN) |
| **Repeat Load** | Instant — semua asset dari Service Worker cache |
| **Bundle Size** | ~25 KB total (HTML + CSS + JS + SW + manifest) |
| **Runtime Memory** | < 5 MB |
| **FPS** | 60fps — semua animasi menggunakan CSS `transform` + `opacity` (compositor thread) |
| **GPU Acceleration** | `will-change: transform` pada `.tap-button` & `.counter-value` |
| **Lighthouse PWA** | ✅ Installable, ✅ Offline, ✅ Mobile-friendly |

---

## 🌐 Kompatibilitas Browser

| Browser | Dukungan |
|---|---|
| **Chrome** 90+ | ✅ Full |
| **Firefox** 90+ | ✅ Full |
| **Safari** 15+ | ✅ Full (kecuali SW di local file) |
| **Edge** 90+ | ✅ Full |
| **Samsung Internet** 15+ | ✅ Full |
| **Opera** 76+ | ✅ Full |
| **Chrome Android** | ✅ Full |
| **Safari iOS** 15+ | ✅ Full (add to home screen) |

Service Worker membutuhkan **HTTPS** atau **localhost**. Saat dibuka dari `file://`, SW tidak aktif tapi aplikasi tetap berjalan normal.

---

## 🤝 Berkontribusi

Kontribusi selalu disambut. Berikut cara terbaik untuk berkontribusi:

1. **Fork** repositori ini
2. Buat branch fitur: `git checkout -b feat/fitur-keren`
3. **Jaga konsistensi kode** — ikuti gaya penulisan yang ada (IIFE, `var`, `function` declarations)
4. Pastikan **tidak ada error console** dan **JS syntax valid**
5. Update README jika diperlukan
6. Buat **Pull Request**

### Area yang bisa dikembangkan

- Multiple bahasa (Arab, Inggris, Indonesia)
- Ekspor statistik ke JSON/CSV
- Sesi kustom (tambah/hapus sesi)
- Tema kustom (pilih warna aksen)
- Splash screen PWA

---

## 📄 Lisensi

```
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">
  <sub>Dibuat dengan ❤️ dan ketenangan · untuk dzikir yang lebih bermakna</sub>
  <br>
  <sub>سبحان الله وبحمده · سبحان الله العظيم</sub>
</p>
