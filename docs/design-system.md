# Design System — Vessel Esport Arena

## 1. Tujuan dan Status

Dokumen ini menjadi dasar visual untuk mockup frontend Vessel Esport Arena. Ini adalah **spesifikasi desain**, bukan implementasi website atau persetujuan untuk membangun seluruh halaman. Referensi visual homepage dan wireframe awal tersedia di:

- [Wireframe homepage](./wireframes/home.svg)
- [Referensi visual homepage](./design-references/home-visual-reference.svg)

Konten bisnis yang belum dikonfirmasi harus tetap berupa placeholder **TBD** dan tidak boleh diganti dengan klaim rekaan.

## 2. Arah Brand

- **Karakter:** dark competitive atmosphere.
- **Tipografi:** bold sporty typography.
- **Motif:** Viking ornaments dan mascot; gunakan sebagai aksen, bukan penghalang keterbacaan.
- **UI:** blue borders dan subtle glow.
- **Aksen:** gold untuk penekanan dan aksi penting.
- **Kesan keseluruhan:** kompetitif, tegas, dan terarah. Detail ekspresi brand dan aset Viking final tetap menunggu persetujuan.
- **Logo yang diberikan:** [`src/assets/logo-vessel.webp`](../src/assets/logo-vessel.webp), versi transparan dan teroptimasi dari file JPEG asli yang disimpan di `src/assets/logo-vessel.jpg`. Aturan penggunaan dan varian logo lain: **TBD**.

## 3. Design Tokens

### Warna

| Token | Nilai | Penggunaan yang disarankan |
|---|---|---|
| `--color-obsidian` | `#080A10` | Latar utama dan area paling gelap. |
| `--color-navy` | `#071638` | Panel, kartu, dan lapisan latar sekunder. |
| `--color-blue` | `#1649B8` | Border, indikator aktif, tautan, dan elemen interaktif. |
| `--color-white` | `#F5F5F2` | Teks utama dan permukaan terang yang terbatas. |
| `--color-gold` | `#F2C522` | Aksen brand, penekanan, dan primary action. |
| `--color-steel` | `#68748A` | Teks sekunder, ikon pendamping, dan garis pemisah. |

```css
:root {
  --color-obsidian: #080A10;
  --color-navy: #071638;
  --color-blue: #1649B8;
  --color-white: #F5F5F2;
  --color-gold: #F2C522;
  --color-steel: #68748A;

  --font-heading: "Oxanium", sans-serif;
  --font-body: "Inter", sans-serif;
}
```

Warna interaktif perlu memiliki kontras yang memadai terhadap latar dan teksnya. Gold bukan pengganti warna teks utama jika kontras tidak mencukupi.

### Tipografi

| Peran | Font | Penerapan |
|---|---|---|
| Heading | Oxanium | Judul halaman, heading section, label numerik, dan aksen display. |
| Body | Inter | Paragraf, navigasi, keterangan, tombol, dan konten informatif. |

- Heading dapat menggunakan bobot tebal dan huruf kapital seperlunya; hindari seluruh teks panjang dalam uppercase.
- Body mengutamakan keterbacaan dan panjang baris yang nyaman.
- Oxanium dan Inter dimuat melalui Google Fonts; jika koneksi font eksternal tidak tersedia, gunakan fallback sans-serif.
- Ukuran, bobot final, dan line-height untuk halaman konten: **TBD** untuk dipastikan saat mockup responsif dan pemeriksaan kontras.
- Jika font brand gagal dimuat, gunakan fallback sans-serif yang ditentukan token.

### Bentuk, garis, dan efek

- Gunakan panel gelap dengan batas tipis biru sebagai bahasa visual yang konsisten.
- Glow biru bersifat subtle dan terbatas pada fokus visual atau interaksi; jangan digunakan sebagai efek dekoratif pada semua elemen.
- Aksen gold dipakai selektif untuk CTA utama atau detail penting.
- Radius sudut, ketebalan border, intensitas glow, dan skala spacing: **TBD** untuk disepakati melalui mockup.
- Ornamen Viking dan mascot harus memiliki aset dan izin penggunaan yang terkonfirmasi; jangan menggambar atau mengklaim mascot final tanpa persetujuan.

## 4. Komponen UI

