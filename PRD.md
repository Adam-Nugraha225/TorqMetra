# TORQMETRA — Product Requirements Document (PRD)

> **Tagline:** The Intelligence Behind Every Vehicle.  
> **Product descriptor:** Global Automotive Intelligence Platform  
> **Product category:** Automotive Technology & Intelligence  
> **Document version:** 0.4 — Technical Alignment Revision  
> **Document status:** Revised Draft — Pending Review  
> **Document language:** Bahasa Indonesia  
> **Last updated:** 16 December 2026

---

## Document Purpose

Dokumen ini merupakan Product Requirements Document (PRD) utama TORQMETRA. PRD menjelaskan visi, sasaran pengguna, ruang lingkup, kebutuhan fungsional, standar kualitas, aturan bisnis, alur penggunaan, prioritas pengembangan, kriteria penerimaan, indikator keberhasilan, serta keputusan produk yang masih terbuka.

PRD ini ditujukan sebagai acuan bersama bagi pemilik produk, desainer, pengembang, tester, kontributor, dan AI coding assistant selama proses perencanaan serta implementasi TORQMETRA.

Dokumen ini merupakan versi konsolidasi dari delapan bagian dokumentasi PRD yang dikembangkan di Notion. Notion dapat memuat pembahasan dan rincian kerja yang lebih mendalam, sedangkan file ini merangkum kebutuhan dan keputusan produk ke dalam satu dokumen yang dapat dibaca langsung dari repository GitHub.

### Cara Membaca dan Menggunakan PRD

- **Requirement berstatus kebutuhan produk:** menjadi acuan perilaku dan kemampuan yang harus disediakan sistem.
- **Target berstatus proposed/initial:** merupakan sasaran perencanaan yang masih harus dibuktikan melalui implementasi dan pengujian.
- **Open Decision:** merupakan topik yang belum diputuskan secara final. Jangan menganggapnya sebagai spesifikasi yang sudah disetujui.
- **Prioritas P0–P3:** menentukan urutan implementasi, bukan menghapus modul dari cakupan jangka panjang.
- **Dokumen teknis lainnya:** menjabarkan bagaimana kebutuhan produk dirancang dan diwujudkan. PRD tidak menggantikan `DESIGN.md`, `TECH_STACK.md`, `ARCHITECTURE.md`, `DATA_MODEL.md`, `SYSTEM_ARCHITECTURE.md`, `API_SPECIFICATION.md`, `AI_SYSTEM_DESIGN.md`, `SECURITY_ARCHITECTURE.md`, `TESTING_STRATEGY.md`, `DEVELOPMENT_GUIDELINES.md`, atau `DEPLOYMENT_OPERATIONS.md`.
- **AI Agent Instructions:** `AGENTS.md` memberikan instruksi operasional kepada AI coding assistant. Dokumen tersebut tidak menggantikan atau mengubah keputusan produk dan teknis yang telah disetujui.

### Document Governance Summary

Perubahan terhadap kebutuhan produk harus dievaluasi dan dicatat. Bila suatu keputusan memengaruhi lebih dari satu bagian, seluruh dokumen terkait harus diperbarui agar tidak terjadi ketidaksesuaian antara PRD, desain, arsitektur, implementasi, dan pengujian.

---

# 1. Product Definition

## 1.1 Product Overview

TORQMETRA adalah **Global Automotive Intelligence Platform** yang menghubungkan informasi kendaraan, pengetahuan otomotif, analisis berbantuan AI, perbandingan kendaraan, simulasi performa, visualisasi 3D, eksplorasi industri otomotif global, serta pengelolaan informasi kendaraan personal dalam satu ekosistem.

TORQMETRA dirancang agar pengguna dapat menemukan kendaraan, memahami teknologi dan spesifikasinya, mengeksplorasi hubungan antar-informasi, serta menggunakan alat analisis dan pembelajaran sesuai kebutuhan.

TORQMETRA bukan sekadar katalog mobil atau situs berita otomotif. Nilai utamanya terletak pada integrasi antara **automotive knowledge, intelligent analysis, interactive experience, dan connected exploration**.

Nama TORQMETRA menggabungkan dua gagasan:

- **TORQ:** torque dan engineering, yang merepresentasikan karakter teknis serta rekayasa otomotif.
- **METRA:** metrics, measurement, dan metrology, yang merepresentasikan pengukuran, data, dan analisis terstruktur.

Kombinasi tersebut menggambarkan platform otomotif yang menghubungkan engineering dengan informasi dan intelligence berbasis data.

## 1.2 Problem Statement

Informasi otomotif tersebar di berbagai sumber dengan tingkat kelengkapan, format, konteks, dan kualitas yang berbeda. Pengguna sering harus berpindah-pindah antara katalog kendaraan, artikel, sumber spesifikasi, alat perbandingan, video, dan materi pembelajaran untuk memperoleh pemahaman yang utuh.

Informasi kendaraan juga dapat berbeda berdasarkan generasi, varian, tahun model, konfigurasi, dan pasar. Tanpa struktur data serta konteks yang jelas, perbandingan atau interpretasi spesifikasi berisiko menyesatkan.

Selain itu, informasi teknis dan alat interaktif sering terpisah dari sumber pengetahuan dasarnya. Pengguna membutuhkan lingkungan yang menghubungkan data kendaraan dengan penjelasan, pembelajaran, analisis, serta pengalaman eksplorasi.

TORQMETRA dibangun untuk mengurangi fragmentasi tersebut melalui platform yang saling terhubung, transparan terhadap sumber informasi, dan dapat dikembangkan secara bertahap.

## 1.3 Vision

Menjadi platform intelligence otomotif global yang membantu pengguna menemukan, memahami, menganalisis, dan mengeksplorasi dunia kendaraan melalui informasi yang terstruktur, teknologi cerdas, serta pengalaman interaktif.

## 1.4 Product Objectives

1. Menyediakan katalog kendaraan roda empat dengan cakupan global dan struktur identitas yang konsisten.
2. Menyajikan informasi kendaraan dan teknis otomotif yang dapat ditelusuri sumbernya.
3. Menghubungkan informasi kendaraan dengan AI, comparison, learning, simulator, 3D, dan fitur pendukung lainnya.
4. Mempermudah pengguna memahami informasi dasar maupun teknis melalui penyajian berlapis.
5. Memberikan pengalaman eksplorasi otomotif yang terintegrasi dan fleksibel.
6. Menyediakan ruang personal untuk menyimpan kendaraan, koleksi, serta aktivitas yang relevan.
7. Membangun fondasi platform yang aman, dapat dipelihara, dan dapat berkembang mengikuti kebutuhan pengguna.

## 1.5 Target Users

### A. Automotive Beginners

Pengguna yang baru mengenal dunia otomotif dan membutuhkan penjelasan sederhana mengenai kendaraan, komponen, teknologi, serta istilah teknis.

### B. Automotive Enthusiasts & Hobbyists

Pengguna yang memiliki minat terhadap kendaraan, spesifikasi, sejarah, performa, modifikasi, motorsport, dan perkembangan industri otomotif.

### C. Automotive Knowledge Seekers

Pengguna yang ingin mempelajari otomotif secara lebih terstruktur, mencari referensi, memahami teknologi kendaraan, atau mengeksplorasi informasi berdasarkan topik tertentu.

### D. Technical & Professional Users

Pengguna yang membutuhkan informasi lebih mendalam untuk kegiatan teknis, edukasi, riset, analisis, atau pekerjaan yang berkaitan dengan otomotif. Kelompok ini merupakan audiens lanjutan; kebutuhan profesional tertentu tetap memerlukan validasi dan sumber yang sesuai.

## 1.6 Value Proposition

1. **Comprehensive Automotive Knowledge:** informasi kendaraan dan pengetahuan otomotif terhubung dalam satu platform.
2. **Intelligent Understanding:** AI membantu pengguna mencari, memahami, dan menganalisis informasi berdasarkan konteks yang tersedia.
3. **Evidence-Based Analysis:** informasi penting memiliki sumber, konteks, satuan, asumsi, atau batasan yang dapat ditelusuri.
4. **Connected Automotive Exploration:** katalog, pembelajaran, perbandingan, simulasi, 3D, eksplorasi global, serta fitur personal saling terhubung.

## 1.7 Product Principles

### Vehicle-Centric Experience

Kendaraan menjadi salah satu pusat hubungan informasi. Halaman kendaraan dapat menghubungkan spesifikasi, AI, comparison, 3D, simulator, maintenance, modification, dan materi pembelajaran apabila data serta fiturnya tersedia.

### Dual Discovery

TORQMETRA mendukung dua jalur penemuan yang saling melengkapi:

- **Vehicle Discovery:** menemukan kendaraan, merek, generasi, varian, dan spesifikasinya.
- **Knowledge Discovery:** menemukan konsep, komponen, teknologi, istilah, topik, serta materi otomotif.

### Flexible Discovery

Pengguna tidak harus mengikuti urutan modul yang kaku. Mereka dapat memulai dari kendaraan, topik, pertanyaan, negara, komponen, atau fitur yang dibutuhkan.

### Layered Information

Informasi disajikan secara bertahap: dasar, detail, dan teknis/lanjutan. Penjelasan dasar menjadi titik awal; detail lebih dalam tersedia ketika relevan atau diminta.

### Evidence-Based Information

Informasi otomotif harus memiliki konteks dan sumber yang relevan. AI tidak boleh mengarang spesifikasi atau mengubah informasi yang belum diverifikasi menjadi fakta.

### Calculation Transparency

Informasi hasil pengukuran, perhitungan, simulasi, dan estimasi harus dibedakan. Input, satuan, metode, asumsi, serta batasan harus dijelaskan sejauh relevan.

### Connected but Clearly Owned Features

Modul dapat saling menggunakan data dan menautkan pengalaman, tetapi setiap modul tetap memiliki tanggung jawab utama yang jelas.

## 1.8 Product Scope — Vehicle Coverage

TORQMETRA berfokus pada **kendaraan roda empat dan kendaraan otomotif ringan yang relevan dengan ruang lingkup produk**.

### Included Scope

- Mobil penumpang: sedan, hatchback, coupe, convertible, wagon, SUV, crossover, MPV, minivan, dan passenger van.
- Sports car, supercar, hypercar, serta kendaraan performa tinggi.
- Pickup konsumen dan kendaraan utility ringan yang relevan, termasuk contoh seperti Mitsubishi Triton, Toyota Hilux, dan Ford Ranger.
- Kendaraan dengan powertrain ICE, MHEV, HEV, PHEV, REEV/EREV, BEV, FCEV, serta teknologi atau bahan bakar alternatif yang relevan.
- Kendaraan klasik, historis, discontinued, limited-production, dan kendaraan produksi khusus.
- Prototype dan experimental vehicles, dengan identitas yang dibedakan dari kendaraan produksi.
- Kendaraan motorsport sebagai domain katalog tersendiri apabila identitas atau spesifikasinya berbeda dari model produksi.

### Excluded Scope

- Sepeda motor.
- Bus dan coach.
- Truk berat dan kendaraan angkutan berat.
- Alat berat, kendaraan industri, pertanian, dan konstruksi.
- Kendaraan militer atau taktis.
- Golf cart dan kendaraan khusus yang tidak relevan dengan cakupan utama.
- Kendaraan operasional khusus seperti konversi polisi, ambulans, atau kendaraan darurat yang sifat utamanya berada di luar katalog kendaraan umum.
- Kendaraan fleet/delivery khusus yang tidak termasuk cakupan produk utama.

Mobil produksi standar tetap dapat masuk katalog meskipun digunakan sebagai taksi, kendaraan perusahaan, atau untuk fungsi komersial tertentu.

### Classification Principles

