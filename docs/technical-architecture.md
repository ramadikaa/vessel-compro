# Technical Architecture — Vessel Esport Arena

## 1. Tujuan dan Prinsip

Dokumen ini merekomendasikan arsitektur frontend untuk company profile Vessel Esport Arena. Website tetap frontend-only dan memakai konten lokal statis. Arsitektur harus konsisten dengan proyek yang sudah ada: Vue 3, Vite, dan JavaScript.

Prinsip utama:

- Pertahankan Vue; jangan mencampur komponen atau library khusus React ke aplikasi Vue.
- Pisahkan data konten dari presentasi UI.
- Gunakan komponen yang dapat dipakai ulang tanpa membuat abstraksi berlebihan.
- Jangan menambah backend, database, autentikasi, atau integrasi API palsu.
- Jangan mengarang fakta bisnis; gunakan placeholder yang ditandai jelas sampai konten diverifikasi.

## 2. Kondisi Proyek Saat Ini

| Area | Kondisi yang ditemukan |
|---|---|
| Framework | Vue `^3.5.46`. |
| Build/dev server | Vite `^8.4.0`, dengan script `dev`, `build`, dan `preview`. |
| Bahasa | JavaScript ES modules (`"type": "module"`). |
| Entry aplikasi | `src/main.js` memuat `src/style.css` dan memasang `src/App.vue`. |
| UI saat ini | `App.vue` menyediakan layout global; keenam halaman utama dirender melalui `RouterView`. |
| Dependensi runtime | Vue dan Vue Router; Tailwind, icon library, dan motion library belum digunakan. |
| Aturan Copilot | `.github/copilot-instructions.md` belum tersedia. |

Artinya, bagian “Target architecture” adalah rekomendasi yang belum seluruhnya diterapkan. Penambahan dependensi perlu dilakukan dan divalidasi sebagai task implementasi tersendiri.

## 3. Technology Architecture

| Teknologi | Penggunaan yang direkomendasikan | Status |
|---|---|---|
| Vue 3 | Component-based UI menggunakan Vue Single-File Components (`.vue`). | Sudah digunakan. |
| Vite | Development server dan production build. | Sudah digunakan. |
| JavaScript | Implementasi frontend dan modul data statis. | Sudah digunakan. |
| Tailwind CSS | Utility-first styling; petakan token brand ke konfigurasi/theme Tailwind yang sesuai versi terpilih. | Belum dipasang; integrasi dan versi TBD. |
| Vue Router | Navigasi halaman dan deep link. | Digunakan untuk keenam halaman utama. |
| Lucide Vue (`lucide-vue-next`) | Ikon UI bila diperlukan; gunakan ikon secara konsisten dan beri label aksesibel bila informatif. | Belum dipasang; opsional sesuai kebutuhan UI. |
| CSS transitions / Motion for Vue (`motion-v`) | Micro-interaction sederhana dengan CSS sebagai pilihan awal. Jika animasi kompleks memang dibutuhkan, evaluasi library Vue seperti Motion for Vue; bukan Framer Motion. | Belum dipasang; animasi dan kebutuhan library TBD. |
| GitHub | Version control, riwayat perubahan, dan kolaborasi proyek. | Proses/repository remote TBD. |

### Keputusan kompatibilitas

React Router, Lucide React, Framer Motion, dan instruksi komponen React tidak digunakan dalam proyek Vue. Padanan yang direkomendasikan adalah Vue Router, Lucide Vue, dan CSS transitions atau Motion for Vue bila kebutuhan animasi membenarkannya. Hindari menambahkan dependensi hanya karena tercantum dalam contoh awal.

## 4. Struktur Direktori yang Direkomendasikan

Struktur berikut adalah target bertahap, bukan keadaan saat ini. Pertahankan file yang sudah ada dan pindahkan/hapus starter files hanya sebagai bagian task implementasi yang jelas.

```text
.
├── .github/
│   └── copilot-instructions.md
├── docs/
│   ├── design-system.md
│   ├── sitemap.md
│   └── technical-architecture.md
├── public/
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteNavbar.vue
│   │   │   └── SiteFooter.vue
│   │   ├── ui/
│   │   │   ├── BaseButton.vue
│   │   │   └── SectionHeading.vue
│   │   └── cards/
│   │       ├── FeatureCard.vue
│   │       ├── FacilityCard.vue
│   │       ├── PricingCard.vue
│   │       ├── GalleryCard.vue
│   │       └── ContactInfoCard.vue
│   ├── data/
│   │   ├── facilities.js
│   │   ├── pricing.js
│   │   └── gallery.js
│   ├── pages/
│   │   ├── HomePage.vue
│   │   ├── AboutUsPage.vue
│   │   ├── FacilitiesPage.vue
│   │   ├── PricingPage.vue
│   │   ├── GalleryPage.vue
│   │   └── ContactPage.vue
│   ├── router/
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
└── vite.config.js
```