| Komponen | Peran dan aturan desain |
|---|---|
| **Navbar** | Wordmark mengarah ke Home; menampilkan enam tautan sesuai [sitemap](./sitemap.md); halaman aktif terlihat; pada desktop header bersembunyi saat pointer menjauh dan muncul saat pointer mendekati tepi atas. Header tetap terlihat saat scroll berada di paling atas, pada perangkat sentuh, dan saat navigasi keyboard digunakan. |
| **Footer** | Tautan halaman dan informasi ringkas yang membantu navigasi. Detail kontak, alamat, jam, serta media sosial hanya ditampilkan setelah diverifikasi. |
| **Primary button** | Aksi utama pada konteks section; gunakan gold secara selektif dengan teks yang jelas dan state hover/focus/disabled yang terlihat. Tujuan harus jelas. |
| **Secondary button** | Aksi alternatif atau navigasi; gaya outline biru/terang di atas latar gelap, tanpa bersaing dengan primary button. |
| **Section heading** | Heading Oxanium, hirarki semantik, dan opsional aksen garis/border biru. Ornamen tidak boleh mengurangi keterbacaan. |
| **Feature card** | Menyampaikan satu sorotan ringkas di Home; tautkan ke halaman sumber detail dan hindari menyalin seluruh kontennya. |
| **Facility card** | Menyajikan nama, ringkasan, dan media fasilitas yang telah dikonfirmasi; detail lengkap dimiliki halaman Facilities. |
| **Pricing card** | Menampilkan tarif/paket hanya setelah diverifikasi; satuan, cakupan, dan syarat penting harus jelas. Detail lengkap dimiliki halaman Pricing. |
| **Gallery card** | Menampilkan foto/video dengan caption atau teks alternatif yang sesuai; hanya gunakan media yang diizinkan. |
| **Contact information card** | Menampilkan kanal/alamat/jam yang telah dikonfirmasi; CTA eksternal hanya bila URL resmi tersedia. |

## 5. State dan Aksesibilitas

- Tautan dan tombol harus memiliki state hover, keyboard focus, dan active yang dapat dikenali tanpa hanya mengandalkan perubahan warna.
- Header yang tersembunyi harus muncul saat menerima fokus keyboard; animasi mengikuti preferensi `prefers-reduced-motion`.
- Teks dan komponen interaktif harus memiliki kontras memadai terhadap latar.
- Ikon dekoratif disembunyikan dari pembaca layar; ikon informatif diberi nama yang tepat.
- Sediakan teks alternatif untuk media informatif; media dekoratif tidak perlu mengulang informasi.
- Heading mengikuti urutan semantik. Efek glow, ornamen, dan animasi tidak boleh mengganggu navigasi atau keterbacaan.
- Gerakan animasi (jika kelak digunakan), dukungan reduced motion, dan target standar aksesibilitas formal: **TBD**.

## 6. Aturan Penggunaan Konten

- Nama brand yang diketahui: **Vessel Esport Arena**.
- Ringkasan bisnis, harga, fasilitas, kontak, alamat, jam operasional, dan klaim operasional: **TBD** sampai diverifikasi.
- Gunakan placeholder di mockup; jangan menampilkan placeholder seolah konten final.
- Ikuti pembagian sumber konten dalam [sitemap](./sitemap.md): About Us untuk profil, Facilities untuk fasilitas, Pricing untuk tarif, Gallery untuk media, Contact untuk informasi kontak; Home hanya menampilkan sorotan.

## 7. Batas Tahap Desain

Artefak desain menjadi dasar review homepage: design tokens, komponen, wireframe, dan satu referensi visual. Fondasi frontend kini memuat global styling dan navbar responsif; ini belum menjadi implementasi halaman produksi atau mockup high-fidelity seluruh halaman. Responsive layout untuk konten halaman lain tetap perlu dirancang setelah arah homepage disetujui.

## 8. Keputusan yang Masih TBD

- Aturan penggunaan/varian logo Vessel, aset Viking ornaments tambahan, dan mascot lain: **TBD**.
- Skala tipografi, spacing, radius, border, dan intensitas glow final.
- Strategi font lokal atau eksternal jangka panjang; saat ini font dimuat melalui Google Fonts.
- Bahasa website dan microcopy final.
- Perilaku navigasi mobile sudah berupa disclosure menu dengan breakpoint `52rem`; penyesuaian visual final tetap dapat direview.
- Breakpoint dan perilaku responsive untuk layout konten halaman.
- Materi foto/video, hak penggunaan, serta isi konten bisnis.
- Kriteria penerimaan visual dan aksesibilitas final.