Klasifikasi kendaraan bersifat multidimensional dan dapat saling tumpang tindih. Body type, segment, intended use, capability, powertrain, energy source, transmission, dan drivetrain merupakan atribut berbeda. Sistem tidak boleh memaksakan satu klasifikasi tunggal ketika kendaraan memang memiliki beberapa karakteristik.

## 1.9 Global Coverage Strategy

TORQMETRA memiliki tujuan cakupan global dan jangka panjang untuk membangun katalog merek serta kendaraan secara luas, termasuk pendekatan alfabetis A–Z. Indonesia menjadi salah satu prioritas awal pengumpulan dan pengembangan data.

Negara asal merek harus dibedakan dari lokasi kantor pusat, pusat riset dan pengembangan, fasilitas produksi/perakitan, serta negara tempat kendaraan dipasarkan. Cakupan global merupakan target pengembangan, bukan klaim bahwa seluruh kendaraan telah tersedia sejak versi awal.

## 1.10 Product Structure

TORQMETRA terdiri dari **12 Product Modules** dan **8 Cross-Platform Capabilities**. Delapan kemampuan lintas platform bukan modul tambahan; semuanya mendukung penggunaan berbagai modul.

### 12 Product Modules

1. Automotive Encyclopedia
2. Automotive AI Intelligence
3. Vehicle Comparison & Intelligence
4. Race & Performance Simulator
5. Interactive 3D Vehicle Experience
6. TORQMETRA WORLD — Global Explorer
7. Maintenance & Ownership Center
8. Modification & Tuning Intelligence
9. Automotive Learning Center
10. User Workspace & Personal Garage
11. Subscription & Access Management
12. Administration & Content Management

### 8 Cross-Platform Capabilities

1. Landing Page & Editorial Content Experience
2. Guided Onboarding
3. Help Center & FAQ
4. Application Tutorials
5. User Feedback System
6. Notification System
7. Localization
8. Global Navigation & Experience

---

# 2. Functional Requirements

## 2.1 General Requirement Rules

Functional Requirements (FR) menjelaskan kemampuan dan perilaku yang harus disediakan TORQMETRA. Setiap FR memiliki ID unik untuk memudahkan penelusuran ke desain, implementasi, dan test cases.

Seluruh fitur harus mengikuti hak akses, aturan bisnis, batasan data, dan NFR yang relevan. Ketersediaan suatu fitur dapat bertahap sesuai prioritas P0–P3.

## 2.2 Module 01 — Automotive Encyclopedia

**Tujuan:** Menjadi sumber utama identitas dan informasi kendaraan TORQMETRA.

- **FR-001 — Automotive Catalog & Identity Hierarchy:** Sistem menyediakan katalog merek, produsen, model, generasi, varian/trim, dan konfigurasi kendaraan dengan relasi yang konsisten. Alias dan identitas historis dikelola tanpa membuat duplikasi entitas.
- **FR-002 — Vehicle Classification & Common Information:** Sistem menyediakan klasifikasi multidimensional serta informasi umum kendaraan yang dikelompokkan ke dalam tujuh kelompok: (1) Vehicle Identity, (2) Vehicle Classification, (3) Vehicle Architecture & Construction, (4) Vehicle Capacity & Configuration, (5) Vehicle Dimensions, (6) Vehicle Weight & Load Capacity, dan (7) Basic Vehicle Configuration. Identitas dapat mencakup brand, model, generation/code, variant/trim, market/country, dan model year. Production year, launch year, serta first registration year harus dibedakan. Atribut khusus seperti ground clearance, approach/departure/breakover angle, wading depth, atau dimensi bak pickup diterapkan hanya bila relevan. Source & Data Verification menjadi metadata pendukung.
- **FR-003 — Detailed Vehicle Specifications:** Sistem menyediakan detail spesifikasi sesuai powertrain dan konfigurasi, termasuk mesin/motor, transmisi, drivetrain, performa, dimensi/chassis, fitur, keselamatan, teknologi, serta informasi pasar/harga apabila tersedia. Data harus membedakan kebutuhan ICE, HEV, PHEV, BEV, FCEV, dan powertrain lain yang relevan. Spesifikasi harus dibedakan menurut tahun, generasi, varian, konfigurasi, dan pasar yang tepat.
- **FR-004 — Source, Verification & Vehicle Media:** Sistem menghubungkan data dengan sumber dan status verifikasi yang relevan serta mendukung galeri media kendaraan. Informasi yang tidak tersedia, belum diverifikasi, atau bertentangan harus ditandai secara jelas.

## 2.3 Module 02 — Automotive AI Intelligence

**Tujuan:** Membantu pengguna menemukan, memahami, dan menganalisis informasi otomotif dengan bantuan AI.

- **FR-005 — Automotive AI Assistant:** Sistem menyediakan asisten otomotif yang menerima pertanyaan bahasa alami, menjelaskan istilah dan konsep, serta membantu pencarian informasi kendaraan. Assistant dapat digunakan dalam konteks halaman atau kendaraan yang relevan.
- **FR-006 — Vehicle & Component Image Recognition:** Sistem mendukung analisis gambar kendaraan dan komponen untuk membantu identifikasi atau penjelasan visual. Hasil harus menyatakan keterbatasan jika gambar atau bukti tidak cukup untuk memastikan identitas.
- **FR-007 — Contextual, Source-Grounded Analysis:** AI menggunakan data dan sumber yang relevan apabila tersedia, menyatakan ketidakpastian, dan tidak mengarang spesifikasi. AI dapat menjelaskan hasil perhitungan/simulasi, tetapi perhitungan deterministik tetap menjadi tanggung jawab calculation engine terkait.

## 2.4 Module 03 — Vehicle Comparison & Intelligence

**Tujuan:** Membantu pengguna membandingkan kendaraan berdasarkan data dan konteks yang tepat.

- **FR-008 — Multi-Vehicle Comparison:** Sistem memungkinkan pengguna memilih dan membandingkan beberapa kendaraan berdasarkan spesifikasi, performa, dimensi, berat, powertrain, fitur, keselamatan, dan kategori relevan lainnya.
- **FR-009 — Data Alignment & Comparison Context:** Sistem menyelaraskan satuan, definisi pengukuran, tahun, generasi, varian, konfigurasi, dan pasar. Data yang tidak tersedia atau tidak sebanding harus ditandai, bukan disimpulkan secara keliru.
- **FR-010 — Comparison Analysis & History:** Sistem menyajikan ringkasan perbedaan dan analisis berdasarkan kriteria yang jelas serta mendukung penyimpanan/akses ulang perbandingan sesuai hak akses. Sistem tidak menetapkan pemenang mutlak tanpa konteks.

## 2.5 Module 04 — Race & Performance Simulator

**Tujuan:** Menyediakan simulasi performa kendaraan berdasarkan model perhitungan dan parameter yang transparan.

- **FR-011 — Simulation Modes & Session Setup:** Sistem menyediakan pilihan mode balapan yang mencakup:
  - **Balanced Class Race:** balapan dengan pengelompokan kelas kendaraan dan aturan keseimbangan yang terstruktur. Kendaraan mengikuti klasifikasi serta ketentuan kelas yang ditentukan sistem.
  - **Custom Race:** balapan dengan pemilihan kendaraan dan konfigurasi yang lebih bebas tanpa kewajiban mengikuti batasan kelas Balanced Class Race.
  
  Kedua mode memungkinkan pengguna mengatur sesi, memilih kendaraan, serta menetapkan parameter yang didukung. Sistem tetap melakukan validasi input dan menjaga konsistensi model simulasi. Jenis simulasi yang tersedia dapat berkembang secara bertahap berdasarkan prioritas pengembangan.
- **FR-012 — Vehicle Selection & Configuration:** Sistem memungkinkan pemilihan kendaraan serta konfigurasi yang diperlukan. Data yang tidak cukup harus ditangani melalui validasi atau asumsi yang dinyatakan.
- **FR-013 — Drag Race Simulation:** Simulasi awal memprioritaskan drag race dua kendaraan dengan standing start dan jarak quarter-mile 402,336 meter pada kondisi standar yang didefinisikan. Driver reaction time tidak termasuk pada baseline awal.
- **FR-014 — Simulation Parameters & Conditions:** Sistem mengelola parameter kendaraan dan kondisi simulasi yang didukung. Input harus divalidasi dan asumsi kondisi harus dapat diketahui.
- **FR-015 — Physics-Based Calculation Engine:** Sistem menghitung hasil menggunakan model fisika dan parameter yang ditetapkan. Hasil harus konsisten terhadap input serta dapat diuji; keterbatasan model harus dijelaskan.
- **FR-016 — Simulation Replay:** Sistem menyediakan replay visual yang dibangun dari output simulasi. Kecepatan playback 0,5x, 1x, 2x, dan 4x tidak boleh mengubah hasil perhitungan.
- **FR-017 — Telemetry & Result Visualization:** Sistem menampilkan hasil dan telemetry relevan seperti kecepatan, jarak, akselerasi, elapsed time, RPM, torsi, tenaga, serta throttle/brake bila sesuai model.
- **FR-018 — Circuit Race Expansion:** Sistem dirancang agar dapat dikembangkan untuk simulasi sirkuit, termasuk karakteristik lintasan, kendaraan, dan parameter tambahan. Ini merupakan pengembangan lanjutan setelah model awal tervalidasi.
- **FR-019 — External Video References:** Sistem dapat menyediakan referensi video eksternal yang relevan sebagai materi tambahan apabila sumber dan hak penggunaannya memungkinkan. Video eksternal bukan replay hasil simulasi TORQMETRA dan tidak boleh disajikan sebagai output simulasi sendiri.

## 2.6 Module 05 — Interactive 3D Vehicle Experience

**Tujuan:** Memberikan pengalaman eksplorasi visual kendaraan dan komponennya.

- **FR-020 — 3D Vehicle Asset Access:** Sistem menyediakan model 3D kendaraan yang tersedia dan menghubungkannya dengan identitas kendaraan yang tepat.
- **FR-021 — 3D Viewer Interaction:** Pengguna dapat memutar, memperbesar, memperkecil, menggeser, dan menggunakan mode tampilan lain yang didukung.
- **FR-022 — Component Hotspots & Annotations:** Sistem menyediakan hotspot atau anotasi untuk menghubungkan area model dengan informasi komponen.
- **FR-023 — Multiple Views & Exploration:** Sistem mendukung sudut pandang, bagian, atau mode eksplorasi tambahan apabila aset tersedia.
- **FR-024 — 3D Information Integration:** Informasi komponen dapat terhubung dengan Encyclopedia, Learning Center, AI, atau modul relevan lainnya.
- **FR-025 — Asset Quality, Rights & Fallback:** Aset harus memperhatikan kualitas, lisensi, dan optimasi. Jika model 3D tidak tersedia atau perangkat tidak mendukung, sistem menyediakan gambar atau tampilan alternatif.

## 2.7 Module 06 — TORQMETRA WORLD — Global Explorer

**Tujuan:** Menjelajahi hubungan geografis dan perkembangan industri otomotif global.

