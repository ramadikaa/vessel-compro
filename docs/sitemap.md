# Information Architecture — Vessel Esport Arena

## 1. Tujuan

Dokumen ini merekomendasikan struktur informasi untuk website company profile Vessel Esport Arena. Website memiliki enam halaman: **Home, About Us, Facilities, Pricing, Gallery,** dan **Contact**. Setiap halaman memiliki tujuan berbeda; konten faktual yang belum dikonfirmasi tetap berstatus **TBD**.

Enam halaman utama — Home (`/`), About Us (`/about-us`), Facilities (`/facilities`), Pricing (`/pricing`), Gallery (`/gallery`), dan Contact (`/contact`) — sudah memiliki route dan halaman.

## 2. Sitemap

```text
Home                     /
├── About Us             /about-us
├── Facilities           /facilities
├── Pricing              /pricing
├── Gallery              /gallery
└── Contact              /contact
```

Semua halaman utama dapat dijangkau dari navigasi global. Tautan kontekstual antarhalaman membantu pengunjung melanjutkan eksplorasi tanpa mengulang isi secara penuh.

## 3. Struktur Navigasi

### Navigasi utama

Urutan rekomendasi pada header:

1. **Home** → `/`
2. **About Us** → `/about-us`
3. **Facilities** → `/facilities`
4. **Pricing** → `/pricing`
5. **Gallery** → `/gallery`
6. **Contact** → `/contact`

Logo/wordmark Vessel Esport Arena mengarah ke Home. Label menu dapat disesuaikan setelah bahasa website dipastikan (**TBD**).

### Navigasi footer

- Tautan ke enam halaman utama.
- Informasi kontak dan kanal resmi yang telah diverifikasi (**TBD**).
- Alamat dan jam operasional hanya jika sudah dikonfirmasi (**TBD**).
- Tautan media sosial resmi hanya jika tersedia dan diverifikasi (**TBD**).

Footer mengulang tautan navigasi dan informasi ringkas yang membantu akses, bukan menyalin isi lengkap dari halaman Contact atau halaman lain.

### Perilaku navigasi

- Navigasi utama dan footer tersedia konsisten di seluruh halaman.
- Halaman aktif perlu dapat dikenali secara visual dan aksesibel.
- Pada layar sempit, menu dapat disajikan dalam pola navigasi mobile; detail perilaku dan desain **TBD**.
- Semua tautan ke kanal eksternal hanya boleh menggunakan URL resmi yang telah dikonfirmasi.

## 4. Halaman, Tujuan, dan Daftar Section

### 4.1 Home — `/`

**Tujuan:** Memberi gambaran pertama tentang Vessel Esport Arena dan mengarahkan pengunjung ke informasi yang paling dibutuhkan.

1. **Hero / pengenalan singkat** — nama brand, ringkasan bisnis yang disetujui (**TBD**), dan CTA menuju halaman relevan.
2. **Ringkasan About Us** — pengantar singkat; detail profil dan cerita lengkap hanya di About Us.
3. **Sorotan Facilities** — pilihan fasilitas terpilih (**TBD**); spesifikasi lengkap hanya di Facilities.
4. **Sorotan Pricing** — pengantar atau informasi harga utama yang telah diverifikasi (**TBD**); daftar harga lengkap hanya di Pricing.
5. **Pratinjau Gallery** — pilihan foto terpilih jika aset berizin tersedia (**TBD**); koleksi lengkap hanya di Gallery.
6. **Ringkasan Contact / kunjungan** — ajakan menuju Contact; alamat, jam, dan kanal hanya ditampilkan jika terverifikasi.

### 4.2 About Us — `/about-us`

**Tujuan:** Menjelaskan identitas dan latar belakang bisnis agar pengunjung memahami siapa Vessel Esport Arena.

