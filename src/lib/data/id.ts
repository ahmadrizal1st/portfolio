import type { Certification, Experience, Project } from "../types";

type ExperienceText = Partial<Pick<Experience, "position" | "company" | "location" | "description" | "achievements" | "skills">>;
type ProjectText = Partial<Pick<Project, "title" | "description" | "longDescription">>;
type CertificationText = Partial<Pick<Certification, "name" | "description" | "skills">>;

const akprind = "Universitas AKPRIND Indonesia";
const jogja = "Yogyakarta, Indonesia";

export const experiencesId: Record<string, ExperienceText> = {
  "b21f0de3-1c34-419d-924e-6ddfe52aec22": {
    description: `Membangun BO Perpus, backoffice yang dipakai perpustakaan digital untuk mengelola koleksi, anggota, dan laporan, sekaligus memimpin tim magang sebagai project manager:

- Operasional Perpustakaan: Pengelolaan anggota dengan impor massal, unggah konten lokal, rekomendasi buku, dan rencana donasi.
- Pelaporan: Laporan bacaan, pengunjung, dan pesanan konten dengan grafik dan ekspor Excel.
- Hak Akses: Izin terpisah untuk melihat, menambah, mengubah, menghapus, mengekspor, dan mengimpor di setiap menu.`,
    achievements: [
      "Memimpin tim magang berisi 5 orang, termasuk saya, sebagai project manager",
      "Membangun backoffice dengan Laravel di database multi-tenant, sehingga tiap perpustakaan hanya mengolah datanya sendiri",
      "Membangun pengelolaan anggota dengan impor massal, unggah konten lokal, serta laporan bacaan dan pesanan",
      "Merancang hak akses per menu untuk tiap kelompok admin",
      "Menutup alur utama dengan feature test dan end-to-end test otomatis",
    ],
  },
  "669369d9-f9be-4acf-80ca-95ef374f2640": {
    description: `Bekerja remote mengerjakan Arsis, platform bagi sekolah dan lembaga untuk mengelola PKL dan magang siswa dari penempatan sampai sertifikat:

- Penempatan: Memasangkan siswa dengan perusahaan, pembimbing, dan penguji, lalu memantau status tiap penempatan.
- Penilaian: Templat penilaian yang fleksibel dengan nilai per tujuan pembelajaran.
- Dokumen: Sertifikat, lembar nilai, dan surat permohonan yang dibuat dari templat milik tiap sekolah.`,
    achievements: [
      "Membangun penempatan siswa dengan papan kanban, penunjukan pembimbing, dan alur status yang jelas",
      "Membangun templat penilaian fleksibel, lembar nilai, dan desainer cetak sertifikat",
      "Menambahkan impor dan ekspor Excel untuk siswa, staf, perusahaan mitra, dan nilai",
      "Memisahkan data tiap lembaga dengan row-level security PostgreSQL",
    ],
  },
  "55a5f0ae-cb5d-40c1-bf87-738af214328e": {
    position: "Asisten Laboratorium - Pemrograman Berbasis Platform",
    description: `Mengajar pengembangan Android native dengan Kotlin di praktikum Pemrograman Berbasis Platform (PBP), dari layout XML klasik sampai Jetpack Compose:

- Dasar Android: Activity, Intent, dan daftar dinamis dengan RecyclerView memakai layout XML.
- UI Modern: Tampilan deklaratif, state, dan navigasi dengan Jetpack Compose.
- Arsitektur Aplikasi: MVVM dengan StateFlow, data lokal dengan Room, dan REST API dengan Retrofit.`,
    achievements: [
      "Mengajarkan dasar Android dengan layout XML, Activity, Intent, dan RecyclerView",
      "Membimbing mahasiswa membangun antarmuka deklaratif dan navigasi dengan Jetpack Compose",
      "Memperkenalkan arsitektur MVVM, CRUD dengan Room, dan integrasi REST API dengan Retrofit",
    ],
  },
  "9f0070e6-b86a-467b-a71e-224a8fabb103": {
    description: "Ikut mengembangkan Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan HRIS berbasis Laravel dan Filament untuk mendukung operasional rumah sakit.",
    achievements: [
      "Ikut mengembangkan modul SIMRS dan HRIS dengan Laravel dan Filament",
      "Membangun komponen UI yang dinamis dan responsif dengan jQuery dan AJAX",
      "Mengintegrasikan REST API dan mengelola beberapa database (MySQL, PostgreSQL, SQLite)",
      "Melakukan debugging, pengujian, dan optimasi query untuk meningkatkan stabilitas dan performa",
    ],
  },
  "1b9907ce-98fe-4566-a0ab-91f009c29d97": {
    position: "Asisten Laboratorium - Sistem Manajemen Basis Data",
    description: `Menyusun dan menyampaikan materi Sistem Manajemen Basis Data dan PostgreSQL untuk mahasiswa:

- Arsitektur Database: Membimbing instalasi, konfigurasi, dan pengelolaan server PostgreSQL serta operasi SQL dasar.
- Pemodelan Data: Memimpin praktik perancangan Entity-Relationship Diagram (ERD) dan normalisasi ke skema relasional.
- Optimasi Query: Melatih mahasiswa menulis query SQL kompleks (join, subquery) dan dasar penyetelan performa.`,
    achievements: [
      "Membimbing instalasi, konfigurasi, dan pengelolaan server PostgreSQL",
      "Melatih mahasiswa dalam pemodelan ERD dan implementasi skema",
      "Mengajarkan penulisan query SQL kompleks dan teknik dasar optimasi query",
      "Mendampingi mahasiswa di praktikum Sistem Manajemen Basis Data",
    ],
  },
  "b6adb68b-40d7-4ca0-8678-d35c61d601df": {
    position: "Asisten Laboratorium - Sistem Operasi",
    description: `Memberikan pelatihan teknis Sistem Operasi dengan fokus pada infrastruktur dan alur deployment modern:

- Container & Virtualisasi: Mengajarkan siklus hidup container Docker dan virtualisasi Ubuntu Linux.
- CI/CD & Version Control: Mengajarkan cara kolaborasi standar industri memakai Git dan GitHub.
- Otomasi Tugas: Membuat latihan menulis skrip Bash untuk mengotomasi pekerjaan rutin di Linux.`,
    achievements: [
      "Memperkenalkan virtualisasi dan dasar Linux lewat Virtual Machine dan Ubuntu",
      "Mengajarkan dasar Docker untuk container dan pengelolaannya",
      "Mengajarkan version control dengan Git dan GitHub untuk kolaborasi",
      "Melatih mahasiswa menulis skrip Bash untuk otomasi tugas",
    ],
  },
  "fb70ed35-7517-44b6-8ce2-d61ccf380cb4": {
    position: "Asisten Laboratorium - Pemrograman Berorientasi Objek",
    description: `Membimbing mahasiswa dalam Pemrograman Berorientasi Objek dengan Java, menghubungkan teori dengan praktik rekayasa perangkat lunak:

- Arsitektur OOP: Mendalami Encapsulation, Inheritance, Polymorphism, dan Abstraction untuk merancang aplikasi modular.
- Kode yang Tangguh: Menekankan penanganan error, struktur data (Collections), dan alur kontrol yang efisien.
- Pendampingan Proyek Akhir: Mendampingi pengembangan aplikasi konsol dari awal sampai selesai, termasuk pemecahan masalah dan keputusan arsitektur.`,
    achievements: [
      "Mengajarkan sintaks dasar Java dan konsep inti OOP",
      "Mendalami empat pilar OOP: Encapsulation, Inheritance, Polymorphism, dan Abstraction",
      "Melatih penggunaan Java Collections dan alur kontrol dalam konteks OOP",
      "Mendampingi proyek akhir yang memadukan konsep OOP",
    ],
  },
  "a1e0e7c4-6720-44ef-88f0-6571c3bd1cb4": {
    position: "Guru Ekstrakurikuler TIK",
    description: `Mengajar ekstrakurikuler TIK untuk siswa usia 14–16 tahun dengan fokus pada keterampilan digital praktis dan kreativitas. Materinya meliputi:

- Microsoft Office (Word, Excel, PowerPoint) untuk tugas sekolah dan produktivitas
- Canva untuk desain grafis dan proyek presentasi
- Scratch untuk mengenalkan logika pemrograman dan pemecahan masalah

Membimbing siswa meningkatkan literasi digital dan menerapkan teknologi dalam kegiatan akademik maupun pribadi.`,
    achievements: [
      "Menyusun dan mengajarkan kurikulum TIK untuk siswa usia 14–16 tahun",
      "Meningkatkan literasi digital siswa lewat Microsoft Office, Canva, dan Scratch",
      "Membuat bahan belajar untuk pemula",
    ],
  },
  "c827b135-420c-4603-b46e-4269af4c3f43": {
    position: "Koordinator Dokumentasi, AKPRIND Sport Week 2025",
    description: "Memimpin desain dan publikasi AKPRIND Sport Week, acara 6 hari (18–23 Juli 2025) dengan 6 cabang olahraga: futsal, catur, tenis meja, bulu tangkis, voli, dan e-sports (Mobile Legends). Dokumentasi lengkap ada di Instagram @akprindsportweek.",
    achievements: [
      "Membuat desain dokumentasi untuk kebutuhan internal dan eksternal",
      "Mengelola konten kreatif untuk media sosial Instagram dan TikTok",
    ],
  },
  "a72d6cd0-2382-45ad-89a8-3f4db40cd01e": {
    position: "Asisten Laboratorium – Pemrograman Terstruktur",
    description: "Mendampingi mahasiswa mempelajari dasar pemrograman Python dengan penekanan pada prinsip pemrograman terstruktur.",
    achievements: [
      "Mendampingi mahasiswa belajar dasar Python dengan prinsip pemrograman terstruktur",
      "Memperkenalkan dan membimbing penulisan clean code agar mudah dibaca dan dirawat",
      "Membantu mahasiswa memahami struktur program, modularisasi, dan praktik yang baik",
      "Memberi bimbingan langsung dan umpan balik untuk membangun dasar yang kuat",
    ],
  },
  "c36bcd6f-4948-473f-aa30-17ebd383af96": {
    position: "Asisten Laboratorium – Struktur Data",
    description: "Mendampingi mahasiswa mengimplementasikan struktur data dasar dan algoritma dengan C++.",
    achievements: [
      "Mendampingi implementasi struktur data dasar (Linked List, Stack, Queue) dengan C++",
      "Membimbing praktikum algoritma sorting, searching, dan filtering",
      "Membantu mahasiswa memahami hubungan algoritma dan struktur data untuk memecahkan masalah",
      "Memberi bimbingan dan umpan balik untuk meningkatkan kemampuan coding",
    ],
  },
  "8b9f3302-3e0e-4f42-84bf-2886d0ebd66d": {
    position: "Asisten Laboratorium – Algoritma Pemrograman",
    description: "Mendampingi mahasiswa mempelajari konsep dasar pemrograman dengan C++ dan flowchart.",
    achievements: [
      "Mendampingi mahasiswa belajar konsep dasar pemrograman dengan C++",
      "Membimbing pembuatan flowchart untuk menggambarkan langkah pemecahan masalah",
      "Mendukung sesi praktik dan memberi umpan balik",
      "Membantu membangun dasar berpikir algoritmik dan pemrograman terstruktur",
    ],
  },
  "38e8608f-1222-4af0-b1ed-bc5ae5608e2b": {
    position: "Sekretaris Umum",
    description: "Mengelola administrasi, notulen rapat, laporan resmi, dan surat-menyurat untuk pengurus inti dan divisi, serta menjaga komunikasi antara anggota dan pihak luar.",
    achievements: [
      "Mengatur rapat dan kegiatan",
      "Mengelola arsip organisasi",
      "Menangani surat-menyurat dan komunikasi",
      "Berkoordinasi dengan anggota dan pihak luar",
    ],
  },
  "312f3447-a1a4-4ea6-ae03-096865ac4536": {
    position: "Penelitian dan Pengembangan",
    description: "Bekerja bersama mahasiswa Informatika dalam riset dan pengembangan pengetahuan TI, serta mengadakan pelatihan untuk kompetisi seperti Gemastik, Program Kreativitas Mahasiswa (PKM), dan PPK Ormawa.",
    achievements: [
      "Berkolaborasi dalam riset dan pengembangan pengetahuan di bidang TI",
      "Mengadakan pelatihan untuk kompetisi seperti Gemastik, PKM, dan PPK Ormawa",
    ],
  },
  "a8b9460d-f336-45d1-b4cb-b4db05180e79": {
    position: "Dokumentasi & Publikasi, PPK Ormawa HUMANIKA",
    company: akprind,
    location: jogja,
    description: `Membuat desain dokumentasi, seperti laporan kegiatan dan proposal, untuk program yang didanai Kementerian Pendidikan.

Mengelola konten Instagram dan TikTok @ppkormawahumanika, termasuk poster, infografis, dan video promosi.`,
    achievements: [
      "Membuat desain dokumentasi untuk kebutuhan internal dan eksternal",
      "Mengelola konten kreatif untuk media sosial Instagram dan TikTok",
    ],
  },
};