- **FR-026 — Country & Region Exploration:** Sistem menyediakan eksplorasi informasi otomotif berdasarkan negara dan wilayah.
- **FR-027 — Brand & Manufacturer Geography:** Sistem menghubungkan merek/produsen dengan negara asal, kantor pusat, dan informasi geografis lain yang dibedakan secara tepat.
- **FR-028 — R&D, Production & Assembly Facilities:** Sistem dapat menampilkan lokasi riset, produksi, dan perakitan berdasarkan data yang tersedia dan dapat diverifikasi.
- **FR-029 — Automotive Market Information:** Sistem menyediakan informasi pasar dan keberadaan kendaraan/merek di wilayah tertentu jika tersedia.
- **FR-030 — Automotive History & Industry Context:** Sistem menampilkan sejarah, perkembangan, serta konteks industri otomotif global.
- **FR-031 — Industry Data & Statistics:** Sistem dapat menyajikan statistik industri dengan sumber, periode, dan konteks pengukuran yang jelas.
- **FR-032 — Circuit & Motorsport Locations:** Sistem mendukung informasi sirkuit dan lokasi motorsport yang relevan, termasuk hubungan dengan Simulator jika sesuai.
- **FR-033 — Cross-Module Exploration:** Entitas geografis dapat terhubung ke merek, produsen, kendaraan, sirkuit, dan konten terkait tanpa mengambil alih data utama Encyclopedia.

## 2.8 Module 07 — Maintenance & Ownership Center

**Tujuan:** Membantu pengguna memahami dan mengelola informasi perawatan serta kepemilikan kendaraan.

- **FR-034 — Vehicle-Specific Maintenance Guidance:** Sistem menyediakan panduan perawatan berdasarkan identitas kendaraan dan konteks yang relevan, seperti model, varian, tahun, powertrain, serta penggunaan.
- **FR-035 — Maintenance Schedule & Intervals:** Sistem menampilkan jadwal atau interval perawatan berdasarkan sumber dan asumsi yang tersedia.
- **FR-036 — Inspection & Component Guidance:** Sistem menyediakan informasi pemeriksaan komponen serta panduan perawatan yang relevan.
- **FR-037 — Maintenance History Records:** Pengguna dapat mencatat dan mengakses kembali aktivitas perawatan sesuai hak akses.
- **FR-038 — Maintenance Reminders:** Sistem mendukung pengingat berdasarkan jadwal, interval, atau informasi yang diatur pengguna.
- **FR-039 — Ownership Information & Cost Tracking:** Sistem dapat mendukung catatan kepemilikan, jarak tempuh, biaya, dan informasi penggunaan apabila diaktifkan.
- **FR-040 — Source & Guidance Limitations:** Rekomendasi harus memiliki konteks dan sumber yang sesuai. Informasi aplikasi bukan pengganti inspeksi atau diagnosis teknisi profesional.

## 2.9 Module 08 — Modification & Tuning Intelligence

**Tujuan:** Membantu pengguna memahami, merencanakan, dan mengelola modifikasi kendaraan.

- **FR-041 — Modification Categories:** Sistem menyediakan kategori modifikasi seperti engine/performance, intake/exhaust, suspension, brakes, wheels/tires, exterior, interior, dan kategori relevan lainnya.
- **FR-042 — Parts & Component Information:** Sistem menampilkan informasi komponen atau produk aftermarket yang relevan apabila data tersedia.
- **FR-043 — Vehicle Compatibility:** Sistem membantu mengevaluasi kompatibilitas komponen berdasarkan kendaraan, generasi, varian, konfigurasi, dan persyaratan teknis.
- **FR-044 — Technical & Performance Impact:** Sistem menjelaskan dampak teknis atau performa yang diketahui, termasuk batasan serta potensi kompromi.
- **FR-045 — Modification Configuration:** Pengguna dapat menyusun konfigurasi atau build modifikasi untuk kendaraan.
- **FR-046 — Modification Comparison & Estimation:** Sistem dapat mendukung perbandingan konfigurasi dan estimasi dampak berdasarkan data/metode yang tersedia. Estimasi harus dibedakan dari hasil pengukuran.
- **FR-047 — Safety, Reliability & Regulatory Considerations:** Sistem menyampaikan risiko keselamatan, keandalan, atau pertimbangan regulasi apabila informasi relevan tersedia.
- **FR-048 — Saved Builds & Garage Integration:** Konfigurasi dapat disimpan dan dihubungkan dengan Personal Garage. Modifikasi tidak menciptakan identitas baru untuk kendaraan produksi standar.

## 2.10 Module 09 — Automotive Learning Center

**Tujuan:** Menyediakan pembelajaran otomotif dari tingkat pemula hingga lanjutan.

- **FR-049 — Learning Categories & Curriculum:** Sistem mengelompokkan topik seperti dasar otomotif, klasifikasi, ICE, EV/hybrid, powertrain, transmisi, drivetrain, chassis, suspension, steering, braking, electronics, vehicle dynamics, aerodynamics, engineering, manufacturing, safety, maintenance, tuning, motorsport, sejarah, dan industri.
- **FR-050 — Learning Content & Materials:** Sistem menyediakan artikel, penjelasan konsep, terminologi, gambar, diagram, media, referensi, serta tautan ke kendaraan atau komponen terkait sesuai ketersediaan dan hak penggunaan.
- **FR-051 — Learning Levels:** Materi dapat dikelompokkan menjadi Beginner, Intermediate, dan Advanced sebagai panduan tingkat kedalaman, bukan sertifikasi kompetensi.
- **FR-052 — Automotive Glossary:** Sistem menyediakan istilah, definisi, padanan Bahasa Indonesia/Inggris, konteks, pencarian, dan hubungan ke materi terkait.
- **FR-053 — Interactive Learning & Visual Explanation:** Sistem dapat menyediakan diagram interaktif, alur sistem, anotasi, integrasi 3D, atau contoh simulator apabila tersedia.
- **FR-054 — Learning Search & Discovery:** Pengguna dapat menemukan materi melalui pencarian serta filter kategori, tingkat, format, atau topik terkait.
- **FR-055 — Learning Progress & Bookmarks:** Pengguna terautentikasi dapat menyimpan materi, menandai progres, melihat riwayat, dan melanjutkan pembelajaran. Progres bukan sertifikasi.
- **FR-056 — Learning Content Management:** Materi, kategori, level, media, referensi, status review, dan publikasi dikelola melalui fasilitas administrasi.

## 2.11 Module 10 — User Workspace & Personal Garage

**Tujuan:** Menjadi ruang personal untuk mengelola kendaraan, koleksi, preferensi, dan aktivitas pengguna.

- **FR-057 — User Profile & Preferences:** Pengguna dapat mengelola informasi profil yang diizinkan, preferensi bahasa/tampilan, notifikasi, serta pengaturan privasi yang tersedia.
- **FR-058 — Personal Garage & Vehicle Collection:** Pengguna dapat menambahkan kendaraan dari Encyclopedia, melihat koleksi, mengelompokkan, memberi label/catatan, dan menghapus kendaraan dari garasi.
- **FR-059 — Vehicle Ownership Information:** Pengguna dapat membedakan kendaraan favorit, diinginkan, digunakan, atau dimiliki serta mencatat informasi personal seperti tahun pembelian dan jarak tempuh jika diperlukan. Catatan bukan bukti kepemilikan resmi.
- **FR-060 — Saved Vehicles, Bookmarks & Collections:** Pengguna dapat menyimpan kendaraan atau konten, membuat koleksi, mengelola bookmark, dan mengakses kembali informasi.
- **FR-061 — Comparison History:** Pengguna dapat menyimpan dan membuka kembali hasil perbandingan beserta konteks kendaraan yang digunakan.
- **FR-062 — Simulation History:** Pengguna dapat menyimpan ringkasan hasil simulasi, kendaraan, konfigurasi, parameter, asumsi, serta replay jika data masih tersedia. Konteks model perhitungan harus dipertahankan.
- **FR-063 — Modification Builds:** Pengguna dapat menyimpan beberapa konfigurasi modifikasi, komponen terpasang/direncanakan, catatan, dan biaya apabila tersedia.
- **FR-064 — Learning Activity & Progress:** Pengguna dapat mengakses materi tersimpan, riwayat pembelajaran, status progres, dan materi yang perlu dilanjutkan.
- **FR-065 — Personal Activity & History:** Sistem menyediakan riwayat aktivitas relevan dengan pengelompokan per fitur. Retensi dan penghapusan mengikuti kebijakan data.
- **FR-066 — Feedback & Notification Center:** Pengguna dapat melihat notifikasi, status feedback, tanggapan, serta indikator item yang belum dibaca sesuai hak akses.

## 2.12 Module 11 — Subscription & Access Management

**Tujuan:** Mengelola identitas, autentikasi, otorisasi, role, permission, subscription, dan entitlement.

- **FR-067 — Registration:** Sistem mendukung pembuatan akun, validasi informasi, pemeriksaan keunikan identitas, dan verifikasi bila diperlukan.
- **FR-068 — Authentication & Session:** Sistem mendukung login/logout, validasi kredensial, sesi, masa berlaku, pencabutan sesi, serta penanganan aktivitas mencurigakan. MFA dapat dikembangkan kemudian.
- **FR-069 — Account Recovery & Credentials:** Sistem menyediakan pemulihan akun, reset/perubahan password, validasi permintaan, dan notifikasi keamanan yang relevan tanpa membocorkan informasi sensitif.
- **FR-070 — Guest & Registered Access:** Sistem membedakan fitur publik dan fitur yang membutuhkan akun serta mengarahkan pengguna untuk login/registrasi bila diperlukan.
- **FR-071 — Role-Based Access Control:** Sistem mendukung role Guest, Registered User, Administrator, Developer, Tester, dan role tambahan sesuai kebutuhan. Role diberikan berdasarkan tugas serta kewenangan.
- **FR-072 — Permission & Feature Access:** Sistem mengelola izin melihat, membuat, memperbarui, menghapus, atau mengelola sumber daya. Pemeriksaan akses wajib ditegakkan di backend.
- **FR-073 — Subscription Plans & Entitlements:** Sistem disiapkan untuk kategori Free, Premium, dan Internal Access. Role harus dipisahkan dari status subscription dan entitlement.
- **FR-074 — Usage Limits & Quotas:** Sistem mendukung batas penggunaan, misalnya kuota AI, storage, atau aktivitas tertentu. Nilai kuota ditetapkan kemudian dan harus diperiksa di backend.
- **FR-075 — Internal Developer & Tester Access:** Sistem mendukung akses internal sesuai lingkungan dan tugas, tanpa otomatis memberikan kewenangan administrator penuh.
- **FR-076 — Access Administration:** Pihak berwenang dapat mengelola akun, status akses, role, permission, subscription, dan entitlement serta meninjau aktivitas terkait.
- **FR-077 — Account Lifecycle:** Sistem mengelola status akun, verifikasi, penangguhan, penonaktifan, penghapusan, dan konsekuensi terhadap sesi serta data.
- **FR-078 — Security Monitoring & Audit:** Sistem mencatat aktivitas autentikasi, perubahan akses, subscription, dan tindakan sensitif agar dapat ditelusuri oleh pihak berwenang.

## 2.13 Module 12 — Administration & Content Management

**Tujuan:** Menyediakan pusat pengelolaan, pemeliharaan, dan tata kelola data serta konten platform.