Komponen dibuat saat ada pola UI nyata untuk digunakan ulang. Tidak semua item dalam contoh struktur harus menjadi komponen terpisah jika penggunaannya hanya sekali atau abstractions tidak membantu.

## 5. Pembagian Tanggung Jawab

- **`pages/`**: komposisi section untuk satu route dan alur konten halaman itu.
- **`components/layout/`**: elemen layout lintas halaman, seperti navbar dan footer.
- **`components/ui/`**: kontrol visual umum, seperti tombol dan heading section.
- **`components/cards/`**: tampilan berulang untuk data fasilitas, harga, galeri, dan kontak.
- **`data/`**: sumber konten lokal statis dalam modul JavaScript; tidak memuat markup UI.
- **`router/`**: route, nama halaman, dan konfigurasi navigasi Vue Router.
- **`assets/`**: aset yang diimpor/diproses oleh bundler.
- **`public/`**: aset statis yang perlu dirujuk dengan URL tetap, misalnya `/images/...`.
- **`style.css` dan Tailwind**: baseline global, import Tailwind, serta token brand; detail setup mengikuti versi Tailwind yang dipilih.

## 6. Routing

Route yang direncanakan, selaras dengan [sitemap](./sitemap.md):

| Halaman | Path |
|---|---|
| Home | `/` |
| About Us | `/about-us` |
| Facilities | `/facilities` |
| Pricing | `/pricing` |
| Gallery | `/gallery` |
| Contact | `/contact` |

Home (`/`), About Us (`/about-us`), Facilities (`/facilities`), Pricing (`/pricing`), Gallery (`/gallery`), dan Contact (`/contact`) sudah diimplementasikan. Route yang tidak dikenal kembali ke Home. Mode history routing dan dukungan server untuk fallback ke `index.html` harus dikonfirmasi saat hosting dipilih. Jika konfigurasi hosting tidak mendukung fallback, pilih strategi route lain secara sengaja; jangan membiarkan deep-link gagal tanpa penanganan.

## 7. Pengelolaan Data Statis

Konten yang berubah diletakkan dalam modul JavaScript terpisah dari komponen. Komponen menerima data melalui props dan bertanggung jawab pada presentasi.

Contoh bentuk data ilustratif (bukan konten bisnis final):

```js
export const facilities = [
  {
    id: 'facility-tbd',
    name: 'TBD',
    description: 'TBD',
    image: '/images/facility-tbd.jpg',
    imageAlt: 'TBD'
  }
]
```

Aturan:

- Gunakan ID stabil untuk `key` di Vue; jangan mengandalkan posisi array.
- Field dan nama koleksi disesuaikan dengan konten yang sudah diverifikasi.
- Jangan masukkan contoh `Gaming PC`, harga, fasilitas, atau deskripsi seolah-olah sudah menjadi informasi bisnis nyata tanpa konfirmasi.
- Jika aset tidak tersedia, jangan membuat referensi gambar rusak; gunakan state placeholder yang dirancang atau hilangkan media sesuai keputusan desain.
- Tidak ada API client, fake endpoint, atau pola data fetching backend.

## 8. Styling, Brand, dan Animasi

- Gunakan [design system](./design-system.md) sebagai sumber token warna dan tipografi.
- Tailwind CSS digunakan untuk layout dan styling utility; hindari inline values yang menduplikasi token brand.
- Jika komponen membutuhkan styling khusus yang kompleks, gunakan pola lokal yang konsisten dengan Vue dan setup Tailwind yang dipilih.
- Gunakan Oxanium untuk heading dan Inter untuk body; sumber font dan strategi pemuatan final TBD.
- Animasi hanya untuk memperjelas interaksi. Prioritaskan CSS transitions, hormati reduced motion, dan jangan menambahkan Framer Motion ke proyek Vue.
- Aset Viking, mascot, foto, dan ilustrasi hanya digunakan jika tersedia dan hak penggunaannya disetujui.

## 9. Batasan dan Kualitas

- Frontend-only; tidak ada backend, database, autentikasi, pemesanan online, atau pembayaran dalam scope saat ini.
- Jangan mengumpulkan atau menyimpan data pribadi tanpa keputusan scope dan peninjauan terpisah.
- Gunakan semantic HTML, label yang jelas, state keyboard focus, dan alt text yang sesuai.
- Layout harus responsif; breakpoint dan daftar browser target masih TBD.
- Hindari dependency baru kecuali ada kebutuhan produk/teknis yang jelas.
- Verifikasi perubahan implementasi menggunakan `npm run build`; script test/lint belum didefinisikan di `package.json`.

## 10. Keputusan Implementasi yang Masih Terbuka

- Versi dan setup Tailwind CSS yang kompatibel dengan konfigurasi Vite saat implementasi.
- Apakah library ikon diperlukan atau ikon terbatas cukup ditangani dengan aset yang disetujui.
- Apakah interaksi membutuhkan library animasi di luar CSS.
- Hosting dan dukungan fallback untuk route history.
- Browser target, strategi font, serta kebutuhan optimasi aset.
- Konten dan aset bisnis yang sudah diverifikasi.