1. **Pengenalan bisnis** — deskripsi resmi (**TBD**).
2. **Cerita atau latar belakang** — sejarah dan alasan pendirian jika disetujui (**TBD**).
3. **Misi, visi, atau nilai** — ditampilkan hanya bila tersedia dan disetujui (**TBD**).
4. **Identitas brand** — penerapan konsep Viking Gaming Identity; panduan rinci (**TBD**).
5. **CTA kontekstual** — menuju Facilities atau Contact.

Jangan menduplikasi daftar fasilitas, rincian harga, galeri, atau rincian kontak di halaman ini.

### 4.3 Facilities — `/facilities`

**Tujuan:** Menjelaskan fasilitas yang benar-benar tersedia beserta informasi yang membantu pengunjung memahami penggunaannya.

1. **Pengantar fasilitas** — konteks singkat (**TBD**).
2. **Daftar/kategori fasilitas** — nama dan deskripsi fasilitas yang terverifikasi (**TBD**).
3. **Spesifikasi dan ketersediaan** — detail yang relevan dan telah dikonfirmasi (**TBD**).
4. **Foto fasilitas** — gambar berizin yang berkaitan langsung dengan item fasilitas (**TBD**); koleksi fotografi umum tetap di Gallery.
5. **Aturan atau persyaratan penggunaan** — jika berlaku dan telah dikonfirmasi (**TBD**).
6. **CTA kontekstual** — menuju Pricing, Gallery, atau Contact.

Harga tidak disalin sebagai tabel di halaman ini; gunakan tautan menuju Pricing.

### 4.4 Pricing — `/pricing`

**Tujuan:** Membantu pengunjung memahami tarif, paket, dan ketentuan harga yang berlaku.

1. **Pengantar harga** — penjelasan singkat dan tanggal pembaruan jika disediakan (**TBD**).
2. **Daftar tarif atau paket** — nilai, satuan/durasi, dan cakupan paket (**TBD**).
3. **Syarat dan ketentuan harga** — biaya tambahan, batasan, promosi, serta masa berlaku jika ada (**TBD**).
4. **Keterangan perubahan harga** — informasi pembaruan yang telah disetujui (**TBD**).
5. **CTA kontekstual** — menuju Facilities untuk memahami penawaran atau Contact untuk pertanyaan.

Jangan menampilkan harga yang belum diverifikasi. Detail profil dan spesifikasi fasilitas tidak diduplikasi di halaman ini.

### 4.5 Gallery — `/gallery`

**Tujuan:** Menunjukkan suasana dan fasilitas melalui materi visual yang representatif dan berizin.

1. **Pengantar gallery** — konteks singkat (**TBD**).
2. **Koleksi foto/video** — aset yang telah disetujui dan memiliki izin penggunaan (**TBD**).
3. **Kategori atau keterangan media** — misalnya kategori berdasarkan area atau fasilitas, hanya jika relevan dengan aset yang tersedia (**TBD**).
4. **CTA kontekstual** — menuju Facilities untuk deskripsi atau Contact untuk informasi lebih lanjut.

Gallery berfokus pada pengalaman visual. Spesifikasi, tarif, dan profil bisnis lengkap tetap berada di halaman masing-masing.

### 4.6 Contact — `/contact`

**Tujuan:** Menyediakan informasi resmi agar pengunjung dapat menghubungi bisnis atau merencanakan kunjungan.

1. **Pilihan kontak resmi** — telepon/WhatsApp, email, atau kanal lain yang disetujui (**TBD**).
2. **Alamat dan petunjuk lokasi** — alamat, patokan, tautan peta, atau cara menuju lokasi jika tersedia (**TBD**).
3. **Jam operasional** — hanya setelah dikonfirmasi (**TBD**).
4. **Kanal sosial resmi** — tautan terverifikasi jika tersedia (**TBD**).
5. **CTA kontak** — membuka kanal eksternal yang sesuai setelah tujuan dan URL dikonfirmasi.

Formulir kontak tidak diasumsikan sebagai kebutuhan; jika diinginkan, kebutuhan pemrosesan data dan dampak scope perlu diputuskan terlebih dahulu.