- **FR-079 — Administration Dashboard:** Menampilkan ringkasan platform, pengguna, data, konten, feedback, dan proses administratif sesuai permission.
- **FR-080 — User Administration:** Mengelola daftar akun, pencarian, detail yang diizinkan, status, role, permission, serta tindakan administratif.
- **FR-081 — Brand & Manufacturer Management:** Mengelola brand, produsen, alias, hubungan antarentitas, negara asal, kantor pusat, status historis, dan potensi duplikasi.
- **FR-082 — Vehicle Data Management:** Mengelola model, generasi, varian, konfigurasi, spesifikasi, klasifikasi, relasi, validasi, koreksi, dan publikasi data kendaraan.
- **FR-083 — Data Source & Verification Management:** Mengelola referensi sumber, URL, kategori, hubungan sumber-data, status verifikasi, tanggal pemeriksaan, konflik informasi, serta proses koreksi.
- **FR-084 — Media & Asset Management:** Mengelola gambar, ilustrasi, diagram, video, aset 3D, metadata, hubungan konten, format, ukuran, sumber, dan lisensi.
- **FR-085 — Editorial & Landing Page Content:** Mengelola artikel, kategori, tag, banner, konten landing page, status draft/review/published/archived, dan jadwal publikasi bila diperlukan.
- **FR-086 — Learning Content Management:** Mengelola materi, kategori, tingkat kesulitan, learning path, glossary, media, referensi, review, dan publikasi materi edukasi.
- **FR-087 — Help, FAQ & Tutorial Management:** Mengelola artikel bantuan, FAQ, panduan penggunaan, tutorial, kategori, hubungan dengan modul, dan status publikasi.
- **FR-088 — Feedback & Report Management:** Mengelola feedback, laporan, kategori, prioritas, status, tanggapan, referensi tiket, dan riwayat penanganan.
- **FR-089 — Notification Management:** Mengelola konten, kategori, target penerima, status pengiriman, serta notifikasi terkait sistem dan aktivitas.
- **FR-090 — Subscription & Access Administration:** Mengelola kategori subscription, entitlement, kuota, konfigurasi akses, status subscription, serta akses internal sesuai kebijakan.
- **FR-091 — Platform Configuration:** Mengelola konfigurasi dinamis yang diizinkan dan feature flags dengan kontrol akses serta audit. Secret dan kredensial infrastruktur tidak boleh dikelola sebagai konfigurasi biasa yang terekspos di dashboard.
- **FR-092 — Audit Log & Administrative Activity:** Mencatat pelaku, waktu, tindakan, dan objek yang terdampak untuk perubahan administratif penting serta menjaga integritas log.
- **FR-093 — Data Quality & Content Governance:** Memantau kelengkapan data, status verifikasi, potensi duplikasi, referensi yang perlu diperbarui, konten usang, dan konsistensi informasi.

## 2.14 Cross-Platform Capabilities

Delapan kemampuan berikut digunakan bersama oleh berbagai modul.

- **FR-094 — Landing Page & Editorial Content Experience:** Menyediakan halaman publik untuk memperkenalkan TORQMETRA, identitas, kemampuan platform, akses modul, hero/carousel bila digunakan, konten editorial, serta tampilan responsif. Landing page dibedakan dari dashboard/workspace pengguna yang login.
- **FR-095 — Guided Onboarding:** Menyediakan pengenalan bertahap terhadap platform dan fitur utama dengan Next, Previous, Skip, penyimpanan status sesuai kebijakan, serta akses untuk melihat panduan kembali bila tersedia.
- **FR-096 — Help Center & FAQ:** Menyediakan pusat bantuan, FAQ, pencarian, kategori, panduan pemecahan masalah, serta hubungan ke fitur terkait. Fokusnya adalah cara menggunakan aplikasi, bukan pendidikan otomotif.
- **FR-097 — Application Tutorials:** Menyediakan tutorial langkah demi langkah dengan teks, gambar, video, atau demonstrasi yang relevan serta dapat diperbarui ketika fitur berubah.
- **FR-098 — User Feedback System:** Memungkinkan guest maupun pengguna terdaftar mengirim bug report, koreksi data, feature request, pertanyaan, atau feedback umum sesuai kebijakan. Sistem memberikan konfirmasi/reference ID dan mendukung penanganan serta tanggapan.
- **FR-099 — Notification System:** Menyediakan notifikasi dalam aplikasi untuk akun, sistem, aktivitas, feedback, maintenance reminder, dan kategori relevan lain. Mendukung status dibaca/belum dibaca serta preferensi pengguna. Kanal eksternal dapat dikembangkan kemudian.
- **FR-100 — Localization:** Mendukung Bahasa Indonesia dan Bahasa Inggris sebagai bahasa awal, termasuk label, navigasi, pesan, format tanggal/angka/waktu, dan konsistensi istilah teknis. Identitas serta kode kendaraan tidak berubah karena bahasa antarmuka.
- **FR-101 — Global Navigation & Experience:** Menyediakan navigasi global yang konsisten, akses ke modul dan halaman utama, navigasi kontekstual, breadcrumb bila relevan, akses workspace/profil saat login, serta penanganan akses berdasarkan autentikasi dan permission.

---

# 3. Non-Functional Requirements

## 3.1 General

Non-Functional Requirements (NFR) menetapkan kualitas dan karakteristik operasional yang berlaku untuk seluruh platform: frontend, backend, database, API, penyimpanan, integrasi, serta infrastruktur.

## 3.2 NFR List

- **NFR-001 — Performance & Response Time:** Halaman, interaksi, API, media, dan proses harus dioptimalkan. Pemuatan gambar, caching, lazy loading, pagination, dan pengelolaan proses berat digunakan sesuai kebutuhan. Target awal Core Web Vitals: LCP ≤ 2,5 detik, INP ≤ 200 ms, CLS ≤ 0,1 pada p75. Target API umum: p95 ≤ 500 ms pada kondisi pengujian terdefinisi. Proses AI, 3D, simulasi, dan layanan eksternal dapat memiliki target waktu terpisah.
- **NFR-002 — Availability & Uptime:** Sistem harus meminimalkan downtime, mendukung monitoring, pemeliharaan terencana, isolasi gangguan, dan pemulihan layanan. Target awal availability bulanan yang diusulkan 99,5%; arah jangka panjang 99,9%. Definisi perhitungan dan pengecualian maintenance perlu ditetapkan.
- **NFR-003 — Scalability:** Sistem harus dapat berkembang mengikuti pertumbuhan pengguna, data, media, dan komputasi. Baseline pengujian awal yang diusulkan adalah minimal 100 concurrent active users pada skenario umum. Angka ini merupakan target uji awal, bukan batas maksimum pengguna.
- **NFR-004 — Reliability & Resilience:** Sistem menangani kesalahan tanpa menjatuhkan seluruh platform, menggunakan timeout, retry yang aman, fallback, dan error handling yang konsisten. Operasi yang sensitif terhadap duplikasi harus memiliki pengendalian yang sesuai.
- **NFR-005 — Security:** Terapkan komunikasi terenkripsi, perlindungan data tersimpan, hashing password yang aman, autentikasi, otorisasi backend, least privilege, validasi input, keamanan upload, rate limiting, pengelolaan dependensi, secret management, logging, serta audit aktivitas penting. Detail implementasi mengikuti `SECURITY_ARCHITECTURE.md`.
- **NFR-006 — Privacy & Data Protection:** Kumpulkan data yang diperlukan saja; batasi akses berdasarkan tujuan dan izin; sediakan mekanisme pembaruan/penghapusan sesuai kebijakan; tetapkan retensi; minimalkan data sensitif dalam log; dan evaluasi privasi pada integrasi eksternal.
- **NFR-007 — Data Integrity & Quality:** Jaga identitas dan relasi kendaraan, satuan, konteks tahun/pasar/varian, sumber, status verifikasi, serta penanganan data kosong dan konflik. Bedakan measured, calculated, simulated, estimated, unknown, unavailable, dan not applicable ketika relevan.
- **NFR-008 — Usability & Accessibility:** Navigasi harus jelas; informasi memiliki hierarki; pengguna pemula dapat memahami fungsi utama; pesan error dan validasi mudah dipahami; elemen interaktif memiliki label/feedback; dan akses keyboard/kontras dipertimbangkan.
- **NFR-009 — Compatibility & Responsiveness:** Mendukung desktop, laptop, tablet, smartphone, serta browser modern yang relevan. Fitur berat harus memperhatikan kemampuan perangkat dan menyediakan fallback yang wajar.
- **NFR-010 — Maintainability & Modularity:** Struktur kode terorganisasi dengan pemisahan tanggung jawab; komponen yang dapat digunakan ulang dikelola konsisten; standar penamaan, dokumentasi, version control, code review, pengujian, dan pengelolaan dependensi diterapkan.
- **NFR-011 — Observability & Monitoring:** Mendukung structured logging, monitoring performa, error, penggunaan sumber daya, kesehatan layanan, dan alert untuk masalah operasional. Log dilindungi dan tidak memuat informasi sensitif yang tidak diperlukan.
- **NFR-012 — Backup & Disaster Recovery:** Data penting memiliki backup yang aman, mekanisme restore, serta pengujian pemulihan berkala. RPO dan RTO belum ditetapkan dan akan ditentukan berdasarkan risiko serta kemampuan infrastruktur.
- **NFR-013 — Interoperability & API Consistency:** API menggunakan standar REST dengan pertukaran data JSON, versioning, dokumentasi OpenAPI, struktur request/response, error handling, validasi, dan kontrol akses yang konsisten. Baseline API menggunakan prefix `/api/v1/`. Detail kontrak dan implementasi mengikuti `API_SPECIFICATION.md`.
- **NFR-014 — Localization & Internationalization:** Struktur aplikasi mendukung Bahasa Indonesia dan Inggris serta penambahan bahasa; format lokal dan istilah teknis dijaga; kode dan identitas kendaraan tetap stabil.
- **NFR-015 — Testability & Quality Assurance:** Mendukung unit, integration, end-to-end, performance/load, dan security testing sesuai kebutuhan. Fitur memiliki test cases, bug tracking, dokumentasi hasil, dan tidak dinyatakan selesai bila kriteria penerimaan penting belum terpenuhi.

## 3.3 Initial Quality Targets

| Area | Target Perencanaan Awal | Status |
|---|---|---|
| LCP | ≤ 2,5 detik pada p75 | Proposed |
| INP | ≤ 200 ms pada p75 | Proposed |
| CLS | ≤ 0,1 pada p75 | Proposed |
| General API latency | p95 ≤ 500 ms pada kondisi uji terdefinisi | Proposed |
| Monthly availability | 99,5% initial target | Proposed |
| Long-term availability | 99,9% | Future target |
| Concurrent active users | Minimal 100 untuk initial load testing | Proposed |

Target di atas bukan jaminan SLA dan harus dievaluasi melalui pengujian dengan kondisi, perangkat, jaringan, beban, serta metode pengukuran yang terdokumentasi. Target dapat disesuaikan setelah tersedia hasil implementasi dan baseline aktual.

---

# 4. Business Rules & Constraints

## 4.1 Business Rules