export const projectsId: Record<string, ProjectText> = {
  "59b3476b-1bf9-4408-8115-7393900d3c0d": {
    description: "Platform pengelolaan magang untuk sekolah dan lembaga: penempatan, penilaian, dan sertifikat dalam satu tempat.",
    longDescription: `Arsis membantu sekolah dan lembaga menjalankan program PKL dan magang siswa dari awal sampai akhir. Saya mengembangkannya di PT Efea Inovasi Solusi.

**Masalah**
Program magang melibatkan siswa, guru, perusahaan, nilai, dan surat resmi. Arsis menyatukannya, sehingga sekolah langsung tahu siapa yang belum ditempatkan dan nilai mana yang belum masuk.

**Fitur Utama**
- **Penempatan**: Menempatkan siswa ke perusahaan beserta pembimbing dan penguji, lalu memantaunya di tabel atau papan kanban.
- **Penilaian**: Templat fleksibel dengan komponen, skala nilai, dan nilai per tujuan pembelajaran.
- **Dokumen**: Desainer cetak untuk sertifikat dan lembar nilai, serta surat permohonan dari templat Word milik sekolah.
- **Impor dan Ekspor Excel**: Impor massal siswa, staf, dan perusahaan mitra, serta ekspor nilai per siswa.
- **Dashboard**: Progres program berjalan, status penempatan, dan peta perusahaan mitra.

**Sisi Teknis**
Dibangun dengan Laravel 12 dan PostgreSQL. Banyak lembaga memakai satu aplikasi, dan row-level security di database menjaga data tiap lembaga tetap terpisah. Antarmukanya memakai Tabler dan tersedia dalam bahasa Indonesia dan Inggris.`,
  },
  "5007b31f-2345-4e52-9a91-159a885b5ba7": {
    description: "Backoffice multi-tenant tempat perpustakaan digital mengelola buku, anggota, konten lokal, dan laporan.",
    longDescription: `BO Perpus adalah backoffice di balik layanan perpustakaan digital. Saya mengerjakannya saat magang di PT Enam Kubuku Indonesia, memimpin tim magang berisi 5 orang, termasuk saya, sebagai project manager.

**Masalah**
Setiap perpustakaan punya anggota, koleksi, tampilan, dan staf sendiri. BO Perpus membuat tiap perpustakaan mengelola semuanya di satu tempat tanpa bisa melihat data perpustakaan lain.

**Fitur Utama**
- **Anggota**: Pendaftaran, impor massal, status aktif dan kedaluwarsa, serta aktivitas terakhir.
- **Koleksi**: Daftar buku, rekomendasi judul yang belum dimiliki, dan rencana donasi.
- **Konten Lokal**: Unggah dan susun dokumen milik perpustakaan dalam folder.
- **Konten Aplikasi**: Banner, berita, rak digital, dan notifikasi untuk aplikasi perpustakaan.
- **Laporan**: Laporan bacaan, pengunjung, dan pesanan konten dengan grafik dan ekspor.
- **Hak Akses**: Izin terpisah untuk melihat, menambah, mengubah, menghapus, mengekspor, dan mengimpor di setiap menu.

**Sisi Teknis**
Dibangun dengan Laravel 11 di database multi-tenant, dengan Tailwind CSS dan Alpine.js untuk antarmuka. Alur utama diuji dengan feature test PHPUnit dan end-to-end test Playwright.`,
  },
  "46e9abbb-1408-4839-b7c8-fc17cd0deb47": {
    description: "Aplikasi keuangan pribadi full-stack dengan pipeline AI untuk input transaksi (teks, OCR, PDF, suara), failover multi-LLM, dan gamifikasi.",
    longDescription: `Mora adalah platform pengelolaan keuangan pribadi full-stack dengan arsitektur monorepo, dibuat agar mencatat keuangan terasa cerdas, mudah, dan menyenangkan.

**Pipeline AI**
Inti Mora adalah pipeline AI multimodal yang memproses transaksi lewat empat jalur: teks biasa, OCR gambar untuk struk dan faktur, parsing PDF untuk mutasi bank, dan speech-to-text untuk suara. Semua diproses secara asinkron agar aplikasi tetap responsif.

**Failover Multi-LLM**
Lapisan orkestrasi LLM otomatis berpindah di antara enam penyedia: Gemini, Groq, OpenAI, Anthropic, Ollama, dan Mistral. Fitur "bring your own key" membuat tiap pengguna bisa memakai API key sendiri, sehingga biaya dan privasi ada di tangan mereka.

**Analisis Keuangan**
Sistem mengelompokkan transaksi otomatis, melacak pola pengeluaran, dan menampilkan anggaran 50/30/20 dalam grafik cincin SVG buatan sendiri tanpa library grafik.

**Gamifikasi**
Poin XP, streak harian dan mingguan, serta lencana pencapaian mendorong kebiasaan finansial yang baik.

**Arsitektur**
Frontend React + Vite dengan TypeScript, backend Laravel untuk API utama, dan microservice FastAPI untuk pemrosesan AI. PostgreSQL menyimpan data, dan seluruh stack dijalankan dengan Docker.`,
  },
  "5da5484c-f908-432e-9184-565ea9215dec": {
    title: "Sistem Manajemen Organisasi HUMANIKA",
    description: "Platform organisasi full-stack dengan Next.js dan MongoDB, dipakai aktif oleh 50+ anggota untuk menggantikan administrasi manual.",
    longDescription: `HUMANIKA adalah platform digital resmi Himpunan Mahasiswa Informatika Universitas AKPRIND Indonesia, menggantikan alur administrasi manual yang terpencar dengan satu aplikasi web. Dipakai aktif oleh 50+ anggota.

**Masalah**
Sebelumnya pendaftaran anggota memakai formulir kertas dan spreadsheet terpisah, sehingga data tidak konsisten, arsip hilang, dan prosesnya lambat. Website ini memusatkan semua kegiatan organisasi di satu sumber data.

**Fitur Utama**
- **Profil & Divisi**: Halaman dinamis berisi struktur organisasi, visi, misi, dan deskripsi tiap divisi.
- **Pendaftaran Anggota**: Formulir bertahap dengan validasi, deteksi data ganda, dan dashboard admin.
- **Galeri Kegiatan**: Galeri responsif lewat Google Drive API, sehingga admin cukup mengunggah foto dari Drive.
- **Kabar Kegiatan**: Publikasi acara, berita, dan pengumuman dengan rich text.

**Sisi Teknis**
Dibangun dengan Next.js (App Router) untuk server-side rendering dan SEO, TypeScript, Prisma ORM di atas MongoDB, dan Tailwind CSS. Integrasi Google Drive membuat tidak perlu infrastruktur penyimpanan sendiri.`,
  },
  "9f5cb67a-4896-4b7d-aef6-4fc93664efad": {
    description: "Aplikasi mobile penyimpanan file dengan Firebase dan Room, bisa dipakai offline dan tersinkron ke cloud.",
    longDescription: `Keeper App adalah aplikasi Android dengan arsitektur offline-first: file tetap bisa diakses dan dikelola tanpa jaringan, lalu tersinkron ke cloud saat koneksi tersedia.

**Offline-First**
Room Database (di atas SQLite) menjadi penyimpanan lokal. Nama, path, struktur folder, dan status sinkron disimpan di perangkat. Layanan latar belakang menyamakan data lokal dan cloud saat koneksi kembali.

**Cloud & Autentikasi**
Firebase Authentication menangani login (email/password dan Google Sign-In), sedangkan Firebase Cloud Storage menangani unggah dan unduh file.

**Fitur File**
Unggah semua jenis file, susun dalam folder, ganti nama, hapus, dan cari. Gambar, PDF, dan teks bisa dipratinjau langsung.

**Implementasi**
Ditulis native dengan Kotlin memakai pola MVVM dan komponen Android Jetpack. Coroutine menangani operasi asinkron, dan konflik sinkronisasi diselesaikan dengan strategi last-write-wins.`,
  },
  "a006c649-33c9-4180-86d3-52deb8a0abac": {
    description: "Desain aplikasi mobile untuk menjual sampah rumah tangga ke pengepul terdekat. Finalis Lomba UX Design ITCC 2026, Universitas Udayana.",
    longDescription: `Kilonin adalah desain aplikasi mobile yang menghubungkan pemilik sampah daur ulang dengan pengepul dan bank sampah. Saya memimpin tim 3 orang mendesainnya di Figma dengan metode Design Thinking, dari wireframe sampai prototipe high-fidelity. Desain ini menjadi finalis Lomba UX Design di Information Technology Creative Competition (ITCC) 2026 Universitas Udayana.

**Masalah**
Orang yang ingin menjual sampah sering tidak tahu harga wajarnya atau siapa yang akan menjemput, sementara pengepul membuang waktu mencari mereka. Kilonin menyatukan harga, jadwal, dan pembayaran dalam satu aplikasi.

**Layar Utama**
- **Cari dan Harga**: Daftar pengepul beserta rating, diskon, dan harga per kilogram tiap jenis sampah.
- **Penjemputan**: Peta untuk pengepul dan status bertahap untuk penjual, dari jadwal sampai pembayaran.
- **Penimbangan**: Pengepul memasukkan berat tiap barang dan totalnya dihitung sebelum kedua pihak menyelesaikan transaksi.
- **Dompet dan Hadiah**: Saldo untuk tagihan dan transfer e-wallet, hadiah harian, voucher, dan tantangan mingguan.
- **Sisi Mitra**: Layar terpisah untuk aktivitas, pendapatan, katalog, dan pencapaian.

**Gaya Desain**
Ikon dan ilustrasi pixel art, warna dasar hijau terang, dan garis tebal memberi kesan seperti game.`,
  },
  "a7bbeaa2-1c20-4649-a9a9-c58cfcd79f08": {
    description: "Sistem Manajemen Rental Mobil berbasis Java dengan arsitektur MVC untuk melacak kendaraan dan memproses transaksi.",
    longDescription: `Cadira Rental adalah aplikasi desktop Java untuk mendigitalkan operasional usaha rental mobil, dari pelacakan armada sampai transaksi pelanggan.

**Arsitektur MVC**
Model mewakili entitas (kendaraan, pelanggan, transaksi, karyawan), View dibuat dengan Java Swing, dan Controller mengatur logika bisnis.

**Modul Utama**
- **Armada**: Tambah, ubah, dan nonaktifkan kendaraan. Kendaraan otomatis ditandai tidak tersedia selama disewa.
- **Pelanggan**: Data pribadi, riwayat sewa, dan status.
- **Transaksi**: Perjanjian sewa dengan perhitungan biaya otomatis, termasuk denda keterlambatan.
- **Dashboard & Laporan**: Sewa aktif, kendaraan tersedia, keterlambatan, dan pendapatan periode berjalan.

**Database**
MySQL dengan JDBC, prepared statement untuk mencegah SQL injection, dan foreign key untuk menjaga konsistensi data.

**Antarmuka**
Java Swing dan JavaFX dengan tab navigasi, dialog input, tabel daftar, dan indikator status kendaraan.`,
  },
  "883f52ac-65dd-4011-84ff-19e246e50cf2": {
    description: "Website resmi Cengkrem: sistem informasi berisi artikel, etalase produk, galeri, dan kontak.",
    longDescription: `Cengkrem adalah website resmi sebuah usaha kreatif lokal, sistem informasi berbasis WordPress yang memberi brand ini kehadiran online tanpa backend khusus.

**Pengelolaan Konten**
WordPress membuat admin non-teknis bisa menerbitkan artikel, memperbarui produk, dan mengelola galeri. Produk dan galeri dibuat sebagai custom post type.

**Halaman & Fitur**
- **Beranda**: Hero, produk unggulan, dan artikel terbaru dengan blok Gutenberg dan tema ringan.
- **Artikel**: Kategori, pencarian, dan filter tag.
- **Etalase Produk**: Katalog dengan gambar, deskripsi, dan tombol tanya.
- **Galeri**: Tata letak masonry dengan lightbox.
- **Kontak**: Formulir Contact Form 7 yang masuk ke email usaha.

**Teknis**
Child theme WordPress dengan template PHP khusus, lazy loading gambar, aset diperkecil, dan cache. Sudah tayang di cengkrem.id.`,
  },
  "fbf28e24-dafd-4f84-94aa-ddac3c4d51ec": {
    description: "Dashboard keuangan untuk Wijaya Kusuma Craft: transaksi, laporan, dan pencatatan keuangan.",
    longDescription: `Sistem keuangan berbasis web untuk usaha kerajinan lokal, menggantikan pembukuan manual dengan data terstruktur yang bisa dipantau kapan saja.

**Latar Belakang**
Pemasukan, pengeluaran, dan persediaan sebelumnya dicatat di buku dan spreadsheet, sehingga sulit membuat laporan akurat atau menelusuri transaksi lama.

**Modul Utama**
- **Buku Transaksi**: Catat pemasukan dan pengeluaran dengan kategori, tanggal, catatan, dan lampiran nota.
- **Laporan Keuangan**: Laba rugi per periode, rincian pengeluaran, dan grafik tren pemasukan yang bisa diekspor.
- **Dashboard**: Pendapatan, pengeluaran, dan laba bersih bulan berjalan.
- **Autentikasi**: Peran admin (akses penuh) dan viewer (hanya baca).

**Teknis**
PHP dengan pola MVC tanpa framework, MySQL dengan skema ternormalisasi, dan JavaScript murni untuk grafik dan validasi formulir.`,
  },
  "5347542c-9d93-4f95-9345-1576939ea12f": {
    description: "Pemendek URL full-stack dengan backend Go dan frontend React, memakai cache Redis untuk redirect cepat yang bisa dilacak.",
    longDescription: `TrimUrl adalah aplikasi pemendek URL full-stack dengan kode kustom, masa berlaku, tag, dan analitik redirect.

**Backend (Go)**
Kode pendek dicari dulu di Redis, lalu ke PostgreSQL hanya jika tidak ada di cache, sehingga redirect tetap cepat saat beban tinggi.

**Fitur Utama**
- **Kode Kustom**: Pengguna bisa membuat kode sendiri atau dibuatkan acak.
- **Masa Berlaku**: Link kedaluwarsa mengembalikan 410 Gone dengan halaman error yang ramah.
- **Tag**: Kelompokkan dan saring link di dashboard.
- **Pelacakan Klik**: Waktu, referrer, dan user-agent tiap redirect dirangkum per link.

**Frontend (React + TypeScript + Vite)**
Dashboard ringkas untuk membuat, mengelola, dan menganalisis link, dengan optimistic update.

**Infrastruktur**
PostgreSQL untuk data, Redis untuk cache ber-TTL, dan Docker Compose untuk menjalankan seluruh stack dengan satu perintah.`,
  },
  "39c74677-1b91-4d39-881f-90f9b1b0640d": {
    description: "Sistem pengelolaan budidaya ikan dengan Laravel dan Docker: operasional dan keuangan dalam satu panel admin.",
    longDescription: `Aquafin adalah sistem informasi web untuk mengelola budidaya ikan, menggabungkan pencatatan budidaya dan keuangan dalam satu platform.

**Latar Belakang**
Budidaya ikan perlu memantau siklus kolam, jadwal pakan, hasil panen, pembelian, dan penjualan sekaligus. Aquafin menggantikan spreadsheet yang terpisah-pisah.

**Panel Admin (Filament)**
- **Budidaya**: Jenis ikan, jumlah tebar, jadwal pakan, catatan kualitas air, dan perkiraan panen.
- **Panen**: Volume dan berat per siklus, dengan rasio hasil terhadap tebar dihitung otomatis.
- **Keuangan**: Pemasukan dan biaya yang terhubung ke siklus, sehingga untung rugi per siklus terlihat.
- **Widget Dashboard**: Kolam aktif, panen mendatang, grafik bulanan, dan peringatan stok.

**Teknis**
Laravel dengan pola repository dan service, MySQL dengan foreign key, dan Docker: satu perintah docker-compose up menjalankan aplikasi, MySQL, dan Redis.`,
  },
  "6c96659d-2ea0-4a33-a96f-a014fd9b34d9": {
    description: "n8n dalam Docker dengan integrasi Ngrok untuk membuka webhook ke publik secara instan, mendukung domain kustom.",
    longDescription: `Tun8n adalah setup Docker Compose untuk developer: membuka n8n yang berjalan lokal ke internet agar webhook bisa diuji tanpa deploy ke server.

**Masalah**
Menguji alur n8n berbasis webhook butuh URL publik. Menyiapkan VPS, DNS, dan SSL hanya untuk tes terlalu merepotkan.

**Solusi**
n8n dan container Ngrok sudah dikonfigurasi dalam satu stack. Saat dijalankan, tunnel aman langsung memberi URL HTTPS publik.

**Kemampuan**
- **URL Publik Instan**: Setiap docker-compose up menghasilkan endpoint HTTPS.
- **Domain Kustom**: Untuk akun Ngrok berbayar, diatur lewat environment variable.
- **Konfigurasi .env**: Token Ngrok, domain, dan kredensial n8n di satu file.
- **Data Persisten**: Workflow dan riwayat eksekusi tetap ada setelah restart.

**Cocok Untuk**
Developer yang menguji automasi dengan Stripe, GitHub, atau webhook Slack secara end-to-end di lokal.`,
  },
  "0e646b37-a7ab-4458-ba87-7049b4847cff": {
    description: "API pemendek URL sederhana dengan Golang, PostgreSQL, dan Redis.",
    longDescription: `REST API pemendek URL dengan Golang, dibuat sebagai layanan backend yang rapi untuk menunjukkan pengembangan API Go, desain database, dan strategi cache.

**Desain API**
- POST /shorten menerima URL panjang, memvalidasi, membuat kode unik, dan mengembalikan URL pendek.
- GET /{code} mengarahkan ke URL asli dengan HTTP 301.
- GET /stats/{code} mengembalikan waktu dibuat, URL asli, dan jumlah redirect.

**Performa**
Redis menjadi read-through cache di depan PostgreSQL, sehingga database hanya diakses saat cache kosong.

**Data**
PostgreSQL menyimpan kode (terindeks), URL asli, waktu dibuat, dan jumlah redirect dengan increment atomik.

**Kualitas Kode**
Mengikuti konvensi Go, dependency berbasis interface agar mudah diuji, penanganan error yang benar, dan docker-compose.yml untuk menjalankan dependensi secara lokal.`,
  },
  "0e81adb3-c021-48ef-8d64-137acb8d0dba": {
    description: "Platform showcase, portfolio, dan marketplace templat untuk Nitisaka Studio dengan Astro Island Architecture, Supabase, dan Cloudflare R2.",
    longDescription: `Platform web terpusat untuk Nitisaka Studio yang menggabungkan showcase karya klien, portfolio studio, dan marketplace templat.

**Domain & Arsitektur**
nitisakastudio.com untuk landing page (React + Vite), app.nitisakastudio.com untuk aplikasi utama (Astro), dan cdn.nitisakastudio.com untuk aset di Cloudflare R2.

**Astro Island Architecture**
Halaman penting untuk SEO dibuat statis, bagian dinamis dirender di server, dan komponen interaktif memakai React Island hanya di tempat yang perlu.

**Bagian Utama**
- **Galeri Referensi**: Karya klien dengan paginasi dan filter, gambar dikompres di browser sebelum diunggah.
- **Portfolio**: Halaman detail proyek dibuat saat build dari data Supabase lewat Drizzle ORM.
- **Toko Templat**: Templat WordPress, Astro, dan Next.js. Templat premium lewat pembayaran Midtrans / Lemon Squeezy (Fase 2).
- **Panel Admin**: Dashboard terlindungi di /admin dengan URL unggah R2 yang dibuat di server.

**Autentikasi & Keamanan**
Supabase Auth dengan sesi di cookie HTTP-only, middleware Astro menjaga rute /admin/*, dan Row Level Security di database.

**Tech Stack**
Astro v5, React v19, TypeScript, Supabase, Drizzle ORM, Cloudflare R2 + CDN, dan Vercel.`,
  },
  "e9007c7c-9fda-4e7d-8228-f920ccec7dda": {
    description: "Aplikasi multi-tenant untuk tempat servis HP dan komputer: order, sparepart, pembayaran, dan link status untuk pelanggan.",
    longDescription: `Niagan adalah platform software usaha milik saya sendiri, dengan aplikasi terpisah untuk tiap jenis usaha. Niagan Servis, untuk tempat servis HP dan komputer, adalah aplikasi pertama yang saya bangun.

**Masalah**
Tempat servis harus mengingat barang siapa yang terlambat, sparepart apa yang kurang, dan siapa yang belum bayar. Niagan Servis menampilkan semuanya di layar pertama, untuk pemilik maupun teknisi.

**Fitur Utama**
- **Order**: Data perangkat, foto kondisi, dan tahapan yang jelas dari diterima sampai diambil, termasuk klaim garansi.
- **Link Status Pelanggan**: Pelanggan memantau servis dan menyetujui biaya lewat link atau kode QR, tanpa akun.
- **Sparepart**: Mutasi stok, harga beli, dan sparepart yang dipakai di tiap order.
- **Pembayaran dan Kas**: Uang muka, tagihan belum lunas, nota, dan kas harian.
- **Dasbor dan Laporan**: Satu tampilan untuk kerja harian dan satu untuk bisnis, lengkap dengan laba kotor.
- **Akses Staf**: Peran terpisah untuk pemilik, admin, dan teknisi, login dua langkah untuk pemilik, serta catatan aktivitas.

**Arsitektur**
- **Monorepo**: API, aplikasi web, kontrak, dan paket bersama ada di satu repositori yang dikelola dengan pnpm dan Turborepo.
- **Backend Modular**: API Go dengan chi dan pgx, dibagi menjadi modul servis, stok, kas, dan langganan. Worker terpisah menjalankan tugas harian seperti pengingat langganan.
- **Satu Kontrak API**: Berkas OpenAPI menjelaskan setiap endpoint, lalu Orval mengubahnya menjadi hook TanStack Query bertipe untuk aplikasi web.
- **Layar Bersama**: Layar React menerima data lewat props tanpa tahu asalnya, sehingga bisa dipakai ulang di luar versi cloud.

**Data dan Keamanan**
Banyak usaha memakai satu database PostgreSQL. Row-level security memisahkan datanya, dan API menolak berjalan dengan user database yang bisa melewatinya. PIN perangkat dienkripsi dengan AES-GCM, dan tes backend berjalan di database PostgreSQL asli.

**Status**
Versi untuk servis HP dan komputer hampir selesai. Berikutnya adalah bengkel, laundry, serta servis elektronik dan AC.`,
  },
  "f52505c2-ad66-4f92-a4da-f34c8d2a6ef8": {
    description: "Desain dasbor kasir untuk toko: penjualan hari ini, uang di laci, dan barang yang perlu dibeli lagi.",
    longDescription: `Niagan POS adalah aplikasi kasir di Niagan, platform software usaha milik saya. Ini desain dasbornya untuk desktop, tablet, dan HP. Aplikasinya sendiri belum dibangun. Rencananya memakai fondasi yang sama dengan Niagan Servis: API Go, PostgreSQL, dan komponen React bersama.

**Masalah**
Pemilik toko perlu tahu tiga hal sepanjang hari: bagaimana penjualannya, apakah uang kasnya cocok, dan barang apa yang hampir habis.

**Di Layar Utama**
- **Penjualan Hari Ini**: Transaksi per jam, dibandingkan dengan hari yang sama biasanya.
- **Uang di Laci**: Jumlah yang seharusnya ada saat kas ditutup.
- **Daftar Belanja**: Barang yang perlu dibeli untuk 7 hari ke depan menurut sisa stok dan penjualan harian, beserta modalnya.
- **Laba Kotor**: Penjualan dikurangi diskon, retur, dan harga beli.

**Pendekatan Desain**
Semua aplikasi Niagan memakai komponen dan tata letak yang sama. Tiap aplikasi punya warna, ikon, dan informasi yang sesuai dengan usahanya.`,
  },
  "8a812d9d-5c93-4e5e-ae5d-3821cbb28199": {
    description: "Desain dasbor untuk kos dan penginapan: kamar, penghuni, pesanan, dan tagihan.",
    longDescription: `Niagan Sewa adalah aplikasi sewa di Niagan, platform software usaha milik saya. Ini desain dasbornya untuk desktop, tablet, dan HP. Aplikasinya sendiri belum dibangun. Rencananya memakai fondasi yang sama dengan Niagan Servis: API Go, PostgreSQL, dan komponen React bersama.

**Satu Aplikasi, Dua Jenis Usaha**
Kos menagih sewa tiap bulan, sedangkan penginapan menjual malam. Keduanya memakai satu aplikasi, tetapi masing-masing dibuka dengan tampilan yang dibutuhkan.

**Kos**
- **Peta Kamar**: Semua kamar per lantai, dengan warna untuk lunas, jatuh tempo, telat, akan keluar, atau kosong.
- **Perlu Ditagih**: Penghuni yang telat beserta kebiasaan bayar dan tunggakannya.
- **Kamar Kosong**: Sewa yang tidak masuk sejak kamar kosong.

**Penginapan**
- **Kalender Unit**: Pesanan per unit, harga per malam, dan jumlah unit yang masih kosong.
- **Tamu Hari Ini**: Siapa yang masuk, keluar, dan belum lunas.

![Dasbor Niagan Sewa untuk penginapan di laptop dan HP](/images/projects/niagan-sewa-penginapan.webp)`,
  },
  "704ddc68-9da8-4c88-a16c-6988ad9d1d7d": {
    description: "Desain dasbor untuk bimbel dan kursus: jadwal kelas, absensi, dan paket siswa.",
    longDescription: `Niagan Kelas adalah aplikasi kelas di Niagan, platform software usaha milik saya. Ini desain dasbornya untuk desktop, tablet, dan HP. Aplikasinya sendiri belum dibangun. Rencananya memakai fondasi yang sama dengan Niagan Servis: API Go, PostgreSQL, dan komponen React bersama.

**Masalah**
Bimbel sering menjual paket dengan jumlah pertemuan tertentu. Kelas yang belum diabsen atau siswa yang paketnya sudah habis mudah terlewat.

**Di Layar Utama**
- **Kelas Hari Ini**: Garis waktu per pengajar dengan jumlah kursi terisi dan penanda jam sekarang.
- **Absensi**: Pengingat saat kelas sudah mulai tetapi siswanya belum diabsen.
- **Waktunya Perpanjang**: Pertemuan terpakai per siswa, sehingga staf bisa mengingatkan sebelum paket habis.
- **Mulai Jarang Datang**: Siswa yang mulai sering tidak hadir.

**Pendekatan Desain**
Di HP, kelas yang sedang berjalan tampil paling atas dengan satu tombol untuk mengisi absensi. Jadwal berikutnya menyusul di bawahnya.`,
  },
  "b83b2849-31df-4479-870f-7ff8556ab939": {
    description: "Aplikasi Android untuk mengelola uang, waktu, dan kesehatan di satu tempat, dengan maskot kapibara dan semua data tersimpan di HP.",
    longDescription: `Capiko adalah aplikasi Android yang menyatukan uang, waktu, dan kesehatan di satu tempat, ditemani kapibara bernama Capy. Ini produk saya sendiri dan masih dalam pengembangan.

**Masalah**
Pengeluaran, tenggat, dan tidur saling memengaruhi, tetapi biasanya dicatat di aplikasi yang berbeda. Capiko menampilkannya berdampingan di satu beranda dengan skor seimbang harian.

**Isi Aplikasi**
- **Rubi (Uang)**: Catat cepat seperti "kopken 22rb", akun, anggaran, tagihan, target tabungan, dan usulan transaksi dari notifikasi bank dan e-wallet.
- **Huko (Waktu)**: Tugas, jadwal, pengingat dokumen administrasi, jurnal, dan timer fokus.
- **Poni (Kesehatan)**: Langkah dan tidur dari Health Connect, air minum, mood, dan pengingat obat.
- **Tanya Capy**: Tanya soal data sendiri atau catat dengan bahasa sehari-hari. Capy hanya mengusulkan, pengguna yang menyetujui.

**Sisi Teknis**
Dibangun dengan Flutter, Riverpod, dan Drift, serta Kotlin untuk fitur Android seperti membaca notifikasi. Tidak ada backend: data disimpan di database terenkripsi di HP, dan backup berupa file terenkripsi yang dipegang pengguna.`,
  },
  "999db92a-4365-4bee-a5a8-2cc112dabe64": {
    description: "Rumah kaca pintar berbasis ESP32 dengan dashboard web langsung: sensor, kontrol iklim dan pH otomatis, serta pengaturan yang mengikuti jenis tanaman.",
    longDescription: `Bertunas adalah rumah kaca pintar yang dibuat tim berisi tiga orang. ESP32 membaca kondisi udara, tanah, dan air, mengendalikan peralatan, lalu mengirim datanya ke dashboard web. Saya membuat dashboard, bridge data, serta pengaturan MQTT dan Firestore. Rekan tim membuat rangkaian dan firmware. Hardware saat ini berjalan sebagai simulasi di Wokwi, belum berupa alat fisik.

**Masalah**
Banyak pengendali rumah kaca menyimpan ambang batas di dalam firmware, sehingga hanya cocok untuk satu tanaman. Di sini operator memilih jeruk, melon, atau stroberi di dashboard, lalu ambang batasnya dikirim ke ESP32 tanpa mengunggah ulang firmware.

**Hardware**
- **Pengendali**: ESP32 DevKitC v4 dengan 18 pin terpakai. Semua sensor analog memakai ADC1 karena ADC2 bentrok dengan Wi-Fi.
- **Udara dan Cahaya**: DHT22 untuk suhu dan kelembaban, serta LDR untuk cahaya.
- **Tanah dan Air**: DS18B20 untuk suhu akar dan HC-SR04 untuk level tandon. Potensiometer menggantikan probe pH, kelembaban tanah, dan EC.
- **Aktuator**: Servo untuk ventilasi atap dan lima relay untuk kipas, grow light, pompa irigasi, serta pompa pH naik dan turun.
- **Tampilan Lokal**: LCD 20x4 I2C, tombol, dan buzzer untuk alarm.

![Rangkaian ESP32 di Wokwi dengan sensor, LCD, servo, buzzer, dan lima relay](/images/projects/bertunas-wokwi.webp)

**Firmware**
Ditulis dengan C++ dan Arduino. Ventilasi membuka sebanding dengan suhu, sedangkan kipas, lampu, dan pompa memakai histeresis agar relay tidak berkedip. pH dikoreksi dengan dosis pendek dan jeda pencampuran, lalu dikunci dengan alarm jika tetap di luar batas. Pompa berhenti saat tandon hampir kosong.

**Arsitektur**
ESP32 dan dashboard berkomunikasi lewat broker MQTT dengan tiga topik: telemetry, config, dan command. Bridge Node.js menyimpan telemetry tiap 15 detik beserta alarm ke Firestore. Dashboard menampilkan data langsung dari MQTT dan memuat riwayat terbaru dari Firestore.

![Arsitektur: ESP32, broker HiveMQ, dashboard React, bridge Node.js, dan Firestore](/images/projects/bertunas-architecture.webp)

**Dashboard Web**
- **Rumah Kaca 3D**: Adegan Three.js dengan sensor dan peralatan yang mengikuti data langsung.
- **Grafik**: Suhu, kelembaban, cahaya, pH, dan kelembaban tanah terhadap batas tanaman aktif.
- **Kendali Jarak Jauh**: Mode otomatis dan manual, sakelar peralatan, sudut ventilasi, dan reset kunci pH.
- **Peringatan**: Tandon rendah, alarm pH, stres akar, dan data yang berhenti masuk.

![Dashboard lengkap dengan rumah kaca 3D, kendali, dan grafik sensor](/images/projects/bertunas-dashboard.webp)

**Status**
Telemetry dari simulasi ESP32 sudah sampai ke dashboard dan Firestore saat diuji. Bagian MQTT di firmware masih diselesaikan. Broker yang dipakai adalah broker uji publik, jadi versi fisiknya perlu broker privat dengan login lebih dulu.`,
  },
};