## 5. Hubungan Antarhalaman

| Halaman asal | Tautan kontekstual yang direkomendasikan | Tujuan pengunjung |
|---|---|---|
| Home | About Us | Memahami latar belakang bisnis. |
| Home | Facilities | Melihat apa yang tersedia. |
| Home | Pricing | Memeriksa tarif dan paket. |
| Home | Gallery | Melihat foto atau suasana. |
| Home | Contact | Menemukan cara menghubungi atau lokasi. |
| About Us | Facilities | Beralih dari pengenalan bisnis ke fasilitas. |
| About Us | Contact | Menindaklanjuti setelah memahami profil bisnis. |
| Facilities | Pricing | Memahami harga untuk layanan/fasilitas terkait. |
| Facilities | Gallery | Melihat visual fasilitas yang disebutkan. |
| Facilities | Contact | Menanyakan informasi yang telah disediakan kanal resminya. |
| Pricing | Facilities | Memahami fasilitas atau layanan yang terkait dengan harga. |
| Pricing | Contact | Mengklarifikasi pertanyaan harga melalui kanal resmi. |
| Gallery | Facilities | Membaca detail fasilitas yang terlihat pada media. |
| Gallery | Contact | Melanjutkan ke informasi kontak atau lokasi. |
| Contact | Facilities / Pricing | Meninjau informasi sebelum mengambil langkah berikutnya. |

Selain navigasi global, hindari tautan silang yang tidak membantu tugas pengunjung. Halaman tidak perlu saling menyalin seluruh konten untuk menciptakan hubungan.

## 6. Content Inventory

Status **TBD** berarti materi atau fakta bisnis harus dikumpulkan dan diverifikasi sebelum diterbitkan.

| Konten / aset | Halaman utama | Penggunaan ringkas di halaman lain | Status / kebutuhan |
|---|---|---|---|
| Nama dan wordmark Vessel Esport Arena | Global | Header/footer | Nama diketahui; file logo dan aturan penggunaan TBD. |
| Ringkasan bisnis | Home | Tidak perlu disalin penuh | Deskripsi resmi TBD. |
| Cerita, misi, visi, nilai | About Us | Ringkasan singkat di Home bila disetujui | Seluruh isi TBD. |
| Arahan Viking Gaming Identity | Global / About Us | Ekspresi visual konsisten di semua halaman | Panduan brand rinci TBD. |
| Katalog fasilitas dan spesifikasi | Facilities | Sorotan terbatas di Home; tautan dari Gallery/Pricing | Nama, spesifikasi, dan ketersediaan TBD. |
| Aturan penggunaan fasilitas | Facilities | Tidak disalin kecuali ringkasan penting | Kebijakan TBD. |
| Daftar layanan dan deskripsinya | Facilities atau Pricing sesuai struktur penawaran final | Ringkasan terbatas di Home | Jenis layanan dan pengelompokan TBD. |
| Tarif, paket, satuan, syarat | Pricing | Sorotan harga di Home hanya jika disetujui | Seluruh detail harga TBD dan wajib diverifikasi. |
| Foto/video fasilitas dan suasana | Gallery | Foto terpilih di Home; foto kontekstual di Facilities | Aset dan izin penggunaan TBD. |
| Informasi kontak resmi | Contact | CTA atau ringkasan singkat di footer | Kanal dan detail resmi TBD. |
| Alamat, petunjuk lokasi, peta | Contact | Ringkasan lokasi di footer/Home jika berguna | Seluruh detail TBD. |
| Jam operasional | Contact | Ringkasan seperlunya di footer/Home | Jadwal resmi TBD. |
| Tautan media sosial | Contact atau footer | Ikon/tautan global bila dikonfirmasi | Akun dan URL resmi TBD. |
| CTA dan label navigasi | Setiap halaman | Menghubungkan tugas pengunjung | Label disarankan di dokumen ini; bahasa akhir TBD. |