- **BR-001 — Product Scope & Vehicle Coverage:** Fokus pada kendaraan roda empat dan kendaraan otomotif ringan yang relevan. Sepeda motor, bus, truk berat, alat berat, kendaraan industri/pertanian, militer/taktis, dan kategori di luar cakupan utama tidak termasuk.
- **BR-002 — Global Automotive Coverage:** Cakupan ditujukan untuk pasar global dengan Indonesia sebagai salah satu prioritas awal. Negara asal, headquarters, R&D, produksi/perakitan, dan pasar harus dibedakan.
- **BR-003 — Automotive Data Identity & Hierarchy:** Identitas mengikuti hubungan manufacturer/company, brand/marque, model, generation, variant/trim, dan configuration/specification. Tahun, pasar, dan konfigurasi tidak boleh tercampur.
- **BR-004 — Data Accuracy & Source Traceability:** Informasi harus didukung sumber yang relevan dan dinilai berdasarkan kredibilitas, konteks, serta tanggal. Konflik sumber harus ditinjau.
- **BR-005 — Missing, Unverified & Conflicting Data:** Nilai tidak boleh ditebak. Not available, unknown, not applicable, dan unverified harus dibedakan. Konflik dicatat dan ditinjau.
- **BR-006 — Technical Specification & Measurement Consistency:** Satuan dan definisi teknis harus konsisten. Curb weight, dry weight, GVWR/GVM, payload, towing capacity, dan ukuran lain tidak boleh disamakan. Launch year, model year, production year, serta first registration year dibedakan.
- **BR-007 — Data Classification & Transparency:** Data resmi, pengukuran, perhitungan, simulasi, dan estimasi harus dibedakan serta memiliki konteks yang diperlukan.
- **BR-008 — AI Accuracy & Responsible Information:** AI tidak boleh mengarang spesifikasi/fakta, harus menyatakan keterbatasan, menggunakan konteks/sumber bila tersedia, serta tidak menggantikan calculation engine deterministik.
- **BR-009 — Image Recognition & Media Interpretation:** Hasil analisis visual dapat berupa kemungkinan, bukan verifikasi resmi atau diagnosis tanpa bukti memadai. Penyimpanan dan penggunaan gambar mengikuti privasi serta lisensi.
- **BR-010 — Vehicle Comparison Consistency:** Perbandingan memperhatikan model, generasi, varian, tahun, konfigurasi, pasar, satuan, serta definisi. Kesimpulan harus memiliki kriteria dan tidak membuat “pemenang mutlak” tanpa konteks.
- **BR-011 — Simulation Integrity:** Simulasi merupakan hasil model, bukan pengukuran langsung. Parameter, kondisi, asumsi, dan versi model harus diketahui. Balanced Class Race menerapkan aturan kelas/keseimbangan yang ditentukan sistem, sedangkan Custom Race memungkinkan konfigurasi balapan yang lebih bebas. Kedua mode tetap menggunakan model perhitungan yang tervalidasi. Replay tidak mengubah hasil kalkulasi.
- **BR-012 — User Data & Personal Garage:** Data personal dipisahkan dari data kendaraan utama. Status favorit, diinginkan, digunakan, dan dimiliki dibedakan. Catatan pengguna tidak mengubah spesifikasi standar.
- **BR-013 — User Privacy & Data Ownership:** Akses data personal dibatasi; pengumpulan berdasarkan kebutuhan; pengguna memiliki mekanisme pengelolaan data sesuai kebijakan.
- **BR-014 — Authentication, Role & Permission:** Guest, registered user, administrator, developer, dan tester memiliki hak berbeda. Semua tindakan yang dilindungi diperiksa di backend dengan prinsip least privilege.
- **BR-015 — Subscription & Monetization:** Strategi awal Free-first. Premium disiapkan untuk masa depan; harga, kuota, paket, pembayaran, dan refund belum final. Subscription tidak otomatis memberikan hak administratif.
- **BR-016 — Cross-Module Responsibility:** Encyclopedia mengelola identitas/spesifikasi utama; AI memberi bantuan/analisis; Comparison membandingkan; Simulator menghitung; Learning mengajar otomotif; Help/Tutorial mengajarkan penggunaan aplikasi; Workspace mengelola data personal; Access Management mengelola identitas/hak; Administration mengelola tata kelola.
- **BR-017 — Content & Media Governance:** Konten editorial, edukasi, bantuan, dan data kendaraan dibedakan. Konten/media mengikuti review, atribusi, hak cipta, lisensi, pembaruan, dan pengarsipan.
- **BR-018 — Localization & Technical Terminology:** Bahasa awal Indonesia dan Inggris. Nama/kode resmi kendaraan dipertahankan dan istilah teknis diterjemahkan berdasarkan makna.
- **BR-019 — Platform Consistency & User Experience:** Navigasi dan pola interaksi konsisten; onboarding dapat dilewati; pengguna dapat menemukan fitur tanpa alur kaku; pengalaman menyesuaikan akses serta perangkat.
- **BR-020 — Development Priority & Product Completeness:** Implementasi mengikuti P0–P3. Semua 12 modul tetap menjadi tujuan jangka panjang; prioritas bukan penghapusan scope.

## 4.2 Product & Operational Constraints

- **CON-001 — Scope Limitation:** TORQMETRA bukan direktori semua jenis transportasi atau kendaraan berat; fokusnya sesuai cakupan kendaraan roda empat.
- **CON-002 — Data Availability:** Tidak semua spesifikasi kendaraan tersedia atau dapat diverifikasi. Tingkat kelengkapan berbeda berdasarkan merek, generasi, varian, pasar, dan periode.
- **CON-003 — External Data & Licensing:** Informasi atau media yang tersedia secara publik tidak otomatis boleh disalin atau didistribusikan. Lisensi dan ketentuan penggunaan harus diperiksa.
- **CON-004 — Local AI Runtime & Model Dependency:** Sistem AI menggunakan pendekatan local-first melalui Ollama. TORQMETRA tidak bergantung pada AI API berbayar. Nama, versi, kemampuan, dan konfigurasi model teks serta vision masih harus dievaluasi. Kualitas dan kecepatan AI dipengaruhi kemampuan hardware serta ketersediaan runtime lokal.
- **CON-005 — Simulation Accuracy:** Akurasi dipengaruhi kelengkapan input, parameter, asumsi, serta model. Hasil tidak boleh diklaim sebagai replika sempurna dunia nyata.
- **CON-006 — Device & Browser Capability:** 3D, image recognition, dan simulasi dipengaruhi perangkat, browser, jaringan, serta kapasitas komputasi.
- **CON-007 — Infrastructure & Cost:** Infrastruktur dan layanan pendukung harus mengutamakan software serta layanan gratis atau self-hosted yang telah disetujui. Sistem tidak boleh memiliki ketergantungan wajib pada managed database berbayar, managed storage berbayar, AI API berbayar, paid cloud GPU, paid monitoring service, atau CI runner berbayar. Biaya perangkat keras, listrik, koneksi internet, dan domain dapat tetap diperlukan. Setiap kebutuhan layanan berbayar harus dievaluasi dan mendapat persetujuan terlebih dahulu.
- **CON-008 — Approved Technology Baseline:** Baseline bahasa, framework, database, ORM, AI runtime, storage, infrastruktur, dan teknologi pendukung telah ditetapkan dalam `TECH_STACK.md`. Pengembangan harus mengikuti teknologi yang disetujui. Perubahan atau penambahan teknologi tidak boleh dilakukan secara sepihak dan harus melalui evaluasi serta persetujuan.
- **CON-009 — Monetization Uncertainty:** Model bisnis, harga, paket, payment gateway, refund, dan kebijakan monetisasi belum final.
- **CON-010 — Implementation Phasing:** Fitur tidak harus tersedia dalam satu rilis; implementasi mengikuti prioritas, dependensi, kapasitas, dan pengujian.

---

# 5. User Flows & Use Cases

## 5.1 Actors

- **Guest:** pengunjung tanpa akun; dapat menggunakan halaman dan fitur publik yang diizinkan.
- **Registered User:** pengguna terautentikasi; dapat mengakses fitur personal berdasarkan hak akses.
- **Administrator:** mengelola data, konten, pengguna, dan operasional sesuai permission.
- **Developer & Tester:** pengguna internal dengan akses pengembangan/pengujian sesuai kewenangan, tidak otomatis menjadi administrator.
- **External Services:** layanan AI, sumber data, media/storage, payment provider di masa depan, dan layanan eksternal lain.

## 5.2 Primary User Flows

### UF-001 — Platform Discovery & Landing Page

1. Pengunjung membuka TORQMETRA.
2. Sistem menampilkan identitas, gambaran, kemampuan, dan konten editorial.
3. Pengunjung memilih modul atau fitur.
4. Sistem membuka halaman yang dipilih.
5. Jika autentikasi dibutuhkan, sistem menawarkan login/registrasi.

**Hasil:** pengunjung memahami produk dan dapat menemukan fitur yang relevan.

### UF-002 — Registration, Login & Onboarding

1. Pengguna membuka registrasi atau login.
2. Pengguna memasukkan informasi yang dibutuhkan.
3. Sistem memvalidasi dan, bila diperlukan, memverifikasi akun.
4. Sistem membuat sesi dan memeriksa status serta permission.
5. Pengguna baru melihat onboarding dan dapat melanjutkan atau melewatinya.
6. Sistem mengarahkan pengguna ke halaman yang sesuai.

**Alternatif:** kredensial salah, verifikasi belum selesai, akun ditangguhkan, atau sesi kedaluwarsa harus ditangani secara jelas.

### UF-003 — Vehicle Discovery & Encyclopedia Exploration

1. Pengguna membuka Encyclopedia.
2. Pengguna mencari berdasarkan merek/kendaraan atau menggunakan filter.
3. Sistem menampilkan hasil dan pengguna memilih kendaraan.
4. Sistem menampilkan identitas, spesifikasi, sumber, serta status data.
5. Pengguna dapat membuka AI, comparison, 3D, atau learning yang relevan.

**Alternatif:** kendaraan tidak ditemukan, data tidak lengkap, atau informasi belum diverifikasi harus ditampilkan secara transparan.

### UF-004 — AI Assistance & Image Analysis

1. Pengguna membuka AI Assistant.
2. Pengguna mengirim pertanyaan atau gambar.
3. Sistem memvalidasi input, akses, dan ketersediaan layanan.
4. Sistem memproses permintaan menggunakan konteks/sumber yang tersedia.
5. Sistem menampilkan jawaban, identifikasi, sumber, dan batasan yang relevan.
6. Pengguna dapat melanjutkan percakapan atau membuka informasi terkait.

**Alternatif:** gambar tidak valid, identifikasi tidak pasti, data tidak tersedia, layanan gagal, atau kuota tidak mencukupi ditangani dengan pesan yang sesuai.

### UF-005 — Vehicle Comparison

1. Pengguna membuka Comparison.
2. Pengguna memilih kendaraan.
3. Sistem memvalidasi identitas dan konteks spesifikasi.
4. Sistem mengambil dan menyelaraskan data.
5. Sistem menampilkan tabel serta analisis perbandingan.
6. Pengguna dapat menyimpan hasil sesuai hak akses.

**Alternatif:** kendaraan tidak ditemukan, data hilang, atau konteks tidak sebanding harus ditandai.

### UF-006 — Interactive 3D Experience

1. Pengguna membuka halaman kendaraan yang mendukung 3D.
2. Pengguna membuka 3D Experience.
3. Sistem memuat model.
4. Pengguna memutar, memperbesar, memperkecil, atau memilih hotspot.
5. Sistem menampilkan informasi komponen.

**Alternatif:** aset tidak tersedia atau perangkat tidak mendukung; tampilkan fallback yang sesuai.

### UF-007 — Global Automotive Exploration

1. Pengguna membuka Global Explorer.
2. Pengguna memilih negara/wilayah atau entitas geografis.
3. Sistem menampilkan merek, produsen, fasilitas, pasar, sejarah, atau sirkuit yang relevan.
4. Pengguna membuka entitas terkait atau berpindah ke Encyclopedia/Simulator.

**Hasil:** pengguna memahami informasi otomotif berdasarkan konteks geografis.

### UF-008 — Race & Performance Simulation

1. Pengguna membuka Simulator dan memilih mode balapan: Balanced Class Race atau Custom Race.
2. Untuk Balanced Class Race, sistem menerapkan kelas kendaraan dan aturan keseimbangan yang tersedia. Untuk Custom Race, pengguna dapat memilih kendaraan serta konfigurasi dengan batasan kelas yang lebih bebas.
3. Pengguna memilih jenis simulasi, kendaraan, serta konfigurasi yang diperlukan.
4. Sistem memvalidasi input, kelas, dan parameter sesuai mode yang dipilih.
5. Pengguna menetapkan kondisi yang didukung.
6. Calculation engine menjalankan simulasi.
7. Sistem menampilkan hasil, telemetry, dan replay bila tersedia.
8. Pengguna dapat menyimpan hasil sesuai hak akses.

**Alternatif:** data tidak cukup, kendaraan tidak memenuhi ketentuan kelas, input tidak valid, proses gagal, atau asumsi/estimasi harus dijelaskan.

