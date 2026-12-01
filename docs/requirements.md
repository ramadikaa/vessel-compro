# Requirements — Vessel Esport Arena

## 1. Tujuan Dokumen

Dokumen ini mencatat kebutuhan fungsional, non-fungsional, batasan scope, dan informasi bisnis yang perlu dikonfirmasi untuk website company profile Vessel Esport Arena. Website direncanakan sebagai frontend tanpa backend.

## 2. Status Informasi

- **Dikonfirmasi:** dinyatakan dalam konteks proyek.
- **TBD:** belum diketahui atau belum disetujui; jangan diperlakukan sebagai fakta.
- Persyaratan konten di bawah ini menyatakan jenis informasi yang perlu disajikan, bukan mengarang isi bisnisnya.

## 3. Functional Requirements

| ID | Persyaratan | Prioritas | Status / catatan |
|---|---|---|---|
| FR-01 | Website harus memperkenalkan Vessel Esport Arena dan menjelaskan profil bisnis berdasarkan konten yang disetujui. | Must | Nama bisnis diketahui; deskripsi, sejarah, dan nilai bisnis TBD. |
| FR-02 | Website harus menyediakan bagian informasi fasilitas. | Must | Daftar fasilitas, spesifikasi, foto, dan ketersediaan TBD. |
| FR-03 | Website harus menyediakan bagian informasi layanan. | Must | Jenis layanan dan detailnya TBD. |
| FR-04 | Website harus menyediakan bagian harga yang mudah ditemukan. | Must | Tarif, satuan, paket, syarat, dan masa berlaku TBD; tampilkan hanya setelah diverifikasi. |
| FR-05 | Website harus menyediakan informasi kontak resmi dan cara menghubungi bisnis. | Must | Kanal, detail kontak, dan jam respons TBD. |
| FR-06 | Website harus memiliki navigasi yang membantu pengunjung berpindah ke bagian informasi utama. | Must | Struktur satu halaman atau beberapa halaman TBD. |
| FR-07 | Website harus menampilkan identitas visual yang konsisten dengan konsep Viking Gaming Identity. | Must | Panduan visual rinci TBD dan perlu persetujuan. |
| FR-08 | Website harus memberikan akses ke tautan kontak atau kanal eksternal yang telah dikonfirmasi. | Should | Tujuan tautan dan perilaku CTA TBD. |
| FR-09 | Website harus menampilkan informasi operasional seperti lokasi dan jam buka apabila telah dikonfirmasi. | Should | Alamat, jam operasional, dan cara menuju lokasi TBD. |
| FR-10 | Website dapat menampilkan foto atau galeri fasilitas jika materi yang layak dan berizin tersedia. | Could | Materi, hak penggunaan, dan cakupan galeri TBD. |
| FR-11 | Pada perangkat desktop dengan pointer presisi, header dapat bersembunyi ketika pointer menjauh dan muncul kembali saat pointer mendekati tepi atas; header tetap terlihat di posisi scroll paling atas, pada perangkat sentuh, dan saat menerima fokus keyboard. | Should | Animasi harus mengikuti preferensi reduced motion. |

### Alur utama pengunjung

1. Pengunjung membuka website dan memahami bahwa ini adalah Vessel Esport Arena.
2. Pengunjung menelusuri informasi fasilitas, layanan, dan harga.
3. Pengunjung menemukan kontak atau kanal resmi yang telah dikonfirmasi.

Rincian interaksi, CTA, dan alur konversi tambahan: **TBD**.

## 4. Non-Functional Requirements

Persyaratan berikut merupakan baseline kualitas yang diusulkan untuk disepakati. Target teknis rinci yang belum ditetapkan ditandai **TBD**.

| ID | Persyaratan | Kriteria awal |
|---|---|---|
| NFR-01 | Responsif | Konten dan navigasi tetap dapat digunakan pada ponsel, tablet, dan desktop tanpa kehilangan informasi utama. Breakpoint final TBD. |
| NFR-02 | Usability | Label navigasi dan bagian halaman menggunakan istilah yang jelas dan konsisten; informasi utama mudah ditemukan. Pengujian pengguna dan target keberhasilan TBD. |
| NFR-03 | Aksesibilitas | Gunakan struktur heading semantik, teks alternatif yang relevan untuk gambar informatif, label yang jelas, dan dukungan navigasi keyboard. Target standar formal TBD. |
| NFR-04 | Performa | Optimalkan aset gambar dan hindari muatan frontend yang tidak diperlukan. Ambang waktu muat dan target skor performa TBD. |
| NFR-05 | Kompatibilitas | Uji pada browser modern desktop dan mobile yang disepakati. Daftar browser dan versi minimum TBD. |
| NFR-06 | Keamanan dan privasi | Website tidak mengumpulkan atau menyimpan data pengguna melalui backend dalam scope saat ini. Formulir atau pemrosesan data pribadi tidak termasuk tanpa keputusan scope dan tinjauan privasi. |
| NFR-07 | Konsistensi brand | Warna, tipografi, ikonografi, dan penggunaan elemen Viking Gaming Identity mengikuti arahan yang disetujui. Panduan brand TBD. |
| NFR-08 | Akurasi konten | Informasi bisnis hanya dipublikasikan setelah diverifikasi oleh pihak bisnis; konten yang belum diketahui tidak boleh direkayasa. |
| NFR-09 | Pemeliharaan | Konten dan komponen frontend disusun agar perubahan informasi yang disetujui dapat dilakukan tanpa mengubah tujuan website. Standar pemeliharaan dan pemilik konten TBD. |