export const certificationsId: Record<string, CertificationText> = {
  "fb79bf8a-0484-4668-a603-462483b72761": {
    name: "Finalis – Lomba UX Design, ITCC 2026",
    description: "Finalis Lomba UX Design tingkat mahasiswa pada Information Technology Creative Competition (ITCC) 2026, 6–7 November 2026.",
  },
  "94f82caa-29ce-4051-945e-01bb85521f93": {
    name: "Penulis – ICERA 2026",
    description: "Berpartisipasi sebagai penulis di ICERA ke-5 pada 25 Juli 2026 dengan paper \"Performance and Accuracy Evaluation of PostgreSQL-Pgvector and ChromaDB in Docker Containers\".",
  },
  "d467c5e2-b86e-4f29-ae92-442d3d375980": {
    name: "Piagam Penghargaan – Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPK Ormawa) 2024",
    description: "Diberikan atas partisipasi aktif dalam program PPK Ormawa 2024, berkontribusi pada pemberdayaan masyarakat dan pengembangan organisasi.",
  },
  "da0c0fe1-b27b-4111-ac3e-b0c8128a7240": {
    name: "Piagam Penghargaan – Penerima Hibah PPK Ormawa 2024",
    description: "Diberikan atas keberhasilan memperoleh pendanaan hibah PPK Ormawa 2024 lewat proposal pemberdayaan masyarakat.",
  },
};