### UF-009 — Automotive Learning

1. Pengguna membuka Learning Center.
2. Pengguna mencari atau menjelajahi kategori, glossary, atau learning path.
3. Pengguna memilih materi.
4. Sistem menampilkan materi sesuai tingkat dan format.
5. Pengguna mempelajari dan membuka materi terkait.
6. Pengguna terautentikasi dapat menyimpan bookmark/progres.

**Hasil:** pembelajaran otomotif yang terstruktur tetapi fleksibel.

### UF-010 — Personal Garage & Ownership

1. Pengguna login dan membuka Workspace.
2. Pengguna membuka Personal Garage.
3. Pengguna memilih kendaraan dari Encyclopedia.
4. Pengguna menambahkan kendaraan dan menentukan statusnya.
5. Pengguna mengisi catatan personal yang diperlukan.
6. Sistem menyimpan informasi.
7. Pengguna membuka maintenance atau modification terkait.

### UF-011 — Maintenance & Ownership Tracking

1. Pengguna membuka kendaraan dari Garage.
2. Pengguna membuka Maintenance Center.
3. Sistem menampilkan panduan/jadwal yang relevan.
4. Pengguna mencatat pemeriksaan atau perawatan.
5. Sistem menyimpan riwayat dan mengatur reminder bila tersedia.
6. Pengguna dapat meninjau riwayat.

### UF-012 — Modification & Tuning Planning

1. Pengguna memilih kendaraan dan membuka Modification Intelligence.
2. Pengguna memilih kategori/komponen.
3. Sistem menampilkan informasi kompatibilitas serta dampak yang tersedia.
4. Pengguna menyusun konfigurasi modifikasi.
5. Pengguna menyimpan build ke Garage sesuai hak akses.

### UF-013 — Help, Tutorials, Feedback & Notifications

1. Pengguna mencari bantuan atau membuka tutorial.
2. Jika masalah belum terselesaikan, pengguna mengirim feedback/laporan.
3. Sistem memvalidasi dan memberikan reference ID ketika pengiriman berhasil.
4. Administrator meninjau dan menangani laporan.
5. Sistem mengirim notifikasi saat ada tanggapan/perubahan yang relevan.
6. Pengguna membuka Notification Center.

**Alternatif:** guest dapat mengirim feedback sesuai kebijakan; data kontak bersifat opsional bila tidak dibutuhkan.

### UF-014 — Administrative Data & Content Management

1. Administrator login.
2. Sistem memeriksa role dan permission.
3. Administrator membuka dashboard dan memilih area pengelolaan.
4. Administrator membuat, memperbarui, meninjau, atau mengarsipkan data/konten.
5. Sistem memvalidasi data dan relasi.
6. Data melalui review bila diperlukan.
7. Data yang disetujui dipublikasikan dan tindakan penting dicatat.

**Alternatif:** permission tidak cukup, validasi gagal, duplikasi/konflik terdeteksi, atau publikasi belum disetujui.

### UF-015 — Subscription & Access Management

1. Pengguna mencoba mengakses fitur.
2. Sistem memeriksa autentikasi.
3. Sistem memeriksa role dan permission.
4. Sistem memeriksa entitlement/kuota bila berlaku.
5. Jika diizinkan, permintaan dilanjutkan; jika tidak, akses ditolak secara aman dan pengguna diberi informasi yang sesuai.

## 5.3 Cross-Platform Flow Rules

- Navigasi harus kontekstual dan tidak memaksakan urutan modul.
- Guest dan pengguna terautentikasi memperoleh pengalaman sesuai hak akses.
- Onboarding dapat dilewati dan tidak menjadi hambatan.
- Pola navigasi, validasi, feedback, dan error harus konsisten.
- Aktivitas yang memang perlu disimpan mengikuti kebijakan persistence/retention.
- Pengguna mendapat informasi status proses yang jelas.
- Flow utama harus diuji pada perangkat yang didukung dan mengikuti localization.
- Kegagalan harus menyediakan informasi atau langkah pemulihan yang masuk akal.

## 5.4 Flow Validation Principles

Setiap flow/use case harus memiliki tujuan, aktor, kondisi awal, input, langkah utama, jalur alternatif, hasil akhir, dan hubungan ke requirement serta test case. Diagram dan detail interaksi UI akan dikembangkan dalam dokumen desain.

---

# 6. Development Priorities & Planning

## 6.1 Priority Strategy

TORQMETRA dikembangkan bertahap melalui P0–P3. Prioritas menentukan urutan implementasi dan pendalaman, bukan mengurangi cakupan jangka panjang. Modul dapat terus dikembangkan setelah tahap awalnya dirilis.

### P0 — Foundation & Core Platform

**Fokus:** membangun fondasi agar platform dapat berjalan, data dapat dikelola, dan akses aman dapat dikendalikan.

**Product Modules:**
- Module 01 — Automotive Encyclopedia.
- Module 11 — Subscription & Access Management.
- Module 12 — Administration & Content Management.

**Deliverables utama:**
- Fondasi frontend, backend, database, dan API.
- Struktur identitas kendaraan dan katalog awal.
- Data kendaraan dasar dengan sumber/status verifikasi.
- Registrasi, login, sesi, role, permission, dan kontrol akses backend.
- Fondasi akses Free dan akses internal developer/tester.
- Dashboard serta pengelolaan data otomotif dasar.
- Security, logging, error handling, dan testing dasar.
- Deployment awal serta monitoring dasar.

**Cross-platform:** Landing Page dasar dan Global Navigation dasar.

**Expected outcome:** platform awal dapat diakses; katalog awal tersedia; akun, kontrol akses, dan pengelolaan data dasar berfungsi.

### P1 — Core User Experience & Intelligence

**Fokus:** menghadirkan nilai inti bagi pengguna.

**Product Modules:**
- Module 02 — Automotive AI Intelligence.
- Module 03 — Vehicle Comparison & Intelligence.
- Module 09 — Automotive Learning Center.
- Module 10 — User Workspace & Personal Garage.

**Deliverables utama:**
- AI Assistant, pencarian/analisis, serta image recognition awal.
- Jawaban AI yang mempertimbangkan konteks dan sumber.
- Perbandingan kendaraan dengan alignment data.
- Materi pembelajaran, glossary, dan pencarian edukasi.
- Personal Garage, koleksi, bookmark, dan riwayat utama.
- Integrasi antarfitur inti.

**Cross-platform:** Guided Onboarding, Help Center & FAQ, Application Tutorials, User Feedback, Notification, Localization Indonesia/Inggris, editorial yang diperkaya, serta penyempurnaan Global Navigation.

**Expected outcome:** pengguna dapat menemukan, memahami, membandingkan, dan mempelajari kendaraan serta mengelola aktivitas personal.

### P2 — Interactive & Advanced Experience

**Fokus:** memperkuat diferensiasi melalui pengalaman interaktif dan fitur teknis.

**Product Modules:**
- Module 04 — Race & Performance Simulator.
- Module 05 — Interactive 3D Vehicle Experience.
- Module 06 — TORQMETRA WORLD — Global Explorer.
- Module 07 — Maintenance & Ownership Center.
- Module 08 — Modification & Tuning Intelligence.

**Deliverables utama:**
- Drag Race Simulation awal, calculation engine, telemetry, dan replay.
- 3D viewer, kontrol, hotspot, dan anotasi.
- Eksplorasi negara, merek, fasilitas, pasar, industri, serta sirkuit.
- Jadwal dan catatan maintenance/ownership.
- Informasi kompatibilitas, konfigurasi, dan dampak modifikasi.
- Integrasi dengan data kendaraan serta personal workspace.

**Expected outcome:** pengguna dapat mengeksplorasi kendaraan secara lebih interaktif, mensimulasikan performa, dan mengelola informasi teknis kendaraan.

### P3 — Expansion, Optimization & Advanced Intelligence

**Fokus:** memperdalam dan mengoptimalkan kemampuan seluruh modul.

Contoh arah pengembangan:
- AI dan analisis lanjutan.
- Pengayaan data kendaraan global dan cakupan A–Z.
- Perbandingan serta analisis teknis lanjutan.
- Circuit Race dan pengembangan model simulator.
- Telemetry dan visualisasi tambahan.
- Peningkatan kualitas/cakupan aset 3D.
- Informasi industri otomotif global yang lebih mendalam.
- Analisis biaya kepemilikan dan riwayat kendaraan.
- Advanced Modification & Tuning.
- Personalisasi workspace dan pengayaan learning.
- Optimasi performa, kapasitas, keamanan, dan reliability.
- Premium/payment apabila model bisnis telah ditetapkan.

**Expected outcome:** platform lebih matang, kaya informasi, terintegrasi, dan memiliki kemampuan lanjutan yang teruji.

## 6.2 Priority Summary

| Priority | Focus | Modules |
|---|---|---|
| P0 | Foundation & Core Platform | 01, 11, 12 |
| P1 | Core User Experience & Intelligence | 02, 03, 09, 10 |
| P2 | Interactive & Advanced Experience | 04, 05, 06, 07, 08 |
| P3 | Expansion & Optimization | Pendalaman seluruh modul |

P3 bukan modul tambahan. Semua 12 modul tetap termasuk dalam tujuan akhir produk.

## 6.3 Cross-Platform Priority

| Capability | Initial Priority | Direction |
|---|---|---|
| Landing Page & Editorial | P0–P1 | Halaman publik dasar, lalu editorial yang lebih kaya |
| Guided Onboarding | P1 | Pengenalan platform dan fitur utama |
| Help Center & FAQ | P1 | Bantuan penggunaan aplikasi |
| Application Tutorials | P1 | Panduan penggunaan fitur |
| User Feedback | P1 | Pengiriman dan penanganan masukan |
| Notification | P1 | Notifikasi aktivitas dan sistem |
| Localization | P1 | Bahasa Indonesia dan Inggris |
| Global Navigation | P0–P1 | Navigasi dasar, lalu integrasi/pemolesan |

Fondasi teknis kemampuan lintas platform dapat disiapkan lebih awal.

## 6.4 Dependencies & Development Principles

- Encyclopedia harus memiliki identitas dan struktur data sebelum modul lain menggunakannya.
- Access Management menjadi fondasi autentikasi dan permission bagi fitur personal serta administratif.
- Administration mendukung pengelolaan data dan konten berkelanjutan.
- AI membutuhkan data pengetahuan yang relevan serta model lokal melalui Ollama yang dikelola secara aman.
- Comparison membutuhkan spesifikasi konsisten.
- Workspace membutuhkan autentikasi dan integrasi aktivitas dari modul lain.
- Simulator membutuhkan data, parameter, model fisika, dan calculation engine yang dapat diuji.
- 3D membutuhkan aset digital yang tepat dan memiliki hak penggunaan.
- Maintenance/Modification membutuhkan data kendaraan serta referensi teknis.
- Cross-platform features membutuhkan integrasi konten, akun, navigasi, dan notifikasi.

Prinsip pelaksanaan:
1. Foundation before expansion.
2. Coverage first, depth later untuk katalog kendaraan.
3. Incremental implementation; modul dikerjakan per kemampuan/milestone.
4. Dependency-aware development.
5. Validation before expansion.
6. Documentation-driven development.
7. Free-first; fitur inti tidak bergantung pada monetisasi.
8. Continuous improvement berdasarkan testing dan feedback.

## 6.5 Phase Completion Criteria

**P0:** aplikasi dasar berjalan; katalog terstruktur tersedia; akun dan kontrol akses bekerja; administrasi dasar tersedia; landing/navigation awal berfungsi; keamanan, logging, testing, dan deployment awal diterapkan.