## 5. Batasan Scope

### Dalam scope

- Frontend website company profile.
- Informasi profil, fasilitas, layanan, harga, dan kontak yang sudah dikonfirmasi.
- Navigasi ke informasi utama.
- Penerapan identitas Viking Gaming setelah panduannya disetujui.
- Tautan menuju kanal eksternal resmi jika kanal dan tujuannya telah diverifikasi.

### Di luar scope saat ini

- Backend, API bisnis, database, dan panel pengelolaan konten.
- Reservasi/pemesanan, pembayaran, dan transaksi.
- Login, akun pengguna, keanggotaan, leaderboard, atau fitur komunitas interaktif.
- Sistem turnamen atau pengelolaan acara.
- Pengumpulan dan penyimpanan data pribadi melalui server.
- Produksi konten atau materi brand yang belum disediakan atau disetujui.

## 6. Informasi Bisnis yang Masih Perlu Dikumpulkan

Semua butir berikut berstatus **TBD** sampai dikonfirmasi oleh pemilik atau perwakilan bisnis.

### Identitas dan profil

- Nama legal atau nama publik yang harus digunakan: **TBD**.
- Deskripsi singkat, sejarah, misi, visi, dan nilai bisnis: **TBD**.
- Alamat lengkap, patokan, lokasi peta, dan informasi akses: **TBD**.
- Area layanan atau cakupan lokasi, bila relevan: **TBD**.

### Fasilitas dan layanan

- Daftar fasilitas, spesifikasi, jumlah/ketersediaan, dan batasan penggunaannya: **TBD**.
- Daftar layanan dan deskripsi masing-masing: **TBD**.
- Perangkat, permainan, atau platform yang tersedia, jika ingin ditampilkan: **TBD**.
- Informasi kapasitas, aturan penggunaan, dan persyaratan pengunjung: **TBD**.

### Harga dan operasional

- Tarif, paket, durasi, satuan harga, dan apa saja yang termasuk: **TBD**.
- Syarat promosi, biaya tambahan, kebijakan perubahan harga, dan masa berlaku: **TBD**.
- Hari dan jam operasional, termasuk hari libur: **TBD**.
- Kebijakan walk-in, reservasi, pembatalan, atau antrean: **TBD**; apakah kebijakan ini perlu dipublikasikan juga TBD.

### Kontak dan kanal digital

- Nomor telepon atau WhatsApp bisnis: **TBD**.
- Alamat email bisnis: **TBD**.
- Akun media sosial dan URL resmi: **TBD**.
- Kanal kontak utama dan tindakan yang diharapkan dari pengunjung: **TBD**.

### Brand dan aset

- Logo final dan aturan penggunaannya: **TBD**.
- Palet warna, tipografi, simbol, dan panduan Viking Gaming Identity: **TBD**.
- Tagline dan nada komunikasi: **TBD**.
- Foto/video fasilitas dan izin penggunaan aset: **TBD**.

### Persetujuan dan operasional website

- Pihak yang berwenang memverifikasi dan menyetujui konten: **TBD**.
- Bahasa website dan kebutuhan terjemahan: **TBD**.
- Domain, hosting, dan lingkungan publikasi: **TBD**.
- Analitik, cookie, kebijakan privasi, atau kebutuhan hukum lainnya: **TBD**.
- Target keberhasilan terukur dan cara evaluasinya: **TBD**.

## 7. Pertanyaan untuk Konfirmasi Sebelum Konten Final

1. Apa alamat, jam operasional, dan cara terbaik bagi pengunjung untuk mencapai lokasi?
2. Fasilitas dan layanan apa yang tersedia saat ini, serta apa batasan penggunaannya?
3. Bagaimana struktur harga yang benar, termasuk satuan, paket, dan syarat?
4. Kanal kontak dan akun digital mana yang resmi?
5. Apakah pengunjung dapat melakukan reservasi, dan apakah fitur tersebut benar-benar dibutuhkan pada website?
6. Aset serta panduan visual apa yang tersedia untuk konsep Viking Gaming Identity?
7. Siapa yang menyetujui konten, dan siapa yang akan memeliharanya setelah website dipublikasikan?