### Prinsip kepemilikan konten untuk menghindari duplikasi

- Halaman **About Us** menjadi sumber utama narasi profil dan identitas bisnis.
- Halaman **Facilities** menjadi sumber utama katalog serta spesifikasi fasilitas.
- Halaman **Pricing** menjadi satu-satunya sumber lengkap untuk tarif dan ketentuan.
- Halaman **Gallery** menjadi sumber utama koleksi media visual.
- Halaman **Contact** menjadi sumber utama detail kontak, lokasi, dan jam operasional.
- **Home** hanya menampilkan ringkasan/sorotan dan mengarahkan ke sumber lengkap.
- Header/footer boleh mengulang navigasi dan informasi kontak singkat yang berguna, tetapi bukan seluruh konten halaman.

## 7. Daftar CTA dan Tujuan Navigasi

Label berikut adalah rekomendasi; bahasa final dan kanal aktual masih dapat disesuaikan.

| Halaman | CTA yang disarankan | Tujuan | Catatan |
|---|---|---|---|
| Global | Logo Vessel Esport Arena | `/` (Home) | Tautan navigasi utama. |
| Global | About Us | `/about-us` | Menu navigasi. |
| Global | Facilities | `/facilities` | Menu navigasi. |
| Global | Pricing | `/pricing` | Menu navigasi. |
| Global | Gallery | `/gallery` | Menu navigasi. |
| Global | Contact | `/contact` | Menu navigasi; bukan konfirmasi bahwa kanal tertentu tersedia. |
| Home | Explore Facilities | `/facilities` | Arahkan untuk melihat katalog fasilitas. |
| Home | View Pricing | `/pricing` | Arahkan ke daftar harga terverifikasi. |
| Home | View Gallery | `/gallery` | Arahkan untuk melihat media yang tersedia. |
| Home | Contact Us | `/contact` | Arahkan ke informasi kontak resmi. |
| About Us | Explore Facilities | `/facilities` | Langkah berikutnya setelah memahami profil. |
| About Us | Contact Us | `/contact` | Menemukan kanal resmi. |
| Facilities | View Pricing | `/pricing` | Lihat biaya terkait; relasi item dan tarif TBD. |
| Facilities | See the Gallery | `/gallery` | Lihat media fasilitas. |
| Facilities | Contact Us | `/contact` | Menemukan kontak resmi. |
| Pricing | Explore Facilities | `/facilities` | Memahami fasilitas/layanan terkait. |
| Pricing | Ask a Question | `/contact` | CTA menuju Contact; kanal untuk bertanya TBD. |
| Gallery | Explore Facilities | `/facilities` | Mendapatkan detail, bukan hanya foto. |
| Gallery | Contact Us | `/contact` | Menemukan informasi resmi. |
| Contact | Explore Facilities | `/facilities` | Opsional, untuk pengunjung yang perlu detail fasilitas. |
| Contact | View Pricing | `/pricing` | Opsional, untuk pengunjung yang perlu detail harga. |
| Contact | Call / WhatsApp / Email / Get Directions | Kanal eksternal atau peta | Hanya tampilkan CTA yang sesuai setelah URL/detail resmi dikonfirmasi (TBD). |

Tidak ada CTA reservasi, pembayaran, atau pemesanan dalam rekomendasi ini karena fitur tersebut berada di luar scope saat ini.

## 8. Hal yang Perlu Dikonfirmasi

- Bahasa akhir situs dan label menu/CTA.
- Deskripsi bisnis, cerita, serta materi About Us yang disetujui.
- Katalog fasilitas dan layanan serta cara pengelompokannya.
- Struktur harga dan informasi yang boleh dipublikasikan.
- Foto/video beserta izin penggunaan dan keterangannya.
- Detail kontak, alamat, jam operasional, peta, dan tautan eksternal resmi.
- Apakah terdapat CTA tambahan yang diperlukan tanpa memperkenalkan fitur backend.
- Logo dan panduan visual Viking Gaming Identity.