**P1:** skenario inti AI dan comparison berfungsi; materi Learning tersedia; Workspace/Personal Garage dapat digunakan; cross-platform P1 tersedia; integrasi dan hak akses diuji.

**P2:** simulator awal dapat diuji; 3D dan Global Explorer berfungsi sesuai data/aset; maintenance serta modification memiliki fungsi utama; batasan dan integrasi terdokumentasi.

**P3:** milestone pengembangan lanjutan memiliki target; peningkatan diuji; optimasi performa/capacity memiliki hasil pengukuran; perubahan memberikan nilai produk dan menjaga integritas sistem.

## 6.6 Timeline Considerations

Tanggal rilis dan durasi fase belum ditetapkan. Timeline harus mempertimbangkan kemampuan tim, detail scope, kompleksitas, kesiapan data/aset, teknologi, integrasi eksternal, testing, serta kapasitas infrastruktur. Tahapan P0–P3 menjadi roadmap utama pengembangan TORQMETRA. Ketika implementasi dimulai, rincian pekerjaan, milestone, sprint, dan bug tracking dapat dikelola melalui GitHub Issues atau GitHub Projects sesuai kebutuhan.

Tidak diperlukan dokumen rencana implementasi terpisah pada tahap ini. Perubahan terhadap urutan fase atau ruang lingkup milestone harus mengikuti proses change management.

---

# 7. Acceptance Criteria & Success Indicators

## 7.1 General Acceptance Criteria

Sebelum fitur atau milestone dinyatakan selesai, kriteria berikut harus dipenuhi sesuai relevansinya:

- **AC-001 — Functional Completeness:** fungsi utama sesuai FR, alur utama berjalan, input/output benar, dan aturan bisnis diterapkan.
- **AC-002 — Data Accuracy & Integrity:** data dan relasi konsisten; sumber/status tersedia; informasi kosong atau belum terverifikasi ditangani; hasil perhitungan mengikuti input/metode.
- **AC-003 — User Experience:** tujuan dan penggunaan fitur dapat dipahami; navigasi/interaksi berjalan; feedback, error, serta validasi jelas; perangkat yang didukung diuji.
- **AC-004 — Security & Authorization:** autentikasi/permission benar; akses tidak sah ditolak; input/file divalidasi; informasi sensitif tidak bocor; pengujian keamanan relevan dilakukan.
- **AC-005 — Performance & Reliability:** target performa relevan terpenuhi; proses utama stabil; error dan kegagalan integrasi ditangani.
- **AC-006 — Testing & Documentation:** test cases tersedia; pengujian sesuai tingkat risiko dilakukan; bug kritis diselesaikan; dokumentasi serta hasil uji diperbarui.

## 7.2 Module-Level Acceptance Criteria

- **AC-007 — Automotive Encyclopedia:** kendaraan dapat ditemukan; identitas dan spesifikasi sesuai konteks; status data dan sumber jelas; struktur relasi konsisten.
- **AC-008 — Automotive AI:** assistant memproses skenario inti; image recognition bekerja untuk input yang didukung; ketidakpastian dinyatakan; tidak mengarang fakta; kegagalan layanan ditangani.
- **AC-009 — Vehicle Comparison:** kendaraan dapat dibandingkan; konteks dan satuan sesuai; data hilang ditandai; analisis tidak menyesatkan; penyimpanan mengikuti akses.
- **AC-010 — Simulator:** simulasi berjalan untuk tipe yang dirilis; input tervalidasi; calculation engine konsisten; telemetry/replay sesuai output; asumsi dan batasan jelas.
- **AC-011 — 3D Experience:** model yang tersedia dapat dimuat dan diinteraksikan; hotspot bekerja; relasi informasi tepat; kegagalan memiliki fallback.
- **AC-012 — Global Explorer:** eksplorasi wilayah berjalan; entitas memiliki konteks geografis tepat; informasi historis/kini dibedakan; sumber dan navigasi terkait tersedia.
- **AC-013 — Maintenance:** panduan sesuai kendaraan; jadwal memiliki dasar; catatan tersimpan; reminder mengikuti pengaturan; bukan pengganti diagnosis profesional.
- **AC-014 — Modification:** kategori dan kompatibilitas ditampilkan; dampak/risiko dijelaskan jika tersedia; konfigurasi tersimpan; identitas kendaraan dasar tidak berubah.
- **AC-015 — Learning Center:** materi dapat ditemukan dan dibaca; glossary berfungsi; referensi tersedia; bookmark/progres berjalan sesuai akses.
- **AC-016 — User Workspace:** profil, koleksi, status kendaraan, riwayat dan integrasi personal berfungsi; data terlindungi.
- **AC-017 — Subscription & Access:** registrasi/login/sesi/pemulihan berjalan; guest dan registered dibedakan; role, permission, entitlement, dan backend enforcement konsisten.
- **AC-018 — Administration:** dashboard dibatasi permission; data/konten/sumber/media dikelola; review dan audit tersedia; tindakan tanpa kewenangan ditolak.

## 7.3 Cross-Platform Acceptance Criteria

- **AC-019 — Landing Page:** identitas dan fungsi produk ditampilkan; navigasi dan konten berfungsi; konten dinamis dapat diperbarui.
- **AC-020 — Onboarding:** onboarding muncul pada konteks sesuai; Next/Previous/Skip bekerja; status ditangani; panduan dapat dibuka kembali bila didukung.
- **AC-021 — Help Center:** artikel dapat ditemukan; kategori dan pencarian berfungsi; konten mencerminkan aplikasi.
- **AC-022 — Tutorials:** langkah sesuai fitur aktual; media berfungsi; tutorial dapat diperbarui.
- **AC-023 — Feedback:** laporan dapat dikirim dan divalidasi; konfirmasi/reference ID diberikan; admin dapat menangani; status/tanggapan dapat disampaikan.
- **AC-024 — Notification:** notifikasi relevan ditampilkan; status baca berfungsi; preferensi dan target sesuai; kegagalan/duplikasi ditangani.
- **AC-025 — Localization:** bahasa Indonesia/Inggris dapat dipilih; antarmuka mengikuti pilihan; istilah dan identitas teknis tidak berubah.
- **AC-026 — Global Navigation:** navigasi utama konsisten; perpindahan halaman bekerja; akses mengikuti status dan permission; responsivitas diuji.

## 7.4 Phase Acceptance

- **P0:** fondasi aplikasi, data, autentikasi, administrasi, landing/navigation dasar, keamanan, testing, dan deployment awal berfungsi.
- **P1:** fitur inti AI, comparison, learning, workspace, dan kemampuan lintas platform utama berjalan serta telah diuji integrasinya.
- **P2:** simulator, 3D, Global Explorer, maintenance, dan modification menyediakan kemampuan utama sesuai scope tahap serta memiliki pengujian dan batasan terdokumentasi.
- **P3:** setiap ekspansi/optimasi memiliki target, hasil evaluasi, dan bukti pengujian yang sesuai.

## 7.5 Product Success Indicators

Keberhasilan tidak hanya dihitung dari jumlah fitur. Indikator berikut digunakan untuk menilai kualitas, manfaat, dan penggunaan platform. Target numerik ditetapkan setelah baseline tersedia.

- **KPI-001 — Automotive Data Coverage & Quality:** jumlah brand/model/generasi/varian; cakupan identitas terverifikasi; kelengkapan spesifikasi; proporsi data bersumber; duplikasi/konflik belum terselesaikan.
- **KPI-002 — User Acquisition & Adoption:** pengguna terdaftar; daily/monthly active users; penyelesaian onboarding; adopsi fitur inti; konversi guest ke registered bila diukur.
- **KPI-003 — Engagement & Retention:** frekuensi penggunaan fitur; pencarian/eksplorasi; aktivitas penyimpanan; sesi; retensi per periode; penggunaan ulang.
- **KPI-004 — AI Performance & User Value:** keberhasilan permintaan; relevansi dan ketepatan berbasis sumber; akurasi image recognition pada dataset uji; feedback kualitas; response time dan error rate.
- **KPI-005 — Comparison Usage & Quality:** jumlah perbandingan; hasil tersimpan; pemuatan data; kelengkapan konteks; feedback mengenai kejelasan hasil.
- **KPI-006 — Simulator & 3D Adoption:** simulasi berhasil; kegagalan dan waktu proses; replay; interaksi 3D; keberhasilan pemuatan aset; feedback pengalaman.
- **KPI-007 — Learning Engagement:** materi diakses/diselesaikan; penggunaan glossary; bookmark; aktivitas melanjutkan pembelajaran; feedback kualitas.
- **KPI-008 — Workspace Adoption:** pengguna Personal Garage; kendaraan/koleksi/bookmark; akses riwayat; penggunaan catatan ownership/maintenance/modification.
- **KPI-009 — Maintenance & Modification Engagement:** catatan maintenance; reminder; konfigurasi build; eksplorasi komponen/kompatibilitas; feedback teknis.
- **KPI-010 — Platform Quality & Reliability:** Core Web Vitals; API latency; availability; error rate; request success; insiden; load test; backup/recovery.
- **KPI-011 — Security & Privacy:** kerentanan yang ditemukan dan belum ditangani; hasil security test; akses tidak sah terdeteksi; kualitas permission; penyelesaian insiden.
- **KPI-012 — User Satisfaction & Feedback:** kepuasan; jumlah dan kategori feedback; waktu penanganan; persentase laporan ditangani; tren permintaan fitur.

## 7.6 Measurement Principles

Metrik harus terukur, relevan, konsisten, dapat ditelusuri, menjaga privasi, dapat ditindaklanjuti, dan dievaluasi sesuai konteks periode serta kondisi pengukuran. Setiap KPI perlu memiliki definisi, sumber data, periode, dan cara perhitungan sebelum dijadikan target resmi.

## 7.7 Release Decision

Keputusan rilis mempertimbangkan kesesuaian FR, AC, hasil testing, bug/risiko, Business Rules, dokumentasi, monitoring, dan batasan yang diketahui. Antarmuka yang selesai dibuat tidak otomatis berarti fitur telah selesai jika perilaku dan kriteria penting belum terpenuhi.

---

# 8. Open Decisions & Document Governance

## 8.1 Open Decisions

Daftar berikut mencatat topik yang masih memerlukan pembahasan, evaluasi, atau keputusan lebih lanjut. Keputusan yang sudah memiliki baseline tetap dapat disempurnakan melalui proses perubahan terkontrol.

- **OD-001 — Vehicle Taxonomy & Classification:** struktur klasifikasi final; hubungan body type, segment, use, capability, powertrain, drivetrain; kategori tumpang tindih; prototype/motorsport; pickup/minivan/utility.
- **OD-002 — Automotive Data Refinement:** baseline entitas dan relasi utama telah disusun dalam `DATA_MODEL.md`. Penyempurnaan lebih lanjut mencakup detail taxonomy, kelengkapan field spesifikasi, pengelompokan atribut, sumber data, serta penanganan kasus khusus dan data yang belum lengkap. Perubahan struktur harus mengikuti change management.
- **OD-003 — Data Sources & Verification:** kredibilitas dan prioritas sumber; workflow verifikasi; konflik; pembaruan; atribusi, lisensi, dan penggunaan eksternal.
- **OD-004 — AI Models, Retrieval & Evaluation:** pemilihan model lokal melalui Ollama, model teks dan vision, versi model, konfigurasi inference, kebutuhan hardware, metode context retrieval, evaluasi akurasi, kualitas bahasa, keamanan, serta batas penggunaan resource.
- **OD-005 — Simulator Physics & Calculation:** formula Drag Race; parameter kendaraan/kondisi; estimasi tenaga/torsi/traksi/hambatan/akselerasi; validasi; Circuit Race; telemetry dan replay.
- **OD-006 — 3D Assets & Media:** format; tingkat detail; sumber/pembuatan aset; lisensi; storage dan optimasi; fallback perangkat.
- **OD-007 — Roles & Permission Matrix:** penetapan permission final untuk Guest, Registered User, Administrator, Developer, Tester, dan role tambahan apabila memang diperlukan. Matriks akses, kewenangan administratif, ownership, entitlement, serta akses internal masih perlu diperinci. Istilah role tambahan yang muncul dalam rancangan teknis tidak dianggap sebagai role resmi sebelum disetujui.
- **OD-008 — Subscription & Monetization:** paket Free/Premium; entitlement; kuota; harga/periode; payment provider; pembatalan/refund.
- **OD-009 — Privacy & Retention:** data personal; retensi; penghapusan akun; gambar/file; penggunaan data untuk analitik/AI; integrasi eksternal.
- **OD-010 — Infrastructure & Deployment Configuration:** baseline sistem operasi, container, reverse proxy, database, storage, AI runtime, backup, dan monitoring telah ditentukan. Detail yang masih terbuka mencakup spesifikasi hardware/server, domain dan DNS, konfigurasi jaringan, kapasitas penyimpanan, lokasi backup, frekuensi serta retensi backup, monitoring operasional, RPO, dan RTO.
- **OD-011 — API Contract Refinement:** baseline REST/JSON, OpenAPI, dan prefix `/api/v1/` telah ditentukan dalam `API_SPECIFICATION.md`. Detail kontrak setiap endpoint, request/response schema, pagination, filtering, authentication/session integration, error handling, serta kompatibilitas API masih dapat disempurnakan.
- **OD-012 — Performance & Operational Targets:** validasi target performa/kapasitas; availability; RPO/RTO; monitoring/alert; optimasi biaya dan sumber daya.

## 8.2 Decision Management

Keputusan penting dicatat dengan:

- Decision ID.
- Topic.
- Context dan alasan keputusan dibutuhkan.
- Options yang dipertimbangkan bila relevan.
- Decision yang ditetapkan.
- Rationale.
- Status.
- Tanggal dibuat/diperbarui.
- Dampak terhadap produk dan dokumen lain.

Status keputusan:

| Status | Arti |
|---|---|
| Open | Belum diputuskan |
| Under Review | Sedang dievaluasi |
| Approved | Telah disetujui |
| Rejected | Tidak dipilih |
| Deferred | Ditunda ke tahap berikutnya |
| Superseded | Digantikan keputusan lebih baru |

Keputusan yang disetujui menjadi acuan sampai ada perubahan resmi.

## 8.3 Documentation Structure

Dokumentasi utama repository TORQMETRA terdiri dari 14 file dengan tanggung jawab sebagai berikut.

### Product & Experience

| Document | Purpose |
|---|---|
| `README.md` | Identitas, gambaran umum, dan informasi awal proyek |
| `PRD.md` | Visi, ruang lingkup, kebutuhan, aturan bisnis, dan persyaratan produk |
| `DESIGN.md` | Identitas visual, UI/UX, design system, layout, dan interaksi |

### Technical Foundation

| Document | Purpose |
|---|---|
| `TECH_STACK.md` | Teknologi dan dependency yang disetujui |
| `ARCHITECTURE.md` | Arsitektur aplikasi dan keputusan arsitektur |
| `DATA_MODEL.md` | Entitas, relasi, dan struktur data/database |
| `SYSTEM_ARCHITECTURE.md` | Struktur sistem, modul, integrasi, dan interaksi komponen |
| `API_SPECIFICATION.md` | Standar dan kontrak komunikasi API |
| `AI_SYSTEM_DESIGN.md` | Arsitektur AI, model lokal, retrieval, dan evaluasi |

### Engineering & Operations

| Document | Purpose |
|---|---|
| `SECURITY_ARCHITECTURE.md` | Persyaratan keamanan aplikasi dan infrastruktur |
| `TESTING_STRATEGY.md` | Strategi pengujian dan quality assurance |
| `DEVELOPMENT_GUIDELINES.md` | Standar coding dan workflow pengembangan |
| `DEPLOYMENT_OPERATIONS.md` | Deployment, operasional, monitoring, backup, dan recovery |

### AI Agent Instructions

| Document | Purpose |
|---|---|
| `AGENTS.md` | Instruksi, batasan, dan workflow bagi AI coding assistant |

Seluruh dokumen saling melengkapi dan tidak boleh memiliki keputusan yang bertentangan.

`README.md` menjadi pintu masuk repository. `PRD.md` menjadi acuan kebutuhan produk. Dokumen teknis menjadi acuan implementasi sesuai tanggung jawabnya, sedangkan `AGENTS.md` mengatur perilaku dan batas kerja AI coding assistant.

`AGENTS.md` tidak menggantikan spesifikasi produk maupun dokumen teknis. Apabila terjadi konflik, keputusan produk dan teknis yang telah disetujui harus menjadi acuan, dan konflik perlu dilaporkan serta diselesaikan melalui change management.

Di Notion, pembahasan dapat disimpan pada beberapa halaman agar proses perencanaan lebih mudah. Repository menyimpan dokumen utama yang telah dikonsolidasikan agar dapat digunakan bersama oleh manusia dan AI coding assistant.

Dokumen tambahan hanya dibuat ketika memiliki kebutuhan dan tanggung jawab yang berbeda serta telah disetujui. Tidak semua rincian implementasi harus menjadi file Markdown baru.

## 8.4 Documentation Consistency

Seluruh dokumen harus menggunakan identitas dan istilah TORQMETRA yang konsisten, mengikuti struktur 12 modules dan 8 cross-platform capabilities, memisahkan keputusan final dari proposal, menghindari duplikasi yang tidak perlu, serta memperbarui referensi ketika kebutuhan berubah.

## 8.5 Version Control

Dokumentasi dan source code dikelola dengan version control. Perubahan dapat ditelusuri; perubahan besar disertai ringkasan; versi diperbarui ketika terjadi perubahan substansial; dan keputusan lama tetap dapat ditelusuri melalui riwayat perubahan.

## 8.6 Requirement Identification & Traceability

Prefix yang digunakan:

| Prefix | Meaning |
|---|---|
| FR | Functional Requirement |
| NFR | Non-Functional Requirement |
| BR | Business Rule |
| CON | Product/Operational Constraint |
| AC | Acceptance Criteria |
| KPI | Success Indicator |
| OD | Open Decision |

ID harus unik dan tidak digunakan ulang untuk requirement yang berbeda. Requirement ditelusuri ke desain, implementasi, dan test cases yang relevan.

## 8.7 Change Management

1. Catat usulan perubahan dan alasan.
2. Evaluasi dampak terhadap scope, modul, dan pengguna.
3. Evaluasi dampak terhadap desain, arsitektur, data, keamanan, dan testing.
4. Tetapkan keputusan dan status persetujuan.
5. Perbarui dokumen yang terdampak.
6. Selaraskan requirement, referensi, implementasi, dan test cases.

Perubahan yang memengaruhi beberapa bagian tidak boleh hanya diperbarui pada satu dokumen.

## 8.8 Governance Principles

- **Clarity:** setiap bagian memiliki tujuan dan mudah dipahami.
- **Consistency:** istilah, identitas, dan struktur produk konsisten.
- **Traceability:** keputusan dan requirement dapat ditelusuri.
- **Separation of Concerns:** setiap dokumen memiliki tanggung jawab yang jelas.
- **Controlled Changes:** perubahan substansial dievaluasi dan dicatat.
- **Approved Decisions:** hanya keputusan berstatus Approved yang diperlakukan sebagai ketentuan final.
- **Implementation Alignment:** implementasi mengikuti requirement yang berlaku atau mencatat perubahan yang disetujui.
- **AI-Assisted Development:** AI coding assistant harus mengikuti dokumentasi proyek dan tidak boleh menganggap asumsi yang belum disetujui sebagai requirement final.

---

# 9. Consolidated Product Summary

TORQMETRA merupakan Global Automotive Intelligence Platform dengan 12 Product Modules dan 8 Cross-Platform Capabilities. Produk berfokus pada kendaraan roda empat, menyajikan data otomotif yang terstruktur dan dapat ditelusuri, serta menghubungkan pengetahuan, AI, comparison, simulation, 3D, global exploration, maintenance, modification, learning, dan personal workspace.

Pengembangan dilakukan melalui P0–P3: fondasi platform, pengalaman inti dan intelligence, pengalaman interaktif/lanjutan, lalu ekspansi dan optimasi. Seluruh modul tetap menjadi tujuan jangka panjang. Kualitas produk dinilai melalui pemenuhan requirement, pengujian, kualitas data, pengalaman pengguna, performa, keamanan, reliability, serta indikator penggunaan dan kepuasan.

**Prinsip utama TORQMETRA:** informasi harus memiliki konteks; data dan estimasi harus dibedakan; AI harus transparan terhadap keterbatasan; hasil simulasi bukan pengukuran nyata; data personal harus dilindungi; dan setiap modul harus memiliki tanggung jawab yang jelas.

---

## Appendix A — Requirement ID Ranges

| Area | Requirement IDs |
|---|---|
| Module 01 — Automotive Encyclopedia | FR-001–FR-004 |
| Module 02 — Automotive AI Intelligence | FR-005–FR-007 |
| Module 03 — Vehicle Comparison & Intelligence | FR-008–FR-010 |
| Module 04 — Race & Performance Simulator | FR-011–FR-019 |
| Module 05 — Interactive 3D Vehicle Experience | FR-020–FR-025 |
| Module 06 — TORQMETRA WORLD — Global Explorer | FR-026–FR-033 |
| Module 07 — Maintenance & Ownership Center | FR-034–FR-040 |
| Module 08 — Modification & Tuning Intelligence | FR-041–FR-048 |
| Module 09 — Automotive Learning Center | FR-049–FR-056 |
| Module 10 — User Workspace & Personal Garage | FR-057–FR-066 |
| Module 11 — Subscription & Access Management | FR-067–FR-078 |
| Module 12 — Administration & Content Management | FR-079–FR-093 |
| Cross-Platform Capabilities | FR-094–FR-101 |

## Appendix B — Document Status Notes

- Dokumen ini merupakan konsolidasi PRD yang sebelumnya dikembangkan dalam delapan bagian di Notion.
- Versi 0.4 merupakan revisi penyelarasan terhadap dokumentasi teknis TORQMETRA yang telah disusun.
- Target angka pada bagian NFR masih berstatus usulan perencanaan dan perlu divalidasi melalui pengujian.
- Baseline teknologi telah ditetapkan dalam `TECH_STACK.md`. Perubahan harus mengikuti proses persetujuan.
- Local AI runtime melalui Ollama telah ditetapkan. Nama dan versi model teks maupun vision belum diputuskan.
- Baseline entitas serta relasi data telah didokumentasikan dalam `DATA_MODEL.md`, dengan penyempurnaan berikutnya mengikuti change management.
- Standar dasar API telah ditetapkan melalui REST/JSON, OpenAPI, dan `/api/v1/`.
- Baseline deployment telah ditetapkan, sedangkan detail hardware, domain, kapasitas, backup, RPO, dan RTO masih memerlukan penetapan.
- Open Decisions tetap terbuka sampai ada keputusan eksplisit yang disetujui.
- Detail taxonomy kendaraan, sumber data, model AI, formula simulator, lisensi aset 3D, matriks role-permission, monetisasi, privacy/retention, dan target operasional masih memerlukan pembahasan sesuai prioritas.
- Penomoran requirement di file konsolidasi menggunakan rentang FR-001 sampai FR-101 agar unik secara global.
- Prioritas P0–P3 merupakan roadmap bertahap dan bukan komitmen tanggal rilis.
