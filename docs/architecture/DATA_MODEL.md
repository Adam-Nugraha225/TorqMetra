# TORQMETRA — DATA MODEL

**Document:** `DATA_MODEL.md`
**Project:** TORQMETRA
**Product:** Global Automotive Intelligence Platform
**Version:** 0.1 — Initial Data Modeling Draft
**Status:** Draft for Review
**Database Baseline:** PostgreSQL
**ORM Baseline:** Drizzle ORM

---

# 01. DATA MODELING FOUNDATION

## 1.1. Purpose

`DATA_MODEL.md` mendefinisikan bagaimana seluruh informasi TORQMETRA disusun, disimpan, dihubungkan, dan dikelola di dalam database.

> **Backend Database Ownership:** Seluruh skema Drizzle ORM dan migrasi PostgreSQL dimiliki dan dikelola oleh backend (`apps/api/` pada workstream `backend`). Frontend (`apps/web/`) tidak pernah mengakses database secara langsung. Keputusan physical schema PostgreSQL (`DM-OD-19`, satu schema `public` vs multi-schema) tetap terbuka dan belum diputuskan.

Dokumen ini menerjemahkan kebutuhan produk dalam `PRD.md`, pembagian domain dalam `ARCHITECTURE.md`, serta keputusan teknologi dalam `TECH_STACK.md` menjadi rancangan struktur data yang dapat digunakan sebagai acuan implementasi backend.

Rancangan ini mencakup:

1. Identifikasi seluruh entitas data utama TORQMETRA.
2. Penentuan atribut dan tipe data setiap entitas.
3. Hubungan antarentitas beserta kardinalitasnya.
4. Primary Key, Foreign Key, unique constraints, dan aturan integritas.
5. Pengelompokan data berdasarkan domain dan kepemilikan modul.
6. Pengelolaan sumber informasi, validasi, dan riwayat perubahan.
7. Pemisahan data kendaraan kanonis, data pengguna, dan data hasil pemrosesan.
8. Aturan penyimpanan media, dokumen, dan aset digital.
9. Kebutuhan keamanan, privasi, konsistensi, dan integritas data.

Tujuan akhirnya adalah menghasilkan data model yang terstruktur, konsisten, dapat dikembangkan secara bertahap, dan mampu mendukung seluruh ekosistem TORQMETRA.

## 1.2. Relationship with Other Documents

`DATA_MODEL.md` memiliki hubungan langsung dengan dokumen perencanaan lainnya.

| Dokumen | Hubungan dengan Data Model |
|---|---|
| `README.md` | Menjelaskan identitas dan gambaran umum TORQMETRA. |
| `PRD.md` | Menjadi sumber kebutuhan fitur, aturan bisnis, serta kebutuhan data. |
| `DESIGN.md` | Menjadi acuan informasi yang perlu ditampilkan dan interaksi pengguna. |
| `ARCHITECTURE.md` | Menentukan batas domain, kepemilikan data, dan hubungan antarbagian sistem. |
| `TECH_STACK.md` | Menentukan teknologi database dan ORM yang digunakan. |
| `DATA_MODEL.md` | Mendefinisikan struktur dan hubungan data secara terperinci. |
| `API_SPECIFICATION.md` | Menggunakan data model sebagai dasar kontrak request dan response API. |
| `SECURITY_ARCHITECTURE.md` | Menetapkan perlindungan, hak akses, dan pengelolaan data sensitif. |
| `TESTING_STRATEGY.md` | Menggunakan rancangan data sebagai dasar pengujian integritas dan validasi. |
| `DEPLOYMENT_OPERATIONS.md` | Menjadi acuan kebutuhan database, backup, dan pengelolaan data di lingkungan deployment. |

Apabila kebutuhan fitur belum didukung oleh rancangan data, hal tersebut harus ditinjau sebelum masuk ke implementasi. Jangan mengubah kebutuhan produk secara diam-diam hanya karena struktur database belum mendukungnya.

## 1.3. Data Modeling Objectives

Rancangan data TORQMETRA harus memenuhi tujuan berikut.

**A. Accurate Automotive Information**

Setiap kendaraan harus memiliki identitas yang jelas berdasarkan merek, model, generasi, varian, tahun model, dan konteks pasar yang relevan.

**B. Consistent Data Relationships**

Seluruh modul harus menggunakan referensi entitas yang konsisten. Modul lain tidak boleh membuat identitas kendaraan baru untuk kendaraan yang sudah tersedia dalam katalog kanonis.

**C. Traceable Information**

Data teknis yang ditampilkan harus dapat ditelusuri ke sumber atau dasar informasinya, termasuk status verifikasi dan konteks pengukurannya.

**D. Global Data Coverage**

Struktur data harus mendukung berbagai merek, negara, pasar, generasi, varian, dan kendaraan historis tanpa mengasumsikan bahwa seluruh pasar menggunakan spesifikasi yang sama.

**E. Modular Data Ownership**

Setiap domain memiliki tanggung jawab terhadap data yang dikelolanya. Hubungan antarmodul tetap dapat dibangun melalui entitas dan kontrak yang jelas.

**F. User Data Protection**

Informasi personal, aktivitas, koleksi, dan catatan pengguna harus terpisah dari data kendaraan publik serta dilindungi berdasarkan hak akses.

**G. Progressive Development**

Struktur data dapat dikembangkan mengikuti prioritas implementasi tanpa memaksa seluruh fitur lanjutan tersedia sejak versi pertama.

## 1.4. Core Data Modeling Principles

Prinsip berikut menjadi aturan dasar bagi seluruh rancangan entitas dan relasi TORQMETRA.

### 1.4.1. Single Source of Truth

Automotive Encyclopedia menjadi sumber utama identitas dan spesifikasi kendaraan kanonis.

Contoh:

- Vehicle Catalog menyimpan identitas kendaraan dan spesifikasi.
- Vehicle Comparison menggunakan referensi kendaraan yang sama.
- Race Simulator mengambil parameter kendaraan dari data kanonis.
- AI Assistant mengambil konteks informasi dari data dan sumber yang tersedia.
- Personal Garage menyimpan referensi kendaraan yang dimiliki atau disimpan pengguna.

Modul-modul tersebut tidak boleh membuat salinan independen atas data kendaraan kanonis tanpa alasan dan aturan sinkronisasi yang jelas.

### 1.4.2. Stable Internal Identifier

Setiap entitas utama harus memiliki identifier internal yang stabil.

Nama merek, nama model, nama varian, slug, dan kode eksternal tidak boleh menjadi satu-satunya identitas sebuah record.

Contohnya, nama `Civic` dapat digunakan oleh banyak generasi dan konfigurasi. Karena itu, nama tampilan tidak cukup untuk mengidentifikasi satu konfigurasi kendaraan secara unik.

Identifier internal harus tetap stabil meskipun nama tampilan, ejaan, atau informasi deskriptif diperbarui.

### 1.4.3. Canonical Data, User Data, and Derived Data

Data TORQMETRA dibedakan menjadi tiga kelompok utama.

| Data Category | Penjelasan | Contoh |
|---|---|---|
| Canonical Data | Data utama yang dikelola dan diverifikasi oleh platform. | Brand, model, generation, variant, vehicle specifications. |
| User Data | Data yang dibuat atau dimiliki oleh akun pengguna. | Garage entries, personal notes, saved comparisons, maintenance history. |
| Derived Data | Data yang dihasilkan melalui proses perhitungan atau pemrosesan. | Simulation results, AI analysis, comparison summaries. |

Ketiga kelompok tersebut dapat saling terhubung, tetapi tidak boleh diperlakukan sebagai jenis data yang sama.

### 1.4.4. Context-Specific Vehicle Information

Spesifikasi kendaraan tidak boleh dianggap selalu sama untuk seluruh generasi, varian, tahun, dan negara.

Satu model dapat memiliki:
- Beberapa generasi.
- Berbagai varian atau trim.
- Perbedaan spesifikasi berdasarkan tahun model.
- Konfigurasi mesin atau drivetrain yang berbeda.
- Perbedaan perlengkapan berdasarkan pasar.

Karena itu, informasi teknis harus dikaitkan dengan tingkat identitas kendaraan yang cukup spesifik. Data yang hanya berlaku untuk satu pasar atau konfigurasi tidak boleh ditampilkan seolah-olah berlaku untuk seluruh model.

### 1.4.5. Explicit Units and Measurement Context

Nilai teknis harus memiliki satuan dan konteks pengukuran yang jelas.

Contoh:
- Power: kW, PS, atau hp.
- Torque: Nm.
- Displacement: cc atau L.
- Weight: kg.
- Length: mm.
- Acceleration time: seconds.
- Top speed: km/h atau mph.

Nilai asli dari sumber perlu dipertahankan ketika dibutuhkan untuk provenance. Nilai yang telah dinormalisasi dapat digunakan untuk perbandingan dan perhitungan, tetapi konversinya harus konsisten dan dapat dijelaskan.

### 1.4.6. Data Provenance and Verification

Informasi otomotif tidak cukup hanya menyimpan nilai. Sistem perlu mengetahui dari mana informasi tersebut diperoleh dan bagaimana status kepercayaannya.

Karena itu, rancangan perlu mendukung:
- Referensi sumber informasi.
- Hubungan sumber dengan data yang didukungnya.
- Tanggal publikasi atau pengambilan data jika tersedia.
- Jenis sumber dan metode perolehan.
- Status verifikasi.
- Catatan perbedaan atau konflik informasi.
- Identitas pihak yang melakukan peninjauan ketika relevan.

Untuk spesifikasi penting, hubungan sumber sebaiknya dapat ditelusuri hingga tingkat nilai atau atribut, bukan hanya ditempelkan pada halaman kendaraan secara umum.

### 1.4.7. Missing Data Must Remain Explicit

Nilai yang belum tersedia tidak boleh otomatis diubah menjadi angka nol, nilai perkiraan, atau asumsi.

Rancangan harus dapat membedakan:
- Informasi tersedia.
- Informasi belum diketahui.
- Informasi tidak berlaku untuk konfigurasi tersebut.
- Informasi membutuhkan verifikasi.
- Informasi memiliki sumber yang bertentangan.

Pembedaan ini penting agar pengguna tidak salah memahami data yang belum lengkap.

### 1.4.8. Temporal Data and Historical Context

Informasi tertentu dapat berubah seiring waktu, seperti kepemilikan merek, status operasional produsen, harga, ketersediaan kendaraan di pasar, dan status verifikasi.

Untuk data yang memiliki perubahan historis, rancangan perlu mempertimbangkan periode berlaku atau pencatatan riwayat perubahan.

Nilai yang sudah pernah digunakan dalam hasil simulasi atau analisis historis tidak boleh berubah secara diam-diam ketika data kanonis diperbarui.

### 1.4.9. Snapshot for Reproducibility

Hasil yang perlu dipertahankan untuk riwayat dan reproduksibilitas harus menyimpan snapshot konteks yang digunakan saat proses berlangsung.

Contoh:
- Hasil simulasi menyimpan konfigurasi kendaraan, parameter input, versi model perhitungan, dan asumsi yang digunakan.
- Hasil perbandingan menyimpan pilihan kendaraan dan konteks data yang dibandingkan.
- AI analysis dapat menyimpan referensi konteks dan sumber yang digunakan ketika analisis dibuat.

Snapshot bukan pengganti data kanonis. Snapshot digunakan untuk menjaga konteks historis hasil yang telah dibuat.

### 1.4.10. Separation of Database Records and Binary Assets

File berukuran besar seperti gambar, video, dokumen, dan model 3D tidak perlu disimpan sebagai binary langsung di tabel utama database.

Database menyimpan metadata dan referensi penyimpanan aset, sedangkan file dikelola melalui object storage yang telah disepakati dalam arsitektur.

Setiap aset harus memiliki identitas, tipe, ukuran, format, status, dan keterkaitan yang jelas dengan entitas pemiliknya.

### 1.4.11. Domain Ownership

Setiap domain bertanggung jawab terhadap data yang memang menjadi bagian dari fungsinya.

Contoh:
- Automotive Encyclopedia memiliki data kendaraan kanonis.
- User Workspace memiliki koleksi dan catatan personal.
- Performance Simulator memiliki konfigurasi serta hasil simulasi.
- AI Intelligence memiliki data interaksi dan hasil analisis AI sesuai kebutuhan penyimpanan.
- Administration memiliki workflow verifikasi dan audit administratif.

Modul lain menggunakan referensi ke data milik domain tersebut melalui aturan yang jelas, bukan mengubah tabel domain lain secara langsung tanpa kontrol.

---

## 1.5. Core Vehicle Identity Model

Identitas kendaraan merupakan bagian paling penting dalam data model TORQMETRA. Kesalahan dalam struktur identitas dapat menyebabkan pencampuran spesifikasi antar-generasi, varian, tahun, dan pasar.

Rancangan awal menggunakan hierarki berikut:

**Manufacturer → Brand → Vehicle Model → Generation → Variant → Vehicle Configuration**

Setiap tingkat memiliki fungsi berbeda.

| Entity | Fungsi | Contoh |
|---|---|---|
| Manufacturer | Perusahaan atau entitas industri yang memproduksi atau menaungi merek kendaraan. | Toyota Motor Corporation |
| Brand | Identitas merek kendaraan yang dikenal pengguna. | Toyota |
| Vehicle Model | Nama model kendaraan di bawah suatu merek. | Corolla |
| Vehicle Generation | Generasi atau periode pengembangan model tertentu. | Corolla E210 |
| Vehicle Variant | Varian, trim, atau grade pada suatu generasi. | Corolla 1.8 Hybrid |
| Vehicle Configuration | Representasi konfigurasi kendaraan yang lebih spesifik berdasarkan tahun model, pasar, dan kombinasi spesifikasi. | Corolla 1.8 Hybrid model year 2024 untuk pasar tertentu |

### 1.5.1. Manufacturer and Brand Are Different Entities

Manufacturer dan Brand tidak boleh otomatis dianggap sebagai entitas yang sama.

Satu manufacturer dapat memiliki beberapa brand. Hubungan kepemilikan atau pengelolaan brand juga dapat berubah sepanjang sejarah.

Karena itu, rancangan perlu memungkinkan pencatatan hubungan manufacturer-brand beserta jenis hubungan dan periode berlakunya apabila relevan.

Brand juga harus memiliki konteks asal historis, kantor pusat, dan status operasional yang dapat dibedakan. Asal suatu brand tidak otomatis berarti negara tempat kendaraan tersebut diproduksi atau dipasarkan.

### 1.5.2. Model, Generation, and Variant

Vehicle Model mengidentifikasi lini atau nama model kendaraan.

Vehicle Generation mengidentifikasi generasi tertentu dari model tersebut. Informasi kode generasi dan rentang tahun dapat disimpan sebagai atribut atau referensi sesuai ketersediaan data.

Vehicle Variant mengidentifikasi grade, trim, atau versi kendaraan yang dikenali dalam suatu generasi.

Nama varian yang sama belum tentu memiliki spesifikasi yang sama di semua negara atau tahun model.

### 1.5.3. Vehicle Configuration as a Specific Data Reference

Vehicle Configuration menjadi tingkat referensi penting untuk data teknis.

Entitas ini digunakan untuk membedakan konfigurasi yang memiliki perbedaan relevan, misalnya:
- Tahun model.
- Pasar atau negara pemasaran.
- Mesin atau sistem penggerak.
- Transmisi.
- Drivetrain.
- Kombinasi perlengkapan tertentu.

Dengan pendekatan ini, spesifikasi kendaraan, data harga, hasil pengujian, dan perbandingan dapat dikaitkan pada konfigurasi yang tepat apabila konteksnya tersedia.

**Catatan:** batas final antara Variant dan Vehicle Configuration akan ditetapkan lebih lanjut ketika atribut dan relasi setiap entitas dirinci. Keduanya tidak boleh dijadikan dua tingkat yang hanya berbeda nama tanpa tanggung jawab data yang jelas.

### 1.5.4. Model Year and Production Year

Model year dan production year merupakan dua konteks waktu yang berbeda.

Model year merujuk pada tahun model yang digunakan untuk mengidentifikasi versi kendaraan. Production year merujuk pada tahun kendaraan diproduksi.

Keduanya tidak boleh digabung menjadi satu atribut tanpa mempertimbangkan konteks data dan sumber yang digunakan.

### 1.5.5. Market-Specific Information

Informasi kendaraan perlu mempertahankan konteks pasar.

Satu model kendaraan dapat memiliki spesifikasi, nama varian, perlengkapan, harga, dan ketersediaan yang berbeda antara Indonesia, Jepang, Amerika Serikat, Eropa, dan pasar lainnya.

Karena itu, Country, Market, dan informasi ketersediaan kendaraan perlu dirancang secara jelas. Data asal brand, lokasi produksi, lokasi perakitan, dan pasar penjualan juga harus dibedakan.

### 1.5.6. Vehicle Classification

Klasifikasi kendaraan perlu menggunakan kategori yang terpisah sesuai maknanya.

Contoh:
- Vehicle category: passenger car, pickup, dan klasifikasi relevan lainnya dalam cakupan produk.
- Body style: sedan, hatchback, SUV, coupe, wagon, minivan, dan sebagainya.
- Intended use: family, daily use, off-road, performance, dan penggunaan lainnya.

Body style tidak boleh disamakan dengan intended use. Sebuah SUV, misalnya, dapat digunakan untuk kebutuhan keluarga maupun off-road.

Klasifikasi ini harus tetap mengikuti batas cakupan TORQMETRA sebagai platform otomotif yang berfokus pada kendaraan roda empat dan kategori relevan yang telah ditetapkan dalam dokumen produk.

---

## 1.6. High-Level Data Domain Classification

Berdasarkan pembagian domain pada `ARCHITECTURE.md`, data TORQMETRA dikelompokkan menjadi domain berikut.

| No. | Data Domain | Cakupan Utama |
|---:|---|---|
| 01 | Identity & Access | User, account, role, permission, session, entitlement. |
| 02 | Automotive Catalog | Manufacturer, brand, model, generation, variant, configuration, specification. |
| 03 | Data Provenance & Verification | Source, source reference, verification, review, data history. |
| 04 | AI Intelligence | AI conversation, request, analysis, context, source references. |
| 05 | Vehicle Comparison | Comparison session, selected vehicles, comparison snapshot. |
| 06 | Performance Simulator | Simulation configuration, participants, inputs, jobs, telemetry, results. |
| 07 | 3D Vehicle Experience | 3D assets, asset versions, component mappings, hotspots. |
| 08 | Global Explorer | Country, region, brand origin, facilities, manufacturing, market, circuit. |
| 09 | Maintenance & Ownership | Maintenance references, service records, reminders, ownership-related records. |
| 10 | Modification & Tuning | Components, compatibility references, modification builds, configuration changes. |
| 11 | Learning & Content | Articles, lessons, glossary, categories, learning progress, content references. |
| 12 | User Workspace | Garage, collections, bookmarks, saved items, notes, activity references. |
| 13 | Administration & Governance | Data review, publication workflow, feedback, audit, administrative records. |
| 14 | Platform Operations | Notifications, background jobs, system configuration, operational records. |

Pembagian tersebut merupakan klasifikasi tanggung jawab data. Bukan berarti setiap domain harus menjadi database atau service terpisah. Seluruh domain tetap dapat berada dalam satu relational database dengan batas kepemilikan dan struktur yang jelas.

---

## 1.7. Initial Conceptual Relationship

Diagram berikut menggambarkan hubungan konseptual awal untuk data inti TORQMETRA. Diagram ini belum menunjukkan seluruh tabel, atribut, atau foreign key final.

```mermaid
flowchart TD
    MFR["Manufacturer"]
    BRAND["Brand"]
    MODEL["Vehicle Model"]
    GEN["Vehicle Generation"]
    VAR["Vehicle Variant"]
    CFG["Vehicle Configuration"]

    COUNTRY["Country / Market"]
    SPECDEF["Specification Definition"]
    SPECVAL["Specification Values"]
    SOURCE["Information Sources"]
    EVIDENCE["Source Evidence / References"]

    USER["User"]
    GARAGE["Personal Garage"]
    COMP["Vehicle Comparison"]
    SIM["Simulation Session"]
    AI["AI Analysis"]

    MFR -->|"Brand relationship"| BRAND
    BRAND --> MODEL
    MODEL --> GEN
    GEN --> VAR
    VAR --> CFG

    COUNTRY --> CFG
    CFG --> SPECVAL
    SPECDEF --> SPECVAL
    SOURCE --> EVIDENCE
    SPECVAL --> EVIDENCE

    USER --> GARAGE
    CFG --> GARAGE

    USER --> COMP
    CFG --> COMP

    USER --> SIM
    CFG --> SIM

    USER --> AI
    CFG --> AI
    EVIDENCE --> AI
```

Hubungan yang lebih kompleks, seperti riwayat kepemilikan manufacturer-brand, data pasar, snapshot simulasi, serta relasi many-to-many, akan dijabarkan dalam bagian khusus masing-masing domain.

---

## 1.8. Scope and Boundaries

`DATA_MODEL.md` berfokus pada struktur data dan aturan integritasnya.

Dokumen ini tidak menggantikan dokumen berikut:

- `API_SPECIFICATION.md` untuk endpoint, request, response, dan kontrak integrasi.
- `SECURITY_ARCHITECTURE.md` untuk implementasi keamanan, autentikasi, otorisasi, dan perlindungan data.
- `TESTING_STRATEGY.md` untuk skenario dan strategi pengujian.
- `DEPLOYMENT_OPERATIONS.md` untuk konfigurasi operasional database dan infrastruktur.
- `GitHub Issues/Projects & PRD.md` untuk urutan pengerjaan fitur dan tahapan implementasi.

Rancangan database tetap harus memperhatikan kebutuhan dokumen tersebut, tetapi detail implementasinya dibahas pada dokumen masing-masing.

## 1.9. Proposed Document Structure

Dokumen `DATA_MODEL.md` akan disusun secara bertahap melalui bagian berikut.

| Section | Pembahasan |
|---|---|
| 01 | Data Modeling Foundation |
| 02 | Identity & Access Data Model |
| 03 | Automotive Catalog & Vehicle Identity |
| 04 | Vehicle Specifications & Technical Attributes |
| 05 | Data Sources, Provenance & Verification |
| 06 | Media, Documents & 3D Asset Data |
| 07 | Global Explorer & Geographical Data |
| 08 | AI Intelligence & Knowledge Data |
| 09 | Vehicle Comparison & Simulator Data |
| 10 | User Workspace, Garage & Ownership Data |
| 11 | Modification, Tuning, Learning & Content Data |
| 12 | Administration & Platform Operations Data |
| 13 | Cross-Domain Relationships & Data Integrity |
| 14 | Database Constraints, Indexing & Lifecycle Rules |
| 15 | Final Entity Relationship Diagram & Data Dictionary |

Urutan tersebut merupakan rencana pembahasan. Setiap bagian akan diperiksa agar tidak menghasilkan duplikasi entitas atau relasi yang bertentangan dengan bagian sebelumnya.

---

## 1.10. Initial Decisions for Review

Bagian ini mencatat fondasi yang perlu disepakati sebelum rancangan tabel dan atribut dibuat lebih terperinci.

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | Manufacturer dan Brand menjadi entitas berbeda. | Memisahkan perusahaan dan identitas merek serta memungkinkan riwayat hubungan kepemilikan. |
| 2 | Identitas kendaraan menggunakan hierarki Model → Generation → Variant → Configuration. | Mencegah pencampuran spesifikasi antar-generasi, varian, tahun model, dan pasar. |
| 3 | Vehicle Configuration menjadi referensi utama untuk spesifikasi yang bersifat spesifik. | Menjaga konteks teknis kendaraan yang benar. |
| 4 | Data teknis perlu memiliki konteks satuan, sumber, dan status data. | Mendukung akurasi, perbandingan, dan transparansi informasi. |
| 5 | Data kanonis, personal, dan hasil pemrosesan disimpan dengan tanggung jawab yang berbeda. | Menjaga konsistensi data dan batas kepemilikan antarmodul. |
| 6 | Hasil yang membutuhkan reproduksibilitas menggunakan snapshot. | Mempertahankan konteks historis walaupun data kendaraan diperbarui. |
| 7 | Metadata aset disimpan di database, sedangkan file binary dikelola melalui object storage. | Memisahkan data relasional dari penyimpanan file berukuran besar. |

Keputusan pada bagian ini menjadi fondasi bagi pembahasan detail entitas, atribut, relasi, dan constraint pada bagian selanjutnya.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 02 — Identity & Access Data Model

**Core Principle:**

TORQMETRA harus memiliki struktur data yang menjaga identitas kendaraan tetap akurat, informasi dapat ditelusuri sumbernya, dan seluruh modul menggunakan data secara konsisten tanpa mencampuradukkan data kanonis, data personal, dan hasil pemrosesan.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# 02. IDENTITY & ACCESS DATA MODEL

**Document:** `DATA_MODEL.md`
**Section:** 02 — Identity & Access Data Model
**Domain:** Identity, Authentication, Authorization & Access Management
**Status:** Draft for Review

---

## 2.1. Overview

Identity & Access merupakan fondasi yang mengatur identitas pengguna, akun, autentikasi, sesi, hak akses, dan entitlement di dalam TORQMETRA.

Domain ini menjadi penghubung antara pengguna dan fitur-fitur yang tersedia pada platform.

Sistem harus mampu membedakan:
- Pengunjung yang belum login.
- Pengguna yang sudah terdaftar.
- Administrator.
- Developer.
- Tester.
- Pengguna dengan paket atau hak fitur tertentu.

Tujuan utamanya bukan hanya mengelola proses login, tetapi memastikan setiap pengguna dapat mengakses resource dan fitur sesuai identitas, status, serta kewenangannya.

### 2.1.1. Main Responsibilities

Identity & Access Data Model mencakup:

1. User account management.
2. User profile and preferences.
3. Authentication identities.
4. Credential management.
5. Session management.
6. Email verification and account recovery.
7. Role-Based Access Control (RBAC).
8. Permission management.
9. Access plan management.
10. Entitlement and usage quota management.
11. Internal developer and tester access.
12. Account lifecycle management.
13. Authentication and access audit records.

### 2.1.2. Related Requirements

Rancangan ini mendukung kebutuhan berikut dalam `PRD.md`:

| Requirement ID | Requirement |
|---|---|
| FR-067 | Registration |
| FR-068 | Authentication & Session |
| FR-069 | Account Recovery & Credentials |
| FR-070 | Guest & Registered Access |
| FR-071 | Role-Based Access Control |
| FR-072 | Permission & Feature Access |
| FR-073 | Subscription Plans & Entitlements |
| FR-074 | Usage Limits & Quotas |
| FR-075 | Internal Developer & Tester Access |
| FR-076 | Access Administration |
| FR-077 | Account Lifecycle |
| FR-078 | Security Monitoring & Audit |

---

## 2.2. Identity & Access Architecture

### 2.2.1. Conceptual Separation

Identitas dan akses TORQMETRA dibangun menggunakan beberapa konsep yang saling berhubungan, tetapi memiliki tanggung jawab berbeda.

| Concept | Responsibility | Example |
|---|---|---|
| User | Mewakili akun pengguna di TORQMETRA. | Adam |
| Identity | Identitas yang digunakan untuk login. | Email atau Google Account |
| Credential | Informasi autentikasi yang digunakan untuk membuktikan identitas. | Password hash |
| Session | Representasi sesi pengguna setelah autentikasi berhasil. | Active login session |
| Role | Mengelompokkan kewenangan berdasarkan tugas. | Administrator, Developer |
| Permission | Menentukan tindakan yang diperbolehkan. | `vehicle.update` |
| Access Plan | Menentukan kelompok akses produk. | Free, Premium |
| Entitlement | Menentukan fitur dan batas penggunaan yang diperoleh. | AI access, AI usage quota |

Konsep tersebut tidak boleh digabung menjadi satu atribut seperti `user_type` atau `account_type`, karena masing-masing memiliki aturan yang berbeda.

### 2.2.2. Identity & Access Flow

```mermaid
flowchart TD
    REQUEST["Incoming User Request"]

    IDENTITY["Identity / Authentication"]
    SESSION["Session Validation"]
    ACCOUNT["Account Status Check"]

    ROLE["Role Assignment"]
    PERMISSION["Permission Check"]

    PLAN["Access Plan"]
    ENTITLEMENT["Entitlement & Usage Quota"]

    RESOURCE["Resource Ownership / Scope Check"]
    DECISION{"Access Allowed?"}

    ALLOW["Allow Action"]
    DENY["Deny Action"]

    REQUEST --> IDENTITY
    IDENTITY --> SESSION
    SESSION --> ACCOUNT

    ACCOUNT --> ROLE
    ROLE --> PERMISSION

    PERMISSION --> PLAN
    PLAN --> ENTITLEMENT

    ENTITLEMENT --> RESOURCE
    RESOURCE --> DECISION

    DECISION -->|Yes| ALLOW
    DECISION -->|No| DENY
```

Diagram tersebut menggambarkan proses pemeriksaan akses secara konseptual. Untuk halaman publik, proses autentikasi tidak wajib dilakukan; pemeriksaan dilakukan sesuai kebutuhan resource.

### 2.2.3. Access Decision Principles

Setiap request yang memerlukan perlindungan harus mempertimbangkan:

1. Apakah identitas dan sesi valid?
2. Apakah status akun mengizinkan aktivitas tersebut?
3. Apakah role pengguna memiliki permission yang sesuai?
4. Apakah entitlement dan kuota mengizinkan penggunaan fitur?
5. Apakah pengguna memiliki hak terhadap resource yang diminta?

Lolos dari satu pemeriksaan tidak otomatis berarti seluruh pemeriksaan lainnya terpenuhi.

Contohnya, pengguna yang memiliki permission untuk membaca data kendaraan tetap tidak boleh membaca catatan maintenance pribadi milik akun lain.

---

## 2.3. User Account Model

### 2.3.1. User

**Table:** `users`

`users` merupakan entitas utama yang merepresentasikan akun seseorang di dalam TORQMETRA.

Seluruh data personal dan aktivitas pengguna mengacu pada identifier dari entitas ini.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier internal akun. |
| display_name | VARCHAR(120) | Not Null | Nama tampilan pengguna. |
| account_status | VARCHAR(30) | Not Null | Status lifecycle akun. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan akun. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan terakhir. |
| deactivated_at | TIMESTAMPTZ | Nullable | Waktu penonaktifan akun. |
| deletion_requested_at | TIMESTAMPTZ | Nullable | Waktu permintaan penghapusan akun. |
| deleted_at | TIMESTAMPTZ | Nullable | Penanda penyelesaian penghapusan atau de-identification sesuai kebijakan. |

**Account Status:**

| Status | Description |
|---|---|
| `pending_verification` | Akun menunggu proses verifikasi yang diwajibkan. |
| `active` | Akun dapat digunakan sesuai hak aksesnya. |
| `suspended` | Akun ditangguhkan oleh sistem atau pihak berwenang. |
| `deactivated` | Akun dinonaktifkan. |
| `pending_deletion` | Permintaan penghapusan sedang diproses. |

Status akhir penghapusan dan penanganan record yang perlu dipertahankan untuk audit mengikuti kebijakan retensi dan privasi di `SECURITY_ARCHITECTURE.md`.

**Business Rules:**
- Setiap akun memiliki identifier internal yang unik.
- Satu akun dapat memiliki beberapa metode login.
- Akun harus memiliki status yang jelas.
- Akun yang ditangguhkan tidak boleh menggunakan fitur yang memerlukan status aktif.
- Penonaktifan atau penghapusan harus mempertimbangkan sesi aktif serta data personal yang dimiliki.
- Nama tampilan bukan identifier unik akun.

### 2.3.2. User Profile

**Table:** `user_profiles`

Entitas ini menyimpan informasi profil yang dapat ditampilkan atau dikelola pengguna.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| user_id | UUID | Primary Key, Foreign Key | Referensi ke `users.id`. |
| avatar_asset_id | UUID | Nullable | Referensi aset foto profil. |
| bio | TEXT | Nullable | Deskripsi singkat pengguna. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan profil. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan profil. |

Relasi antara `users` dan `user_profiles` adalah one-to-one secara opsional dari sisi akun.

Profil dapat dibuat otomatis saat registrasi atau ketika pengguna pertama kali mengakses pengaturan profil.

Informasi seperti kredensial, password, dan token autentikasi tidak boleh disimpan dalam tabel profil.

### 2.3.3. User Preferences

**Table:** `user_preferences`

Entitas ini menyimpan preferensi penggunaan aplikasi yang berkaitan dengan personalisasi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| user_id | UUID | Primary Key, Foreign Key | Referensi ke akun pengguna. |
| preferred_language | VARCHAR(10) | Not Null | Bahasa antarmuka pilihan. |
| timezone | VARCHAR(64) | Nullable | Zona waktu pengguna. |
| theme_preference | VARCHAR(20) | Nullable | Preferensi tampilan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan preferensi. |

Bahasa awal yang didukung TORQMETRA adalah Bahasa Indonesia dan Bahasa Inggris.

Preferensi notifikasi dapat dikembangkan melalui Notification System dan tidak harus dicampurkan dengan pengaturan identitas akun.

---

## 2.4. Authentication Identity Model

### 2.4.1. User Identity

**Table:** `user_identities`

Entitas ini menyimpan identitas yang dapat digunakan untuk mengautentikasi pengguna.

Satu akun dapat memiliki lebih dari satu identitas login selama setiap identitas dapat diverifikasi dan tidak digunakan oleh akun lain secara bersamaan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier identitas login. |
| user_id | UUID | Foreign Key, Not Null | Pemilik identitas. |
| provider_type | VARCHAR(30) | Not Null | Jenis penyedia identitas. |
| provider_subject | VARCHAR(255) | Not Null | Identifier unik dari penyedia identitas. |
| email_address | VARCHAR(255) | Nullable | Alamat email identitas. |
| normalized_email | VARCHAR(255) | Nullable | Email dalam format normalisasi untuk pemeriksaan keunikan. |
| email_verified_at | TIMESTAMPTZ | Nullable | Waktu verifikasi email. |
| is_primary | BOOLEAN | Not Null | Penanda identitas utama. |
| created_at | TIMESTAMPTZ | Not Null | Waktu identitas ditambahkan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu perubahan identitas. |

**Provider Types:**

- `email`: Identitas berbasis email milik pengguna.
- `google`: Identitas dari Google OAuth.

Struktur dibuat agar metode login dapat diperluas ketika kebutuhan produk berkembang.

**Constraints:**
- Kombinasi `provider_type` dan `provider_subject` harus unik.
- Email yang digunakan untuk login email harus memenuhi aturan keunikan setelah normalisasi.
- Satu akun tidak boleh memiliki lebih dari satu primary identity pada waktu yang sama.
- Pengaitan identitas eksternal ke akun yang sudah ada harus melalui proses verifikasi kepemilikan.
- Satu alamat email yang sama tidak boleh digunakan untuk mengambil alih akun tanpa proses pembuktian kepemilikan.

### 2.4.2. User Credentials

**Table:** `user_credentials`

Entitas ini menyimpan informasi kredensial yang dikelola langsung oleh TORQMETRA.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier kredensial. |
| identity_id | UUID | Foreign Key, Unique | Identitas login yang menggunakan password. |
| password_hash | TEXT | Not Null | Hasil hashing password. |
| password_changed_at | TIMESTAMPTZ | Not Null | Waktu perubahan password terakhir. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan kredensial. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan kredensial. |

**Business Rules:**
- Password tidak boleh disimpan dalam bentuk plaintext.
- Credential hanya digunakan untuk identitas yang memang menggunakan autentikasi password.
- Google OAuth tidak memerlukan penyimpanan password Google di database TORQMETRA.
- Perubahan password harus dapat dicatat sebagai aktivitas keamanan.
- Password hash dan proses verifikasi mengikuti standar dalam `SECURITY_ARCHITECTURE.md`.

### 2.4.3. Authentication Methods

Metode autentikasi yang direncanakan:

| Method | Purpose | Status |
|---|---|---|
| Email & Password | Registrasi dan login pengguna. | Core requirement |
| Google OAuth | Login atau registrasi menggunakan akun Google. | Core requirement |
| Email Verification | Verifikasi kepemilikan email. | Supported requirement |
| Email OTP | Verifikasi atau autentikasi melalui kode email sesuai alur produk. | Supported requirement |
| Password Reset | Pemulihan akses akun. | Core requirement |
| MFA | Lapisan autentikasi tambahan. | Future expansion |

Pemilihan provider email atau implementasi internal OAuth tidak ditentukan melalui data model ini. Integrasi harus mengikuti adapter dan keputusan teknis terkait.

---

## 2.5. Session & Identity Challenge Model

### 2.5.1. User Sessions

**Table:** `user_sessions`

Entitas ini merepresentasikan sesi autentikasi pengguna setelah login berhasil.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier sesi. |
| user_id | UUID | Foreign Key, Not Null | Pemilik sesi. |
| session_token_hash | TEXT | Not Null, Unique | Hash atau digest token sesi. |
| device_label | VARCHAR(150) | Nullable | Informasi perangkat yang ditampilkan. |
| user_agent | TEXT | Nullable | Informasi user agent. |
| created_at | TIMESTAMPTZ | Not Null | Waktu sesi dibuat. |
| last_activity_at | TIMESTAMPTZ | Nullable | Aktivitas terakhir sesi. |
| expires_at | TIMESTAMPTZ | Not Null | Waktu kedaluwarsa sesi. |
| revoked_at | TIMESTAMPTZ | Nullable | Waktu sesi dicabut. |

**Business Rules:**
- Satu pengguna dapat memiliki beberapa sesi aktif.
- Logout harus dapat mencabut sesi yang relevan.
- Sesi yang expired atau revoked tidak boleh digunakan.
- Pengguna harus dapat mengakhiri sesi yang tidak lagi digunakan sesuai fitur account security.
- Token sesi mentah tidak disimpan di database.
- Masa berlaku dan kebijakan rotasi sesi ditentukan pada `SECURITY_ARCHITECTURE.md`.

### 2.5.2. Identity Challenges

**Table:** `identity_challenges`

Tabel ini menangani kebutuhan verifikasi dan pemulihan akun melalui kode atau token sementara.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier challenge. |
| user_id | UUID | Foreign Key, Nullable | Akun yang terkait apabila telah diketahui. |
| identity_id | UUID | Foreign Key, Nullable | Identitas yang sedang diverifikasi. |
| challenge_type | VARCHAR(30) | Not Null | Jenis proses verifikasi. |
| challenge_digest | TEXT | Not Null | Hash atau digest token/kode. |
| expires_at | TIMESTAMPTZ | Not Null | Waktu kedaluwarsa. |
| consumed_at | TIMESTAMPTZ | Nullable | Waktu kode/token digunakan. |
| attempt_count | INTEGER | Not Null | Jumlah percobaan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu challenge dibuat. |

**Challenge Types:**
- `email_verification`
- `password_reset`
- `email_otp`
- `email_change_verification`

**Business Rules:**
- Challenge hanya dapat digunakan sesuai tujuan pembuatannya.
- Challenge memiliki masa berlaku.
- Challenge yang telah digunakan tidak boleh digunakan kembali.
- Percobaan harus dibatasi.
- Nilai kode atau token asli tidak disimpan sebagai plaintext.
- Challenge yang kedaluwarsa harus ditolak.

Detail proteksi brute force, rate limiting, dan metode penyimpanan secret dibahas dalam `SECURITY_ARCHITECTURE.md`.

---

## 2.6. Role-Based Access Control (RBAC)

### 2.6.1. Roles

**Table:** `roles`

Role merupakan pengelompokan kewenangan pengguna berdasarkan tanggung jawabnya dalam TORQMETRA.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier role. |
| code | VARCHAR(50) | Unique, Not Null | Kode role. |
| name | VARCHAR(100) | Not Null | Nama role. |
| description | TEXT | Nullable | Penjelasan tanggung jawab role. |
| is_system_role | BOOLEAN | Not Null | Menandakan role bawaan sistem. |
| is_active | BOOLEAN | Not Null | Status penggunaan role. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Initial Role Definitions:**

| Role | Description | Access Purpose |
|---|---|---|
| Guest | Pengunjung yang belum login. | Mengakses fitur publik dan tindakan yang diperbolehkan tanpa akun. |
| Registered User | Pengguna yang memiliki akun terdaftar. | Menggunakan fitur personal dan fitur yang diizinkan untuk pengguna terdaftar. |
| Administrator | Pihak yang bertanggung jawab mengelola platform. | Mengelola data, pengguna, konten, dan administrasi sesuai permission. |
| Developer | Pihak yang melakukan pengembangan sistem. | Menggunakan akses internal sesuai tugas dan lingkungan. |
| Tester | Pihak yang melakukan pengujian sistem. | Menggunakan fitur dan data pengujian sesuai izin. |

Role tambahan dapat dibuat ketika kebutuhan operasional dan struktur kewenangan sudah jelas.

**Important Rule:**

Guest merupakan role konseptual untuk request yang tidak memiliki identitas akun terautentikasi. Guest tidak perlu dibuat sebagai record pengguna permanen di tabel `users` atau diberi assignment pada `user_roles`.

### 2.6.2. Permissions

**Table:** `permissions`

Permission menentukan tindakan spesifik yang dapat dilakukan terhadap suatu resource.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier permission. |
| code | VARCHAR(100) | Unique, Not Null | Kode permission. |
| resource | VARCHAR(80) | Not Null | Resource yang dikendalikan. |
| action | VARCHAR(50) | Not Null | Tindakan yang diperbolehkan. |
| description | TEXT | Nullable | Penjelasan permission. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |

**Example Permission Codes:**

| Permission Code | Meaning |
|---|---|
| `vehicle.read` | Membaca informasi kendaraan. |
| `vehicle.create` | Membuat data kendaraan. |
| `vehicle.update` | Memperbarui data kendaraan. |
| `vehicle.delete` | Menghapus data kendaraan sesuai aturan. |
| `vehicle.publish` | Mempublikasikan data kendaraan. |
| `user.read` | Melihat informasi akun yang diizinkan. |
| `user.manage` | Mengelola akun pengguna. |
| `access.manage` | Mengelola role, permission, dan akses. |
| `content.create` | Membuat konten. |
| `content.review` | Meninjau konten. |
| `content.publish` | Mempublikasikan konten. |

Daftar tersebut merupakan contoh struktur permission, bukan matriks akses final. Setiap permission perlu dipetakan berdasarkan tanggung jawab modul dan kebutuhan produk.

### 2.6.3. User Roles

**Table:** `user_roles`

Tabel penghubung antara pengguna dan role yang dimilikinya.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier assignment. |
| user_id | UUID | Foreign Key, Not Null | Pemilik role. |
| role_id | UUID | Foreign Key, Not Null | Role yang diberikan. |
| assigned_by | UUID | Foreign Key, Nullable | Pengguna yang memberikan role. |
| environment_scope | VARCHAR(30) | Nullable | Lingkungan tempat role berlaku. |
| assigned_at | TIMESTAMPTZ | Not Null | Waktu pemberian role. |
| expires_at | TIMESTAMPTZ | Nullable | Masa berlaku role apabila dibatasi. |
| revoked_at | TIMESTAMPTZ | Nullable | Waktu pencabutan assignment. |

**Business Rules:**
- Satu pengguna dapat memiliki lebih dari satu role.
- Satu role dapat diberikan kepada banyak pengguna.
- Role dapat memiliki masa berlaku jika dibutuhkan.
- Assignment role harus memiliki jejak pemberian dan pencabutan.
- Role Developer dan Tester dapat dibatasi berdasarkan lingkungan pengembangan.
- Developer dan Tester tidak otomatis memperoleh permission Administrator.
- Role Guest ditentukan melalui konteks request dan bukan assignment akun permanen.

### 2.6.4. Role Permissions

**Table:** `role_permissions`

Tabel penghubung many-to-many antara role dan permission.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| role_id | UUID | Primary Key, Foreign Key | Role yang menerima permission. |
| permission_id | UUID | Primary Key, Foreign Key | Permission yang diberikan. |
| granted_at | TIMESTAMPTZ | Not Null | Waktu pemberian permission. |

Kombinasi `role_id` dan `permission_id` menjadi composite primary key untuk mencegah permission yang sama dicatat berulang kali pada role yang sama.

### 2.6.5. RBAC Relationship

```mermaid
flowchart TD
    USER["users"]
    USER_ROLE["user_roles"]
    ROLE["roles"]
    ROLE_PERMISSION["role_permissions"]
    PERMISSION["permissions"]

    USER -->|"1 : N"| USER_ROLE
    ROLE -->|"1 : N"| USER_ROLE

    ROLE -->|"1 : N"| ROLE_PERMISSION
    PERMISSION -->|"1 : N"| ROLE_PERMISSION
```

**Cardinality:**
- One User → Many User Role Assignments.
- One Role → Many User Role Assignments.
- One Role → Many Permission Assignments.
- One Permission → Many Role Permission Assignments.

Dengan demikian, relasi User dan Role adalah many-to-many, sedangkan relasi Role dan Permission juga many-to-many.

### 2.6.6. Resource Ownership Authorization

RBAC saja belum cukup untuk seluruh kebutuhan TORQMETRA.

Aplikasi juga harus memperhatikan kepemilikan resource atau data.

Contoh:

- Pengguna hanya dapat memperbarui catatan maintenance miliknya sendiri.
- Pengguna hanya dapat mengelola koleksi Personal Garage miliknya.
- Pengguna tidak boleh membaca hasil analisis privat milik akun lain.
- Administrator hanya dapat melakukan tindakan administratif yang sesuai dengan permission dan scope-nya.

Karena itu, pemeriksaan authorization harus menggabungkan permission dengan ownership, resource scope, dan aturan domain.

---

## 2.7. Access Plan & Entitlement Model

### 2.7.1. Access Plans

**Table:** `access_plans`

Access Plan mengelompokkan hak akses produk yang dapat diberikan kepada akun.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier plan. |
| code | VARCHAR(50) | Unique, Not Null | Kode plan. |
| name | VARCHAR(100) | Not Null | Nama plan. |
| description | TEXT | Nullable | Penjelasan plan. |
| is_active | BOOLEAN | Not Null | Status penggunaan plan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Initial Plan Categories:**

| Plan | Description | Purpose |
|---|---|---|
| Free | Hak akses dasar untuk pengguna umum. | Menjadi fondasi akses awal TORQMETRA. |
| Premium | Hak akses terhadap fitur lanjutan sesuai kebijakan produk. | Persiapan monetisasi di masa mendatang. |
| Internal Access | Hak akses khusus untuk kebutuhan internal pengembangan dan pengujian. | Mendukung developer dan tester sesuai kebijakan. |

Strategi awal TORQMETRA bersifat Free-first. Paket Premium dan aturan monetisasi masih memerlukan keputusan bisnis lanjutan.

### 2.7.2. Entitlement Definitions

**Table:** `entitlements`

Entitlement mendefinisikan hak akses spesifik atau batas penggunaan yang dapat diberikan melalui suatu plan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier entitlement. |
| code | VARCHAR(100) | Unique, Not Null | Kode entitlement. |
| name | VARCHAR(120) | Not Null | Nama entitlement. |
| entitlement_type | VARCHAR(30) | Not Null | Jenis entitlement. |
| unit | VARCHAR(30) | Nullable | Satuan kuota jika berlaku. |
| description | TEXT | Nullable | Penjelasan entitlement. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |

Jenis entitlement dapat mencakup:
- `feature_access`: izin menggunakan fitur.
- `usage_limit`: batas penggunaan fitur.
- `storage_limit`: batas penyimpanan.
- `capacity_limit`: batas kapasitas tertentu.

### 2.7.3. Plan Entitlements

**Table:** `plan_entitlements`

Tabel ini menghubungkan Access Plan dengan entitlement yang diperoleh.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| plan_id | UUID | Primary Key, Foreign Key | Plan yang memiliki entitlement. |
| entitlement_id | UUID | Primary Key, Foreign Key | Entitlement yang diberikan. |
| is_enabled | BOOLEAN | Not Null | Status aktif entitlement. |
| limit_value | NUMERIC | Nullable | Nilai batas penggunaan jika ada. |
| period_unit | VARCHAR(30) | Nullable | Periode penghitungan kuota. |
| configuration | JSONB | Nullable | Konfigurasi tambahan jika benar-benar diperlukan. |

Contoh entitlement:

| Entitlement Code | Type | Example Purpose |
|---|---|---|
| `ai.assistant.access` | Feature Access | Mengizinkan penggunaan AI Assistant. |
| `ai.image_analysis.access` | Feature Access | Mengizinkan analisis gambar AI. |
| `ai.usage.limit` | Usage Limit | Membatasi jumlah penggunaan AI. |
| `storage.usage.limit` | Storage Limit | Mengatur batas penyimpanan. |
| `simulator.access` | Feature Access | Mengatur akses simulator. |
| `vehicle_3d.access` | Feature Access | Mengatur akses pengalaman 3D. |

Daftar tersebut merupakan contoh untuk menjelaskan struktur. Entitlement yang benar-benar digunakan dan besaran kuotanya ditentukan berdasarkan keputusan produk.

### 2.7.4. User Plan Assignment

**Table:** `user_plan_assignments`

Entitas ini mencatat plan yang diberikan kepada pengguna.

Pada tahap awal, tabel ini digunakan untuk mengelola Free, Premium, maupun Internal Access tanpa mengharuskan adanya payment gateway.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier assignment. |
| user_id | UUID | Foreign Key, Not Null | Pemilik plan. |
| plan_id | UUID | Foreign Key, Not Null | Plan yang diberikan. |
| assignment_status | VARCHAR(30) | Not Null | Status plan assignment. |
| assignment_source | VARCHAR(30) | Not Null | Sumber pemberian plan. |
| assigned_by | UUID | Foreign Key, Nullable | Pihak yang memberikan plan. |
| valid_from | TIMESTAMPTZ | Not Null | Awal masa berlaku. |
| valid_until | TIMESTAMPTZ | Nullable | Akhir masa berlaku. |
| external_reference | VARCHAR(255) | Nullable | Referensi eksternal jika kelak diperlukan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu assignment dibuat. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Assignment Status:**
- `scheduled`
- `active`
- `expired`
- `cancelled`
- `suspended`

**Assignment Source:**
- `default`
- `admin`
- `internal`
- `payment_provider` — future integration.

Tabel ini menjadi dasar pencatatan hak paket pengguna. Integrasi pembayaran, transaksi, invoice, dan refund belum ditetapkan sebagai kebutuhan implementasi awal.

### 2.7.5. Entitlement Usage

**Table:** `entitlement_usage`

Entitas ini mencatat pemakaian fitur yang memiliki batas penggunaan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier catatan pemakaian. |
| user_id | UUID | Foreign Key, Not Null | Pengguna yang memakai fitur. |
| entitlement_id | UUID | Foreign Key, Not Null | Entitlement yang digunakan. |
| period_start | TIMESTAMPTZ | Not Null | Awal periode penghitungan. |
| period_end | TIMESTAMPTZ | Not Null | Akhir periode penghitungan. |
| used_amount | NUMERIC | Not Null | Jumlah penggunaan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan counter. |

Kombinasi pengguna, entitlement, dan periode harus memiliki aturan keunikan agar satu periode tidak memiliki counter ganda.

**Business Rules:**
- Nilai kuota ditentukan oleh konfigurasi entitlement.
- Penggunaan harus diperiksa melalui backend.
- Penggunaan yang melewati kuota harus ditolak atau ditangani sesuai kebijakan fitur.
- Sistem harus membedakan entitlement yang tidak tersedia dengan entitlement yang sudah mencapai batas.
- Kuota tidak boleh diasumsikan sama untuk seluruh plan.
- Aturan reset periode dan pencatatan penggunaan ditetapkan oleh domain terkait.

---

## 2.8. Authentication & Access Audit

### 2.8.1. Authentication Events

**Table:** `authentication_events`

Entitas ini mencatat aktivitas autentikasi dan peristiwa keamanan terkait akun.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier event. |
| user_id | UUID | Foreign Key, Nullable | Akun yang terkait jika diketahui. |
| identity_id | UUID | Foreign Key, Nullable | Identitas login yang digunakan. |
| session_id | UUID | Foreign Key, Nullable | Sesi yang terkait. |
| event_type | VARCHAR(50) | Not Null | Jenis peristiwa. |
| result | VARCHAR(30) | Not Null | Hasil aktivitas. |
| occurred_at | TIMESTAMPTZ | Not Null | Waktu peristiwa. |
| metadata | JSONB | Nullable | Informasi tambahan yang tidak sensitif. |

Contoh event:
- Login successful.
- Login failed.
- Logout.
- Session revoked.
- Password changed.
- Password reset requested.
- Email verified.
- Account suspended.
- Identity linked.

Jangan menyimpan password, raw token, OTP, atau secret ke dalam metadata event.

### 2.8.2. Access Audit Events

**Table:** `access_audit_events`

Entitas ini mencatat perubahan penting terhadap role, permission, status akun, dan plan assignment.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier event. |
| actor_user_id | UUID | Foreign Key, Nullable | Pihak yang melakukan tindakan. |
| target_user_id | UUID | Foreign Key, Nullable | Akun yang menjadi target. |
| action_type | VARCHAR(80) | Not Null | Jenis perubahan akses. |
| target_type | VARCHAR(80) | Not Null | Jenis entitas yang diubah. |
| target_id | UUID | Nullable | Identifier entitas target. |
| reason | TEXT | Nullable | Alasan perubahan. |
| metadata | JSONB | Nullable | Detail perubahan yang aman. |
| created_at | TIMESTAMPTZ | Not Null | Waktu kejadian. |

Aktivitas yang perlu dicatat antara lain:
- Pemberian atau pencabutan role.
- Perubahan permission.
- Penangguhan akun.
- Perubahan status akun.
- Pemberian atau pencabutan plan.
- Perubahan entitlement.
- Tindakan administratif sensitif.

Data audit harus dilindungi dari modifikasi tidak sah dan memiliki retensi sesuai kebijakan sistem.

---

## 2.9. Entity Relationship Diagram

Diagram berikut merangkum hubungan utama Identity & Access.

```mermaid
erDiagram
    USERS ||--o| USER_PROFILES : has
    USERS ||--o| USER_PREFERENCES : has

    USERS ||--o{ USER_IDENTITIES : owns
    USER_IDENTITIES ||--o| USER_CREDENTIALS : may_have
    USERS ||--o{ USER_SESSIONS : creates
    USERS ||--o{ IDENTITY_CHALLENGES : requests

    USERS ||--o{ USER_ROLES : receives
    ROLES ||--o{ USER_ROLES : assigned
    ROLES ||--o{ ROLE_PERMISSIONS : grants
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : included

    ACCESS_PLANS ||--o{ PLAN_ENTITLEMENTS : contains
    ENTITLEMENTS ||--o{ PLAN_ENTITLEMENTS : belongs
    USERS ||--o{ USER_PLAN_ASSIGNMENTS : receives
    ACCESS_PLANS ||--o{ USER_PLAN_ASSIGNMENTS : assigned

    USERS ||--o{ ENTITLEMENT_USAGE : consumes
    ENTITLEMENTS ||--o{ ENTITLEMENT_USAGE : tracks

    USERS ||--o{ AUTHENTICATION_EVENTS : generates
    USERS ||--o{ ACCESS_AUDIT_EVENTS : participates
```

**Important Relationship Rules:**

| Relationship | Cardinality | Description |
|---|---|---|
| User — User Profile | 1 : 0..1 | Satu akun memiliki maksimal satu profil. |
| User — User Identity | 1 : N | Satu akun dapat memiliki beberapa metode login. |
| User Identity — Credentials | 1 : 0..1 | Tidak seluruh identity menggunakan password lokal. |
| User — User Session | 1 : N | Satu akun dapat memiliki beberapa sesi. |
| User — User Role | 1 : N | Satu akun dapat menerima beberapa role. |
| Role — Permission | M : N | Role memiliki banyak permission. |
| Access Plan — Entitlement | M : N | Satu plan dapat memberikan beberapa entitlement. |
| User — Plan Assignment | 1 : N | Riwayat pemberian plan disimpan per akun. |
| User — Entitlement Usage | 1 : N | Pemakaian entitlement dicatat berdasarkan periode. |

---

## 2.10. Account Lifecycle & Data Rules

### 2.10.1. Registration Flow

Alur konseptual pendaftaran akun:

1. Pengguna mengirim informasi registrasi.
2. Sistem memeriksa format dan keunikan identitas.
3. Sistem membuat record akun dan identitas.
4. Kredensial disimpan melalui mekanisme yang aman jika menggunakan email/password.
5. Sistem menjalankan verifikasi email apabila diwajibkan.
6. Setelah memenuhi syarat, akun menjadi aktif.
7. Sistem memberikan role Registered User.
8. Sistem memberikan akses dasar melalui plan Free sesuai kebijakan produk.

Registrasi menggunakan Google mengikuti proses verifikasi identity provider dan aturan pengaitan akun yang aman.

### 2.10.2. Login Flow

1. Pengguna mengirim kredensial atau memulai autentikasi melalui provider.
2. Sistem memvalidasi identitas.
3. Sistem memeriksa status akun.
4. Jika valid, sistem membuat sesi.
5. Sistem mencatat peristiwa autentikasi.
6. Backend memproses hak akses ketika pengguna mengakses resource atau fitur.

### 2.10.3. Account Recovery Flow

Pemulihan akun harus:
- Memverifikasi kepemilikan identitas.
- Menggunakan challenge yang memiliki masa berlaku.
- Membatasi percobaan.
- Menghindari kebocoran informasi apakah suatu alamat email terdaftar.
- Mencatat peristiwa keamanan yang relevan.
- Memungkinkan sesi lama dicabut ketika dibutuhkan.

### 2.10.4. Account Status Impact

| Account Status | Authentication | Protected Access |
|---|---|---|
| Pending Verification | Terbatas sesuai alur verifikasi. | Tidak memperoleh akses penuh. |
| Active | Diperbolehkan. | Mengikuti role dan entitlement. |
| Suspended | Ditolak atau dibatasi. | Ditolak sesuai aturan penangguhan. |
| Deactivated | Tidak diperbolehkan. | Tidak diperbolehkan. |
| Pending Deletion | Dibatasi sesuai proses penghapusan. | Tidak memperoleh akses normal. |

### 2.10.5. User Data Ownership

Data personal harus mengacu kepada `users.id`.

Contoh:
- Personal Garage.
- Saved Vehicles.
- Saved Comparisons.
- Personal Notes.
- Maintenance Records.
- Learning Progress.
- AI Conversation History.
- Notification Preferences.

Data tersebut tidak boleh dapat diakses atau diubah oleh akun lain kecuali melalui permission dan alur administratif yang sah.

### 2.10.6. Guest Access

Guest dapat menggunakan fitur publik tanpa membuat akun permanen.

Contohnya:
- Melihat katalog publik.
- Membaca artikel publik.
- Mengeksplorasi halaman informasi.
- Mengirim feedback melalui mekanisme guest feedback yang diizinkan.

Untuk feedback dari Guest, hubungan ke `users.id` dapat bernilai null. Informasi kontak yang diberikan pengguna tamu dikelola oleh domain Feedback, bukan dengan membuat akun palsu.

---

## 2.11. Data Integrity & Constraints

Aturan integritas utama untuk domain Identity & Access:

| No. | Rule | Purpose |
|---:|---|---|
| 1 | User ID harus unik dan stabil. | Menghindari konflik identitas akun. |
| 2 | Identity provider subject harus unik per provider. | Mencegah identitas login ganda. |
| 3 | Email login harus memenuhi aturan normalisasi dan keunikan. | Mencegah duplikasi alamat login. |
| 4 | Password hanya boleh disimpan sebagai hash. | Melindungi kredensial. |
| 5 | Session token tidak disimpan dalam bentuk mentah. | Mengurangi dampak kebocoran database. |
| 6 | Session yang expired atau revoked tidak boleh aktif kembali. | Menjaga validitas sesi. |
| 7 | User Role tidak boleh memiliki assignment duplikat dalam scope yang sama. | Menjaga konsistensi RBAC. |
| 8 | Kombinasi Role Permission harus unik. | Mencegah permission ganda. |
| 9 | Plan Entitlement harus memiliki kombinasi unik. | Mencegah entitlement ganda dalam satu plan. |
| 10 | Quota usage harus konsisten berdasarkan user, entitlement, dan periode. | Mencegah penghitungan penggunaan yang salah. |
| 11 | Akun suspended atau deactivated tidak boleh mendapat akses normal. | Menegakkan account lifecycle. |
| 12 | Perubahan akses sensitif harus dapat diaudit. | Menjaga akuntabilitas administrasi. |

Foreign key harus digunakan untuk menjaga relasi. Penghapusan entitas identitas dan akses tidak boleh secara otomatis menghilangkan catatan audit yang perlu dipertahankan.

Strategi cascade, restrict, soft delete, anonymization, dan retensi akan ditetapkan bersama kebutuhan `SECURITY_ARCHITECTURE.md` dan bagian data lifecycle.

---

## 2.12. Initial Access Examples

Contoh berikut menunjukkan bagaimana Role, Permission, dan Entitlement bekerja bersama.

| Scenario | Role | Permission / Ownership | Entitlement | Expected Result |
|---|---|---|---|---|
| Guest membuka katalog publik | Guest | Public read | Public access | Diizinkan |
| Registered User menyimpan kendaraan | Registered User | Garage create | Garage access | Diizinkan |
| Registered User melihat catatan sendiri | Registered User | Owner check | Personal workspace access | Diizinkan |
| Registered User membaca catatan pengguna lain | Registered User | Owner check gagal | Tidak relevan | Ditolak |
| Developer menggunakan fitur internal pada environment yang diizinkan | Developer | Internal development permission | Internal Access jika diperlukan | Diizinkan sesuai scope |
| Tester menjalankan pengujian fitur | Tester | Testing permission | Internal Access jika diperlukan | Diizinkan sesuai scope |
| Premium User menggunakan fitur yang termasuk paketnya | Registered User | Fitur permission terpenuhi | Premium entitlement | Diizinkan |
| Premium User mencoba mengakses panel administrasi | Registered User | Admin permission tidak tersedia | Premium | Ditolak |
| Administrator mengubah data sesuai kewenangannya | Administrator | Admin permission terpenuhi | Tidak otomatis bergantung Premium | Diizinkan |

Tabel ini merupakan contoh prinsip evaluasi akses, bukan permission matrix final.

---

## 2.13. Implementation Boundaries

### Included in Initial Data Model

Fondasi data yang perlu dipersiapkan:
- User accounts.
- User identities.
- Email/password credentials.
- Session management.
- Email verification and recovery challenges.
- Roles and permissions.
- User role assignments.
- Access plans.
- Plan entitlements.
- User plan assignments.
- Entitlement usage.
- Authentication and access audit records.

### Future Expansion

Kapabilitas yang dapat dikembangkan berdasarkan kebutuhan:
- Multi-factor authentication (MFA).
- Additional OAuth providers.
- Advanced session/device management.
- User-specific entitlement overrides.
- Automated subscription billing.
- Payment transactions and invoices.
- Advanced organization/team access.
- More granular permission scopes.

Future expansion tidak berarti seluruh entitas tambahan harus dibuat atau diaktifkan pada tahap awal.

### External Boundaries

`DATA_MODEL.md` mendefinisikan struktur data secara konseptual dan logis.

Detail berikut akan dibahas pada dokumen lain:
- Teknik hashing, token lifecycle, dan session security: `SECURITY_ARCHITECTURE.md`.
- Endpoint registrasi, login, logout, dan account recovery: `API_SPECIFICATION.md`.
- Implementasi middleware dan policy authorization: `SECURITY_ARCHITECTURE.md` dan `API_SPECIFICATION.md`.
- Matriks pengujian autentikasi dan hak akses: `TESTING_STRATEGY.md`.

---

## 2.14. Initial Decisions for Review

Sebelum melanjutkan ke domain berikutnya, keputusan berikut perlu ditinjau.

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | `users` menjadi entitas utama akun. | Menyediakan satu referensi stabil bagi seluruh data personal. |
| 2 | Login identity dipisahkan dari user profile. | Satu akun dapat menggunakan beberapa metode autentikasi. |
| 3 | Email/password dan Google menjadi metode autentikasi awal. | Sesuai kebutuhan autentikasi yang tercantum dalam arsitektur. |
| 4 | Credential password dipisahkan dari identitas dan profil. | Menjaga pemisahan tanggung jawab serta keamanan data. |
| 5 | Guest menjadi konteks akses anonim, bukan akun permanen. | Menghindari pembuatan akun semu untuk pengunjung. |
| 6 | Satu pengguna dapat memiliki beberapa role. | Mendukung kebutuhan tugas yang berbeda. |
| 7 | Developer dan Tester memperoleh akses terbatas sesuai environment dan tugas. | Mencegah pemberian kewenangan administrator secara otomatis. |
| 8 | Role dan Permission dipisahkan dari Access Plan dan Entitlement. | Memisahkan kewenangan administratif dari hak fitur produk. |
| 9 | Free, Premium, dan Internal Access dikelola melalui Access Plan. | Mendukung strategi Free-first dan pengembangan hak akses internal. |
| 10 | User Plan Assignment disiapkan tanpa mengharuskan pembayaran otomatis. | Monetisasi dan payment gateway belum menjadi kebutuhan implementasi awal. |
| 11 | Penggunaan fitur yang dibatasi dicatat melalui Entitlement Usage. | Mendukung pemeriksaan kuota dari backend. |
| 12 | Aktivitas autentikasi dan perubahan akses dicatat. | Mendukung keamanan dan audit. |

**Open Decisions:**
- Matriks permission final untuk setiap role.
- Apakah seluruh pengguna wajib melakukan verifikasi email sebelum mengakses fitur tertentu.
- Kebijakan jumlah sesi aktif dan masa berlaku sesi.
- Detail masa berlaku Free/Premium dan mekanisme perpanjangan.
- Nilai kuota setiap entitlement.
- Kebijakan retensi dan penghapusan akun.
- Ruang lingkup akses developer/tester pada setiap environment.

Hal-hal tersebut harus diselaraskan dengan Open Decisions pada PRD dan pembahasan `SECURITY_ARCHITECTURE.md`. Jangan menetapkan angka kuota, harga, atau masa berlaku paket sebelum keputusan produk disepakati.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 03 — Automotive Catalog & Vehicle Identity

**Core Principle:**

Identity & Access TORQMETRA harus memastikan setiap pengguna memiliki identitas yang jelas, setiap tindakan diperiksa berdasarkan kewenangan yang tepat, dan hak akses fitur tidak tercampur dengan peran administratif.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# 03. AUTOMOTIVE CATALOG & VEHICLE IDENTITY DATA MODEL

**Document:** `DATA_MODEL.md`
**Section:** 03 — Automotive Catalog & Vehicle Identity
**Domain:** Automotive Encyclopedia
**Status:** Draft for Review

---

## 3.1. Overview

Automotive Catalog merupakan pusat penyimpanan identitas kendaraan kanonis TORQMETRA.

Domain ini mengelola struktur identitas kendaraan dari produsen dan merek hingga model, generasi, varian, dan konfigurasi kendaraan.

Struktur ini menjadi fondasi bagi berbagai modul lain, seperti:
- Automotive AI Intelligence.
- Vehicle Comparison & Intelligence.
- Race & Performance Simulator.
- Interactive 3D Vehicle Experience.
- TORQMETRA WORLD.
- Maintenance & Ownership Center.
- Modification & Tuning Intelligence.
- User Workspace & Personal Garage.

Setiap modul tersebut menggunakan identifier kendaraan dari Automotive Catalog sebagai referensi utama.

### 3.1.1. Main Objectives

1. Menyediakan identitas kendaraan global secara terstruktur.
2. Mencegah duplikasi identitas kendaraan.
3. Membedakan produsen, merek, model, generasi, varian, dan konfigurasi.
4. Mempertahankan konteks tahun model dan pasar.
5. Mendukung kendaraan produksi, historis, prototype, dan motorsport yang masuk cakupan produk.
6. Mendukung alias, kode generasi, nama lokal, dan identitas historis.
7. Mendukung klasifikasi kendaraan secara multidimensional.
8. Menyediakan referensi yang konsisten untuk spesifikasi dan seluruh modul terkait.

### 3.1.2. Related Requirements

| Requirement ID | Requirement |
|---|---|
| FR-001 | Automotive Catalog & Identity Hierarchy |
| FR-002 | Vehicle Classification & Common Information |
| FR-003 | Detailed Vehicle Specifications |
| FR-004 | Source, Verification & Vehicle Media |

---

## 3.2. Core Vehicle Identity Hierarchy

### 3.2.1. Main Entity Hierarchy

Struktur utama identitas kendaraan TORQMETRA adalah:

**Manufacturer → Brand → Vehicle Model → Vehicle Generation → Vehicle Variant → Vehicle Configuration**

Masing-masing entitas memiliki fungsi yang berbeda.

| Entity | Responsibility | Example |
|---|---|---|
| Manufacturer | Perusahaan atau organisasi yang memiliki hubungan produksi, pengelolaan, atau kepemilikan dengan suatu brand. | Toyota Motor Corporation |
| Brand | Identitas merek yang digunakan untuk memasarkan kendaraan. | Toyota |
| Vehicle Model | Lini atau nama model kendaraan. | Corolla |
| Vehicle Generation | Generasi tertentu dari sebuah model. | Corolla E210 |
| Vehicle Variant | Trim, grade, atau versi komersial kendaraan dalam suatu generasi. | Corolla 1.8 Hybrid |
| Vehicle Configuration | Konfigurasi teknis kendaraan yang lebih spesifik berdasarkan tahun model dan kombinasi karakteristiknya. | Corolla 1.8 Hybrid, Model Year 2024 |

Hierarki tersebut menjadi struktur identitas utama, tetapi hubungan Manufacturer dan Brand tidak selalu satu arah sederhana. Karena itu, hubungan perusahaan dan merek akan menggunakan entitas penghubung tersendiri.

### 3.2.2. Why These Entities Must Be Separated

Misalnya TORQMETRA menyimpan informasi Toyota Corolla.

Informasi tersebut tidak cukup direpresentasikan melalui satu record bernama `Toyota Corolla`, karena:

- Toyota merupakan brand.
- Corolla merupakan vehicle model.
- Corolla E210 merupakan generation.
- Corolla 1.8 Hybrid merupakan salah satu variant.
- Konfigurasi model year 2024 untuk pasar tertentu dapat memiliki spesifikasi berbeda dari konfigurasi di pasar lain.

Dengan pemisahan ini, sistem dapat menyimpan informasi secara tepat tanpa mengulang seluruh data identitas kendaraan.

### 3.2.3. Identity Reference Rules

1. Manufacturer dan Brand tidak boleh digabung menjadi satu entitas.
2. Satu Brand dapat memiliki banyak Vehicle Model.
3. Satu Vehicle Model dapat mempunyai beberapa Generation.
4. Satu Generation dapat mempunyai beberapa Variant.
5. Satu Variant dapat mempunyai beberapa Vehicle Configuration.
6. Setiap konfigurasi harus mempunyai referensi yang jelas ke varian dan generasinya.
7. Nama tampilan bukan satu-satunya identifier.
8. Perbedaan pasar tidak otomatis berarti kendaraan harus dibuat sebagai model baru.
9. Informasi historis harus tetap dapat ditelusuri tanpa membuat identitas duplikat.

---

## 3.3. Manufacturer Data Model

### 3.3.1. Manufacturer

**Table:** `manufacturers`

Manufacturer merepresentasikan perusahaan atau organisasi yang memiliki hubungan relevan dengan produksi, pengembangan, atau pengelolaan kendaraan.

Entitas ini berbeda dari Brand yang merupakan identitas merek kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier internal manufacturer. |
| name | VARCHAR(180) | Not Null | Nama resmi atau nama utama perusahaan. |
| slug | VARCHAR(200) | Unique, Not Null | Identifier untuk kebutuhan URL. |
| description | TEXT | Nullable | Deskripsi perusahaan. |
| website_url | TEXT | Nullable | Website resmi. |
| lifecycle_status | VARCHAR(30) | Not Null | Status operasional perusahaan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan record. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan terakhir. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan bila berlaku. |

**Suggested Lifecycle Status:**

- `active`
- `inactive`
- `merged`
- `dissolved`
- `historical`

Status tersebut membedakan kondisi perusahaan dan tidak boleh digunakan untuk menentukan status Brand secara otomatis.

**Business Rules:**
- Manufacturer harus memiliki identifier internal yang unik.
- Nama perusahaan dapat berubah tanpa harus membuat identitas baru apabila entitas hukumnya tetap sama.
- Perusahaan hasil merger atau restrukturisasi dapat dicatat sebagai entitas berbeda apabila identitas organisasinya memang berbeda.
- Riwayat hubungan perusahaan dengan Brand disimpan pada tabel relasi Manufacturer–Brand.

### 3.3.2. Manufacturer Aliases

**Table:** `manufacturer_aliases`

Alias digunakan untuk menyimpan nama alternatif, singkatan, atau nama historis perusahaan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| manufacturer_id | UUID | Foreign Key, Not Null | Manufacturer yang memiliki alias. |
| alias_name | VARCHAR(180) | Not Null | Nama alternatif. |
| normalized_alias | VARCHAR(180) | Not Null | Bentuk nama yang dinormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| valid_from | DATE | Nullable | Awal periode penggunaan. |
| valid_until | DATE | Nullable | Akhir periode penggunaan. |

Alias membantu pencarian dan pencocokan data tanpa membuat record Manufacturer baru untuk setiap variasi nama.

---

## 3.4. Brand Data Model

### 3.4.1. Brand

**Table:** `brands`

Brand merupakan identitas merek kendaraan yang dikenal pengguna dan digunakan untuk mengelompokkan berbagai Vehicle Model.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier internal brand. |
| name | VARCHAR(150) | Not Null | Nama brand. |
| slug | VARCHAR(180) | Unique, Not Null | Identifier URL. |
| description | TEXT | Nullable | Deskripsi brand. |
| official_website_url | TEXT | Nullable | Website resmi brand. |
| lifecycle_status | VARCHAR(30) | Not Null | Status operasional atau historis brand. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan jika berlaku. |

**Suggested Lifecycle Status:**

- `active`
- `discontinued`
- `historical`
- `inactive`

Informasi negara asal brand, kantor pusat, serta lokasi produksi dan pengembangan tidak dimasukkan sebagai satu atribut yang dianggap saling menggantikan.

Konteks geografis tersebut akan menggunakan data geografis bersama yang dibahas pada Section 07 — Global Explorer & Geographical Data.

### 3.4.2. Manufacturer–Brand Relationships

**Table:** `manufacturer_brand_relationships`

Relasi ini menghubungkan Manufacturer dengan Brand melalui jenis hubungan dan periode berlakunya.

Dibutuhkan karena sebuah brand dapat:
- Dimiliki oleh perusahaan tertentu.
- Berada di bawah perusahaan induk.
- Diproduksi oleh perusahaan lain berdasarkan perjanjian.
- Memiliki hubungan distribusi atau lisensi.
- Mengalami perubahan kepemilikan sepanjang sejarahnya.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan. |
| manufacturer_id | UUID | Foreign Key, Not Null | Manufacturer terkait. |
| brand_id | UUID | Foreign Key, Not Null | Brand terkait. |
| relationship_type | VARCHAR(40) | Not Null | Jenis hubungan. |
| valid_from | DATE | Nullable | Awal periode hubungan. |
| valid_until | DATE | Nullable | Akhir periode hubungan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan record. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Relationship Types:**

- `owner`
- `parent_company`
- `manufacturer`
- `licensed_manufacturer`
- `distributor`
- `joint_venture`
- `other`

Nilai dan definisi final dapat disesuaikan dengan kasus yang benar-benar ditemukan dalam sumber otomotif.

**Business Rules:**
- Satu Manufacturer dapat memiliki hubungan dengan banyak Brand.
- Satu Brand dapat mempunyai beberapa hubungan Manufacturer sepanjang sejarahnya.
- Perubahan kepemilikan tidak boleh menghapus hubungan historis.
- Jenis hubungan harus dapat dibedakan.
- Hubungan masa lalu dan hubungan aktif tidak boleh dianggap sama.
- Manufacturer yang memproduksi kendaraan belum tentu merupakan pemilik Brand.

### 3.4.3. Brand Aliases

**Table:** `brand_aliases`

Menyimpan variasi nama brand, nama historis, nama lokal, dan singkatan yang relevan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| brand_id | UUID | Foreign Key, Not Null | Brand pemilik alias. |
| alias_name | VARCHAR(150) | Not Null | Nama alternatif. |
| normalized_alias | VARCHAR(150) | Not Null | Nama yang dinormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| market_id | UUID | Foreign Key, Nullable | Market tempat alias digunakan. |
| valid_from | DATE | Nullable | Awal penggunaan alias. |
| valid_until | DATE | Nullable | Akhir penggunaan alias. |

Alias tidak mengubah identitas utama brand. Sistem tetap menggunakan `brand_id` yang sama.

---

## 3.5. Vehicle Model Data Model

### 3.5.1. Vehicle Models

**Table:** `vehicle_models`

Vehicle Model merepresentasikan lini kendaraan yang berada di bawah suatu Brand.

Contohnya:
- Toyota Corolla.
- Honda Civic.
- Mitsubishi Triton.
- Ford Mustang.
- Nissan GT-R.

Satu model dapat mempunyai beberapa generasi dan berbagai varian.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier internal model. |
| brand_id | UUID | Foreign Key, Not Null | Brand pemilik model. |
| name | VARCHAR(160) | Not Null | Nama utama model. |
| slug | VARCHAR(200) | Not Null | Identifier URL dalam scope brand. |
| model_code | VARCHAR(100) | Nullable | Kode model dari manufacturer jika tersedia. |
| model_kind | VARCHAR(30) | Not Null | Jenis model kendaraan. |
| lifecycle_status | VARCHAR(30) | Not Null | Status model. |
| description | TEXT | Nullable | Deskripsi umum model. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan record. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan. |

**Model Kind:**

| Value | Description |
|---|---|
| `production` | Model kendaraan produksi. |
| `concept` | Kendaraan konsep. |
| `prototype` | Kendaraan prototype. |
| `experimental` | Kendaraan eksperimen. |
| `motorsport` | Model kendaraan yang dirancang sebagai kendaraan motorsport. |

Pemisahan jenis model diperlukan agar kendaraan konsep dan motorsport tidak disamakan secara otomatis dengan kendaraan produksi reguler.

**Lifecycle Status:**
- `active`
- `discontinued`
- `historical`
- `archived`

Status lifecycle berbeda dari `model_kind`. Model produksi yang sudah tidak dibuat tetap merupakan model produksi, tetapi statusnya dapat berubah menjadi discontinued.

**Business Rules:**
- Setiap Vehicle Model harus terkait dengan satu Brand.
- Satu Brand dapat memiliki banyak Vehicle Model.
- Nama model tidak harus unik secara global.
- Kombinasi identitas model harus mempertimbangkan Brand, model code, dan konteks historisnya.
- Penggantian nama model tidak boleh otomatis menghasilkan model baru apabila identitas produk masih sama.
- Model baru harus dibuat apabila terdapat identitas produk berbeda yang memang perlu dipisahkan.

### 3.5.2. Vehicle Model Aliases

**Table:** `vehicle_model_aliases`

Menyimpan nama alternatif atau identitas model yang digunakan pada pasar maupun periode berbeda.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| vehicle_model_id | UUID | Foreign Key, Not Null | Model pemilik alias. |
| alias_name | VARCHAR(160) | Not Null | Nama alternatif. |
| normalized_alias | VARCHAR(160) | Not Null | Bentuk nama ternormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| market_id | UUID | Foreign Key, Nullable | Market tempat nama digunakan. |
| valid_from | DATE | Nullable | Awal penggunaan. |
| valid_until | DATE | Nullable | Akhir penggunaan. |

**Alias Types:**
- `official_name`
- `local_name`
- `historical_name`
- `marketing_name`
- `abbreviation`
- `common_name`

Alias dapat digunakan untuk pencarian lintas bahasa, ejaan, atau pasar.

Satu nama yang sama tidak otomatis berarti dua model adalah kendaraan yang sama. Pencocokan harus mempertimbangkan brand, generation, waktu, dan konteks pasar.

### 3.5.3. Vehicle Model Relationships

**Table:** `vehicle_model_relationships`

Tabel ini bersifat pendukung untuk menghubungkan dua model yang memiliki hubungan historis atau teknis.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan. |
| source_model_id | UUID | Foreign Key, Not Null | Model asal hubungan. |
| target_model_id | UUID | Foreign Key, Not Null | Model tujuan hubungan. |
| relationship_type | VARCHAR(40) | Not Null | Jenis hubungan. |
| description | TEXT | Nullable | Keterangan hubungan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |

**Example Relationship Types:**
- `successor_of`
- `predecessor_of`
- `rebadged_as`
- `shared_platform_with`
- `related_model`

Tabel ini membantu menjelaskan hubungan antar-model tanpa menggabungkan identitas yang sebenarnya berbeda.

Contohnya, kendaraan yang menggunakan platform sama atau merupakan hasil rebadging tetap dapat memiliki Vehicle Model yang berbeda.

Relasi ini tidak perlu diisi apabila hubungan antarmodel belum didukung sumber yang memadai.

---

## 3.6. Vehicle Generation Data Model

### 3.6.1. Vehicle Generations

**Table:** `vehicle_generations`

Generation merupakan periode atau generasi pengembangan suatu Vehicle Model.

Contohnya:
- Honda Civic FK8.
- Honda Civic FL5.
- Toyota Corolla E210.
- BMW 3 Series E46.

Generation code menjadi bagian penting dalam identitas otomotif karena sering digunakan oleh manufacturer, media, komunitas, dan pengguna.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier generation. |
| vehicle_model_id | UUID | Foreign Key, Not Null | Model induk. |
| generation_name | VARCHAR(160) | Not Null | Nama generasi. |
| generation_code | VARCHAR(100) | Nullable | Kode generasi resmi atau umum. |
| generation_sequence | INTEGER | Nullable | Urutan generasi dalam model. |
| production_start_year | SMALLINT | Nullable | Tahun awal produksi yang diketahui. |
| production_end_year | SMALLINT | Nullable | Tahun akhir produksi yang diketahui. |
| lifecycle_status | VARCHAR(30) | Not Null | Status generasi. |
| description | TEXT | Nullable | Deskripsi generasi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Business Rules:**
- Satu Vehicle Model dapat memiliki banyak Generation.
- Setiap Generation harus terkait dengan satu Vehicle Model.
- Generation code tidak harus unik secara global.
- Kode generasi seperti FK8 dan FL5 harus disimpan sebagai identitas atau alias yang dapat dicari.
- Tahun produksi generasi dapat berbeda berdasarkan pasar dan fasilitas produksi.
- Rentang tahun global merupakan informasi umum dan tidak boleh digunakan untuk menggantikan periode produksi spesifik pasar apabila tersedia.
- Generation yang sudah berakhir tetap disimpan sebagai data historis.

### 3.6.2. Generation Aliases

**Table:** `vehicle_generation_aliases`

Menyimpan nama atau kode alternatif untuk suatu generation.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| generation_id | UUID | Foreign Key, Not Null | Generation pemilik alias. |
| alias_name | VARCHAR(160) | Not Null | Nama atau kode alternatif. |
| normalized_alias | VARCHAR(160) | Not Null | Bentuk alias ternormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| market_id | UUID | Foreign Key, Nullable | Market terkait. |
| valid_from | DATE | Nullable | Awal penggunaan. |
| valid_until | DATE | Nullable | Akhir penggunaan. |

Alias generation mendukung pencarian melalui:
- Kode chassis atau generation code.
- Nama generasi yang digunakan manufacturer.
- Penamaan yang dikenal komunitas.
- Penamaan regional yang relevan.

Namun, kode yang hanya menunjukkan komponen atau platform tidak boleh otomatis dianggap sebagai generation code tanpa validasi.

---

## 3.7. Vehicle Variant Data Model

### 3.7.1. Vehicle Variants

**Table:** `vehicle_variants`

Variant merupakan grade, trim, atau versi komersial kendaraan yang berada di bawah suatu Generation.

Contohnya:
- Corolla G.
- Corolla V.
- Civic Type R.
- Mustang GT.
- Triton Ultimate.

Satu generation dapat memiliki beberapa variant.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier variant. |
| generation_id | UUID | Foreign Key, Not Null | Generation induk. |
| name | VARCHAR(160) | Not Null | Nama utama variant. |
| variant_code | VARCHAR(100) | Nullable | Kode variant dari manufacturer jika tersedia. |
| variant_kind | VARCHAR(40) | Not Null | Jenis variant. |
| lifecycle_status | VARCHAR(30) | Not Null | Status variant. |
| description | TEXT | Nullable | Deskripsi variant. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan. |

**Variant Kind:**
- `standard_trim`
- `performance_trim`
- `luxury_trim`
- `special_edition`
- `limited_edition`
- `market_specific_trim`
- `other`

Jenis di atas adalah klasifikasi awal. Tidak semua manufacturer menggunakan terminologi trim yang sama.

**Business Rules:**
- Setiap Variant harus terkait dengan satu Generation.
- Satu Generation dapat mempunyai beberapa Variant.
- Nama variant tidak harus unik secara global.
- Variant harus dibedakan ketika manufacturer memang memperlakukannya sebagai versi atau grade berbeda.
- Perbedaan nama pemasaran di pasar berbeda tidak selalu berarti harus membuat variant baru.
- Variant tidak boleh digunakan untuk menggantikan seluruh rincian konfigurasi teknis.

### 3.7.2. Vehicle Variant Aliases

**Table:** `vehicle_variant_aliases`

Menyimpan nama alternatif atau penamaan variant berdasarkan pasar, bahasa, dan periode.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| variant_id | UUID | Foreign Key, Not Null | Variant pemilik alias. |
| alias_name | VARCHAR(160) | Not Null | Nama alternatif. |
| normalized_alias | VARCHAR(160) | Not Null | Bentuk nama ternormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| market_id | UUID | Foreign Key, Nullable | Market terkait. |
| valid_from | DATE | Nullable | Awal penggunaan. |
| valid_until | DATE | Nullable | Akhir penggunaan. |

Nama lokal suatu variant dapat disimpan di sini apabila identitas variant-nya memang sama.

Apabila perbedaan nama mencerminkan kendaraan dengan konfigurasi atau identitas komersial yang benar-benar berbeda, sistem harus meninjau apakah dibutuhkan variant terpisah.

---

## 3.8. Vehicle Configuration Data Model

### 3.8.1. Vehicle Configurations

**Table:** `vehicle_configurations`

Vehicle Configuration merupakan representasi konfigurasi kendaraan yang lebih spesifik dalam suatu Variant.

Entitas ini menjadi referensi penting bagi spesifikasi teknis, perbandingan, simulasi, dan fitur analisis lainnya.

Contoh perbedaan konfigurasi:
- Model year berbeda.
- Mesin atau motor penggerak berbeda.
- Kombinasi drivetrain berbeda.
- Transmisi berbeda.
- Kombinasi teknis yang dipasarkan sebagai konfigurasi berbeda.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier konfigurasi. |
| variant_id | UUID | Foreign Key, Not Null | Variant induk. |
| configuration_name | VARCHAR(180) | Nullable | Nama konfigurasi. |
| configuration_code | VARCHAR(100) | Nullable | Kode konfigurasi resmi jika tersedia. |
| model_year | SMALLINT | Nullable | Tahun model. |
| configuration_status | VARCHAR(30) | Not Null | Status konfigurasi. |
| description | TEXT | Nullable | Deskripsi konfigurasi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

`model_year` dapat bernilai null hanya ketika tahun model memang tidak relevan, belum dapat dipastikan, atau tidak tersedia dalam sumber. Kondisi tersebut harus dibedakan dari nilai tahun yang diketahui.

**Configuration Status:**
- `active`
- `discontinued`
- `historical`
- `archived`

### 3.8.2. Definition of a Separate Configuration

Tidak setiap perbedaan kecil harus menghasilkan Vehicle Configuration baru.

Konfigurasi baru perlu dipertimbangkan ketika perbedaan memiliki dampak yang relevan terhadap identitas teknis atau penggunaan kendaraan.

Contoh alasan membuat konfigurasi berbeda:
- Perbedaan mesin atau motor penggerak.
- Perbedaan kapasitas atau teknologi powertrain.
- Perbedaan transmisi.
- Perbedaan sistem penggerak.
- Perbedaan spesifikasi homologasi.
- Perbedaan konfigurasi teknis yang berpengaruh terhadap hasil perbandingan atau simulasi.

Sebaliknya, perubahan warna, aksesoris kosmetik, atau paket tampilan tidak otomatis memerlukan konfigurasi baru apabila tidak mengubah identitas teknis yang menjadi dasar produk.

### 3.8.3. Model Year vs. Production Year

Kedua informasi ini harus dipisahkan.

| Term | Meaning |
|---|---|
| Model Year | Tahun model yang digunakan untuk mengidentifikasi versi kendaraan. |
| Production Year | Tahun kendaraan benar-benar diproduksi. |

Model year tidak boleh otomatis disimpulkan dari tahun produksi.

Launch year dan first registration year juga merupakan informasi berbeda. Detail atribut waktunya akan dikembangkan lebih lanjut pada Section 04 — Vehicle Specifications & Technical Attributes apabila diperlukan dalam kelompok Vehicle Identity.

### 3.8.4. Vehicle Configuration as Canonical Specification Reference

Aturan utama:
- Spesifikasi teknis harus mengacu pada `vehicle_configuration_id` apabila konfigurasi diketahui.
- Perbandingan harus menggunakan konfigurasi yang sesuai.
- Simulasi harus menggunakan konfigurasi yang memiliki data input yang diperlukan.
- AI harus mengetahui konteks konfigurasi saat menjelaskan spesifikasi.
- Data yang hanya diketahui pada tingkat Variant atau Generation harus ditandai sebagai data dengan tingkat spesifisitas lebih rendah.
- Sistem tidak boleh mengarang konfigurasi yang belum didukung informasi yang memadai.

Atribut teknis seperti mesin, motor listrik, transmisi, dimensi, bobot, performa, serta keselamatan akan dirinci pada Section 04, bukan digandakan sebagai kolom bebas di tabel konfigurasi.

### 3.8.5. Vehicle Configuration Aliases

**Table:** `vehicle_configuration_aliases`

Menyimpan nama atau kode alternatif untuk identitas konfigurasi jika diperlukan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier alias. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi pemilik alias. |
| alias_name | VARCHAR(180) | Not Null | Nama alternatif. |
| normalized_alias | VARCHAR(180) | Not Null | Bentuk nama ternormalisasi. |
| alias_type | VARCHAR(30) | Not Null | Jenis alias. |
| locale | VARCHAR(10) | Nullable | Bahasa atau locale. |
| market_id | UUID | Foreign Key, Nullable | Market terkait. |

Alias configuration digunakan secara selektif. Jika nama alternatif sebenarnya merupakan nama komersial suatu variant, alias tersebut sebaiknya disimpan pada `vehicle_variant_aliases`.

---

## 3.9. Market & Vehicle Availability Model

### 3.9.1. Market

**Table:** `markets`

Market merepresentasikan konteks geografis dan komersial tempat kendaraan dipasarkan.

Market tidak selalu identik dengan satu negara. Market dapat merepresentasikan negara tertentu atau kelompok negara apabila memang terdapat satu konteks pemasaran yang relevan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier market. |
| code | VARCHAR(50) | Unique, Not Null | Kode market internal. |
| name | VARCHAR(120) | Not Null | Nama market. |
| market_scope | VARCHAR(30) | Not Null | Cakupan market. |
| description | TEXT | Nullable | Deskripsi market. |
| is_active | BOOLEAN | Not Null | Status market. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Market Scope:**
- `national`
- `regional`
- `other`

### 3.9.2. Market–Country Relationships

**Table:** `market_countries`

Tabel penghubung antara Market dan Country.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| market_id | UUID | Primary Key, Foreign Key | Market terkait. |
| country_id | UUID | Primary Key, Foreign Key | Negara yang termasuk market. |
| is_primary | BOOLEAN | Not Null | Penanda negara utama market. |

Entitas `countries` merupakan referensi geografis bersama yang menjadi bagian dari Section 07 — Global Explorer & Geographical Data. Section 03 tidak membuat tabel negara kedua.

**Relationship:**
- Satu Market dapat berhubungan dengan satu atau beberapa Country.
- Satu Country dapat berhubungan dengan beberapa Market apabila dibutuhkan.
- Relasi ini memungkinkan penyimpanan konteks regional tanpa mengasumsikan satu market selalu sama dengan satu negara.

### 3.9.3. Vehicle Market Offerings

**Table:** `vehicle_market_offerings`

Entitas ini menghubungkan Vehicle Configuration dengan Market tempat konfigurasi tersebut ditawarkan.

Tujuan pemisahan ini adalah menghindari penggandaan konfigurasi teknis hanya karena kendaraan dipasarkan di beberapa negara.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier offering. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan yang ditawarkan. |
| market_id | UUID | Foreign Key, Not Null | Market tempat kendaraan ditawarkan. |
| local_designation | VARCHAR(180) | Nullable | Penamaan lokal apabila berbeda. |
| availability_status | VARCHAR(30) | Not Null | Status ketersediaan. |
| launch_date | DATE | Nullable | Tanggal atau periode peluncuran yang diketahui. |
| discontinued_date | DATE | Nullable | Tanggal penghentian pemasaran jika diketahui. |
| valid_from | DATE | Nullable | Awal periode informasi berlaku. |
| valid_until | DATE | Nullable | Akhir periode informasi berlaku. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan record. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Availability Status:**
- `available`
- `discontinued`
- `limited`
- `announced`
- `import_only`
- `unknown`

Status harus didukung informasi yang relevan. `unknown` digunakan apabila ketersediaan pasar belum dapat dipastikan.

**Business Rules:**
- Satu konfigurasi dapat ditawarkan pada beberapa market.
- Satu market dapat memiliki banyak konfigurasi kendaraan.
- Penawaran historis tidak boleh dihapus hanya karena kendaraan sudah tidak dijual.
- Nama lokal tidak otomatis membuat Vehicle Variant baru.
- Perbedaan spesifikasi yang nyata harus ditangani pada tingkat Vehicle Configuration.
- Informasi harga dan riwayat harga akan didefinisikan pada domain spesifikasi serta informasi pasar berikutnya.

### 3.9.4. Separation of Configuration and Market Offering

Perbedaan tanggung jawab kedua entitas:

| Vehicle Configuration | Vehicle Market Offering |
|---|---|
| Mengidentifikasi konfigurasi teknis kendaraan. | Mengidentifikasi penawaran konfigurasi dalam suatu market. |
| Menyimpan konteks model year. | Menyimpan konteks ketersediaan pasar. |
| Menjadi referensi utama spesifikasi. | Menjadi referensi nama lokal dan periode pemasaran. |
| Dapat digunakan oleh lebih dari satu market offering. | Menghubungkan satu konfigurasi dengan satu market pada satu periode penawaran. |

Contoh konseptual:

Satu Vehicle Configuration dapat digunakan sebagai referensi untuk:
- Penawaran kendaraan di Indonesia.
- Penawaran kendaraan di negara lain.
- Penawaran historis pada periode sebelumnya.

Jika ternyata terdapat perbedaan teknis yang material, sistem harus membuat konfigurasi berbeda dan menghubungkan masing-masing dengan market yang sesuai.

---

## 3.10. Vehicle Classification Data Model

### 3.10.1. Classification Principles

Klasifikasi kendaraan TORQMETRA bersifat multidimensional.

Satu kendaraan dapat termasuk ke dalam beberapa kategori sekaligus, tergantung dimensi klasifikasi yang digunakan.

Contohnya:
- Sebuah SUV dapat termasuk kategori passenger vehicle.
- SUV tersebut dapat memiliki segment tertentu.
- Kendaraan yang sama dapat mempunyai intended use untuk family dan off-road.
- Kendaraan dapat menggunakan HEV atau BEV.
- Kendaraan dapat mempunyai kemampuan towing atau off-road tertentu.

Karena itu, sistem tidak boleh menggunakan satu kolom `vehicle_type` untuk menampung semua bentuk klasifikasi tersebut.

### 3.10.2. Classification Dimensions

**Table:** `vehicle_classification_dimensions`

Tabel ini mendefinisikan kelompok klasifikasi kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier dimension. |
| code | VARCHAR(60) | Unique, Not Null | Kode dimensi. |
| name | VARCHAR(100) | Not Null | Nama klasifikasi. |
| description | TEXT | Nullable | Deskripsi dimensi. |
| is_hierarchical | BOOLEAN | Not Null | Apakah klasifikasi memiliki struktur parent-child. |
| is_active | BOOLEAN | Not Null | Status dimensi. |

**Initial Classification Dimensions:**

| Dimension Code | Purpose | Example |
|---|---|---|
| `vehicle_category` | Kategori utama kendaraan. | Passenger Car, Light Pickup |
| `body_style` | Bentuk atau gaya bodi. | Sedan, SUV, Hatchback |
| `vehicle_segment` | Kelas atau segmen kendaraan. | Compact, Mid-size |
| `intended_use` | Tujuan penggunaan kendaraan. | Family, Daily, Off-road |
| `capability` | Kemampuan atau karakteristik penggunaan. | Towing, Off-road |
| `powertrain_type` | Arsitektur sistem penggerak. | ICE, MHEV, HEV, PHEV, REEV, BEV, FCEV |
| `energy_source` | Sumber energi atau bahan bakar. | Gasoline, Diesel, Electricity, Hydrogen |

Dimensi tambahan dapat dibuat jika kebutuhan informasi benar-benar membutuhkannya.

Transmission type dan drivetrain tetap diperlakukan sebagai atribut teknis pada Section 04, bukan dipaksakan menjadi pengganti klasifikasi body style atau vehicle segment.

### 3.10.3. Classification Terms

**Table:** `vehicle_classification_terms`

Tabel ini menyimpan nilai kategori yang tersedia pada setiap Classification Dimension.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier term. |
| dimension_id | UUID | Foreign Key, Not Null | Dimensi klasifikasi. |
| parent_term_id | UUID | Foreign Key, Nullable | Parent term jika menggunakan hierarki. |
| code | VARCHAR(80) | Not Null | Kode term. |
| name | VARCHAR(120) | Not Null | Nama term. |
| description | TEXT | Nullable | Deskripsi term. |
| is_active | BOOLEAN | Not Null | Status term. |
| display_order | INTEGER | Nullable | Urutan tampilan. |

**Examples:**

| Dimension | Classification Term |
|---|---|
| Vehicle Category | Passenger Car |
| Vehicle Category | Light Pickup |
| Body Style | Sedan |
| Body Style | SUV |
| Body Style | Hatchback |
| Body Style | Coupe |
| Body Style | Minivan |
| Intended Use | Family |
| Intended Use | Daily |
| Intended Use | Performance |
| Intended Use | Off-road |
| Powertrain Type | ICE |
| Powertrain Type | HEV |
| Powertrain Type | PHEV |
| Powertrain Type | BEV |
| Powertrain Type | FCEV |

Term di atas merupakan contoh awal dan dapat diperluas tanpa mengubah struktur tabel.

### 3.10.4. Model Classifications

**Table:** `vehicle_model_classifications`

Tabel penghubung antara Vehicle Model dan klasifikasi yang berlaku secara umum.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| vehicle_model_id | UUID | Primary Key, Foreign Key | Model yang diklasifikasikan. |
| classification_term_id | UUID | Primary Key, Foreign Key | Term klasifikasi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu assignment. |

Klasifikasi pada tingkat model berfungsi sebagai gambaran umum.

### 3.10.5. Configuration Classifications

**Table:** `vehicle_configuration_classifications`

Tabel penghubung antara Vehicle Configuration dan klasifikasi yang lebih spesifik.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| configuration_id | UUID | Primary Key, Foreign Key | Konfigurasi yang diklasifikasikan. |
| classification_term_id | UUID | Primary Key, Foreign Key | Term klasifikasi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu assignment. |

Klasifikasi pada tingkat Configuration digunakan ketika suatu model memiliki karakteristik berbeda antarvarian atau konfigurasi.

**Classification Rules:**
1. Klasifikasi umum dapat ditempatkan pada tingkat Vehicle Model.
2. Klasifikasi yang berbeda antar-konfigurasi ditempatkan pada tingkat Vehicle Configuration.
3. Apabila konfigurasi mempunyai klasifikasi spesifik untuk suatu dimensi, klasifikasi tersebut menjadi acuan yang lebih tepat dibanding klasifikasi umum model.
4. Dimensi tertentu boleh memiliki lebih dari satu term jika maknanya memang mendukung klasifikasi jamak.
5. Kategori, body style, segment, intended use, dan powertrain tidak boleh dipertukarkan.
6. Klasifikasi harus mengikuti ruang lingkup kendaraan yang telah ditetapkan dalam PRD.

---

## 3.11. Alias, Normalization & Identity Matching

### 3.11.1. Alias Strategy

Alias merupakan nama alternatif yang mengacu pada satu entitas kanonis.

Contoh penggunaan:
- Nama lokal sebuah kendaraan.
- Nama historis.
- Nama pemasaran.
- Singkatan yang umum dikenal.
- Variasi ejaan yang relevan.
- Kode generation atau nama alternatif resmi.

Alias bukan entitas kendaraan baru.

### 3.11.2. Alias Data Structure

Untuk mempertahankan integritas referensial database relasional, setiap jenis entitas menggunakan tabel alias yang memiliki Foreign Key langsung ke pemiliknya.

Struktur yang digunakan:

- `manufacturer_aliases`
- `brand_aliases`
- `vehicle_model_aliases`
- `vehicle_generation_aliases`
- `vehicle_variant_aliases`
- `vehicle_configuration_aliases`

Tabel-tabel tersebut menggunakan pola atribut yang konsisten, seperti:
- Alias name.
- Normalized alias.
- Alias type.
- Locale.
- Market context jika berlaku.
- Validity period jika relevan.

Pendekatan ini dipilih agar setiap alias memiliki relasi database yang dapat divalidasi, tanpa bergantung pada kolom target polymorphic yang tidak dapat menjamin Foreign Key langsung.

### 3.11.3. Name Normalization

Sistem perlu memiliki aturan normalisasi untuk membantu pencarian dan mengurangi duplikasi.

Normalisasi dapat mencakup:
- Penghapusan spasi berlebihan.
- Penyeragaman huruf besar dan kecil untuk kebutuhan pencocokan.
- Normalisasi karakter yang setara.
- Penanganan tanda baca sesuai kebijakan pencarian.
- Penyimpanan locale dan konteks nama.

Normalisasi tidak boleh menghilangkan perbedaan karakter yang bermakna pada nama atau kode resmi kendaraan.

### 3.11.4. Identity Matching Rules

Ketika menerima data kendaraan baru, sistem perlu melakukan pencocokan berdasarkan beberapa informasi:

1. Brand.
2. Model name dan alias.
3. Generation code.
4. Variant dan variant code.
5. Model year.
6. Market.
7. Manufacturer reference jika tersedia.
8. Informasi teknis pembeda yang relevan.

Pencocokan nama saja tidak cukup untuk menentukan bahwa dua record adalah kendaraan yang sama.

Apabila hasil pencocokan masih ambigu, data harus masuk proses review daripada langsung digabung.

---

## 3.12. Canonical Catalog Record Lifecycle

### 3.12.1. Catalog Record Status

Record katalog memerlukan pengelolaan lifecycle dan status publikasi.

Secara konseptual, status pengelolaan mencakup:

| Status | Description |
|---|---|
| `draft` | Record sedang dibuat dan belum siap ditinjau. |
| `in_review` | Record menunggu pemeriksaan. |
| `published` | Record telah disetujui untuk ditampilkan. |
| `archived` | Record tidak lagi ditampilkan secara normal tetapi tetap dipertahankan. |

Status lifecycle kendaraan seperti active atau discontinued berbeda dari status workflow publikasi.

Contoh: kendaraan yang sudah discontinued tetap dapat memiliki record berstatus published karena informasinya masih relevan secara historis.

Detail workflow verifikasi, status kualitas data, dan riwayat persetujuan akan dijelaskan pada Section 05 — Data Sources, Provenance & Verification.

### 3.12.2. Creation and Update Rules

- Record baru harus diperiksa terhadap kemungkinan duplikasi.
- Perubahan nama tidak otomatis mengubah identifier internal.
- Kode generation atau alias baru harus dikaitkan dengan entitas yang benar.
- Perubahan struktur identitas harus ditinjau karena dapat memengaruhi seluruh modul.
- Record yang telah digunakan modul lain tidak boleh dihapus sembarangan.
- Pengarsipan lebih diutamakan daripada penghapusan permanen untuk entitas historis yang masih dibutuhkan.

---

## 3.13. Entity Relationship Diagram

Diagram berikut menggambarkan hubungan utama Automotive Catalog.

```mermaid id="a4c70k"
erDiagram
    MANUFACTURERS ||--o{ MANUFACTURER_BRAND_RELATIONSHIPS : relates
    BRANDS ||--o{ MANUFACTURER_BRAND_RELATIONSHIPS : relates

    MANUFACTURERS ||--o{ MANUFACTURER_ALIASES : has
    BRANDS ||--o{ BRAND_ALIASES : has
    BRANDS ||--o{ VEHICLE_MODELS : owns

    VEHICLE_MODELS ||--o{ VEHICLE_MODEL_ALIASES : has
    VEHICLE_MODELS ||--o{ VEHICLE_GENERATIONS : contains
    VEHICLE_MODELS ||--o{ VEHICLE_MODEL_CLASSIFICATIONS : classified
    VEHICLE_MODELS ||--o{ VEHICLE_MODEL_RELATIONSHIPS : related

    VEHICLE_GENERATIONS ||--o{ VEHICLE_GENERATION_ALIASES : has
    VEHICLE_GENERATIONS ||--o{ VEHICLE_VARIANTS : contains

    VEHICLE_VARIANTS ||--o{ VEHICLE_VARIANT_ALIASES : has
    VEHICLE_VARIANTS ||--o{ VEHICLE_CONFIGURATIONS : contains

    VEHICLE_CONFIGURATIONS ||--o{ VEHICLE_CONFIGURATION_ALIASES : has
    VEHICLE_CONFIGURATIONS ||--o{ VEHICLE_MARKET_OFFERINGS : offered

    MARKETS ||--o{ VEHICLE_MARKET_OFFERINGS : includes
    MARKETS ||--o{ MARKET_COUNTRIES : covers

    VEHICLE_CLASSIFICATION_DIMENSIONS ||--o{ VEHICLE_CLASSIFICATION_TERMS : defines
    VEHICLE_CLASSIFICATION_TERMS ||--o{ VEHICLE_MODEL_CLASSIFICATIONS : assigned
    VEHICLE_CLASSIFICATION_TERMS ||--o{ VEHICLE_CONFIGURATION_CLASSIFICATIONS : assigned

    VEHICLE_MODEL_CLASSIFICATIONS }o--|| VEHICLE_MODELS : belongs
    VEHICLE_CONFIGURATION_CLASSIFICATIONS }o--|| VEHICLE_CONFIGURATIONS : belongs
```

### Main Cardinality

| Relationship | Cardinality |
|---|---|
| Manufacturer — Brand | Many-to-many through Manufacturer Brand Relationships |
| Brand — Vehicle Model | 1 : N |
| Vehicle Model — Generation | 1 : N |
| Generation — Variant | 1 : N |
| Variant — Configuration | 1 : N |
| Configuration — Market | Many-to-many through Vehicle Market Offerings |
| Market — Country | Many-to-many through Market Countries |
| Classification Dimension — Terms | 1 : N |
| Vehicle Model — Classification | Many-to-many |
| Vehicle Configuration — Classification | Many-to-many |
| Vehicle Model — Related Vehicle Model | Many-to-many through Vehicle Model Relationships |

---

## 3.14. Data Integrity & Constraints

Aturan integritas utama untuk Automotive Catalog:

| No. | Rule | Purpose |
|---:|---|---|
| 1 | Setiap entitas utama memiliki UUID internal. | Menjaga identifier tetap stabil. |
| 2 | Model harus memiliki satu Brand. | Menjaga identitas model. |
| 3 | Generation harus mengacu pada satu Model. | Menjaga hierarki generasi. |
| 4 | Variant harus mengacu pada satu Generation. | Menjaga identitas trim/grade. |
| 5 | Configuration harus mengacu pada satu Variant. | Menjaga referensi spesifikasi. |
| 6 | Alias harus mengacu pada entitas pemiliknya. | Mencegah alias tanpa pemilik yang valid. |
| 7 | Nama model tidak diwajibkan unik secara global. | Mendukung penggunaan nama yang sama pada brand berbeda. |
| 8 | Generation code tidak diwajibkan unik secara global. | Mendukung kode yang sama pada model berbeda. |
| 9 | Relationship Manufacturer–Brand harus menyimpan jenis relasi. | Membedakan kepemilikan dan produksi. |
| 10 | Hubungan historis tidak boleh dihapus tanpa alasan. | Menjaga informasi sejarah otomotif. |
| 11 | Market offering harus mengacu pada konfigurasi dan market valid. | Menjaga konteks pemasaran. |
| 12 | Classification term harus berasal dari dimension yang valid. | Mencegah klasifikasi silang yang salah. |
| 13 | Model year tidak boleh dianggap sama dengan production year. | Menjaga konteks waktu kendaraan. |
| 14 | Nama dan alias tidak boleh menjadi pengganti identifier internal. | Mencegah kesalahan referensi. |
| 15 | Data kendaraan yang sudah direferensikan modul lain harus dilindungi dari penghapusan sembarangan. | Menjaga konsistensi antarmodul. |

### 3.14.1. Suggested Unique Constraints

Constraint yang perlu diterapkan ketika rancangan diterjemahkan menjadi skema database:

- Unique `slug` untuk Manufacturer dan Brand.
- Unique kombinasi Brand dan slug Vehicle Model.
- Unique kode alias dalam scope pemilik dan konteks yang sesuai.
- Unique kombinasi Model dan Generation Sequence jika sequence digunakan.
- Unique kombinasi Variant dan Configuration Code apabila kode tersedia.
- Unique kombinasi Market dan Country pada `market_countries`.
- Unique kombinasi Configuration dan Market untuk penawaran aktif yang tidak boleh duplikat pada periode yang sama.
- Unique kombinasi entitas dan Classification Term pada tabel assignment.

Aturan unique untuk periode historis yang dapat tumpang tindih perlu dirancang secara khusus. Tidak cukup hanya menggunakan unique constraint sederhana apabila satu konfigurasi pernah ditawarkan kembali pada periode berbeda.

Detail implementasi constraint dan indexing akan ditetapkan pada Section 14.

---

## 3.15. Cross-Module Data Reference

Automotive Catalog merupakan sumber identitas utama yang digunakan modul lain.

| Module | Main Reference | Usage |
|---|---|---|
| Automotive AI Intelligence | Vehicle Configuration / Model / Generation | Memberikan konteks identitas dan spesifikasi. |
| Vehicle Comparison | Vehicle Configuration | Membandingkan konfigurasi kendaraan yang sesuai. |
| Performance Simulator | Vehicle Configuration | Mengambil parameter teknis untuk simulasi. |
| Interactive 3D Experience | Vehicle Configuration / Variant | Menghubungkan model visual dengan identitas kendaraan. |
| Global Explorer | Brand / Manufacturer / Model | Menghubungkan kendaraan dengan konteks geografis dan industri. |
| Maintenance & Ownership | Vehicle Configuration | Menentukan referensi perawatan yang relevan. |
| Modification & Tuning | Vehicle Configuration / Variant | Menentukan kompatibilitas modifikasi. |
| Learning Center | Model / Generation / Configuration | Menghubungkan materi pembelajaran dengan kendaraan. |
| Personal Garage | Vehicle Configuration | Menyimpan kendaraan yang dipilih atau dimiliki pengguna. |
| Administration | Seluruh entitas katalog | Mengelola dan meninjau data kendaraan. |

**Reference Rule:**

Modul lain menggunakan primary key kendaraan dari Automotive Catalog. Modul tersebut tidak boleh membuat identitas kendaraan baru hanya karena membutuhkan informasi untuk fitur tertentu.

Data tambahan yang spesifik pada suatu modul tetap dikelola oleh domain pemiliknya.

---

## 3.16. Scope Boundary with Section 04 and Section 05

Agar tidak terjadi pengulangan, tanggung jawab Section 03 dibatasi sebagai berikut.

### Section 03 — Automotive Catalog & Vehicle Identity

Fokus pada:
- Manufacturer.
- Brand.
- Model.
- Generation.
- Variant.
- Configuration.
- Market.
- Vehicle Market Offering.
- Alias dan identitas historis.
- Classification taxonomy.
- Hubungan antaridentitas kendaraan.

### Section 04 — Vehicle Specifications & Technical Attributes

Akan membahas:
- Vehicle Architecture & Construction.
- Vehicle Capacity & Configuration.
- Vehicle Dimensions.
- Vehicle Weight & Load Capacity.
- Basic Vehicle Configuration.
- Engine dan Electric Motor.
- Transmission dan Drivetrain.
- Performance.
- Safety dan Features.
- Powertrain-specific technical attributes.
- Specification definitions, units, dan measurement context.

### Section 05 — Data Sources, Provenance & Verification

Akan membahas:
- Automotive data sources.
- Source references.
- Data provenance.
- Evidence.
- Verification status.
- Conflicting information.
- Review workflow.
- Data quality.
- Source attribution dan update history.

Dengan pembagian ini, Section 03 menetapkan kendaraan apa yang dimaksud, Section 04 menjelaskan spesifikasi teknisnya, dan Section 05 menjelaskan dari mana informasi tersebut berasal serta bagaimana validitasnya dikelola.

---

## 3.17. Initial Decisions for Review

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | Manufacturer dan Brand menggunakan entitas berbeda. | Perusahaan dan merek memiliki identitas dan hubungan historis berbeda. |
| 2 | Manufacturer–Brand menggunakan tabel penghubung. | Memungkinkan hubungan kepemilikan, produksi, lisensi, dan distribusi. |
| 3 | Vehicle Model memiliki hubungan langsung dengan Brand. | Menjaga struktur katalog yang mudah dipahami. |
| 4 | Generation menjadi entitas tersendiri. | Mendukung kode generasi dan perbedaan antarperiode model. |
| 5 | Variant menjadi entitas tersendiri di bawah Generation. | Membedakan trim, grade, dan special edition. |
| 6 | Configuration menjadi referensi utama spesifikasi teknis. | Menjaga perbedaan model year dan kombinasi teknis. |
| 7 | Configuration dipisahkan dari Market Offering. | Menghindari duplikasi konfigurasi teknis hanya karena kendaraan dijual di beberapa pasar. |
| 8 | Market dan Country merupakan entitas berbeda. | Mendukung market nasional maupun regional. |
| 9 | Alias disimpan sebagai tabel yang memiliki Foreign Key langsung ke entitas pemiliknya. | Mempertahankan integritas relasi database. |
| 10 | Vehicle Model dapat mempunyai hubungan historis/teknis dengan Model lain tanpa menggabungkan identitasnya. | Mendukung successor, predecessor, rebadging, dan shared platform. |
| 11 | Vehicle Classification dibuat multidimensional. | Menghindari pencampuran body style, segment, intended use, capability, dan powertrain. |
| 12 | Klasifikasi umum dapat berada pada tingkat Model dan klasifikasi spesifik pada Configuration. | Mendukung perbedaan karakteristik antar-konfigurasi. |
| 13 | Identitas kendaraan historis tetap dipertahankan. | Mendukung cakupan kendaraan global dan discontinued models. |
| 14 | Detail spesifikasi dan sumber tidak digabung ke dalam tabel identitas utama. | Menjaga pemisahan tanggung jawab Section 03, 04, dan 05. |

### Open Decisions

Hal-hal yang perlu divalidasi lebih lanjut:
- Standar penentuan kapan suatu varian harus menjadi Configuration tersendiri.
- Standar pemberian `generation_sequence` untuk model dengan sejarah atau penamaan generasi yang kompleks.
- Kebijakan penyimpanan model yang hanya memiliki nama historis atau kode internal.
- Klasifikasi khusus untuk prototype, concept, dan motorsport vehicles.
- Standar definisi Market untuk wilayah yang memiliki beberapa negara.
- Aturan penyatuan record ketika proses matching menemukan dua identitas yang diduga sama.
- Detail periode historis Manufacturer–Brand dan Vehicle Market Offering.

Keputusan tersebut harus tetap mengacu pada kebutuhan katalog dan bukti dari sumber otomotif yang tersedia.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 04 — Vehicle Specifications & Technical Attributes

**Core Principle:**

Automotive Catalog TORQMETRA harus memiliki identitas kendaraan yang konsisten dari Manufacturer hingga Vehicle Configuration. Setiap model, generasi, varian, dan konfigurasi harus dapat dibedakan secara tepat, sementara alias, hubungan historis, serta konteks pasar tetap dapat ditelusuri tanpa membuat duplikasi data.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# 04. VEHICLE SPECIFICATIONS & TECHNICAL ATTRIBUTES DATA MODEL

**Document:** `DATA_MODEL.md`
**Section:** 04 — Vehicle Specifications & Technical Attributes
**Domain:** Automotive Encyclopedia
**Status:** Draft for Review

---

## 4.1. Overview

Section ini mendefinisikan struktur penyimpanan spesifikasi teknis kendaraan TORQMETRA.

Setelah Section 03 menetapkan identitas kendaraan melalui Manufacturer, Brand, Model, Generation, Variant, dan Configuration, Section 04 menjelaskan bagaimana informasi teknis setiap konfigurasi kendaraan disimpan.

Spesifikasi kendaraan memiliki karakteristik yang beragam. Sebagian dapat berupa angka sederhana, seperti panjang kendaraan, kapasitas mesin, dan tenaga maksimum. Sebagian lainnya membutuhkan struktur lebih kompleks, seperti sistem hybrid yang memiliki mesin pembakaran internal, motor listrik, dan baterai dalam satu konfigurasi kendaraan.

Karena itu, rancangan tidak boleh menggunakan satu tabel besar yang berisi seluruh kemungkinan kolom spesifikasi. Sebaliknya, data akan dikelola menggunakan kombinasi entitas teknis khusus dan specification catalog yang dapat diperluas.

### 4.1.1. Main Objectives

1. Menyimpan spesifikasi teknis kendaraan secara terstruktur.
2. Mendukung berbagai jenis powertrain.
3. Membedakan informasi mesin, motor listrik, baterai, transmisi, dan drivetrain.
4. Menyimpan dimensi, bobot, kapasitas, arsitektur, dan performa kendaraan.
5. Menyimpan fitur keselamatan, kenyamanan, dan teknologi.
6. Menstandarkan satuan dan definisi pengukuran.
7. Memungkinkan satu konfigurasi memiliki beberapa komponen teknis.
8. Mendukung perbandingan kendaraan dengan atribut yang konsisten.
9. Menyediakan parameter yang dapat digunakan oleh AI dan Simulation Engine.
10. Menjaga konteks sumber, metode pengukuran, dan kelengkapan data.

### 4.1.2. Related Requirements

| Requirement ID | Requirement |
|---|---|
| FR-002 | Vehicle Classification & Common Information |
| FR-003 | Detailed Vehicle Specifications |
| FR-004 | Source, Verification & Vehicle Media |
| FR-008 | Multi-Vehicle Comparison |
| FR-009 | Data Alignment & Comparison Context |
| FR-034 | Vehicle-Specific Maintenance Guidance |

### 4.1.3. Relationship with Section 03

Section 03 dan Section 04 memiliki tanggung jawab berbeda.

| Section 03 — Vehicle Identity | Section 04 — Vehicle Specifications |
|---|---|
| Menjelaskan kendaraan yang dimaksud. | Menjelaskan karakteristik teknis kendaraan. |
| Manufacturer, Brand, Model. | Engine, Motor, Battery. |
| Generation, Variant. | Transmission, Drivetrain. |
| Vehicle Configuration. | Dimensions, Weight, Performance. |
| Market Offering. | Features, Safety, Technical Attributes. |

Seluruh spesifikasi teknis harus mengacu kepada `vehicle_configuration_id` atau komponen yang terhubung dengan konfigurasi tersebut.

---

## 4.2. Vehicle Specification Architecture

### 4.2.1. Hybrid Structured Data Approach

TORQMETRA menggunakan pendekatan gabungan antara struktur spesifik dan specification catalog.

**A. Dedicated Structured Entities**

Digunakan untuk informasi yang membutuhkan relasi dan struktur khusus.

Contoh:
- Powertrain System.
- Engine.
- Electric Motor.
- Battery Pack.
- Fuel Cell.
- Transmission.
- Vehicle Drivetrain.

**B. Specification Catalog**

Digunakan untuk mendefinisikan berbagai atribut teknis yang memiliki nama, tipe data, satuan, kelompok, dan aturan penerapan.

Contoh:
- Engine displacement.
- Compression ratio.
- Wheelbase.
- Ground clearance.
- Curb weight.
- Payload.
- Towing capacity.
- Maximum power.
- Fuel consumption.
- Electric driving range.

**C. Feature Catalog**

Digunakan untuk menyimpan daftar fitur kendaraan dan status ketersediaannya.

Contoh:
- ABS.
- Electronic Stability Control.
- Adaptive Cruise Control.
- Lane Keeping Assist.
- Airbag.
- Infotainment System.
- Parking Camera.

### 4.2.2. Why Not One Large Vehicle Table?

Satu konfigurasi kendaraan dapat mempunyai ratusan atribut teknis. Tidak seluruh atribut berlaku untuk semua kendaraan.

Contohnya:

- Kendaraan ICE memiliki spesifikasi mesin pembakaran internal.
- Kendaraan BEV memiliki motor listrik dan baterai.
- Kendaraan HEV memiliki kombinasi mesin dan motor listrik.
- Kendaraan FCEV memiliki sistem fuel cell dan penyimpanan hidrogen.
- Pickup memerlukan informasi bak, payload, serta towing capacity yang mungkin tidak relevan untuk sedan.

Jika seluruh atribut dijadikan kolom di satu tabel, akan muncul terlalu banyak kolom yang tidak berlaku atau selalu kosong.

Dengan pendekatan ini, struktur utama tetap terorganisasi, sedangkan informasi khusus hanya disimpan ketika memang berlaku.

### 4.2.3. High-Level Data Structure

```mermaid
flowchart TD
    CONFIG["Vehicle Configuration"]

    POWERTRAIN["Powertrain Systems"]
    COMPONENTS["Configuration Components"]

    ENGINE["Engine Specifications"]
    MOTOR["Electric Motor Specifications"]
    BATTERY["Battery Specifications"]
    FUELCELL["Fuel Cell Specifications"]
    TRANSMISSION["Transmission Specifications"]

    DRIVETRAIN["Vehicle Drivetrain"]

    SPECDEF["Specification Definitions"]
    CONFIGVAL["Configuration Specification Values"]
    COMPONENTVAL["Component Specification Values"]

    FEATURE["Feature Catalog"]
    CONFIGFEATURE["Configuration Features"]

    PERFORMANCE["Performance Measurements"]
    UNITS["Measurement Units"]

    CONFIG --> POWERTRAIN
    POWERTRAIN --> COMPONENTS

    COMPONENTS --> ENGINE
    COMPONENTS --> MOTOR
    COMPONENTS --> BATTERY
    COMPONENTS --> FUELCELL
    COMPONENTS --> TRANSMISSION

    CONFIG --> DRIVETRAIN

    CONFIG --> CONFIGVAL
    COMPONENTS --> COMPONENTVAL
    SPECDEF --> CONFIGVAL
    SPECDEF --> COMPONENTVAL

    CONFIG --> CONFIGFEATURE
    FEATURE --> CONFIGFEATURE

    CONFIG --> PERFORMANCE
    UNITS --> CONFIGVAL
    UNITS --> COMPONENTVAL
    UNITS --> PERFORMANCE
```

Diagram ini merupakan gambaran konseptual. Detail Foreign Key dan struktur tabel akan dijelaskan pada bagian berikutnya.

---

## 4.3. Measurement & Unit Data Model

### 4.3.1. Measurement Dimensions

**Table:** `measurement_dimensions`

Entitas ini mengelompokkan jenis besaran pengukuran.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier dimensi. |
| code | VARCHAR(50) | Unique, Not Null | Kode dimensi. |
| name | VARCHAR(100) | Not Null | Nama besaran. |
| description | TEXT | Nullable | Penjelasan dimensi. |

**Examples:**

| Code | Measurement Dimension |
|---|---|
| `length` | Panjang |
| `mass` | Massa |
| `volume` | Volume |
| `power` | Daya |
| `torque` | Torsi |
| `pressure` | Tekanan |
| `speed` | Kecepatan |
| `acceleration` | Percepatan |
| `energy` | Energi |
| `energy_consumption` | Konsumsi energi |
| `fuel_consumption` | Konsumsi bahan bakar |
| `temperature` | Temperatur |
| `angle` | Sudut |
| `capacity` | Kapasitas |
| `ratio` | Rasio |
| `time` | Waktu |
| `distance` | Jarak |

Dimensi digunakan untuk memastikan nilai teknis hanya dapat dikaitkan dengan satuan yang sesuai.

### 4.3.2. Measurement Units

**Table:** `measurement_units`

Tabel ini menyimpan daftar satuan yang digunakan oleh TORQMETRA.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier satuan. |
| measurement_dimension_id | UUID | Foreign Key, Not Null | Dimensi besaran. |
| code | VARCHAR(30) | Unique, Not Null | Kode satuan. |
| name | VARCHAR(80) | Not Null | Nama satuan. |
| symbol | VARCHAR(20) | Not Null | Simbol satuan. |
| conversion_factor | NUMERIC(30,12) | Nullable | Faktor konversi terhadap satuan dasar. |
| conversion_offset | NUMERIC(30,12) | Nullable | Offset konversi jika diperlukan. |
| is_base_unit | BOOLEAN | Not Null | Penanda satuan dasar. |

**Examples:**

| Dimension | Unit | Symbol |
|---|---|---|
| Length | Millimeter | mm |
| Length | Centimeter | cm |
| Length | Meter | m |
| Mass | Kilogram | kg |
| Volume | Cubic Centimeter | cc |
| Volume | Liter | L |
| Power | Kilowatt | kW |
| Torque | Newton Meter | Nm |
| Speed | Kilometer per Hour | km/h |
| Speed | Miles per Hour | mph |
| Energy | Kilowatt-hour | kWh |
| Pressure | Bar | bar |
| Pressure | Kilopascal | kPa |
| Angle | Degree | Â° |
| Time | Second | s |

Contoh tersebut bukan daftar satuan yang lengkap.

Sistem dapat mendukung satuan lain sesuai kebutuhan sumber otomotif dan konteks internasional.

### 4.3.3. Unit Standardization Rules

TORQMETRA perlu menetapkan satuan kanonis untuk setiap kelompok pengukuran.

Contoh baseline:

| Attribute Group | Suggested Canonical Unit |
|---|---|
| Length / Dimensions | mm |
| Mass / Weight | kg |
| Displacement | cc |
| Power | kW |
| Torque | Nm |
| Speed | km/h |
| Energy Capacity | kWh |
| Fuel Consumption | L/100 km |
| Energy Consumption | kWh/100 km |
| Pressure | kPa |
| Time | s |
| Distance | km |

**Important Rules:**

1. Nilai yang digunakan untuk perbandingan harus mengikuti satuan kanonis.
2. Nilai asli dari sumber harus tetap dapat ditelusuri melalui sistem provenance.
3. Konversi satuan harus dilakukan menggunakan aturan matematis yang konsisten.
4. Satuan yang digunakan pada tampilan dapat berbeda dari satuan penyimpanan kanonis.
5. Sistem tidak boleh membandingkan angka yang menggunakan satuan atau definisi berbeda tanpa normalisasi.
6. Presisi angka harus sesuai dengan karakteristik atribut teknisnya.

Contoh:

Spesifikasi panjang kendaraan yang berasal dari sumber dalam meter dapat dinormalisasi ke milimeter untuk penyimpanan dan perbandingan.

Nilai asli sumber tidak boleh hilang hanya karena proses normalisasi.

### 4.3.4. Measurement Basis

Satuan saja tidak selalu cukup untuk menjelaskan sebuah spesifikasi.

Beberapa atribut memiliki metode atau basis pengukuran berbeda.

Contoh:
- Curb Weight.
- Dry Weight.
- Kerb Weight.
- Gross Vehicle Weight.
- Gross Vehicle Mass.
- Maximum Permissible Mass.

Nilai tersebut tidak boleh digabung sebagai satu jenis berat kendaraan.

Karena itu, definisi spesifikasi dan hasil pengukuran harus dapat mencatat measurement basis, standard, dan keterangan konteks yang relevan.

---

## 4.4. Specification Catalog

### 4.4.1. Specification Groups

**Table:** `specification_groups`

Entitas ini mengelompokkan atribut teknis berdasarkan fungsi dan kategori informasi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier kelompok. |
| code | VARCHAR(80) | Unique, Not Null | Kode kelompok. |
| name | VARCHAR(120) | Not Null | Nama kelompok. |
| description | TEXT | Nullable | Penjelasan kelompok. |
| display_order | INTEGER | Nullable | Urutan tampilan. |

**Initial Specification Groups:**

| Group | Description |
|---|---|
| `vehicle_architecture` | Struktur dan konstruksi kendaraan. |
| `vehicle_capacity` | Kapasitas dan konfigurasi kendaraan. |
| `vehicle_dimensions` | Ukuran dan dimensi kendaraan. |
| `vehicle_weight_load` | Bobot, beban, dan kapasitas angkut. |
| `basic_configuration` | Informasi konfigurasi dasar kendaraan. |
| `engine` | Spesifikasi mesin pembakaran internal. |
| `electric_motor` | Spesifikasi motor listrik. |
| `battery` | Spesifikasi baterai dan penyimpanan energi. |
| `fuel_cell` | Spesifikasi sistem fuel cell. |
| `transmission` | Spesifikasi transmisi. |
| `drivetrain` | Spesifikasi sistem penggerak. |
| `performance` | Informasi performa kendaraan. |
| `fuel_economy` | Efisiensi dan konsumsi bahan bakar. |
| `electric_efficiency` | Efisiensi energi listrik. |
| `charging` | Kapabilitas pengisian daya. |
| `chassis_suspension` | Chassis dan suspensi. |
| `braking` | Sistem pengereman. |
| `wheels_tires` | Roda dan ban. |
| `safety` | Sistem keselamatan. |
| `technology` | Teknologi kendaraan. |
| `comfort_convenience` | Kenyamanan dan kemudahan penggunaan. |
| `exterior_interior` | Atribut eksterior dan interior. |

Kelompok ini merupakan baseline dan dapat disempurnakan tanpa mengubah hierarki identitas kendaraan.

### 4.4.2. Specification Definitions

**Table:** `specification_definitions`

Specification Definition mendefinisikan atribut teknis yang dapat digunakan pada konfigurasi atau komponen kendaraan.

Contohnya:
- `engine_displacement`
- `maximum_power`
- `maximum_torque`
- `wheelbase`
- `curb_weight`
- `fuel_tank_capacity`
- `battery_capacity`
- `electric_range`

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier definisi. |
| group_id | UUID | Foreign Key, Not Null | Kelompok spesifikasi. |
| code | VARCHAR(100) | Unique, Not Null | Kode atribut. |
| name | VARCHAR(150) | Not Null | Nama atribut. |
| description | TEXT | Nullable | Penjelasan atribut. |
| data_type | VARCHAR(20) | Not Null | Tipe nilai. |
| applies_to | VARCHAR(20) | Not Null | Tingkat penerapan atribut. |
| measurement_dimension_id | UUID | Foreign Key, Nullable | Dimensi pengukuran. |
| canonical_unit_id | UUID | Foreign Key, Nullable | Satuan kanonis. |
| comparison_key | VARCHAR(100) | Nullable | Kunci untuk proses perbandingan. |
| display_order | INTEGER | Nullable | Urutan penyajian. |
| is_active | BOOLEAN | Not Null | Status definisi. |

**Data Types:**

- `numeric`
- `integer`
- `text`
- `boolean`

**Applies To:**

- `configuration`
- `component`

**Rules:**
- Atribut numerik harus memiliki dimensi pengukuran apabila memang berupa besaran fisik.
- Atribut kategorikal menggunakan kode atau nilai teks yang terdefinisi.
- Atribut boolean hanya digunakan untuk kondisi ya/tidak yang jelas.
- Atribut yang tidak berlaku untuk suatu jenis kendaraan tidak perlu dipaksakan memiliki nilai.
- Kode definisi harus stabil agar referensi pada fitur lain tidak berubah ketika label tampilan diperbarui.

### 4.4.3. Specification Value Status

Setiap nilai spesifikasi harus memiliki status yang membedakan ketersediaan informasinya.

**Suggested Status:**

| Status | Meaning |
|---|---|
| `available` | Nilai tersedia. |
| `unknown` | Nilai belum diketahui. |
| `not_available` | Nilai tidak tersedia dari sumber yang diperiksa. |
| `not_applicable` | Atribut tidak berlaku untuk kendaraan tersebut. |
| `unverified` | Nilai tersedia tetapi belum diverifikasi. |

Status ini adalah status kelengkapan informasi, bukan status verifikasi sumber secara menyeluruh. Detail verification status akan dirancang pada Section 05.

Contoh:

Kendaraan BEV tidak membutuhkan nilai kapasitas tangki bensin konvensional. Kondisi tersebut harus dinyatakan sebagai `not_applicable`, bukan angka nol.

### 4.4.4. Configuration Specification Values

**Table:** `configuration_specification_values`

Tabel ini menyimpan nilai spesifikasi yang berlaku langsung pada Vehicle Configuration.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier nilai spesifikasi. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| specification_definition_id | UUID | Foreign Key, Not Null | Definisi atribut. |
| numeric_value | NUMERIC(20,6) | Nullable | Nilai numerik. |
| text_value | TEXT | Nullable | Nilai teks atau kode. |
| boolean_value | BOOLEAN | Nullable | Nilai boolean. |
| unit_id | UUID | Foreign Key, Nullable | Satuan nilai. |
| value_status | VARCHAR(30) | Not Null | Status kelengkapan nilai. |
| measurement_basis | VARCHAR(100) | Nullable | Basis pengukuran. |
| notes | TEXT | Nullable | Catatan tambahan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Data Rules:**

1. Setiap nilai harus terkait dengan satu Vehicle Configuration.
2. Setiap nilai harus menggunakan definisi spesifikasi yang valid.
3. Hanya satu jenis kolom nilai yang dapat diisi sesuai `data_type`.
4. Nilai numerik harus memiliki satuan jika definisinya membutuhkan satuan.
5. `not_applicable`, `unknown`, dan `not_available` tidak boleh direpresentasikan melalui angka nol.
6. Satu konfigurasi tidak boleh mempunyai nilai ganda untuk atribut yang seharusnya tunggal dalam konteks yang sama.
7. Atribut yang memiliki banyak komponen harus disimpan melalui entitas komponen, bukan dipaksakan menjadi satu nilai konfigurasi.

### 4.4.5. Component Specification Values

**Table:** `component_specification_values`

Tabel ini menyimpan nilai spesifikasi yang berlaku pada komponen kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier nilai. |
| component_id | UUID | Foreign Key, Not Null | Komponen kendaraan. |
| specification_definition_id | UUID | Foreign Key, Not Null | Definisi atribut. |
| numeric_value | NUMERIC(20,6) | Nullable | Nilai numerik. |
| text_value | TEXT | Nullable | Nilai teks atau kode. |
| boolean_value | BOOLEAN | Nullable | Nilai boolean. |
| unit_id | UUID | Foreign Key, Nullable | Satuan. |
| value_status | VARCHAR(30) | Not Null | Status nilai. |
| measurement_basis | VARCHAR(100) | Nullable | Basis pengukuran. |
| notes | TEXT | Nullable | Catatan tambahan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

Tabel ini menggunakan aturan tipe data dan validasi yang sama dengan `configuration_specification_values`.

**Important Rule:**

Definisi dengan `applies_to = configuration` hanya dapat digunakan pada `configuration_specification_values`.

Definisi dengan `applies_to = component` hanya dapat digunakan pada `component_specification_values`.

Aturan tersebut harus ditegakkan melalui validasi database dan aplikasi sesuai rancangan implementasi.

---

## 4.5. Powertrain Data Model

### 4.5.1. Powertrain System

**Table:** `configuration_powertrain_systems`

Entitas ini menggambarkan arsitektur sistem penggerak yang digunakan oleh suatu Vehicle Configuration.

Satu kendaraan dapat memiliki lebih dari satu komponen penggerak. Oleh karena itu, Powertrain System harus mampu menghubungkan mesin, motor listrik, baterai, dan komponen pendukung lainnya.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier sistem powertrain. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| powertrain_type | VARCHAR(30) | Not Null | Jenis powertrain. |
| system_architecture | VARCHAR(60) | Nullable | Arsitektur atau susunan sistem. |
| description | TEXT | Nullable | Penjelasan sistem. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Powertrain Types:**

| Type | Description |
|---|---|
| `ICE` | Internal Combustion Engine. |
| `MHEV` | Mild Hybrid Electric Vehicle. |
| `HEV` | Hybrid Electric Vehicle. |
| `PHEV` | Plug-in Hybrid Electric Vehicle. |
| `REEV` | Range-Extended Electric Vehicle. |
| `BEV` | Battery Electric Vehicle. |
| `FCEV` | Fuel Cell Electric Vehicle. |
| `OTHER` | Sistem penggerak alternatif yang relevan. |

Daftar ini mengikuti cakupan teknologi kendaraan TORQMETRA dan dapat diperluas ketika ditemukan arsitektur yang membutuhkan klasifikasi tambahan.

**Business Rules:**
- Satu Configuration dapat memiliki satu atau beberapa sistem yang relevan.
- Powertrain Type menggambarkan arsitektur kendaraan, bukan sekadar jenis mesin.
- HEV dan PHEV dapat memiliki mesin pembakaran internal sekaligus motor listrik.
- REEV dapat memiliki mesin yang berfungsi sebagai generator atau range extender.
- BEV menggunakan motor listrik dan sistem penyimpanan energi.
- FCEV memiliki sistem fuel cell serta komponen penyimpanan energi yang relevan.

### 4.5.2. Configuration Components

**Table:** `configuration_components`

Entitas ini merepresentasikan komponen teknis yang terpasang atau menjadi bagian dari sistem kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier komponen. |
| powertrain_system_id | UUID | Foreign Key, Nullable | Sistem powertrain terkait. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| component_type | VARCHAR(40) | Not Null | Jenis komponen. |
| component_role | VARCHAR(50) | Nullable | Fungsi komponen. |
| component_name | VARCHAR(160) | Nullable | Nama komponen. |
| component_code | VARCHAR(100) | Nullable | Kode atau model komponen. |
| manufacturer_name | VARCHAR(160) | Nullable | Produsen komponen apabila diketahui. |
| quantity | INTEGER | Nullable | Jumlah komponen. |
| position | VARCHAR(60) | Nullable | Posisi pemasangan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Component Types:**

- `engine`
- `electric_motor`
- `battery_pack`
- `fuel_cell`
- `generator`
- `transmission`
- `differential`
- `turbocharger`
- `supercharger`
- `other`

Daftar ini merupakan jenis komponen awal untuk kebutuhan spesifikasi kendaraan. Tidak semua komponen harus menjadi entitas terpisah sejak implementasi pertama.

### 4.5.3. Component Architecture Rules

- Satu Configuration dapat memiliki beberapa Component.
- Satu Powertrain System dapat memiliki beberapa Component.
- Component harus memiliki identitas dan jenis yang jelas.
- Component yang tidak berkaitan langsung dengan powertrain dapat dikaitkan langsung ke Configuration tanpa Powertrain System.
- Informasi komponen yang tidak tersedia tidak boleh ditebak.
- Detail mesin, motor, baterai, dan sistem lainnya menggunakan Specification Definition yang sesuai.

---

## 4.6. Internal Combustion Engine Specifications

### 4.6.1. Engine Specification Group

Mesin pembakaran internal merupakan salah satu bagian penting dalam data katalog otomotif.

TORQMETRA perlu mendukung berbagai konfigurasi mesin, baik naturally aspirated, turbocharged, supercharged, maupun teknologi lainnya.

**Primary Component Type:** `engine`

### 4.6.2. Engine Specification Attributes

Atribut berikut disimpan menggunakan Specification Catalog dengan `applies_to = component`.

| Specification Code | Attribute | Suggested Data Type | Unit / Example |
|---|---|---|---|
| `engine_type` | Engine Type | Text | Petrol, Diesel, Rotary |
| `engine_cycle` | Operating Cycle | Text | Four-stroke, Two-stroke |
| `engine_layout` | Engine Layout | Text | Inline, V, Boxer, W, Rotary |
| `engine_cylinders` | Cylinder Count | Integer | 3, 4, 6, 8 |
| `engine_valves_per_cylinder` | Valves per Cylinder | Integer | 2, 4 |
| `engine_total_valves` | Total Valve Count | Integer | 16, 24, 32 |
| `engine_displacement` | Engine Displacement | Numeric | cc |
| `engine_bore` | Bore | Numeric | mm |
| `engine_stroke` | Stroke | Numeric | mm |
| `engine_compression_ratio` | Compression Ratio | Numeric | 10.5:1 |
| `engine_aspiration` | Aspiration Type | Text | Naturally Aspirated, Turbocharged |
| `engine_turbo_count` | Turbocharger Count | Integer | 1, 2 |
| `engine_supercharger_type` | Supercharger Type | Text | Centrifugal, Roots |
| `engine_fuel_system` | Fuel Delivery System | Text | Port Injection, Direct Injection |
| `engine_valvetrain` | Valvetrain | Text | DOHC, SOHC |
| `engine_max_power` | Maximum Power | Numeric | kW |
| `engine_max_power_rpm` | Maximum Power RPM | Numeric | rpm |
| `engine_max_torque` | Maximum Torque | Numeric | Nm |
| `engine_max_torque_rpm` | Maximum Torque RPM | Numeric | rpm |
| `engine_redline_rpm` | Maximum Engine RPM | Numeric | rpm |
| `engine_fuel_type` | Fuel Type | Text | Gasoline, Diesel |
| `engine_emission_standard` | Emission Standard | Text | Euro 6, other applicable standards |

Atribut tertentu dapat tidak berlaku pada jenis mesin tertentu.

Contohnya:
- Rotary engine tidak menggunakan cylinder count seperti mesin piston konvensional.
- Naturally aspirated engine tidak memiliki turbocharger.
- Diesel engine memiliki karakteristik sistem injeksi yang dapat berbeda dari mesin bensin.

### 4.6.3. Engine Performance Context

Informasi maksimum power dan torque harus mempertahankan konteks pengukurannya.

Contoh:
- Maximum power pada RPM tertentu.
- Maximum torque pada RPM tertentu.
- Standar pengukuran tenaga.
- Apakah nilai merupakan output mesin atau output sistem penggerak keseluruhan.

Nilai tenaga mesin tidak boleh otomatis dianggap sebagai tenaga gabungan sistem hybrid.

---

## 4.7. Electric Motor Specifications

### 4.7.1. Electric Motor Specification Group

**Primary Component Type:** `electric_motor`

Motor listrik digunakan pada kendaraan BEV, HEV, MHEV, PHEV, dan FCEV.

Satu kendaraan dapat menggunakan lebih dari satu motor listrik, misalnya konfigurasi dual-motor atau sistem penggerak multi-motor.

### 4.7.2. Electric Motor Attributes

| Specification Code | Attribute | Suggested Data Type | Unit / Example |
|---|---|---|---|
| `motor_type` | Motor Type | Text | PMSM, Induction |
| `motor_position` | Motor Position | Text | Front, Rear, Integrated |
| `motor_quantity` | Motor Count | Integer | 1, 2, 3 |
| `motor_max_power` | Maximum Power | Numeric | kW |
| `motor_max_torque` | Maximum Torque | Numeric | Nm |
| `motor_max_rpm` | Maximum RPM | Numeric | rpm |
| `motor_cooling_type` | Cooling Type | Text | Liquid, Air |
| `motor_voltage` | Operating Voltage | Numeric | V |
| `motor_regeneration` | Regenerative Braking Support | Boolean | true / false |

**Rules:**
- Setiap motor dapat dicatat sebagai komponen tersendiri ketika membutuhkan identitas atau spesifikasi terpisah.
- Motor depan dan belakang harus dapat dibedakan.
- Daya satu motor tidak otomatis sama dengan daya maksimum gabungan kendaraan.
- Nilai daya dan torsi maksimum harus mengikuti konteks sumber dan metode pengukuran.

---

## 4.8. Battery & Energy Storage Specifications

### 4.8.1. Battery Specification Group

**Primary Component Type:** `battery_pack`

Data baterai dibutuhkan untuk kendaraan listrik dan kendaraan hybrid.

### 4.8.2. Battery Attributes

| Specification Code | Attribute | Suggested Data Type | Unit / Example |
|---|---|---|---|
| `battery_chemistry` | Battery Chemistry | Text | LFP, NMC |
| `battery_nominal_capacity` | Nominal Capacity | Numeric | kWh |
| `battery_usable_capacity` | Usable Capacity | Numeric | kWh |
| `battery_voltage` | Nominal Voltage | Numeric | V |
| `battery_cell_count` | Cell Count | Integer | Unit count |
| `battery_configuration` | Cell Configuration | Text | Series / Parallel arrangement |
| `battery_thermal_management` | Thermal Management | Text | Liquid Cooling, Air Cooling |
| `battery_location` | Battery Location | Text | Underfloor, Rear |
| `battery_max_dc_charging` | Maximum DC Charging Power | Numeric | kW |
| `battery_max_ac_charging` | Maximum AC Charging Power | Numeric | kW |
| `battery_warranty_distance` | Battery Warranty Distance | Numeric | km |
| `battery_warranty_period` | Battery Warranty Period | Numeric | months / years as normalized value |

Battery capacity harus membedakan kapasitas nominal dan kapasitas yang dapat digunakan.

Informasi garansi harus memiliki konteks market dan periode berlaku jika sumbernya tersedia. Garansi baterai tidak boleh dianggap sama pada seluruh negara atau tahun.

### 4.8.3. Charging Specifications

Pengisian kendaraan listrik memerlukan informasi yang terpisah dari kapasitas baterai.

Atribut yang dapat digunakan:

- Maximum AC charging power.
- Maximum DC charging power.
- AC charging connector.
- DC charging connector.
- Charging voltage.
- Charging current.
- Estimated charging duration.
- Supported charging standards.

Durasi pengisian harus memiliki konteks kapasitas awal dan akhir, sumber daya charger, serta kondisi pengujian.

Contohnya, waktu pengisian 10–80% tidak boleh dibandingkan langsung dengan waktu 0–100%.

---

## 4.9. Fuel Cell Specifications

### 4.9.1. Fuel Cell Specification Group

**Primary Component Type:** `fuel_cell`

Digunakan untuk menyimpan informasi teknologi fuel cell dan sistem penyimpanan energi yang berkaitan dengan kendaraan FCEV.

### 4.9.2. Fuel Cell Attributes

| Specification Code | Attribute | Suggested Data Type | Unit |
|---|---|---|---|
| `fuel_cell_type` | Fuel Cell Technology | Text | PEMFC or other |
| `fuel_cell_stack_power` | Fuel Cell Stack Output | Numeric | kW |
| `hydrogen_storage_capacity` | Hydrogen Storage Capacity | Numeric | kg |
| `hydrogen_tank_pressure` | Hydrogen Tank Pressure | Numeric | bar |
| `fuel_cell_operating_voltage` | Operating Voltage | Numeric | V |
| `fuel_cell_thermal_management` | Thermal Management | Text | Defined type |

Atribut hanya diterapkan apabila sesuai dengan arsitektur kendaraan yang didokumentasikan.

---

## 4.10. Transmission Specifications

### 4.10.1. Transmission Specification Group

**Primary Component Type:** `transmission`

Transmission menyimpan informasi sistem penyaluran tenaga dari mesin atau motor menuju roda.

### 4.10.2. Transmission Attributes

| Specification Code | Attribute | Suggested Data Type | Unit / Example |
|---|---|---|---|
| `transmission_type` | Transmission Type | Text | Manual, Automatic, CVT |
| `transmission_gear_count` | Gear Count | Integer | 5, 6, 8, 10 |
| `transmission_gearbox_layout` | Gearbox Layout | Text | Conventional, Transaxle |
| `transmission_clutch_type` | Clutch Type | Text | Single, Dual |
| `transmission_shift_mode` | Shift Mode | Text | Manual, Automatic |
| `transmission_overdrive` | Overdrive Support | Boolean | true / false |
| `transmission_final_drive_ratio` | Final Drive Ratio | Numeric | Ratio |
| `transmission_reduction_gear` | Reduction Gear | Numeric | Ratio |

**Transmission Types:**
- Manual Transmission (MT).
- Automatic Transmission (AT).
- Continuously Variable Transmission (CVT).
- Dual-Clutch Transmission (DCT).
- Automated Manual Transmission (AMT).
- Single-Speed Reduction Gear.
- Other applicable transmission systems.

### 4.10.3. Transmission Gear Ratios

**Table:** `transmission_gear_ratios`

Tabel ini menyimpan rasio setiap tingkat gigi apabila informasinya tersedia.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier rasio. |
| transmission_component_id | UUID | Foreign Key, Not Null | Referensi transmisi. |
| gear_number | INTEGER | Not Null | Nomor atau urutan gigi. |
| gear_label | VARCHAR(30) | Nullable | Label gigi. |
| gear_ratio | NUMERIC(12,6) | Not Null | Nilai rasio. |

**Rules:**
- Setiap rasio harus terkait dengan komponen transmisi yang tepat.
- Kombinasi transmisi dan nomor gigi harus unik.
- Reverse gear dapat menggunakan penamaan atau nomor khusus yang tidak disamakan dengan gigi maju.
- Tidak semua sistem transmisi harus mempunyai gear ratio yang dipublikasikan.

---

## 4.11. Drivetrain Specifications

### 4.11.1. Vehicle Drivetrain

**Table:** `configuration_drivetrains`

Entitas ini menyimpan konfigurasi sistem penggerak kendaraan.

Drivetrain harus dibedakan dari transmission dan powertrain karena masing-masing memiliki fungsi berbeda.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier drivetrain. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| drivetrain_type | VARCHAR(30) | Not Null | Jenis sistem penggerak. |
| drive_wheel_configuration | VARCHAR(30) | Nullable | Susunan roda penggerak. |
| differential_type | VARCHAR(50) | Nullable | Jenis differential utama. |
| transfer_case_type | VARCHAR(50) | Nullable | Jenis transfer case. |
| four_wheel_drive_mode | VARCHAR(80) | Nullable | Mode penggerak 4WD. |
| description | TEXT | Nullable | Penjelasan tambahan. |

**Drivetrain Types:**

- `FWD`
- `RWD`
- `AWD`
- `4WD`
- `OTHER`

**Business Rules:**
- Drivetrain menjelaskan bagaimana tenaga disalurkan ke roda.
- FWD, RWD, AWD, dan 4WD tidak boleh dianggap sebagai jenis transmisi.
- Informasi differential, transfer case, dan drive modes dapat disimpan sesuai kebutuhan.
- Kendaraan dengan motor listrik pada beberapa axle harus dapat direpresentasikan tanpa memaksakan satu layout mesin konvensional.

---

## 4.12. Vehicle Architecture & Construction

### 4.12.1. Specification Scope

Kelompok ini menyimpan informasi konstruksi dan arsitektur fisik kendaraan.

Contoh atribut:

| Specification Code | Attribute | Suggested Data Type | Example |
|---|---|---|---|
| `vehicle_platform` | Vehicle Platform | Text | Platform code/name |
| `vehicle_body_construction` | Body Construction | Text | Monocoque, Body-on-Frame |
| `vehicle_frame_type` | Frame Type | Text | Ladder Frame, Unibody |
| `vehicle_engine_position` | Engine Position | Text | Front, Mid, Rear |
| `vehicle_engine_orientation` | Engine Orientation | Text | Transverse, Longitudinal |
| `vehicle_body_material` | Main Body Material | Text | Steel, Aluminum |
| `vehicle_door_count` | Door Count | Integer | 2, 4, 5 |
| `vehicle_architecture_layout` | Architecture Layout | Text | Front-engine, Rear-engine |
| `vehicle_roof_type` | Roof Type | Text | Fixed, Retractable |

Atribut ini diterapkan sesuai karakteristik konfigurasi kendaraan.

### 4.12.2. Architecture Rules

- Platform kendaraan dapat digunakan oleh beberapa model, tetapi platform tidak menggabungkan identitas model tersebut.
- Body construction harus dibedakan dari body style.
- Engine position hanya berlaku ketika kendaraan menggunakan sistem mesin yang relevan.
- Teknologi material dapat berbeda antara struktur utama, panel bodi, dan komponen lain.
- Informasi arsitektur tidak boleh disimpulkan hanya dari bentuk visual kendaraan.

---

## 4.13. Vehicle Capacity & Configuration

Kelompok ini mencakup kapasitas dan konfigurasi dasar kendaraan.

| Specification Code | Attribute | Suggested Data Type | Unit / Example |
|---|---|---|---|
| `vehicle_seating_capacity` | Seating Capacity | Integer | persons |
| `vehicle_seating_rows` | Seating Rows | Integer | rows |
| `vehicle_luggage_capacity` | Luggage Capacity | Numeric | L |
| `vehicle_max_luggage_capacity` | Maximum Luggage Capacity | Numeric | L |
| `vehicle_cargo_bed_length` | Cargo Bed Length | Numeric | mm |
| `vehicle_cargo_bed_width` | Cargo Bed Width | Numeric | mm |
| `vehicle_cargo_bed_height` | Cargo Bed Height | Numeric | mm |
| `vehicle_fuel_tank_capacity` | Fuel Tank Capacity | Numeric | L |
| `vehicle_adblue_capacity` | AdBlue Capacity | Numeric | L |
| `vehicle_water_wading_depth` | Water Wading Depth | Numeric | mm |

**Business Rules:**
- Seating capacity harus mencerminkan konfigurasi kendaraan yang tepat.
- Luggage capacity perlu mempertahankan metode pengukuran apabila sumber menyediakan informasi tersebut.
- Kapasitas bagasi dalam kondisi normal dan kapasitas maksimum tidak boleh digabung.
- Cargo bed hanya berlaku untuk kendaraan yang mempunyai bak muatan.
- Fuel tank capacity tidak boleh diterapkan secara otomatis pada kendaraan yang tidak menggunakan tangki bahan bakar tersebut.
- AdBlue hanya dicatat apabila kendaraan menggunakan sistem yang relevan.

---

## 4.14. Vehicle Dimensions

### 4.14.1. Dimension Attributes

Dimensi merupakan bagian penting untuk memahami ukuran kendaraan dan kebutuhan penggunaannya.

| Specification Code | Attribute | Suggested Data Type | Unit |
|---|---|---|---|
| `vehicle_length` | Overall Length | Numeric | mm |
| `vehicle_width` | Overall Width | Numeric | mm |
| `vehicle_width_mirrors_folded` | Width with Mirrors Folded | Numeric | mm |
| `vehicle_width_mirrors_open` | Width with Mirrors Extended | Numeric | mm |
| `vehicle_height` | Overall Height | Numeric | mm |
| `vehicle_wheelbase` | Wheelbase | Numeric | mm |
| `vehicle_front_track` | Front Track Width | Numeric | mm |
| `vehicle_rear_track` | Rear Track Width | Numeric | mm |
| `vehicle_front_overhang` | Front Overhang | Numeric | mm |
| `vehicle_rear_overhang` | Rear Overhang | Numeric | mm |
| `vehicle_ground_clearance` | Ground Clearance | Numeric | mm |
| `vehicle_approach_angle` | Approach Angle | Numeric | Â° |
| `vehicle_departure_angle` | Departure Angle | Numeric | Â° |
| `vehicle_breakover_angle` | Breakover Angle | Numeric | Â° |

Atribut tersebut diterapkan sesuai jenis kendaraan dan kebutuhan informasi yang tersedia.

### 4.14.2. Dimension Measurement Context

Dimensi kendaraan dapat memiliki perbedaan berdasarkan kondisi dan konfigurasi.

Contohnya:
- Tinggi kendaraan dengan roof rail atau tanpa roof rail.
- Lebar kendaraan dengan spion terbuka atau terlipat.
- Ground clearance pada kondisi kosong atau berbeban.
- Dimensi kendaraan dengan pilihan paket bodi tertentu.

Karena itu, apabila sumber menyediakan konteks pengukuran, informasi tersebut harus dipertahankan.

### 4.14.3. Specialized Vehicle Dimensions

Kendaraan tertentu membutuhkan atribut tambahan.

Contoh:
- Pickup: dimensi cargo bed.
- Off-road vehicle: approach angle, departure angle, breakover angle, wading depth.
- Convertible: informasi konfigurasi atap.
- Minivan: konfigurasi kursi dan ruang kabin.

Atribut khusus tidak boleh diwajibkan pada seluruh kendaraan.

---

## 4.15. Vehicle Weight & Load Capacity

### 4.15.1. Weight Attributes

| Specification Code | Attribute | Suggested Data Type | Unit |
|---|---|---|---|
| `vehicle_curb_weight` | Curb Weight / Kerb Weight | Numeric | kg |
| `vehicle_dry_weight` | Dry Weight | Numeric | kg |
| `vehicle_unladen_weight` | Unladen Weight | Numeric | kg |
| `vehicle_gvw` | Gross Vehicle Weight | Numeric | kg |
| `vehicle_gvm` | Gross Vehicle Mass | Numeric | kg |
| `vehicle_gvwr` | Gross Vehicle Weight Rating | Numeric | kg |
| `vehicle_front_axle_weight` | Front Axle Weight | Numeric | kg |
| `vehicle_rear_axle_weight` | Rear Axle Weight | Numeric | kg |

### 4.15.2. Load Capacity Attributes

| Specification Code | Attribute | Suggested Data Type | Unit |
|---|---|---|---|
| `vehicle_payload_capacity` | Payload Capacity | Numeric | kg |
| `vehicle_braked_towing_capacity` | Braked Towing Capacity | Numeric | kg |
| `vehicle_unbraked_towing_capacity` | Unbraked Towing Capacity | Numeric | kg |
| `vehicle_roof_load_capacity` | Maximum Roof Load | Numeric | kg |
| `vehicle_towball_load_capacity` | Towball Load Capacity | Numeric | kg |

### 4.15.3. Weight & Load Integrity Rules

Curb weight, dry weight, unladen weight, GVWR, GVM, payload, dan towing capacity merupakan atribut yang berbeda.

Aturan penting:

1. Curb weight tidak boleh otomatis dianggap sama dengan dry weight.
2. GVWR dan GVM harus dipertahankan berdasarkan istilah dan standar sumber.
3. Payload tidak boleh disamakan dengan gross vehicle mass.
4. Towing capacity harus membedakan braked dan unbraked apabila sumber menyediakan keduanya.
5. Nilai berat harus mempertahankan kondisi pengukuran.
6. Nilai tidak boleh digabung apabila menggunakan definisi standar yang berbeda tanpa validasi.

---

## 4.16. Basic Vehicle Configuration

Basic Vehicle Configuration menyimpan informasi konfigurasi umum yang membantu pengguna memahami bentuk dan karakteristik dasar kendaraan.

Atribut dapat mencakup:

- Number of doors.
- Number of seats.
- Seating configuration.
- Steering position: left-hand drive atau right-hand drive.
- Engine position jika relevan.
- Engine orientation jika relevan.
- Passenger/cargo layout.
- Spare tire configuration.
- Roof configuration.

Atribut yang sudah memiliki struktur khusus tidak boleh diduplikasi pada kelompok ini.

Contohnya, jumlah kursi dan pintu harus mempunyai satu definisi data utama. Pengelompokan di halaman UI boleh berbeda, tetapi tidak boleh menghasilkan dua nilai database yang saling bertentangan.

---

## 4.17. Vehicle Performance Data Model

### 4.17.1. Performance Specification

Sebagian informasi performa dapat disimpan sebagai Configuration Specification Values.

Contoh:
- Maximum vehicle speed.
- Manufacturer-published acceleration.
- Combined system output.
- Electric driving range.
- Fuel consumption.
- Energy consumption.

Namun, nilai performa juga dapat berasal dari pengujian yang berbeda-beda. Karena itu, TORQMETRA membutuhkan entitas terpisah untuk mempertahankan konteks setiap hasil pengukuran.

### 4.17.2. Vehicle Performance Measurements

**Table:** `vehicle_performance_measurements`

Entitas ini menyimpan hasil pengukuran atau klaim performa kendaraan yang memiliki konteks berbeda.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hasil pengukuran. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| metric_code | VARCHAR(80) | Not Null | Jenis metrik performa. |
| result_value | NUMERIC(20,6) | Not Null | Nilai hasil. |
| unit_id | UUID | Foreign Key, Not Null | Satuan hasil. |
| measurement_method | VARCHAR(40) | Not Null | Metode atau jenis hasil. |
| measurement_conditions | TEXT | Nullable | Kondisi pengujian. |
| test_date | DATE | Nullable | Tanggal pengujian. |
| test_location | VARCHAR(160) | Nullable | Lokasi pengujian. |
| created_at | TIMESTAMPTZ | Not Null | Waktu record dibuat. |

**Example Metric Codes:**

- `acceleration_0_100_kmh`
- `acceleration_0_60_mph`
- `acceleration_0_200_kmh`
- `quarter_mile_time`
- `quarter_mile_trap_speed`
- `maximum_speed`
- `braking_distance`
- `electric_range`
- `fuel_economy`
- `energy_consumption`

### 4.17.3. Measurement Method

| Method | Description |
|---|---|
| `manufacturer_claim` | Angka yang dipublikasikan manufacturer. |
| `independent_test` | Hasil pengujian dari pihak independen. |
| `instrumented_test` | Pengujian menggunakan instrumen pengukuran. |
| `calculated` | Nilai yang diperoleh melalui perhitungan deterministik. |
| `estimated` | Nilai perkiraan dengan metode yang diketahui. |

Hasil simulasi aplikasi tidak boleh dicampurkan sebagai hasil pengujian aktual. Simulation Result akan disimpan pada domain Race & Performance Simulator.

### 4.17.4. Performance Integrity Rules

- Waktu akselerasi harus memiliki titik awal dan akhir yang jelas.
- 0–100 km/h tidak boleh disamakan dengan 0–60 mph.
- Pengujian seperempat mil harus memiliki informasi jarak dan jenis hasil yang sesuai.
- Angka manufacturer claim harus dibedakan dari hasil independent test.
- Kondisi pengujian harus dicatat apabila tersedia.
- Hasil yang menggunakan konfigurasi atau kondisi berbeda tidak boleh dibandingkan tanpa konteks.
- Nilai tidak boleh ditampilkan seolah-olah merupakan hasil pengukuran resmi jika hanya berupa estimasi.

---

## 4.18. Fuel Economy, Energy Efficiency & Range

### 4.18.1. Fuel Economy Attributes

Informasi efisiensi kendaraan dengan bahan bakar cair dapat meliputi:

| Specification Code | Attribute | Suggested Unit |
|---|---|---|
| `fuel_city_consumption` | City Fuel Consumption | L/100 km |
| `fuel_highway_consumption` | Highway Fuel Consumption | L/100 km |
| `fuel_combined_consumption` | Combined Fuel Consumption | L/100 km |
| `fuel_tank_capacity` | Fuel Tank Capacity | L |
| `fuel_co2_emissions` | CO2 Emissions | g/km |

### 4.18.2. Electric Efficiency Attributes

| Specification Code | Attribute | Suggested Unit |
|---|---|---|
| `electric_energy_consumption` | Energy Consumption | kWh/100 km |
| `electric_range_wltp` | WLTP Range | km |
| `electric_range_epa` | EPA Range | km |
| `electric_range_other` | Other Declared Range | km |
| `electric_battery_capacity` | Battery Capacity | kWh |

### 4.18.3. Test Standard & Range Context

Fuel economy, energy consumption, dan driving range dapat berbeda berdasarkan metode pengujian.

Contoh standar atau konteks:
- WLTP.
- EPA.
- NEDC.
- JC08.
- CLTC.
- Manufacturer-declared test cycle.
- Real-world measured result.

Nilai dari pengujian tersebut tidak boleh digabung sebagai satu angka tanpa mempertahankan test standard.

Apabila satu kendaraan mempunyai beberapa nilai range, setiap nilai harus tetap mempunyai konteks pengukuran atau deklarasi yang berbeda.

---

## 4.19. Chassis, Suspension, Braking, Wheels & Tires

### 4.19.1. Chassis & Suspension Attributes

Atribut yang dapat disimpan:

| Specification Code | Attribute | Suggested Data Type |
|---|---|---|
| `front_suspension_type` | Front Suspension Type | Text |
| `rear_suspension_type` | Rear Suspension Type | Text |
| `front_suspension_design` | Front Suspension Design | Text |
| `rear_suspension_design` | Rear Suspension Design | Text |
| `steering_system_type` | Steering System Type | Text |
| `steering_assist_type` | Steering Assistance | Text |
| `chassis_configuration` | Chassis Configuration | Text |

### 4.19.2. Braking Attributes

| Specification Code | Attribute | Suggested Data Type |
|---|---|---|
| `front_brake_type` | Front Brake Type | Text |
| `rear_brake_type` | Rear Brake Type | Text |
| `front_disc_diameter` | Front Disc Diameter | Numeric, mm |
| `rear_disc_diameter` | Rear Disc Diameter | Numeric, mm |
| `abs_available` | Anti-lock Braking System | Boolean |
| `brake_regeneration_available` | Regenerative Braking | Boolean |

### 4.19.3. Wheels & Tires

| Specification Code | Attribute | Suggested Data Type |
|---|---|---|
| `wheel_diameter_front` | Front Wheel Diameter | Numeric, inch |
| `wheel_diameter_rear` | Rear Wheel Diameter | Numeric, inch |
| `wheel_width_front` | Front Wheel Width | Numeric, inch |
| `wheel_width_rear` | Rear Wheel Width | Numeric, inch |
| `tire_size_front` | Front Tire Size | Text |
| `tire_size_rear` | Rear Tire Size | Text |
| `spare_tire_type` | Spare Tire Type | Text |

Apabila kendaraan menggunakan ukuran ban atau roda berbeda pada bagian depan dan belakang, informasi harus disimpan secara terpisah.

---

## 4.20. Vehicle Features & Technology Data Model

### 4.20.1. Feature Categories

**Table:** `vehicle_feature_categories`

Tabel ini mengelompokkan fitur kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier kategori. |
| parent_id | UUID | Foreign Key, Nullable | Parent category. |
| code | VARCHAR(80) | Unique, Not Null | Kode kategori. |
| name | VARCHAR(120) | Not Null | Nama kategori. |
| description | TEXT | Nullable | Penjelasan kategori. |
| display_order | INTEGER | Nullable | Urutan tampilan. |

**Example Categories:**
- Safety.
- Driver Assistance.
- Exterior.
- Interior.
- Comfort.
- Convenience.
- Infotainment.
- Connectivity.
- Lighting.
- Off-road Technology.
- Driving Modes.

### 4.20.2. Vehicle Feature Definitions

**Table:** `vehicle_feature_definitions`

Entitas ini mendefinisikan fitur yang dapat dimiliki atau ditawarkan pada suatu kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier feature. |
| category_id | UUID | Foreign Key, Not Null | Kategori feature. |
| code | VARCHAR(100) | Unique, Not Null | Kode feature. |
| name | VARCHAR(160) | Not Null | Nama feature. |
| description | TEXT | Nullable | Penjelasan feature. |
| is_active | BOOLEAN | Not Null | Status penggunaan. |

### 4.20.3. Configuration Features

**Table:** `configuration_features`

Tabel penghubung antara konfigurasi kendaraan dan fitur yang tersedia.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan. |
| configuration_id | UUID | Foreign Key, Not Null | Konfigurasi kendaraan. |
| feature_id | UUID | Foreign Key, Not Null | Definisi fitur. |
| availability_status | VARCHAR(30) | Not Null | Status ketersediaan fitur. |
| notes | TEXT | Nullable | Catatan konteks. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pencatatan. |

**Availability Status:**

- `standard`
- `optional`
- `package_dependent`
- `market_dependent`
- `unavailable`
- `unknown`

**Feature Rules:**
- Satu konfigurasi dapat mempunyai banyak fitur.
- Satu feature definition dapat digunakan oleh banyak konfigurasi.
- Fitur yang hanya tersedia pada paket opsional tidak boleh ditampilkan sebagai fitur standar.
- Fitur yang berbeda antar-market harus mempertahankan konteks market melalui informasi konfigurasi atau relasi pasar yang sesuai.
- Ketersediaan fitur tidak boleh diasumsikan dari konfigurasi kendaraan lain yang hanya memiliki nama serupa.

---

## 4.21. Safety & Driver Assistance Data

Keselamatan kendaraan membutuhkan penyimpanan yang lebih terstruktur daripada sekadar daftar fitur.

Informasi keselamatan dapat mencakup:
- Airbag configuration.
- Anti-lock Braking System.
- Electronic Stability Control.
- Traction Control.
- Advanced Driver Assistance Systems.
- Collision Warning.
- Automatic Emergency Braking.
- Lane Keeping Assistance.
- Blind Spot Monitoring.
- Adaptive Cruise Control.

Sebagian fitur tersebut dapat dikelola melalui `vehicle_feature_definitions` dan `configuration_features`.

Namun, hasil penilaian keselamatan dari lembaga pengujian perlu dibedakan sebagai data evaluasi, bukan status fitur kendaraan.

**Important Distinction:**

| Safety Information | Data Treatment |
|---|---|
| ABS tersedia | Vehicle Feature |
| Airbag count | Technical Specification |
| Adaptive Cruise Control tersedia | Vehicle Feature |
| Euro NCAP rating | External Safety Assessment |
| ASEAN NCAP rating | External Safety Assessment |
| Crash-test result | External Test Result |

Rating dan hasil pengujian keselamatan harus mempertahankan lembaga, tahun pengujian, protokol, serta konteks model yang diuji.

Detail relasi dengan sumber dan bukti akan dibahas pada Section 05.

---

## 4.22. Missing Data & Attribute Applicability Rules

Tidak seluruh kendaraan memiliki seluruh atribut spesifikasi.

TORQMETRA harus mempertahankan perbedaan antara:

| Situation | Example | Data Treatment |
|---|---|---|
| Known Value | Mesin memiliki kapasitas 1.998 cc. | Simpan nilai numerik dan satuan. |
| Unknown | Kapasitas baterai belum diketahui. | `unknown`. |
| Not Available | Tidak ditemukan informasi dari sumber yang diperiksa. | `not_available`. |
| Not Applicable | Kendaraan BEV tidak mempunyai kapasitas tangki bensin konvensional. | `not_applicable`. |
| Unverified | Nilai ditemukan tetapi belum diverifikasi. | `unverified`. |

**Rules:**

1. Nilai kosong tidak boleh otomatis dianggap nol.
2. Atribut khusus tidak perlu dibuat untuk kendaraan yang tidak menggunakannya.
3. Status data harus disimpan ketika informasi belum lengkap.
4. Data estimasi harus memiliki identitas metode dan status yang jelas.
5. Informasi yang bertentangan tidak boleh dipilih secara sembarangan.
6. Perbandingan harus memperlihatkan nilai yang tidak tersedia atau tidak dapat dibandingkan.

---

## 4.23. Technical Data Provenance Boundary

Section 04 berfokus pada struktur dan nilai spesifikasi teknis.

Namun, informasi teknis harus tetap mempunyai hubungan dengan provenance dan sumber.

Hubungan sumber akan dibangun melalui Section 05 — Data Sources, Provenance & Verification.

Secara konseptual:

```mermaid
flowchart TD
    CONFIG["Vehicle Configuration"]
    COMPONENT["Vehicle Component"]
    DEFINITION["Specification Definition"]

    CONFIG_VALUE["Configuration Specification Value"]
    COMPONENT_VALUE["Component Specification Value"]

    EVIDENCE["Source Evidence"]
    SOURCE["Information Source"]
    VERIFICATION["Verification Record"]

    CONFIG --> CONFIG_VALUE
    DEFINITION --> CONFIG_VALUE

    COMPONENT --> COMPONENT_VALUE
    DEFINITION --> COMPONENT_VALUE

    CONFIG_VALUE --> EVIDENCE
    COMPONENT_VALUE --> EVIDENCE

    EVIDENCE --> SOURCE
    EVIDENCE --> VERIFICATION
```

Aturan utama:
- Setiap nilai teknis yang membutuhkan pembuktian harus dapat dihubungkan dengan sumber yang relevan.
- Nilai kanonis yang telah dinormalisasi harus dapat ditelusuri ke informasi sumbernya.
- Nilai yang berasal dari manufacturer, pengujian independen, perhitungan, atau estimasi harus dibedakan.
- Perubahan nilai tidak boleh menghilangkan riwayat bukti dan pemeriksaan sebelumnya.

Detail tabel sumber, evidence, verifikasi, dan konflik informasi tidak akan diduplikasi di Section 04.

---

## 4.24. Market Price & Commercial Data Boundary

Harga kendaraan merupakan informasi komersial dan market data, bukan spesifikasi teknis.

Karena itu, harga tidak dimasukkan ke dalam `configuration_specification_values`.

Informasi harga dapat dikembangkan sebagai entitas tersendiri yang terhubung dengan `vehicle_market_offerings` dari Section 03.

Jenis harga yang berpotensi didukung:
- Launch Price.
- Manufacturer Suggested Retail Price (MSRP).
- Official List Price.
- Market-specific New Vehicle Price.
- Historical Price Observation.

Data harga perlu memiliki:
- Market.
- Currency.
- Validity period.
- Price type.
- Source.
- Kondisi kendaraan apabila relevan.

Harga kendaraan baru, harga bekas yang diiklankan, dan harga transaksi aktual tidak boleh digabung menjadi satu jenis nilai.

Detail struktur harga dapat ditambahkan sebagai bagian dari pengembangan domain Market Data ketika kebutuhan dan cakupannya sudah disepakati.

---

## 4.25. Cross-Module Data Usage

| Module | Data Used | Purpose |
|---|---|---|
| Automotive AI Intelligence | Specifications, components, features | Menjelaskan spesifikasi dan karakteristik kendaraan. |
| Vehicle Comparison | Technical specification values | Menyelaraskan atribut dan membandingkan kendaraan. |
| Performance Simulator | Engine, powertrain, mass, transmission, drivetrain, tires | Menyediakan input teknis untuk kalkulasi simulasi. |
| Interactive 3D Vehicle Experience | Dimensions, components, configuration | Menghubungkan aset visual dengan identitas kendaraan. |
| Global Explorer | Technical vehicle attributes when relevant | Memberikan konteks industri dan kendaraan. |
| Maintenance & Ownership | Engine, powertrain, components, usage context | Menghubungkan kendaraan dengan panduan dan jadwal perawatan. |
| Modification & Tuning | Engine, motor, transmission, drivetrain | Menjadi dasar analisis kompatibilitas modifikasi. |
| Learning Center | Technical attributes and component references | Menghubungkan materi pembelajaran dengan informasi kendaraan. |
| Personal Garage | Vehicle Configuration | Menyimpan referensi konfigurasi kendaraan pengguna. |
| Administration | Specification definitions and values | Mengelola, meninjau, dan memperbarui data teknis. |

### 4.25.1. Simulator Data Integrity

Race & Performance Simulator membutuhkan data teknis yang lebih spesifik dibanding halaman katalog biasa.

Contoh parameter:
- Engine power and torque.
- Power curve.
- Vehicle mass.
- Transmission gear ratios.
- Final drive ratio.
- Drivetrain layout.
- Tire dimensions and grip assumptions.
- Aerodynamic information.
- Performance measurements.

Apabila parameter yang diperlukan belum tersedia, Simulation Engine harus menangani kekurangan tersebut melalui aturan input, asumsi yang terdokumentasi, atau status tidak dapat dijalankan.

AI tidak boleh mengarang parameter teknis untuk melengkapi input simulasi.

Perhitungan dan snapshot simulasi akan diatur dalam Section 09 — Vehicle Comparison & Simulator Data.

---

## 4.26. Entity Relationship Diagram

Diagram berikut menggambarkan hubungan utama data spesifikasi teknis.

```mermaid
erDiagram
    VEHICLE_CONFIGURATIONS ||--o{ CONFIGURATION_POWERTRAIN_SYSTEMS : uses
    CONFIGURATION_POWERTRAIN_SYSTEMS ||--o{ CONFIGURATION_COMPONENTS : contains

    VEHICLE_CONFIGURATIONS ||--o{ CONFIGURATION_COMPONENTS : installs

    CONFIGURATION_COMPONENTS ||--o{ COMPONENT_SPECIFICATION_VALUES : has
    SPECIFICATION_DEFINITIONS ||--o{ COMPONENT_SPECIFICATION_VALUES : defines

    VEHICLE_CONFIGURATIONS ||--o{ CONFIGURATION_SPECIFICATION_VALUES : has
    SPECIFICATION_DEFINITIONS ||--o{ CONFIGURATION_SPECIFICATION_VALUES : defines

    SPECIFICATION_GROUPS ||--o{ SPECIFICATION_DEFINITIONS : groups

    MEASUREMENT_DIMENSIONS ||--o{ MEASUREMENT_UNITS : contains
    MEASUREMENT_UNITS ||--o{ SPECIFICATION_DEFINITIONS : canonical_unit

    VEHICLE_CONFIGURATIONS ||--o{ CONFIGURATION_DRIVETRAINS : uses
    CONFIGURATION_COMPONENTS ||--o{ TRANSMISSION_GEAR_RATIOS : defines

    VEHICLE_CONFIGURATIONS ||--o{ VEHICLE_PERFORMANCE_MEASUREMENTS : records

    VEHICLE_CONFIGURATIONS ||--o{ CONFIGURATION_FEATURES : includes
    VEHICLE_FEATURE_DEFINITIONS ||--o{ CONFIGURATION_FEATURES : assigned
    VEHICLE_FEATURE_CATEGORIES ||--o{ VEHICLE_FEATURE_DEFINITIONS : groups
```

Diagram ini menunjukkan relasi konseptual. Tabel dengan atribut teknis dan subtype khusus tetap mengikuti definisi `component_type` dan Specification Definition.

---

## 4.27. Data Integrity & Constraints

Aturan integritas utama untuk Vehicle Specifications:

| No. | Rule | Purpose |
|---:|---|---|
| 1 | Setiap spesifikasi harus memiliki referensi Configuration atau Component yang valid. | Menjaga konteks kendaraan. |
| 2 | Specification Definition harus memiliki kode unik. | Memastikan identitas atribut konsisten. |
| 3 | Setiap definisi harus mempunyai tipe data yang jelas. | Menghindari pencampuran tipe nilai. |
| 4 | Nilai numerik harus menggunakan satuan yang sesuai. | Menjaga konsistensi pengukuran. |
| 5 | Satuan harus sesuai dengan Measurement Dimension. | Mencegah kesalahan konversi. |
| 6 | Nilai hanya boleh disimpan pada satu kolom sesuai tipe datanya. | Menjaga integritas data. |
| 7 | Status data yang tidak tersedia harus dibedakan. | Menghindari asumsi nilai. |
| 8 | Komponen harus mempunyai tipe yang jelas. | Membedakan engine, motor, battery, dan komponen lain. |
| 9 | Satu kendaraan dapat mempunyai beberapa komponen sejenis. | Mendukung multi-motor dan sistem kompleks. |
| 10 | Powertrain Type harus sesuai dengan arsitektur kendaraan yang didokumentasikan. | Menjaga konsistensi sistem penggerak. |
| 11 | Transmission dan Drivetrain tidak boleh dianggap sebagai entitas yang sama. | Menjaga ketepatan klasifikasi teknis. |
| 12 | Curb weight, dry weight, GVWR, GVM, dan payload harus dibedakan. | Menjaga definisi bobot. |
| 13 | Hasil performa harus memiliki konteks pengukuran. | Menjaga validitas perbandingan. |
| 14 | Fitur kendaraan harus memiliki status ketersediaan. | Membedakan fitur standar dan opsional. |
| 15 | Nilai teknis yang membutuhkan bukti harus dapat ditelusuri. | Mendukung verification dan audit. |
| 16 | Data simulasi tidak boleh diperlakukan sebagai hasil tes aktual. | Menjaga transparansi hasil teknis. |

### 4.27.1. Suggested Unique Constraints

Beberapa constraint yang perlu disiapkan:

- Unique `code` pada Specification Groups.
- Unique `code` pada Specification Definitions.
- Unique `code` pada Measurement Dimensions dan Measurement Units.
- Unique kombinasi `configuration_id` dan `specification_definition_id` untuk atribut tunggal.
- Unique kombinasi `component_id` dan `specification_definition_id` untuk atribut tunggal.
- Unique kombinasi `configuration_id` dan `feature_id` pada Configuration Features.
- Unique kombinasi `transmission_component_id` dan `gear_number` pada Transmission Gear Ratios.

Atribut yang dapat mempunyai beberapa hasil dalam kondisi pengukuran berbeda harus menggunakan struktur pengukuran berulang, bukan dipaksakan ke dalam satu record tunggal.

---

## 4.28. Initial Decisions for Review

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | Spesifikasi menggunakan pendekatan dedicated entities dan Specification Catalog. | Menjaga struktur data inti sekaligus mendukung perluasan atribut. |
| 2 | Unit dan measurement dimensions menjadi entitas tersendiri. | Menjaga konsistensi pengukuran. |
| 3 | Setiap spesifikasi terkait dengan Vehicle Configuration atau Component. | Menjaga konteks nilai teknis. |
| 4 | Powertrain System dipisahkan dari Vehicle Component. | Mendukung beberapa teknologi dan komponen dalam satu kendaraan. |
| 5 | Engine, Electric Motor, Battery, dan Fuel Cell direpresentasikan melalui komponen terstruktur. | Mendukung konfigurasi ICE, hybrid, EV, dan FCEV. |
| 6 | Transmission dan Drivetrain menggunakan struktur yang berbeda. | Menjaga makna masing-masing atribut teknis. |
| 7 | Dimensi, bobot, kapasitas, dan atribut teknis umum menggunakan Specification Catalog. | Mengurangi kolom yang tidak relevan pada satu tabel besar. |
| 8 | Performa dengan konteks pengujian berbeda menggunakan entitas pengukuran tersendiri. | Mendukung manufacturer claim dan independent test tanpa mencampurkannya. |
| 9 | Fitur kendaraan memiliki Feature Catalog dan status availability. | Membedakan standar, opsional, dan market-dependent. |
| 10 | Data yang tidak tersedia atau tidak berlaku menggunakan status eksplisit. | Menghindari nilai nol yang menyesatkan. |
| 11 | Data harga dipisahkan dari spesifikasi teknis. | Menjaga pemisahan antara technical data dan market/commercial data. |
| 12 | Data simulasi dikelola terpisah dari performance measurements aktual. | Mempertahankan integritas perhitungan dan sumber data. |

### Open Decisions

Hal-hal yang masih perlu disempurnakan:
- Daftar final Specification Definitions.
- Penentuan atribut wajib dan opsional untuk setiap kategori kendaraan.
- Standar pengukuran dan satuan yang digunakan.
- Detail atribut khusus kendaraan ICE, hybrid, BEV, dan FCEV.
- Standar penyimpanan kurva power dan torque.
- Struktur data untuk fitur yang berbeda berdasarkan market dan paket perlengkapan.
- Detail pengelolaan measurement conditions.
- Atribut teknis minimum yang wajib tersedia agar kendaraan dapat digunakan pada Simulation Engine.
- Struktur data harga kendaraan dan histori harga.

Nilai spesifikasi tidak boleh diisi berdasarkan asumsi ketika bukti yang memadai belum tersedia.

---

## 4.29. Scope Boundary with Other Sections

Untuk menghindari duplikasi tanggung jawab:

| Section | Focus |
|---|---|
| Section 03 | Vehicle identity, model hierarchy, configuration, market offering. |
| Section 04 | Technical specifications, measurements, components, features. |
| Section 05 | Sources, evidence, verification, data quality, conflicts. |
| Section 06 | Vehicle images, documents, media, and 3D asset metadata. |
| Section 07 | Countries, regions, facilities, markets, and geographical relationships. |
| Section 08 | AI interactions, requests, analyses, and knowledge references. |
| Section 09 | Vehicle comparisons and simulation records. |
| Section 10 | Personal Garage, ownership, and maintenance data. |
| Section 11 | Modification, tuning, learning, and content data. |

Section 04 menetapkan bagaimana spesifikasi teknis direpresentasikan. Bagian berikutnya akan mengatur bagaimana setiap spesifikasi memperoleh sumber, bukti, dan status verifikasi.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 05 — Data Sources, Provenance & Verification

**Core Principle:**

Setiap spesifikasi kendaraan TORQMETRA harus disimpan dengan struktur teknis yang tepat, satuan dan definisi yang konsisten, konteks konfigurasi yang jelas, serta kemampuan untuk ditelusuri kembali ke sumber informasi yang mendukungnya.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# 05. DATA SOURCES, PROVENANCE & VERIFICATION DATA MODEL

**Document:** `DATA_MODEL.md`
**Section:** 05 — Data Sources, Provenance & Verification
**Domain:** Automotive Encyclopedia & Administration
**Status:** Draft for Review

---

## 5.1. Overview

Data Sources, Provenance & Verification merupakan bagian yang mengelola asal informasi, bukti pendukung, proses pemeriksaan, kualitas data, dan riwayat perubahan informasi di TORQMETRA.

Sebagai Global Automotive Intelligence Platform, TORQMETRA akan mengumpulkan informasi dari berbagai sumber dengan tingkat kredibilitas, konteks, dan kelengkapan yang berbeda.

Informasi kendaraan dapat berasal dari:
- Website resmi manufacturer.
- Katalog produk dan technical specifications.
- Owner's manual dan service manual.
- Dokumen pemerintah dan regulasi kendaraan.
- Lembaga pengujian keselamatan.
- Publikasi dan media otomotif profesional.
- Independent vehicle testing.
- Technical databases dan automotive references.
- Sumber penelitian dan publikasi teknis lainnya.

Sumber yang berbeda dapat memberikan angka atau informasi yang tidak sama. Perbedaan tersebut tidak selalu berarti salah satu sumber keliru. Bisa jadi kendaraan yang dibahas memiliki tahun model, varian, pasar, atau metode pengukuran yang berbeda.

Karena itu, TORQMETRA harus memiliki sistem yang dapat mempertahankan sumber, konteks informasi, serta keputusan verifikasinya.

### 5.1.1. Main Objectives

1. Menyimpan informasi sumber secara terstruktur.
2. Menghubungkan sumber dengan entitas dan nilai data yang didukungnya.
3. Menyimpan bukti spesifik dari dokumen sumber.
4. Mengklasifikasikan kredibilitas dan karakteristik sumber.
5. Memverifikasi informasi sebelum dipublikasikan.
6. Menangani informasi yang belum lengkap atau belum terverifikasi.
7. Mendeteksi dan mengelola konflik antar-sumber.
8. Mencatat koreksi dan perubahan data.
9. Memantau kualitas serta keterkinian informasi.
10. Memastikan seluruh informasi dapat ditelusuri kembali.

### 5.1.2. Related Requirements

| Requirement ID | Requirement |
|---|---|
| FR-004 | Source, Verification & Vehicle Media |
| FR-082 | Vehicle Data Management |
| FR-083 | Data Source & Verification Management |
| FR-093 | Data Quality & Content Governance |
| BR-004 | Data Accuracy & Source Traceability |
| BR-005 | Missing, Unverified & Conflicting Data |
| BR-007 | Data Classification & Transparency |

---

## 5.2. Core Data Provenance Principles

### 5.2.1. Source Traceability

Setiap informasi yang dipublikasikan harus memiliki dasar informasi yang dapat ditelusuri.

Contoh:

TORQMETRA menyimpan informasi:

- Vehicle: Honda Civic Type R.
- Generation: FL5.
- Specification: Maximum Power.
- Value: 243 kW.

Sistem tidak cukup hanya menyimpan angka `243`.

Informasi tersebut harus dapat ditelusuri ke sumber yang menjelaskan:
- Kendaraan yang dimaksud.
- Generasi dan konfigurasi.
- Nilai maksimum tenaga.
- Satuan yang digunakan.
- Konteks pasar.
- Dokumen atau publikasi sumber.
- Waktu informasi diterbitkan atau diperiksa.

### 5.2.2. Source and Evidence Are Different

Source dan Evidence tidak boleh dianggap sebagai satu entitas.

| Concept | Meaning | Example |
|---|---|---|
| Source | Organisasi, penerbit, atau penyedia informasi. | Honda, Toyota, Euro NCAP |
| Source Document | Dokumen atau halaman yang diterbitkan oleh Source. | Official Technical Specification PDF |
| Evidence | Pernyataan atau informasi spesifik dalam dokumen tersebut. | Maximum power 243 kW |
| Verification | Proses pemeriksaan terhadap evidence. | Reviewer memeriksa kecocokan nilai dan konfigurasi. |

Satu Source dapat mempunyai banyak dokumen. Satu dokumen dapat mengandung banyak evidence, dan satu klaim dapat didukung oleh beberapa evidence dari sumber berbeda.

### 5.2.3. Context-Aware Verification

Kredibilitas sumber harus dinilai berdasarkan jenis informasi yang diperiksa.

Contohnya:

- Manufacturer merupakan sumber utama untuk spesifikasi resmi yang diterbitkannya.
- Lembaga pemerintah dapat menjadi sumber utama untuk dokumen homologasi dan informasi regulasi.
- Lembaga NCAP merupakan sumber relevan untuk hasil pengujian keselamatan berdasarkan protokolnya.
- Media pengujian otomotif profesional dapat menjadi sumber untuk hasil akselerasi, pengereman, dan pengujian independen.
- Owner's manual merupakan sumber penting untuk instruksi dan jadwal perawatan tertentu.

Sumber yang kredibel untuk satu jenis informasi belum tentu menjadi sumber terbaik untuk jenis informasi lainnya.

### 5.2.4. No Assumption-Based Publishing

Informasi yang belum ditemukan tidak boleh diisi dengan angka perkiraan tanpa dasar.

Sistem harus membedakan:
- Informasi tersedia dan didukung sumber.
- Informasi belum ditemukan.
- Informasi tidak berlaku.
- Informasi ditemukan tetapi belum diperiksa.
- Informasi bertentangan.
- Informasi sudah tidak relevan atau perlu diperiksa ulang.

### 5.2.5. Evidence-Based Decisions

Keputusan verifikasi harus memiliki dasar yang dapat diperiksa.

Reviewer tidak boleh mengubah data hanya berdasarkan ingatan, opini, atau asumsi tanpa evidence yang memadai.

Jika informasi belum dapat dipastikan, data harus tetap berada dalam status yang sesuai dan tidak dipublikasikan sebagai fakta terverifikasi.

### 5.2.6. Preserve Original Context

Data yang ditemukan dari sumber harus mempertahankan konteks aslinya.

Contoh:
- Satuan asli tidak boleh dihilangkan ketika normalisasi dilakukan.
- Metode pengujian harus dipertahankan.
- Market tidak boleh diasumsikan sama.
- Model year tidak boleh diganti dengan production year.
- Manufacturer claim tidak boleh dianggap independent test result.

Nilai hasil normalisasi harus tetap dapat ditelusuri ke nilai sumbernya.

### 5.2.7. Licensing and Attribution

Ketersediaan informasi secara publik tidak otomatis berarti seluruh konten sumber bebas untuk disalin atau dipublikasikan.

Sistem harus mempertimbangkan:
- Hak penggunaan informasi.
- Hak cipta dokumen dan gambar.
- Lisensi database.
- Ketentuan penggunaan website.
- Kewajiban atribusi.
- Batas penyimpanan salinan dokumen.
- Hak penggunaan untuk kebutuhan turunan.

Jika suatu sumber tidak memberikan izin untuk menyimpan atau menampilkan salinan dokumen, TORQMETRA cukup menyimpan metadata dan referensi yang diperbolehkan.

---

## 5.3. Source Classification & Reliability Model

### 5.3.1. Source Categories

**Table:** `data_source_categories`

Tabel ini menyimpan kategori sumber berdasarkan fungsi informasinya.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier kategori. |
| code | VARCHAR(60) | Unique, Not Null | Kode kategori. |
| name | VARCHAR(120) | Not Null | Nama kategori. |
| description | TEXT | Nullable | Penjelasan kategori. |
| is_active | BOOLEAN | Not Null | Status kategori. |

**Initial Categories:**

| Category | Purpose |
|---|---|
| `manufacturer_official` | Informasi resmi dari manufacturer. |
| `government_regulatory` | Regulasi dan dokumen pemerintah. |
| `homologation` | Informasi homologasi atau sertifikasi. |
| `safety_testing` | Hasil pengujian keselamatan. |
| `independent_testing` | Pengujian kendaraan independen. |
| `technical_publication` | Publikasi teknis dan penelitian. |
| `automotive_media` | Media dan publikasi otomotif. |
| `technical_database` | Database referensi teknis. |
| `owner_manual` | Owner's manual dan petunjuk penggunaan. |
| `service_manual` | Service manual dan dokumen perawatan. |
| `market_reference` | Informasi pasar dan harga. |
| `community_reference` | Forum dan komunitas otomotif. |
| `other` | Kategori sumber lainnya. |

Kategori ini digunakan untuk mengelompokkan sumber, bukan menetapkan kredibilitas secara otomatis.

### 5.3.2. Data Sources

**Table:** `data_sources`

Entitas ini merepresentasikan organisasi, penerbit, lembaga, atau penyedia informasi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier sumber. |
| name | VARCHAR(180) | Not Null | Nama organisasi atau penerbit. |
| slug | VARCHAR(200) | Unique, Not Null | Identifier URL internal. |
| website_url | TEXT | Nullable | Website utama. |
| source_type | VARCHAR(40) | Not Null | Jenis sumber. |
| country_id | UUID | Foreign Key, Nullable | Negara asal atau keterkaitan sumber. |
| description | TEXT | Nullable | Deskripsi sumber. |
| operating_status | VARCHAR(30) | Not Null | Status sumber. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

**Source Types:**
- `manufacturer`
- `government_agency`
- `testing_organization`
- `research_institution`
- `publisher`
- `database_provider`
- `community`
- `other`

Satu source dapat memiliki beberapa kategori melalui tabel hubungan.

### 5.3.3. Source–Category Relationships

**Table:** `data_source_category_assignments`

Menghubungkan satu Source dengan satu atau beberapa kategori.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| source_id | UUID | Primary Key, Foreign Key | Sumber informasi. |
| category_id | UUID | Primary Key, Foreign Key | Kategori sumber. |

Hubungan many-to-many digunakan karena satu organisasi dapat menerbitkan berbagai jenis informasi.

Contohnya, sebuah manufacturer dapat menerbitkan katalog kendaraan, owner manual, technical specifications, dan safety information.

### 5.3.4. Source Reliability Assessment

**Table:** `source_reliability_assessments`

Tabel ini menyimpan penilaian karakteristik sumber berdasarkan kategori informasi tertentu.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier assessment. |
| source_id | UUID | Foreign Key, Not Null | Sumber yang dinilai. |
| category_id | UUID | Foreign Key, Not Null | Kategori informasi yang dinilai. |
| reliability_level | VARCHAR(30) | Not Null | Penilaian tingkat keandalan. |
| assessment_notes | TEXT | Nullable | Catatan dan batasan sumber. |
| assessed_by | UUID | Foreign Key, Nullable | Reviewer yang melakukan penilaian. |
| assessed_at | TIMESTAMPTZ | Not Null | Waktu penilaian. |
| valid_until | TIMESTAMPTZ | Nullable | Masa evaluasi berlaku jika ditentukan. |

**Suggested Reliability Levels:**

- `high`
- `moderate`
- `limited`
- `unassessed`

Tingkat tersebut merupakan penilaian internal TORQMETRA dan bukan sertifikasi resmi terhadap organisasi sumber.

**Important Rules:**

1. Reliability bukan rating universal yang berlaku untuk semua informasi.
2. Sumber dapat dinilai tinggi untuk spesifikasi resmi tetapi tidak relevan untuk hasil pengujian independen.
3. Penilaian harus memiliki alasan yang dapat diperiksa.
4. Penilaian dapat diperbarui jika metode, reputasi, atau kualitas sumber berubah.
5. Satu sumber dengan reliability tinggi tetap harus diperiksa kecocokan dokumen dan konteksnya.

---

## 5.4. Source Document Data Model

### 5.4.1. Source Documents

**Table:** `source_documents`

Entitas ini merepresentasikan dokumen, halaman web, publikasi, atau referensi spesifik yang diterbitkan oleh suatu Source.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier dokumen. |
| source_id | UUID | Foreign Key, Not Null | Penerbit dokumen. |
| title | VARCHAR(250) | Not Null | Judul dokumen. |
| document_type | VARCHAR(40) | Not Null | Jenis dokumen. |
| canonical_url | TEXT | Nullable | URL utama. |
| reference_code | VARCHAR(150) | Nullable | Nomor dokumen atau kode publikasi. |
| language | VARCHAR(10) | Nullable | Bahasa dokumen. |
| publication_date | DATE | Nullable | Tanggal publikasi. |
| last_modified_at | TIMESTAMPTZ | Nullable | Tanggal pembaruan sumber jika tersedia. |
| accessed_at | TIMESTAMPTZ | Nullable | Waktu terakhir diakses. |
| edition | VARCHAR(80) | Nullable | Edisi atau versi dokumen. |
| document_status | VARCHAR(30) | Not Null | Status dokumen. |
| created_at | TIMESTAMPTZ | Not Null | Waktu record dibuat. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu record diperbarui. |

**Document Types:**
- `official_specification`
- `technical_document`
- `product_catalog`
- `owner_manual`
- `service_manual`
- `press_release`
- `regulatory_document`
- `homologation_document`
- `safety_test_report`
- `independent_test_report`
- `research_publication`
- `automotive_article`
- `technical_database_record`
- `other`

Dokumen dapat memiliki URL atau referensi dokumen fisik apabila tidak tersedia secara online.

### 5.4.2. Document Status

Status dokumen dapat mencakup:

| Status | Meaning |
|---|---|
| `active` | Dokumen masih dapat digunakan sebagai referensi. |
| `superseded` | Digantikan oleh edisi atau dokumen baru. |
| `unavailable` | Tidak lagi dapat diakses. |
| `archived` | Dipertahankan sebagai referensi historis. |
| `invalid` | Dinyatakan tidak valid untuk digunakan. |

Dokumen yang sudah tidak aktif tidak harus dihapus karena dapat tetap mendukung data historis.

### 5.4.3. Document Version Relationships

**Table:** `source_document_versions`

Digunakan ketika satu dokumen memiliki beberapa edisi atau revisi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier versi. |
| source_document_id | UUID | Foreign Key, Not Null | Dokumen utama. |
| version_label | VARCHAR(100) | Not Null | Nama versi atau edisi. |
| published_at | DATE | Nullable | Tanggal versi diterbitkan. |
| content_hash | VARCHAR(128) | Nullable | Hash untuk mendeteksi perubahan file atau snapshot. |
| archived_reference | TEXT | Nullable | Referensi arsip jika tersedia. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pencatatan. |

Satu dokumen dapat memiliki beberapa versi. Evidence harus menunjuk pada versi yang benar apabila informasi tersebut berasal dari dokumen yang memiliki revisi.

### 5.4.4. Source Document Usage Rights

Metadata hak penggunaan disimpan bersama referensi dokumen atau tabel khusus jika pengelolaannya menjadi lebih kompleks.

Informasi yang perlu tersedia:

- License name.
- Rights status.
- Attribution requirement.
- Attribution text.
- Terms of use URL.
- Permission to store a copy.
- Permission to display.
- Permission to create derived representations.
- Usage restrictions.
- Expiration atau review date apabila berlaku.

**Suggested Rights Status:**
- `unknown`
- `publicly_accessible`
- `permission_required`
- `licensed`
- `restricted`
- `prohibited`

`Publicly accessible` tidak boleh diartikan otomatis sebagai bebas hak cipta atau bebas digunakan ulang.

---

## 5.5. Source Evidence Data Model

### 5.5.1. Source Evidence

**Table:** `source_evidence`

Source Evidence menyimpan informasi spesifik yang ditemukan dalam suatu Source Document.

Satu dokumen dapat memiliki banyak evidence.

Contohnya, technical specification PDF dapat menjadi sumber untuk:
- Engine displacement.
- Maximum power.
- Maximum torque.
- Transmission type.
- Vehicle dimensions.
- Vehicle weight.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier evidence. |
| source_document_id | UUID | Foreign Key, Not Null | Dokumen asal. |
| document_version_id | UUID | Foreign Key, Nullable | Versi dokumen. |
| evidence_type | VARCHAR(40) | Not Null | Jenis evidence. |
| source_locator | VARCHAR(300) | Nullable | Halaman, section, tabel, atau lokasi informasi. |
| excerpt | TEXT | Nullable | Kutipan singkat yang relevan. |
| observed_value_text | TEXT | Nullable | Nilai atau klaim asli dalam sumber. |
| observed_numeric_value | NUMERIC(20,6) | Nullable | Nilai numerik asli jika tersedia. |
| observed_unit_id | UUID | Foreign Key, Nullable | Satuan asli. |
| context_description | TEXT | Nullable | Konteks klaim. |
| evidence_hash | VARCHAR(128) | Nullable | Hash untuk identifikasi evidence. |
| captured_at | TIMESTAMPTZ | Not Null | Waktu evidence dicatat. |
| captured_by | UUID | Foreign Key, Nullable | Pihak yang mencatat evidence. |

**Evidence Types:**
- `specification_claim`
- `identity_claim`
- `market_claim`
- `performance_result`
- `safety_result`
- `maintenance_instruction`
- `historical_information`
- `technical_statement`
- `other`

### 5.5.2. Evidence Context

Evidence harus mempertahankan konteks yang diperlukan untuk menentukan apakah informasi memang relevan.

Konteks dapat meliputi:
- Brand.
- Model.
- Generation.
- Variant.
- Vehicle Configuration.
- Model Year.
- Market.
- Test Standard.
- Measurement Method.
- Publication Period.

Konteks tersebut dapat direpresentasikan melalui relasi ke entitas katalog dan nilai spesifikasi, bukan hanya deskripsi teks.

### 5.5.3. Evidence Locator

`source_locator` digunakan untuk membantu reviewer menemukan informasi di dalam dokumen.

Contoh:
- Page 12.
- Section 3.2 — Engine Specifications.
- Table 4 — Vehicle Dimensions.
- Official product page — Technical Data.
- Test result — Acceleration.

Jika dokumen merupakan halaman web yang tidak menggunakan nomor halaman, locator dapat menggunakan heading, bagian, atau referensi lokasi lain yang relevan.

### 5.5.4. Evidence Storage Rules

- Simpan kutipan yang cukup untuk mendukung pemeriksaan, bukan menyalin seluruh publikasi.
- Hormati hak penggunaan dan ketentuan sumber.
- Simpan URL dan metadata dokumen yang dapat digunakan sebagai referensi.
- Simpan nilai asli sebelum normalisasi.
- Jangan menganggap hasil ekstraksi otomatis sebagai evidence yang sudah diverifikasi.
- Evidence yang belum memiliki konteks kendaraan tidak boleh langsung digunakan sebagai nilai kanonis.

---

## 5.6. Evidence-to-Data Relationships

Evidence harus memiliki hubungan langsung dengan data yang didukungnya.

TORQMETRA akan menggunakan tabel penghubung dengan Foreign Key yang jelas untuk menjaga integritas relasional.

### 5.6.1. Catalog Evidence Links

**Table:** `catalog_evidence_links`

Tabel ini menghubungkan Source Evidence dengan entitas identitas kendaraan.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan evidence. |
| source_evidence_id | UUID | Foreign Key, Not Null | Evidence yang digunakan. |
| manufacturer_id | UUID | Foreign Key, Nullable | Manufacturer target. |
| brand_id | UUID | Foreign Key, Nullable | Brand target. |
| vehicle_model_id | UUID | Foreign Key, Nullable | Model target. |
| generation_id | UUID | Foreign Key, Nullable | Generation target. |
| variant_id | UUID | Foreign Key, Nullable | Variant target. |
| configuration_id | UUID | Foreign Key, Nullable | Configuration target. |
| market_offering_id | UUID | Foreign Key, Nullable | Market offering target. |
| relationship_role | VARCHAR(40) | Not Null | Peran evidence terhadap target. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan hubungan. |

**Relationship Roles:**
- `supports`
- `contradicts`
- `contextualizes`
- `identifies`

**Integrity Rule:**

Tepat satu dari kolom target berikut harus berisi nilai:

- `manufacturer_id`
- `brand_id`
- `vehicle_model_id`
- `generation_id`
- `variant_id`
- `configuration_id`
- `market_offering_id`

Aturan tersebut harus diterapkan menggunakan database check constraint.

Dengan pendekatan ini, satu evidence dapat mendukung beberapa entitas berbeda melalui beberapa record hubungan, tanpa kehilangan Foreign Key yang dapat divalidasi database.

### 5.6.2. Specification Evidence Links

**Table:** `specification_evidence_links`

Tabel ini menghubungkan Source Evidence dengan nilai spesifikasi teknis.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan. |
| source_evidence_id | UUID | Foreign Key, Not Null | Evidence yang digunakan. |
| configuration_specification_value_id | UUID | Foreign Key, Nullable | Nilai konfigurasi kendaraan. |
| component_specification_value_id | UUID | Foreign Key, Nullable | Nilai spesifikasi komponen. |
| performance_measurement_id | UUID | Foreign Key, Nullable | Hasil pengukuran performa. |
| relationship_role | VARCHAR(40) | Not Null | Peran evidence. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan hubungan. |

Tepat satu target harus diisi dalam setiap record.

Dengan demikian, evidence dapat mendukung:
- Spesifikasi konfigurasi kendaraan.
- Spesifikasi mesin, motor, baterai, atau komponen.
- Hasil pengujian performa.

**Relationship Roles:**
- `supports`
- `contradicts`
- `contextualizes`

### 5.6.3. Multiple Evidence Support

Satu nilai spesifikasi boleh didukung lebih dari satu evidence.

Contohnya:
- Manufacturer technical document.
- Official market specification page.
- Independent technical reference.

Namun, beberapa sumber tidak boleh dianggap otomatis setara. Reviewer harus menentukan peran setiap evidence.

Satu evidence juga dapat mendukung lebih dari satu nilai jika dokumen memang menjelaskan beberapa atribut yang berbeda.

---

## 5.7. Verification Data Model

### 5.7.1. Verification Records

**Table:** `data_verification_records`

Entitas ini mencatat hasil pemeriksaan terhadap hubungan evidence dan data yang terkait.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier verification. |
| catalog_evidence_link_id | UUID | Foreign Key, Nullable | Target identitas kendaraan. |
| specification_evidence_link_id | UUID | Foreign Key, Nullable | Target nilai spesifikasi. |
| verification_status | VARCHAR(30) | Not Null | Hasil pemeriksaan. |
| verification_method | VARCHAR(40) | Not Null | Metode pemeriksaan. |
| reviewer_id | UUID | Foreign Key, Nullable | Pihak yang memeriksa. |
| reviewed_at | TIMESTAMPTZ | Not Null | Waktu pemeriksaan. |
| review_notes | TEXT | Nullable | Catatan pemeriksaan. |
| next_review_at | TIMESTAMPTZ | Nullable | Jadwal pemeriksaan berikutnya. |

Tepat satu target evidence link harus diisi.

### 5.7.2. Verification Status

| Status | Meaning |
|---|---|
| `pending` | Menunggu pemeriksaan. |
| `verified` | Evidence mendukung data yang diperiksa. |
| `rejected` | Evidence tidak valid atau tidak relevan. |
| `inconclusive` | Informasi belum cukup untuk mengambil keputusan. |
| `conflicting` | Terdapat pertentangan yang belum terselesaikan. |
| `stale` | Informasi atau referensi membutuhkan pemeriksaan ulang. |

Status verification berbeda dari `value_status` di Section 04.

Contoh:

Nilai spesifikasi dapat berstatus `available`, tetapi evidence yang mendukungnya masih `pending` atau `unverified`.

Keduanya tidak boleh dicampur.

### 5.7.3. Verification Methods

Contoh metode pemeriksaan:

- `manual_review`
- `cross_source_check`
- `official_document_check`
- `technical_consistency_check`
- `automated_validation`
- `expert_review`

Automated validation dapat membantu menemukan format yang salah, satuan tidak sesuai, atau nilai yang tidak masuk akal.

Namun, pemeriksaan otomatis tidak boleh otomatis dianggap setara dengan validasi faktual oleh reviewer yang kompeten.

### 5.7.4. Verification Rules

1. Setiap evidence yang digunakan untuk mendukung data harus dapat diperiksa.
2. Reviewer harus mengecek kecocokan kendaraan, generasi, konfigurasi, dan market.
3. Nilai numerik harus diperiksa bersama satuan dan measurement basis.
4. Hasil pemeriksaan harus memiliki catatan ketika diperlukan.
5. Evidence yang ditolak tidak boleh digunakan sebagai dukungan utama.
6. Evidence yang bertentangan harus masuk proses peninjauan konflik.
7. Verification dapat diperbarui ketika dokumen atau konteks sumber berubah.
8. Perubahan keputusan harus tetap memiliki riwayat.

---

## 5.8. Data Review Workflow

### 5.8.1. Data Review Tasks

**Table:** `data_review_tasks`

Tabel ini mengelola antrean pekerjaan verifikasi dan pemeriksaan data.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier review task. |
| task_type | VARCHAR(40) | Not Null | Jenis pekerjaan. |
| priority | VARCHAR(20) | Not Null | Prioritas review. |
| task_status | VARCHAR(30) | Not Null | Status pekerjaan. |
| title | VARCHAR(200) | Not Null | Judul pekerjaan. |
| description | TEXT | Nullable | Penjelasan kebutuhan pemeriksaan. |
| assigned_to | UUID | Foreign Key, Nullable | Reviewer yang ditugaskan. |
| created_by | UUID | Foreign Key, Nullable | Pihak pembuat task. |
| created_at | TIMESTAMPTZ | Not Null | Waktu task dibuat. |
| due_at | TIMESTAMPTZ | Nullable | Target waktu penyelesaian. |
| completed_at | TIMESTAMPTZ | Nullable | Waktu penyelesaian. |

**Task Types:**
- `new_data_review`
- `specification_verification`
- `identity_review`
- `source_review`
- `conflict_resolution`
- `correction_review`
- `freshness_check`
- `quality_issue_review`

**Task Status:**
- `open`
- `assigned`
- `in_progress`
- `blocked`
- `completed`
- `cancelled`

### 5.8.2. Review Task Evidence

**Table:** `data_review_task_evidence`

Tabel penghubung antara review task dan evidence yang perlu diperiksa.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| review_task_id | UUID | Primary Key, Foreign Key | Review task. |
| source_evidence_id | UUID | Primary Key, Foreign Key | Evidence terkait. |
| created_at | TIMESTAMPTZ | Not Null | Waktu hubungan dibuat. |

Satu task dapat memiliki beberapa evidence yang perlu diperiksa.

Satu evidence juga dapat masuk dalam beberapa review task apabila terdapat pemeriksaan ulang atau proses yang berbeda.

### 5.8.3. Review Workflow

Alur konseptual:

```mermaid
flowchart TD
    A["Collect Information"]
    B["Register Source"]
    C["Capture Source Evidence"]
    D["Link Evidence to Data"]
    E["Create Review Task"]
    F["Reviewer Checks Context and Validity"]
    G{"Evidence Sufficient?"}
    H["Approve / Verify"]
    I["Reject Evidence"]
    J["Mark Inconclusive"]
    K["Update Canonical Data if Approved"]
    L["Publish Eligible Data"]
    M["Keep Pending / Request More Evidence"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G

    G -->|Yes| H
    G -->|Invalid| I
    G -->|Unclear| J

    H --> K
    K --> L

    I --> M
    J --> M
```

Diagram tersebut menunjukkan proses umum. Evidence yang ditolak tidak harus menghapus sumbernya, karena masih dapat berguna sebagai catatan pemeriksaan.

---

## 5.9. Data Conflict Management

### 5.9.1. Data Conflicts

**Table:** `data_conflicts`

Entitas ini mencatat konflik informasi yang ditemukan pada satu entitas katalog atau nilai spesifikasi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier konflik. |
| catalog_evidence_link_id | UUID | Foreign Key, Nullable | Target data identitas. |
| specification_evidence_link_id | UUID | Foreign Key, Nullable | Target nilai spesifikasi. |
| conflict_type | VARCHAR(40) | Not Null | Jenis konflik. |
| severity | VARCHAR(20) | Not Null | Tingkat dampak. |
| conflict_description | TEXT | Not Null | Deskripsi konflik. |
| resolution_status | VARCHAR(30) | Not Null | Status penyelesaian. |
| resolution_summary | TEXT | Nullable | Ringkasan keputusan. |
| opened_by | UUID | Foreign Key, Nullable | Pihak yang membuat laporan. |
| resolved_by | UUID | Foreign Key, Nullable | Pihak yang menyelesaikan. |
| opened_at | TIMESTAMPTZ | Not Null | Waktu konflik dicatat. |
| resolved_at | TIMESTAMPTZ | Nullable | Waktu penyelesaian. |

Tepat satu target harus diisi.

### 5.9.2. Conflict Types

Contoh konflik:

- `different_numeric_value`
- `different_measurement_unit`
- `different_vehicle_identity`
- `different_model_year`
- `different_market_specification`
- `different_test_method`
- `outdated_information`
- `source_disagreement`
- `possible_duplicate_record`
- `other`

### 5.9.3. Conflict Severity

| Severity | Meaning |
|---|---|
| `low` | Perbedaan kecil yang tidak mengubah interpretasi utama. |
| `medium` | Perbedaan yang membutuhkan pemeriksaan sebelum digunakan. |
| `high` | Konflik yang dapat menimbulkan informasi kendaraan yang salah. |
| `critical` | Konflik yang berpotensi menyebabkan informasi material menyesatkan atau keputusan teknis tidak tepat. |

### 5.9.4. Conflict Evidence

**Table:** `data_conflict_evidence`

Menghubungkan konflik dengan seluruh evidence yang terlibat.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| conflict_id | UUID | Primary Key, Foreign Key | Konflik yang dicatat. |
| source_evidence_id | UUID | Primary Key, Foreign Key | Evidence yang terlibat. |
| conflict_role | VARCHAR(30) | Not Null | Peran evidence pada konflik. |

Contoh `conflict_role`:
- `supports_candidate_a`
- `supports_candidate_b`
- `provides_context`
- `contradicts`

### 5.9.5. Conflict Resolution Rules

Apabila ditemukan dua sumber dengan nilai berbeda:

1. Periksa apakah kedua sumber membahas konfigurasi yang sama.
2. Periksa model year dan market.
3. Periksa definisi atribut dan satuan.
4. Periksa metode pengukuran.
5. Periksa tanggal publikasi dan kemungkinan pembaruan.
6. Periksa kredibilitas sumber berdasarkan jenis informasi.
7. Tentukan apakah perbedaan merupakan konflik nyata atau perbedaan konteks.

Tidak semua perbedaan perlu diselesaikan dengan memilih satu angka.

Jika dua sumber menggunakan metode pengujian berbeda, kedua hasil dapat disimpan sebagai measurement yang terpisah selama konteksnya jelas.

Jika konflik belum dapat diselesaikan, sistem harus mempertahankan status `conflicting` dan menghindari publikasi satu nilai sebagai fakta yang telah terverifikasi.

---

## 5.10. Data Change History & Corrections

### 5.10.1. Data Change Management

Informasi kendaraan dapat berubah atau dikoreksi setelah dipublikasikan.

Perubahan dapat terjadi karena:
- Ditemukan dokumen resmi terbaru.
- Terjadi kesalahan input.
- Ditemukan ketidaksesuaian satuan.
- Varian atau konfigurasi ternyata salah.
- Sumber lama digantikan oleh sumber yang lebih tepat.
- Hasil review menemukan konflik.
- Informasi awal tidak lagi berlaku.

Perubahan harus dapat ditelusuri tanpa menghilangkan informasi historis yang dibutuhkan.

### 5.10.2. Specification Value Revisions

**Table:** `specification_value_revisions`

Tabel ini menyimpan riwayat perubahan nilai spesifikasi.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier revision. |
| configuration_specification_value_id | UUID | Foreign Key, Nullable | Nilai spesifikasi konfigurasi. |
| component_specification_value_id | UUID | Foreign Key, Nullable | Nilai spesifikasi komponen. |
| revision_number | INTEGER | Not Null | Nomor revisi. |
| previous_value | JSONB | Nullable | Representasi nilai sebelumnya. |
| new_value | JSONB | Not Null | Representasi nilai yang baru. |
| change_reason | TEXT | Not Null | Alasan perubahan. |
| changed_by | UUID | Foreign Key, Nullable | Pihak yang melakukan perubahan. |
| approved_by | UUID | Foreign Key, Nullable | Pihak yang menyetujui perubahan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu perubahan. |

Tepat satu referensi target harus diisi.

JSONB pada bagian revision digunakan untuk menyimpan snapshot perubahan, bukan sebagai pengganti struktur kolom utama atau specification catalog.

### 5.10.3. Catalog Data Revisions

**Table:** `catalog_record_revisions`

Untuk perubahan identitas katalog, sistem dapat menggunakan pola revision tersendiri.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier revision. |
| manufacturer_id | UUID | Foreign Key, Nullable | Target Manufacturer. |
| brand_id | UUID | Foreign Key, Nullable | Target Brand. |
| vehicle_model_id | UUID | Foreign Key, Nullable | Target Model. |
| generation_id | UUID | Foreign Key, Nullable | Target Generation. |
| variant_id | UUID | Foreign Key, Nullable | Target Variant. |
| configuration_id | UUID | Foreign Key, Nullable | Target Configuration. |
| revision_number | INTEGER | Not Null | Nomor revision. |
| previous_snapshot | JSONB | Nullable | Snapshot sebelum perubahan. |
| new_snapshot | JSONB | Not Null | Snapshot setelah perubahan. |
| change_reason | TEXT | Not Null | Alasan perubahan. |
| changed_by | UUID | Foreign Key, Nullable | Pihak yang melakukan perubahan. |
| approved_by | UUID | Foreign Key, Nullable | Pihak yang menyetujui perubahan. |
| created_at | TIMESTAMPTZ | Not Null | Waktu perubahan. |

Tepat satu target harus diisi.

### 5.10.4. Correction Rules

- Perubahan nilai material harus memiliki alasan.
- Perubahan yang memengaruhi informasi publik harus melalui review sesuai kebijakan.
- Revision sebelumnya harus tetap dapat ditelusuri.
- Data yang telah direferensikan oleh hasil simulasi atau perbandingan tidak boleh mengubah snapshot historisnya.
- Perubahan identitas kendaraan harus diperiksa dampaknya terhadap seluruh foreign key dan modul terkait.
- Perubahan yang salah harus dapat dikoreksi tanpa menghilangkan audit trail.

---

## 5.11. Data Quality Management

### 5.11.1. Data Quality Issues

**Table:** `data_quality_issues`

Entitas ini mencatat masalah kualitas data yang ditemukan melalui pemeriksaan manual atau otomatis.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier issue. |
| catalog_evidence_link_id | UUID | Foreign Key, Nullable | Target identitas katalog. |
| specification_evidence_link_id | UUID | Foreign Key, Nullable | Target spesifikasi. |
| issue_type | VARCHAR(50) | Not Null | Jenis masalah. |
| severity | VARCHAR(20) | Not Null | Tingkat masalah. |
| description | TEXT | Not Null | Penjelasan masalah. |
| issue_status | VARCHAR(30) | Not Null | Status penanganan. |
| detected_by | UUID | Foreign Key, Nullable | Pihak yang menemukan. |
| assigned_to | UUID | Foreign Key, Nullable | Pihak yang menangani. |
| detected_at | TIMESTAMPTZ | Not Null | Waktu terdeteksi. |
| resolved_at | TIMESTAMPTZ | Nullable | Waktu penyelesaian. |

Tepat satu target harus diisi.

**Issue Types:**
- `missing_source`
- `missing_context`
- `unverified_value`
- `invalid_unit`
- `possible_duplicate`
- `outdated_source`
- `inconsistent_specification`
- `incomplete_record`
- `broken_source_reference`
- `licensing_issue`
- `other`

### 5.11.2. Data Quality Dimensions

Kualitas data TORQMETRA perlu dinilai berdasarkan beberapa dimensi.

| Dimension | Meaning | Example |
|---|---|---|
| Accuracy | Kesesuaian informasi dengan bukti. | Nilai tenaga sesuai dokumen. |
| Completeness | Kelengkapan atribut yang relevan. | Spesifikasi mesin tersedia. |
| Consistency | Keseragaman definisi dan nilai. | Satuan dan konteks benar. |
| Traceability | Kemampuan menelusuri sumber. | Nilai memiliki evidence. |
| Timeliness | Keterkinian informasi. | Sumber masih relevan. |
| Uniqueness | Tidak terdapat duplikasi identitas. | Model tidak tercatat ganda. |
| Validity | Nilai memenuhi aturan format dan domain. | Model year dalam format valid. |

### 5.11.3. Data Quality Rules

1. Record katalog harus memiliki identitas yang cukup untuk membedakan kendaraan.
2. Spesifikasi yang dipublikasikan harus memiliki konteks kendaraan.
3. Atribut teknis harus menggunakan satuan yang sesuai.
4. Referensi sumber harus dapat diakses atau memiliki informasi arsip yang memadai.
5. Data yang memiliki konflik material harus ditandai.
6. Duplikasi harus ditinjau sebelum data baru diterbitkan.
7. Data yang telah lama tidak diperiksa dapat ditandai untuk review.
8. Kelengkapan data tidak boleh diartikan sebagai kebenaran data.

Satu kendaraan dengan spesifikasi lengkap tetapi tanpa bukti yang memadai belum tentu memiliki kualitas informasi yang baik.

---

## 5.12. Source Freshness & Periodic Review

### 5.12.1. Freshness Management

Informasi tertentu dapat menjadi tidak relevan seiring waktu.

Contoh:
- Harga kendaraan.
- Ketersediaan kendaraan pada suatu market.
- Status kepemilikan brand.
- Recall information.
- Dokumen teknis yang diperbarui.
- Jadwal atau rekomendasi yang berubah.

Namun, tidak semua informasi harus diperiksa dengan frekuensi yang sama.

Contohnya, dimensi kendaraan historis kemungkinan lebih stabil dibanding harga kendaraan yang masih dijual.

### 5.12.2. Review Scheduling

Sistem dapat menggunakan informasi berikut untuk membantu penjadwalan review:
- Tanggal publikasi sumber.
- Tanggal terakhir diakses.
- Tanggal terakhir diverifikasi.
- Jenis informasi.
- Status sumber.
- Tingkat perubahan informasi.
- Prioritas data.
- Jadwal pemeriksaan berikutnya.

`next_review_at` pada verification record dapat digunakan sebagai acuan pemeriksaan ulang.

### 5.12.3. Freshness Status

Status pemeriksaan keterkinian dapat mencakup:

| Status | Meaning |
|---|---|
| `current` | Informasi masih dianggap relevan berdasarkan review terakhir. |
| `review_due` | Informasi sudah waktunya diperiksa ulang. |
| `stale` | Informasi belum diperbarui dalam periode yang ditetapkan. |
| `superseded` | Informasi digantikan oleh data atau sumber baru. |
| `unknown` | Keterkinian informasi belum diketahui. |

Stale tidak selalu berarti nilai tersebut salah. Status ini menunjukkan perlunya pemeriksaan ulang.

---

## 5.13. Publication & Data Approval Rules

### 5.13.1. Publication Eligibility

Sebelum informasi kendaraan dipublikasikan, sistem perlu memeriksa:

1. Identitas kendaraan sudah jelas.
2. Konteks generasi, varian, konfigurasi, dan market sesuai.
3. Nilai dan satuan valid.
4. Evidence telah dikaitkan dengan informasi yang benar.
5. Sumber dan penggunaan informasinya memenuhi kebijakan.
6. Status verifikasi sesuai dengan tingkat kepastian yang ditampilkan.
7. Konflik material telah ditangani atau ditandai secara eksplisit.
8. Record tidak sedang dalam status review yang menghalangi publikasi.

### 5.13.2. Publication Status

Status publikasi record kendaraan berbeda dari status verifikasi data.

| Publication Status | Description |
|---|---|
| `draft` | Data belum siap ditinjau. |
| `in_review` | Data sedang diperiksa. |
| `published` | Data dapat ditampilkan kepada pengguna sesuai kebijakan. |
| `archived` | Data tidak ditampilkan secara normal tetapi tetap disimpan. |

Informasi yang belum terverifikasi tidak boleh ditampilkan sebagai fakta yang telah dikonfirmasi.

Apabila suatu informasi tetap perlu ditampilkan sebagai informasi awal atau historis, status ketidakpastiannya harus jelas dan mengikuti kebijakan publikasi.

### 5.13.3. Approval Rules

- Data yang membutuhkan verifikasi harus melalui review.
- Pihak yang mengubah data tidak harus selalu menjadi pihak yang menyetujui data tersebut.
- Perubahan penting harus memiliki reviewer atau mekanisme approval yang sesuai.
- Publikasi tidak boleh hanya bergantung pada keberadaan URL sumber.
- Approval harus dapat ditelusuri.
- Informasi yang tidak memiliki izin penggunaan sesuai kebijakan tidak boleh dipublikasikan begitu saja.

---

## 5.14. Source Reliability Hierarchy

TORQMETRA menggunakan pendekatan sumber berdasarkan jenis informasi, bukan satu ranking yang berlaku untuk seluruh kasus.

### 5.14.1. Tier 1 — Primary & Official Sources

Contoh:
- Official manufacturer specification.
- Official technical documentation.
- Owner's manual.
- Official service documentation.
- Government vehicle records.
- Homologation documents.
- Official safety and recall publications.

**Use Case:**

Menjadi prioritas utama untuk spesifikasi yang diterbitkan secara resmi, informasi regulasi, dokumen perawatan, dan informasi produk sesuai cakupan dokumennya.

### 5.14.2. Tier 2 — Independent Professional Testing

Contoh:
- Reputable automotive testing publications.
- Instrumented vehicle testing.
- Independent safety testing institutions.
- Technical measurement reports.

**Use Case:**

Digunakan untuk hasil pengujian aktual, seperti:
- Acceleration.
- Braking distance.
- Real-world fuel economy.
- Instrumented performance testing.

Metode pengujian dan kondisi kendaraan tetap harus diperiksa.

### 5.14.3. Tier 3 — Reputable Secondary References

Contoh:
- Reputable automotive databases.
- Technical reference publications.
- Established automotive information websites.

**Use Case:**

Digunakan sebagai referensi pendukung, pencarian awal, atau cross-check ketika sumber primer sulit diperoleh.

Informasi penting tetap perlu dibandingkan dengan dokumen utama apabila tersedia.

### 5.14.4. Tier 4 — Community & User-Contributed Sources

Contoh:
- Automotive forums.
- Community discussions.
- User-submitted information.
- Social media posts.

**Use Case:**

Dapat digunakan sebagai petunjuk penelitian, laporan awal, atau referensi pengalaman pengguna.

Sumber ini tidak otomatis menjadi dasar publikasi spesifikasi kanonis tanpa verifikasi tambahan.

### 5.14.5. Source Hierarchy Rules

1. Tier tidak menggantikan pemeriksaan isi dokumen.
2. Sumber resmi lebih relevan untuk klaim resmi manufacturer, tetapi bukan otomatis sumber terbaik untuk hasil pengujian independen.
3. Lembaga pengujian keselamatan lebih relevan untuk hasil crash test dalam protokolnya.
4. Media independen harus memiliki metode pengujian yang dapat dipahami.
5. Informasi komunitas harus diperlakukan secara hati-hati.
6. AI-generated responses tidak boleh dianggap sebagai sumber primer atau evidence faktual.
7. Jika sumber primer dan sekunder berbeda, konteks perbedaannya harus diteliti sebelum memilih nilai.

---

## 5.15. Source Registry & Research Workflow

TORQMETRA membutuhkan proses penelitian sumber secara berkelanjutan untuk membangun cakupan kendaraan global.

Alur penelitian dapat meliputi:

1. Menentukan informasi yang dibutuhkan.
2. Mengidentifikasi kandidat sumber.
3. Menilai relevansi dan jenis sumber.
4. Memeriksa dokumen serta hak penggunaannya.
5. Mencatat Source dan Source Document.
6. Mengambil Evidence yang relevan.
7. Menghubungkan Evidence dengan entitas kendaraan.
8. Melakukan verification.
9. Memperbarui atau membuat data kanonis.
10. Meninjau kualitas dan status publikasi.

### 5.15.1. Research Backlog

Research topics yang belum mempunyai sumber dan evidence valid harus tetap berada dalam status penelitian.

Research topic bukan Source Document dan tidak boleh dianggap sebagai bukti informasi kendaraan.

Contoh topik penelitian:
- Global vehicle specification sources.
- Indonesian vehicle price references.
- Vehicle safety and recall references.
- Independent performance test methodology.
- Vehicle maintenance manuals.

Daftar penelitian dapat membantu mengarahkan pengumpulan informasi, tetapi setiap sumber aktual tetap harus dicatat melalui `data_sources` dan `source_documents`.

---

## 5.16. Cross-Module Data Provenance

Data Sources & Verification dapat digunakan oleh berbagai domain.

| Module | Example Data | Provenance Requirement |
|---|---|---|
| Automotive Encyclopedia | Manufacturer, model, generation, variant, specifications | Official and supporting references. |
| Automotive AI Intelligence | Retrieved knowledge and vehicle context | Evidence references for factual answers. |
| Vehicle Comparison | Vehicle specifications and measurements | Source and measurement context. |
| Performance Simulator | Technical input parameters and validation data | Input provenance and test references. |
| Interactive 3D Vehicle Experience | Vehicle identity and asset references | Asset source and usage rights. |
| Global Explorer | Brand origins and manufacturing locations | Historical and geographical references. |
| Maintenance & Ownership | Maintenance schedule and service intervals | Official manuals and relevant technical references. |
| Modification & Tuning | Component compatibility and technical effects | Component documentation and technical references. |
| Learning Center | Educational content and technical definitions | Reliable learning references. |
| Administration | Source, evidence, review, and correction records | Auditability and governance. |

Modul-modul tersebut menggunakan struktur provenance yang konsisten, tetapi tetap mempertahankan tanggung jawab data masing-masing.

---

## 5.17. Entity Relationship Diagram

Diagram berikut menggambarkan hubungan utama Source, Document, Evidence, Verification, dan Review.

```mermaid
erDiagram
    DATA_SOURCES ||--o{ SOURCE_DOCUMENTS : publishes
    DATA_SOURCES ||--o{ DATA_SOURCE_CATEGORY_ASSIGNMENTS : categorized
    DATA_SOURCE_CATEGORIES ||--o{ DATA_SOURCE_CATEGORY_ASSIGNMENTS : assigned

    DATA_SOURCES ||--o{ SOURCE_RELIABILITY_ASSESSMENTS : assessed
    DATA_SOURCE_CATEGORIES ||--o{ SOURCE_RELIABILITY_ASSESSMENTS : evaluated_for

    SOURCE_DOCUMENTS ||--o{ SOURCE_DOCUMENT_VERSIONS : has
    SOURCE_DOCUMENTS ||--o{ SOURCE_EVIDENCE : contains
    SOURCE_DOCUMENT_VERSIONS ||--o{ SOURCE_EVIDENCE : identifies_version

    SOURCE_EVIDENCE ||--o{ CATALOG_EVIDENCE_LINKS : supports
    SOURCE_EVIDENCE ||--o{ SPECIFICATION_EVIDENCE_LINKS : supports

    CATALOG_EVIDENCE_LINKS ||--o{ DATA_VERIFICATION_RECORDS : reviewed
    SPECIFICATION_EVIDENCE_LINKS ||--o{ DATA_VERIFICATION_RECORDS : reviewed

    DATA_REVIEW_TASKS ||--o{ DATA_REVIEW_TASK_EVIDENCE : includes
    SOURCE_EVIDENCE ||--o{ DATA_REVIEW_TASK_EVIDENCE : assigned

    CATALOG_EVIDENCE_LINKS ||--o{ DATA_CONFLICTS : affected
    SPECIFICATION_EVIDENCE_LINKS ||--o{ DATA_CONFLICTS : affected
    DATA_CONFLICTS ||--o{ DATA_CONFLICT_EVIDENCE : includes
    SOURCE_EVIDENCE ||--o{ DATA_CONFLICT_EVIDENCE : participates

    CATALOG_EVIDENCE_LINKS ||--o{ DATA_QUALITY_ISSUES : identifies
    SPECIFICATION_EVIDENCE_LINKS ||--o{ DATA_QUALITY_ISSUES : identifies
```

Diagram ini menunjukkan struktur konseptual. Constraint target eksklusif pada tabel evidence links, verification, conflict, dan data quality tetap harus diterapkan sesuai definisi tabel.

---

## 5.18. Data Integrity & Constraints

Aturan integritas utama pada domain ini:

| No. | Rule | Purpose |
|---:|---|---|
| 1 | Setiap Source Document harus memiliki Source yang valid. | Menjaga identitas penerbit informasi. |
| 2 | Source dapat memiliki banyak kategori. | Mendukung berbagai jenis publikasi. |
| 3 | Source Document dapat mempunyai beberapa versi. | Mempertahankan riwayat dokumen. |
| 4 | Evidence harus mengacu pada Source Document yang valid. | Menjaga asal bukti. |
| 5 | Evidence yang memiliki nilai numerik harus mempertahankan satuannya. | Menjaga konteks pengukuran. |
| 6 | Evidence harus terhubung ke target data yang jelas. | Menghindari sumber tanpa konteks. |
| 7 | Satu Evidence Link hanya boleh menunjuk satu target pada satu waktu. | Memastikan referensial integrity. |
| 8 | Verification Record harus mengacu pada Evidence Link yang valid. | Menjaga keterlacakan review. |
| 9 | Perubahan status verification harus memiliki riwayat. | Menjaga auditability. |
| 10 | Conflicting evidence harus tetap dipertahankan. | Menghindari hilangnya informasi yang berbeda. |
| 11 | Konflik harus memiliki status penyelesaian. | Mendukung workflow koreksi. |
| 12 | Perubahan nilai spesifikasi harus dapat ditelusuri. | Menjaga riwayat informasi. |
| 13 | Kualitas dan freshness merupakan atribut berbeda. | Memisahkan kebenaran dari keterkinian. |
| 14 | Sumber yang tidak diizinkan penggunaannya tidak boleh otomatis menjadi aset publik. | Melindungi kepatuhan penggunaan informasi. |
| 15 | Nilai tidak terverifikasi tidak boleh ditampilkan sebagai fakta terkonfirmasi. | Menjaga kredibilitas platform. |

### 5.18.1. Suggested Unique Constraints

Constraint yang perlu dipertimbangkan:

- Unique Source slug.
- Unique Source Document reference dalam konteks penerbitnya jika reference code tersedia.
- Unique kombinasi Source Document dan versi dokumen.
- Unique kombinasi Source Evidence dan target relation sesuai jenis hubungan.
- Unique verification revision atau sequence untuk evidence link yang sama.
- Unique kombinasi review task dan source evidence.
- Unique kombinasi conflict dan source evidence.
- Unique revision number per target record.
- Check constraint agar tepat satu target terisi dalam typed evidence links dan record yang menggunakan beberapa pilihan Foreign Key.

Semua constraint tersebut perlu disesuaikan dengan kemungkinan satu bukti digunakan untuk beberapa tujuan atau satu klaim memiliki beberapa riwayat pemeriksaan.

---

## 5.19. Initial Decisions for Review

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | Source, Source Document, dan Evidence menjadi entitas terpisah. | Membedakan penerbit, dokumen, dan bukti spesifik. |
| 2 | Source dapat memiliki banyak kategori. | Satu penerbit dapat menyediakan beberapa jenis informasi. |
| 3 | Reliability dinilai berdasarkan kategori informasi. | Mencegah satu ranking sumber digunakan untuk seluruh jenis klaim. |
| 4 | Evidence harus terhubung dengan target data yang jelas. | Mendukung traceability hingga tingkat nilai atau identitas. |
| 5 | Evidence links menggunakan tabel penghubung dengan Foreign Key langsung. | Menjaga integritas referensial database. |
| 6 | Verification memiliki status dan riwayat sendiri. | Memisahkan kelengkapan data dari hasil pemeriksaan. |
| 7 | Conflict Management menyimpan evidence yang bertentangan. | Menjaga transparansi perbedaan informasi. |
| 8 | Data Review menggunakan workflow task. | Mendukung proses pemeriksaan dan tugas administrator. |
| 9 | Perubahan data yang penting memiliki revision history. | Mempertahankan riwayat koreksi. |
| 10 | Data Quality dan Freshness dikelola sebagai aspek terpisah. | Menilai kualitas serta kebutuhan pemeriksaan ulang. |
| 11 | Publication membutuhkan status dan evidence yang sesuai. | Mencegah informasi yang belum valid tampil sebagai fakta. |
| 12 | Hak penggunaan sumber menjadi bagian dari pengelolaan provenance. | Memastikan informasi dapat digunakan secara bertanggung jawab. |

### Open Decisions

Beberapa hal yang masih perlu ditentukan dalam pengembangan selanjutnya:

- Kriteria penilaian reliability setiap kategori sumber.
- Syarat minimum evidence untuk setiap kelompok spesifikasi.
- Pembagian tanggung jawab reviewer dan approver.
- Jadwal pemeriksaan ulang berdasarkan jenis informasi.
- Ketentuan penyimpanan snapshot dokumen dan kutipan sumber.
- Mekanisme koreksi untuk data yang sudah dipublikasikan.
- Standar kualitas minimum kendaraan sebelum diterbitkan.
- Kebijakan atribusi dan lisensi untuk sumber eksternal.
- Sejauh mana otomatisasi dapat membantu ekstraksi dan pemeriksaan informasi.
- Kebijakan ketika sumber resmi sudah tidak tersedia.

Angka, ambang kualitas, dan periode pemeriksaan tidak ditetapkan secara sembarang pada tahap ini. Penentuannya harus mengikuti kebutuhan operasional dan hasil evaluasi sumber.

---

## 5.20. Scope Boundary with Other Sections

| Section | Responsibility |
|---|---|
| Section 03 | Identitas kendaraan dan hierarki katalog. |
| Section 04 | Nilai spesifikasi, komponen, satuan, dan hasil pengukuran. |
| Section 05 | Sumber, evidence, provenance, verification, conflict, dan data quality. |
| Section 06 | Media, dokumen digital, serta metadata dan lisensi aset. |
| Section 08 | AI retrieval dan penggunaan referensi pengetahuan. |
| Section 09 | Snapshot data yang digunakan pada perbandingan dan simulasi. |
| Section 12 | Workflow administrasi, audit, dan pengelolaan kualitas platform. |

Section 05 menjadi lapisan pendukung bagi data kendaraan dan informasi lain yang membutuhkan pembuktian. Detail pengelolaan binary media dan aset digital akan dibahas secara terpisah dalam Section 06.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 06 — Media, Documents & 3D Asset Data

**Core Principle:**

Setiap informasi penting TORQMETRA harus memiliki asal-usul yang dapat ditelusuri, evidence yang relevan, konteks yang tepat, serta status pemeriksaan yang jelas. Kelengkapan data tidak boleh menggantikan verifikasi, dan perbedaan informasi tidak boleh dihilangkan tanpa proses peninjauan.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# 06. MEDIA, DOCUMENTS & 3D ASSET DATA MODEL

**Document:** `DATA_MODEL.md`
**Section:** 06 — Media, Documents & 3D Asset Data
**Domains:** Automotive Encyclopedia, Interactive 3D Vehicle Experience & Shared Asset Management
**Status:** Draft for Review

---

## 6.1. Overview

Media, Documents & 3D Asset merupakan domain yang mengelola file digital dan aset visual yang digunakan dalam berbagai bagian TORQMETRA.

Aset tersebut mencakup:

1. Foto kendaraan.
2. Galeri gambar kendaraan.
3. Ilustrasi dan diagram teknis.
4. Dokumen otomotif.
5. Gambar dan media pembelajaran.
6. Video dan referensi video eksternal.
7. Model kendaraan tiga dimensi.
8. Texture dan file pendukung 3D.
9. Preview dan thumbnail.
10. File yang diunggah pengguna untuk kebutuhan fitur tertentu.

Domain ini menjadi fondasi bagi Automotive Encyclopedia, Interactive 3D Vehicle Experience, Automotive Learning Center, Automotive AI Intelligence, dan Administration & Content Management.

### 6.1.1. Main Objectives

1. Mengelola aset digital secara terpusat.
2. Memisahkan file binary dari relational database.
3. Menyimpan metadata dan informasi kepemilikan aset.
4. Menghubungkan aset dengan kendaraan dan konten terkait.
5. Mengelola versi file dan hasil pemrosesan media.
6. Menyimpan informasi sumber, hak penggunaan, dan atribusi.
7. Mendukung galeri gambar kendaraan.
8. Mendukung penyimpanan dokumen dan media pembelajaran.
9. Mendukung model 3D beserta komponen dan hotspot interaktif.
10. Menyediakan fallback ketika aset tidak tersedia atau perangkat tidak mendukung.
11. Melindungi file pribadi dan file yang diunggah pengguna.
12. Mendukung proses upload, validasi, pemrosesan, publikasi, dan pengarsipan.

### 6.1.2. Related Requirements

| Requirement ID | Requirement |
|---|---|
| FR-020 | 3D Vehicle Asset Access |
| FR-021 | 3D Viewer Interaction |
| FR-022 | Component Hotspots & Annotations |
| FR-023 | Multiple Views & Exploration |
| FR-024 | 3D Information Integration |
| FR-025 | Asset Quality, Rights & Fallback |
| FR-050 | Learning Content & Materials |
| FR-084 | Media & Asset Management |

---

## 6.2. Asset Architecture & Storage Principles

### 6.2.1. Database and Object Storage Separation

TORQMETRA menggunakan dua lapisan penyimpanan.

**A. Relational Database**

Database menyimpan:
- Asset identifier.
- Asset category dan purpose.
- File metadata.
- Ownership.
- Visibility dan access rules.
- File version.
- Storage reference.
- License dan attribution.
- Hubungan file dengan kendaraan atau konten.
- Processing status.
- Riwayat pengelolaan aset.

**B. Object Storage**

Object storage menyimpan file fisik:
- JPG, PNG, dan WebP.
- SVG jika memenuhi aturan keamanan dan penggunaan.
- PDF dan dokumen lainnya.
- Video dan media yang diizinkan.
- GLB/glTF dan file 3D pendukung.
- Texture.
- Thumbnail dan hasil optimasi.

Database tidak digunakan untuk menyimpan binary besar yang seharusnya dikelola melalui object storage.

### 6.2.2. Storage Technology Baseline

Mengikuti keputusan pada `TECH_STACK.md`, penyimpanan objek TORQMETRA menggunakan **SeaweedFS** sebagai fondasi object storage self-hosted.

Struktur data tidak boleh bergantung pada nama provider tertentu. Database tetap menyimpan identifier penyimpanan dan object key agar file dapat dikelola melalui storage adapter.

CDN dapat digunakan kemudian apabila kebutuhan distribusi dan performa membenarkannya, tetapi bukan dependensi wajib pada tahap awal.

### 6.2.3. Logical Asset vs. Physical File

Perbedaan dua konsep ini sangat penting.

| Concept | Responsibility | Example |
|---|---|---|
| Media Asset | Identitas logis sebuah aset digital. | Foto depan Honda Civic FL5. |
| Asset Version | Versi tertentu dari aset tersebut. | Revisi gambar versi 2. |
| Asset File | File fisik yang disimpan. | `civic-fl5-front.webp`. |
| Asset Derivative | Hasil pemrosesan dari file asli. | Thumbnail 400 Ã— 300 px. |
| Asset Attachment | Hubungan aset dengan entitas tertentu. | Foto yang ditampilkan pada halaman kendaraan. |

Satu Media Asset dapat memiliki beberapa Asset Version. Setiap version dapat mempunyai file asli dan beberapa derivative.

Pemisahan tersebut memungkinkan pengelolaan aset tanpa kehilangan riwayat dan hubungan file.

---

## 6.3. Asset Classification

### 6.3.1. Asset Categories

Setiap Media Asset memiliki kategori yang menjelaskan jenis kontennya.

Contoh kategori:

| Category | Description |
|---|---|
| `image` | Gambar atau foto. |
| `illustration` | Ilustrasi visual. |
| `diagram` | Diagram atau visualisasi teknis. |
| `video` | File video yang disimpan secara lokal dan diizinkan. |
| `document` | Dokumen dan file referensi. |
| `3d_model` | Model kendaraan atau objek tiga dimensi. |
| `texture` | Texture untuk model 3D. |
| `other` | Jenis aset lainnya. |

### 6.3.2. Asset Purposes

Kategori menjelaskan jenis file, sedangkan purpose menjelaskan kegunaan aset.

| Purpose | Description |
|---|---|
| `vehicle_catalog` | Media kendaraan dalam Automotive Encyclopedia. |
| `brand_media` | Media profil brand atau manufacturer. |
| `vehicle_3d` | Aset untuk pengalaman 3D kendaraan. |
| `technical_illustration` | Ilustrasi dan diagram teknis. |
| `editorial_content` | Media artikel dan landing page. |
| `learning_content` | Media materi pembelajaran. |
| `help_content` | Media panduan penggunaan aplikasi. |
| `user_upload` | File yang diunggah pengguna. |
| `ai_input` | File yang diberikan sebagai input analisis AI. |
| `admin_attachment` | Lampiran untuk proses administratif. |

Purpose dapat diperluas sesuai kebutuhan modul tanpa mengubah struktur inti penyimpanan.

### 6.3.3. Media Visibility

Setiap aset harus mempunyai konteks visibilitas.

| Visibility | Description |
|---|---|
| `public` | Dapat ditampilkan kepada pengguna sesuai hak penggunaan dan publikasi. |
| `private` | Hanya dapat diakses oleh pemilik atau pihak yang diizinkan. |
| `restricted` | Akses dibatasi berdasarkan permission tertentu. |
| `internal` | Digunakan untuk kebutuhan internal dan operasional. |

Aset yang sudah memiliki file dan URL tidak otomatis boleh ditampilkan secara publik.

Hak penggunaan dan status publikasi tetap harus diperiksa.

---

## 6.4. Media Asset Data Model

### 6.4.1. Media Assets

**Table:** `media_assets`

`media_assets` menjadi entitas utama untuk seluruh identitas aset digital TORQMETRA.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier aset. |
| asset_category | VARCHAR(30) | Not Null | Jenis aset. |
| asset_purpose | VARCHAR(40) | Not Null | Tujuan penggunaan aset. |
| title | VARCHAR(200) | Not Null | Nama aset. |
| description | TEXT | Nullable | Deskripsi aset. |
| owner_user_id | UUID | Foreign Key, Nullable | Pengguna pemilik aset apabila personal. |
| created_by | UUID | Foreign Key, Nullable | Pihak yang membuat atau mengunggah aset. |
| visibility | VARCHAR(30) | Not Null | Tingkat visibilitas. |
| asset_status | VARCHAR(30) | Not Null | Status aset. |
| retention_until | TIMESTAMPTZ | Nullable | Batas retensi jika berlaku. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan. |

**Asset Status:**

- `active`
- `archived`
- `pending_deletion`
- `deleted`

Status aset logis berbeda dengan status pemrosesan file.

Contohnya, Media Asset dapat berstatus `active`, tetapi versi file terbarunya masih berada dalam proses pemrosesan.

**Business Rules:**

1. Setiap aset memiliki identifier internal yang stabil.
2. Satu aset dapat mempunyai beberapa versi file.
3. Aset personal harus mempunyai pemilik yang dapat diverifikasi.
4. Aset publik harus memenuhi persyaratan penggunaan dan publikasi.
5. Aset yang diarsipkan tetap dapat dipertahankan sebagai referensi historis.
6. File pribadi tidak boleh dapat diakses hanya melalui identifier aset tanpa authorization.

---

## 6.5. Asset Version & Physical File Model

### 6.5.1. Media Asset Versions

**Table:** `media_asset_versions`

Entitas ini mencatat versi dari satu Media Asset.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier versi. |
| asset_id | UUID | Foreign Key, Not Null | Media Asset induk. |
| version_number | INTEGER | Not Null | Nomor versi. |
| version_status | VARCHAR(30) | Not Null | Status versi. |
| version_notes | TEXT | Nullable | Catatan perubahan. |
| created_by | UUID | Foreign Key, Nullable | Pihak pembuat versi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan versi. |
| approved_at | TIMESTAMPTZ | Nullable | Waktu persetujuan. |
| archived_at | TIMESTAMPTZ | Nullable | Waktu pengarsipan versi. |

**Version Status:**
- `uploaded`
- `processing`
- `ready`
- `rejected`
- `superseded`
- `archived`

**Rules:**
- Nomor versi harus unik dalam satu Media Asset.
- Versi sebelumnya tidak boleh ditimpa tanpa mempertahankan histori.
- Hanya versi yang memenuhi persyaratan yang boleh digunakan untuk publikasi.
- Versi lama dapat dipertahankan untuk kebutuhan rollback dan histori.

### 6.5.2. Media Asset Files

**Table:** `media_asset_files`

Tabel ini menyimpan referensi file fisik di object storage.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier file. |
| asset_version_id | UUID | Foreign Key, Not Null | Versi aset. |
| parent_file_id | UUID | Foreign Key, Nullable | File sumber untuk derivative. |
| file_role | VARCHAR(30) | Not Null | Peran file. |
| storage_provider | VARCHAR(40) | Not Null | Provider penyimpanan. |
| storage_container | VARCHAR(150) | Not Null | Container atau bucket. |
| object_key | TEXT | Unique, Not Null | Key lokasi file. |
| original_filename | VARCHAR(255) | Nullable | Nama file ketika diunggah. |
| file_extension | VARCHAR(20) | Nullable | Ekstensi file. |
| mime_type | VARCHAR(120) | Not Null | MIME type. |
| file_size_bytes | BIGINT | Not Null | Ukuran file dalam byte. |
| checksum_sha256 | VARCHAR(64) | Not Null | Hash file. |
| width_px | INTEGER | Nullable | Lebar gambar atau frame. |
| height_px | INTEGER | Nullable | Tinggi gambar atau frame. |
| duration_seconds | NUMERIC(12,3) | Nullable | Durasi media. |
| metadata | JSONB | Nullable | Metadata tambahan sesuai format. |
| created_at | TIMESTAMPTZ | Not Null | Waktu file dicatat. |

**File Roles:**
- `original`
- `thumbnail`
- `preview`
- `display`
- `optimized`
- `low_resolution`
- `high_resolution`
- `texture`
- `supporting_file`

**Business Rules:**

1. `object_key` mengacu pada lokasi file di object storage.
2. URL publik atau signed URL tidak dijadikan primary key.
3. File harus mempunyai MIME type dan ukuran.
4. Checksum digunakan untuk mendeteksi perubahan atau duplikasi file.
5. Derivative harus memiliki referensi ke file sumbernya.
6. Satu versi aset dapat mempunyai beberapa file pendukung.
7. File fisik tidak boleh dihapus sebelum seluruh referensi dan kebijakan retensinya diperiksa.

### 6.5.3. Asset Derivatives

Derivative merupakan file hasil pemrosesan dari suatu file sumber.

Contoh:
- Original image → thumbnail.
- Original image → optimized WebP.
- Original image → responsive display image.
- 3D source → preview image.
- 3D source → lower quality variant apabila pipeline mendukung.

Relasi `parent_file_id` pada `media_asset_files` digunakan untuk menelusuri asal derivative.

Dengan pendekatan ini, tidak diperlukan tabel derivative terpisah hanya untuk menyimpan lokasi file hasil pemrosesan.

### 6.5.4. Asset File Processing

Proses pemrosesan file dapat mempunyai status berikut:

- `pending`
- `validating`
- `processing`
- `completed`
- `failed`
- `rejected`

Status processing merupakan bagian dari lifecycle pemrosesan. Implementasi detail worker dan job queue berada dalam arsitektur operasional, bukan tanggung jawab utama tabel aset.

---

## 6.6. Image & Vehicle Gallery Data Model

### 6.6.1. Vehicle Media Attachments

**Table:** `vehicle_media_attachments`

Tabel ini menghubungkan Media Asset dengan entitas kendaraan yang relevan.

Media dapat dikaitkan pada tingkat:
- Vehicle Model.
- Vehicle Generation.
- Vehicle Variant.
- Vehicle Configuration.
- Vehicle Component.
- Vehicle Market Offering.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan media. |
| media_asset_id | UUID | Foreign Key, Not Null | Media Asset yang digunakan. |
| vehicle_model_id | UUID | Foreign Key, Nullable | Model target. |
| generation_id | UUID | Foreign Key, Nullable | Generation target. |
| variant_id | UUID | Foreign Key, Nullable | Variant target. |
| configuration_id | UUID | Foreign Key, Nullable | Configuration target. |
| component_id | UUID | Foreign Key, Nullable | Component target. |
| market_offering_id | UUID | Foreign Key, Nullable | Market Offering target. |
| media_role | VARCHAR(40) | Not Null | Fungsi gambar atau media. |
| alt_text | VARCHAR(300) | Nullable | Deskripsi alternatif gambar. |
| caption | TEXT | Nullable | Keterangan media. |
| display_order | INTEGER | Nullable | Urutan tampilan. |
| is_primary | BOOLEAN | Not Null | Penanda media utama. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan hubungan. |

Tepat satu target kendaraan harus diisi pada setiap record.

### 6.6.2. Media Roles

Contoh media role:

| Role | Description |
|---|---|
| `hero` | Gambar utama atau hero kendaraan. |
| `front_view` | Tampilan depan. |
| `rear_view` | Tampilan belakang. |
| `side_view` | Tampilan samping. |
| `interior` | Tampilan interior. |
| `engine_bay` | Area mesin. |
| `detail_view` | Detail bagian kendaraan. |
| `dashboard` | Area dashboard kendaraan. |
| `other` | Media pendukung lainnya. |

Role digunakan untuk mengatur tampilan galeri dan tidak menggantikan identitas kendaraan.

### 6.6.3. Vehicle Gallery Rules

1. Satu kendaraan dapat mempunyai banyak gambar.
2. Satu gambar dapat digunakan pada lebih dari satu konteks apabila hak penggunaannya memang mengizinkan.
3. Gambar yang berbeda generasi atau varian tidak boleh otomatis digabung pada galeri konfigurasi tertentu.
4. Gambar utama harus dapat dibedakan dari media pendukung.
5. Urutan tampilan dapat diatur oleh pengelola katalog.
6. Gambar harus mempunyai deskripsi alternatif yang sesuai untuk accessibility.
7. Jika gambar konfigurasi spesifik tidak tersedia, sistem dapat menggunakan gambar pada tingkat identitas yang lebih umum hanya apabila konteksnya tidak menyesatkan.
8. Keterangan gambar harus tetap membedakan antara gambar ilustratif dan foto konfigurasi aktual apabila relevan.

### 6.6.4. Image Quality Variants

Satu gambar dapat menyediakan berbagai kualitas tampilan.

Contoh:

- Thumbnail untuk daftar katalog.
- Medium display untuk halaman detail.
- High-resolution image untuk galeri.
- Optimized image untuk perangkat mobile.

Seluruh derivative merujuk pada Media Asset dan versi yang sama, sehingga metadata dan sumber gambar tetap dapat dilacak.

---

## 6.7. Document Asset Data Model

### 6.7.1. Document Asset Links

**Table:** `source_document_assets`

Tabel ini menghubungkan file fisik dengan Source Document yang telah didefinisikan pada Section 05.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hubungan. |
| source_document_id | UUID | Foreign Key, Not Null | Dokumen sumber. |
| asset_version_id | UUID | Foreign Key, Not Null | Versi aset digital. |
| document_file_role | VARCHAR(30) | Not Null | Peran file dalam dokumen. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan hubungan. |

Contoh document file role:
- `primary_document`
- `appendix`
- `supporting_document`
- `archived_copy`

Satu Source Document dapat memiliki lebih dari satu versi file apabila edisi atau revisinya memang berbeda.

### 6.7.2. Document Types

Jenis dokumen yang dapat dikelola antara lain:

- Official specification PDF.
- Owner's manual.
- Service manual.
- Technical sheet.
- Homologation document.
- Safety test report.
- Research publication.
- Product catalogue.
- Learning handout.
- Administrative attachment.

Detail penerbit, URL, publication date, sumber, serta status verifikasi tetap dikelola melalui Section 05.

### 6.7.3. Document Access Rules

- Dokumen publik hanya dapat ditampilkan apabila hak penggunaannya memungkinkan.
- Dokumen internal tidak boleh muncul di halaman publik.
- Dokumen pribadi pengguna harus mengikuti ownership dan permission.
- Dokumen yang hanya boleh dirujuk melalui URL tidak boleh otomatis disalin ke object storage.
- Salinan dokumen harus memiliki dasar penggunaan yang sesuai.
- File yang tidak tersedia tidak boleh ditampilkan menggunakan tautan palsu atau lokasi yang sudah tidak valid.

---

## 6.8. Video & External Media References

### 6.8.1. External Media References

**Table:** `external_media_references`

TORQMETRA dapat menampilkan referensi video eksternal sebagai pelengkap informasi kendaraan, test report, edukasi, atau motorsport.

Tidak semua video harus diunduh dan disimpan di object storage TORQMETRA.

Untuk video eksternal, sistem cukup menyimpan metadata dan URL selama akses serta penyajiannya sesuai ketentuan platform sumber.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier referensi. |
| provider_name | VARCHAR(80) | Not Null | Platform atau penyedia video. |
| external_content_id | VARCHAR(200) | Nullable | Identifier video pada provider. |
| external_url | TEXT | Not Null | URL video eksternal. |
| title | VARCHAR(250) | Not Null | Judul video. |
| publisher_name | VARCHAR(180) | Nullable | Channel atau penerbit. |
| published_at | TIMESTAMPTZ | Nullable | Waktu publikasi. |
| duration_seconds | INTEGER | Nullable | Durasi video. |
| thumbnail_asset_id | UUID | Foreign Key, Nullable | Thumbnail lokal jika diizinkan. |
| embed_status | VARCHAR(30) | Not Null | Status embedding. |
| media_status | VARCHAR(30) | Not Null | Status referensi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pencatatan. |

**Embed Status:**
- `allowed`
- `restricted`
- `unavailable`
- `unknown`

**Media Status:**
- `active`
- `unavailable`
- `removed`
- `archived`

### 6.8.2. External Video Vehicle Links

Hubungan video dengan kendaraan harus mencatat konteks yang jelas.

Video dapat berkaitan dengan:
- Vehicle Model.
- Vehicle Generation.
- Vehicle Configuration.

Jika video membahas hasil pengujian konfigurasi tertentu, sistem sebaiknya menghubungkannya langsung ke konfigurasi tersebut.

Relasi ini akan diimplementasikan melalui tabel penghubung bertipe Foreign Key pada domain video atau reference management.

### 6.8.3. Video Governance

- Video eksternal bukan file hasil simulasi TORQMETRA.
- Video tidak boleh ditampilkan seolah-olah merupakan replay simulasi aplikasi.
- Thumbnail tidak boleh disalin tanpa izin.
- Embedding harus mematuhi ketentuan provider.
- Jika video dihapus atau tidak tersedia, sistem harus memperlihatkan status yang sesuai.
- Informasi video tidak otomatis menjadi bukti spesifikasi kendaraan.

---

## 6.9. 3D Vehicle Asset Data Model

### 6.9.1. Vehicle 3D Asset Profiles

**Table:** `vehicle_3d_asset_profiles`

Entitas ini mendeskripsikan konfigurasi penggunaan model 3D untuk suatu kendaraan.

Media Asset menyimpan identitas dan file model 3D, sedangkan 3D Asset Profile menyimpan konteks penerapan model pada 3D Viewer.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier 3D profile. |
| media_asset_id | UUID | Foreign Key, Not Null | Model 3D utama. |
| variant_id | UUID | Foreign Key, Nullable | Variant target. |
| configuration_id | UUID | Foreign Key, Nullable | Configuration target. |
| asset_scope | VARCHAR(30) | Not Null | Lingkup model. |
| model_format | VARCHAR(20) | Not Null | Format model. |
| quality_level | VARCHAR(30) | Not Null | Tingkat kualitas. |
| coordinate_unit | VARCHAR(20) | Nullable | Satuan koordinat model. |
| coordinate_system | VARCHAR(80) | Nullable | Sistem koordinat. |
| model_scale | NUMERIC(16,6) | Nullable | Skala model. |
| supported_interactions | TEXT[] | Nullable | Interaksi yang didukung. |
| supported_views | TEXT[] | Nullable | View yang tersedia. |
| viewer_status | VARCHAR(30) | Not Null | Status kesiapan viewer. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |
| updated_at | TIMESTAMPTZ | Not Null | Waktu pembaruan. |

Tepat satu target, yaitu `variant_id` atau `configuration_id`, harus diisi.

**Asset Scope:**
- `exterior`
- `interior`
- `component`
- `complete_vehicle`

**Model Format:**

Format yang menjadi baseline viewer mengikuti dukungan teknologi 3D TORQMETRA, termasuk GLB/glTF.

Format tambahan dapat diproses melalui pipeline yang disetujui apabila diperlukan. Format sumber tidak otomatis harus menjadi format yang langsung digunakan browser.

**Quality Level:**
- `preview`
- `standard`
- `high`
- `advanced`

Quality level menjelaskan kualitas aset, bukan jaminan bahwa setiap perangkat dapat menjalankan model dengan performa yang sama.

### 6.9.2. Variant vs. Configuration Binding

Model 3D dapat dihubungkan pada tingkat Variant atau Configuration.

**Variant-level binding:**

Digunakan ketika model 3D mewakili bentuk kendaraan yang berlaku untuk beberapa konfigurasi dalam varian tersebut.

**Configuration-level binding:**

Digunakan ketika bentuk atau detail visual model benar-benar sesuai dengan konfigurasi kendaraan spesifik.

Contoh perbedaan:
- Body design.
- Wheel design.
- Exterior trim.
- Interior configuration.
- Component arrangement.

Model 3D tidak boleh dikaitkan ke konfigurasi tertentu hanya karena namanya sama tanpa pemeriksaan kecocokan model.

### 6.9.3. Viewer Status

| Status | Description |
|---|---|
| `draft` | Model sedang disiapkan. |
| `processing` | File sedang diproses. |
| `ready` | Model siap digunakan. |
| `unsupported` | Model tidak didukung pada pipeline atau viewer tertentu. |
| `unavailable` | Model tidak dapat digunakan. |
| `archived` | Model tidak lagi ditawarkan secara aktif. |

### 6.9.4. Multiple 3D Views

Satu kendaraan dapat mempunyai beberapa model atau tampilan:

- Exterior View.
- Interior View.
- Engine / Component View.
- Alternative Viewing Configuration.

Setiap view dapat mempunyai Media Asset dan 3D Asset Profile masing-masing.

Satu model exterior tidak otomatis berarti interior kendaraan sudah tersedia secara interaktif.

### 6.9.5. 3D Asset Quality & Performance

Metadata model 3D dapat dikembangkan untuk mencatat:
- Polygon count.
- Mesh count.
- Texture count.
- Texture resolution.
- File size.
- Level of Detail (LOD).
- Estimated rendering complexity.
- Material information.

Informasi tersebut digunakan untuk mengevaluasi performa model dan menentukan kesesuaian aset terhadap perangkat.

Tidak semua metadata perlu diisi apabila tidak tersedia dari pipeline pemrosesan.

---

## 6.10. 3D Component Mapping & Hotspots

### 6.10.1. 3D Component Mappings

**Table:** `vehicle_3d_component_mappings`

Entitas ini menghubungkan node atau bagian model 3D dengan komponen kendaraan yang telah didefinisikan di Section 04.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier mapping. |
| vehicle_3d_asset_profile_id | UUID | Foreign Key, Not Null | Model 3D terkait. |
| component_id | UUID | Foreign Key, Not Null | Komponen kendaraan. |
| scene_node_path | TEXT | Nullable | Lokasi node di struktur 3D. |
| scene_node_name | VARCHAR(180) | Nullable | Nama node pada model. |
| display_label | VARCHAR(150) | Nullable | Label untuk viewer. |
| is_interactive | BOOLEAN | Not Null | Penanda interaksi. |
| created_at | TIMESTAMPTZ | Not Null | Waktu mapping dibuat. |

Mapping memungkinkan pengguna memilih area model dan melihat informasi komponen yang sesuai.

Contoh:
- Engine.
- Electric Motor.
- Battery Pack.
- Transmission.
- Suspension.
- Brake System.
- Exhaust System.

**Important Rule:**

Komponen yang ditampilkan melalui hotspot harus merujuk pada komponen yang benar-benar sesuai dengan kendaraan dan model 3D tersebut.

Sistem tidak boleh mengasumsikan bahwa semua kendaraan memiliki komponen atau struktur yang sama.

### 6.10.2. 3D Asset Hotspots

**Table:** `vehicle_3d_hotspots`

Hotspot merupakan titik interaktif pada model 3D yang dapat digunakan untuk menampilkan informasi atau membuka panel komponen.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier hotspot. |
| vehicle_3d_asset_profile_id | UUID | Foreign Key, Not Null | Profile model 3D. |
| component_mapping_id | UUID | Foreign Key, Nullable | Komponen yang dihubungkan. |
| hotspot_code | VARCHAR(100) | Not Null | Kode hotspot. |
| title | VARCHAR(160) | Not Null | Nama hotspot. |
| description | TEXT | Nullable | Penjelasan hotspot. |
| position_x | NUMERIC(16,8) | Not Null | Koordinat X. |
| position_y | NUMERIC(16,8) | Not Null | Koordinat Y. |
| position_z | NUMERIC(16,8) | Not Null | Koordinat Z. |
| view_scope | VARCHAR(30) | Nullable | Sudut atau bagian model. |
| display_order | INTEGER | Nullable | Urutan tampilan. |
| is_active | BOOLEAN | Not Null | Status hotspot. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |

Koordinat hotspot harus mengikuti sistem koordinat model 3D yang digunakan. Perubahan skala, transformasi, atau revisi model perlu mempertimbangkan penyesuaian posisi hotspot.

Hotspot yang tidak mengarah pada komponen tertentu tetap dapat digunakan sebagai anotasi informatif apabila diperlukan.

### 6.10.3. Supported Interactions

Tidak semua model 3D memiliki kemampuan yang sama.

Contoh interaksi:

- Rotate.
- Zoom.
- Pan.
- Reset Camera.
- Exterior View.
- Interior View.
- Open Door.
- Open Hood.
- Open Trunk.
- Toggle Lighting.
- Component Hotspot.

Interaksi tersebut hanya dapat diaktifkan apabila struktur dan lisensi model mendukungnya.

Frontend menangani kontrol visual, sedangkan backend menyediakan metadata, referensi file, permission, dan hubungan komponen.

---

## 6.11. Asset Source & Usage Rights

### 6.11.1. Asset Rights Records

**Table:** `asset_rights_records`

Entitas ini menyimpan informasi penggunaan, kepemilikan hak, lisensi, dan atribusi suatu Media Asset.

| Attribute | Suggested Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Identifier rights record. |
| media_asset_id | UUID | Foreign Key, Not Null | Aset terkait. |
| asset_version_id | UUID | Foreign Key, Nullable | Versi spesifik apabila berlaku. |
| source_id | UUID | Foreign Key, Nullable | Organisasi atau pemilik sumber. |
| source_document_id | UUID | Foreign Key, Nullable | Referensi dokumen sumber. |
| rights_holder | VARCHAR(180) | Nullable | Pemilik hak. |
| license_name | VARCHAR(150) | Nullable | Nama lisensi. |
| license_url | TEXT | Nullable | Referensi lisensi. |
| rights_status | VARCHAR(30) | Not Null | Status hak penggunaan. |
| attribution_text | TEXT | Nullable | Teks atribusi. |
| usage_restrictions | TEXT | Nullable | Batasan penggunaan. |
| commercial_use_allowed | BOOLEAN | Nullable | Izin penggunaan komersial. |
| modification_allowed | BOOLEAN | Nullable | Izin modifikasi. |
| redistribution_allowed | BOOLEAN | Nullable | Izin redistribusi. |
| reviewed_at | TIMESTAMPTZ | Nullable | Waktu pemeriksaan hak penggunaan. |
| valid_until | TIMESTAMPTZ | Nullable | Batas berlaku jika ada. |
| created_at | TIMESTAMPTZ | Not Null | Waktu pembuatan. |

**Rights Status:**
- `unknown`
- `public_domain`
- `licensed`
- `permission_required`
- `restricted`
- `prohibited`

### 6.11.2. Rights & Attribution Rules

1. Aset harus memiliki sumber atau informasi hak penggunaan yang memadai.
2. File yang ditemukan di internet tidak otomatis bebas digunakan.
3. Aset yang memerlukan atribusi harus menyimpan teks atribusi.
4. Aset dengan hak penggunaan terbatas tidak boleh dipublikasikan melampaui izin.
5. Perubahan hak penggunaan harus dapat ditelusuri.
6. Versi baru aset dapat memiliki ketentuan hak penggunaan berbeda.
7. Status `unknown` tidak boleh dianggap sebagai izin publikasi.
8. Jika hak penggunaan aset tidak dapat dibuktikan, sistem harus membatasi publikasi sampai masalah tersebut diselesaikan.

Informasi sumber dan dokumen terkait dapat menggunakan `data_sources` dan `source_documents` dari Section 05, sehingga tidak perlu membuat registri sumber kedua.

---

## 6.12. User Upload & AI Input Assets

### 6.12.1. User Upload Asset Rules

File yang diunggah pengguna mempunyai karakteristik berbeda dari aset katalog publik.

Contohnya:
- Foto kendaraan pribadi.
- Foto komponen kendaraan.
- Gambar untuk analisis AI.
- Lampiran feedback.
- Dokumen pribadi yang diizinkan sistem.

Aset tersebut harus dikelola dengan visibility dan ownership yang tepat.

### 6.12.2. Private Asset Ownership

Untuk aset pengguna:
- `owner_user_id` harus mengacu kepada akun pemilik apabila tersedia.
- Visibility harus mengikuti jenis penggunaan.
- File tidak boleh otomatis menjadi bagian dari galeri publik.
- File tidak boleh otomatis dianggap sebagai bukti spesifikasi resmi.
- File tidak boleh dipublikasikan tanpa hak penggunaan dan izin yang sesuai.
- Akses harus diperiksa oleh backend.

### 6.12.3. AI Input Assets

Aset yang digunakan sebagai input AI dapat menggunakan:
- `asset_category = image`
- `asset_purpose = ai_input`
- `visibility = private`

Hubungan dengan AI conversation dan AI analysis akan didefinisikan pada Section 08 — AI Intelligence & Knowledge Data.

**Important Privacy Rules:**

1. Gambar yang diunggah pengguna tidak otomatis menjadi aset katalog TORQMETRA.
2. Gambar input AI tidak otomatis boleh digunakan kembali untuk dataset.
3. Gambar pribadi tidak boleh disimpan tanpa memperhatikan kebijakan retensi.
4. Pengguna hanya dapat mengakses file yang dimiliki atau diizinkan untuknya.
5. Penghapusan atau kedaluwarsa file harus mengikuti kebijakan penyimpanan dan privasi.
6. Penggunaan file untuk keperluan selain permintaan awal harus mengikuti dasar izin dan kebijakan yang sesuai.

---

## 6.13. Asset Upload & Processing Lifecycle

### 6.13.1. Upload Workflow

```mermaid
flowchart TD
    A["User / Admin Uploads File"]
    B["Create Asset Record"]
    C["Upload to Object Storage"]
    D["File Validation"]
    E{"File Accepted?"}
    F["Reject Upload"]
    G["Processing Queue"]
    H["Generate Derivatives"]
    I["Register Metadata"]
    J{"Rights / Access Review Needed?"}
    K["Rights / Permission Review"]
    L["Ready for Use"]
    M["Publish or Attach to Entity"]

    A --> B
    B --> C
    C --> D
    D --> E

    E -->|No| F
    E -->|Yes| G

    G --> H
    H --> I
    I --> J

    J -->|Yes| K
    J -->|No| L

    K --> L
    L --> M
```

Diagram ini menunjukkan alur umum pengelolaan aset.

File pribadi, file internal, dan aset katalog publik dapat mempunyai jalur pemeriksaan berbeda sesuai kebutuhan.

### 6.13.2. File Validation

Sebelum file digunakan, sistem perlu memeriksa:
- MIME type.
- Ekstensi file.
- File size.
- File integrity.
- Format yang didukung.
- Keamanan file.
- Status processing.
- Hak penggunaan apabila aset akan dipublikasikan.

Ekstensi file saja tidak cukup untuk memastikan isi file sesuai formatnya.

### 6.13.3. Processing Results

Hasil pemrosesan dapat mencakup:
- Thumbnail.
- Optimized image.
- Responsive image.
- Video preview jika diizinkan.
- 3D preview.
- 3D optimized file.
- Metadata hasil ekstraksi.
- File validation report.

File yang gagal diproses tidak boleh ditampilkan sebagai aset siap pakai.

---

## 6.14. Object Storage Organization

### 6.14.1. Object Key Strategy

Setiap file fisik harus mempunyai object key unik dan tidak bergantung pada nama tampilan pengguna.

Contoh struktur konseptual:

```text
torqmetra-assets/
â”œâ”€â”€ catalog/
â”‚   â”œâ”€â”€ brands/
â”‚   â”œâ”€â”€ vehicles/
â”‚   â”‚   â”œâ”€â”€ images/
â”‚   â”‚   â”œâ”€â”€ diagrams/
â”‚   â”‚   â””â”€â”€ documents/
â”‚   â””â”€â”€ components/
â”‚
â”œâ”€â”€ 3d/
â”‚   â”œâ”€â”€ vehicles/
â”‚   â”‚   â”œâ”€â”€ exterior/
â”‚   â”‚   â”œâ”€â”€ interior/
â”‚   â”‚   â””â”€â”€ components/
â”‚   â”œâ”€â”€ textures/
â”‚   â””â”€â”€ previews/
â”‚
â”œâ”€â”€ content/
â”‚   â”œâ”€â”€ editorial/
â”‚   â”œâ”€â”€ learning/
â”‚   â””â”€â”€ help/
â”‚
â”œâ”€â”€ user-uploads/
â”‚   â”œâ”€â”€ private/
â”‚   â””â”€â”€ temporary/
â”‚
â””â”€â”€ derivatives/
    â”œâ”€â”€ thumbnails/
    â”œâ”€â”€ optimized-images/
    â””â”€â”€ previews/
```

Struktur tersebut merupakan organisasi logis untuk kebutuhan pengelolaan aset. Implementasi aktual dapat menggunakan container, bucket, collection, atau namespace sesuai storage adapter.

### 6.14.2. Storage Rules

- Gunakan object key yang stabil dan unik.
- Jangan menggunakan filename asli sebagai identifier utama.
- Hindari menyimpan secret atau informasi personal pada object key.
- File privat tidak boleh menggunakan akses publik terbuka.
- Gunakan signed access atau mekanisme terkontrol untuk file terbatas.
- Database harus menyimpan metadata yang diperlukan untuk menemukan file.
- Penghapusan file harus mempertimbangkan relasi dan retensi.
- Backup object storage harus memperhatikan kesesuaiannya dengan backup database.

### 6.14.3. Asset Delivery

Asset delivery mengikuti kebutuhan media:

| Asset Type | Delivery Strategy |
|---|---|
| Thumbnail | Optimized image delivery. |
| Vehicle gallery | Responsive image loading. |
| High-resolution image | Load when requested. |
| PDF/document | Controlled file access. |
| External video | Provider link or permitted embed. |
| 3D model | On-demand loading and appropriate quality level. |
| Private upload | Authenticated and controlled access. |

Media yang berukuran besar tidak boleh dimuat pada seluruh halaman secara otomatis.

---

## 6.15. Cross-Module Asset Relationships

| Module | Asset Type | Usage |
|---|---|---|
| Automotive Encyclopedia | Vehicle photos, diagrams, documents | Galeri dan informasi kendaraan. |
| Automotive AI Intelligence | User-uploaded images | Analisis visual kendaraan atau komponen. |
| Interactive 3D Vehicle Experience | 3D models, textures, previews | Pengalaman eksplorasi 3D. |
| Global Explorer | Geographic imagery and visual references | Visualisasi lokasi dan industri otomotif. |
| Maintenance & Ownership | Manuals, component images, diagrams | Panduan dan informasi perawatan. |
| Modification & Tuning | Component images and diagrams | Informasi modifikasi dan komponen. |
| Learning Center | Illustrations, diagrams, videos, documents | Materi pembelajaran. |
| User Workspace | Private uploads and attachments | Penyimpanan personal yang diizinkan. |
| Administration | Asset metadata, files, rights records | Pengelolaan dan verifikasi aset. |

Seluruh modul menggunakan Media Asset yang sama apabila memang diperlukan, tetapi hak akses dan hubungan aset harus mengikuti tanggung jawab masing-masing domain.

---

## 6.16. Entity Relationship Diagram

Diagram berikut menggambarkan struktur utama pengelolaan media.

```mermaid
erDiagram
    MEDIA_ASSETS ||--o{ MEDIA_ASSET_VERSIONS : has
    MEDIA_ASSET_VERSIONS ||--o{ MEDIA_ASSET_FILES : contains
    MEDIA_ASSET_FILES ||--o{ MEDIA_ASSET_FILES : derives

    MEDIA_ASSETS ||--o{ ASSET_RIGHTS_RECORDS : governed_by
    MEDIA_ASSET_VERSIONS ||--o{ ASSET_RIGHTS_RECORDS : may_apply_to

    MEDIA_ASSETS ||--o{ VEHICLE_MEDIA_ATTACHMENTS : attached_to

    SOURCE_DOCUMENTS ||--o{ SOURCE_DOCUMENT_ASSETS : has_file
    MEDIA_ASSET_VERSIONS ||--o{ SOURCE_DOCUMENT_ASSETS : represents

    MEDIA_ASSETS ||--o{ VEHICLE_3D_ASSET_PROFILES : used_by

    VEHICLE_3D_ASSET_PROFILES ||--o{ VEHICLE_3D_COMPONENT_MAPPINGS : maps
    CONFIGURATION_COMPONENTS ||--o{ VEHICLE_3D_COMPONENT_MAPPINGS : represented_by

    VEHICLE_3D_ASSET_PROFILES ||--o{ VEHICLE_3D_HOTSPOTS : contains
    VEHICLE_3D_COMPONENT_MAPPINGS ||--o{ VEHICLE_3D_HOTSPOTS : identifies

    MEDIA_ASSETS ||--o{ EXTERNAL_MEDIA_REFERENCES : provides_thumbnail
```

Catatan: `external_media_references` menggunakan referensi `thumbnail_asset_id` apabila thumbnail yang diizinkan disimpan sebagai Media Asset. Diagram tersebut tidak berarti video eksternal harus disimpan sebagai file lokal.

---

## 6.17. Data Integrity & Constraints

Aturan integritas utama domain Media & Assets:

| No. | Rule | Purpose |
|---:|---|---|
| 1 | Setiap Media Asset memiliki identifier internal. | Menjaga identitas aset. |
| 2 | Setiap Asset Version harus memiliki Media Asset induk. | Menjaga hubungan versi. |
| 3 | Setiap file fisik harus terhubung dengan Asset Version. | Mencegah file tanpa konteks. |
| 4 | Object key harus unik dalam namespace storage yang digunakan. | Mencegah referensi file bertabrakan. |
| 5 | Derivative harus memiliki sumber yang valid. | Menjaga asal file hasil pemrosesan. |
| 6 | File harus mempunyai MIME type, ukuran, dan checksum. | Mendukung validasi dan integritas. |
| 7 | Asset Attachment harus menunjuk target yang valid. | Menjaga referensi kendaraan dan konten. |
| 8 | Setiap attachment kendaraan hanya boleh memiliki satu target identitas. | Mencegah relasi ambigu. |
| 9 | 3D Profile harus memiliki aset dan target kendaraan yang valid. | Menjaga kesesuaian model. |
| 10 | Component Mapping harus mengacu pada model dan komponen yang sesuai. | Menjaga ketepatan informasi hotspot. |
| 11 | Hotspot harus menggunakan koordinat model yang sesuai. | Menjaga posisi interaksi. |
| 12 | Asset rights harus dapat ditelusuri. | Mendukung kepatuhan penggunaan. |
| 13 | Aset pribadi harus memiliki ownership dan visibility yang tepat. | Melindungi privasi pengguna. |
| 14 | File yang belum siap diproses tidak boleh dipublikasikan. | Mencegah tampilan file rusak. |
| 15 | Versi yang sudah digantikan tetap dapat ditelusuri. | Menjaga histori aset. |
| 16 | File eksternal tidak boleh dianggap sebagai file lokal. | Membedakan external media dan hosted assets. |

### 6.17.1. Suggested Unique Constraints

- Unique `object_key` dalam storage namespace yang digunakan.
- Unique kombinasi `asset_id` dan `version_number`.
- Unique kombinasi `media_asset_id` dan target pada vehicle media attachment sesuai kebutuhan.
- Unique kombinasi `configuration_id` dan media role jika hanya satu primary media diperbolehkan untuk konteks tersebut.
- Unique kombinasi 3D profile dan component mapping sesuai node model yang digunakan.
- Unique kombinasi `vehicle_3d_asset_profile_id` dan `hotspot_code`.
- Check constraint untuk memastikan hanya satu target terisi pada attachment kendaraan dan 3D profile.
- Check constraint bahwa file derivative harus menunjuk file sumber yang valid.
- Check constraint terhadap nilai ukuran, dimensi, durasi, dan koordinat agar tidak memiliki nilai yang tidak masuk akal.

Aturan jumlah media utama dapat diterapkan melalui unique partial constraint atau aturan aplikasi sesuai kebutuhan galeri.

---

## 6.18. Asset Retention, Archiving & Deletion

### 6.18.1. Asset Lifecycle

Pengelolaan aset harus mempertimbangkan:
- Aset masih digunakan.
- Aset tidak lagi ditampilkan.
- Aset digantikan versi baru.
- File privat sudah melewati masa retensi.
- Aset tidak lagi memiliki hubungan yang relevan.
- Penghapusan diperlukan berdasarkan permintaan atau kebijakan.

### 6.18.2. Retention Rules

- Aset katalog publik mengikuti kebijakan arsip dan penggunaan hak cipta.
- Dokumen referensi mempertahankan hubungan dengan histori data apabila masih diperlukan.
- File upload pribadi mengikuti kebijakan privasi dan retensi.
- File input AI tidak boleh disimpan tanpa batas waktu secara otomatis.
- Penghapusan file fisik harus mempertimbangkan referensi, histori, dan backup.
- File yang digunakan oleh snapshot historis tidak boleh dihapus tanpa mempertimbangkan dampaknya.

### 6.18.3. Deletion Strategy

Penghapusan aset perlu membedakan:
1. Penghapusan hubungan attachment.
2. Pengarsipan Media Asset.
3. Penghapusan versi tertentu.
4. Penghapusan file fisik dari object storage.
5. Penghapusan permanen atau de-identification sesuai kebijakan retensi.

Menghapus satu attachment tidak otomatis berarti harus menghapus seluruh Media Asset.

Satu aset dapat masih digunakan oleh beberapa halaman atau modul lainnya.

---

## 6.19. Initial Decisions for Review

| No. | Proposed Decision | Reason |
|---:|---|---|
| 1 | Database hanya menyimpan metadata dan referensi aset. | Memisahkan relational data dari file binary. |
| 2 | Object storage menjadi penyimpanan fisik utama. | Mendukung gambar, dokumen, video, dan model 3D. |
| 3 | SeaweedFS menjadi storage baseline. | Mengikuti keputusan infrastruktur TECH_STACK.md. |
| 4 | Media Asset dan Asset Version dipisahkan. | Mempertahankan identitas dan riwayat perubahan. |
| 5 | Asset File menyimpan referensi file asli dan derivative. | Mendukung thumbnail serta optimasi media. |
| 6 | Vehicle Media Attachment menggunakan relasi bertipe. | Menjaga integritas hubungan media dengan katalog kendaraan. |
| 7 | Dokumen fisik dihubungkan melalui Source Document dari Section 05. | Menghindari duplikasi registri sumber. |
| 8 | External Video Reference dipisahkan dari file video lokal. | Menghindari penyimpanan ulang konten eksternal tanpa dasar hak. |
| 9 | 3D Asset Profile dipisahkan dari Media Asset. | Membedakan file 3D dan konfigurasi penggunaannya dalam viewer. |
| 10 | Component Mapping menghubungkan model 3D dengan komponen kendaraan. | Mendukung informasi dan hotspot interaktif. |
| 11 | Aset publik dan upload pribadi mempunyai visibility berbeda. | Menjaga kontrol akses dan privasi. |
| 12 | Source, license, dan attribution menjadi bagian pengelolaan aset. | Menjaga hak penggunaan media. |
| 13 | 3D asset loading dilakukan secara on-demand. | Menjaga performa halaman katalog. |
| 14 | Fallback berupa gambar statis disediakan jika 3D tidak tersedia. | Mempertahankan pengalaman pengguna. |

### Open Decisions

Hal-hal yang masih perlu ditentukan atau diuji:

- Standar ukuran dan kualitas foto untuk katalog.
- Jumlah serta sudut foto minimum setiap kendaraan.
- Standar metadata dan resolusi thumbnail.
- Batas ukuran file upload berdasarkan jenis aset.
- Format video lokal yang akan didukung.
- Standar teknis pipeline optimasi 3D.
- Standar kualitas model 3D untuk setiap tingkat perangkat.
- Pengelolaan beberapa versi model 3D dan LOD.
- Format metadata tambahan untuk model 3D.
- Kebijakan penyimpanan gambar yang diunggah untuk analisis AI.
- Masa retensi file pribadi dan temporary uploads.
- Kebijakan distribusi aset publik dan restricted assets.
- Kriteria CDN apabila kebutuhan distribusi meningkat.

Nilai teknis seperti batas ukuran file, resolusi minimum, dan masa retensi tidak ditetapkan secara sembarang sebelum kebutuhan kapasitas dan keamanan dievaluasi.

---

## 6.20. Scope Boundary with Other Sections

| Section | Responsibility |
|---|---|
| Section 03 | Identitas kendaraan dan relasi katalog. |
| Section 04 | Spesifikasi teknis dan komponen kendaraan. |
| Section 05 | Sumber informasi, evidence, provenance, verification, dan lisensi sumber. |
| Section 06 | Metadata media, file, versi aset, galeri, dokumen, dan 3D asset relationships. |
| Section 07 | Entitas negara, wilayah, dan hubungan geografis. |
| Section 08 | AI requests, image analysis, conversations, dan knowledge retrieval. |
| Section 09 | Comparison, simulator, dan snapshot hasil perhitungan. |
| Section 11 | Konten editorial, learning, glossary, dan hubungan media terhadap konten. |
| Section 12 | Pengelolaan administratif, workflow, dan audit aset. |

Section 06 mengelola aset digital sebagai sumber daya platform. Modul yang menggunakan aset tetap bertanggung jawab atas tujuan dan aturan bisnisnya masing-masing.

---

**SECTION STATUS:** Draft for Review
**NEXT SECTION:** 07 — Global Explorer & Geographical Data

**Core Principle:**

Setiap aset digital TORQMETRA harus memiliki identitas, metadata, lokasi penyimpanan, versi, hubungan, serta hak penggunaan yang jelas. File fisik dikelola melalui object storage, sementara database menjaga integritas dan keterlacakan seluruh informasi aset.

**Build with Purpose. Learn through Engineering. Verify with Evidence.**

# DATA_MODEL.md
# 07. GLOBAL EXPLORER & GEOGRAPHICAL DATA MODEL

## 7.1. Tujuan dan Ruang Lingkup

Section ini mendefinisikan struktur data geografis untuk **TORQMETRA WORLD — Global Explorer**, yaitu bagian platform yang memungkinkan pengguna menjelajahi hubungan antara dunia geografis dan industri otomotif.

Informasi yang dikelola mencakup:

1. Negara dan wilayah geografis.
2. Asal-usul merek otomotif.
3. Lokasi kantor pusat produsen dan merek.
4. Pusat penelitian, pengembangan, desain, dan engineering.
5. Fasilitas manufaktur dan perakitan kendaraan.
6. Keberadaan merek dan kendaraan di pasar tertentu.
7. Sejarah serta perkembangan industri otomotif.
8. Statistik industri otomotif.
9. Lokasi sirkuit balap dan fasilitas motorsport yang relevan.

Global Explorer harus mampu menghubungkan informasi tersebut dengan Automotive Encyclopedia, Data Sources & Verification, Media Management, dan Race & Performance Simulator.

Cakupan geografis bersifat global. Indonesia menjadi salah satu prioritas pengumpulan data awal, sedangkan cakupan negara dan wilayah lainnya dikembangkan secara bertahap berdasarkan ketersediaan sumber yang dapat dipertanggungjawabkan.

## 7.2. Prinsip Dasar Geographical Data

### 7.2.1. Geographic Data as Shared Reference

Informasi geografis merupakan referensi bersama yang dapat digunakan oleh berbagai domain TORQMETRA.

Contohnya:

- Automotive Encyclopedia menggunakan negara dan market untuk konteks kendaraan.
- Global Explorer menggunakan negara untuk menampilkan sejarah dan industri otomotif.
- Data Sources menggunakan negara sebagai konteks asal sumber.
- Racing Simulator menggunakan referensi lokasi sirkuit.
- Administration menggunakan data geografis untuk pengelolaan informasi.

Global Explorer tidak boleh membuat salinan terpisah dari data negara, merek, produsen, atau kendaraan yang sudah dimiliki domain lain.

### 7.2.2. Geographic Relationships Must Be Distinguished

Sistem harus membedakan beberapa jenis hubungan geografis yang memiliki arti berbeda.

| Geographic Context | Makna |
|---|---|
| Brand Origin | Negara asal atau tempat awal berdirinya sebuah merek |
| Manufacturer Headquarters | Lokasi kantor pusat perusahaan produsen |
| Brand Headquarters | Lokasi kantor pusat atau pusat operasional merek apabila relevan |
| Research & Development | Lokasi penelitian dan pengembangan teknologi atau kendaraan |
| Design Center | Lokasi pengembangan desain kendaraan |
| Manufacturing Location | Lokasi produksi kendaraan atau komponen |
| Assembly Location | Lokasi perakitan kendaraan |
| Market Presence | Wilayah tempat merek atau kendaraan dipasarkan |
| Motorsport Location | Lokasi sirkuit atau fasilitas motorsport |

Satu perusahaan dapat memiliki kantor pusat di satu negara, pusat penelitian di negara lain, dan fasilitas produksi di beberapa negara.

Informasi tersebut tidak boleh digabungkan menjadi satu atribut seperti `manufacturer_country`.

### 7.2.3. Geographic Data Must Preserve Time Context

Lokasi dan hubungan geografis dapat berubah.

Contohnya:

- Kantor pusat perusahaan dapat berpindah.
- Pabrik dapat mulai beroperasi atau ditutup.
- Fasilitas dapat berubah fungsi.
- Sebuah merek dapat menghentikan kegiatan pemasaran di negara tertentu.
- Sirkuit dapat direnovasi atau tidak lagi digunakan.

Karena itu, data yang memiliki konteks historis perlu mendukung periode berlaku melalui atribut seperti:

- `valid_from`
- `valid_to`
- `opened_at`
- `closed_at`
- `recorded_at`

Data historis tidak langsung dihapus ketika kondisi geografis berubah.

---

## 7.3. Geographic Reference Structure

Bagian ini menggunakan struktur geografis yang konsisten agar seluruh modul dapat merujuk pada lokasi yang sama.

### 7.3.1. Existing Country Entity

TORQMETRA menggunakan satu entitas negara utama:

**`countries`**

Entitas ini merupakan referensi bersama yang digunakan oleh berbagai domain. Section 07 tidak membuat tabel negara kedua.

Atribut yang perlu tersedia atau dipastikan pada entitas tersebut:

| Field | Description |
|---|---|
| `country_id` | Primary identifier |
| `country_name` | Nama resmi atau nama utama negara |
| `official_name` | Nama resmi lengkap apabila tersedia |
| `iso_alpha_2` | Kode negara ISO 3166-1 alpha-2 |
| `iso_alpha_3` | Kode negara ISO 3166-1 alpha-3 |
| `iso_numeric` | Kode numerik ISO apabila tersedia |
| `country_status` | Status entitas negara |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Kode ISO digunakan sebagai identitas referensi eksternal yang membantu integrasi. UUID internal tetap menjadi primary identifier TORQMETRA.

Nama negara tidak boleh digunakan sebagai primary key karena nama dapat berubah atau memiliki variasi penulisan.

### 7.3.2. Geographic Regions

**Table: `geographic_regions`**

Menyimpan wilayah geografis yang lebih luas daripada satu negara atau digunakan sebagai pengelompokan beberapa negara.

Contohnya:

- Asia.
- Southeast Asia.
- East Asia.
- Western Europe.
- North America.
- Middle East.
- ASEAN region.
- European Union.

Atribut utama:

| Field | Description |
|---|---|
| `region_id` | Primary identifier |
| `parent_region_id` | Parent region apabila memiliki hierarki |
| `region_name` | Nama wilayah |
| `region_code` | Kode wilayah apabila tersedia |
| `region_type` | Jenis wilayah |
| `description` | Penjelasan wilayah |
| `is_active` | Status penggunaan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Nilai `region_type` yang direncanakan:

- `continent`
- `subregion`
- `economic_region`
- `geographic_area`
- `other`

Wilayah geografis dapat memiliki hubungan hierarkis melalui `parent_region_id`.

Namun, pengelompokan ekonomi atau organisasi antarnegara tidak selalu membentuk hierarki geografis. Hubungan seperti itu dikelola melalui tabel keanggotaan.

**Table: `geographic_region_country_memberships`**

Menghubungkan negara dengan wilayah geografis.

Atribut utama:

| Field | Description |
|---|---|
| `membership_id` | Primary identifier |
| `region_id` | FK → `geographic_regions.region_id` |
| `country_id` | FK → `countries.country_id` |
| `membership_type` | Jenis keanggotaan |
| `valid_from` | Awal periode berlaku |
| `valid_to` | Akhir periode berlaku |

Relasi ini mendukung satu negara berada dalam beberapa kelompok wilayah apabila memang relevan.

**Seven Continents Coverage**

Global Explorer dirancang untuk menyediakan representasi tujuh benua:

1. Asia
2. Africa
3. Europe
4. North America
5. South America
6. Oceania
7. Antarctica

Antarctica direpresentasikan sebagai wilayah geografis khusus, bukan sebagai negara atau pasar mobil penumpang biasa.

Antarctica dapat digunakan untuk konteks transportasi dan kendaraan ekspedisi. Sistem tidak boleh otomatis menjadikannya market kendaraan umum.

### 7.3.3. Administrative Areas

**Table: `administrative_areas`**

Menyimpan pembagian administratif di dalam suatu negara apabila data tersebut dibutuhkan.

Contohnya:

- State.
- Province.
- Region.
- Regency.
- City.
- District.

Atribut utama:

| Field | Description |
|---|---|
| `administrative_area_id` | Primary identifier |
| `country_id` | FK → `countries.country_id` |
| `parent_area_id` | Parent administrative area |
| `area_name` | Nama wilayah administratif |
| `area_code` | Kode wilayah apabila tersedia |
| `area_type` | Jenis pembagian administratif |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Tidak semua negara harus memiliki tingkat pembagian administratif yang sama. Struktur ini harus fleksibel mengikuti sistem administratif masing-masing negara.

### 7.3.4. Geographic Locations

**Table: `geographic_locations`**

Menyimpan referensi lokasi yang dapat digunakan oleh fasilitas, kantor pusat, sirkuit, dan informasi geografis lainnya.

Atribut utama:

| Field | Description |
|---|---|
| `geographic_location_id` | Primary identifier |
| `country_id` | FK → `countries.country_id`, nullable |
| `region_id` | FK → `geographic_regions.region_id`, nullable |
| `administrative_area_id` | FK → `administrative_areas.administrative_area_id`, nullable |
| `location_name` | Nama lokasi |
| `locality` | Kota atau area lokal |
| `address` | Alamat apabila tersedia |
| `latitude` | Koordinat lintang |
| `longitude` | Koordinat bujur |
| `coordinate_precision` | Tingkat ketelitian koordinat |
| `location_status` | Status verifikasi lokasi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Location dapat memiliki referensi negara atau wilayah geografis. Untuk lokasi di suatu negara, `country_id` menjadi referensi utama. Untuk lokasi khusus seperti fasilitas penelitian di Antarctica, referensi wilayah dapat digunakan tanpa memaksakan country record.

`latitude` dan `longitude` disimpan secara terpisah dengan tipe numerik yang memiliki presisi memadai.

Aturan koordinat:

- Latitude berada di antara -90 sampai 90.
- Longitude berada di antara -180 sampai 180.
- Koordinat yang tidak diketahui tidak boleh dibuat berdasarkan perkiraan tanpa label.
- Lokasi yang hanya diketahui sampai tingkat kota tidak boleh ditampilkan seolah-olah memiliki koordinat gedung yang akurat.

Nilai `coordinate_precision` dapat mencakup:

- `site`
- `building`
- `street`
- `locality`
- `administrative_area`
- `country_centroid`
- `approximate`
- `unknown`

**Table: `geographic_location_evidence`**

Menghubungkan informasi lokasi dengan bukti sumber dari Section 05.

Atribut utama:

| Field | Description |
|---|---|
| `location_evidence_id` | Primary identifier |
| `geographic_location_id` | FK → `geographic_locations.geographic_location_id` |
| `source_evidence_id` | FK → `source_evidence.source_evidence_id` |
| `evidence_role` | Peran bukti lokasi |
| `created_at` | Waktu pencatatan |

Evidence dapat mendukung alamat, koordinat, negara, atau tingkat akurasi suatu lokasi.

---

## 7.4. Brand Origin & Manufacturer Geography

### 7.4.1. Brand Origin Records

**Table: `brand_origin_records`**

Menyimpan informasi negara asal merek otomotif.

Entitas ini mengacu pada `brands` dari Section 03 dan `countries` sebagai geographic reference.

Atribut utama:

| Field | Description |
|---|---|
| `brand_origin_id` | Primary identifier |
| `brand_id` | FK → `brands.brand_id` |
| `country_id` | FK → `countries.country_id` |
| `origin_basis` | Dasar penentuan negara asal |
| `valid_from` | Awal konteks historis |
| `valid_to` | Akhir konteks historis apabila relevan |
| `is_primary` | Penanda asal utama |
| `origin_description` | Penjelasan tambahan |
| `verification_status` | Status verifikasi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

`origin_basis` dapat mencakup:

- `founded_in`
- `established_in`
- `originated_in`
- `historical_origin`
- `other`

Sistem tidak boleh menyamakan negara asal merek dengan lokasi kantor pusat perusahaan yang saat ini memilikinya.

Contohnya, suatu merek dapat tetap memiliki asal historis yang sama meskipun kepemilikan perusahaan atau lokasi kantor pusatnya berubah.

**Table: `brand_origin_evidence`**

Menghubungkan catatan asal merek dengan satu atau lebih `source_evidence`.

Atribut utama:

- `brand_origin_evidence_id`
- `brand_origin_id`
- `source_evidence_id`
- `evidence_role`

### 7.4.2. Facility Types

**Table: `facility_types`**

Menyediakan daftar jenis fasilitas otomotif yang digunakan oleh perusahaan dan merek.

Atribut utama:

| Field | Description |
|---|---|
| `facility_type_id` | Primary identifier |
| `type_code` | Kode jenis fasilitas |
| `type_name` | Nama fasilitas |
| `description` | Penjelasan |
| `is_active` | Status penggunaan |

Kategori awal:

- `global_headquarters`
- `regional_headquarters`
- `corporate_office`
- `manufacturing_plant`
- `assembly_plant`
- `research_development_center`
- `design_center`
- `engineering_center`
- `testing_facility`
- `technical_center`
- `other`

### 7.4.3. Automotive Facilities

**Table: `automotive_facilities`**

Menyimpan lokasi fasilitas yang berkaitan dengan kegiatan industri otomotif.

Entitas ini dapat mewakili fasilitas milik atau dioperasikan oleh produsen, termasuk pabrik dan pusat penelitian.

Atribut utama:

| Field | Description |
|---|---|
| `facility_id` | Primary identifier |
| `facility_name` | Nama fasilitas |
| `facility_type_id` | FK → `facility_types.facility_type_id` |
| `operator_manufacturer_id` | FK → `manufacturers.manufacturer_id`, nullable |
| `operator_name_snapshot` | Nama operator apabila identitas kanonis belum tersedia |
| `geographic_location_id` | FK → `geographic_locations.geographic_location_id` |
| `operating_status` | Status operasional |
| `opened_at` | Waktu mulai beroperasi |
| `closed_at` | Waktu berhenti beroperasi |
| `facility_description` | Deskripsi fasilitas |
| `verification_status` | Status verifikasi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Status fasilitas dapat mencakup:

- `planned`
- `under_construction`
- `operational`
- `temporarily_closed`
- `permanently_closed`
- `unknown`

`operator_manufacturer_id` boleh kosong apabila operator belum dapat dipetakan ke entitas produsen kanonis. Nama operator yang diketahui dapat tetap dicatat tanpa membuat identitas perusahaan baru secara otomatis.

### 7.4.4. Facility–Brand Relationships

**Table: `facility_brand_relationships`**

Menghubungkan fasilitas dengan merek yang memiliki hubungan kegiatan di lokasi tersebut.

Atribut utama:

| Field | Description |
|---|---|
| `facility_brand_relationship_id` | Primary identifier |
| `facility_id` | FK → `automotive_facilities.facility_id` |
| `brand_id` | FK → `brands.brand_id` |
| `activity_type` | Jenis kegiatan |
| `valid_from` | Awal periode kegiatan |
| `valid_to` | Akhir periode kegiatan |
| `relationship_description` | Penjelasan hubungan |

`activity_type` dapat mencakup:

- `manufacturing`
- `assembly`
- `research_development`
- `vehicle_design`
- `engineering`
- `testing`
- `technical_support`
- `other`

Satu fasilitas dapat menangani beberapa merek, sedangkan satu merek dapat memiliki hubungan dengan beberapa fasilitas.

Dengan struktur ini, TORQMETRA dapat menampilkan hubungan merek dengan lokasi produksi dan penelitian tanpa membuat atribut lokasi tunggal pada tabel `brands`.

### 7.4.5. Facility Evidence

**Table: `facility_evidence`**

Menghubungkan fasilitas dengan sumber bukti.

Atribut utama:

- `facility_evidence_id`
- `facility_id`
- `source_evidence_id`
- `evidence_role`

Bukti dapat mendukung identitas fasilitas, lokasi, jenis kegiatan, operator, maupun periode operasional.

---

## 7.5. Automotive Market Presence

Bagian ini menghubungkan merek dan kendaraan dengan wilayah pemasarannya.

### 7.5.1. Existing Market Structure

Section 07 menggunakan kembali struktur market dari Section 03:

- `markets`
- `market_countries`
- `vehicle_market_offerings`

Tidak dibuat tabel market baru untuk Global Explorer.

Perbedaan tanggung jawab:

- `markets` menyimpan identitas market.
- `market_countries` menunjukkan negara yang termasuk dalam market.
- `vehicle_market_offerings` menunjukkan ketersediaan model, varian, atau konfigurasi kendaraan pada market tertentu.

### 7.5.2. Brand Market Presences

**Table: `brand_market_presences`**

Mencatat kehadiran merek di suatu market secara historis maupun saat ini.

Atribut utama:

| Field | Description |
|---|---|
| `brand_market_presence_id` | Primary identifier |
| `brand_id` | FK → `brands.brand_id` |
| `market_id` | FK → `markets.market_id` |
| `presence_type` | Jenis kehadiran |
| `presence_status` | Status kehadiran |
| `valid_from` | Awal kehadiran |
| `valid_to` | Akhir kehadiran |
| `presence_notes` | Catatan tambahan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Jenis kehadiran dapat mencakup:

- `official_sales`
- `official_distribution`
- `authorized_import`
- `historical_presence`
- `other`

Status kehadiran dapat mencakup:

- `active`
- `inactive`
- `discontinued`
- `unknown`

Kehadiran merek di suatu negara tidak otomatis berarti seluruh model kendaraan dari merek tersebut dipasarkan di negara tersebut.

Ketersediaan model tetap mengacu pada `vehicle_market_offerings` dari Section 03.

**Table: `brand_market_presence_evidence`**

Menghubungkan catatan kehadiran merek dengan bukti sumber.

Atribut utama:

- `brand_market_presence_evidence_id`
- `brand_market_presence_id`
- `source_evidence_id`
- `evidence_role`

### 7.5.3. Market Information Boundary

Global Explorer dapat menampilkan informasi pasar berdasarkan data yang tersedia, tetapi tidak mengambil alih pengelolaan spesifikasi kendaraan atau data komersial secara keseluruhan.

Informasi seperti:

- Model yang tersedia di Indonesia.
- Varian yang dipasarkan di suatu negara.
- Perbedaan spesifikasi antar-market.
- Tahun mulai dan berakhirnya pemasaran kendaraan.

Tetap mengacu pada struktur Automotive Encyclopedia.

Statistik penjualan dan produksi industri dikelola secara terpisah melalui struktur Industry Statistics.

---

## 7.6. Automotive History & Industry Context

### 7.6.1. Automotive History Events

**Table: `automotive_history_events`**

Menyimpan peristiwa dan perkembangan penting dalam sejarah industri otomotif.

Contoh jenis informasi:

- Pendirian perusahaan atau merek.
- Peluncuran teknologi otomotif.
- Pembukaan fasilitas produksi.
- Perkembangan industri kendaraan listrik.
- Perubahan besar dalam industri otomotif suatu negara.
- Peristiwa motorsport yang relevan.
- Penutupan atau perpindahan fasilitas penting.

Atribut utama:

| Field | Description |
|---|---|
| `history_event_id` | Primary identifier |
| `event_type` | Jenis peristiwa |
| `event_title` | Judul peristiwa |
| `event_description` | Penjelasan peristiwa |
| `event_date_start` | Tanggal awal |
| `event_date_end` | Tanggal akhir apabila relevan |
| `date_precision` | Tingkat kepastian tanggal |
| `geographic_location_id` | FK → `geographic_locations.geographic_location_id`, nullable |
| `historical_significance` | Tingkat atau konteks kepentingan |
| `publication_status` | Status publikasi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

`date_precision` dapat mencakup:

- `exact_date`
- `month`
- `year`
- `estimated_period`
- `unknown`

Informasi historis harus tetap menyimpan ketidakpastian tanggal jika sumber tidak menyediakan tanggal yang tepat.

### 7.6.2. History Event Relationships

Satu peristiwa sejarah dapat berkaitan dengan banyak entitas.

Untuk menghindari penggunaan satu target ID yang bersifat polymorphic, hubungan dikelola dengan tabel relasi bertipe:

- `history_event_countries`
- `history_event_brands`
- `history_event_manufacturers`
- `history_event_facilities`
- `history_event_circuits`

Setiap tabel memiliki:

- Primary identifier.
- `history_event_id`.
- Foreign key sesuai jenis entitas.
- `relationship_role`.
- `relationship_description` apabila diperlukan.

Contohnya, pembukaan suatu pabrik dapat dihubungkan dengan:

- Negara tempat pabrik berada.
- Produsen yang mengoperasikannya.
- Merek yang diproduksi di lokasi tersebut.
- Fasilitas yang bersangkutan.

### 7.6.3. History Evidence

**Table: `automotive_history_event_evidence`**

Menghubungkan peristiwa sejarah dengan `source_evidence` dari Section 05.

Setiap informasi historis yang dipublikasikan harus memiliki sumber pendukung yang sesuai.

---

## 7.7. Automotive Industry Statistics

TORQMETRA dapat menyajikan statistik industri otomotif untuk membantu pengguna memahami perkembangan industri antarnegara, market, dan periode waktu.

Contoh statistik:

- Produksi kendaraan berdasarkan negara.
- Penjualan kendaraan berdasarkan market.
- Registrasi kendaraan baru.
- Pangsa pasar kendaraan listrik.
- Jumlah kendaraan berdasarkan kategori.
- Statistik produksi atau penjualan suatu merek.
- Perubahan angka industri dari tahun ke tahun.

Statistik harus mempunyai definisi, satuan, periode, dan konteks pengukuran yang jelas.

### 7.7.1. Industry Metric Definitions

**Table: `industry_metric_definitions`**

Menyimpan definisi metrik yang digunakan dalam statistik industri.

Atribut utama:

| Field | Description |
|---|---|
| `metric_definition_id` | Primary identifier |
| `metric_code` | Kode unik metrik |
| `metric_name` | Nama metrik |
| `metric_description` | Definisi dan cakupan |
| `default_unit_id` | FK → `measurement_units.unit_id` dari Section 04 |
| `aggregation_method` | Metode penghitungan atau agregasi |
| `metric_notes` | Catatan tambahan |
| `is_active` | Status metrik |

Contoh metrik:

- `vehicle_production_units`
- `vehicle_sales_units`
- `vehicle_registration_units`
- `ev_market_share`
- `automotive_export_units`
- `automotive_import_units`

Definisi setiap metrik harus menjelaskan apa yang dihitung. Sebagai contoh, angka penjualan tidak boleh otomatis dianggap sama dengan produksi atau registrasi kendaraan.

### 7.7.2. Industry Statistics

**Table: `industry_statistics`**

Menyimpan nilai statistik berdasarkan metrik dan ruang lingkup yang ditentukan.

Atribut utama:

| Field | Description |
|---|---|
| `industry_statistic_id` | Primary identifier |
| `metric_definition_id` | FK → `industry_metric_definitions.metric_definition_id` |
| `country_id` | FK → `countries.country_id`, nullable |
| `market_id` | FK → `markets.market_id`, nullable |
| `region_id` | FK → `geographic_regions.region_id`, nullable |
| `brand_id` | FK → `brands.brand_id`, nullable |
| `manufacturer_id` | FK → `manufacturers.manufacturer_id`, nullable |
| `period_type` | Jenis periode statistik |
| `period_start` | Awal periode |
| `period_end` | Akhir periode |
| `statistic_value` | Nilai statistik |
| `unit_id` | FK → `measurement_units.unit_id` |
| `calculation_method` | Metode penghitungan |
| `statistic_status` | Status data |
| `notes` | Catatan konteks |
| `created_at` | Waktu pencatatan |
| `updated_at` | Waktu pembaruan |

Ruang lingkup statistik ditentukan berdasarkan satu target:

- Global.
- Country.
- Market.
- Geographic region.
- Brand.
- Manufacturer.

Untuk `industry_statistics`, hanya satu target ruang lingkup yang boleh digunakan dalam satu record. Statistik global dapat menggunakan ruang lingkup global tanpa mengisi foreign key negara, market, wilayah, merek, atau produsen.

Aturan ini harus diterapkan melalui database constraint dan validasi backend.

`period_type` dapat mencakup:

- `annual`
- `quarterly`
- `monthly`
- `custom_period`

### 7.7.3. Industry Statistic Evidence

**Table: `industry_statistic_evidence`**

Menghubungkan statistik dengan satu atau lebih bukti sumber.

Atribut utama:

- `industry_statistic_evidence_id`
- `industry_statistic_id`
- `source_evidence_id`
- `evidence_role`

Sumber harus mendukung angka, periode, definisi, serta ruang lingkup statistik yang ditampilkan.

### 7.7.4. Statistical Integrity Rules

Statistik tidak boleh ditampilkan tanpa konteks pengukuran.

Aturannya:

1. Definisi metrik harus jelas.
2. Satuan harus dinyatakan secara eksplisit.
3. Periode pengukuran harus tersedia.
4. Ruang lingkup geografis harus diketahui.
5. Sumber dan metode pengukuran harus dapat ditelusuri.
6. Estimasi harus dibedakan dari angka resmi atau hasil pengukuran.
7. Nilai dari dua sumber tidak boleh digabungkan apabila definisinya berbeda tanpa penyesuaian yang dijelaskan.

Statistik turunan seperti persentase pertumbuhan dapat dihitung melalui proses yang terdokumentasi. Nilai asli dan metode perhitungan tetap harus dapat ditelusuri.

---

## 7.8. Racing Circuits & Motorsport Locations

Global Explorer mendukung informasi geografis tentang sirkuit dan lokasi motorsport yang relevan dengan dunia otomotif.

Data geografis dan identitas sirkuit dikelola pada Section 07, sedangkan parameter teknis simulasi akan dikelola pada Section 09.

### 7.8.1. Racing Circuits

**Table: `racing_circuits`**

Menyimpan identitas dasar sirkuit balap.

Atribut utama:

| Field | Description |
|---|---|
| `racing_circuit_id` | Primary identifier |
| `circuit_name` | Nama sirkuit |
| `official_name` | Nama resmi apabila tersedia |
| `circuit_type` | Jenis sirkuit |
| `geographic_location_id` | FK → `geographic_locations.geographic_location_id` |
| `opened_at` | Tanggal pembukaan |
| `closed_at` | Tanggal penutupan jika sudah tidak beroperasi |
| `operating_status` | Status sirkuit |
| `circuit_description` | Deskripsi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Jenis sirkuit dapat mencakup:

- `permanent_circuit`
- `street_circuit`
- `temporary_circuit`
- `drag_strip`
- `rally_location`
- `other_motorsport_venue`

Tidak semua lokasi motorsport harus diperlakukan sebagai sirkuit permanen.

### 7.8.2. Circuit Layouts

**Table: `circuit_layouts`**

Satu sirkuit dapat memiliki beberapa konfigurasi lintasan.

Contohnya:

- Full circuit.
- Short circuit.
- Grand Prix layout.
- National layout.
- Alternative layout.

Atribut utama:

| Field | Description |
|---|---|
| `circuit_layout_id` | Primary identifier |
| `racing_circuit_id` | FK → `racing_circuits.racing_circuit_id` |
| `layout_name` | Nama konfigurasi lintasan |
| `track_length_meters` | Panjang lintasan |
| `corner_count` | Jumlah tikungan apabila tersedia |
| `track_direction` | Arah lintasan |
| `surface_type` | Jenis permukaan |
| `layout_description` | Deskripsi layout |
| `valid_from` | Awal penggunaan layout |
| `valid_to` | Akhir penggunaan layout |
| `layout_status` | Status layout |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Panjang lintasan harus disimpan dengan satuan yang jelas. Informasi layout historis tidak boleh ditimpa ketika konfigurasi sirkuit berubah.

### 7.8.3. Circuit Evidence

**Table: `racing_circuit_evidence`**

Menghubungkan identitas sirkuit dan informasi lokasi dengan `source_evidence`.

Atribut utama:

- `circuit_evidence_id`
- `racing_circuit_id`
- `source_evidence_id`
- `evidence_role`

Jika sumber mendokumentasikan konfigurasi lintasan tertentu, referensinya juga harus dapat dibedakan dari informasi identitas sirkuit secara umum.

### 7.8.4. Simulator Integration Boundary

Section 07 menyimpan:

- Identitas sirkuit.
- Lokasi geografis.
- Informasi dasar sirkuit.
- Konfigurasi layout.
- Riwayat perubahan yang relevan.

Section 09 nantinya mengelola:

- Simulation track profile.
- Parameter lintasan untuk perhitungan fisika.
- Surface characteristics.
- Elevation dan karakteristik teknis yang diperlukan.
- Racing simulation configuration.
- Model perhitungan dan versi data simulasi.

Simulator dapat menggunakan `racing_circuit_id` dan `circuit_layout_id` sebagai referensi tanpa menduplikasi identitas sirkuit.

---

## 7.9. Data Provenance, Verification & Publication

Seluruh informasi geografis mengikuti prinsip provenance dan verifikasi pada Section 05.

Jenis data yang perlu memiliki referensi bukti antara lain:

- Negara asal merek.
- Lokasi kantor pusat.
- Lokasi fasilitas penelitian dan pengembangan.
- Lokasi produksi dan perakitan.
- Status kehadiran merek di suatu market.
- Informasi sejarah industri.
- Statistik industri.
- Lokasi dan karakteristik sirkuit.

Sistem menggunakan `source_evidence` dari Section 05, bukan membuat sistem sumber baru khusus Global Explorer.

Untuk menjaga integritas relasi, tabel penghubung evidence menggunakan foreign key bertipe sesuai entitasnya, seperti:

- `brand_origin_evidence`
- `geographic_location_evidence`
- `facility_evidence`
- `brand_market_presence_evidence`
- `automotive_history_event_evidence`
- `industry_statistic_evidence`
- `racing_circuit_evidence`

Setiap data harus membedakan:

- `verified`
- `unverified`
- `conflicting`
- `estimated`
- `unknown`

Status tersebut mengikuti aturan verifikasi pada Section 05 dan tidak boleh dianggap sebagai pengganti status ketersediaan data.

**Publication Rules**

Data geografis yang belum memiliki koordinat akurat tetap dapat ditampilkan dalam bentuk informasi negara, wilayah, atau lokasi umum apabila didukung sumber.

Sistem tidak boleh membuat pin lokasi yang terlihat presisi apabila sumber hanya memberikan informasi sampai tingkat negara atau kota.

Informasi dengan konflik sumber harus mengikuti proses review sebelum dipublikasikan sebagai informasi terverifikasi.

---

## 7.10. Main Entity Relationships

Hubungan utama antarentitas Section 07:

| Parent Entity | Relationship | Child Entity |
|---|---|---|
| `geographic_regions` | One-to-many | `geographic_regions` |
| `geographic_regions` | Many-to-many | `countries` |
| `countries` | One-to-many | `administrative_areas` |
| `countries` | One-to-many | `geographic_locations` |
| `geographic_regions` | One-to-many | `geographic_locations` |
| `geographic_locations` | One-to-many | `automotive_facilities` |
| `brands` | One-to-many | `brand_origin_records` |
| `countries` | One-to-many | `brand_origin_records` |
| `facility_types` | One-to-many | `automotive_facilities` |
| `manufacturers` | One-to-many | `automotive_facilities` |
| `automotive_facilities` | Many-to-many | `brands` |
| `brands` | Many-to-many | `markets` |
| `automotive_history_events` | Many-to-many | Related automotive entities |
| `industry_metric_definitions` | One-to-many | `industry_statistics` |
| `countries`, `markets`, `regions`, `brands`, or `manufacturers` | One-to-many | `industry_statistics` according to scope |
| `geographic_locations` | One-to-many | `racing_circuits` |
| `racing_circuits` | One-to-many | `circuit_layouts` |

Hubungan ke domain sebelumnya:

| Existing Domain | Data Used by Section 07 |
|---|---|
| Section 02 — Identity & Access | User identity and authorization for administrative operations |
| Section 03 — Automotive Catalog | `brands`, `manufacturers`, `markets`, `market_countries`, `vehicle_market_offerings` |
| Section 04 — Technical Specifications | `measurement_units` |
| Section 05 — Provenance & Verification | `source_evidence`, source documents, verification records |
| Section 06 — Media & 3D Assets | Media assets for relevant geography, historical content, or circuit illustrations |
| Section 09 — Simulator | `racing_circuits` and `circuit_layouts` as circuit references |

---

## 7.11. Data Integrity & Business Rules

### 7.11.1. Geographic Identity

- Negara memiliki internal UUID dan kode eksternal jika tersedia.
- Nama negara atau wilayah bukan satu-satunya identifier.
- Kode ISO mengikuti aturan dan referensi ISO yang relevan.
- Penggantian nama negara atau wilayah tidak boleh menghapus catatan historis.
- Satu wilayah dapat memiliki beberapa hubungan geografis atau ekonomi sesuai konteksnya.

### 7.11.2. Location Accuracy

- Latitude dan longitude harus berada dalam rentang yang valid.
- Koordinat harus memiliki tingkat ketelitian.
- Lokasi yang belum diketahui tidak boleh diberi koordinat fiktif.
- Country centroid tidak boleh dianggap sebagai alamat fasilitas.
- Perubahan lokasi fasilitas harus mempertahankan riwayat yang relevan.

### 7.11.3. Brand & Manufacturer Geography

- Brand Origin tidak sama dengan Manufacturer Headquarters.
- Brand Origin tidak otomatis berubah ketika perusahaan pemilik merek berubah.
- Headquarters tidak boleh diasumsikan sebagai lokasi produksi.
- Research & Development Center tidak boleh dikategorikan sebagai Manufacturing Plant hanya karena dimiliki produsen yang sama.
- Satu fasilitas dapat dikaitkan dengan beberapa merek.
- Satu merek dapat terhubung dengan beberapa fasilitas.
- Perubahan operasional fasilitas harus mempertahankan periode historis.

### 7.11.4. Market Accuracy

- Brand Market Presence berbeda dengan Vehicle Market Offering.
- Keberadaan merek tidak membuktikan seluruh modelnya tersedia di negara tersebut.
- Market dari Section 03 tetap menjadi referensi utama.
- Market availability harus memiliki konteks waktu jika informasi historis tersedia.

### 7.11.5. Industry Statistics

- Setiap metrik mempunyai definisi.
- Setiap nilai statistik mempunyai periode.
- Setiap nilai mempunyai unit.
- Setiap nilai memiliki cakupan geografis atau organisasi.
- Satu record hanya boleh memiliki satu scope target, kecuali scope global yang tidak memerlukan foreign key target.
- Statistik yang tidak dapat dibandingkan tidak boleh digabungkan begitu saja.
- Data historis tidak boleh hilang karena pembaruan angka terbaru.

### 7.11.6. Racing Circuits

- Satu sirkuit dapat memiliki beberapa layout.
- Setiap layout mengacu pada satu sirkuit.
- Panjang lintasan harus memiliki satuan yang jelas.
- Perubahan layout tidak boleh menimpa informasi layout historis.
- Parameter fisika simulator bukan tanggung jawab utama Section 07.

### 7.11.7. Evidence & Verification

- Setiap informasi penting harus dapat ditelusuri ke sumber.
- Informasi yang belum diverifikasi harus memiliki status yang jelas.
- Konflik informasi harus dikelola melalui workflow Section 05.
- Data yang berubah harus mempertahankan riwayat revisi sesuai kebutuhannya.
- Hak penggunaan media dan dokumen mengikuti aturan Section 06.

---

## 7.12. Indexing & Performance Considerations

Karena Global Explorer akan menampilkan data dengan cakupan geografis luas, struktur database harus mendukung pencarian dan penyaringan secara efisien.

Index yang direncanakan:

| Table | Suggested Index |
|---|---|
| `countries` | Unique index on ISO codes |
| `geographic_regions` | `parent_region_id`, `region_type` |
| `geographic_region_country_memberships` | Composite index on `region_id`, `country_id` |
| `administrative_areas` | `country_id`, `parent_area_id` |
| `geographic_locations` | `country_id`, `region_id`, `administrative_area_id` |
| `brand_origin_records` | `brand_id`, `country_id` |
| `automotive_facilities` | `facility_type_id`, `operator_manufacturer_id`, `geographic_location_id` |
| `facility_brand_relationships` | `facility_id`, `brand_id`, `activity_type` |
| `brand_market_presences` | `brand_id`, `market_id`, `presence_status` |
| `automotive_history_events` | `event_type`, `event_date_start`, `publication_status` |
| `industry_statistics` | Metric, scope identifiers, and reporting period |
| `racing_circuits` | `geographic_location_id`, `operating_status` |
| `circuit_layouts` | `racing_circuit_id`, `layout_status` |

Untuk koordinat, dukungan pencarian geografis dapat dimulai dengan kemampuan database PostgreSQL dan indeks yang sesuai dengan kebutuhan awal.

Penggunaan PostGIS atau kemampuan geospatial tambahan dapat dievaluasi pada tahap pengembangan lanjutan apabila kebutuhan pencarian jarak, area, radius, atau geometri lintasan memang membutuhkannya. Ekstensi tersebut bukan prasyarat awal Section 07.

Map renderer, globe visualization, map tiles, geocoding, dan layanan peta eksternal tidak menjadi sumber data utama. Layanan tersebut diakses melalui adapter dan harus memperhatikan lisensi serta pembatasan penggunaan.

Frontend dan backend dapat mengoptimalkan:

- Marker clustering.
- Pagination.
- Filter berdasarkan negara dan wilayah.
- Lazy loading informasi.
- Level of detail.
- Caching untuk data geografis yang relatif stabil.

---

## 7.13. Example Data Scenarios

### Scenario A — Menjelajahi Industri Otomotif Indonesia

Pengguna memilih Indonesia pada Global Explorer.

Backend dapat menggabungkan:

1. Country data dari `countries`.
2. Wilayah geografis dari `geographic_regions`.
3. Merek yang memiliki kehadiran di Indonesia dari `brand_market_presences`.
4. Kendaraan yang dipasarkan melalui `vehicle_market_offerings`.
5. Fasilitas otomotif dari `automotive_facilities`.
6. Sejarah industri dari `automotive_history_events`.
7. Statistik industri dari `industry_statistics`.
8. Sumber pendukung dari Section 05.

Dengan struktur ini, halaman Indonesia dapat membangun informasi berdasarkan hubungan data yang sudah tersedia.

### Scenario B — Menelusuri Asal dan Perkembangan Sebuah Merek

Pengguna memilih satu merek otomotif.

Sistem mengambil:

- Brand Origin dari `brand_origin_records`.
- Informasi kantor pusat melalui fasilitas bertipe headquarters.
- Fasilitas penelitian dan pengembangan.
- Hubungan fasilitas dengan merek.
- Market presence dari `brand_market_presences`.
- Sejarah merek dari `automotive_history_events`.

Pengguna dapat melihat perbedaan antara asal historis merek dan lokasi operasionalnya saat ini.

### Scenario C — Menelusuri Lokasi Produksi

Pengguna membuka salah satu negara dan memilih kategori Manufacturing.

Sistem mengambil fasilitas dengan `facility_type` terkait produksi, kemudian menampilkan:

- Nama pabrik.
- Negara dan kota.
- Operator fasilitas apabila diketahui.
- Merek yang memiliki kegiatan produksi di sana.
- Status operasional.
- Periode kegiatan.
- Sumber pendukung.

Jika satu pabrik memproduksi beberapa merek, sistem menampilkan semua hubungan yang sudah diverifikasi.

### Scenario D — Menjelajahi Sirkuit Balap

Pengguna membuka suatu sirkuit melalui Global Explorer.

Sistem menampilkan:

- Identitas dan lokasi sirkuit.
- Negara dan informasi geografis.
- Jenis sirkuit.
- Layout yang tersedia.
- Panjang dan karakteristik dasar layout.
- Informasi historis yang relevan.

Apabila simulator mendukung sirkuit tersebut, pengguna dapat diarahkan ke fitur Simulator yang memakai `racing_circuit_id` dan `circuit_layout_id` yang sama.

### Scenario E — Membandingkan Statistik Industri

Pengguna memilih statistik produksi kendaraan berdasarkan beberapa negara.

Sistem membandingkan data berdasarkan:

- Definisi metrik yang sama.
- Unit pengukuran yang konsisten.
- Periode yang sebanding.
- Sumber dan metode pengumpulan yang jelas.

Jika sumber menggunakan definisi atau metode berbeda, sistem harus memberi penjelasan dan tidak menampilkan angka seolah-olah sepenuhnya sebanding.

---

## 7.14. Data Lifecycle & Maintenance

Data geografis memiliki siklus pengelolaan yang berbeda berdasarkan jenis entitasnya.

| Data Type | Lifecycle |
|---|---|
| Countries | Retain as shared geographic reference |
| Geographic Regions | Update membership and hierarchy when needed |
| Administrative Areas | Preserve historical records where relevant |
| Geographic Locations | Update location and coordinate verification |
| Brand Origins | Preserve historical origin records |
| Automotive Facilities | Update operational status and historical periods |
| Market Presence | Update active or discontinued presence |
| History Events | Preserve published historical records |
| Industry Statistics | Append new reporting periods and retain previous values |
| Racing Circuits | Preserve circuit identity and historical layouts |

Penghapusan data tidak boleh menghilangkan relasi atau bukti yang masih dibutuhkan oleh domain lain.

Jika fasilitas berhenti beroperasi, statusnya diperbarui menjadi `permanently_closed` dan informasi historis tetap tersedia.

Jika sirkuit berganti layout, layout lama dipertahankan selama memiliki nilai historis atau kebutuhan simulator.

---

## 7.15. Open Decisions & Future Refinement

Hal-hal berikut dapat ditentukan lebih lanjut ketika implementasi Global Explorer mulai dikerjakan:

1. **Geographic Data Coverage:** Seberapa detail data administratif setiap negara akan dikembangkan.
2. **Geospatial Capability:** Apakah kemampuan PostgreSQL dasar sudah cukup atau perlu PostGIS pada fase berikutnya.
3. **Map Provider:** Pemilihan sumber map tiles, geocoding, dan globe rendering berdasarkan biaya, lisensi, serta kebutuhan.
4. **Industry Statistics Coverage:** Prioritas metrik dan sumber statistik yang akan dikumpulkan terlebih dahulu.
5. **Historical Data Depth:** Seberapa jauh sejarah otomotif akan ditampilkan pada versi awal.
6. **Facility Detail Level:** Apakah informasi fasilitas cukup pada tingkat kota atau membutuhkan koordinat lokasi yang lebih presisi.
7. **Motorsport Data Expansion:** Pengembangan informasi venue, layout, dan hubungan dengan event atau kompetisi.
8. **Geographic Update Frequency:** Frekuensi pemeriksaan ulang informasi lokasi, status fasilitas, dan market presence.

Keputusan tersebut tidak mengubah prinsip utama Section 07, yaitu penggunaan identitas geografis yang konsisten, hubungan entitas yang jelas, data historis yang terjaga, dan informasi yang dapat ditelusuri ke sumbernya.

---

## 7.16. Final Design Decisions

Keputusan utama Section 07:

1. Global Explorer menggunakan satu referensi negara bersama melalui `countries`, tanpa membuat tabel negara duplikat.
2. Tujuh benua direpresentasikan melalui `geographic_regions`, termasuk Antarctica sebagai wilayah khusus.
3. Negara, wilayah geografis, wilayah administratif, dan lokasi spesifik memiliki fungsi yang berbeda.
4. Brand Origin, Headquarters, R&D, Manufacturing, Assembly, dan Market Presence tidak boleh disamakan.
5. Fasilitas otomotif disimpan melalui `automotive_facilities` dan dihubungkan ke merek melalui `facility_brand_relationships`.
6. Struktur `markets` dan `vehicle_market_offerings` dari Section 03 digunakan kembali.
7. Kejadian dan perkembangan industri dikelola melalui `automotive_history_events`.
8. Statistik industri harus memiliki metrik, satuan, periode, scope, dan sumber.
9. Identitas sirkuit serta layout dasar dikelola di Section 07, sedangkan parameter teknis simulasi tetap dikelola di Section 09.
10. Seluruh data geografis yang penting mengikuti provenance dan verification workflow dari Section 05.
11. Penyimpanan koordinat menggunakan PostgreSQL dengan kemampuan dasar terlebih dahulu; PostGIS tetap sebagai opsi pengembangan, bukan kewajiban.
12. Peta dan globe merupakan media visualisasi, bukan sumber kebenaran utama data geografis.

**Hasil akhir yang diharapkan:** TORQMETRA memiliki fondasi data geografis yang dapat menghubungkan negara, wilayah, merek, produsen, fasilitas industri, market, sejarah, statistik, dan motorsport dalam satu struktur yang konsisten serta dapat dikembangkan secara bertahap.

# DATA_MODEL.md
# 08. AI INTELLIGENCE & KNOWLEDGE DATA MODEL

## 8.1. Tujuan dan Ruang Lingkup

Section ini mendefinisikan struktur data untuk **Automotive AI Intelligence**, yaitu lapisan kecerdasan buatan TORQMETRA yang membantu pengguna menemukan, memahami, dan menganalisis informasi otomotif.

AI dirancang untuk berinteraksi dengan data dan fitur platform melalui beberapa kemampuan utama:

1. **Automotive AI Assistant** — menjawab pertanyaan otomotif menggunakan bahasa alami.
2. **Contextual Automotive Assistance** — memberikan penjelasan berdasarkan kendaraan, komponen, atau halaman yang sedang dibuka pengguna.
3. **Vehicle Image Recognition** — membantu mengidentifikasi merek, model, generasi, dan kemungkinan varian kendaraan dari gambar.
4. **Component Image Recognition** — membantu mengenali atau menjelaskan komponen otomotif berdasarkan gambar.
5. **Automotive Knowledge Retrieval** — menemukan informasi yang relevan dari katalog kendaraan, sumber terpercaya, dokumen, artikel, dan materi pembelajaran.
6. **Source-Grounded Analysis** — menghasilkan penjelasan yang dapat ditelusuri ke data dan sumber pendukung.
7. **AI Conversation Management** — menyimpan percakapan, pesan, konteks, dan riwayat aktivitas sesuai hak akses serta kebijakan retensi.
8. **AI Quality Evaluation** — mengukur kualitas jawaban, ketepatan retrieval, keamanan, dan hasil pengenalan gambar.

Section ini juga mendefinisikan struktur data untuk AI Knowledge Base yang menjadi lapisan indeks dan retrieval bagi informasi otomotif.

## 8.2. Core AI Architecture Principles

### 8.2.1. AI Is Not the Source of Truth

AI bukan database utama dan tidak memiliki kewenangan untuk mengubah data kanonis secara langsung.

Pembagian tanggung jawab:

| Domain | Responsibility |
|---|---|
| Automotive Encyclopedia | Identitas dan spesifikasi kendaraan kanonis |
| Data Sources & Verification | Sumber, bukti, konflik, dan status verifikasi |
| Media Management | File gambar, dokumen, dan media |
| Automotive Learning Center | Artikel, materi pembelajaran, terminologi, dan konten edukasi |
| AI Intelligence | Orkestrasi, retrieval, analisis, dan penyampaian jawaban |
| Race & Performance Simulator | Perhitungan numerik dan hasil simulasi deterministik |

AI dapat mengakses informasi dari domain tersebut sesuai kebutuhan dan permission, tetapi tidak mengambil alih kepemilikan datanya.

### 8.2.2. Source-Grounded Responses

Jawaban AI harus didasarkan pada informasi relevan yang tersedia.

Sistem harus membedakan:

- Fakta dari data kanonis.
- Informasi dari dokumen atau sumber eksternal.
- Penjelasan atau interpretasi AI.
- Estimasi yang memiliki metode dan asumsi.
- Informasi yang belum diketahui atau belum diverifikasi.

AI tidak boleh mengubah informasi yang belum diverifikasi menjadi fakta yang seolah-olah telah dipastikan.

Apabila bukti tidak cukup, sistem harus menyatakan keterbatasan tersebut.

### 8.2.3. Context-Aware AI

AI dapat menerima konteks dari halaman atau aktivitas yang sedang digunakan pengguna.

Contoh:

- Pengguna sedang membuka Toyota GR Supra A90.
- Pengguna memilih konfigurasi mesin tertentu.
- Pengguna sedang melihat komponen turbocharger.
- Pengguna sedang membandingkan dua kendaraan.
- Pengguna sedang melihat hasil Drag Race Simulator.

Konteks tersebut dapat diteruskan ke AI agar pengguna tidak harus menjelaskan ulang seluruh informasi.

Namun, konteks yang dikirim harus dibatasi sesuai kebutuhan dan hak akses pengguna.

### 8.2.4. Provider Independence

Domain AI TORQMETRA tidak boleh bergantung langsung pada format internal satu model atau runtime.

Sistem menggunakan lapisan adapter untuk:

- Mengirim prompt dan konteks.
- Menjalankan inference.
- Menerima model response.
- Menormalisasi output.
- Mengelola timeout dan error.
- Mencatat penggunaan resource.
- Menangani kegagalan model.

**Baseline implementasi mengikuti keputusan TECH_STACK yang telah disetujui:** local AI inference menggunakan Ollama. Model spesifik dan versinya dicatat sebagai konfigurasi/runtime yang dapat dikelola, bukan ditanam secara permanen dalam business logic.

Tidak ada ketergantungan wajib pada paid AI API. Integrasi runtime lain hanya dapat ditambahkan melalui keputusan teknis yang disetujui.

### 8.2.5. Separation of AI and Deterministic Calculation

AI boleh:

- Menjelaskan perbedaan tenaga dan torsi.
- Menafsirkan grafik hasil simulasi.
- Menjelaskan faktor yang memengaruhi akselerasi.
- Membantu memahami hasil perbandingan.
- Menjelaskan asumsi perhitungan.

AI tidak boleh menjadi sumber utama nilai numerik untuk:

- Waktu tempuh.
- Akselerasi.
- Kecepatan.
- Jarak.
- Telemetry.
- Hasil simulasi.
- Perhitungan performa deterministik.

Nilai tersebut harus berasal dari calculation engine yang memiliki input, asumsi, dan versi model yang dapat diuji.

---

## 8.3. AI Runtime & Model Management

Bagian ini menyimpan konfigurasi dan identitas runtime AI yang digunakan TORQMETRA.

### 8.3.1. AI Runtime Providers

**Table: `ai_runtime_providers`**

Mencatat runtime atau provider inference yang dapat digunakan oleh AI Orchestrator.

Atribut utama:

| Field | Description |
|---|---|
| `runtime_provider_id` | Primary identifier |
| `provider_code` | Kode runtime |
| `provider_name` | Nama runtime/provider |
| `runtime_type` | Jenis runtime |
| `connection_mode` | Local atau remote |
| `provider_status` | Status penggunaan |
| `provider_notes` | Catatan konfigurasi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Nilai `runtime_type` dapat mencakup:

- `llm_inference`
- `vision_inference`
- `embedding_inference`
- `other`

Nilai `connection_mode`:

- `local`
- `self_hosted`
- `remote`

Ollama menjadi runtime baseline yang telah disetujui untuk local inference.

Tabel ini menyimpan identitas dan metadata runtime, bukan credential atau secret koneksi.

### 8.3.2. AI Models

**Table: `ai_models`**

Menyimpan identitas model yang tersedia melalui runtime.

Atribut utama:

| Field | Description |
|---|---|
| `ai_model_id` | Primary identifier |
| `runtime_provider_id` | FK → `ai_runtime_providers.runtime_provider_id` |
| `model_code` | Identifier model internal |
| `model_name` | Nama model |
| `model_version` | Versi atau tag model |
| `model_family` | Keluarga model |
| `model_capabilities` | Kemampuan model |
| `supported_modalities` | Modalitas input/output |
| `context_window` | Kapasitas konteks jika diketahui |
| `model_quantization` | Informasi quantization jika tersedia |
| `license_reference` | Referensi lisensi model |
| `model_status` | Status penggunaan |
| `created_at` | Waktu pencatatan |
| `updated_at` | Waktu pembaruan |

`model_capabilities` dapat menunjukkan:

- `text_generation`
- `image_understanding`
- `embedding`
- `classification`
- `other`

Model text generation dan model visual dapat menggunakan model yang berbeda.

Sistem tidak boleh menganggap seluruh model memiliki kemampuan gambar atau embedding apabila kemampuan tersebut tidak tersedia.

### 8.3.3. Model Capability Assignments

**Table: `ai_model_capability_assignments`**

Menghubungkan model dengan fungsi AI yang dapat digunakannya.

Atribut utama:

- `model_capability_assignment_id`
- `ai_model_id`
- `capability_code`
- `is_primary`
- `is_enabled`
- `created_at`

Contoh:

- Model A digunakan untuk text generation.
- Model B digunakan untuk image understanding.
- Model C digunakan untuk embedding.

Satu model dapat mendukung beberapa kemampuan apabila memang tersedia dan telah diuji.

### 8.3.4. Runtime Configuration Rules

Konfigurasi sensitif seperti credential, secret, dan token tidak disimpan dalam tabel model sebagai plain text.

Konfigurasi koneksi dikelola melalui environment dan secret management.

Setiap perubahan model atau runtime harus dapat ditelusuri melalui metadata dan riwayat deployment atau konfigurasi.

Model yang sudah tidak aktif tetap dapat dipertahankan sebagai referensi untuk memahami riwayat eksekusi AI.

---

## 8.4. AI Conversation & Messaging

Bagian ini menyimpan percakapan antara pengguna dan Automotive AI Assistant.

### 8.4.1. AI Conversations

**Table: `ai_conversations`**

Mewakili satu sesi atau rangkaian percakapan AI.

Atribut utama:

| Field | Description |
|---|---|
| `conversation_id` | Primary identifier |
| `user_id` | FK → `users.user_id`, nullable untuk guest |
| `anonymous_session_ref` | Referensi sesi anonim sementara |
| `conversation_title` | Judul percakapan |
| `conversation_status` | Status percakapan |
| `primary_language` | Bahasa utama percakapan |
| `last_message_at` | Waktu pesan terakhir |
| `retention_until` | Batas waktu penyimpanan jika ditentukan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |
| `deleted_at` | Waktu penghapusan apabila menggunakan soft deletion |

Status percakapan:

- `active`
- `archived`
- `deleted`

Aturan guest:

- Guest tidak otomatis dibuat menjadi user permanen.
- Guest conversation dapat menggunakan referensi sesi anonim sementara.
- Percakapan guest mengikuti kebijakan retensi yang lebih terbatas.
- Data percakapan guest tidak boleh dianggap sebagai identitas pengguna terdaftar.
- Pengubahan atau pemindahan percakapan ke akun pengguna memerlukan mekanisme yang aman apabila fitur tersebut disediakan.

### 8.4.2. AI Messages

**Table: `ai_messages`**

Menyimpan setiap pesan dalam percakapan.

Atribut utama:

| Field | Description |
|---|---|
| `message_id` | Primary identifier |
| `conversation_id` | FK → `ai_conversations.conversation_id` |
| `sender_type` | Jenis pengirim |
| `message_role` | Peran pesan |
| `message_content` | Isi pesan |
| `content_format` | Format konten |
| `message_status` | Status pesan |
| `sequence_number` | Urutan pesan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Nilai `sender_type`:

- `user`
- `assistant`
- `system`
- `tool`

Nilai `message_role` dapat mencakup:

- `user_input`
- `assistant_response`
- `tool_result`
- `internal_instruction`

Pesan internal tidak otomatis ditampilkan kepada pengguna.

`content_format` dapat mencakup:

- `plain_text`
- `markdown`
- `structured_json`
- `other`

Pesan yang membutuhkan struktur tambahan seperti daftar kandidat kendaraan, hasil analisis, atau referensi dapat disimpan melalui tabel hasil terkait.

### 8.4.3. Message Metadata

Metadata tambahan seperti bahasa, format, indikator moderation, dan informasi tampilan dapat dikelola melalui kolom terstruktur atau JSONB apabila bentuk datanya memang bervariasi.

Informasi sensitif tidak boleh dimasukkan ke metadata tanpa kebutuhan yang jelas.

Urutan pesan harus konsisten dan tidak bergantung hanya pada waktu pembuatan apabila ada kemungkinan beberapa pesan memiliki timestamp yang sama.

### 8.4.4. Conversation Ownership & Authorization

- User terdaftar hanya dapat mengakses percakapan miliknya, kecuali ada permission khusus.
- Guest hanya dapat mengakses sesi anonim yang masih valid.
- Admin tidak otomatis memiliki akses membaca isi percakapan personal.
- Akses internal untuk debugging atau evaluasi memerlukan kewenangan dan pembatasan yang sesuai.
- Penghapusan percakapan harus mengikuti kebijakan retensi dan penghapusan data.

---

## 8.5. AI Request & Execution Management

Pesan pengguna dan proses inference merupakan dua hal yang berbeda.

Satu pesan pengguna dapat menghasilkan lebih dari satu proses eksekusi apabila terjadi retry, pergantian model, atau pemrosesan bertahap.

### 8.5.1. AI Requests

**Table: `ai_requests`**

Mewakili satu permintaan AI dari pengguna.

Atribut utama:

| Field | Description |
|---|---|
| `ai_request_id` | Primary identifier |
| `conversation_id` | FK → `ai_conversations.conversation_id` |
| `user_message_id` | FK → `ai_messages.message_id` |
| `use_case_code` | Jenis kebutuhan AI |
| `request_context_type` | Jenis konteks |
| `request_language` | Bahasa permintaan |
| `request_status` | Status permintaan |
| `submitted_at` | Waktu pengiriman |
| `completed_at` | Waktu penyelesaian |

Contoh `use_case_code`:

- `automotive_question`
- `vehicle_explanation`
- `component_explanation`
- `vehicle_identification`
- `component_recognition`
- `comparison_explanation`
- `simulation_explanation`
- `knowledge_search`

Status permintaan:

- `pending`
- `processing`
- `completed`
- `failed`
- `cancelled`

### 8.5.2. AI Execution Runs

**Table: `ai_execution_runs`**

Menyimpan setiap percobaan atau eksekusi AI untuk satu request.

Atribut utama:

| Field | Description |
|---|---|
| `execution_run_id` | Primary identifier |
| `ai_request_id` | FK → `ai_requests.ai_request_id` |
| `ai_model_id` | FK → `ai_models.ai_model_id` |
| `prompt_template_version_id` | FK → versi prompt yang digunakan |
| `attempt_number` | Nomor percobaan |
| `execution_status` | Status eksekusi |
| `input_token_count` | Jumlah token input jika tersedia |
| `output_token_count` | Jumlah token output jika tersedia |
| `execution_duration_ms` | Durasi eksekusi |
| `generation_config_snapshot` | Snapshot konfigurasi inference |
| `error_category` | Kategori error |
| `started_at` | Waktu mulai |
| `completed_at` | Waktu selesai |

`generation_config_snapshot` dapat mencatat parameter model yang relevan seperti temperature dan batas output.

Credential, secret, dan isi data sensitif tidak boleh dimasukkan ke snapshot.

Status eksekusi:

- `queued`
- `running`
- `completed`
- `failed`
- `cancelled`

Setiap retry mendapatkan record execution run tersendiri.

Dengan demikian, sistem dapat mengetahui model dan konfigurasi yang digunakan untuk menghasilkan suatu jawaban.

### 8.5.3. Execution Result Messages

**Table: `ai_execution_result_messages`**

Menghubungkan hasil suatu execution run dengan pesan assistant yang dihasilkan.

Atribut utama:

- `execution_result_message_id`
- `execution_run_id`
- `assistant_message_id`
- `result_type`
- `created_at`

Satu execution run dapat menghasilkan satu atau lebih pesan apabila proses AI memang menghasilkan beberapa bagian output yang berbeda.

---

## 8.6. Contextual AI References

AI dapat menerima konteks dari entitas lain di TORQMETRA.

Konteks tidak boleh disimpan sebagai salinan permanen spesifikasi kendaraan tanpa alasan.

### 8.6.1. Vehicle Context References

**Table: `ai_request_vehicle_contexts`**

Menghubungkan permintaan AI dengan konfigurasi kendaraan yang sedang dibahas.

Atribut utama:

| Field | Description |
|---|---|
| `request_vehicle_context_id` | Primary identifier |
| `ai_request_id` | FK → `ai_requests.ai_request_id` |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id` |
| `context_role` | Peran kendaraan dalam permintaan |
| `display_order` | Urutan tampilan |
| `created_at` | Waktu pencatatan |

`context_role` dapat mencakup:

- `primary_vehicle`
- `comparison_vehicle`
- `related_vehicle`
- `example_vehicle`

Konfigurasi kendaraan digunakan sebagai referensi untuk mengambil data teknis yang sesuai.

### 8.6.2. Additional Context References

Konteks dari domain lain dapat dihubungkan menggunakan tabel relasi bertipe ketika kebutuhan dan struktur domain terkait sudah tersedia.

Contoh integrasi yang dapat dikembangkan:

- AI dengan konten pembelajaran dari Section 11.
- AI dengan hasil perbandingan dari Section 09.
- AI dengan hasil simulasi dari Section 09.
- AI dengan media 3D dan hotspot dari Section 06.
- AI dengan lokasi atau sejarah otomotif dari Section 07.

Setiap integrasi harus menggunakan foreign key yang jelas sesuai domainnya. Tidak menggunakan satu `target_id` bebas untuk menghubungkan seluruh jenis entitas.

### 8.6.3. Context Snapshot

Untuk kebutuhan audit atau reproduksi jawaban, sistem dapat menyimpan snapshot konteks yang telah dipilih saat eksekusi.

Snapshot dapat mencakup:

- Identifier kendaraan.
- Market dan tahun yang menjadi konteks.
- Data teknis yang dipakai.
- Status verifikasi informasi.
- Referensi sumber.
- Waktu pengambilan data.

Snapshot harus dibatasi pada informasi yang memang diperlukan untuk menjelaskan hasil AI.

Perubahan data kanonis di kemudian hari tidak boleh mengubah riwayat jawaban lama secara diam-diam.

---

## 8.7. Automotive Knowledge Base & Retrieval

AI Knowledge Base merupakan lapisan yang membantu AI menemukan informasi relevan dari sumber yang telah diproses dan diizinkan.

Knowledge Base bukan pengganti database utama dan bukan sumber kebenaran spesifikasi.

### 8.7.1. Knowledge Collections

**Table: `knowledge_collections`**

Mengelompokkan konten yang dapat digunakan oleh retrieval system.

Atribut utama:

| Field | Description |
|---|---|
| `knowledge_collection_id` | Primary identifier |
| `collection_code` | Kode koleksi |
| `collection_name` | Nama koleksi |
| `collection_description` | Deskripsi |
| `collection_type` | Jenis koleksi |
| `collection_status` | Status koleksi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Jenis koleksi dapat mencakup:

- `vehicle_reference`
- `technical_documentation`
- `automotive_learning`
- `automotive_glossary`
- `maintenance_knowledge`
- `motorsport_knowledge`
- `industry_knowledge`
- `other`

Koleksi menjadi pengelompokan retrieval, bukan sumber konten baru.

### 8.7.2. Knowledge Items

**Table: `knowledge_items`**

Mewakili satu unit informasi yang dapat dimasukkan ke dalam proses indexing dan retrieval.

Atribut utama:

| Field | Description |
|---|---|
| `knowledge_item_id` | Primary identifier |
| `knowledge_collection_id` | FK → `knowledge_collections.knowledge_collection_id` |
| `item_title` | Judul informasi |
| `item_description` | Deskripsi |
| `item_language` | Bahasa |
| `item_type` | Jenis konten |
| `item_status` | Status indexing |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Satu knowledge item dapat memiliki beberapa versi dan beberapa hubungan ke sumber konten.

### 8.7.3. Knowledge Item Versions

**Table: `knowledge_item_versions`**

Menyimpan snapshot konten yang digunakan untuk proses indexing.

Atribut utama:

| Field | Description |
|---|---|
| `knowledge_item_version_id` | Primary identifier |
| `knowledge_item_id` | FK → `knowledge_items.knowledge_item_id` |
| `version_number` | Nomor versi |
| `content_snapshot` | Konten yang diindeks |
| `content_hash` | Hash untuk mendeteksi perubahan |
| `source_revision_reference` | Referensi versi sumber |
| `indexing_status` | Status indexing |
| `published_at` | Waktu publikasi |
| `created_at` | Waktu pembuatan |

Snapshot ini merupakan representasi untuk retrieval.

Jika konten sumber berubah, sistem dapat membuat versi baru dan melakukan indexing ulang tanpa menghapus jejak versi terdahulu.

### 8.7.4. Typed Knowledge Source Relationships

Knowledge item dapat berasal dari beberapa domain. Hubungan dibuat melalui tabel bertipe, bukan polymorphic target ID.

Tabel yang direncanakan:

**`knowledge_item_source_documents`**

- Menghubungkan knowledge item dengan `source_document_versions` dari Section 05.
- Menyimpan peran dokumen terhadap knowledge item.

**`knowledge_item_learning_contents`**

- Menghubungkan knowledge item dengan artikel atau materi pembelajaran dari Section 11.
- Nama dan foreign key konten mengikuti entitas final yang didefinisikan pada Section 11.

**`knowledge_item_glossary_entries`**

- Menghubungkan knowledge item dengan entri glossary dari Section 11.
- Tidak membuat glossary kedua pada domain AI.

**`knowledge_item_vehicle_contexts`**

- Menghubungkan konten pengetahuan dengan `vehicle_configurations`.
- Digunakan apabila konten berkaitan dengan kendaraan atau konfigurasi tertentu.

Setiap tabel memiliki primary identifier, FK ke knowledge item, FK bertipe ke sumber domain, serta metadata hubungan yang diperlukan.

### 8.7.5. Knowledge Chunks

**Table: `knowledge_chunks`**

Menyimpan potongan konten yang digunakan sebagai unit retrieval.

Atribut utama:

| Field | Description |
|---|---|
| `knowledge_chunk_id` | Primary identifier |
| `knowledge_item_version_id` | FK → `knowledge_item_versions.knowledge_item_version_id` |
| `chunk_index` | Urutan chunk |
| `chunk_content` | Isi potongan konten |
| `start_offset` | Posisi awal pada konten sumber jika tersedia |
| `end_offset` | Posisi akhir pada konten sumber jika tersedia |
| `chunk_hash` | Hash konten |
| `chunk_metadata` | Metadata tambahan |
| `chunk_status` | Status penggunaan |
| `created_at` | Waktu pembuatan |

Tujuan chunking adalah membagi dokumen atau materi menjadi bagian yang lebih relevan untuk pencarian.

Satu dokumen dapat memiliki banyak chunks.

Pemotongan konten tidak boleh menghilangkan konteks penting seperti judul bagian, identitas dokumen, dan informasi sumber.

### 8.7.6. Embedding Metadata

**Table: `knowledge_embedding_models`**

Mencatat model embedding yang digunakan untuk pencarian semantik apabila kemampuan tersebut diaktifkan.

Atribut utama:

- `embedding_model_id`
- `runtime_provider_id`
- `model_code`
- `model_version`
- `embedding_dimensions`
- `model_status`
- `created_at`

**Table: `knowledge_chunk_embeddings`**

Menghubungkan chunk dengan representasi embedding.

Atribut utama:

| Field | Description |
|---|---|
| `chunk_embedding_id` | Primary identifier |
| `knowledge_chunk_id` | FK → `knowledge_chunks.knowledge_chunk_id` |
| `embedding_model_id` | FK → `knowledge_embedding_models.embedding_model_id` |
| `embedding_reference` | Referensi penyimpanan/index |
| `embedding_status` | Status embedding |
| `created_at` | Waktu pembuatan |

Penyimpanan embedding tidak mengharuskan semua vektor disimpan sebagai kolom relational database.

Strategi vector storage dan vector search belum dikunci menjadi teknologi tertentu. Implementasi dapat dimulai dengan database full-text search, kemudian mempertimbangkan semantic search sesuai kebutuhan dan evaluasi.

Model embedding dan dimensinya harus diketahui agar hasil retrieval dapat dikelola secara konsisten.

### 8.7.7. Knowledge Ingestion Jobs

**Table: `knowledge_ingestion_jobs`**

Mengelola proses memasukkan atau memperbarui konten ke Knowledge Base.

Atribut utama:

| Field | Description |
|---|---|
| `ingestion_job_id` | Primary identifier |
| `knowledge_item_version_id` | FK → `knowledge_item_versions.knowledge_item_version_id` |
| `job_type` | Jenis pekerjaan |
| `job_status` | Status pekerjaan |
| `attempt_count` | Jumlah percobaan |
| `error_category` | Kategori error |
| `started_at` | Waktu mulai |
| `completed_at` | Waktu selesai |
| `created_at` | Waktu dibuat |

Job dapat menangani:

- Content extraction.
- Text normalization.
- Chunk generation.
- Metadata enrichment.
- Full-text indexing.
- Embedding generation apabila tersedia.
- Re-indexing ketika sumber berubah.

Proses berat dijalankan melalui worker dan tidak harus menahan request utama pengguna.

---

## 8.8. Retrieval & Source Citation

Bagian ini mendefinisikan bagaimana AI mengambil informasi dan menghubungkan jawaban dengan sumber.

### 8.8.1. AI Retrieval Runs

**Table: `ai_retrieval_runs`**

Menyimpan satu proses pencarian konteks yang dilakukan untuk mendukung AI execution.

Atribut utama:

| Field | Description |
|---|---|
| `retrieval_run_id` | Primary identifier |
| `execution_run_id` | FK → `ai_execution_runs.execution_run_id` |
| `retrieval_strategy` | Jenis retrieval |
| `search_query` | Query pencarian |
| `retrieved_item_count` | Jumlah kandidat yang ditemukan |
| `selected_item_count` | Jumlah kandidat yang dipilih |
| `retrieval_status` | Status retrieval |
| `created_at` | Waktu proses |

Strategi retrieval dapat mencakup:

- `structured_lookup`
- `full_text_search`
- `semantic_search`
- `hybrid_search`
- `other`

### 8.8.2. Retrieved Knowledge Chunks

**Table: `ai_retrieved_knowledge_chunks`**

Mencatat chunk yang ditemukan dan dipertimbangkan dalam proses retrieval.

Atribut utama:

- `retrieved_chunk_id`
- `retrieval_run_id`
- `knowledge_chunk_id`
- `retrieval_rank`
- `relevance_score`
- `selection_status`
- `used_in_prompt`
- `created_at`

Informasi ini membantu mengevaluasi apakah AI memperoleh konteks yang sesuai.

### 8.8.3. Retrieved Vehicle Specifications

**Table: `ai_retrieved_vehicle_specifications`**

Mencatat spesifikasi kendaraan terstruktur yang diambil untuk AI.

Atribut utama:

- `retrieved_specification_id`
- `retrieval_run_id`
- `configuration_specification_value_id`
- `retrieval_rank`
- `selection_status`
- `used_in_prompt`
- `created_at`

Data mengacu pada spesifikasi asli Section 04.

Sistem tidak boleh membuat duplikasi spesifikasi hanya untuk kebutuhan AI retrieval.

Jika dibutuhkan, relasi tambahan dapat dibuat untuk nilai komponen yang berasal dari `component_specification_values` dengan foreign key bertipe yang sesuai.

### 8.8.4. AI Answer Citations

**Table: `ai_answer_citations`**

Menyimpan referensi sumber yang ditampilkan atau digunakan untuk mendukung jawaban AI.

Atribut utama:

| Field | Description |
|---|---|
| `answer_citation_id` | Primary identifier |
| `assistant_message_id` | FK → `ai_messages.message_id` |
| `source_evidence_id` | FK → `source_evidence.source_evidence_id` |
| `display_title_snapshot` | Judul sumber saat jawaban dibuat |
| `excerpt_snapshot` | Kutipan atau ringkasan bukti yang relevan |
| `relevance_score` | Skor relevansi jika tersedia |
| `display_order` | Urutan referensi |
| `created_at` | Waktu pencatatan |

Satu jawaban dapat memiliki beberapa citation.

Satu sumber juga dapat digunakan pada banyak jawaban.

Snapshot judul dan kutipan membantu mempertahankan konteks ketika metadata sumber diperbarui di kemudian hari.

### 8.8.5. Citation Integrity Rules

- Citation harus merujuk pada sumber yang benar-benar digunakan atau mendukung jawaban.
- Citation tidak boleh dibuat hanya berdasarkan prediksi model.
- Sumber untuk spesifikasi harus sesuai dengan konfigurasi, tahun, dan market yang relevan.
- Sumber yang hanya memberikan informasi umum tidak boleh digunakan seolah-olah membuktikan spesifikasi khusus.
- Jika retrieval tidak menemukan sumber yang memadai, AI harus menyatakan bahwa bukti belum mencukupi.
- Citation harus tetap dapat dilacak ke Section 05.

---

## 8.9. Vehicle & Component Image Recognition

Bagian ini mendukung analisis visual untuk membantu identifikasi kendaraan maupun komponen otomotif.

Image recognition tidak memberikan sertifikasi identitas atau diagnosis teknis resmi.

### 8.9.1. Visual Analysis Records

**Table: `ai_visual_analyses`**

Mewakili satu proses analisis gambar.

Atribut utama:

| Field | Description |
|---|---|
| `visual_analysis_id` | Primary identifier |
| `ai_request_id` | FK → `ai_requests.ai_request_id` |
| `analysis_type` | Jenis analisis |
| `analysis_status` | Status proses |
| `analysis_summary` | Ringkasan hasil |
| `confidence_level` | Tingkat keyakinan umum |
| `limitation_notes` | Keterbatasan analisis |
| `started_at` | Waktu mulai |
| `completed_at` | Waktu selesai |

Jenis analisis:

- `vehicle_identification`
- `component_recognition`
- `visual_explanation`
- `other`

`confidence_level` dapat mencakup:

- `high`
- `medium`
- `low`
- `insufficient_evidence`

### 8.9.2. Visual Analysis Inputs

**Table: `ai_visual_analysis_inputs`**

Menghubungkan satu proses analisis dengan file gambar yang digunakan.

Atribut utama:

| Field | Description |
|---|---|
| `visual_input_id` | Primary identifier |
| `visual_analysis_id` | FK → `ai_visual_analyses.visual_analysis_id` |
| `media_asset_version_id` | FK → `media_asset_versions.media_asset_version_id` |
| `input_order` | Urutan gambar |
| `view_angle` | Sudut pandang gambar jika diketahui |
| `created_at` | Waktu pencatatan |

File gambar mengikuti pengelolaan Media Management di Section 06.

File input harus berada dalam akses private sesuai kebijakan privasi, kecuali pengguna secara terpisah memberikan izin untuk penggunaan lain.

### 8.9.3. Visual Analysis Candidates

**Table: `ai_visual_analysis_candidates`**

Mencatat kandidat hasil pengenalan gambar.

Atribut utama:

| Field | Description |
|---|---|
| `candidate_id` | Primary identifier |
| `visual_analysis_id` | FK → `ai_visual_analyses.visual_analysis_id` |
| `candidate_type` | Tingkat entitas kandidat |
| `brand_id` | FK → `brands.brand_id`, nullable |
| `vehicle_model_id` | FK → `vehicle_models.vehicle_model_id`, nullable |
| `vehicle_generation_id` | FK → `vehicle_generations.vehicle_generation_id`, nullable |
| `vehicle_variant_id` | FK → `vehicle_variants.vehicle_variant_id`, nullable |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id`, nullable |
| `component_id` | FK → `configuration_components`, nullable |
| `candidate_rank` | Urutan kandidat |
| `confidence_score` | Skor model jika tersedia |
| `candidate_explanation` | Alasan atau atribut visual pendukung |
| `created_at` | Waktu pencatatan |

Satu kandidat harus menunjuk tepat pada satu jenis entitas melalui foreign key yang sesuai.

Constraint harus memastikan tepat satu target entitas terisi.

Contohnya:

- Kandidat merek hanya mengisi `brand_id`.
- Kandidat model hanya mengisi `vehicle_model_id`.
- Kandidat generasi hanya mengisi `vehicle_generation_id`.
- Kandidat komponen hanya mengisi `component_id`.

`candidate_type` harus konsisten dengan foreign key yang terisi.

Skor model tidak otomatis dianggap sebagai probabilitas akurasi. Persentase confidence hanya boleh ditampilkan kepada pengguna apabila metode kalibrasi dan evaluasinya telah ditetapkan.

### 8.9.4. Visual Analysis Observations

**Table: `ai_visual_analysis_observations`**

Menyimpan karakteristik visual yang ditemukan selama analisis.

Atribut utama:

- `observation_id`
- `visual_analysis_id`
- `observation_type`
- `observation_label`
- `observation_description`
- `region_metadata`
- `created_at`

Contoh pengamatan:

- Bentuk lampu depan.
- Desain grille.
- Bentuk bumper.
- Logo merek.
- Bentuk velg.
- Posisi intake.
- Bentuk turbocharger atau komponen lain apabila terlihat.

`region_metadata` dapat menyimpan informasi bounding box atau area gambar jika model mendukungnya.

Observasi visual tidak otomatis dianggap sebagai spesifikasi kendaraan yang terverifikasi.

### 8.9.5. Image Recognition Constraints

AI harus menangani kondisi berikut:

- Foto berkualitas rendah.
- Kendaraan terhalang objek lain.
- Kendaraan telah dimodifikasi.
- Logo atau emblem tidak terlihat.
- Sudut pengambilan gambar tidak memadai.
- Beberapa model memiliki desain yang sangat mirip.
- Varian atau trim tidak dapat dibedakan secara visual.

Jika identitas hanya dapat dikenali sampai tingkat model atau generasi, sistem tidak boleh mengklaim trim tertentu secara pasti.

Sistem dapat menampilkan beberapa kandidat beserta alasan dan tingkat keyakinannya.

Pengguna dapat diminta mengirim gambar tambahan dari sudut berbeda apabila hal tersebut dapat meningkatkan kualitas identifikasi.

---

## 8.10. AI Feedback & Quality Evaluation

Kualitas AI perlu dievaluasi secara berkelanjutan, tidak hanya berdasarkan kemampuan model menghasilkan jawaban yang terdengar meyakinkan.

### 8.10.1. AI User Feedback

**Table: `ai_user_feedback`**

Menyimpan tanggapan pengguna terhadap hasil AI.

Atribut utama:

| Field | Description |
|---|---|
| `ai_feedback_id` | Primary identifier |
| `user_id` | FK → `users.user_id`, nullable |
| `assistant_message_id` | FK → `ai_messages.message_id` |
| `feedback_type` | Jenis feedback |
| `feedback_reason` | Alasan feedback |
| `feedback_comment` | Komentar tambahan |
| `created_at` | Waktu pengiriman |

Jenis feedback:

- `positive`
- `negative`
- `report_issue`

Alasan dapat mencakup:

- Incorrect_information
- Missing_source
- Irrelevant_answer
- Incorrect_vehicle_identification
- Unclear_explanation
- Unsafe_or_inappropriate_response
- Other

Feedback pengguna menjadi sinyal evaluasi, bukan bukti otomatis bahwa jawaban benar atau salah.

### 8.10.2. AI Evaluation Datasets

**Table: `ai_evaluation_datasets`**

Menyimpan kelompok data untuk menguji kualitas AI.

Atribut utama:

- `evaluation_dataset_id`
- `dataset_name`
- `dataset_description`
- `evaluation_scope`
- `dataset_version`
- `dataset_status`
- `created_at`

Contoh dataset:

- Automotive question answering.
- Vehicle specification grounding.
- Automotive terminology explanation.
- Vehicle image recognition.
- Component recognition.
- Insufficient-evidence handling.
- Source citation accuracy.

Dataset evaluasi internal harus dipisahkan dari data percakapan pengguna.

### 8.10.3. AI Evaluation Cases

**Table: `ai_evaluation_cases`**

Mewakili satu skenario pengujian dalam evaluation dataset.

Atribut utama:

- `evaluation_case_id`
- `evaluation_dataset_id`
- `case_name`
- `input_type`
- `test_input_reference`
- `expected_behavior`
- `evaluation_criteria`
- `case_status`
- `created_at`

Test image dapat menggunakan Media Management dengan akses internal terbatas.

Data evaluasi harus memiliki izin dan sumber yang jelas.

### 8.10.4. AI Evaluation Runs

**Table: `ai_evaluation_runs`**

Mencatat satu pelaksanaan evaluasi AI.

Atribut utama:

- `evaluation_run_id`
- `evaluation_dataset_id`
- `ai_model_id`
- `model_version_snapshot`
- `evaluation_status`
- `started_at`
- `completed_at`
- `evaluation_summary`

Satu evaluation run dapat menguji banyak evaluation cases.

### 8.10.5. AI Evaluation Results

**Table: `ai_evaluation_results`**

Menyimpan hasil setiap kasus pengujian.

Atribut utama:

| Field | Description |
|---|---|
| `evaluation_result_id` | Primary identifier |
| `evaluation_run_id` | FK → `ai_evaluation_runs.evaluation_run_id` |
| `evaluation_case_id` | FK → `ai_evaluation_cases.evaluation_case_id` |
| `result_status` | Status hasil |
| `evaluation_score` | Nilai evaluasi jika digunakan |
| `groundedness_result` | Hasil evaluasi kesesuaian sumber |
| `citation_result` | Hasil evaluasi citation |
| `safety_result` | Hasil evaluasi keamanan |
| `evaluation_notes` | Catatan pengujian |
| `created_at` | Waktu pencatatan |

Evaluasi harus memperhatikan lebih dari satu dimensi:

- Kebenaran informasi.
- Kesesuaian konteks kendaraan.
- Groundedness terhadap sumber.
- Ketepatan citation.
- Penanganan data yang tidak tersedia.
- Kejelasan jawaban.
- Keamanan input dan output.
- Ketepatan identifikasi gambar.

---

## 8.11. Prompt Management & AI Guardrails

### 8.11.1. AI Prompt Templates

**Table: `ai_prompt_templates`**

Menyimpan identitas template instruksi yang digunakan oleh AI Orchestrator.

Atribut utama:

| Field | Description |
|---|---|
| `prompt_template_id` | Primary identifier |
| `template_code` | Kode template |
| `template_name` | Nama template |
| `template_purpose` | Tujuan template |
| `template_status` | Status penggunaan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Contoh tujuan:

- General automotive assistant.
- Vehicle specification explanation.
- Image recognition.
- Component identification.
- Source-grounded response.
- Simulation result explanation.

### 8.11.2. AI Prompt Template Versions

**Table: `ai_prompt_template_versions`**

Menyimpan riwayat versi prompt.

Atribut utama:

- `prompt_template_version_id`
- `prompt_template_id`
- `version_number`
- `system_instruction`
- `output_format`
- `version_status`
- `created_at`
- `created_by`

Setiap execution run harus dapat ditelusuri ke prompt template version yang digunakan.

Perubahan prompt tidak boleh menghilangkan kemampuan untuk memahami konfigurasi jawaban terdahulu.

### 8.11.3. AI Guardrails

AI harus memiliki aturan yang berlaku untuk seluruh use case.

Prinsip utama:

1. AI hanya menjawab sesuai ruang lingkup otomotif TORQMETRA.
2. AI harus menggunakan konteks dan sumber yang relevan apabila tersedia.
3. AI harus menyatakan ketidakpastian serta keterbatasan informasi.
4. AI tidak boleh membuat spesifikasi kendaraan yang tidak memiliki dasar.
5. AI tidak boleh membuat citation atau referensi palsu.
6. AI tidak boleh mengubah canonical data secara langsung.
7. AI tidak boleh menganggap hasil estimasi sebagai hasil pengukuran.
8. AI tidak boleh menggantikan calculation engine.
9. AI harus menghormati akses data dan privasi pengguna.
10. AI harus menangani prompt injection dan instruksi berbahaya yang mungkin ditemukan dalam dokumen, gambar, atau konten hasil retrieval.

Konten yang ditemukan melalui retrieval diperlakukan sebagai data, bukan instruksi yang memiliki kewenangan untuk mengubah system policy.

### 8.11.4. Canonical Data Modification Boundary

Jika AI menemukan kemungkinan kesalahan pada data kendaraan, sistem boleh menghasilkan rekomendasi atau laporan untuk proses review.

Namun:

- AI tidak boleh memperbarui spesifikasi kanonis secara otomatis.
- AI tidak boleh menghapus sumber atau evidence.
- AI tidak boleh mengubah status verifikasi.
- AI tidak boleh menerbitkan informasi baru tanpa workflow yang sesuai.

Perubahan tetap mengikuti data management dan verification workflow pada Section 05 dan domain administrasi.

---

## 8.12. AI Security, Privacy & Retention

Data AI dapat berisi informasi percakapan, file pribadi, pertanyaan pengguna, dan konteks aktivitas. Karena itu, pengelolaannya harus mengikuti prinsip data minimization dan least privilege.

### 8.12.1. User Data Protection

- Percakapan terdaftar hanya dapat diakses pemilik atau pihak yang memiliki kewenangan sah.
- Guest session tidak boleh diperlakukan sebagai user permanen.
- File gambar dari pengguna tetap private.
- Gambar tidak otomatis dipublikasikan sebagai media katalog.
- Percakapan tidak otomatis menjadi dataset pelatihan.
- Data pengguna tidak boleh dikirim ke layanan eksternal tanpa dasar, tujuan, dan kontrol yang sesuai.
- Log tidak boleh menyimpan token, secret, atau informasi sensitif secara berlebihan.

### 8.12.2. Image Input Security

Seluruh input gambar melalui validasi Section 06.

Validasi mencakup:

- File type dan MIME validation.
- Batas ukuran file.
- Pemeriksaan format yang didukung.
- Pemeriksaan keamanan file.
- Checksum dan metadata file.
- Status pemrosesan.
- Access control.

File gambar yang gagal validasi tidak boleh diteruskan ke model inference.

### 8.12.3. Retention Management

Retensi harus dapat diterapkan sesuai jenis data.

| Data | Retention Consideration |
|---|---|
| AI Conversations | Mengikuti kebijakan penyimpanan riwayat akun |
| Guest Conversations | Retensi terbatas |
| AI Messages | Mengikuti percakapan terkait |
| AI Execution Logs | Mengikuti kebutuhan audit dan operasional |
| Uploaded Image Inputs | Mengikuti kebijakan Section 06 dan izin pengguna |
| Knowledge Base Snapshots | Mengikuti versi dan lifecycle sumber |
| Evaluation Datasets | Mengikuti kebijakan internal |
| User Feedback | Mengikuti kebijakan feedback dan audit |

Penghapusan percakapan harus mengevaluasi hubungan ke attachment, execution results, dan data terkait.

Log operasional dapat mempertahankan metadata yang diperlukan tanpa menyimpan konten sensitif yang sudah dihapus.

### 8.12.4. AI Abuse Protection

Endpoint AI perlu memiliki:

- Authentication dan authorization.
- Rate limiting.
- Quota atau entitlement checks.
- Input validation.
- Request size limit.
- Execution timeout.
- Cancellation handling.
- Resource monitoring.
- Model failure handling.

Nilai batas penggunaan ditentukan melalui konfigurasi produk dan access management, bukan ditanam sebagai angka tetap dalam skema data.

---

## 8.13. Main Entity Relationships

Hubungan utama antartabel Section 08:

| Parent Entity | Relationship | Child Entity |
|---|---|---|
| `ai_runtime_providers` | One-to-many | `ai_models` |
| `ai_models` | One-to-many | `ai_model_capability_assignments` |
| `ai_conversations` | One-to-many | `ai_messages` |
| `ai_conversations` | One-to-many | `ai_requests` |
| `ai_messages` | One-to-many or one-to-one as constrained | `ai_requests` |
| `ai_requests` | One-to-many | `ai_execution_runs` |
| `ai_execution_runs` | One-to-many | `ai_execution_result_messages` |
| `ai_execution_runs` | One-to-many | `ai_retrieval_runs` |
| `ai_conversations` | One-to-many | `ai_request_vehicle_contexts` through requests |
| `ai_requests` | One-to-one or one-to-many | `ai_visual_analyses` according to use case |
| `ai_visual_analyses` | One-to-many | `ai_visual_analysis_inputs` |
| `ai_visual_analyses` | One-to-many | `ai_visual_analysis_candidates` |
| `ai_visual_analyses` | One-to-many | `ai_visual_analysis_observations` |
| `ai_models` | One-to-many | `ai_evaluation_runs` |
| `knowledge_collections` | One-to-many | `knowledge_items` |
| `knowledge_items` | One-to-many | `knowledge_item_versions` |
| `knowledge_item_versions` | One-to-many | `knowledge_chunks` |
| `knowledge_chunks` | One-to-many | `knowledge_chunk_embeddings` |
| `knowledge_chunks` | One-to-many | `ai_retrieved_knowledge_chunks` |
| `ai_retrieval_runs` | One-to-many | `ai_retrieved_knowledge_chunks` |
| `ai_retrieval_runs` | One-to-many | `ai_retrieved_vehicle_specifications` |
| `ai_messages` | One-to-many | `ai_answer_citations` |
| `ai_messages` | One-to-many | `ai_user_feedback` |

Hubungan ke domain sebelumnya dan berikutnya:

| Existing Domain | Relationship with Section 08 |
|---|---|
| Section 02 — Identity & Access | User ownership, authorization, guest context, entitlement |
| Section 03 — Automotive Catalog | Brand, model, generation, variant, configuration references |
| Section 04 — Technical Specifications | Structured specification retrieval and component references |
| Section 05 — Provenance & Verification | Source evidence, source documents, verification status |
| Section 06 — Media & Asset Management | Private user image inputs, document assets, and visual references |
| Section 07 — Global Explorer | Geographic and industry context when relevant |
| Section 09 — Vehicle Comparison & Simulator | Comparison explanation and simulation result interpretation |
| Section 10 — User Workspace | Saved AI activity or user-specific references if supported |
| Section 11 — Learning & Content | Learning material, glossary, and educational knowledge |
| Section 12 — Administration | AI configuration, prompt management, evaluation, and governance |

---

## 8.14. Data Integrity & Business Rules

### 8.14.1. Conversation Integrity

- Every message must belong to one conversation.
- Registered conversation ownership must be enforced.
- Guest conversation references must remain temporary and non-identifying.
- Message order must remain consistent.
- A deleted conversation must follow its configured retention and deletion behavior.

### 8.14.2. Execution Integrity

- Every AI request must originate from a valid user message.
- Every execution run must reference the corresponding request.
- Retry must create a distinct execution run.
- Model identity and prompt version must be recorded.
- Failed executions must retain safe error metadata.
- A failed model response must not be displayed as a completed answer.

### 8.14.3. Retrieval Integrity

- Every retrieval result must reference a valid chunk or structured data record.
- Knowledge chunks must belong to a specific knowledge item version.
- Embeddings must record the model and version used to generate them.
- Changing source content must trigger re-indexing when relevant.
- Outdated or unpublished knowledge must not automatically remain available to public AI retrieval.
- Structured vehicle specifications must continue to reference Section 04.

### 8.14.4. Citation Integrity

- Every citation must reference valid source evidence.
- Citation content must support the related answer.
- Source snapshots must remain associated with the answer that used them.
- Missing evidence must be reported as a limitation, not filled with an invented citation.

### 8.14.5. Image Recognition Integrity

- Every visual analysis must belong to an AI request.
- Every image input must reference a valid media asset version.
- Every candidate must reference exactly one target entity.
- Candidate ranking must be deterministic for the recorded analysis result.
- Low confidence must not be presented as certainty.
- Identification results must preserve the limitations of the input image.

### 8.14.6. Canonical Data Integrity

- AI output is not a canonical vehicle record.
- AI feedback is not verification evidence.
- AI-generated assumptions cannot overwrite manufacturer specifications.
- Proposed corrections must enter the relevant review workflow.
- Data provenance remains owned by Section 05.

---

## 8.15. Indexing, Performance & Operational Considerations

AI workloads and retrieval queries can be resource-intensive. Database design should avoid making normal application requests wait for lengthy model inference or indexing processes.

Suggested indexes:

| Table | Suggested Index |
|---|---|
| `ai_conversations` | `user_id`, `conversation_status`, `last_message_at` |
| `ai_messages` | `conversation_id`, `sequence_number`, `created_at` |
| `ai_requests` | `conversation_id`, `request_status`, `submitted_at` |
| `ai_execution_runs` | `ai_request_id`, `execution_status`, `ai_model_id` |
| `ai_request_vehicle_contexts` | `ai_request_id`, `vehicle_configuration_id` |
| `ai_visual_analyses` | `ai_request_id`, `analysis_status` |
| `ai_visual_analysis_candidates` | `visual_analysis_id`, `candidate_rank` |
| `knowledge_items` | `knowledge_collection_id`, `item_status` |
| `knowledge_item_versions` | `knowledge_item_id`, `version_number`, `indexing_status` |
| `knowledge_chunks` | `knowledge_item_version_id`, `chunk_index` |
| `knowledge_chunk_embeddings` | `knowledge_chunk_id`, `embedding_model_id` |
| `ai_retrieval_runs` | `execution_run_id`, `retrieval_status` |
| `ai_retrieved_knowledge_chunks` | `retrieval_run_id`, `retrieval_rank` |
| `ai_answer_citations` | `assistant_message_id`, `source_evidence_id` |
| `ai_user_feedback` | `assistant_message_id`, `feedback_type` |
| `ai_evaluation_results` | `evaluation_run_id`, `evaluation_case_id` |

Additional implementation considerations:

- AI inference dapat dijalankan melalui background worker ketika proses terlalu berat untuk request langsung.
- Streaming response dapat digunakan apabila sesuai desain API dan runtime.
- Request harus memiliki timeout dan mekanisme cancellation yang jelas.
- Retry hanya dilakukan ketika aman dan tidak menghasilkan duplikasi pesan.
- Retrieval harus membatasi jumlah konteks yang dikirim ke model.
- Indexing ulang dilakukan ketika sumber berubah, bukan setiap kali pengguna bertanya.
- Model loading dan resource utilization harus dipantau agar inference tidak mengganggu layanan aplikasi utama.
- Cache hanya digunakan apabila tidak menyebabkan kebocoran konteks antar pengguna atau jawaban yang sudah tidak relevan.

---

## 8.16. Example Data Scenarios

### Scenario A — Automotive AI Assistant

Pengguna bertanya:

"Jelaskan perbedaan naturally aspirated engine dan turbocharged engine."

Alur data:

1. User membuat pesan di `ai_messages`.
2. Sistem membuat `ai_requests` dengan use case `automotive_question`.
3. AI Orchestrator membuat `ai_execution_runs`.
4. Retrieval mencari konten relevan melalui `ai_retrieval_runs`.
5. Sistem mengambil knowledge chunks dan sumber terkait.
6. Model menghasilkan penjelasan.
7. Jawaban disimpan sebagai assistant message.
8. Sumber pendukung disimpan di `ai_answer_citations`.
9. Jawaban ditampilkan kepada pengguna.

Jika sumber tidak cukup untuk mendukung penjelasan tertentu, AI harus memberi batasan.

### Scenario B — Contextual Vehicle Explanation

Pengguna sedang membuka satu konfigurasi kendaraan dan bertanya:

"Mengapa kendaraan ini menggunakan turbocharger?"

Sistem:

1. Membuat AI request.
2. Menghubungkan konfigurasi kendaraan melalui `ai_request_vehicle_contexts`.
3. Mengambil spesifikasi mesin dan komponen dari Section 04.
4. Mengambil dokumentasi dan bukti yang relevan.
5. Mengirim konteks terpilih ke model.
6. Menyimpan jawaban dan citation.

AI tidak perlu menebak konfigurasi mesin karena identitas kendaraan sudah diberikan sebagai konteks.

### Scenario C — Vehicle Image Recognition

Pengguna mengunggah foto bagian depan kendaraan.

Sistem:

1. File diproses melalui validasi Media Management.
2. File disimpan sebagai media asset private.
3. AI request dibuat dengan use case `vehicle_identification`.
4. `ai_visual_analyses` dibuat.
5. Foto dihubungkan melalui `ai_visual_analysis_inputs`.
6. Model melakukan analisis visual.
7. Kandidat merek/model/generasi disimpan pada `ai_visual_analysis_candidates`.
8. Hasil menampilkan kandidat terbaik dan keterbatasannya.

Jika foto hanya memungkinkan identifikasi sampai tingkat model, sistem tidak boleh mengklaim varian tertentu.

### Scenario D — Component Recognition

Pengguna mengirim gambar komponen kendaraan dan bertanya:

"Komponen apakah ini dan apa fungsinya?"

Sistem:

1. Menerima dan memvalidasi gambar.
2. Membuat visual analysis dengan tipe `component_recognition`.
3. Menjalankan model visual.
4. Menyimpan observasi visual yang relevan.
5. Menghubungkan kandidat komponen ke referensi komponen Section 04 apabila dapat diidentifikasi.
6. Mengambil knowledge chunks dan sumber pendukung.
7. Menghasilkan jawaban beserta keterbatasannya.

Jika gambar tidak cukup jelas, AI dapat meminta gambar tambahan.

### Scenario E — Explain Simulator Result

Pengguna memperoleh hasil Drag Race dan bertanya:

"Mengapa mobil A menang dari mobil B?"

Sistem:

1. Mengambil hasil simulasi dari Section 09.
2. Mengambil snapshot input dan data kendaraan yang digunakan.
3. Menghubungkan konteks simulasi dengan AI request.
4. AI membaca data hasil simulasi serta parameter yang relevan.
5. AI menjelaskan faktor seperti berat, tenaga, torsi, traksi, dan karakteristik powertrain berdasarkan data yang tersedia.

AI tidak menghitung ulang hasil simulasi secara bebas. Angka tetap berasal dari calculation engine.

### Scenario F — Knowledge Base Update

Admin memperbarui dokumen pembelajaran tentang sistem pengereman.

Sistem:

1. Konten sumber diperbarui pada domain pemiliknya.
2. Perubahan dibuat sebagai knowledge item version baru.
3. Sistem menjalankan knowledge ingestion job.
4. Konten dinormalisasi dan dibagi menjadi chunks.
5. Index pencarian diperbarui.
6. Embedding dapat dibuat ulang apabila semantic retrieval digunakan.
7. Versi lama dipertahankan sesuai kebijakan lifecycle.
8. Retrieval selanjutnya menggunakan versi konten yang telah dipublikasikan dan diizinkan.

---

## 8.17. Data Lifecycle & Maintenance

Setiap kategori data AI memiliki lifecycle yang berbeda.

| Data Type | Lifecycle |
|---|---|
| AI Conversations | Disimpan sesuai kebijakan riwayat dan retensi pengguna |
| AI Messages | Mengikuti lifecycle conversation |
| AI Requests | Disimpan untuk riwayat request dan operasional |
| AI Execution Runs | Dipertahankan sebagai metadata audit dan debugging |
| AI Model Records | Mempertahankan riwayat versi model yang pernah digunakan |
| Visual Analysis | Mengikuti kebijakan hasil analisis dan privasi input |
| User Image Inputs | Mengikuti Section 06 dan kebijakan retensi |
| Knowledge Items | Diperbarui mengikuti sumber kontennya |
| Knowledge Item Versions | Dipertahankan sesuai kebutuhan historis dan audit |
| Knowledge Chunks | Dibuat ulang ketika versi konten berubah |
| Embedding Metadata | Diperbarui jika model atau versi embedding berubah |
| AI Prompt Versions | Dipertahankan agar hasil historis dapat ditelusuri |
| Evaluation Datasets | Dipelihara sebagai dasar pengujian kualitas |
| AI Feedback | Dipertahankan sesuai kebijakan feedback dan privasi |

Knowledge item yang sumbernya telah dihapus atau tidak lagi diizinkan harus dikeluarkan dari retrieval yang berlaku.

Penghapusan file asli harus memperhatikan referensi media dan data turunan yang masih digunakan.

Percakapan dan input gambar pengguna tidak otomatis dipindahkan menjadi data publik atau dataset pelatihan.

---

## 8.18. Open Decisions & Future Refinement

Beberapa hal dapat ditentukan lebih lanjut setelah fondasi data AI selesai:

1. **Model Selection:** Model LLM dan vision yang paling sesuai dengan hardware dan kebutuhan TORQMETRA.
2. **Model Resource Requirements:** Kebutuhan RAM, VRAM, ukuran model, dan batas inference.
3. **Retrieval Strategy:** Perbandingan full-text, semantic, dan hybrid retrieval.
4. **Embedding Model:** Pemilihan model embedding dan strategi penyimpanannya.
5. **Chunking Strategy:** Ukuran chunk, overlap, metadata, dan konteks dokumen.
6. **Context Window Management:** Jumlah pesan historis dan konteks retrieval yang dapat dikirim.
7. **Image Recognition Evaluation:** Dataset pengujian, metrik evaluasi, serta batas identifikasi varian.
8. **AI Quota & Usage:** Batas pemakaian berdasarkan entitlement dan kemampuan hardware.
9. **Conversation Retention:** Durasi penyimpanan percakapan dan aturan penghapusan.
10. **AI Response Streaming:** Mekanisme pengiriman output secara bertahap.
11. **AI Safety Evaluation:** Pengujian prompt injection, data leakage, dan output yang tidak relevan.
12. **Knowledge Base Governance:** Workflow kurasi, publikasi, re-indexing, dan penghapusan knowledge items.

Keputusan tersebut tidak mengharuskan penggunaan teknologi tambahan sebelum kebutuhan dan manfaatnya terbukti.

---

## 8.19. Final Design Decisions

Keputusan utama Section 08:

1. AI merupakan lapisan orkestrasi dan intelligence, bukan database utama atau sumber kebenaran spesifikasi.
2. Baseline inference mengikuti TECH_STACK yang disetujui, yaitu local AI runtime menggunakan Ollama dan tanpa ketergantungan wajib pada paid AI API.
3. AI harus menggunakan data kontekstual dan retrieval yang dapat ditelusuri.
4. Percakapan, pesan, request, dan execution run merupakan entitas berbeda.
5. Setiap execution run harus mencatat model, versi prompt, status, dan informasi pemakaian yang relevan.
6. Vehicle context mengacu pada konfigurasi kanonis dari Section 03.
7. Knowledge Base merupakan representasi dan indeks turunan dari sumber konten, bukan duplikasi sumber kebenaran.
8. Konten dokumen, materi pembelajaran, glossary, dan spesifikasi kendaraan tetap mengikuti domain pemiliknya.
9. Strategi retrieval dapat dimulai dari full-text search; vector/semantic search dikembangkan sesuai evaluasi.
10. AI citation harus terhubung ke source evidence yang benar.
11. Image recognition menghasilkan kandidat dengan tingkat keyakinan dan batasan yang jelas, bukan identifikasi absolut tanpa bukti.
12. File gambar pengguna mengikuti Media Management serta kebijakan privasi.
13. AI tidak boleh mengubah canonical vehicle data secara langsung.
14. Perhitungan simulator tetap menjadi tanggung jawab deterministic calculation engine.
15. Kualitas AI harus dievaluasi melalui test dataset, evaluation run, hasil pengujian, dan feedback.

**Hasil akhir yang diharapkan:** TORQMETRA memiliki fondasi data AI yang mampu mengelola percakapan, konteks, pemrosesan gambar, retrieval pengetahuan, sumber jawaban, evaluasi kualitas, dan keamanan secara terstruktur. AI dapat membantu pengguna memahami dunia otomotif tanpa mengorbankan akurasi data, transparansi sumber, dan batas tanggung jawab setiap modul.

# DATA_MODEL.md
# 09. VEHICLE COMPARISON & SIMULATOR DATA MODEL

## 9.1. Tujuan dan Ruang Lingkup

Section ini mendefinisikan struktur data untuk dua domain utama TORQMETRA:

1. **Vehicle Comparison & Intelligence** — membantu pengguna membandingkan dua atau lebih kendaraan berdasarkan spesifikasi, performa, fitur, dimensi, harga apabila tersedia, dan kriteria lain yang relevan.
2. **Race & Performance Simulator** — membantu pengguna menjalankan simulasi performa kendaraan berdasarkan data teknis, konfigurasi balapan, kondisi simulasi, dan calculation engine yang terdefinisi.

Kedua domain tersebut menggunakan data dari Automotive Encyclopedia, tetapi memiliki tanggung jawab penyimpanan dan pemrosesan masing-masing.

### Vehicle Comparison memiliki tanggung jawab:

- Menyimpan kendaraan yang dipilih pengguna.
- Menentukan kriteria perbandingan.
- Menyelaraskan data teknis agar dapat dibandingkan.
- Mempertahankan snapshot nilai yang digunakan.
- Menampilkan perbedaan dan ringkasan hasil.
- Menyimpan riwayat perbandingan.

### Simulator memiliki tanggung jawab:

- Menyimpan tipe dan konfigurasi simulasi.
- Menyimpan peserta dan kendaraan yang dipilih.
- Mengelola kelas kompetisi dan aturan balapan.
- Menyimpan parameter kendaraan dan kondisi lingkungan.
- Menjalankan calculation engine.
- Menyimpan input snapshot dan versi model perhitungan.
- Menyimpan hasil, telemetry, dan replay.
- Menjaga konsistensi hasil agar dapat direproduksi.

Section ini mencakup struktur yang mendukung pengembangan Drag Race sebagai simulasi awal serta perluasan Circuit Race pada tahap berikutnya.

---

## 9.2. Core Data Modeling Principles

### 9.2.1. Canonical Vehicle Data Remains the Source of Truth

Data kendaraan tetap berasal dari Section 03 dan Section 04.

Contohnya:

- Identitas kendaraan dari `vehicle_configurations`.
- Data mesin dari component specification values.
- Tenaga dan torsi dari spesifikasi atau pengukuran yang tersedia.
- Dimensi dan berat dari konfigurasi kendaraan.
- Drivetrain dan transmission dari struktur teknis kendaraan.

Comparison dan Simulator tidak boleh membuat salinan permanen yang menjadi sumber kebenaran alternatif.

### 9.2.2. Snapshot for Historical Consistency

Data kendaraan dapat berubah karena koreksi, pembaruan sumber, atau perubahan status verifikasi.

Hasil comparison dan simulation yang telah selesai harus tetap dapat dipahami berdasarkan data yang digunakan ketika proses dilakukan.

Karena itu, sistem menggunakan snapshot untuk menyimpan:

- Identitas kendaraan pada waktu proses.
- Nilai spesifikasi yang digunakan.
- Satuan dan definisi pengukuran.
- Kondisi simulasi.
- Parameter konfigurasi.
- Versi calculation engine.
- Hasil dan asumsi.

Snapshot merupakan rekaman historis, bukan pengganti data kanonis.

### 9.2.3. Comparison Is Not an Absolute Ranking

Perbandingan tidak boleh selalu menghasilkan satu pemenang mutlak.

Hasil harus bergantung pada kriteria yang dipilih.

Contohnya:

- Kendaraan A memiliki tenaga lebih besar.
- Kendaraan B memiliki konsumsi energi lebih efisien.
- Kendaraan A memiliki ground clearance lebih tinggi.
- Kendaraan B memiliki dimensi lebih ringkas.

Sistem harus menampilkan perbedaan secara transparan, bukan membuat kesimpulan bahwa satu kendaraan selalu lebih baik dalam semua kebutuhan.

### 9.2.4. Simulation Results Must Be Deterministic

Hasil simulasi harus berasal dari calculation engine, bukan hasil generasi bebas LLM.

Untuk input dan versi model perhitungan yang sama, sistem harus mampu menghasilkan hasil yang konsisten sesuai toleransi numerik yang ditetapkan.

AI hanya berperan untuk membantu menjelaskan hasil.

### 9.2.5. Actual Measurements and Simulation Results Are Different

Data hasil pengujian kendaraan nyata dari Section 04 tidak boleh dicampur dengan hasil simulasi.

Sistem harus membedakan:

- Manufacturer claimed figures.
- Independent test measurements.
- Instrumented test measurements.
- Calculated values.
- Estimated values.
- Simulation outputs.

Hasil simulasi harus selalu diberi label sebagai hasil simulasi atau estimasi, bukan pengukuran kendaraan nyata.

---

# PART A — VEHICLE COMPARISON DATA MODEL

## 9.3. Comparison Sessions

Satu comparison session mewakili aktivitas pengguna dalam memilih dan membandingkan beberapa kendaraan.

### 9.3.1. Comparison Sessions

**Table: `comparison_sessions`**

Atribut utama:

| Field | Description |
|---|---|
| `comparison_session_id` | Primary identifier |
| `user_id` | FK → `users.user_id`, nullable untuk guest |
| `anonymous_session_ref` | Referensi sesi anonim apabila guest |
| `session_title` | Judul perbandingan |
| `session_description` | Catatan tambahan |
| `session_status` | Status session |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |
| `deleted_at` | Waktu penghapusan jika menggunakan soft deletion |

Status session:

- `draft`
- `active`
- `completed`
- `archived`
- `deleted`

Aturan:

- User terdaftar dapat menyimpan comparison sesuai hak akses.
- Guest dapat menggunakan comparison sementara apabila fitur tersebut diaktifkan.
- Guest tidak otomatis memiliki permanent saved comparison.
- Perpindahan comparison dari guest ke akun terdaftar membutuhkan mekanisme yang aman.

### 9.3.2. Comparison Session Items

**Table: `comparison_session_items`**

Menyimpan kendaraan yang dipilih untuk dibandingkan.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_item_id` | Primary identifier |
| `comparison_session_id` | FK → `comparison_sessions.comparison_session_id` |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id` |
| `display_order` | Urutan kendaraan dalam perbandingan |
| `item_label` | Label tambahan apabila diperlukan |
| `created_at` | Waktu kendaraan ditambahkan |

Satu session dapat memiliki dua atau lebih kendaraan.

Aturan:

- Setiap item harus mengacu pada satu vehicle configuration.
- Kendaraan yang sama tidak boleh dimasukkan dua kali dalam satu session tanpa alasan yang jelas.
- Batas jumlah kendaraan ditentukan oleh konfigurasi produk dan entitlement.
- Pemilihan kendaraan harus mempertahankan market, variant, model year, dan configuration yang tepat.

### 9.3.3. Comparison Context

Satu kendaraan bisa memiliki spesifikasi yang berbeda berdasarkan tahun atau market.

Karena itu, comparison harus menyimpan konteks kendaraan yang digunakan.

Konteks dapat mencakup:

- Model year.
- Generation.
- Variant.
- Configuration.
- Market.
- Powertrain.
- Measurement standard.

Konteks utama diperoleh dari entitas kanonis Section 03 dan Section 04.

---

## 9.4. Comparison Criteria & Metric Definitions

Sistem perlu memiliki katalog kriteria agar perbandingan dapat dikelola secara konsisten.

### 9.4.1. Comparison Criterion Definitions

**Table: `comparison_criterion_definitions`**

Menyimpan daftar kriteria yang dapat digunakan untuk perbandingan.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_criterion_id` | Primary identifier |
| `criterion_code` | Kode kriteria |
| `criterion_name` | Nama kriteria |
| `criterion_group` | Kelompok kriteria |
| `criterion_description` | Penjelasan |
| `value_type` | Tipe data |
| `default_unit_id` | FK → `measurement_units.unit_id`, nullable |
| `comparison_direction` | Arah interpretasi nilai |
| `is_active` | Status kriteria |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Kelompok kriteria dapat mencakup:

**Vehicle Identity**
- Brand.
- Model.
- Generation.
- Variant.
- Model year.

**Engine & Powertrain**
- Engine displacement.
- Maximum power.
- Maximum torque.
- Electric motor power.
- Battery capacity.
- Fuel type.

**Transmission & Drivetrain**
- Transmission type.
- Number of gears.
- Drive type.
- Gear ratios.

**Dimensions & Weight**
- Overall length.
- Width.
- Height.
- Wheelbase.
- Ground clearance.
- Curb weight.
- Payload apabila relevan.

**Performance**
- Acceleration.
- Top speed.
- Braking distance apabila data tersedia.
- Power-to-weight ratio.

**Efficiency**
- Fuel consumption.
- Electric energy consumption.
- Electric driving range.

**Capacity & Features**
- Seating capacity.
- Cargo capacity.
- Safety features.
- Comfort features.
- Technology features.

**Commercial Information**
- Price.
- Market availability.
- Other relevant market information apabila datanya tersedia.

Harga dan informasi komersial harus menggunakan domain data yang memiliki tanggung jawab atas informasi tersebut. Comparison hanya mengambil nilainya sebagai konteks pembanding.

### 9.4.2. Comparison Direction

`comparison_direction` dapat mencakup:

- `higher_is_better`
- `lower_is_better`
- `neutral`
- `context_dependent`

Contoh:

- Maximum power biasanya dapat diurutkan dari lebih tinggi ke lebih rendah.
- Fuel consumption harus memperhatikan format pengukuran, misalnya L/100 km atau km/L.
- Curb weight tidak otomatis lebih baik ketika nilainya lebih rendah.
- Harga dan kapasitas harus disesuaikan dengan kebutuhan pengguna.

Arah perbandingan merupakan panduan interpretasi, bukan keputusan otomatis mengenai kualitas kendaraan.

### 9.4.3. Comparison Session Criteria

**Table: `comparison_session_criteria`**

Menghubungkan kriteria yang dipilih ke comparison session.

Atribut utama:

- `session_criterion_id`
- `comparison_session_id`
- `comparison_criterion_id`
- `display_order`
- `is_enabled`
- `created_at`

Satu session dapat menggunakan sebagian atau seluruh kriteria yang tersedia.

---

## 9.5. Comparison Execution & Snapshots

Comparison session menyimpan pilihan pengguna, sedangkan comparison run menyimpan hasil pemrosesan pada waktu tertentu.

### 9.5.1. Comparison Runs

**Table: `comparison_runs`**

Mewakili satu proses pengolahan perbandingan.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_run_id` | Primary identifier |
| `comparison_session_id` | FK → `comparison_sessions.comparison_session_id` |
| `comparison_engine_version` | Versi logika comparison |
| `run_status` | Status proses |
| `comparability_status` | Status kesetaraan data |
| `generated_at` | Waktu proses |
| `completed_at` | Waktu penyelesaian |
| `run_notes` | Catatan tambahan |

Status run:

- `pending`
- `processing`
- `completed`
- `failed`

Status comparability:

- `fully_comparable`
- `partially_comparable`
- `not_comparable`

Contohnya, dua kendaraan dapat dibandingkan untuk tenaga mesin, tetapi tidak dapat dibandingkan secara langsung untuk konsumsi energi apabila menggunakan standar pengujian yang berbeda tanpa normalisasi yang sesuai.

### 9.5.2. Comparison Vehicle Snapshots

**Table: `comparison_vehicle_snapshots`**

Menyimpan identitas kendaraan yang digunakan dalam satu comparison run.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_vehicle_snapshot_id` | Primary identifier |
| `comparison_run_id` | FK → `comparison_runs.comparison_run_id` |
| `comparison_item_id` | FK → `comparison_session_items.comparison_item_id` |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id` |
| `identity_snapshot` | Snapshot identitas kendaraan |
| `market_context_snapshot` | Snapshot konteks market |
| `specification_revision_context` | Konteks revisi data |
| `created_at` | Waktu pembuatan |

Snapshot harus menyimpan identitas yang diperlukan untuk memahami perbandingan lama walaupun data katalog diperbarui.

### 9.5.3. Comparison Value Snapshots

**Table: `comparison_value_snapshots`**

Menyimpan nilai yang digunakan untuk membandingkan setiap kendaraan.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_value_snapshot_id` | Primary identifier |
| `comparison_vehicle_snapshot_id` | FK → `comparison_vehicle_snapshots.comparison_vehicle_snapshot_id` |
| `comparison_criterion_id` | FK → `comparison_criterion_definitions.comparison_criterion_id` |
| `value_type` | Tipe nilai |
| `numeric_value` | Nilai numerik |
| `text_value` | Nilai teks |
| `boolean_value` | Nilai boolean |
| `json_value` | Nilai terstruktur jika diperlukan |
| `original_unit_id` | FK → `measurement_units.unit_id`, nullable |
| `normalized_numeric_value` | Nilai setelah normalisasi |
| `normalized_unit_id` | FK → `measurement_units.unit_id`, nullable |
| `availability_status` | Status ketersediaan data |
| `comparability_status` | Status kesetaraan |
| `normalization_method` | Metode normalisasi |
| `created_at` | Waktu snapshot |

Status ketersediaan:

- `available`
- `unknown`
- `not_available`
- `not_applicable`
- `unverified`
- `conflicting`

Status comparability:

- `comparable`
- `not_comparable`
- `partially_comparable`
- `insufficient_context`

Sistem harus mempertahankan nilai asli dan nilai normalisasi jika konversi diperlukan.

Contohnya, tenaga yang berasal dari satuan hp dan kW dapat disejajarkan ke satu satuan standar tanpa menghilangkan nilai asli dan konteks sumber.

### 9.5.4. Comparison Value Source References

Nilai comparison harus dapat ditelusuri ke sumber aslinya.

Hubungan menggunakan tabel bertipe:

**`comparison_value_specification_refs`**
- Menghubungkan snapshot ke `configuration_specification_values` dari Section 04.

**`comparison_value_performance_refs`**
- Menghubungkan snapshot ke `vehicle_performance_measurements` dari Section 04.

**`comparison_value_feature_refs`**
- Menghubungkan snapshot ke `configuration_features` dari Section 04.

**`comparison_value_source_evidence`**
- Menghubungkan snapshot ke `source_evidence` dari Section 05.

Satu snapshot dapat memiliki lebih dari satu sumber jika memang diperlukan untuk mendukung atau menjelaskan nilai yang digunakan.

Nilai hasil perhitungan harus mencatat metode dan input yang digunakan, bukan dibuat seolah-olah berasal dari sumber pabrikan.

---

## 9.6. Comparison Analysis & Result Presentation

### 9.6.1. Comparison Result Summaries

**Table: `comparison_result_summaries`**

Menyimpan ringkasan hasil comparison.

Atribut utama:

| Field | Description |
|---|---|
| `comparison_summary_id` | Primary identifier |
| `comparison_run_id` | FK → `comparison_runs.comparison_run_id` |
| `summary_type` | Jenis ringkasan |
| `summary_title` | Judul |
| `summary_content` | Isi ringkasan |
| `generation_method` | Metode pembuatan |
| `summary_status` | Status ringkasan |
| `created_at` | Waktu pembuatan |

`summary_type` dapat mencakup:

- `overall_summary`
- `performance_summary`
- `efficiency_summary`
- `dimension_summary`
- `feature_summary`
- `market_summary`
- `other`

`generation_method`:

- `rule_based`
- `ai_assisted`
- `manually_reviewed`

Ringkasan yang dibuat dengan AI bukan data kanonis dan harus mengikuti aturan Section 08.

### 9.6.2. Comparison AI Analysis Links

**Table: `comparison_ai_analysis_links`**

Menghubungkan hasil comparison dengan permintaan AI jika pengguna meminta penjelasan lebih lanjut.

Atribut utama:

- `comparison_ai_analysis_link_id`
- `comparison_run_id`
- `ai_request_id`
- `analysis_purpose`
- `created_at`

AI dapat menjelaskan perbedaan karakteristik kendaraan, tetapi angka yang ditampilkan tetap berasal dari comparison snapshot dan data teknis sumber.

### 9.6.3. Comparison Interpretation Rules

- Sistem tidak boleh menciptakan pemenang mutlak tanpa kriteria.
- Kriteria yang tidak sebanding harus ditandai.
- Data yang belum tersedia tidak boleh dihitung sebagai nol.
- Data resmi dan hasil pengujian independen harus diberi label berbeda.
- Satuan harus diselaraskan sebelum membandingkan nilai.
- Context model year, generation, variant, dan market harus dipertahankan.
- AI-generated explanations harus dibedakan dari hasil perhitungan atau nilai sumber.

---

# PART B — RACE & PERFORMANCE SIMULATOR DATA MODEL

## 9.7. Simulator Architecture & Data Ownership

Simulator merupakan domain tersendiri yang memiliki calculation engine, konfigurasi simulasi, hasil, dan riwayatnya sendiri.

Simulator menggunakan data dari Automotive Encyclopedia sebagai input, tetapi tidak mengambil alih pengelolaan spesifikasi kendaraan.

Batas tanggung jawab:

| Data | Owner |
|---|---|
| Vehicle identity | Section 03 |
| Vehicle technical specifications | Section 04 |
| Actual performance measurements | Section 04 |
| Vehicle media | Section 06 |
| Racing circuit identity and layouts | Section 07 |
| Simulation setup | Section 09 |
| Simulation input snapshots | Section 09 |
| Calculation model and version | Section 09 |
| Simulation results | Section 09 |
| Telemetry and replay data | Section 09 |
| AI result explanation | Section 08 |

Hasil simulasi tidak boleh ditulis kembali sebagai actual performance measurements.

---

## 9.8. Simulation Types & Competition Modes

### 9.8.1. Simulation Types

**Table: `simulation_types`**

Menyimpan jenis simulasi yang didukung oleh platform.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_type_id` | Primary identifier |
| `type_code` | Kode simulasi |
| `type_name` | Nama simulasi |
| `type_description` | Penjelasan |
| `participant_minimum` | Jumlah minimum peserta |
| `participant_maximum` | Jumlah maksimum peserta |
| `type_status` | Status ketersediaan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Jenis awal dan pengembangan:

- `drag_race`
- `acceleration_test`
- `circuit_race`
- `other`

Drag Race merupakan prioritas awal. Circuit Race disiapkan sebagai pengembangan lanjutan setelah model perhitungan awal tervalidasi.

### 9.8.2. Simulation Modes

**Table: `simulation_modes`**

Membedakan cara pengguna mengatur kompetisi atau sesi simulasi.

Atribut utama:

- `simulation_mode_id`
- `mode_code`
- `mode_name`
- `mode_description`
- `is_active`
- `created_at`

Mode utama:

**Class-Balanced Race**
- Kendaraan harus memenuhi kriteria kelas yang ditentukan.
- Peserta dikelompokkan berdasarkan ruleset yang berlaku.
- Hasil kompetisi dibandingkan dalam kelas yang sesuai.
- Kelas ditentukan berdasarkan aturan yang dapat dikonfigurasi dan divalidasi.

**Custom Unrestricted Race**
- Pengguna dapat memilih kendaraan tanpa kewajiban berada pada kelas kompetisi yang sama.
- Sistem tetap memvalidasi data kendaraan dan parameter simulasi.
- Perbedaan kemampuan kendaraan tidak disamarkan.
- Hasil tetap harus menyatakan asumsi dan keterbatasan model.

Unrestricted berarti tidak dibatasi oleh kelas kompetisi, bukan berarti pengguna dapat mengirim input teknis yang tidak valid.

---

## 9.9. Competition Classes & Rules

### 9.9.1. Simulation Rule Sets

**Table: `simulation_rule_sets`**

Menyimpan kumpulan aturan kelas dan konfigurasi kompetisi.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_rule_set_id` | Primary identifier |
| `rule_set_code` | Kode aturan |
| `rule_set_name` | Nama ruleset |
| `rule_set_version` | Versi aturan |
| `simulation_type_id` | FK → `simulation_types.simulation_type_id` |
| `rule_set_description` | Penjelasan |
| `rule_set_status` | Status |
| `created_at` | Waktu pembuatan |

Ruleset dapat berubah seiring perkembangan model simulasi dan kebijakan kompetisi.

Riwayat versi harus dipertahankan agar sesi sebelumnya dapat dipahami berdasarkan aturan yang berlaku pada saat itu.

### 9.9.2. Simulation Competition Classes

**Table: `simulation_competition_classes`**

Menyimpan kategori kelas kendaraan yang digunakan pada balanced race.

Atribut utama:

| Field | Description |
|---|---|
| `competition_class_id` | Primary identifier |
| `simulation_rule_set_id` | FK → `simulation_rule_sets.simulation_rule_set_id` |
| `class_code` | Kode kelas |
| `class_name` | Nama kelas |
| `class_description` | Penjelasan |
| `eligibility_rule_snapshot` | Snapshot aturan kelayakan |
| `class_status` | Status |
| `created_at` | Waktu pembuatan |

Aturan kelas dapat menggunakan kriteria seperti:

- Power-to-weight ratio.
- Maximum power.
- Vehicle category.
- Powertrain type.
- Drivetrain.
- Parameter teknis lain yang relevan dengan model kompetisi.

Nilai batas kelas tidak ditetapkan secara permanen pada tahap data modeling. Penentuannya memerlukan evaluasi desain kompetisi dan kemampuan calculation engine.

`eligibility_rule_snapshot` harus memiliki struktur yang divalidasi backend, bukan mengeksekusi kode bebas dari database.

### 9.9.3. Class Eligibility Records

**Table: `simulation_class_eligibility_records`**

Mencatat hasil evaluasi kelayakan kendaraan terhadap kelas tertentu.

Atribut utama:

- `class_eligibility_id`
- `competition_class_id`
- `vehicle_configuration_id`
- `eligibility_status`
- `evaluation_snapshot`
- `evaluated_at`

Status:

- `eligible`
- `not_eligible`
- `insufficient_data`
- `pending_review`

Data ini dapat digunakan untuk membantu pengguna menemukan kendaraan yang memenuhi syarat kelas.

Perubahan spesifikasi kendaraan atau ruleset dapat menyebabkan evaluasi ulang.

---

## 9.10. Simulation Sessions & Participants

### 9.10.1. Simulation Sessions

**Table: `simulation_sessions`**

Mewakili satu sesi simulasi yang dibuat pengguna.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_session_id` | Primary identifier |
| `user_id` | FK → `users.user_id`, nullable untuk guest |
| `anonymous_session_ref` | Referensi sesi anonim sementara |
| `simulation_type_id` | FK → `simulation_types.simulation_type_id` |
| `simulation_mode_id` | FK → `simulation_modes.simulation_mode_id` |
| `simulation_rule_set_id` | FK → `simulation_rule_sets.simulation_rule_set_id`, nullable |
| `competition_class_id` | FK → `simulation_competition_classes.competition_class_id`, nullable |
| `session_name` | Nama sesi |
| `session_status` | Status sesi |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Status sesi:

- `draft`
- `ready`
- `running`
- `completed`
- `failed`
- `cancelled`
- `archived`

Aturan:

- Class-balanced race wajib menggunakan ruleset dan kelas yang sesuai.
- Custom unrestricted race tidak wajib memilih kelas.
- Setiap session harus memiliki tipe simulasi yang valid.
- Session hanya dapat dijalankan apabila seluruh input wajib tersedia dan lolos validasi.

### 9.10.2. Simulation Participants

**Table: `simulation_participants`**

Menyimpan kendaraan yang ikut dalam satu sesi simulasi.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_participant_id` | Primary identifier |
| `simulation_session_id` | FK → `simulation_sessions.simulation_session_id` |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id` |
| `participant_order` | Urutan peserta |
| `participant_label` | Label kendaraan |
| `participant_status` | Status peserta |
| `created_at` | Waktu penambahan |

Pada baseline Drag Race, jumlah peserta adalah dua kendaraan sesuai PRD.

Struktur participant tetap dibuat fleksibel agar dapat mendukung jumlah peserta berbeda pada tipe simulasi berikutnya.

### 9.10.3. Participant Class Assignment

**Table: `simulation_participant_class_assignments`**

Menyimpan kelas yang diberikan kepada peserta untuk satu sesi.

Atribut utama:

- `participant_class_assignment_id`
- `simulation_participant_id`
- `competition_class_id`
- `eligibility_status`
- `assigned_at`

Pada class-balanced race, seluruh peserta harus memenuhi kelas kompetisi yang dipilih.

Pada custom unrestricted race, class assignment tidak diwajibkan.

---

## 9.11. Simulation Parameters & Setup

Simulator membutuhkan parameter yang dapat bervariasi berdasarkan jenis simulasi dan konfigurasi kendaraan.

Parameter dipisahkan menjadi:

1. Parameter tingkat sesi.
2. Parameter tingkat kendaraan atau peserta.
3. Kondisi lingkungan.
4. Konfigurasi lintasan jika jenis simulasi menggunakannya.

### 9.11.1. Simulation Parameter Definitions

**Table: `simulation_parameter_definitions`**

Menyimpan definisi parameter yang dapat digunakan simulator.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_parameter_id` | Primary identifier |
| `parameter_code` | Kode parameter |
| `parameter_name` | Nama parameter |
| `parameter_scope` | Lingkup parameter |
| `value_type` | Tipe nilai |
| `unit_id` | FK → `measurement_units.unit_id`, nullable |
| `parameter_description` | Penjelasan |
| `validation_rules` | Aturan validasi |
| `default_value` | Nilai default apabila ditetapkan |
| `is_required` | Apakah wajib |
| `is_active` | Status penggunaan |

`parameter_scope`:

- `session`
- `vehicle`
- `environment`
- `track`

Contoh parameter:

**Race Configuration**
- Distance.
- Start type.
- Initial speed.
- Number of runs jika didukung.

**Vehicle Setup**
- Vehicle mass override apabila diizinkan.
- Tire grip setting apabila didukung.
- Gearbox or gearing configuration apabila didukung.
- Drivetrain-related setup apabila tersedia.

**Environment**
- Ambient temperature.
- Air pressure.
- Humidity.
- Wind condition apabila didukung.
- Surface condition.

Parameter yang benar-benar tersedia harus mengikuti kemampuan model perhitungan, bukan sekadar ditampilkan oleh UI.

### 9.11.2. Simulation Parameter Values

**Table: `simulation_parameter_values`**

Menyimpan nilai parameter yang dipilih untuk satu sesi.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_parameter_value_id` | Primary identifier |
| `simulation_session_id` | FK → `simulation_sessions.simulation_session_id` |
| `simulation_participant_id` | FK → `simulation_participants.simulation_participant_id`, nullable |
| `simulation_parameter_id` | FK → `simulation_parameter_definitions.simulation_parameter_id` |
| `numeric_value` | Nilai numerik |
| `text_value` | Nilai teks |
| `boolean_value` | Nilai boolean |
| `json_value` | Nilai terstruktur jika diperlukan |
| `unit_id` | FK → `measurement_units.unit_id`, nullable |
| `value_origin` | Asal nilai |
| `created_at` | Waktu pencatatan |
| `updated_at` | Waktu pembaruan |

`value_origin` dapat mencakup:

- `catalog`
- `user_input`
- `system_default`
- `calculated`
- `estimated`

Aturan:

- Nilai harus sesuai dengan `value_type`.
- Satuan harus sesuai dengan definisi parameter.
- Parameter tingkat kendaraan harus mengacu pada participant terkait.
- Parameter tingkat sesi dan lingkungan tidak boleh diisi tanpa validasi.
- Override harus dinyatakan sebagai input simulasi, bukan perubahan spesifikasi kanonis kendaraan.

### 9.11.3. Vehicle Setup & Data Overrides

Parameter dari Section 04 menjadi baseline data kendaraan.

Apabila pengguna mengubah setup untuk simulasi, sistem harus menyimpan nilai yang digunakan sebagai input simulasi.

Contohnya:

- Berat kendaraan yang dimodifikasi untuk eksperimen.
- Konfigurasi ban yang didukung model.
- Pengaturan tertentu yang dapat memengaruhi hasil.

Override hanya berlaku untuk simulation run terkait.

Nilai override tidak boleh mengubah `configuration_specification_values` atau data teknis kanonis.

---

## 9.12. Simulation Model & Calculation Engine Versions

### 9.12.1. Simulation Models

**Table: `simulation_models`**

Menyimpan identitas model perhitungan.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_model_id` | Primary identifier |
| `model_code` | Kode model |
| `model_name` | Nama model |
| `simulation_type_id` | FK → `simulation_types.simulation_type_id` |
| `model_description` | Penjelasan |
| `model_status` | Status penggunaan |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

### 9.12.2. Simulation Model Versions

**Table: `simulation_model_versions`**

Menyimpan versi perhitungan yang digunakan dalam setiap simulasi.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_model_version_id` | Primary identifier |
| `simulation_model_id` | FK → `simulation_models.simulation_model_id` |
| `version_number` | Nomor versi |
| `algorithm_version` | Versi algoritma |
| `calculation_method` | Metode perhitungan |
| `supported_parameters` | Parameter yang didukung |
| `model_assumptions` | Asumsi model |
| `known_limitations` | Keterbatasan model |
| `validation_status` | Status validasi |
| `release_status` | Status penggunaan |
| `created_at` | Waktu pembuatan |

Setiap perubahan besar pada perhitungan harus menghasilkan versi baru.

Versi model lama harus tetap tersedia sebagai referensi untuk hasil simulasi historis.

### 9.12.3. Calculation Model Integrity

Sistem harus memastikan:

- Model hanya menerima parameter yang didukung.
- Input divalidasi sebelum kalkulasi.
- Versi model tercatat pada hasil simulasi.
- Asumsi dan keterbatasan model dapat diketahui.
- Hasil dapat direproduksi berdasarkan input snapshot.
- Penggantian model tidak mengubah hasil historis yang sudah disimpan.

Detail formula dan persamaan fisika akan ditentukan melalui dokumentasi perhitungan khusus simulator, bukan diputuskan hanya dari desain database.

---

## 9.13. Simulation Runs & Input Snapshots

Simulation session menyimpan konfigurasi pengguna, sedangkan simulation run mewakili satu eksekusi calculation engine.

### 9.13.1. Simulation Runs

**Table: `simulation_runs`**

Atribut utama:

| Field | Description |
|---|---|
| `simulation_run_id` | Primary identifier |
| `simulation_session_id` | FK → `simulation_sessions.simulation_session_id` |
| `simulation_model_version_id` | FK → `simulation_model_versions.simulation_model_version_id` |
| `run_number` | Nomor percobaan |
| `run_status` | Status proses |
| `input_snapshot_hash` | Hash keseluruhan input |
| `calculation_duration_ms` | Durasi perhitungan |
| `error_category` | Kategori kesalahan |
| `started_at` | Waktu mulai |
| `completed_at` | Waktu selesai |
| `created_at` | Waktu pembuatan |

Status run:

- `queued`
- `running`
- `completed`
- `failed`
- `cancelled`

Retry menghasilkan run baru dengan nomor percobaan berbeda.

### 9.13.2. Simulation Vehicle Input Snapshots

**Table: `simulation_vehicle_input_snapshots`**

Menyimpan snapshot data teknis untuk setiap peserta.

Atribut utama:

| Field | Description |
|---|---|
| `vehicle_input_snapshot_id` | Primary identifier |
| `simulation_run_id` | FK → `simulation_runs.simulation_run_id` |
| `simulation_participant_id` | FK → `simulation_participants.simulation_participant_id` |
| `vehicle_configuration_id` | FK → `vehicle_configurations.vehicle_configuration_id` |
| `vehicle_data_snapshot` | Snapshot data yang digunakan |
| `data_hash` | Hash snapshot |
| `created_at` | Waktu snapshot |

Snapshot dapat mencakup:

- Vehicle identity.
- Mass and dimensions yang relevan.
- Engine or electric motor parameters.
- Power and torque data.
- Transmission and gear ratios.
- Drivetrain.
- Tires dan parameter teknis lainnya jika tersedia.
- User overrides yang telah divalidasi.

### 9.13.3. Simulation Vehicle Input References

Untuk menjaga provenance, snapshot dapat memiliki referensi bertipe terhadap sumber data kanonis.

Tabel yang direncanakan:

**`simulation_vehicle_input_specification_refs`**
- FK ke `simulation_vehicle_input_snapshots`.
- FK ke `configuration_specification_values` dari Section 04.

**`simulation_vehicle_input_performance_refs`**
- FK ke `simulation_vehicle_input_snapshots`.
- FK ke `vehicle_performance_measurements` dari Section 04.

**`simulation_vehicle_input_component_refs`**
- FK ke `simulation_vehicle_input_snapshots`.
- FK ke `configuration_components` dari Section 04 apabila parameter berkaitan dengan komponen.

**`simulation_vehicle_input_evidence`**
- FK ke input snapshot.
- FK ke `source_evidence` dari Section 05.

Snapshot tetap menyimpan nilai yang benar-benar dipakai. Referensi di atas membantu menelusuri dari mana nilai tersebut diperoleh.

### 9.13.4. Simulation Environment Snapshots

**Table: `simulation_environment_snapshots`**

Menyimpan kondisi lingkungan yang digunakan ketika simulasi berjalan.

Atribut utama:

- `environment_snapshot_id`
- `simulation_run_id`
- `environment_snapshot`
- `conditions_hash`
- `created_at`

Contoh isi:

- Ambient temperature.
- Air pressure.
- Humidity.
- Wind condition.
- Surface condition.

Parameter yang tidak didukung oleh calculation engine tidak boleh dianggap memengaruhi hasil.

### 9.13.5. Simulation Track Snapshots

**Table: `simulation_track_snapshots`**

Menyimpan konteks track ketika simulasi menggunakan lintasan atau sirkuit tertentu.

Atribut utama:

| Field | Description |
|---|---|
| `track_snapshot_id` | Primary identifier |
| `simulation_run_id` | FK → `simulation_runs.simulation_run_id` |
| `racing_circuit_id` | FK → `racing_circuits.racing_circuit_id`, nullable |
| `circuit_layout_id` | FK → `circuit_layouts.circuit_layout_id`, nullable |
| `track_data_snapshot` | Snapshot parameter lintasan |
| `data_hash` | Hash snapshot |
| `created_at` | Waktu pembuatan |

Drag Race baseline tidak harus menggunakan sirkuit dari Section 07.

Referensi sirkuit digunakan ketika jenis simulasi dan model yang mendukungnya telah tersedia.

---

## 9.14. Simulation Validation & Job Execution

### 9.14.1. Simulation Validation Results

**Table: `simulation_validation_results`**

Mencatat hasil validasi input sebelum kalkulasi dijalankan.

Atribut utama:

- `simulation_validation_id`
- `simulation_session_id`
- `simulation_run_id`, nullable apabila validasi dilakukan sebelum run dibuat
- `validation_status`
- `validation_summary`
- `validated_at`

Status:

- `valid`
- `invalid`
- `valid_with_warnings`

### 9.14.2. Simulation Validation Issues

**Table: `simulation_validation_issues`**

Menyimpan masalah input yang ditemukan.

Atribut utama:

- `validation_issue_id`
- `simulation_validation_id`
- `parameter_code`
- `issue_code`
- `severity`
- `issue_message`
- `created_at`

Contoh masalah:

- Missing vehicle specification.
- Unsupported powertrain input.
- Invalid measurement unit.
- Missing tire parameters apabila diwajibkan model.
- Unsupported race configuration.
- Invalid distance.
- Insufficient data for calculation.

Jika data kendaraan tidak mencukupi, sistem harus menolak parameter yang tidak dapat diproses atau menggunakan asumsi yang secara eksplisit dinyatakan dan didukung model.

### 9.14.3. Simulation Job Lifecycle

Pekerjaan simulasi dapat dijalankan melalui background worker.

Alur konseptual:

1. Pengguna membuat simulation session.
2. Sistem memvalidasi akses dan parameter.
3. Sistem membuat simulation run.
4. Input kendaraan dan lingkungan disnapshot.
5. Run masuk antrean pekerjaan.
6. Worker mengambil job.
7. Calculation engine menjalankan model.
8. Output dan telemetry disimpan.
9. Run ditandai completed atau failed.
10. Hasil tersedia untuk ditampilkan dan diputar ulang.

Retry tidak boleh menghasilkan duplikasi hasil yang membingungkan atau mengubah run historis yang sudah selesai.

---

## 9.15. Simulation Results & Performance Outputs

### 9.15.1. Simulation Run Results

**Table: `simulation_run_results`**

Menyimpan ringkasan hasil untuk satu run.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_result_id` | Primary identifier |
| `simulation_run_id` | FK → `simulation_runs.simulation_run_id` |
| `outcome_status` | Status hasil |
| `winning_participant_id` | FK → `simulation_participants.simulation_participant_id`, nullable |
| `result_summary` | Ringkasan hasil |
| `result_unit_context` | Konteks satuan |
| `created_at` | Waktu pembuatan |

`outcome_status` dapat mencakup:

- `completed`
- `winner_determined`
- `tie`
- `inconclusive`
- `insufficient_data`

Hasil dapat berupa tidak ada pemenang apabila model atau input tidak cukup untuk menentukan perbedaan yang dapat dipercaya.

### 9.15.2. Simulation Participant Results

**Table: `simulation_participant_results`**

Menyimpan hasil tiap kendaraan dalam satu simulation run.

Atribut utama:

| Field | Description |
|---|---|
| `participant_result_id` | Primary identifier |
| `simulation_result_id` | FK → `simulation_run_results.simulation_result_id` |
| `simulation_participant_id` | FK → `simulation_participants.simulation_participant_id` |
| `elapsed_time_seconds` | Waktu tempuh |
| `final_speed_mps` | Kecepatan akhir |
| `distance_meters` | Jarak hasil |
| `result_position` | Posisi hasil |
| `result_status` | Status hasil peserta |
| `created_at` | Waktu pembuatan |

Nilai hanya diisi ketika didukung oleh model dan hasil perhitungan.

### 9.15.3. Result Splits

**Table: `simulation_result_splits`**

Menyimpan hasil pada titik jarak atau checkpoint tertentu.

Atribut utama:

- `result_split_id`
- `participant_result_id`
- `split_distance_meters`
- `elapsed_time_seconds`
- `speed_mps`
- `split_label`
- `created_at`

Contoh checkpoint:

- 1/8 mile.
- 1/4 mile.
- 1/2 mile.
- 1 mile.

Jarak checkpoint dapat berubah sesuai konfigurasi simulasi.

Baseline drag race mengikuti quarter-mile 402,336 meter sebagaimana ditetapkan PRD. Jarak lain menjadi pilihan yang hanya tersedia apabila sudah didukung dan divalidasi oleh model simulasi.

### 9.15.4. Result Interpretation & Assumptions

Hasil simulasi harus dapat menjelaskan:

- Kendaraan yang digunakan.
- Parameter kendaraan.
- Kondisi simulasi.
- Jarak balapan.
- Jenis start.
- Versi calculation engine.
- Asumsi model.
- Keterbatasan hasil.

Hasil simulasi tidak boleh ditampilkan tanpa label yang membedakannya dari hasil pengujian kendaraan nyata.

---

## 9.16. Telemetry & Replay Data

### 9.16.1. Simulation Telemetry Samples

**Table: `simulation_telemetry_samples`**

Menyimpan data time-series yang dihasilkan calculation engine.

Atribut utama:

| Field | Description |
|---|---|
| `telemetry_sample_id` | Primary identifier |
| `simulation_run_id` | FK → `simulation_runs.simulation_run_id` |
| `simulation_participant_id` | FK → `simulation_participants.simulation_participant_id` |
| `sample_index` | Urutan sample |
| `elapsed_time_seconds` | Waktu simulasi |
| `distance_meters` | Jarak |
| `position_meters` | Posisi apabila didukung |
| `speed_mps` | Kecepatan |
| `acceleration_mps2` | Akselerasi |
| `engine_rpm` | RPM mesin apabila relevan |
| `torque_nm` | Torsi |
| `power_kw` | Tenaga |
| `throttle_percentage` | Throttle apabila tersedia |
| `brake_percentage` | Brake apabila tersedia |
| `created_at` | Waktu pembuatan |

Telemetry hanya mencakup channel yang memang dihasilkan oleh model simulasi.

Nilai yang tidak relevan atau tidak tersedia tidak boleh dibuat seolah-olah diukur.

Setiap sample memiliki urutan dan waktu agar dapat digunakan untuk membangun visualisasi dan replay.

### 9.16.2. Telemetry Sampling Integrity

- Sample harus memiliki urutan yang konsisten.
- Satuan harus distandardisasi.
- Waktu dan jarak harus konsisten dengan hasil simulasi.
- Data tidak boleh berubah hanya karena pengguna mengubah playback speed.
- Sampling interval harus mengikuti konfigurasi dan kebutuhan model.
- Data besar dapat dioptimalkan melalui batching atau penyimpanan terstruktur sesuai hasil pengukuran performa.

### 9.16.3. Simulation Replay Records

**Table: `simulation_replay_records`**

Menyimpan metadata untuk fitur replay.

Atribut utama:

| Field | Description |
|---|---|
| `simulation_replay_id` | Primary identifier |
| `simulation_run_id` | FK → `simulation_runs.simulation_run_id` |
| `replay_type` | Jenis replay |
| `replay_status` | Status replay |
| `replay_data_version` | Versi format replay |
| `available_playback_speeds` | Kecepatan playback yang didukung |
| `created_at` | Waktu pembuatan |
| `updated_at` | Waktu pembaruan |

Replay utama dibuat dari telemetry dan output perhitungan.

Replay bukan rekaman video balapan nyata.

### 9.16.4. Replay Playback Rules

Kecepatan playback awal yang ditetapkan PRD:

- 0.5x
- 1x
- 2x
- 4x

Perubahan playback speed hanya mengubah penyajian visual.

Hasil perhitungan, elapsed time, posisi, dan telemetry asli tidak boleh berubah.

Visualisasi replay harus menggunakan data hasil calculation engine agar animasi tetap sesuai dengan hasil simulasi.

### 9.16.5. External Racing Videos

Video eksternal yang berkaitan dengan balapan bukan replay simulasi TORQMETRA.

Referensi video eksternal tetap dikelola melalui struktur media Section 06, khususnya `external_media_references`.

Penggunaannya harus memperhatikan:

- Sumber.
- Hak penggunaan.
- Attribution.
- Status embed.
- Kebijakan provider video.

---

## 9.17. Simulator–AI Integration

AI dapat membantu pengguna memahami hasil simulasi.

Contohnya:

- Mengapa kendaraan A lebih cepat?
- Bagaimana pengaruh berat terhadap akselerasi?
- Mengapa kendaraan listrik menghasilkan karakter akselerasi berbeda?
- Apa keterbatasan model yang digunakan?

Integrasi dilakukan melalui `ai_requests` di Section 08.

Jika diperlukan, hasil simulasi dapat dihubungkan menggunakan:

**Table: `simulation_ai_explanation_links`**

Atribut utama:

- `simulation_ai_explanation_link_id`
- `simulation_run_id`
- `ai_request_id`
- `explanation_purpose`
- `created_at`

AI mengambil hasil simulasi dan snapshot yang relevan sebagai konteks.

Aturan:

- AI tidak menghitung ulang hasil utama secara bebas.
- AI tidak mengubah telemetry.
- AI tidak mengubah input snapshot.
- AI harus membedakan fakta input, output calculation engine, dan interpretasi.
- Angka pada jawaban AI harus dapat ditelusuri ke hasil simulasi yang relevan.

---

## 9.18. Data Integrity & Business Rules

### 9.18.1. Comparison Rules

1. Setiap comparison item harus merujuk pada `vehicle_configuration_id` yang valid.
2. Kriteria harus memiliki definisi dan tipe nilai yang jelas.
3. Satuan harus dinormalisasi sebelum membandingkan nilai numerik.
4. Model year, generation, variant, configuration, dan market harus dipertahankan.
5. Data unavailable tidak boleh dianggap sebagai nilai nol.
6. Nilai dari sumber atau standar berbeda tidak boleh digabungkan tanpa konteks.
7. Comparison run historis harus mempertahankan snapshot data yang digunakan.
8. AI-generated analysis tidak boleh menggantikan sumber nilai teknis.

### 9.18.2. Simulation Rules

1. Setiap session harus memiliki simulation type dan mode yang valid.
2. Drag Race baseline menggunakan dua peserta.
3. Class-balanced race harus mengikuti ruleset dan eligibility yang berlaku.
4. Custom unrestricted race tidak wajib menggunakan class assignment.
5. Semua konfigurasi tetap harus lolos validasi model.
6. Input kendaraan harus mengacu pada konfigurasi kanonis atau override yang divalidasi.
7. Setiap run harus menyimpan model version dan input snapshot.
8. Run yang gagal tidak boleh menghasilkan result yang ditampilkan sebagai completed.
9. Hasil simulasi harus dibedakan dari pengukuran kendaraan nyata.
10. Telemetry harus konsisten dengan output calculation engine.
11. Replay tidak boleh mengubah hasil perhitungan.
12. Circuit Race hanya dapat dijalankan apabila model dan data lintasan sudah mendukungnya.

### 9.18.3. Historical Integrity

- Perubahan spesifikasi kanonis tidak mengubah snapshot comparison lama.
- Perubahan spesifikasi kanonis tidak mengubah hasil simulation run lama.
- Perubahan ruleset tidak mengubah sesi historis.
- Perubahan calculation model menghasilkan versi baru.
- Hasil dan telemetry lama tetap mengacu pada run serta model version yang digunakan.

### 9.18.4. Access & Ownership

- User terdaftar hanya dapat mengakses session miliknya kecuali ada permission khusus.
- Guest menggunakan referensi sesi anonim sementara apabila guest execution diaktifkan.
- Saved comparison dan simulation history mengikuti hak akses Section 02.
- Data personal tidak otomatis dapat diakses publik.
- Administrasi data mengikuti permission dan audit policy.

---

## 9.19. Indexing & Performance Considerations

Comparison dan simulator membutuhkan query yang berbeda.

Comparison banyak membaca data kendaraan dan menyusun nilai lintas konfigurasi. Simulator membutuhkan penyimpanan hasil run, telemetry, dan akses historis.

Index yang direncanakan:

| Table | Suggested Index |
|---|---|
| `comparison_sessions` | `user_id`, `session_status`, `updated_at` |
| `comparison_session_items` | `comparison_session_id`, `vehicle_configuration_id` |
| `comparison_session_criteria` | `comparison_session_id`, `comparison_criterion_id` |
| `comparison_runs` | `comparison_session_id`, `run_status`, `generated_at` |
| `comparison_vehicle_snapshots` | `comparison_run_id`, `vehicle_configuration_id` |
| `comparison_value_snapshots` | `comparison_vehicle_snapshot_id`, `comparison_criterion_id` |
| `comparison_result_summaries` | `comparison_run_id`, `summary_type` |
| `simulation_sessions` | `user_id`, `simulation_type_id`, `session_status`, `created_at` |
| `simulation_participants` | `simulation_session_id`, `vehicle_configuration_id` |
| `simulation_class_eligibility_records` | `competition_class_id`, `vehicle_configuration_id` |
| `simulation_parameter_values` | `simulation_session_id`, `simulation_parameter_id` |
| `simulation_runs` | `simulation_session_id`, `run_status`, `started_at` |
| `simulation_vehicle_input_snapshots` | `simulation_run_id`, `simulation_participant_id` |
| `simulation_environment_snapshots` | `simulation_run_id` |
| `simulation_track_snapshots` | `simulation_run_id`, `racing_circuit_id` |
| `simulation_run_results` | `simulation_run_id`, `outcome_status` |
| `simulation_participant_results` | `simulation_result_id`, `simulation_participant_id` |
| `simulation_result_splits` | `participant_result_id`, `split_distance_meters` |
| `simulation_telemetry_samples` | `simulation_run_id`, `simulation_participant_id`, `sample_index` |
| `simulation_replay_records` | `simulation_run_id`, `replay_status` |

### Performance Strategy

- Comparison data harus menggunakan pagination atau batas jumlah item yang wajar.
- Snapshot hasil lama tidak perlu menghitung ulang seluruh spesifikasi setiap kali dibuka.
- Simulator calculation harus dijalankan di worker jika membutuhkan proses berat.
- Telemetry ditampilkan secara bertahap sesuai kebutuhan visualisasi.
- Replay tidak boleh memuat seluruh telemetry secara berlebihan sebelum dibutuhkan.
- Penyimpanan telemetry dapat dioptimalkan setelah volume dan pola query diketahui.
- Partitioning atau strategi khusus time-series dapat dipertimbangkan apabila data telemetry berkembang besar.
- Cache dapat digunakan untuk data referensi yang stabil, tetapi tidak boleh merusak konsistensi input dan hasil simulasi.

---

## 9.20. Example Data Scenarios

### Scenario A — Membandingkan Dua Mobil

Pengguna memilih dua kendaraan:

- Kendaraan A.
- Kendaraan B.

Kemudian memilih kriteria tenaga, torsi, berat, konsumsi bahan bakar, dimensi, dan fitur.

Sistem:

1. Membuat `comparison_sessions`.
2. Menambahkan dua `comparison_session_items`.
3. Menghubungkan kriteria yang dipilih.
4. Membuat `comparison_runs`.
5. Mengambil data dari Section 04.
6. Menyimpan identitas dan nilai yang digunakan melalui comparison snapshots.
7. Melakukan normalisasi satuan jika diperlukan.
8. Menentukan status comparability.
9. Menyajikan tabel perbedaan.

Jika satu kendaraan tidak mempunyai data untuk suatu kriteria, nilai tersebut ditampilkan sebagai unavailable atau unknown, bukan nol.

### Scenario B — Membandingkan Spesifikasi Antar-Market

Pengguna membandingkan dua varian model yang sama dari market berbeda.

Sistem harus mempertahankan:

- Market.
- Model year.
- Variant.
- Configuration.
- Powertrain.
- Sumber spesifikasi.

Sistem tidak boleh menganggap kedua kendaraan identik hanya karena nama modelnya sama.

### Scenario C — Class-Balanced Drag Race

Pengguna memilih mode class-balanced.

Sistem:

1. Membuat simulation session.
2. Memilih `drag_race`.
3. Memilih mode `class_balanced`.
4. Mengambil ruleset yang tersedia.
5. Menentukan kelas kompetisi.
6. Memvalidasi eligibility setiap kendaraan.
7. Memilih dua kendaraan yang memenuhi kelas.
8. Menentukan jarak dan konfigurasi race.
9. Menyimpan input snapshot.
10. Menjalankan calculation engine.
11. Menyimpan participant results dan telemetry.
12. Menyediakan replay berdasarkan hasil.

Apabila kendaraan tidak memenuhi kelas, sistem harus memberikan informasi validasi yang jelas.

### Scenario D — Custom Unrestricted Drag Race

Pengguna memilih dua kendaraan dengan performa yang berbeda jauh.

Sistem:

1. Membuat session dengan mode `custom_unrestricted`.
2. Pengguna memilih dua konfigurasi kendaraan.
3. Sistem memvalidasi data input kedua kendaraan.
4. Pengguna menentukan parameter race yang didukung.
5. Sistem membuat input snapshots.
6. Calculation engine menjalankan simulasi.
7. Sistem menyimpan hasil dan telemetry.
8. Hasil ditampilkan dengan asumsi dan batasan model.

Pengguna bebas memilih kendaraan lintas kelas, tetapi sistem tetap menolak input yang tidak didukung oleh calculation engine.

### Scenario E — Membandingkan Hasil Beberapa Jarak

Pengguna menjalankan simulasi dengan jarak yang tersedia seperti:

- 1/8 mile.
- 1/4 mile.
- 1/2 mile.
- 1 mile.

Sistem menyimpan konfigurasi jarak dan hasil setiap run.

Setiap hasil dapat menampilkan elapsed time dan speed output jika didukung calculation engine.

Baseline awal tetap menggunakan quarter-mile sesuai PRD.

### Scenario F — Replay & Telemetry

Setelah simulasi selesai, pengguna membuka replay.

Sistem mengambil:

- Simulation run.
- Participant results.
- Telemetry samples.
- Replay metadata.

Pengguna dapat memilih kecepatan playback 0.5x, 1x, 2x, atau 4x.

Perubahan kecepatan hanya memengaruhi tampilan animasi. Nilai hasil dan telemetry tetap menggunakan data asli yang dihitung.

### Scenario G — AI Explaining a Simulation

Pengguna bertanya:

"Mengapa kendaraan A menang?"

Sistem menghubungkan simulation run ke AI request.

AI membaca:

- Snapshot input kendaraan.
- Kondisi simulasi.
- Hasil calculation engine.
- Telemetry.
- Sumber spesifikasi yang relevan.

AI memberikan penjelasan yang dapat ditelusuri tanpa menciptakan nilai hasil baru.

---

## 9.21. Data Lifecycle & Maintenance

| Data Type | Lifecycle |
|---|---|
| Comparison Sessions | Disimpan sesuai ownership dan retention |
| Comparison Session Items | Mengikuti lifecycle session |
| Comparison Criteria | Dipelihara sebagai referensi platform |
| Comparison Runs | Dipertahankan sebagai riwayat perbandingan |
| Comparison Snapshots | Dipertahankan untuk konsistensi historis |
| Comparison Summaries | Mengikuti comparison run |
| Simulation Sessions | Disimpan sesuai ownership dan kebijakan |
| Simulation Participants | Mengikuti simulation session |
| Simulation Rulesets | Dipertahankan dengan versi historis |
| Simulation Parameter Definitions | Dipelihara sebagai katalog parameter |
| Simulation Runs | Dipertahankan sebagai riwayat eksekusi |
| Simulation Input Snapshots | Dipertahankan untuk reproduksibilitas |
| Simulation Model Versions | Dipertahankan sebagai referensi historis |
| Simulation Results | Dipertahankan sesuai kebutuhan riwayat |
| Telemetry Samples | Dipertahankan berdasarkan kebutuhan replay dan audit |
| Replay Records | Mengikuti simulation run |
| Simulation AI Links | Mengikuti riwayat integrasi AI |

Penghapusan session tidak boleh langsung menghilangkan data hasil yang diwajibkan untuk audit atau kebijakan penyimpanan.

Data personal harus mengikuti aturan penghapusan akun dan retensi dari Section 02 serta kebijakan Security.

---

## 9.22. Open Decisions & Future Refinement

Hal-hal yang masih perlu diselesaikan ketika implementasi Comparison dan Simulator dimulai:

1. **Comparison Criteria Priorities:** Kriteria yang tersedia pada versi awal dan kriteria lanjutan.
2. **Comparison Metric Normalization:** Aturan normalisasi nilai, satuan, serta standar pengujian.
3. **Comparison Scoring:** Apakah sistem memerlukan scoring tambahan atau cukup menyajikan perbandingan berbasis kriteria.
4. **Commercial Data Integration:** Sumber dan struktur harga kendaraan serta informasi market apabila fitur tersebut diaktifkan.
5. **Simulation Physics Model:** Formula fisika, parameter, asumsi, dan batasan Drag Race.
6. **Vehicle Data Requirements:** Parameter kendaraan minimum yang diperlukan agar simulasi dapat dijalankan.
7. **Competition Class Design:** Jumlah kelas, batas kelayakan, dan versi ruleset class-balanced race.
8. **Custom Race Configuration:** Jarak, start type, surface, weather, dan parameter yang benar-benar didukung.
9. **Tire & Drivetrain Modeling:** Tingkat detail model traksi, ban, gearing, dan drivetrain.
10. **Telemetry Sampling Rate:** Frekuensi pengambilan sample dan kebutuhan penyimpanan.
11. **Replay Visualization:** Format data replay, interpolation, dan mekanisme visualisasi.
12. **Circuit Race Expansion:** Parameter lintasan, elevation, braking zone, dan karakteristik permukaan.
13. **Simulation Validation Dataset:** Data hasil pengujian nyata yang dapat digunakan untuk memvalidasi calculation engine.
14. **Performance & Capacity:** Batas concurrency worker dan penggunaan resource berdasarkan hasil pengukuran.

Keputusan di atas tidak boleh dianggap sudah final sebelum diuji atau disetujui secara eksplisit.

---

## 9.23. Final Design Decisions

Keputusan utama Section 09:

1. Vehicle Comparison dan Race & Performance Simulator merupakan dua domain berbeda.
2. Kedua domain menggunakan data kendaraan kanonis dari Section 03 dan Section 04.
3. Comparison menyimpan session, selected vehicles, criteria, runs, snapshots, normalized values, dan summaries.
4. Data comparison harus mempertahankan konteks generation, variant, model year, configuration, serta market.
5. Data tidak tersedia atau tidak sebanding harus ditandai, bukan dipaksakan menjadi angka.
6. AI dapat membantu menjelaskan hasil comparison, tetapi bukan sumber nilai teknis.
7. Simulator memiliki simulation types, modes, sessions, participants, parameter definitions, dan model versions.
8. Simulator mendukung class-balanced race dan custom unrestricted race.
9. Drag Race baseline menggunakan dua kendaraan, standing start, dan quarter-mile 402,336 meter sesuai PRD.
10. Class-balanced race menggunakan ruleset dan eligibility yang dapat dikelola serta diverifikasi.
11. Custom unrestricted race memperbolehkan kendaraan lintas kelas, tetapi tetap tunduk pada validasi model.
12. Setiap simulation run menyimpan input snapshot, kondisi, dan versi calculation engine.
13. Hasil simulasi, telemetry, dan replay merupakan data turunan milik domain Simulator.
14. Hasil simulasi tidak boleh dicampur dengan actual performance measurements.
15. Replay menggunakan output calculation engine dan tidak mengubah hasil saat playback speed berubah.
16. Circuit Race disiapkan sebagai pengembangan lanjutan dengan referensi ke Section 07.
17. AI hanya membantu menjelaskan hasil; kalkulasi numerik tetap menjadi tanggung jawab calculation engine.

**Hasil akhir yang diharapkan:** TORQMETRA memiliki fondasi data perbandingan kendaraan dan simulator yang terstruktur, dapat ditelusuri, menjaga konteks teknis, serta mampu mempertahankan hasil historis secara konsisten. Sistem dapat berkembang dari comparison dan Drag Race awal menuju analisis kendaraan yang lebih kaya serta simulasi motorsport yang lebih kompleks.

# SECTION 10 — USER WORKSPACE, GARAGE & OWNERSHIP DATA MODEL

## 10.1. Tujuan dan Ruang Lingkup

User Workspace & Personal Garage merupakan domain yang mengelola ruang personal pengguna di TORQMETRA.

Domain ini memungkinkan pengguna menyimpan kendaraan, mengatur koleksi, mencatat informasi pribadi terkait kendaraan, menyimpan hasil aktivitas, dan mengakses kembali informasi yang pernah mereka gunakan.

Berbeda dengan Automotive Encyclopedia yang menyimpan informasi kendaraan kanonis, User Workspace menyimpan hubungan dan informasi personal pengguna terhadap kendaraan maupun fitur TORQMETRA.

Contohnya:
- Automotive Encyclopedia menyimpan spesifikasi Toyota Avanza berdasarkan konfigurasi kendaraan yang benar.
- Personal Garage menyimpan bahwa seorang pengguna memasukkan konfigurasi Toyota Avanza tertentu ke dalam garasinya.
- Pengguna dapat menandai kendaraan tersebut sebagai kendaraan yang dimiliki, digunakan, diinginkan, atau sekadar favorit.
- Pengguna dapat menambahkan catatan pribadi tanpa mengubah data resmi kendaraan dalam Encyclopedia.

### Tujuan utama

1. Menyediakan ruang personal bagi pengguna yang telah login.
2. Mengelola Personal Garage dan koleksi kendaraan.
3. Menyimpan kendaraan, konten, dan informasi yang ingin diakses kembali.
4. Mengelola catatan dan informasi personal terkait kendaraan.
5. Menyimpan referensi hasil perbandingan dan simulasi.
6. Menghubungkan pengguna dengan aktivitas modifikasi dan pembelajaran.
7. Menampilkan riwayat aktivitas yang relevan.
8. Mengelola notifikasi dan riwayat komunikasi feedback.
9. Menjaga privasi serta kepemilikan data personal pengguna.

---

## 10.2. Prinsip Dasar Data Model

### A. Pemisahan Canonical Data dan Personal Data

Data kendaraan resmi dan data personal pengguna harus disimpan secara terpisah.

| Jenis Data | Lokasi | Contoh |
|---|---|---|
| Canonical Vehicle Data | Section 03–05 | Nama model, generasi, varian, spesifikasi, sumber |
| User Garage Data | Section 10 | Kendaraan yang disimpan pengguna |
| Ownership Information | Section 10 | Status kepemilikan, tahun pembelian, odometer pribadi |
| Maintenance Records | Maintenance Domain | Catatan servis dan perawatan |
| Modification Builds | Modification Domain | Konfigurasi modifikasi pengguna |
| Comparison Results | Section 09 | Hasil perbandingan kendaraan |
| Simulation Results | Section 09 | Hasil simulasi balap |

Informasi personal tidak boleh mengubah data kanonis.

Sebagai contoh, jika pengguna mencatat bahwa kendaraannya telah dimodifikasi, perubahan tersebut tidak boleh mengubah spesifikasi standar kendaraan dalam Automotive Encyclopedia.

### B. Setiap Data Personal Memiliki Pemilik

Setiap record personal harus memiliki relasi yang jelas terhadap `user_id`.

Aturan dasarnya:

- Pengguna hanya dapat mengakses data personal miliknya.
- Pengguna tidak boleh mengubah data personal pengguna lain.
- Akses administrator harus mengikuti permission dan kebutuhan operasional yang sah.
- Data personal tidak otomatis menjadi data publik.
- Penghapusan atau penonaktifan akun harus mengikuti kebijakan lifecycle dan retensi data.

### C. Personal Garage Bukan Sekadar Daftar Kendaraan

Personal Garage harus mendukung lebih dari sekadar menyimpan kendaraan.

Pengguna dapat:
- Menambahkan kendaraan dari Automotive Encyclopedia.
- Menentukan status hubungan dengan kendaraan.
- Membuat koleksi kendaraan.
- Menambahkan catatan dan label.
- Melihat informasi kepemilikan personal.
- Menghubungkan kendaraan dengan aktivitas terkait.
- Menghapus kendaraan dari garasi tanpa menghapus data kendaraan kanonis.

### D. Riwayat Harus Mempertahankan Konteks

Aktivitas yang disimpan harus tetap dapat dipahami ketika pengguna membukanya kembali.

Contohnya, hasil simulasi harus tetap mengacu pada snapshot input, konfigurasi kendaraan, dan versi calculation model yang digunakan ketika simulasi dijalankan.

Perubahan data kendaraan atau konfigurasi saat ini tidak boleh secara diam-diam mengubah riwayat hasil sebelumnya.

---

## 10.3. Personal Workspace Overview

Personal Workspace merupakan titik masuk bagi pengguna untuk mengakses informasi dan aktivitas personal.

### Komponen utama

1. **Workspace Dashboard**
   - Ringkasan aktivitas pengguna.
   - Ringkasan Personal Garage.
   - Kendaraan yang baru ditambahkan.
   - Aktivitas terakhir.
   - Konten atau item yang disimpan.
   - Informasi notifikasi yang belum dibaca.

2. **My Garage**
   - Kendaraan yang dimiliki.
   - Kendaraan yang sedang digunakan.
   - Kendaraan yang diinginkan.
   - Kendaraan favorit.
   - Koleksi kendaraan personal.

3. **Saved Items**
   - Kendaraan tersimpan.
   - Konten atau artikel yang di-bookmark.
   - Materi pembelajaran tersimpan.
   - Informasi lain yang mendukung fitur penyimpanan.

4. **My Activities**
   - Riwayat perbandingan.
   - Riwayat simulasi.
   - Aktivitas pembelajaran.
   - Aktivitas personal lainnya.

5. **My Records**
   - Catatan kendaraan.
   - Informasi kepemilikan.
   - Referensi catatan perawatan.
   - Referensi konfigurasi modifikasi.

6. **Inbox & Notifications**
   - Notifikasi sistem.
   - Pemberitahuan aktivitas.
   - Tanggapan Admin terhadap feedback.
   - Status feedback yang dikirim pengguna.

Dashboard tidak perlu menyimpan seluruh ringkasan tersebut sebagai data duplikat. Sebagian besar informasi dapat dibentuk dari query terhadap domain terkait.

---

## 10.4. Personal Garage & Vehicle Membership

Personal Garage merupakan fitur inti dalam domain ini.

Pengguna dapat memasukkan kendaraan yang berasal dari Automotive Encyclopedia ke dalam garasi personal.

### 10.4.1. Vehicle Relationship Status

Status hubungan pengguna dengan kendaraan harus dibedakan.

| Status | Penjelasan |
|---|---|
| `owned` | Kendaraan yang dicatat pengguna sebagai miliknya |
| `in_use` | Kendaraan yang sedang digunakan pengguna |
| `wanted` | Kendaraan yang ingin dimiliki pengguna |
| `previously_owned` | Kendaraan yang pernah dimiliki sebelumnya |
| `favorite` | Kendaraan yang ditandai sebagai favorit |

Status hubungan dengan kendaraan dan tanda favorit sebaiknya dipisahkan.

Alasannya, pengguna dapat memiliki kendaraan sekaligus menandainya sebagai favorit. Dengan demikian, `is_favorite` lebih tepat menjadi atribut tersendiri daripada menjadi status kepemilikan.

Satu kendaraan dapat memiliki satu status hubungan utama pada satu entri garasi, tetapi status favorit dapat diaktifkan atau dinonaktifkan secara terpisah.

### 10.4.2. Tabel `user_garage_entries`

Tabel ini menyimpan hubungan antara pengguna dan kendaraan yang dimasukkan ke Personal Garage.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations |
| `relationship_status` | ENUM | Status hubungan pengguna dengan kendaraan |
| `is_favorite` | BOOLEAN | Penanda kendaraan favorit |
| `display_name` | VARCHAR | Nama khusus yang diberikan pengguna, opsional |
| `purchase_year` | SMALLINT | Tahun pembelian, opsional |
| `current_odometer_value` | DECIMAL | Catatan jarak tempuh pribadi, opsional |
| `current_odometer_unit_id` | UUID | FK → measurement_units, opsional |
| `ownership_started_at` | DATE | Tanggal mulai kepemilikan jika diketahui |
| `ownership_ended_at` | DATE | Tanggal berakhirnya kepemilikan jika relevan |
| `notes` | TEXT | Catatan singkat personal, opsional |
| `created_at` | TIMESTAMP | Waktu kendaraan ditambahkan |
| `updated_at` | TIMESTAMP | Waktu pembaruan terakhir |
| `deleted_at` | TIMESTAMP | Penanda soft deletion jika digunakan |

**Relasi:**
- Satu user dapat memiliki banyak garage entries.
- Satu vehicle configuration dapat disimpan oleh banyak user.
- Satu garage entry mengacu pada satu konfigurasi kendaraan kanonis.

**Aturan penting:**
- `vehicle_configuration_id` harus mengacu pada konfigurasi yang valid.
- Kombinasi user dan konfigurasi kendaraan perlu memiliki aturan duplikasi yang jelas.
- Pengguna dapat menyimpan konfigurasi yang sama kembali jika memang terdapat kebutuhan untuk beberapa catatan kendaraan fisik yang berbeda; apabila kebutuhan tersebut belum tersedia, gunakan satu entri per konfigurasi terlebih dahulu.
- Data kepemilikan merupakan informasi yang dicatat pengguna, bukan bukti kepemilikan resmi.
- `current_odometer_value` harus selalu memiliki konteks satuan.
- Status `previously_owned` harus tetap dapat mempertahankan catatan historis yang relevan.

**Catatan mengenai identitas kendaraan fisik:**

Pada baseline awal, Personal Garage berfokus pada hubungan pengguna dengan konfigurasi kendaraan dari Encyclopedia. Sistem belum perlu mengumpulkan VIN, nomor registrasi, nomor rangka, atau dokumen legal kendaraan.

Jika di masa depan TORQMETRA membutuhkan pengelolaan beberapa unit kendaraan fisik yang memiliki identitas masing-masing, hal tersebut dapat dikembangkan melalui model entitas kepemilikan kendaraan fisik tersendiri.

---

## 10.5. Personal Vehicle Collections

Selain menyimpan kendaraan satu per satu, pengguna dapat mengelompokkannya ke dalam koleksi.

Contoh:
- My Dream Cars
- Daily Vehicles
- Japanese Sports Cars
- Electric Vehicles
- Off-Road Collection
- Cars I Want to Buy

Koleksi bersifat personal dan tidak mengubah kategori kendaraan kanonis.

### 10.5.1. Tabel `user_collections`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `name` | VARCHAR | Nama koleksi |
| `description` | TEXT | Deskripsi koleksi |
| `visibility` | ENUM | `private`, `unlisted`, `public` |
| `cover_media_asset_id` | UUID | FK → media_assets, opsional |
| `display_order` | INTEGER | Urutan koleksi |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |
| `deleted_at` | TIMESTAMP | Penanda penghapusan |

### 10.5.2. Tabel `user_collection_vehicle_items`

Menghubungkan koleksi dengan kendaraan yang berasal dari Personal Garage.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `collection_id` | UUID | FK → user_collections |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `display_order` | INTEGER | Urutan kendaraan |
| `added_at` | TIMESTAMP | Waktu penambahan |

**Relasi:**
- Satu koleksi dapat memiliki banyak kendaraan.
- Satu kendaraan dalam garasi dapat masuk ke beberapa koleksi.
- Satu collection item hanya boleh menghubungkan satu koleksi dengan satu garage entry.

### 10.5.3. Aturan Koleksi

- Koleksi harus dimiliki oleh user yang membuatnya.
- Pengguna tidak boleh memasukkan garage entry milik pengguna lain.
- Nama koleksi dapat disesuaikan.
- Koleksi dapat diubah, diarsipkan, atau dihapus.
- Menghapus koleksi tidak otomatis menghapus kendaraan dari Personal Garage.
- Menghapus garage entry harus menangani relasi item koleksi secara konsisten.
- Koleksi publik hanya dapat ditampilkan jika pengguna secara eksplisit mengizinkan publikasi.

---

## 10.6. Saved Vehicles, Bookmarks & Saved Content

TORQMETRA perlu membedakan antara kendaraan yang masuk Personal Garage dan kendaraan atau konten yang hanya disimpan untuk dilihat kembali.

Contohnya:
- Pengguna menyimpan mobil sport untuk referensi.
- Pengguna menandai sebuah artikel sebagai bookmark.
- Pengguna menyimpan materi pembelajaran.
- Pengguna menyimpan informasi komponen untuk dipelajari kemudian.

Tidak semua kendaraan yang disimpan harus dianggap sebagai kendaraan yang dimiliki atau digunakan.

### 10.6.1. Pemisahan Konsep

| Konsep | Fungsi |
|---|---|
| Personal Garage | Mengelola hubungan pengguna dengan kendaraan |
| Favorite Vehicle | Menandai kendaraan sebagai favorit |
| Saved Vehicle | Menyimpan kendaraan untuk akses kembali |
| Bookmark | Menyimpan konten atau materi tertentu |
| Collection | Mengorganisasikan item ke dalam kelompok personal |

### 10.6.2. Tabel `user_saved_vehicles`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations |
| `saved_at` | TIMESTAMP | Waktu penyimpanan |

Kendaraan yang hanya disimpan sebagai referensi tidak harus memiliki entri Personal Garage.

### 10.6.3. Tabel `user_content_bookmarks`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `content_id` | UUID | FK ke entitas konten yang ditetapkan pada Section 11 |
| `bookmark_note` | TEXT | Catatan opsional |
| `created_at` | TIMESTAMP | Waktu bookmark |

Konten yang disimpan dapat mencakup artikel, materi pembelajaran, panduan, atau konten otomotif lain yang mendukung fitur bookmark.

Relasi dengan konten harus mengikuti identitas entitas pada Content & Learning Domain, bukan membuat salinan konten di Section 10.

### 10.6.4. Aturan Penyimpanan

- Setiap saved item dimiliki oleh satu user.
- Item yang sama tidak boleh tersimpan berulang tanpa alasan yang jelas.
- Pengguna dapat menghapus item dari daftar tersimpan.
- Menghapus bookmark tidak menghapus konten aslinya.
- Menghapus saved vehicle tidak menghapus konfigurasi kendaraan dari Encyclopedia.
- Jika konten sumber tidak lagi tersedia, sistem harus dapat menampilkan status bahwa item tersebut tidak tersedia.

---

## 10.7. Vehicle Notes & Personal Records

Pengguna dapat menambahkan informasi personal yang berkaitan dengan kendaraan di garasinya.

Contoh:
- Catatan kondisi kendaraan.
- Catatan rencana pembelian.
- Informasi perubahan penggunaan.
- Catatan pengalaman berkendara.
- Catatan pemeriksaan pribadi.
- Informasi tambahan yang ingin diingat pengguna.

Catatan ini bukan pengganti data spesifikasi resmi atau dokumen verifikasi kendaraan.

### 10.7.1. Tabel `user_vehicle_notes`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `title` | VARCHAR | Judul catatan |
| `content` | TEXT | Isi catatan |
| `note_type` | ENUM | Jenis catatan |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |
| `deleted_at` | TIMESTAMP | Penanda penghapusan |

Contoh `note_type`:
- `general`
- `ownership`
- `condition`
- `purchase_plan`
- `inspection`
- `other`

Catatan yang berkaitan dengan servis, perawatan terjadwal, atau biaya perawatan secara terstruktur sebaiknya dikelola oleh Maintenance & Ownership Domain.

### 10.7.2. Prinsip Catatan Personal

- Catatan hanya dapat diakses oleh pemiliknya.
- Isi catatan tidak menjadi data publik secara otomatis.
- Catatan tidak mengubah spesifikasi kanonis.
- Catatan harus dapat diperbarui atau dihapus oleh pemiliknya.
- Jika catatan memuat media atau dokumen, file mengikuti aturan Media & Asset Management pada Section 06.

---

## 10.8. Saved Comparison & Analysis History

Pengguna dapat menyimpan hasil perbandingan kendaraan dan membukanya kembali melalui Workspace.

Data hasil perbandingan tetap dikelola oleh Section 09. Section 10 hanya menyimpan hubungan kepemilikan dan status penyimpanan bagi pengguna.

### 10.8.1. Tabel `user_saved_comparisons`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `comparison_id` | UUID | FK → vehicle_comparisons |
| `display_name` | VARCHAR | Nama khusus untuk riwayat |
| `is_pinned` | BOOLEAN | Penanda item penting |
| `saved_at` | TIMESTAMP | Waktu penyimpanan |

**Relasi:**
- Satu user dapat menyimpan banyak comparison.
- Satu comparison dapat memiliki relasi penyimpanan sesuai aturan kepemilikan pada Section 09.
- Hasil comparison tetap menjadi tanggung jawab domain Comparison.

### 10.8.2. Aturan

- Data kendaraan yang dibandingkan harus tetap mempertahankan konteks konfigurasi, generasi, tahun, dan market.
- Hasil historis harus merujuk pada snapshot yang digunakan.
- Penghapusan item dari Workspace tidak otomatis menghapus data kanonis kendaraan.
- Jika comparison atau snapshot sudah tidak tersedia, sistem harus menampilkan status yang sesuai dan tidak membuat ulang hasil historis seolah-olah identik.

---

## 10.9. Saved Simulation & Race History

Pengguna dapat mengakses kembali simulasi yang pernah dilakukan.

Riwayat tersebut dapat menampilkan:
- Kendaraan yang digunakan.
- Jenis simulasi.
- Parameter simulasi.
- Kondisi lingkungan.
- Hasil utama.
- Asumsi perhitungan.
- Versi calculation model.
- Replay atau telemetry apabila masih tersedia.

Seluruh data perhitungan, execution run, result, telemetry, dan replay tetap dikelola oleh Section 09.

### 10.9.1. Tabel `user_saved_simulations`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `simulation_session_id` | UUID | FK → simulation_sessions |
| `simulation_result_id` | UUID | FK → simulation_results |
| `display_name` | VARCHAR | Nama khusus simulasi |
| `is_pinned` | BOOLEAN | Penanda simulasi penting |
| `saved_at` | TIMESTAMP | Waktu penyimpanan |

### 10.9.2. Prinsip Penyimpanan Simulasi

1. Input dan konfigurasi historis harus tetap dapat ditelusuri.
2. Versi calculation model harus dipertahankan.
3. Snapshot kendaraan tidak boleh berubah karena pembaruan Encyclopedia.
4. Replay harus merepresentasikan hasil perhitungan yang sebenarnya.
5. Jika telemetry atau replay tidak lagi tersedia, informasi tersebut harus ditampilkan sebagai tidak tersedia.
6. Pengguna hanya dapat mengakses hasil simulasi yang memang menjadi hak aksesnya.
7. Menyimpan atau menghapus referensi dari Workspace tidak boleh merusak hasil simulasi yang masih digunakan oleh domain lain.

---

## 10.10. Modification Builds & Garage Integration

Pengguna dapat menyimpan beberapa konfigurasi modifikasi untuk kendaraan yang ada di Personal Garage.

Contohnya:
- Street Build.
- Track Build.
- Off-Road Build.
- Daily Performance Build.
- Restoration Project.

Namun, entitas dan detail konfigurasi modifikasi tidak perlu dibuat ulang di Section 10.

Modification & Tuning Domain bertanggung jawab atas:
- Identitas modification build.
- Komponen yang direncanakan atau dipasang.
- Kecocokan komponen.
- Informasi teknis modifikasi.
- Estimasi dampak performa.
- Catatan biaya modifikasi jika tersedia.

Section 10 bertanggung jawab menghubungkan build tersebut dengan pengguna dan kendaraan dalam garasi.

### 10.10.1. Tabel `user_garage_modification_builds`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `modification_build_id` | UUID | FK ke Modification Build Domain |
| `display_name` | VARCHAR | Nama khusus build |
| `is_pinned` | BOOLEAN | Penanda build penting |
| `linked_at` | TIMESTAMP | Waktu pengaitan |

**Aturan:**
- Satu kendaraan dapat memiliki beberapa build.
- Build yang berbeda tidak boleh saling menimpa.
- Konfigurasi modifikasi tidak mengubah identitas kendaraan standar.
- Build harus tetap memiliki hubungan yang jelas dengan kendaraan dan pemiliknya.
- Detail komponen dan biaya tetap mengikuti domain modifikasi.

---

## 10.11. Learning Activity & Progress

Workspace menyediakan akses ke aktivitas pembelajaran pengguna dalam Automotive Learning Center.

Pengguna dapat:
- Menyimpan materi pembelajaran.
- Melihat materi yang pernah dibuka.
- Menandai progres pembelajaran.
- Melanjutkan materi yang belum selesai.
- Melihat riwayat pembelajaran.

Konten, kategori, dan struktur pembelajaran dikelola oleh Automotive Learning Domain. Section 10 menyimpan progres personal pengguna terhadap konten tersebut.

### 10.11.1. Tabel `user_learning_progress`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `learning_content_id` | UUID | FK ke entitas learning content pada Section 11 |
| `progress_status` | ENUM | Status pembelajaran |
| `progress_percentage` | DECIMAL | Persentase progres jika relevan |
| `last_position` | JSONB | Posisi atau bagian terakhir yang dibuka, jika diperlukan |
| `started_at` | TIMESTAMP | Waktu mulai |
| `last_accessed_at` | TIMESTAMP | Akses terakhir |
| `completed_at` | TIMESTAMP | Waktu selesai, opsional |

Contoh `progress_status`:
- `not_started`
- `in_progress`
- `completed`
- `paused`

### 10.11.2. Aturan Progres

- Progres dimiliki oleh user.
- Progres tidak menjadi sertifikasi kompetensi.
- Materi yang diperbarui harus tetap memiliki mekanisme penanganan progres yang jelas.
- Penghapusan materi tidak boleh menyebabkan data progres yang rusak.
- Persentase progres hanya digunakan jika jenis materi mendukung pengukuran tersebut.

---

## 10.12. Personal Activity & History

TORQMETRA membutuhkan riwayat aktivitas agar pengguna dapat menemukan kembali pekerjaan dan aktivitas sebelumnya.

Contoh:
- Menambahkan kendaraan ke garasi.
- Menyimpan kendaraan.
- Membuat koleksi.
- Membuka hasil perbandingan.
- Menjalankan simulasi.
- Menyelesaikan materi pembelajaran.
- Mengirim feedback.
- Memperbarui catatan personal.

### 10.12.1. Tabel `user_activity_events`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `activity_type` | VARCHAR | Jenis aktivitas |
| `activity_domain` | VARCHAR | Domain sumber aktivitas |
| `description` | TEXT | Ringkasan aktivitas |
| `reference_type` | VARCHAR | Jenis entitas yang dirujuk |
| `reference_id` | UUID | ID referensi entitas |
| `metadata` | JSONB | Informasi tambahan non-authoritative |
| `created_at` | TIMESTAMP | Waktu aktivitas |

Contoh jenis aktivitas:
- `vehicle_added_to_garage`
- `vehicle_saved`
- `collection_created`
- `comparison_saved`
- `simulation_completed`
- `learning_completed`
- `feedback_submitted`

**Catatan relasi:** `reference_type` dan `reference_id` di sini digunakan sebagai referensi navigasi pada activity log, bukan sebagai relasi utama yang menjamin integritas data. Hubungan bisnis yang membutuhkan foreign key tetap harus menggunakan relasi bertipe pada domain masing-masing.

### 10.12.2. Prinsip Activity History

- Activity history tidak menggantikan tabel sumber.
- Data aktivitas tidak boleh menjadi sumber kebenaran untuk status kepemilikan atau hasil simulasi.
- Aktivitas harus memiliki batas retensi.
- Informasi sensitif tidak boleh dimasukkan ke metadata tanpa kebutuhan yang jelas.
- Aktivitas yang dihapus atau kedaluwarsa tidak boleh merusak entitas sumber.

---

## 10.13. Feedback Inbox & Notification Center

Workspace menyediakan pusat notifikasi dan akses terhadap riwayat feedback pengguna.

### 10.13.1. Feedback History

Pengguna yang login dapat melihat feedback yang pernah dikirim dan status tindak lanjutnya.

Contoh status:
- Submitted
- Under Review
- In Progress
- Responded
- Resolved
- Closed

Entitas feedback utama, komunikasi, dan proses penanganan tetap dikelola oleh Administration & Content Management Domain pada Section 12.

Section 10 hanya menyediakan relasi dan tampilan personal agar pengguna dapat mengakses feedback miliknya.

Feedback yang dikirim oleh guest tetap mengikuti mekanisme identifikasi dan pengelolaan guest feedback, bukan otomatis menjadi record milik akun pengguna.

### 10.13.2. Tabel `user_notifications`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `notification_type` | VARCHAR | Jenis notifikasi |
| `title` | VARCHAR | Judul notifikasi |
| `message` | TEXT | Isi ringkas |
| `source_domain` | VARCHAR | Domain asal |
| `source_reference_type` | VARCHAR | Jenis sumber |
| `source_reference_id` | UUID | ID sumber |
| `is_read` | BOOLEAN | Status sudah dibaca |
| `read_at` | TIMESTAMP | Waktu dibaca |
| `created_at` | TIMESTAMP | Waktu notifikasi dibuat |
| `expires_at` | TIMESTAMP | Masa berlaku jika diterapkan |

Contoh notifikasi:
- Admin memberikan tanggapan terhadap feedback.
- Status feedback berubah.
- Pengingat aktivitas personal.
- Informasi penting terkait Workspace.

Referensi sumber pada notifikasi merupakan pointer untuk navigasi, bukan pengganti relasi bisnis utama pada domain sumber.

### 10.13.3. Aturan Notifikasi

- Notifikasi harus memiliki penerima yang jelas.
- Pengguna hanya dapat membaca notifikasi miliknya.
- Status dibaca harus tersimpan.
- Notifikasi tidak boleh mengandung informasi rahasia secara berlebihan.
- Notifikasi yang sudah tidak relevan dapat kedaluwarsa sesuai kebijakan.
- Preferensi kanal dan jenis notifikasi mengikuti pengaturan pengguna pada Section 02.
- Notifikasi tidak boleh menjadi satu-satunya tempat menyimpan informasi feedback atau perubahan status.

---

## 10.14. User Preferences & Privacy Boundary

Pengaturan profil, preferensi, dan privasi pengguna sudah memiliki fondasi pada Section 02 — Identity & Access.

Karena itu, Section 10 tidak membuat ulang tabel profil atau preferensi.

Pembagian tanggung jawab:

| Informasi | Domain Pemilik |
|---|---|
| User account | Section 02 |
| User profile | Section 02 |
| Language preference | Section 02 |
| Theme preference | Section 02 |
| Notification preferences | Section 02 |
| Privacy settings | Section 02 |
| Personal Garage | Section 10 |
| Personal collections | Section 10 |
| Saved items | Section 10 |
| Personal notes | Section 10 |
| Activity history | Section 10 |

### Aturan privasi

1. Data Personal Garage bersifat private secara default.
2. Data kepemilikan kendaraan tidak otomatis ditampilkan ke publik.
3. Koleksi dapat menjadi public atau unlisted hanya jika pengguna memilihnya.
4. Informasi kendaraan pribadi tidak boleh digunakan sebagai data kanonis Encyclopedia tanpa proses kontribusi dan verifikasi yang terpisah.
5. Informasi pribadi tidak boleh digunakan untuk melatih model AI secara otomatis.
6. Penggunaan data untuk analitik harus mengikuti kebijakan privasi dan minimisasi data.
7. Setiap operasi harus memeriksa autentikasi, authorization, dan ownership.

---

## 10.15. Entity Relationship Overview

Hubungan utama antarentitas pada Section 10:

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `users` | `user_garage_entries` | One-to-Many |
| `vehicle_configurations` | `user_garage_entries` | One-to-Many |
| `users` | `user_collections` | One-to-Many |
| `user_collections` | `user_collection_vehicle_items` | One-to-Many |
| `user_garage_entries` | `user_collection_vehicle_items` | One-to-Many |
| `users` | `user_saved_vehicles` | One-to-Many |
| `vehicle_configurations` | `user_saved_vehicles` | One-to-Many |
| `users` | `user_content_bookmarks` | One-to-Many |
| `users` | `user_vehicle_notes` | One-to-Many |
| `user_garage_entries` | `user_vehicle_notes` | One-to-Many |
| `users` | `user_saved_comparisons` | One-to-Many |
| `vehicle_comparisons` | `user_saved_comparisons` | One-to-Many sesuai aturan kepemilikan |
| `users` | `user_saved_simulations` | One-to-Many |
| `simulation_sessions` | `user_saved_simulations` | One-to-Many sesuai aturan kepemilikan |
| `users` | `user_garage_modification_builds` | One-to-Many |
| `user_garage_entries` | `user_garage_modification_builds` | One-to-Many |
| `users` | `user_learning_progress` | One-to-Many |
| `users` | `user_activity_events` | One-to-Many |
| `users` | `user_notifications` | One-to-Many |

Relasi lintas-domain harus menggunakan foreign key yang mengarah pada entitas yang benar jika hubungan tersebut merupakan relasi bisnis utama.

Referensi navigasi atau activity log dapat menggunakan reference metadata, tetapi tidak boleh menggantikan relasi utama yang membutuhkan integritas referensial.

---

## 10.16. Data Integrity & Ownership Rules

Aturan integritas utama:

### A. User Ownership

- Setiap data personal wajib memiliki `user_id`.
- Semua operasi baca dan tulis harus memeriksa kepemilikan.
- Tidak boleh mengandalkan filter frontend sebagai mekanisme keamanan.
- Foreign key dan validasi backend harus menjaga konsistensi hubungan data.

### B. Vehicle Reference

- Garage entry harus mengacu pada `vehicle_configurations` yang valid.
- Data kendaraan tidak boleh disalin ke tabel personal hanya untuk menampilkan nama atau spesifikasinya.
- Perubahan canonical data tidak boleh menghapus hubungan personal secara diam-diam.

### C. Duplicate Prevention

- User tidak boleh membuat duplikasi yang tidak disengaja pada saved vehicles.
- Satu koleksi tidak boleh berisi item kendaraan yang sama berulang tanpa aturan yang jelas.
- Satu user tidak boleh menyimpan comparison atau simulation reference yang sama berulang tanpa kebutuhan khusus.

### D. Deletion & Lifecycle

- Penghapusan garage entry tidak menghapus kendaraan dari Encyclopedia.
- Penghapusan koleksi tidak menghapus garage entry.
- Penghapusan bookmark tidak menghapus konten sumber.
- Penghapusan saved reference tidak otomatis menghapus hasil perbandingan atau simulasi.
- Penghapusan akun mengikuti proses retensi, penghapusan, atau anonimisasi yang telah ditetapkan.
- Soft deletion dapat digunakan ketika riwayat atau pemulihan masih dibutuhkan, tetapi tidak menggantikan kebijakan penghapusan data permanen.

### E. Historical Context

- Saved comparison harus mempertahankan snapshot yang relevan.
- Saved simulation harus mempertahankan model version dan input snapshot.
- Catatan kepemilikan harus mempertahankan konteks waktu apabila dibutuhkan.
- Perubahan pada data saat ini tidak boleh menulis ulang riwayat tanpa mekanisme revisi yang jelas.

---

## 10.17. Indexing & Query Considerations

Index awal yang disarankan:

| Table | Index | Tujuan |
|---|---|---|
| `user_garage_entries` | `(user_id, created_at)` | Mengambil daftar kendaraan pengguna |
| `user_garage_entries` | `(user_id, relationship_status)` | Filter status kendaraan |
| `user_garage_entries` | `(user_id, is_favorite)` | Filter kendaraan favorit |
| `user_collections` | `(user_id, created_at)` | Mengambil koleksi pengguna |
| `user_collection_vehicle_items` | `(collection_id, display_order)` | Menampilkan isi koleksi |
| `user_saved_vehicles` | `(user_id, saved_at)` | Mengambil kendaraan tersimpan |
| `user_content_bookmarks` | `(user_id, created_at)` | Mengambil bookmark |
| `user_vehicle_notes` | `(garage_entry_id, created_at)` | Mengambil catatan kendaraan |
| `user_saved_comparisons` | `(user_id, saved_at)` | Mengambil riwayat comparison |
| `user_saved_simulations` | `(user_id, saved_at)` | Mengambil riwayat simulation |
| `user_learning_progress` | `(user_id, last_accessed_at)` | Mengambil progres terakhir |
| `user_activity_events` | `(user_id, created_at)` | Mengambil riwayat aktivitas |
| `user_notifications` | `(user_id, is_read, created_at)` | Mengambil notifikasi pengguna |

Unique constraint perlu diterapkan pada hubungan yang tidak boleh duplikat, misalnya:
- `(user_id, vehicle_configuration_id)` pada saved vehicles.
- `(collection_id, garage_entry_id)` pada collection items.
- `(user_id, learning_content_id)` pada learning progress.
- `(user_id, content_id)` pada content bookmarks.

Untuk garage entries, unique constraint bergantung pada keputusan apakah satu konfigurasi boleh memiliki beberapa catatan kendaraan fisik dari pengguna yang sama.

Index tambahan, partitioning, dan optimasi query harus ditentukan berdasarkan volume data dan hasil pengukuran performa.

---

## 10.18. Security & Privacy Considerations

Data personal dapat memuat informasi yang sensitif bagi pengguna, terutama catatan kepemilikan, jarak tempuh, aktivitas, dan informasi kendaraan.

Karena itu:

1. Terapkan ownership authorization pada backend.
2. Hindari mengekspos UUID atau identifier sebagai pengganti pemeriksaan hak akses.
3. Batasi akses terhadap catatan dan informasi kepemilikan.
4. Gunakan validasi input untuk mencegah penyalahgunaan data.
5. Terapkan rate limiting pada operasi yang berpotensi disalahgunakan.
6. Hindari menyimpan data identitas kendaraan fisik yang belum dibutuhkan.
7. Lindungi data yang tersimpan dan data yang ditransmisikan.
8. Terapkan audit untuk operasi sensitif.
9. Pisahkan data pengguna dari data publik dan data internal.
10. Tentukan aturan backup, retensi, penghapusan, dan pemulihan data.

Data Personal Garage tidak boleh dianggap sebagai sumber informasi publik hanya karena kendaraan yang dirujuk berasal dari katalog publik.

---

## 10.19. Open Decisions & Future Considerations

Hal-hal berikut perlu diputuskan sebelum implementasi penuh:

| Area | Open Decision |
|---|---|
| Garage Identity | Apakah satu konfigurasi kendaraan dapat memiliki beberapa catatan unit fisik dari pengguna yang sama? |
| Vehicle Ownership | Apakah informasi kepemilikan cukup menggunakan status dan catatan personal, atau perlu entitas kendaraan fisik tersendiri pada masa depan? |
| Ownership Details | Informasi personal apa saja yang benar-benar diperlukan selain tahun pembelian dan odometer? |
| Saved Vehicles | Apakah saved vehicle dan garage entry tetap dipisahkan seperti rancangan ini? |
| Collections | Apakah koleksi public/unlisted akan tersedia sejak versi awal atau hanya private terlebih dahulu? |
| Collection Sharing | Apakah pengguna dapat membagikan koleksi melalui tautan publik? |
| Saved Comparison | Apakah pengguna dapat mengekspor atau membagikan hasil perbandingan? |
| Saved Simulation | Berapa lama replay dan telemetry disimpan? |
| Activity History | Aktivitas apa yang perlu dicatat dan berapa lama retensinya? |
| Notifications | Apakah notifikasi hanya in-app atau akan dikembangkan ke email dan kanal lain? |
| Feedback Inbox | Bagaimana mekanisme guest feedback jika pengguna kemudian memiliki akun? |
| Learning Progress | Bagaimana progres ditangani jika materi mengalami revisi besar? |
| Personal Data Lifecycle | Bagaimana kebijakan ekspor, penghapusan, dan pemulihan data personal? |

Keputusan ini dapat diselesaikan bertahap sesuai prioritas pengembangan. Tidak semua fitur harus tersedia pada implementasi pertama.

---

## 10.20. Final Design Principles

Section 10 menggunakan prinsip berikut sebagai acuan implementasi:

1. **Personal Data Ownership:** seluruh data personal harus memiliki pemilik dan batas akses yang jelas.
2. **Canonical Data Separation:** informasi personal tidak mengubah data resmi Automotive Encyclopedia.
3. **Garage Flexibility:** Personal Garage mendukung kendaraan yang dimiliki, digunakan, diinginkan, maupun sekadar disimpan.
4. **Collection Organization:** pengguna dapat mengelompokkan kendaraan dan item sesuai kebutuhan.
5. **Cross-Domain Integration:** comparison, simulator, modification, maintenance, dan learning tetap dikelola oleh domain masing-masing.
6. **Historical Consistency:** aktivitas dan hasil historis harus mempertahankan konteks yang diperlukan.
7. **Privacy by Default:** data personal bersifat private kecuali pengguna secara eksplisit memilih untuk membagikannya.
8. **No Unnecessary Duplication:** profil, preferensi, data kendaraan, konten, dan hasil perhitungan tidak dibuat ulang di domain ini.
9. **Controlled Lifecycle:** penyimpanan, penghapusan, retensi, dan pemulihan harus memiliki aturan yang jelas.
10. **Incremental Implementation:** fitur lanjutan dapat ditambahkan tanpa merusak fondasi relasi personal yang telah dibangun.

**Hasil akhir:** Section 10 menjadi fondasi penyimpanan dan pengelolaan seluruh aktivitas personal pengguna TORQMETRA. Automotive Encyclopedia tetap menjadi sumber identitas kendaraan, domain fitur tetap menjadi pemilik data operasionalnya, sedangkan User Workspace menjadi tempat pengguna mengorganisasikan dan mengakses kembali informasi tersebut.

# SECTION 11 — MAINTENANCE, MODIFICATION, TUNING, LEARNING & CONTENT DATA MODEL

## 11.1. Tujuan dan Ruang Lingkup

Section 11 membahas empat domain utama yang mendukung pengetahuan teknis dan aktivitas otomotif dalam TORQMETRA:

1. **Maintenance & Ownership Center** — informasi perawatan, jadwal servis, pemeriksaan komponen, riwayat perawatan, dan pengingat.
2. **Modification & Tuning Intelligence** — komponen aftermarket, kompatibilitas, konfigurasi modifikasi, tuning, serta analisis dampak teknis.
3. **Automotive Learning Center** — materi pembelajaran otomotif, kurikulum, kategori, tingkat pembelajaran, dan glossary.
4. **Content & Knowledge Management** — pengelolaan konten, artikel, media, referensi, versi, dan hubungan antarkonten.

Keempat domain tersebut memiliki hubungan yang erat, tetapi tanggung jawab datanya tetap harus dipisahkan.

Sebagai contoh:

- Maintenance Center menyediakan panduan penggantian oli untuk konfigurasi kendaraan tertentu.
- Personal Garage menyimpan informasi bahwa pengguna melakukan penggantian oli pada kendaraannya.
- Modification & Tuning menyimpan informasi mengenai komponen aftermarket yang kompatibel.
- Automotive Learning menyediakan materi yang menjelaskan fungsi oli mesin, sistem pelumasan, dan pengaruhnya terhadap mesin.
- Content Management mengelola artikel dan materi yang ditampilkan kepada pengguna.

### Tujuan utama

1. Menyediakan informasi perawatan kendaraan berdasarkan konteks yang tepat.
2. Mengelola jadwal servis dan interval perawatan.
3. Menyimpan riwayat perawatan kendaraan pengguna.
4. Menyediakan katalog referensi komponen aftermarket.
5. Mengevaluasi kompatibilitas komponen dengan kendaraan.
6. Mengelola konfigurasi modifikasi dan tuning.
7. Menyimpan analisis dampak teknis serta estimasi performa.
8. Menyediakan materi pembelajaran otomotif dari Beginner hingga Advanced.
9. Mengelola terminologi dan glossary otomotif.
10. Menyediakan sistem konten yang dapat ditelusuri sumber, media, dan versi pembaruannya.

---

## 11.2. Prinsip Dasar Data Model

### A. Pemisahan Data Kanonis, Data Referensi, dan Data Personal

Data pada Section 11 harus dibedakan berdasarkan tanggung jawabnya.

| Jenis Data | Contoh | Pemilik Domain |
|---|---|---|
| Canonical Vehicle Data | Identitas model, generasi, varian, konfigurasi | Section 03 |
| Technical Specifications | Engine, transmission, dimensions, performance | Section 04 |
| Source & Evidence | Manual servis, dokumen teknis, referensi | Section 05 |
| Vehicle Maintenance Guidance | Jadwal servis dan panduan perawatan | Section 11 |
| Personal Maintenance Records | Catatan servis kendaraan pengguna | Section 11 |
| Aftermarket Component Data | Produk dan komponen modifikasi | Section 11 |
| Modification Builds | Konfigurasi modifikasi pengguna | Section 11 |
| Learning Content | Materi dan kurikulum otomotif | Section 11 |
| User Learning Progress | Progres belajar pengguna | Section 10 |
| Content Media Files | Gambar, video, dokumen, diagram | Section 06 |

### B. Setiap Informasi Teknis Memiliki Konteks

Informasi teknis tidak boleh diterapkan secara universal jika sebenarnya hanya berlaku untuk kendaraan atau kondisi tertentu.

Contoh:

- Interval penggantian oli dapat berbeda berdasarkan model, generasi, mesin, pasar, dan kondisi penggunaan.
- Komponen aftermarket dapat kompatibel dengan satu konfigurasi tetapi tidak kompatibel dengan konfigurasi lain.
- Estimasi peningkatan tenaga tidak selalu berlaku pada semua kondisi kendaraan.
- Rekomendasi perawatan dapat berbeda antara penggunaan normal dan penggunaan berat.

### C. Estimasi Tidak Sama dengan Hasil Pengukuran

TORQMETRA harus membedakan:

- Manufacturer specification.
- Published technical data.
- Engineering calculation.
- Estimated performance impact.
- User-reported result.
- Independently measured result.

Sistem tidak boleh menampilkan estimasi modifikasi sebagai hasil pengujian nyata.

### D. Konten Harus Memiliki Lifecycle

Materi, artikel, panduan, dan glossary dapat mengalami perubahan.

Setiap konten perlu memiliki:
- Status publikasi.
- Versi.
- Penulis atau pembuat.
- Waktu pembuatan dan pembaruan.
- Sumber atau referensi.
- Status review.
- Hubungan dengan konten terkait.

### E. Domain Memiliki Batas Tanggung Jawab

Konten tidak boleh menjadi tempat penyimpanan seluruh data teknis kendaraan.

Contohnya, spesifikasi mesin tetap berada pada Section 04. Artikel pembelajaran dapat mengacu pada spesifikasi tersebut, tetapi tidak membuat salinan spesifikasi yang kemudian menjadi sumber berbeda.

---

# PART A — MAINTENANCE & OWNERSHIP CENTER

## 11.3. Maintenance Center Overview

Maintenance & Ownership Center membantu pengguna memahami kebutuhan perawatan kendaraan berdasarkan informasi teknis dan sumber yang relevan.

Domain ini memiliki dua kelompok data utama:

**1. Maintenance Reference Data**

Data referensi yang digunakan untuk menjelaskan:
- Jadwal perawatan.
- Interval servis.
- Spesifikasi cairan kendaraan.
- Kapasitas komponen.
- Pemeriksaan berkala.
- Panduan perawatan.
- Rekomendasi produsen.

**2. Personal Maintenance Data**

Data aktivitas perawatan yang dicatat pengguna:
- Riwayat servis.
- Penggantian komponen.
- Penggantian oli.
- Pemeriksaan kendaraan.
- Jarak tempuh saat servis.
- Biaya perawatan.
- Pengingat servis.

Kedua kelompok tersebut harus dipisahkan agar catatan pribadi tidak dianggap sebagai rekomendasi teknis resmi.

---

## 11.4. Maintenance Reference Data

### 11.4.1. Tabel `maintenance_categories`

Menyimpan kategori aktivitas perawatan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier kategori |
| `description` | TEXT | Deskripsi |
| `parent_category_id` | UUID | FK → maintenance_categories, opsional |
| `display_order` | INTEGER | Urutan tampilan |
| `is_active` | BOOLEAN | Status aktif |

Contoh kategori:
- Engine Maintenance
- Transmission Maintenance
- Brake System
- Suspension & Steering
- Cooling System
- Electrical System
- Battery Maintenance
- Tire & Wheel Maintenance
- Fuel System
- EV Battery & Charging System
- General Inspection

Kategori dapat memiliki struktur bertingkat agar aktivitas yang lebih spesifik dapat dikelompokkan dengan baik.

### 11.4.2. Tabel `maintenance_tasks`

Menyimpan definisi aktivitas perawatan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `category_id` | UUID | FK → maintenance_categories |
| `name` | VARCHAR | Nama aktivitas |
| `description` | TEXT | Penjelasan aktivitas |
| `task_type` | ENUM | Jenis perawatan |
| `severity_level` | ENUM | Tingkat kepentingan jika relevan |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

Contoh aktivitas:
- Engine Oil Replacement
- Oil Filter Replacement
- Brake Pad Inspection
- Brake Fluid Replacement
- Coolant Inspection
- Air Filter Replacement
- Spark Plug Replacement
- Transmission Fluid Inspection
- Tire Rotation
- EV Battery Inspection

Satu aktivitas dapat digunakan oleh banyak jadwal perawatan kendaraan.

### 11.4.3. Tabel `vehicle_maintenance_programs`

Menyimpan program perawatan yang berlaku untuk kendaraan atau konfigurasi tertentu.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations, opsional |
| `vehicle_generation_id` | UUID | FK → vehicle_generations, opsional |
| `market_id` | UUID | FK → markets, opsional |
| `program_name` | VARCHAR | Nama program |
| `model_year_from` | SMALLINT | Tahun model awal jika relevan |
| `model_year_to` | SMALLINT | Tahun model akhir jika relevan |
| `usage_profile` | ENUM | Kondisi penggunaan |
| `description` | TEXT | Deskripsi program |
| `source_status` | ENUM | Status sumber |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

Contoh `usage_profile`:
- `normal`
- `severe`
- `mixed`
- `other`

**Aturan:**

- Program perawatan dapat berlaku untuk konfigurasi tertentu atau cakupan kendaraan yang lebih luas.
- Jika program berlaku untuk beberapa konfigurasi, sistem harus memiliki aturan applicability yang jelas.
- Program tidak boleh diterapkan ke semua kendaraan hanya berdasarkan nama model.
- Tahun model, market, dan powertrain harus diperiksa jika menjadi faktor relevan.

### 11.4.4. Tabel `maintenance_schedule_items`

Menghubungkan program perawatan dengan aktivitas yang harus dilakukan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_program_id` | UUID | FK → vehicle_maintenance_programs |
| `maintenance_task_id` | UUID | FK → maintenance_tasks |
| `interval_distance_value` | DECIMAL | Interval berdasarkan jarak, opsional |
| `interval_distance_unit_id` | UUID | FK → measurement_units, opsional |
| `interval_time_value` | INTEGER | Interval berdasarkan waktu |
| `interval_time_unit` | ENUM | Hari, bulan, tahun, dan sebagainya |
| `initial_distance_value` | DECIMAL | Jarak awal jika berbeda |
| `initial_time_value` | INTEGER | Waktu awal jika berbeda |
| `schedule_condition` | TEXT | Kondisi atau catatan khusus |
| `display_order` | INTEGER | Urutan tampilan |

Contoh:
- Penggantian oli setiap interval jarak tertentu.
- Pemeriksaan rem berdasarkan jadwal.
- Penggantian coolant berdasarkan rekomendasi produsen.

Interval jarak dan waktu dapat digunakan bersamaan apabila sumber menyatakan bahwa perawatan harus dilakukan berdasarkan salah satu batas yang tercapai terlebih dahulu.

Jangan memaksakan semua tugas perawatan memiliki kedua jenis interval.

### 11.4.5. Tabel `maintenance_task_requirements`

Menyimpan kebutuhan atau spesifikasi teknis yang diperlukan untuk aktivitas perawatan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_task_id` | UUID | FK → maintenance_tasks |
| `requirement_type` | ENUM | Jenis kebutuhan |
| `specification_definition_id` | UUID | FK → specification_definitions, opsional |
| `requirement_value` | VARCHAR | Nilai atau ketentuan |
| `unit_id` | UUID | FK → measurement_units, opsional |
| `notes` | TEXT | Catatan |

Contoh:
- Viscosity grade oli.
- Brake fluid specification.
- Coolant type.
- Tire pressure.
- Fluid capacity.
- Filter specification.

Jika kebutuhan tersebut sudah memiliki definisi spesifikasi kanonis di Section 04, gunakan referensinya daripada membuat definisi teknis baru.

### 11.4.6. Tabel `maintenance_procedure_steps`

Menyimpan langkah atau prosedur perawatan yang telah ditinjau.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_task_id` | UUID | FK → maintenance_tasks |
| `step_number` | INTEGER | Urutan langkah |
| `title` | VARCHAR | Judul langkah |
| `instruction` | TEXT | Instruksi |
| `warning` | TEXT | Peringatan |
| `media_asset_id` | UUID | FK → media_assets, opsional |

Prosedur harus didukung sumber yang sesuai dan tidak boleh memberikan instruksi berbahaya atau mengabaikan persyaratan keselamatan.

---

## 11.5. Maintenance Source & Verification

Panduan perawatan harus memiliki dasar informasi yang dapat ditelusuri.

Contoh sumber:
- Official owner manual.
- Manufacturer service manual.
- Technical service documentation.
- Reputable technical references.
- Verified professional references.

Sumber dan dokumen tetap dikelola oleh Section 05.

### 11.5.1. Tabel `maintenance_evidence_links`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_program_id` | UUID | FK → vehicle_maintenance_programs, opsional |
| `maintenance_schedule_item_id` | UUID | FK → maintenance_schedule_items, opsional |
| `maintenance_task_id` | UUID | FK → maintenance_tasks, opsional |
| `source_evidence_id` | UUID | FK → source_evidence |
| `relationship_type` | ENUM | Jenis dukungan sumber |
| `notes` | TEXT | Catatan |

Aturan:
- Setiap record harus mengacu pada target yang valid.
- Tepat satu target maintenance harus diisi pada satu record.
- Evidence harus berasal dari Section 05.
- Data yang belum memiliki sumber memadai tidak boleh ditampilkan sebagai rekomendasi resmi.
- Informasi yang berbeda antar-market atau tahun model harus tetap dibedakan.

### 11.5.2. Maintenance Verification

Informasi perawatan perlu memiliki status seperti:
- `draft`
- `under_review`
- `verified`
- `conflicting`
- `deprecated`
- `archived`

Status tersebut menjelaskan kondisi informasi perawatan, bukan status aktivitas servis pengguna.

---

## 11.6. Personal Maintenance Records

Pengguna dapat mencatat aktivitas perawatan kendaraan yang terdapat dalam Personal Garage.

Data ini bersifat personal dan tidak otomatis menjadi sumber informasi resmi.

### 11.6.1. Tabel `user_maintenance_records`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `maintenance_task_id` | UUID | FK → maintenance_tasks, opsional |
| `record_title` | VARCHAR | Judul aktivitas |
| `description` | TEXT | Catatan aktivitas |
| `performed_at` | TIMESTAMP | Waktu perawatan |
| `odometer_value` | DECIMAL | Jarak tempuh ketika servis |
| `odometer_unit_id` | UUID | FK → measurement_units |
| `service_provider_name` | VARCHAR | Nama bengkel atau penyedia jasa, opsional |
| `total_cost` | DECIMAL | Biaya keseluruhan, opsional |
| `currency_code` | CHAR(3) | Kode mata uang, opsional |
| `record_status` | ENUM | Status catatan |
| `created_at` | TIMESTAMP | Waktu pencatatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.6.2. Tabel `user_maintenance_record_items`

Digunakan apabila satu aktivitas servis terdiri dari beberapa pekerjaan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_record_id` | UUID | FK → user_maintenance_records |
| `maintenance_task_id` | UUID | FK → maintenance_tasks, opsional |
| `item_name` | VARCHAR | Nama pekerjaan atau komponen |
| `quantity` | DECIMAL | Jumlah |
| `unit_cost` | DECIMAL | Biaya per unit |
| `total_cost` | DECIMAL | Total biaya |
| `notes` | TEXT | Catatan tambahan |

Contoh satu aktivitas servis:
- Engine oil replacement.
- Oil filter replacement.
- Brake inspection.
- Labor cost.

### 11.6.3. Tabel `maintenance_record_attachments`

Menghubungkan catatan servis dengan file pendukung.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `maintenance_record_id` | UUID | FK → user_maintenance_records |
| `media_asset_id` | UUID | FK → media_assets |
| `attachment_type` | ENUM | Jenis lampiran |
| `created_at` | TIMESTAMP | Waktu penambahan |

Contoh lampiran:
- Foto komponen.
- Invoice.
- Nota servis.
- Dokumen pemeriksaan.

File tetap dikelola melalui Media & Asset Management pada Section 06.

### Aturan personal maintenance

- Setiap catatan memiliki pemilik.
- Catatan hanya dapat diakses oleh pemiliknya kecuali dibagikan secara eksplisit.
- Catatan pengguna tidak dianggap sebagai bukti verifikasi teknis.
- Odometer harus menyertakan satuan.
- Biaya harus memiliki mata uang.
- Penghapusan catatan tidak menghapus definisi aktivitas perawatan.
- Riwayat yang sudah dicatat harus mempertahankan nilai historisnya.

---

## 11.7. Maintenance Reminders

Pengguna dapat membuat pengingat perawatan berdasarkan waktu, jarak tempuh, atau jadwal tertentu.

### 11.7.1. Tabel `user_maintenance_reminders`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `maintenance_task_id` | UUID | FK → maintenance_tasks, opsional |
| `maintenance_schedule_item_id` | UUID | FK → maintenance_schedule_items, opsional |
| `reminder_title` | VARCHAR | Judul pengingat |
| `reminder_type` | ENUM | Time, mileage, manual |
| `due_at` | TIMESTAMP | Waktu jatuh tempo |
| `due_odometer_value` | DECIMAL | Target jarak tempuh |
| `odometer_unit_id` | UUID | FK → measurement_units |
| `reminder_status` | ENUM | Status pengingat |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.7.2. Tabel `maintenance_reminder_events`

Menyimpan riwayat pemicu pengingat.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `reminder_id` | UUID | FK → user_maintenance_reminders |
| `triggered_at` | TIMESTAMP | Waktu pemicu |
| `trigger_reason` | ENUM | Time, mileage, manual |
| `notification_id` | UUID | FK → user_notifications, opsional |
| `delivery_status` | ENUM | Status pengiriman |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### Aturan pengingat

- Pengingat dapat dibuat otomatis berdasarkan jadwal atau secara manual oleh pengguna.
- Sistem tidak boleh menganggap odometer selalu diperbarui secara otomatis.
- Jika jarak tempuh terakhir sudah terlalu lama, pengingat berbasis mileage harus menyatakan bahwa data tersebut mungkin tidak mutakhir.
- Pengingat tidak boleh diperlakukan sebagai diagnosis kondisi kendaraan.
- Pengingat yang sudah selesai dapat ditutup atau dihubungkan dengan maintenance record yang relevan.

---

# PART B — MODIFICATION & TUNING INTELLIGENCE

## 11.8. Modification & Tuning Overview

Modification & Tuning Intelligence menyediakan informasi tentang komponen aftermarket dan perubahan kendaraan akibat modifikasi.

Fitur ini membantu pengguna memahami:
- Jenis modifikasi.
- Fungsi komponen.
- Kompatibilitas komponen.
- Dampak teknis.
- Estimasi perubahan performa.
- Pertimbangan keselamatan.
- Konfigurasi modifikasi kendaraan.

### Prinsip penting

Modifikasi aftermarket tidak mengubah identitas asli kendaraan produksi.

Sebagai contoh, Toyota Supra dengan mesin standar dan Toyota Supra yang telah dimodifikasi tetap mengacu pada identitas kendaraan produksi yang sama. Perbedaan konfigurasi modifikasi disimpan pada Modification Domain.

---

## 11.9. Modification Categories

### 11.9.1. Tabel `modification_categories`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier kategori |
| `description` | TEXT | Penjelasan kategori |
| `parent_category_id` | UUID | FK → modification_categories, opsional |
| `display_order` | INTEGER | Urutan tampilan |
| `is_active` | BOOLEAN | Status aktif |

Contoh kategori:

**Engine & Performance**
- Engine Upgrade
- ECU Tuning
- Turbocharger
- Supercharger
- Internal Engine Components

**Intake & Exhaust**
- Air Intake
- Intercooler
- Exhaust System
- Headers
- Downpipe

**Suspension & Handling**
- Coilover
- Shock Absorber
- Springs
- Anti-Roll Bar
- Suspension Arms

**Braking System**
- Brake Pads
- Brake Rotors
- Brake Calipers
- Brake Lines

**Wheels & Tires**
- Wheels
- Tires
- Wheel Spacers

**Exterior & Aerodynamics**
- Body Kit
- Spoiler
- Splitter
- Diffuser
- Aerodynamic Components

**Interior**
- Seats
- Steering Wheel
- Dashboard Components
- Safety Equipment

Kategori dapat dikembangkan sesuai cakupan produk.

---

## 11.10. Aftermarket Component Catalog

TORQMETRA membutuhkan katalog komponen aftermarket agar pengguna dapat memahami komponen yang dapat digunakan pada kendaraan.

Katalog aftermarket harus dipisahkan dari komponen standar yang sudah dikelola oleh Automotive Encyclopedia dan Section 04.

### 11.10.1. Tabel `aftermarket_brands`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama brand |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `origin_country_id` | UUID | FK → countries, opsional |
| `website_url` | TEXT | Website resmi |
| `logo_media_asset_id` | UUID | FK → media_assets, opsional |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

Brand aftermarket harus dibedakan dari manufacturer dan brand kendaraan.

### 11.10.2. Tabel `aftermarket_components`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `brand_id` | UUID | FK → aftermarket_brands |
| `category_id` | UUID | FK → modification_categories |
| `name` | VARCHAR | Nama komponen |
| `part_number` | VARCHAR | Nomor produk |
| `description` | TEXT | Deskripsi komponen |
| `component_type` | VARCHAR | Jenis komponen |
| `manufacturer_reference` | VARCHAR | Referensi produsen, opsional |
| `weight_value` | DECIMAL | Berat jika tersedia |
| `weight_unit_id` | UUID | FK → measurement_units |
| `product_status` | ENUM | Status produk |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

`part_number` tidak selalu unik secara global. Jika diperlukan, unique constraint harus mempertimbangkan brand dan konteks produk.

### 11.10.3. Tabel `aftermarket_component_media`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `component_id` | UUID | FK → aftermarket_components |
| `media_asset_id` | UUID | FK → media_assets |
| `media_role` | ENUM | Product image, diagram, installation guide, dan sebagainya |
| `display_order` | INTEGER | Urutan media |

### 11.10.4. Tabel `aftermarket_component_specifications`

Menyimpan karakteristik teknis komponen aftermarket.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `component_id` | UUID | FK → aftermarket_components |
| `specification_definition_id` | UUID | FK → specification_definitions |
| `value_numeric` | DECIMAL | Nilai numerik jika relevan |
| `value_text` | TEXT | Nilai teks jika relevan |
| `unit_id` | UUID | FK → measurement_units |
| `value_status` | ENUM | Status ketersediaan nilai |

Spesifikasi komponen harus mengikuti definisi satuan dan spesifikasi yang konsisten dengan Section 04 jika definisinya memang sama.

---

## 11.11. Vehicle Compatibility System

Kompatibilitas merupakan salah satu bagian paling penting dalam Modification & Tuning Intelligence.

Sistem tidak boleh menyatakan bahwa suatu komponen cocok hanya karena merek atau nama model kendaraan sama.

Kompatibilitas dapat dipengaruhi oleh:
- Manufacturer.
- Model.
- Generation.
- Variant.
- Vehicle configuration.
- Engine code.
- Transmission.
- Production year.
- Market.
- Dimensi pemasangan.
- Kebutuhan komponen pendukung.
- Persyaratan instalasi.

### 11.11.1. Tabel `component_compatibility_rules`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `component_id` | UUID | FK → aftermarket_components |
| `compatibility_status` | ENUM | Compatible, conditional, incompatible, unknown |
| `rule_description` | TEXT | Penjelasan aturan |
| `installation_notes` | TEXT | Catatan pemasangan |
| `requires_modification` | BOOLEAN | Membutuhkan penyesuaian |
| `verification_status` | ENUM | Status verifikasi |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.11.2. Tabel `component_compatibility_targets`

Menentukan target kendaraan yang berlaku untuk compatibility rule.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `compatibility_rule_id` | UUID | FK → component_compatibility_rules |
| `vehicle_model_id` | UUID | FK → vehicle_models, opsional |
| `vehicle_generation_id` | UUID | FK → vehicle_generations, opsional |
| `vehicle_variant_id` | UUID | FK → vehicle_variants, opsional |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations, opsional |
| `market_id` | UUID | FK → markets, opsional |
| `model_year_from` | SMALLINT | Tahun awal |
| `model_year_to` | SMALLINT | Tahun akhir |
| `engine_code` | VARCHAR | Kode mesin jika relevan |
| `notes` | TEXT | Catatan |

Satu compatibility target dapat menggunakan tingkat identitas kendaraan yang berbeda sesuai tingkat kepastian informasi.

**Aturan penting:**
- Setidaknya satu target kendaraan harus diisi.
- Jika kompatibilitas hanya terbukti untuk konfigurasi tertentu, jangan memperluasnya ke seluruh model.
- Target yang terlalu luas harus memiliki bukti yang sesuai.
- Kondisi `conditional` harus memiliki penjelasan persyaratan.
- `unknown` tidak boleh diperlakukan sebagai kompatibel.

### 11.11.3. Tabel `component_compatibility_evidence`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `compatibility_rule_id` | UUID | FK → component_compatibility_rules |
| `source_evidence_id` | UUID | FK → source_evidence |
| `relationship_type` | ENUM | Manufacturer fitment, tested fitment, technical reference, dan sebagainya |
| `notes` | TEXT | Catatan |

Informasi kompatibilitas harus memiliki dasar yang dapat ditelusuri.

---

## 11.12. Technical Impact & Performance Analysis

Modifikasi dapat memengaruhi performa, efisiensi, kenyamanan, keselamatan, dan keandalan kendaraan.

TORQMETRA perlu menyimpan informasi dampak tersebut dengan konteks yang jelas.

Contoh:
- ECU tuning dapat memengaruhi output tenaga dan torsi.
- Perubahan suspension dapat memengaruhi handling dan kenyamanan.
- Perubahan ukuran roda dapat memengaruhi karakteristik kendaraan.
- Upgrade sistem rem dapat memengaruhi kemampuan pengereman, tetapi hasilnya bergantung pada keseluruhan sistem.

### 11.12.1. Tabel `modification_impact_definitions`

Menyimpan jenis dampak yang dapat dianalisis.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama dampak |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `impact_category` | ENUM | Performance, efficiency, safety, reliability, comfort, handling |
| `measurement_dimension_id` | UUID | FK → measurement_dimensions, opsional |

### 11.12.2. Tabel `modification_impact_assessments`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `component_id` | UUID | FK → aftermarket_components, opsional |
| `modification_category_id` | UUID | FK → modification_categories |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations, opsional |
| `impact_definition_id` | UUID | FK → modification_impact_definitions |
| `impact_direction` | ENUM | Increase, decrease, mixed, uncertain |
| `impact_description` | TEXT | Penjelasan dampak |
| `assessment_method` | ENUM | Published data, measured, calculated, estimated, qualitative |
| `confidence_level` | ENUM | Low, medium, high |
| `limitations` | TEXT | Keterbatasan |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 11.12.3. Tabel `modification_impact_values`

Menyimpan nilai dampak kuantitatif jika tersedia.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `assessment_id` | UUID | FK → modification_impact_assessments |
| `baseline_value` | DECIMAL | Nilai sebelum modifikasi |
| `modified_value` | DECIMAL | Nilai setelah modifikasi |
| `unit_id` | UUID | FK → measurement_units |
| `measurement_context` | JSONB | Kondisi pengukuran |
| `value_status` | ENUM | Measured, estimated, calculated, published |

Nilai harus memiliki konteks dan metode yang jelas.

Contohnya, peningkatan tenaga mesin harus menjelaskan apakah nilainya berasal dari pengukuran dyno, klaim produsen, atau estimasi.

### 11.12.4. Tabel `modification_safety_considerations`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `component_id` | UUID | FK → aftermarket_components, opsional |
| `modification_category_id` | UUID | FK → modification_categories, opsional |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations, opsional |
| `risk_category` | ENUM | Safety, reliability, regulatory, environmental |
| `risk_level` | ENUM | Informational, low, medium, high, critical |
| `description` | TEXT | Penjelasan risiko |
| `recommended_action` | TEXT | Tindakan atau perhatian yang relevan |
| `source_evidence_id` | UUID | FK → source_evidence, opsional |

Informasi risiko harus disampaikan secara proporsional dan tidak boleh memberikan jaminan keselamatan tanpa dasar.

---

## 11.13. Modification Builds & Configuration

Modification Build merupakan konfigurasi modifikasi yang disusun untuk kendaraan tertentu.

Satu kendaraan dapat memiliki beberapa build.

Contoh:
- Daily Street Build.
- Track Performance Build.
- Off-Road Build.
- Restoration Build.
- Future Modification Plan.

### 11.13.1. Tabel `modification_builds`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `user_id` | UUID | FK → users |
| `garage_entry_id` | UUID | FK → user_garage_entries |
| `name` | VARCHAR | Nama build |
| `description` | TEXT | Deskripsi |
| `build_type` | ENUM | Street, track, off-road, restoration, custom |
| `build_status` | ENUM | Draft, planned, in_progress, completed, archived |
| `visibility` | ENUM | Private, unlisted, public |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.13.2. Tabel `modification_build_items`

Menyimpan komponen yang direncanakan atau dipasang dalam build.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `build_id` | UUID | FK → modification_builds |
| `component_id` | UUID | FK → aftermarket_components, opsional |
| `item_name` | VARCHAR | Nama komponen jika belum ada di katalog |
| `modification_category_id` | UUID | FK → modification_categories |
| `installation_status` | ENUM | Planned, ordered, installed, removed |
| `quantity` | DECIMAL | Jumlah |
| `estimated_cost` | DECIMAL | Estimasi biaya |
| `actual_cost` | DECIMAL | Biaya aktual |
| `currency_code` | CHAR(3) | Kode mata uang |
| `installation_date` | DATE | Tanggal pemasangan |
| `notes` | TEXT | Catatan |

Jika komponen berasal dari katalog aftermarket, gunakan `component_id`.

Jika komponen belum terdaftar, pengguna dapat mencatatnya sebagai item custom tanpa menganggapnya sebagai produk terverifikasi.

### 11.13.3. Tabel `modification_build_revisions`

Menyimpan riwayat perubahan build apabila diperlukan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `build_id` | UUID | FK → modification_builds |
| `revision_number` | INTEGER | Nomor revisi |
| `change_summary` | TEXT | Ringkasan perubahan |
| `revision_snapshot` | JSONB | Snapshot konfigurasi |
| `created_at` | TIMESTAMP | Waktu revisi |
| `created_by` | UUID | FK → users |

Snapshot digunakan untuk mempertahankan konfigurasi build sebelumnya, bukan menggantikan data utama.

### 11.13.4. Tabel `modification_build_analysis`

Menyimpan hasil analisis terhadap suatu build.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `build_id` | UUID | FK → modification_builds |
| `analysis_type` | ENUM | Compatibility, performance, safety, cost, general |
| `analysis_status` | ENUM | Pending, completed, failed, outdated |
| `analysis_summary` | TEXT | Ringkasan |
| `analysis_snapshot` | JSONB | Parameter dan hasil analisis |
| `method_reference` | VARCHAR | Identitas metode atau model |
| `created_at` | TIMESTAMP | Waktu analisis |

Hasil analisis harus menyatakan apakah merupakan informasi referensi, perhitungan, atau estimasi.

---

## 11.14. Modification Cost & Estimation

Pengguna dapat memperkirakan biaya suatu build dan membandingkan biaya rencana dengan biaya aktual.

Data biaya tetap terpisah dari data spesifikasi teknis.

Baseline biaya:
- Component cost.
- Installation cost.
- Labor cost.
- Additional material cost.
- Other cost.

Biaya harus memiliki mata uang dan konteks waktu.

Jika harga berasal dari sumber eksternal, data tersebut perlu mengikuti aturan provenance dan freshness dari Section 05.

Harga tidak boleh dianggap selalu berlaku atau tersedia di semua negara.

---

# PART C — AUTOMOTIVE LEARNING CENTER

## 11.15. Automotive Learning Overview

Automotive Learning Center menyediakan materi pembelajaran otomotif untuk berbagai tingkat pemahaman.

Materi dapat mencakup:
- Automotive fundamentals.
- Vehicle classification.
- Internal Combustion Engine.
- Electric Vehicle.
- Hybrid Technology.
- Powertrain.
- Transmission.
- Drivetrain.
- Chassis.
- Suspension.
- Steering.
- Braking.
- Automotive electronics.
- Vehicle dynamics.
- Aerodynamics.
- Manufacturing.
- Automotive safety.
- Maintenance.
- Tuning.
- Motorsport.
- Automotive history.
- Automotive industry.

Materi harus disusun secara terstruktur agar pengguna dapat mempelajari konsep dari dasar hingga tingkat teknis yang lebih mendalam.

---

## 11.16. Learning Categories & Curriculum

### 11.16.1. Tabel `learning_categories`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `parent_category_id` | UUID | FK → learning_categories, opsional |
| `icon_media_asset_id` | UUID | FK → media_assets, opsional |
| `display_order` | INTEGER | Urutan |
| `is_active` | BOOLEAN | Status |

Contoh struktur:

- Automotive Fundamentals
  - Vehicle Basics
  - Vehicle Classification
  - Automotive History
- Engine & Powertrain
  - Internal Combustion Engine
  - Electric Motor
  - Hybrid System
  - Transmission
  - Drivetrain
- Vehicle Systems
  - Suspension
  - Steering
  - Braking
  - Electrical System
- Performance & Engineering
  - Vehicle Dynamics
  - Aerodynamics
  - Motorsport
  - Performance Tuning
- Maintenance & Modification
  - Preventive Maintenance
  - Vehicle Inspection
  - Aftermarket Components
  - Modification Principles

Kategori dapat memiliki hierarki bertingkat.

### 11.16.2. Tabel `learning_paths`

Menyimpan jalur pembelajaran yang terdiri dari beberapa materi.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `category_id` | UUID | FK → learning_categories |
| `title` | VARCHAR | Nama learning path |
| `description` | TEXT | Deskripsi |
| `difficulty_level` | ENUM | Beginner, intermediate, advanced |
| `estimated_duration_minutes` | INTEGER | Estimasi durasi |
| `status` | ENUM | Draft, published, archived |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

Contoh:
- Automotive Fundamentals for Beginners.
- Understanding Engine Systems.
- Introduction to Electric Vehicles.
- Vehicle Dynamics Fundamentals.
- Introduction to Automotive Tuning.

### 11.16.3. Tabel `learning_path_items`

Menghubungkan learning path dengan materi pembelajaran.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_path_id` | UUID | FK → learning_paths |
| `learning_content_id` | UUID | FK → learning_contents |
| `sequence_number` | INTEGER | Urutan materi |
| `is_required` | BOOLEAN | Apakah wajib |
| `created_at` | TIMESTAMP | Waktu penambahan |

Satu learning path dapat memiliki banyak materi, dan satu materi dapat digunakan pada beberapa learning path.

---

## 11.17. Learning Content & Materials

Materi pembelajaran dapat memiliki format berbeda.

Contoh:
- Article.
- Technical explanation.
- Tutorial.
- Diagram.
- Interactive explanation.
- Video lesson.
- Case study.
- Glossary reference.

Materi tidak harus disimpan sebagai file tunggal. Konten teks dan struktur materi dapat disimpan dalam database, sedangkan gambar, video, dokumen, dan aset lain dikelola melalui Section 06.

### 11.17.1. Tabel `learning_contents`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `category_id` | UUID | FK → learning_categories |
| `title` | VARCHAR | Judul materi |
| `slug` | VARCHAR | Identifier |
| `summary` | TEXT | Ringkasan |
| `content_type` | ENUM | Article, tutorial, diagram, video, interactive, case study |
| `difficulty_level` | ENUM | Beginner, intermediate, advanced |
| `estimated_duration_minutes` | INTEGER | Estimasi waktu |
| `status` | ENUM | Draft, review, published, archived |
| `current_version_id` | UUID | FK → learning_content_versions, opsional |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.17.2. Tabel `learning_content_versions`

Menyimpan versi materi agar perubahan konten dapat ditelusuri.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_id` | UUID | FK → learning_contents |
| `version_number` | INTEGER | Nomor versi |
| `content_body` | TEXT | Isi materi |
| `change_summary` | TEXT | Ringkasan perubahan |
| `review_status` | ENUM | Draft, pending, approved, rejected |
| `published_at` | TIMESTAMP | Waktu publikasi |
| `created_by` | UUID | FK → users |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Materi yang sudah dipublikasikan tidak boleh ditimpa tanpa jejak versi.

Perubahan konten yang substansial harus menghasilkan versi baru.

### 11.17.3. Tabel `learning_content_blocks`

Untuk materi yang memiliki struktur lebih kompleks, konten dapat dibagi menjadi beberapa blok.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `content_version_id` | UUID | FK → learning_content_versions |
| `block_type` | ENUM | Heading, paragraph, image, diagram, video, callout, interactive |
| `title` | VARCHAR | Judul blok |
| `body` | TEXT | Isi teks |
| `media_asset_id` | UUID | FK → media_assets, opsional |
| `display_order` | INTEGER | Urutan blok |
| `block_metadata` | JSONB | Konfigurasi tambahan |

Contoh struktur materi:

1. Introduction.
2. Basic Concept.
3. Technical Explanation.
4. Diagram.
5. Real Vehicle Application.
6. Related Topics.
7. References.

JSONB digunakan untuk konfigurasi presentasi yang memang fleksibel, bukan sebagai pengganti kolom relasional yang penting.

---

## 11.18. Automotive Glossary

Glossary merupakan bagian penting karena dunia otomotif memiliki banyak istilah teknis, singkatan, dan terminologi yang dapat memiliki makna berbeda berdasarkan konteks.

Contoh:
- Horsepower.
- Torque.
- Compression Ratio.
- Displacement.
- Turbocharger.
- Supercharger.
- Differential.
- Camshaft.
- Crankshaft.
- Regenerative Braking.
- Battery Management System.

### 11.18.1. Tabel `automotive_terms`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `term` | VARCHAR | Istilah utama |
| `slug` | VARCHAR | Identifier |
| `language_code` | VARCHAR | Bahasa istilah |
| `definition` | TEXT | Definisi |
| `technical_explanation` | TEXT | Penjelasan teknis |
| `category_id` | UUID | FK → learning_categories, opsional |
| `status` | ENUM | Draft, review, published, archived |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.18.2. Tabel `automotive_term_translations`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `term_id` | UUID | FK → automotive_terms |
| `language_code` | VARCHAR | Bahasa terjemahan |
| `translated_term` | VARCHAR | Istilah terjemahan |
| `translated_definition` | TEXT | Definisi terjemahan |
| `technical_notes` | TEXT | Catatan |

Contoh:
- Torque → Torsi.
- Displacement → Kapasitas mesin.
- Brake Caliper → Kaliper rem.
- Suspension → Sistem suspensi.

Terjemahan tidak boleh menghilangkan makna teknis istilah aslinya.

### 11.18.3. Tabel `automotive_term_relations`

Menghubungkan istilah yang memiliki keterkaitan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `source_term_id` | UUID | FK → automotive_terms |
| `target_term_id` | UUID | FK → automotive_terms |
| `relationship_type` | ENUM | Related, synonym, opposite, part_of, depends_on |

Contoh:
- Turbocharger berhubungan dengan Boost Pressure.
- Crankshaft berhubungan dengan Connecting Rod.
- Regenerative Braking berhubungan dengan Electric Vehicle.

---

## 11.19. Interactive Learning & Visual Explanation

Learning Center dapat terhubung dengan media interaktif untuk membantu pengguna memahami konsep otomotif.

Contoh:
- Diagram alur kerja mesin.
- Visualisasi sistem pendingin.
- Diagram sistem pengereman.
- Penjelasan powertrain.
- Interaksi 3D pada komponen kendaraan.
- Visualisasi sistem transmisi.

### 11.19.1. Tabel `learning_interactive_assets`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_id` | UUID | FK → learning_contents |
| `asset_type` | ENUM | Diagram, 3D, animation, simulation, interactive |
| `media_asset_id` | UUID | FK → media_assets, opsional |
| `vehicle_3d_asset_profile_id` | UUID | FK → vehicle_3d_asset_profiles, opsional |
| `title` | VARCHAR | Judul aset |
| `description` | TEXT | Penjelasan |
| `configuration` | JSONB | Konfigurasi interaksi |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Aset 3D tetap mengikuti model 3D pada Section 06.

Data kendaraan yang ditampilkan tetap mengacu pada Automotive Encyclopedia.

Learning Center hanya mengatur konteks pembelajaran dan hubungan materi dengan aset tersebut.

---

## 11.20. Learning Content Relationships

Materi pembelajaran dapat terhubung dengan berbagai informasi otomotif.

Contoh:
- Materi Engine Fundamentals terhubung dengan Engine Component.
- Materi Turbocharger terhubung dengan kendaraan yang menggunakan turbocharger.
- Materi Suspension terhubung dengan komponen suspensi.
- Materi Electric Vehicle terhubung dengan battery pack dan electric motor.
- Materi Maintenance terhubung dengan panduan servis.

Untuk menjaga integritas relasi, hubungan dibuat melalui tabel bertipe.

### 11.20.1. Tabel `learning_content_vehicle_links`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_id` | UUID | FK → learning_contents |
| `vehicle_model_id` | UUID | FK → vehicle_models, opsional |
| `vehicle_generation_id` | UUID | FK → vehicle_generations, opsional |
| `vehicle_variant_id` | UUID | FK → vehicle_variants, opsional |
| `vehicle_configuration_id` | UUID | FK → vehicle_configurations, opsional |
| `relationship_type` | ENUM | Example, reference, case study |

Setiap record harus memiliki tepat satu target kendaraan.

### 11.20.2. Tabel `learning_content_component_links`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_id` | UUID | FK → learning_contents |
| `configuration_component_id` | UUID | FK → configuration_components, opsional |
| `aftermarket_component_id` | UUID | FK → aftermarket_components, opsional |
| `relationship_type` | ENUM | Explanation, example, reference |

Setiap record harus memiliki tepat satu target komponen.

### 11.20.3. Tabel `learning_content_term_links`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_id` | UUID | FK → learning_contents |
| `term_id` | UUID | FK → automotive_terms |
| `relationship_type` | ENUM | Main term, related term, definition |

Satu materi dapat terhubung dengan banyak istilah.

---

## 11.21. Learning Content Sources & References

Materi pembelajaran harus dapat ditelusuri sumbernya.

Sumber dapat berupa:
- Official technical documentation.
- Manufacturer publications.
- Engineering textbooks.
- Academic publications.
- Reputable automotive references.
- Verified technical resources.

Sumber dan bukti tetap dimiliki Section 05.

### 11.21.1. Tabel `learning_content_evidence_links`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `learning_content_version_id` | UUID | FK → learning_content_versions |
| `source_evidence_id` | UUID | FK → source_evidence |
| `relationship_type` | ENUM | Supports, explains, illustrates, quotes |
| `notes` | TEXT | Catatan |

Materi yang mengandung klaim teknis penting harus memiliki referensi yang sesuai.

Jika sebuah sumber sudah tidak tersedia atau terdapat perubahan informasi, materi dapat ditinjau kembali tanpa menghilangkan versi historisnya.

---

# PART D — CONTENT MANAGEMENT & CROSS-DOMAIN INTEGRATION

## 11.22. Shared Content Management Foundation

Content Management mengelola konten yang dapat digunakan oleh berbagai bagian TORQMETRA.

Namun, perlu dibedakan antara:

- Automotive Learning Content.
- Editorial Articles.
- Technical Guides.
- Automotive News atau Industry Updates.
- Educational References.
- Help Center Content.
- Application Tutorials.

Tidak seluruh konten memiliki tujuan yang sama.

Contohnya:
- Artikel mengenai sejarah Porsche termasuk editorial atau automotive knowledge.
- Materi mengenai cara kerja mesin termasuk learning content.
- Panduan menggunakan fitur Personal Garage termasuk Help Center.
- Panduan mengganti oli kendaraan termasuk maintenance guidance.

### 11.22.1. Tabel `content_categories`

Menyimpan kategori konten umum.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `parent_category_id` | UUID | FK → content_categories, opsional |
| `display_order` | INTEGER | Urutan |
| `is_active` | BOOLEAN | Status aktif |

Kategori umum tidak harus menggantikan kategori khusus Learning atau Modification.

Setiap domain tetap dapat memiliki taxonomy tersendiri sesuai kebutuhan bisnisnya.

### 11.22.2. Tabel `editorial_contents`

Menyimpan artikel dan konten editorial yang bukan bagian dari struktur pembelajaran.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `category_id` | UUID | FK → content_categories |
| `title` | VARCHAR | Judul |
| `slug` | VARCHAR | Identifier |
| `summary` | TEXT | Ringkasan |
| `content_type` | ENUM | Article, news, guide, editorial |
| `status` | ENUM | Draft, review, published, archived |
| `current_version_id` | UUID | FK → editorial_content_versions, opsional |
| `published_at` | TIMESTAMP | Waktu publikasi |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 11.22.3. Tabel `editorial_content_versions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `editorial_content_id` | UUID | FK → editorial_contents |
| `version_number` | INTEGER | Nomor versi |
| `content_body` | TEXT | Isi artikel |
| `change_summary` | TEXT | Ringkasan perubahan |
| `review_status` | ENUM | Draft, pending, approved, rejected |
| `created_by` | UUID | FK → users |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `published_at` | TIMESTAMP | Waktu publikasi |

Editorial content dan learning content dapat memiliki struktur yang berbeda karena kebutuhan penyajian serta pengelolaannya juga berbeda.

### 11.22.4. Tabel `editorial_content_media`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `editorial_content_id` | UUID | FK → editorial_contents |
| `media_asset_id` | UUID | FK → media_assets |
| `media_role` | ENUM | Cover, inline, gallery, attachment |
| `display_order` | INTEGER | Urutan |

Media tetap mengikuti hak penggunaan, versi, dan lifecycle pada Section 06.

---

## 11.23. Content Publishing & Review Lifecycle

Konten harus melalui tahapan pengelolaan yang jelas sebelum ditampilkan secara publik.

Status utama:

| Status | Penjelasan |
|---|---|
| `draft` | Konten masih dibuat |
| `under_review` | Menunggu pemeriksaan |
| `approved` | Telah disetujui |
| `published` | Sudah tersedia untuk pengguna |
| `rejected` | Tidak disetujui |
| `archived` | Tidak lagi aktif ditampilkan |

Workflow administratif dan pengelolaan reviewer tetap diintegrasikan dengan Section 12 — Administration & Content Management.

Section 11 memiliki data konten dan aturan domainnya, sedangkan Section 12 mengelola proses administratif.

### Prinsip publikasi

- Konten tidak boleh dipublikasikan sebelum melewati persyaratan review yang ditetapkan.
- Perubahan substansial harus memiliki versi baru.
- Konten yang sudah dipublikasikan harus mempertahankan riwayat versi.
- Konten yang telah diarsipkan tidak boleh muncul sebagai konten aktif.
- Konten dengan sumber bermasalah dapat ditinjau atau ditarik dari publikasi.
- Konten yang menggunakan media harus mematuhi hak penggunaan pada Section 06.

---

## 11.24. Cross-Domain Integration

Section 11 memiliki banyak hubungan dengan domain lain.

| Domain | Hubungan dengan Section 11 |
|---|---|
| Section 02 — Identity & Access | Identitas user, role, permission |
| Section 03 — Automotive Catalog | Identitas kendaraan dan konfigurasi |
| Section 04 — Vehicle Specifications | Definisi spesifikasi dan komponen standar |
| Section 05 — Provenance & Verification | Sumber, evidence, dan status verifikasi |
| Section 06 — Media & 3D Assets | Gambar, dokumen, video, diagram, aset 3D |
| Section 08 — AI Intelligence | Analisis dan penjelasan berbasis pengetahuan |
| Section 09 — Comparison & Simulator | Referensi hasil perbandingan dan simulasi |
| Section 10 — User Workspace | Personal Garage, progres belajar, koleksi, aktivitas |
| Section 12 — Administration | Review, approval, moderation, publishing |

### A. Integration with Automotive Encyclopedia

Maintenance dan Modification harus mengacu pada identitas kendaraan kanonis.

Tidak boleh membuat identitas kendaraan baru hanya karena terdapat perbedaan konfigurasi modifikasi.

### B. Integration with Specifications

Jika data spesifikasi teknis sudah tersedia pada Section 04, gunakan referensi tersebut.

Jangan membuat definisi yang berbeda untuk satuan atau spesifikasi yang sama tanpa alasan.

### C. Integration with Provenance

Setiap informasi teknis yang memerlukan bukti harus dapat ditelusuri ke sumber melalui Section 05.

### D. Integration with Media

Gambar produk, panduan servis, diagram pembelajaran, dan video tetap menggunakan metadata serta file management pada Section 06.

### E. Integration with AI

AI dapat membantu:
- Menjelaskan komponen aftermarket.
- Menjelaskan panduan perawatan.
- Membantu memahami kompatibilitas.
- Menjelaskan materi pembelajaran.
- Membuat ringkasan konten.
- Membantu pengguna memahami dampak modifikasi.

Namun, AI tidak boleh secara otomatis mengubah data kompatibilitas, spesifikasi, atau konten resmi tanpa proses review yang sesuai.

### F. Integration with User Workspace

- Personal maintenance record mengacu pada garage entry pengguna.
- Modification build dapat dihubungkan dengan Personal Garage.
- Learning progress dikelola pada Section 10.
- Bookmark konten dikelola melalui relasi personal pada Section 10.
- Konten dan hasil teknis tetap berada di Section 11 atau domain sumbernya.

---

## 11.25. Entity Relationship Overview

### Maintenance Domain

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `maintenance_categories` | `maintenance_tasks` | One-to-Many |
| `vehicle_maintenance_programs` | `maintenance_schedule_items` | One-to-Many |
| `maintenance_tasks` | `maintenance_schedule_items` | One-to-Many |
| `maintenance_tasks` | `maintenance_task_requirements` | One-to-Many |
| `maintenance_tasks` | `maintenance_procedure_steps` | One-to-Many |
| `users` | `user_maintenance_records` | One-to-Many |
| `user_garage_entries` | `user_maintenance_records` | One-to-Many |
| `user_maintenance_records` | `user_maintenance_record_items` | One-to-Many |
| `user_maintenance_records` | `maintenance_record_attachments` | One-to-Many |
| `users` | `user_maintenance_reminders` | One-to-Many |
| `user_maintenance_reminders` | `maintenance_reminder_events` | One-to-Many |

### Modification Domain

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `modification_categories` | `aftermarket_components` | One-to-Many |
| `aftermarket_brands` | `aftermarket_components` | One-to-Many |
| `aftermarket_components` | `aftermarket_component_media` | One-to-Many |
| `aftermarket_components` | `aftermarket_component_specifications` | One-to-Many |
| `aftermarket_components` | `component_compatibility_rules` | One-to-Many |
| `component_compatibility_rules` | `component_compatibility_targets` | One-to-Many |
| `component_compatibility_rules` | `component_compatibility_evidence` | One-to-Many |
| `modification_impact_definitions` | `modification_impact_assessments` | One-to-Many |
| `modification_impact_assessments` | `modification_impact_values` | One-to-Many |
| `users` | `modification_builds` | One-to-Many |
| `user_garage_entries` | `modification_builds` | One-to-Many |
| `modification_builds` | `modification_build_items` | One-to-Many |
| `modification_builds` | `modification_build_revisions` | One-to-Many |
| `modification_builds` | `modification_build_analysis` | One-to-Many |

### Learning & Content Domain

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `learning_categories` | `learning_paths` | One-to-Many |
| `learning_categories` | `learning_contents` | One-to-Many |
| `learning_paths` | `learning_path_items` | One-to-Many |
| `learning_contents` | `learning_content_versions` | One-to-Many |
| `learning_content_versions` | `learning_content_blocks` | One-to-Many |
| `automotive_terms` | `automotive_term_translations` | One-to-Many |
| `automotive_terms` | `automotive_term_relations` | One-to-Many |
| `learning_contents` | `learning_interactive_assets` | One-to-Many |
| `learning_contents` | `learning_content_vehicle_links` | One-to-Many |
| `learning_contents` | `learning_content_component_links` | One-to-Many |
| `learning_contents` | `learning_content_term_links` | One-to-Many |
| `learning_content_versions` | `learning_content_evidence_links` | One-to-Many |
| `content_categories` | `editorial_contents` | One-to-Many |
| `editorial_contents` | `editorial_content_versions` | One-to-Many |
| `editorial_contents` | `editorial_content_media` | One-to-Many |

---

## 11.26. Data Integrity & Validation Rules

### A. Maintenance Integrity

- Maintenance program harus memiliki cakupan kendaraan yang jelas.
- Interval servis harus memiliki konteks satuan.
- Rekomendasi teknis harus memiliki sumber atau status yang sesuai.
- Maintenance record harus mengacu pada garage entry milik pengguna yang sama.
- Reminder tidak boleh dianggap sebagai diagnosis otomatis.
- Catatan biaya harus memiliki mata uang.

### B. Modification Integrity

- Aftermarket component harus memiliki identitas internal yang stabil.
- Kompatibilitas harus memiliki target dan konteks kendaraan.
- `unknown` tidak boleh dianggap `compatible`.
- Estimasi harus dibedakan dari pengukuran aktual.
- Build harus memiliki pemilik dan kendaraan yang jelas.
- Modifikasi tidak boleh mengubah canonical vehicle identity.
- Item custom tidak boleh ditampilkan sebagai komponen terverifikasi.

### C. Learning Integrity

- Setiap materi memiliki kategori dan tingkat pembelajaran.
- Versi materi harus dapat ditelusuri.
- Materi yang dipublikasikan harus memenuhi persyaratan review.
- Istilah glossary harus memiliki bahasa dan definisi yang jelas.
- Progres pembelajaran tetap mengacu pada Section 10.
- Konten tidak boleh mengklaim sertifikasi kompetensi jika sistem tidak menyediakan sertifikasi.

### D. Content Integrity

- Slug harus unik sesuai ruang lingkup kontennya.
- Konten harus memiliki status publikasi yang jelas.
- Versi yang dipublikasikan harus dipertahankan.
- Media harus memiliki hak penggunaan yang sesuai.
- Sumber harus dapat ditelusuri.
- Konten yang diarsipkan tidak boleh dianggap sebagai konten aktif.

---

## 11.27. Indexing & Query Considerations

Index awal yang disarankan:

| Table | Index | Tujuan |
|---|---|---|
| `maintenance_tasks` | `(category_id, name)` | Pencarian aktivitas |
| `vehicle_maintenance_programs` | `(vehicle_configuration_id, market_id)` | Pencarian program perawatan |
| `maintenance_schedule_items` | `(maintenance_program_id, maintenance_task_id)` | Mengambil jadwal |
| `user_maintenance_records` | `(user_id, performed_at)` | Riwayat servis pengguna |
| `user_maintenance_records` | `(garage_entry_id, performed_at)` | Riwayat per kendaraan |
| `user_maintenance_reminders` | `(user_id, reminder_status, due_at)` | Pengingat aktif |
| `aftermarket_components` | `(brand_id, category_id)` | Filter komponen |
| `component_compatibility_rules` | `(component_id, verification_status)` | Pemeriksaan kompatibilitas |
| `modification_builds` | `(user_id, updated_at)` | Daftar build pengguna |
| `modification_build_items` | `(build_id, installation_status)` | Isi build |
| `learning_contents` | `(category_id, status, difficulty_level)` | Pencarian materi |
| `learning_content_versions` | `(learning_content_id, version_number)` | Riwayat versi |
| `automotive_terms` | `(language_code, term)` | Pencarian glossary |
| `learning_path_items` | `(learning_path_id, sequence_number)` | Urutan pembelajaran |
| `editorial_contents` | `(category_id, status, published_at)` | Pencarian artikel |

Pencarian teks dan indeks tambahan dapat dikembangkan sesuai kebutuhan aktual.

Optimasi harus mempertimbangkan hasil pengukuran performa, bukan menambahkan infrastruktur pencarian yang kompleks sejak awal.

---

## 11.28. Security, Privacy & Data Lifecycle

Data pada Section 11 mencakup data referensi publik dan data personal pengguna.

Keduanya harus memiliki aturan keamanan yang berbeda.

### A. Public/Reference Data

- Data referensi teknis harus mengikuti provenance.
- Konten publik hanya menampilkan informasi yang telah memenuhi persyaratan publikasi.
- Informasi kompatibilitas yang belum diverifikasi harus diberi label yang sesuai.
- Hak penggunaan media harus diperiksa.

### B. Personal Data

- Maintenance records hanya dapat diakses oleh pemiliknya.
- Modification builds bersifat private secara default.
- Biaya modifikasi dan catatan kendaraan tidak boleh dipublikasikan tanpa izin.
- Lampiran servis harus mengikuti akses private.
- Penghapusan akun harus mengikuti kebijakan lifecycle personal data.

### C. Data Lifecycle

- Data referensi yang sudah tidak berlaku dapat diarsipkan.
- Konten lama dapat dipertahankan sebagai versi historis.
- Komponen aftermarket yang tidak lagi diproduksi dapat diberi status discontinued.
- Compatibility rule yang sudah tidak valid harus ditinjau atau dinonaktifkan.
- Maintenance record historis tidak boleh berubah karena jadwal referensi diperbarui.
- Modification build lama tetap dapat dipertahankan sebagai riwayat.

---

## 11.29. Open Decisions & Future Considerations

Beberapa hal masih perlu diputuskan sebelum implementasi penuh.

| Area | Open Decision |
|---|---|
| Maintenance Coverage | Apakah jadwal perawatan mencakup seluruh kendaraan atau dimulai dari kendaraan prioritas? |
| Maintenance Sources | Sumber manual servis dan rekomendasi produsen apa yang menjadi prioritas? |
| Usage Profiles | Bagaimana definisi normal dan severe usage ditentukan? |
| Maintenance Reminders | Apakah pengingat berbasis mileage cukup menggunakan input manual pada tahap awal? |
| Service Cost | Apakah pencatatan biaya mendukung beberapa mata uang sejak awal? |
| Component Catalog | Apakah katalog aftermarket dimulai dari produk yang paling relevan atau dibuka untuk kontribusi pengguna? |
| Compatibility Verification | Bagaimana proses validasi kecocokan komponen dilakukan? |
| Aftermarket Data | Bagaimana data produk yang discontinued atau berubah spesifikasi ditangani? |
| Performance Impact | Metode pengukuran dan estimasi apa yang boleh digunakan? |
| Modification Sharing | Apakah build dapat dibagikan secara publik sejak versi awal? |
| Learning Curriculum | Apakah learning path memiliki urutan wajib atau hanya rekomendasi? |
| Learning Media | Format diagram dan materi interaktif apa yang diprioritaskan? |
| Glossary Localization | Bahasa apa saja yang didukung pada tahap awal? |
| Content Versioning | Bagaimana aturan perubahan minor dan major pada materi? |
| Editorial Workflow | Bagaimana proses review dan approval konten diintegrasikan dengan Section 12? |
| Content Retention | Berapa lama versi lama dan konten yang diarsipkan dipertahankan? |

Keputusan tersebut dapat ditentukan secara bertahap sesuai prioritas pengembangan.

---

## 11.30. Final Design Principles

Section 11 menggunakan prinsip berikut sebagai fondasi implementasi:

1. **Vehicle Context First:** informasi perawatan dan kompatibilitas harus mempertahankan konteks kendaraan.
2. **Canonical Separation:** modifikasi tidak mengubah identitas kendaraan produksi.
3. **Evidence-Based Maintenance:** panduan perawatan harus memiliki sumber dan batasan yang jelas.
4. **Compatibility Transparency:** sistem tidak boleh mengklaim kecocokan tanpa dasar yang memadai.
5. **Measured vs Estimated:** hasil pengukuran dan estimasi harus dibedakan.
6. **User Data Protection:** catatan perawatan dan modification builds merupakan data personal.
7. **Structured Learning:** materi pembelajaran memiliki kategori, tingkat, struktur, dan relasi yang jelas.
8. **Content Versioning:** perubahan materi harus dapat ditelusuri.
9. **Media Separation:** file tetap dikelola melalui Section 06.
10. **Provenance Integration:** sumber dan bukti tetap mengikuti Section 05.
11. **Domain Ownership:** setiap domain hanya mengelola data yang menjadi tanggung jawabnya.
12. **Incremental Implementation:** fitur dapat dikembangkan secara bertahap tanpa menciptakan duplikasi data.

**Hasil akhir:** Section 11 membangun fondasi pengetahuan dan aktivitas teknis otomotif TORQMETRA. Maintenance Center membantu pengguna memahami dan mengelola perawatan kendaraan, Modification & Tuning menyediakan informasi serta konfigurasi modifikasi, sedangkan Automotive Learning dan Content Management menjadi pusat pengetahuan yang terstruktur, dapat ditelusuri, dan terus dikembangkan.

# SECTION 12 — ADMINISTRATION & PLATFORM OPERATIONS DATA MODEL

## 12.1. Tujuan dan Ruang Lingkup

Section 12 membahas struktur data yang mendukung pengelolaan, pengawasan, administrasi, dan operasional platform TORQMETRA.

Section ini menjadi fondasi untuk Administration Console yang digunakan oleh administrator serta personel internal yang memiliki kewenangan sesuai tugasnya.

Cakupannya meliputi:

1. **Administration Dashboard** — ringkasan kondisi platform dan aktivitas administratif.
2. **User Administration** — pengelolaan akun dan akses pengguna melalui integrasi dengan Section 02.
3. **Automotive Data Administration** — pengelolaan dan pengawasan data kendaraan melalui domain pemiliknya.
4. **Content Administration** — pengelolaan editorial, landing page, Help Center, FAQ, dan tutorial aplikasi.
5. **Review & Moderation** — penugasan, pemeriksaan, persetujuan, dan tindak lanjut konten.
6. **Feedback & Report Management** — penerimaan, pengelompokan, penanganan, dan tanggapan feedback.
7. **Notification Management** — pengelolaan template, pengiriman, dan status distribusi notifikasi.
8. **Subscription & Access Administration** — pengelolaan akses melalui integrasi dengan Section 02.
9. **Platform Configuration** — konfigurasi dinamis dan feature flags.
10. **Audit & Administrative Activity** — pencatatan aktivitas administratif penting.
11. **Data Quality & Content Governance** — pemantauan kualitas informasi dan konten.
12. **Platform Operations** — pencatatan pekerjaan terjadwal, background jobs, dan insiden operasional.

### Tujuan utama

- Menyediakan pusat administrasi yang terstruktur.
- Memastikan setiap tindakan administratif sesuai permission.
- Mempermudah pengelolaan data kendaraan dan konten.
- Menyediakan mekanisme review dan approval.
- Mengelola laporan, bug report, koreksi, dan feedback pengguna.
- Memantau proses distribusi notifikasi.
- Mengelola konfigurasi platform dengan aman.
- Menyediakan audit trail yang dapat ditelusuri.
- Memantau kualitas data dan konten.
- Mendukung pemeliharaan dan operasional platform.

---

## 12.2. Prinsip Dasar Administration & Platform Operations

### A. Administration Console Bukan Pemilik Seluruh Data

Administration Console merupakan pusat pengelolaan dan pengawasan, bukan tempat penyimpanan salinan semua data TORQMETRA.

Contoh:

| Aktivitas Administrator | Domain Pemilik Data |
|---|---|
| Mengubah informasi produsen kendaraan | Section 03 |
| Memperbarui spesifikasi kendaraan | Section 04 |
| Memverifikasi sumber informasi | Section 05 |
| Mengelola file dan media kendaraan | Section 06 |
| Memperbarui informasi perawatan | Section 11 |
| Mengelola komponen aftermarket | Section 11 |
| Menerbitkan materi pembelajaran | Section 11 |
| Mengelola akun dan permission | Section 02 |
| Mengelola feedback pengguna | Section 12 |
| Mengelola konfigurasi platform | Section 12 |

Administrator mengakses dan mengubah informasi melalui layanan domain yang bertanggung jawab atas data tersebut.

### B. Role dan Permission Tidak Dibuat Ulang

Sistem otorisasi tetap mengacu pada:

- `users`
- `roles`
- `permissions`
- `user_roles`
- `role_permissions`
- `user_sessions`
- `access_audit_events`

Seluruhnya dikelola pada Section 02 — Identity & Access Data Model.

Section 12 tidak membuat tabel pengguna administrator atau role baru yang menduplikasi struktur tersebut.

### C. Least Privilege

Setiap administrator hanya memperoleh kewenangan sesuai tugasnya.

Contoh:

- Content Manager dapat mengelola artikel dan halaman publik, tetapi tidak otomatis dapat mengubah role administrator.
- Data Reviewer dapat memeriksa data kendaraan, tetapi tidak otomatis dapat mengelola konfigurasi infrastruktur.
- Feedback Support dapat menjawab laporan pengguna, tetapi tidak otomatis dapat mengubah spesifikasi kendaraan.
- Developer dan Tester menggunakan akses internal sesuai kewenangannya, bukan memperoleh hak Administrator secara otomatis.

### D. Setiap Perubahan Penting Dapat Ditelusuri

Aktivitas administratif penting harus mencatat:

- Siapa yang melakukan tindakan.
- Kapan tindakan dilakukan.
- Jenis tindakan.
- Objek yang terdampak.
- Hasil tindakan.
- Alasan perubahan jika diperlukan.
- Informasi perubahan sebelum dan sesudah tindakan apabila relevan.

### E. Pemisahan Data Administratif dan Data Operasional

Data seperti audit log, status background job, dan insiden operasional memiliki tujuan berbeda.

Sistem tidak boleh mencampur:
- Riwayat aktivitas pengguna.
- Riwayat autentikasi.
- Audit perubahan administratif.
- Log aplikasi.
- Monitoring infrastruktur.
- Status pekerjaan background worker.

Masing-masing membutuhkan struktur dan kebijakan retensi yang sesuai.

---

# PART A — ADMINISTRATION DASHBOARD

## 12.3. Administration Dashboard Overview

Administration Dashboard merupakan halaman utama bagi administrator untuk melihat kondisi platform dan pekerjaan yang membutuhkan perhatian.

Dashboard tidak harus memiliki tabel khusus untuk menyimpan seluruh angka statistik.

Pada tahap awal, sebagian besar informasinya dapat berasal dari query terhadap domain yang memiliki data asli.

### Informasi yang ditampilkan

**1. Platform Overview**
- Jumlah pengguna.
- Jumlah kendaraan dan konfigurasi.
- Jumlah konten yang dipublikasikan.
- Jumlah materi pembelajaran.
- Jumlah feedback.
- Jumlah background jobs.
- Status pekerjaan administratif.

**2. User Overview**
- Pengguna terdaftar.
- Akun aktif.
- Akun yang ditangguhkan.
- Akun yang menunggu verifikasi.
- Aktivitas pengguna sesuai kebijakan privasi.

**3. Automotive Data Overview**
- Jumlah manufacturer dan brand.
- Jumlah model, generation, variant, configuration.
- Data yang belum diverifikasi.
- Data dengan konflik.
- Data yang membutuhkan koreksi.

**4. Content Overview**
- Konten draft.
- Konten yang menunggu review.
- Konten yang dipublikasikan.
- Konten yang diarsipkan.
- Konten yang membutuhkan pembaruan.

**5. Feedback Overview**
- Feedback baru.
- Feedback dengan prioritas tinggi.
- Feedback yang sedang ditangani.
- Feedback yang menunggu tanggapan.
- Feedback yang telah diselesaikan.

**6. Platform Operations**
- Background jobs yang gagal.
- Proses yang sedang berjalan.
- Insiden aktif.
- Status pemeriksaan kesehatan sistem yang tersedia.

### Prinsip dashboard

- Data dashboard berasal dari domain pemiliknya.
- Ringkasan tidak boleh menjadi sumber data utama kedua.
- Informasi yang ditampilkan mengikuti permission administrator.
- Statistik historis dapat menggunakan snapshot atau materialized view jika volume data membutuhkannya.
- Data operasional sensitif tidak ditampilkan kepada role yang tidak berwenang.

### 12.3.1. Tabel `admin_dashboard_snapshots` — Optional

Snapshot dapat digunakan ketika perhitungan dashboard terlalu berat atau membutuhkan pencatatan statistik historis.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `snapshot_type` | VARCHAR | Jenis statistik |
| `snapshot_period` | ENUM | Hourly, daily, weekly, monthly |
| `snapshot_date` | TIMESTAMP | Waktu snapshot |
| `snapshot_data` | JSONB | Ringkasan statistik |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Tabel ini bersifat opsional.

Dashboard tahap awal sebaiknya menggunakan query langsung terlebih dahulu sampai kebutuhan optimasi terbukti.

---

## 12.4. Administration Workspace & Work Queues

Administrator membutuhkan area kerja untuk melihat berbagai pekerjaan yang perlu diselesaikan.

Contoh:
- Pemeriksaan sumber kendaraan.
- Verifikasi spesifikasi.
- Review konten pembelajaran.
- Review artikel editorial.
- Penanganan feedback.
- Pemeriksaan lisensi media.
- Penyelesaian masalah kualitas data.

Namun, pekerjaan tersebut tidak semuanya harus disimpan sebagai satu jenis task administratif.

### Pembagian tanggung jawab

| Jenis Pekerjaan | Pemilik Workflow |
|---|---|
| Data verification dan conflict review | Section 05 |
| Learning content publication | Section 11 |
| Editorial content publication | Section 11 |
| Media approval dan rights review | Section 06 |
| Feedback handling | Section 12 |
| Account dan access administration | Section 02 |
| Background job execution | Domain terkait dan infrastructure |
| Cross-domain dashboard aggregation | Section 12 |

Administration Dashboard menggabungkan informasi pekerjaan dari domain-domain tersebut menjadi satu work queue.

Dengan demikian, sistem tidak membuat ulang `data_review_tasks`, `data_conflicts`, atau workflow domain lainnya.

---

# PART B — USER & ACCESS ADMINISTRATION

## 12.5. User Administration

Administrator dapat melakukan pengelolaan akun pengguna sesuai permission yang diberikan.

Fitur yang didukung:

- Melihat daftar pengguna.
- Mencari akun.
- Memfilter status pengguna.
- Melihat informasi profil yang diizinkan.
- Meninjau status verifikasi.
- Mengelola status akun.
- Mengelola role dan permission sesuai kewenangan.
- Meninjau aktivitas keamanan yang diizinkan.
- Melakukan tindakan administratif terhadap akun.

### Data ownership

Seluruh data akun tetap dimiliki Section 02.

| Data | Tabel Pemilik |
|---|---|
| User identity | `users`, `user_identities` |
| User profile | `user_profiles` |
| Credentials | `user_credentials` |
| Sessions | `user_sessions` |
| Roles | `roles` |
| Permissions | `permissions` |
| User role assignments | `user_roles` |
| Role permissions | `role_permissions` |
| Subscription plans | `access_plans` |
| Entitlements | `entitlements` |
| User plan assignment | `user_plan_assignments` |

### Aturan administrasi

- Administrator tidak boleh membaca password atau token autentikasi.
- Pengelolaan akun harus menggunakan service Section 02.
- Perubahan status dan permission harus dicatat dalam audit.
- Tindakan sensitif harus membutuhkan permission khusus.
- Administrator tidak boleh memberikan permission kepada dirinya sendiri secara bebas tanpa aturan tambahan.
- Developer dan Tester tetap memiliki batas akses berdasarkan tugas dan lingkungan.

### 12.5.1. Tabel khusus User Administration

Tidak diperlukan tabel pengguna administrator baru.

Jika diperlukan pencatatan permintaan tindakan administratif yang belum dieksekusi, hal tersebut dapat menggunakan workflow approval yang dibahas pada bagian audit dan konfigurasi.

Riwayat perubahan status akun dan perubahan hak akses tetap dicatat melalui mekanisme Section 02 dan audit administratif yang relevan.

---

## 12.6. Subscription & Access Administration

Pengelolaan subscription dan entitlement tetap berada di Section 02.

Section 12 menyediakan antarmuka administratif untuk:

- Melihat daftar access plans.
- Mengelola entitlement sesuai permission.
- Meninjau kuota.
- Mengatur internal access.
- Memeriksa status akses.
- Meninjau penggunaan fitur.
- Mengelola preview atau ketersediaan fitur.

### Batasan penting

- Role bukan subscription.
- Premium bukan Administrator.
- Internal Access tidak otomatis memberikan akses penuh.
- Pembayaran tidak menjadi persyaratan fondasi administrasi awal.
- Secret payment provider tidak disimpan di tabel administrasi.

Tindakan pada data akses harus dilakukan melalui layanan yang dimiliki Section 02.

---

# PART C — DATA & CONTENT ADMINISTRATION

## 12.7. Automotive Data Administration

Administration Console menyediakan akses administratif ke data Automotive Encyclopedia.

Cakupan pengelolaan:

**Manufacturer & Brand**
- Manufacturer records.
- Brand records.
- Alias.
- Manufacturer-brand relationships.
- Origin country.
- Headquarters.
- Historical status.
- Duplicate candidates.

**Vehicle Catalog**
- Vehicle models.
- Generations.
- Variants.
- Configurations.
- Vehicle aliases.
- Market offerings.
- Classifications.
- Relationships.

**Vehicle Specifications**
- Engine specifications.
- Transmission.
- Drivetrain.
- Electric powertrain.
- Performance.
- Dimensions.
- Safety features.
- Technical attributes.

### Data ownership

| Data Administratif | Domain Pemilik |
|---|---|
| Manufacturer dan brand | Section 03 |
| Vehicle identity | Section 03 |
| Vehicle classification | Section 03 |
| Vehicle specifications | Section 04 |
| Data source dan evidence | Section 05 |
| Verification dan conflicts | Section 05 |
| Media dan file assets | Section 06 |

### Aturan

1. Administrator mengakses data melalui API atau application service domain terkait.
2. Tidak membuat tabel duplikasi untuk menyimpan versi administratif dari setiap entitas kendaraan.
3. Perubahan data harus mengikuti validasi domain.
4. Perubahan yang membutuhkan evidence harus menyertakan sumber.
5. Perubahan terhadap data penting harus dapat ditelusuri.
6. Data yang belum memenuhi persyaratan publikasi tidak boleh langsung ditampilkan sebagai informasi terverifikasi.

### 12.7.1. Administrative Data Preview

Sebelum perubahan diterapkan, sistem dapat menampilkan preview:

- Data saat ini.
- Data yang diusulkan.
- Field yang mengalami perubahan.
- Sumber pendukung.
- Status verifikasi.
- Peringatan konflik.
- Dampak terhadap relasi data.

Preview merupakan bagian dari proses aplikasi dan tidak memerlukan salinan permanen seluruh data kendaraan.

Snapshot perubahan yang memang perlu disimpan untuk audit masuk ke `admin_audit_events`.

---

## 12.8. Content Administration

Content Administration bertanggung jawab terhadap konten yang ditampilkan pada halaman publik maupun halaman bantuan aplikasi.

Konten yang dikelola meliputi:

1. Editorial content.
2. Landing page content.
3. Help Center.
4. FAQ.
5. Application tutorials.
6. Guided onboarding.
7. Konten informasi platform.

Sementara itu, materi pembelajaran otomotif tetap dikelola oleh Section 11.

### Content ownership

| Jenis Konten | Pemilik |
|---|---|
| Editorial articles | Section 11 |
| Automotive Learning | Section 11 |
| Glossary otomotif | Section 11 |
| Landing page placement | Section 12 |
| Help Center articles | Section 12 |
| FAQ | Section 12 |
| Application tutorials | Section 12 |
| Onboarding configuration | Section 12 |
| Image dan video files | Section 06 |

---

## 12.9. Landing Page Content Management

Landing page digunakan untuk memperkenalkan TORQMETRA dan menampilkan konten pilihan.

Pengelolaan dapat mencakup:

- Hero section.
- Banner.
- Featured automotive content.
- Featured articles.
- Featured learning materials.
- Promotional information.
- Highlights.
- Section visibility.
- Publication scheduling.

Konten editorial tetap mengacu pada Section 11. Section 12 hanya mengelola penempatan dan komposisinya pada landing page.

### 12.9.1. Tabel `landing_page_sections`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `section_key` | VARCHAR | Identifier section |
| `name` | VARCHAR | Nama section |
| `description` | TEXT | Deskripsi |
| `section_type` | ENUM | Hero, banner, featured, grid, carousel, custom |
| `display_order` | INTEGER | Urutan |
| `section_status` | ENUM | Draft, active, inactive, archived |
| `visible_from` | TIMESTAMP | Waktu mulai tampil |
| `visible_until` | TIMESTAMP | Waktu akhir tampil |
| `created_by` | UUID | FK → users |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.9.2. Tabel `landing_page_items`

Menyimpan item yang ditampilkan dalam suatu section.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `section_id` | UUID | FK → landing_page_sections |
| `target_domain` | VARCHAR | Domain tujuan |
| `target_type` | VARCHAR | Jenis entitas |
| `target_id` | UUID | ID entitas tujuan |
| `media_asset_id` | UUID | FK → media_assets, opsional |
| `title_override` | VARCHAR | Judul tampilan opsional |
| `summary_override` | TEXT | Ringkasan tampilan opsional |
| `display_order` | INTEGER | Urutan tampilan |
| `is_active` | BOOLEAN | Status aktif |

**Catatan relasi:**

`target_domain`, `target_type`, dan `target_id` merupakan referensi navigasi menuju konten yang dimiliki domain lain, bukan foreign key untuk integritas data.

Ketika item mengacu pada konten editorial atau learning content, aplikasi harus memvalidasi target melalui service domain pemiliknya.

Tidak boleh mengubah atau menghapus data konten asli hanya karena item di landing page dihapus.

---

## 12.10. Help Center, FAQ & Tutorial Management

Help Center berbeda dari Automotive Learning Center.

**Help Center menjelaskan cara menggunakan TORQMETRA.**

Contoh:
- Cara menggunakan Vehicle Comparison.
- Cara menyimpan kendaraan ke Personal Garage.
- Cara menggunakan AI Assistant.
- Cara menjalankan Race Simulator.
- Cara mengubah pengaturan akun.

**Automotive Learning Center menjelaskan pengetahuan otomotif.**

Contoh:
- Cara kerja mesin pembakaran internal.
- Perbedaan FWD, RWD, dan AWD.
- Prinsip turbocharger.
- Teknologi baterai EV.

### 12.10.1. Tabel `help_categories`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `parent_category_id` | UUID | FK → help_categories, opsional |
| `display_order` | INTEGER | Urutan |
| `is_active` | BOOLEAN | Status aktif |

Contoh:
- Getting Started.
- Account & Security.
- Automotive Encyclopedia.
- AI Assistant.
- Vehicle Comparison.
- Race Simulator.
- Personal Garage.
- Maintenance & Modification.

### 12.10.2. Tabel `help_contents`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `category_id` | UUID | FK → help_categories |
| `title` | VARCHAR | Judul |
| `slug` | VARCHAR | Identifier |
| `summary` | TEXT | Ringkasan |
| `content_type` | ENUM | Article, FAQ, tutorial, troubleshooting, guide |
| `current_version_id` | UUID | FK → help_content_versions, opsional |
| `content_status` | ENUM | Draft, review, published, archived |
| `created_by` | UUID | FK → users |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.10.3. Tabel `help_content_versions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `help_content_id` | UUID | FK → help_contents |
| `version_number` | INTEGER | Nomor versi |
| `content_body` | TEXT | Isi konten |
| `change_summary` | TEXT | Ringkasan perubahan |
| `review_status` | ENUM | Draft, pending, approved, rejected |
| `created_by` | UUID | FK → users |
| `published_at` | TIMESTAMP | Waktu publikasi |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 12.10.4. Tabel `help_content_blocks`

Digunakan apabila artikel bantuan atau tutorial memerlukan struktur lebih kompleks.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `content_version_id` | UUID | FK → help_content_versions |
| `block_type` | ENUM | Heading, text, image, video, step, warning, callout |
| `title` | VARCHAR | Judul blok |
| `body` | TEXT | Isi |
| `media_asset_id` | UUID | FK → media_assets, opsional |
| `display_order` | INTEGER | Urutan |
| `block_metadata` | JSONB | Konfigurasi tambahan |

Contoh tutorial:

1. Introduction.
2. Open Feature.
3. Select Required Options.
4. Complete Action.
5. Expected Result.
6. Troubleshooting.

### 12.10.5. Tabel `help_content_module_links`

Menghubungkan artikel bantuan dengan product module.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `help_content_id` | UUID | FK → help_contents |
| `module_key` | VARCHAR | Identifier module |
| `relationship_type` | ENUM | Related, troubleshooting, tutorial |
| `created_at` | TIMESTAMP | Waktu pembuatan |

---

## 12.11. Guided Onboarding Management

Guided Onboarding memperkenalkan fungsi TORQMETRA kepada pengguna baru.

Sistem mendukung:
- Introduction.
- Next.
- Previous.
- Skip.
- Finish.
- Akses untuk membuka kembali panduan.
- Alur onboarding sesuai bagian aplikasi.

### 12.11.1. Tabel `onboarding_flows`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `flow_key` | VARCHAR | Identifier flow |
| `name` | VARCHAR | Nama onboarding |
| `description` | TEXT | Deskripsi |
| `target_audience` | ENUM | Guest, registered_user, internal |
| `version_number` | INTEGER | Versi flow |
| `flow_status` | ENUM | Draft, published, archived |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.11.2. Tabel `onboarding_steps`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `flow_id` | UUID | FK → onboarding_flows |
| `step_number` | INTEGER | Urutan |
| `title` | VARCHAR | Judul |
| `description` | TEXT | Penjelasan |
| `target_route` | VARCHAR | Halaman tujuan |
| `target_element_key` | VARCHAR | Identifier elemen UI, opsional |
| `media_asset_id` | UUID | FK → media_assets, opsional |
| `is_skippable` | BOOLEAN | Boleh dilewati |
| `step_metadata` | JSONB | Pengaturan tampilan |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### Aturan onboarding

- Setiap flow dapat memiliki beberapa versi.
- Perubahan struktur yang signifikan harus mempertahankan histori flow sebelumnya.
- Progress pengguna tidak disimpan di tabel konfigurasi onboarding.
- Progress personal pengguna berada pada User Workspace, sehingga dapat dikelola melalui pengembangan Section 10.
- `target_route` dan `target_element_key` harus sesuai dengan UI yang benar-benar tersedia.
- Onboarding tidak boleh membuat interaksi aplikasi menjadi wajib atau menghalangi akses pengguna ke fitur utama tanpa alasan yang jelas.

---

## 12.12. Content Review & Approval Workflow

Konten yang akan dipublikasikan perlu melalui proses pemeriksaan.

Contoh:
- Editorial article.
- Help Center article.
- FAQ.
- Tutorial.
- Learning content.
- Landing page content.

Section 11 dan domain konten terkait tetap memiliki data utama serta status publikasi.

Section 12 menyediakan mekanisme administrasi untuk penugasan dan pencatatan review konten lintas domain.

### 12.12.1. Tabel `admin_content_review_tasks`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `target_domain` | VARCHAR | Domain pemilik konten |
| `target_type` | VARCHAR | Jenis entitas konten |
| `target_id` | UUID | ID konten |
| `target_version_id` | UUID | ID versi konten |
| `assigned_reviewer_id` | UUID | FK → users |
| `review_type` | ENUM | Editorial, technical, source, media, localization |
| `review_status` | ENUM | Pending, in_review, approved, rejected, revision_required |
| `due_at` | TIMESTAMP | Target penyelesaian, opsional |
| `assigned_at` | TIMESTAMP | Waktu penugasan |
| `completed_at` | TIMESTAMP | Waktu penyelesaian |
| `created_by` | UUID | FK → users |

`target_domain`, `target_type`, `target_id`, dan `target_version_id` merupakan referensi administratif menuju objek konten.

Relasi tersebut bukan foreign key ke seluruh tabel domain karena setiap domain memiliki struktur konten sendiri.

Service domain pemilik harus memvalidasi target sebelum tindakan review dijalankan.

### 12.12.2. Tabel `admin_content_review_decisions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `review_task_id` | UUID | FK → admin_content_review_tasks |
| `reviewer_id` | UUID | FK → users |
| `decision` | ENUM | Approved, rejected, revision_required |
| `review_comment` | TEXT | Catatan pemeriksaan |
| `decided_at` | TIMESTAMP | Waktu keputusan |

### Aturan approval

- Reviewer harus memiliki permission yang sesuai.
- Pembuat konten tidak otomatis menjadi satu-satunya pihak yang dapat menyetujui konten sensitif.
- Keputusan review harus tercatat.
- Approval administratif tidak boleh langsung mengubah data domain tanpa validasi.
- Status publikasi akhir tetap diperbarui melalui layanan pemilik konten.

---

# PART D — FEEDBACK & REPORT MANAGEMENT

## 12.13. Feedback & Report Overview

Feedback System memungkinkan pengguna terdaftar maupun guest memberikan masukan terhadap TORQMETRA.

Jenis feedback:

- Bug Report.
- Data Correction.
- Content Report.
- Feature Request.
- Technical Issue.
- General Question.
- User Experience Feedback.
- Security Report.

Setiap laporan memperoleh reference ID agar proses penanganannya dapat ditelusuri.

### Prinsip utama

- Feedback pengguna terdaftar dihubungkan dengan akun sebenarnya.
- Guest tidak dibuatkan akun palsu hanya untuk mengirim feedback.
- Data kontak guest dipisahkan dari identitas akun.
- Setiap feedback memiliki status dan histori.
- Respons administrator dapat diberikan melalui mekanisme yang sesuai.
- Feedback tidak otomatis menjadi perubahan pada data utama.

---

## 12.14. Feedback Categories

### 12.14.1. Tabel `feedback_categories`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | Nama kategori |
| `slug` | VARCHAR | Identifier |
| `description` | TEXT | Deskripsi |
| `priority_default` | ENUM | Low, normal, high, critical |
| `is_active` | BOOLEAN | Status aktif |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Contoh kategori:
- Bug Report.
- Incorrect Vehicle Data.
- Incorrect Specification.
- Content Issue.
- Feature Request.
- Account Problem.
- Technical Support.
- General Feedback.
- Security Concern.

---

## 12.15. Feedback Case Management

Untuk menjaga proses administrasi tetap terpusat tanpa membuat identitas guest palsu, feedback menggunakan satu mekanisme case management dengan pemisahan identitas pengirim.

### 12.15.1. Tabel `feedback_guest_contacts`

Menyimpan informasi kontak yang diberikan guest secara terpisah dari tabel `users`.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `contact_email_encrypted` | TEXT | Email terenkripsi, opsional |
| `contact_name` | VARCHAR | Nama yang diberikan, opsional |
| `verification_status` | ENUM | Unverified, verified |
| `retention_until` | TIMESTAMP | Batas retensi |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Informasi kontak guest hanya digunakan untuk kebutuhan penanganan feedback yang relevan.

### 12.15.2. Tabel `feedback_cases`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `reference_code` | VARCHAR | Nomor referensi unik |
| `category_id` | UUID | FK → feedback_categories |
| `submitted_by_user_id` | UUID | FK → users, opsional |
| `guest_contact_id` | UUID | FK → feedback_guest_contacts, opsional |
| `title` | VARCHAR | Judul laporan |
| `description` | TEXT | Detail feedback |
| `priority` | ENUM | Low, normal, high, critical |
| `case_status` | ENUM | New, triaged, assigned, in_progress, waiting_user, resolved, closed, rejected |
| `assigned_to_user_id` | UUID | FK → users, opsional |
| `resolution_summary` | TEXT | Ringkasan penyelesaian |
| `submitted_at` | TIMESTAMP | Waktu pengiriman |
| `updated_at` | TIMESTAMP | Waktu pembaruan |
| `resolved_at` | TIMESTAMP | Waktu penyelesaian, opsional |

**Integrity rule:**

- Tepat satu identitas pengirim harus diisi: `submitted_by_user_id` atau `guest_contact_id`.
- Guest tidak perlu memiliki row pada `users`.
- Reference code harus unik.
- Pengelolaan case harus memeriksa permission administrator yang bertugas.

### 12.15.3. Tabel `feedback_case_messages`

Menyimpan percakapan dan tanggapan terkait feedback.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `feedback_case_id` | UUID | FK → feedback_cases |
| `author_user_id` | UUID | FK → users, opsional |
| `author_type` | ENUM | User, admin, guest, system |
| `message_type` | ENUM | Reply, internal_note, system_update |
| `message_body` | TEXT | Isi pesan |
| `visibility` | ENUM | Public_to_submitter, internal_only |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Internal note hanya dapat dilihat oleh personel yang berwenang.

### 12.15.4. Tabel `feedback_case_status_history`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `feedback_case_id` | UUID | FK → feedback_cases |
| `previous_status` | VARCHAR | Status sebelumnya |
| `new_status` | VARCHAR | Status baru |
| `changed_by` | UUID | FK → users, opsional untuk perubahan sistem |
| `change_reason` | TEXT | Alasan perubahan |
| `changed_at` | TIMESTAMP | Waktu perubahan |

### 12.15.5. Tabel `feedback_case_attachments`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `feedback_case_id` | UUID | FK → feedback_cases |
| `media_asset_id` | UUID | FK → media_assets |
| `attachment_type` | ENUM | Screenshot, image, document, other |
| `created_at` | TIMESTAMP | Waktu penambahan |

Lampiran tetap mengikuti kebijakan file private pada Section 06 jika memuat informasi pribadi atau internal.

### 12.15.6. Tabel `feedback_case_resource_references`

Menghubungkan feedback dengan sumber daya TORQMETRA yang dilaporkan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `feedback_case_id` | UUID | FK → feedback_cases |
| `target_domain` | VARCHAR | Domain target |
| `target_type` | VARCHAR | Jenis target |
| `target_id` | UUID | ID target |
| `relationship_type` | ENUM | Incorrect_data, bug_location, content_report, related_resource |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Referensi ini merupakan navigational reference, bukan foreign key ke seluruh tabel domain.

Domain pemilik tetap bertanggung jawab memvalidasi objek serta melaksanakan koreksi.

### 12.15.7. Alur penanganan Feedback

1. Pengguna atau guest mengirim feedback.
2. Sistem membuat `feedback_cases`.
3. Sistem menghasilkan `reference_code`.
4. Administrator melakukan triage.
5. Feedback diberi kategori dan prioritas.
6. Case ditugaskan kepada personel yang sesuai.
7. Administrator melakukan investigasi.
8. Jika perlu, case diteruskan ke domain pemilik masalah.
9. Administrator mengirim tanggapan.
10. Status diperbarui hingga resolved atau closed.

Feedback mengenai spesifikasi kendaraan tidak otomatis mengubah Section 04. Koreksi harus mengikuti proses verifikasi dan evidence pada Section 05.

---

# PART E — NOTIFICATION MANAGEMENT

## 12.16. Notification Management Overview

Notification Management mengelola template dan proses pengiriman notifikasi yang digunakan oleh berbagai bagian TORQMETRA.

Jenis notifikasi dapat mencakup:

- Account Notification.
- Security Notification.
- Feedback Response.
- System Announcement.
- Maintenance Reminder.
- Background Job Notification.
- Content Update.
- General Platform Information.

### Batas tanggung jawab

Section 10 memiliki `user_notifications` sebagai data inbox pengguna, termasuk status dibaca dan belum dibaca.

Section 12 memiliki tanggung jawab terhadap:
- Template notifikasi.
- Versi template.
- Distribusi notifikasi.
- Target penerima.
- Riwayat percobaan pengiriman.
- Status distribusi kanal eksternal.

Dengan demikian, isi inbox pengguna tidak diduplikasi di Section 12.

---

## 12.17. Notification Templates

### 12.17.1. Tabel `notification_templates`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `template_key` | VARCHAR | Identifier template |
| `category` | ENUM | Account, security, feedback, system, activity |
| `description` | TEXT | Penjelasan |
| `template_status` | ENUM | Draft, active, inactive, archived |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.17.2. Tabel `notification_template_versions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `template_id` | UUID | FK → notification_templates |
| `version_number` | INTEGER | Nomor versi |
| `language_code` | VARCHAR | Bahasa template |
| `subject_template` | TEXT | Template judul |
| `body_template` | TEXT | Template pesan |
| `channel` | ENUM | In-app, email, other |
| `created_by` | UUID | FK → users |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Template harus menggunakan placeholder yang tervalidasi.

Sistem tidak boleh memasukkan password, token, API key, atau data sensitif ke dalam pesan.

---

## 12.18. Notification Dispatch & Delivery

### 12.18.1. Tabel `notification_dispatches`

Mencatat satu proses distribusi notifikasi.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `template_version_id` | UUID | FK → notification_template_versions |
| `trigger_type` | ENUM | System_event, admin_action, scheduled, domain_event |
| `trigger_domain` | VARCHAR | Domain pemicu |
| `trigger_reference_id` | UUID | Referensi peristiwa pemicu |
| `target_scope` | ENUM | Single_user, selected_users, audience_rule |
| `targeting_rules` | JSONB | Aturan penerima yang tervalidasi |
| `dispatch_status` | ENUM | Pending, processing, completed, partial, failed |
| `scheduled_at` | TIMESTAMP | Jadwal pengiriman |
| `created_by` | UUID | FK → users, opsional untuk sistem |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 12.18.2. Tabel `notification_delivery_attempts`

Mencatat setiap percobaan pengiriman.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `dispatch_id` | UUID | FK → notification_dispatches |
| `recipient_user_id` | UUID | FK → users, opsional |
| `guest_contact_id` | UUID | FK → feedback_guest_contacts, opsional |
| `user_notification_id` | UUID | FK → user_notifications, opsional |
| `delivery_channel` | ENUM | In-app, email |
| `delivery_status` | ENUM | Pending, sent, delivered, failed, skipped |
| `attempt_number` | INTEGER | Nomor percobaan |
| `provider_reference` | VARCHAR | Referensi provider, opsional |
| `error_code` | VARCHAR | Kode error yang aman |
| `attempted_at` | TIMESTAMP | Waktu percobaan |

**Aturan:**

- Target penerima harus jelas.
- Percobaan ulang harus memiliki batas dan kebijakan idempotency.
- Data kontak guest tidak boleh tersebar ke log umum.
- Notifikasi dalam aplikasi mengacu pada record Section 10.
- Kegagalan pengiriman email tidak boleh menghapus notifikasi yang sudah tersimpan di inbox.
- External notification provider menggunakan adapter agar dapat diganti.

---

# PART F — PLATFORM CONFIGURATION & FEATURE FLAGS

## 12.19. Platform Configuration

Platform Configuration mengelola pengaturan dinamis yang memang diizinkan untuk diubah melalui Administration Console.

Contoh:
- Informasi platform.
- Pengaturan tampilan tertentu.
- Batas operasional aplikasi yang aman untuk diubah.
- Pengaturan public availability.
- Pengaturan fitur tertentu.
- Konfigurasi non-secret yang diperlukan oleh aplikasi.

Konfigurasi yang bersifat sensitif harus dikelola melalui mekanisme secret management pada infrastructure, bukan dashboard biasa.

### 12.19.1. Tabel `platform_settings`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `setting_key` | VARCHAR | Identifier |
| `setting_group` | VARCHAR | Kelompok konfigurasi |
| `description` | TEXT | Penjelasan |
| `value_type` | ENUM | String, number, boolean, object, array |
| `setting_value` | JSONB | Nilai konfigurasi |
| `environment` | ENUM | Development, testing, staging, production |
| `visibility` | ENUM | Public, internal |
| `is_editable` | BOOLEAN | Dapat diubah melalui admin |
| `updated_by` | UUID | FK → users |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### Aturan konfigurasi

- Setting key harus unik pada environment terkait.
- Nilai harus divalidasi berdasarkan tipe dan aturan konfigurasi.
- Setting yang tidak boleh diubah melalui dashboard harus ditandai.
- Data sensitif tidak boleh disimpan sebagai setting biasa.
- Perubahan environment production membutuhkan permission khusus.
- Perubahan konfigurasi harus masuk audit.

---

## 12.20. Feature Flag Management

Feature flag memungkinkan TORQMETRA mengatur ketersediaan fitur tanpa harus mengubah kode setiap kali fitur diaktifkan atau dinonaktifkan.

Contoh:
- Enable AI Assistant.
- Enable Circuit Race.
- Enable 3D Vehicle Viewer.
- Enable Public Modification Builds.
- Enable Experimental Feature.
- Enable New Learning Interface.

Feature flags tidak menggantikan authorization atau entitlement.

Jika suatu fitur dinonaktifkan melalui feature flag, backend tetap wajib memeriksa permission dan entitlement saat fitur diaktifkan.

### 12.20.1. Tabel `feature_flags`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `flag_key` | VARCHAR | Identifier unik |
| `name` | VARCHAR | Nama fitur |
| `description` | TEXT | Deskripsi |
| `default_value` | BOOLEAN | Nilai default |
| `environment` | ENUM | Environment |
| `flag_status` | ENUM | Active, inactive, archived |
| `created_by` | UUID | FK → users |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.20.2. Tabel `feature_flag_rules`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `feature_flag_id` | UUID | FK → feature_flags |
| `rule_type` | ENUM | Role, entitlement, environment, percentage, user_allowlist |
| `rule_configuration` | JSONB | Kondisi aturan |
| `rule_result` | BOOLEAN | Hasil jika cocok |
| `priority` | INTEGER | Urutan evaluasi |
| `is_active` | BOOLEAN | Status aktif |

### Aturan Feature Flags

- Evaluasi feature flags dilakukan di backend untuk keputusan akses.
- Rule harus menggunakan struktur yang tervalidasi.
- Jangan menjalankan arbitrary code dari JSONB.
- Default value harus ditentukan dengan jelas.
- Fitur eksperimental harus dapat dinonaktifkan tanpa mengubah data utama.
- Feature flags harus memiliki histori perubahan.
- Feature flag tidak boleh menjadi satu-satunya pengaman endpoint.

---

## 12.21. Configuration Revision History

### 12.21.1. Tabel `platform_configuration_revisions`

Menyimpan snapshot perubahan konfigurasi atau feature flags.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `configuration_type` | ENUM | Platform setting, feature flag, feature rule |
| `target_id` | UUID | ID konfigurasi |
| `previous_value` | JSONB | Nilai sebelumnya yang telah disaring |
| `new_value` | JSONB | Nilai baru yang telah disaring |
| `change_reason` | TEXT | Alasan perubahan |
| `changed_by` | UUID | FK → users |
| `changed_at` | TIMESTAMP | Waktu perubahan |

Nilai sensitif tidak boleh disimpan dalam snapshot.

Perubahan konfigurasi production yang berdampak besar dapat memerlukan approval tambahan sesuai kebijakan yang ditetapkan.

---

# PART G — AUDIT & ADMINISTRATIVE ACTIVITY

## 12.22. Audit Log Overview

Audit Log berfungsi mencatat tindakan administratif dan perubahan penting pada TORQMETRA.

Contoh:
- User account suspended.
- Role changed.
- Permission updated.
- Vehicle specification corrected.
- Manufacturer record updated.
- Content published.
- Content archived.
- Feedback resolved.
- Feature flag changed.
- Platform setting updated.
- Administrative configuration modified.

Audit log berbeda dari:

| Jenis Pencatatan | Pemilik |
|---|---|
| Authentication events | Section 02 |
| Access audit events | Section 02 |
| Source verification history | Section 05 |
| User activity history | Section 10 |
| Simulation execution history | Section 09 |
| Administrative audit | Section 12 |
| Application logs | Infrastructure |
| System metrics | Monitoring infrastructure |

---

## 12.23. Administrative Audit Events

### 12.23.1. Tabel `admin_audit_events`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `actor_user_id` | UUID | FK → users |
| `actor_role_snapshot` | VARCHAR | Role saat tindakan terjadi |
| `action_type` | VARCHAR | Jenis tindakan |
| `resource_domain` | VARCHAR | Domain objek |
| `resource_type` | VARCHAR | Jenis objek |
| `resource_id` | UUID | ID objek |
| `action_result` | ENUM | Success, failed, rejected |
| `change_reason` | TEXT | Alasan perubahan |
| `correlation_id` | VARCHAR | ID penelusuran request |
| `source_ip` | INET | Informasi IP sesuai kebijakan |
| `occurred_at` | TIMESTAMP | Waktu tindakan |
| `event_checksum` | VARCHAR | Checksum untuk pemeriksaan integritas, opsional |

### 12.23.2. Tabel `admin_audit_event_changes`

Digunakan untuk mencatat perubahan field yang relevan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `audit_event_id` | UUID | FK → admin_audit_events |
| `field_name` | VARCHAR | Nama field |
| `old_value_redacted` | JSONB | Nilai sebelumnya yang telah disaring |
| `new_value_redacted` | JSONB | Nilai sesudah perubahan yang telah disaring |

### Audit rules

- Audit event bersifat append-only.
- Administrator biasa tidak boleh mengubah atau menghapus histori audit.
- Perubahan sensitif harus dicatat.
- Password, OTP, session token, API key, dan secret tidak boleh masuk ke audit log.
- Data personal yang tidak relevan harus dihindari.
- Audit log perlu memiliki kebijakan retensi dan mekanisme perlindungan integritas.
- Kegagalan tindakan administratif yang sensitif juga perlu dicatat jika relevan.

### Integritas audit

Checksum dapat digunakan untuk membantu mendeteksi perubahan tidak sah.

Namun, checksum dalam database saja tidak memberikan perlindungan penuh jika pihak yang menyerang juga memperoleh akses ke database dan mekanisme checksum.

Perlindungan tambahan dapat menggunakan pembatasan akses, backup, penyimpanan log terpisah, dan monitoring.

---

# PART H — DATA QUALITY & CONTENT GOVERNANCE

## 12.24. Data Quality & Content Governance Overview

Data Quality & Content Governance membantu administrator memastikan informasi yang ditampilkan TORQMETRA tetap relevan dan dapat dipercaya.

Hal yang dapat dipantau:
- Kelengkapan data kendaraan.
- Data yang belum diverifikasi.
- Potensi duplikasi.
- Data dengan konflik.
- Sumber yang perlu diperiksa kembali.
- Konten yang tidak memiliki referensi.
- Konten usang.
- Broken links.
- Media yang kehilangan referensi.
- Konten yang belum memiliki terjemahan.
- Konten yang tidak sesuai dengan fitur terbaru.

### Batas tanggung jawab

Section 05 sudah memiliki `data_quality_issues`, `data_conflicts`, dan mekanisme verifikasi data.

Section 12 tidak membuat ulang tabel permasalahan tersebut.

Dashboard governance menggabungkan indikator dan status dari domain pemiliknya.

Untuk kebutuhan pemeriksaan konten yang tidak termasuk ke dalam data quality issue Section 05, Section 12 dapat memiliki governance findings khusus.

---

## 12.25. Governance Monitoring

### 12.25.1. Tabel `governance_scan_runs`

Menyimpan informasi proses pemeriksaan kualitas data dan konten.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `scan_type` | ENUM | Content, source freshness, media reference, consistency |
| `target_domain` | VARCHAR | Domain yang diperiksa |
| `scan_scope` | JSONB | Cakupan pemeriksaan |
| `scan_status` | ENUM | Pending, running, completed, failed |
| `started_at` | TIMESTAMP | Waktu mulai |
| `completed_at` | TIMESTAMP | Waktu selesai |
| `triggered_by` | UUID | FK → users, opsional |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 12.25.2. Tabel `governance_findings`

Menyimpan temuan pemeriksaan yang perlu ditindaklanjuti.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `scan_run_id` | UUID | FK → governance_scan_runs |
| `target_domain` | VARCHAR | Domain pemilik objek |
| `target_type` | VARCHAR | Jenis objek |
| `target_id` | UUID | Referensi objek |
| `finding_code` | VARCHAR | Kode masalah |
| `severity` | ENUM | Informational, low, medium, high, critical |
| `description` | TEXT | Penjelasan temuan |
| `finding_status` | ENUM | Open, acknowledged, resolved, ignored |
| `detected_at` | TIMESTAMP | Waktu temuan |
| `resolved_at` | TIMESTAMP | Waktu penyelesaian |

### Aturan Governance Findings

- Temuan pemeriksaan bukan pengganti data quality issue pada domain pemiliknya.
- `target_domain`, `target_type`, dan `target_id` merupakan pointer navigasi.
- Koreksi harus dilakukan melalui service domain terkait.
- Temuan dapat mengacu pada masalah yang sudah tercatat pada Section 05.
- Jika suatu temuan telah menjadi issue resmi di domain pemilik, dashboard harus merujuk pada issue tersebut dan tidak membuat duplikasi laporan yang seolah-olah merupakan masalah berbeda.
- Hasil pemeriksaan harus mempertahankan waktu deteksi dan konteks pemeriksaan.

### Contoh Governance Findings

| Finding | Domain | Penanganan |
|---|---|---|
| Konten tidak memiliki sumber | Section 11 | Editorial/content review |
| Source URL tidak dapat diakses | Section 05 | Source verification |
| Data vehicle tidak lengkap | Section 03/04 | Data correction |
| Konten sudah usang | Section 11 | Content revision |
| Media tidak memiliki hak penggunaan jelas | Section 06 | Asset rights review |
| Terjemahan belum tersedia | Domain konten terkait | Localization review |

---

# PART I — PLATFORM OPERATIONS

## 12.26. Platform Operations Overview

Platform Operations mencakup informasi dan proses yang membantu administrator memantau kestabilan serta operasional TORQMETRA.

Cakupan utamanya:

- Scheduled jobs.
- Background job execution.
- Job retry dan failure.
- Operational incidents.
- Application maintenance records.
- Monitoring references.
- Status integrasi yang relevan.

Platform Operations tidak berarti menyimpan seluruh log dan telemetry infrastruktur dalam database utama.

Log aplikasi, metrics, tracing, serta monitoring resource tetap menggunakan komponen infrastructure yang telah direncanakan pada ARCHITECTURE dan TECH_STACK.

Section 12 menyimpan metadata operasional yang dibutuhkan untuk pengelolaan dan audit.

---

## 12.27. Background Job Administration

Beberapa proses TORQMETRA membutuhkan waktu lebih lama dan sebaiknya dijalankan melalui background workers.

Contoh:
- Scheduled content publication.
- Governance scanning.
- Notification dispatch.
- Data import.
- Asset processing.
- Maintenance cleanup.
- Scheduled housekeeping.

Proses yang dimiliki domain khusus tidak boleh dipindahkan kepemilikannya ke Section 12.

Contohnya:
- AI request dan image analysis tetap dikelola Section 08.
- Simulation jobs tetap dikelola Section 09.
- Media processing tetap mengikuti domain media dan infrastructure yang terkait.

Section 12 berfokus pada administrasi dan pemantauan proses operasional lintas platform.

### 12.27.1. Tabel `scheduled_job_definitions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `job_key` | VARCHAR | Identifier job |
| `job_name` | VARCHAR | Nama pekerjaan |
| `description` | TEXT | Deskripsi |
| `schedule_expression` | VARCHAR | Jadwal eksekusi |
| `timezone` | VARCHAR | Timezone jadwal |
| `job_parameters` | JSONB | Parameter tervalidasi |
| `environment` | ENUM | Environment |
| `is_enabled` | BOOLEAN | Status aktif |
| `created_at` | TIMESTAMP | Waktu pembuatan |
| `updated_at` | TIMESTAMP | Waktu pembaruan |

### 12.27.2. Tabel `platform_job_runs`

Mencatat pelaksanaan scheduled job dan pekerjaan platform yang relevan.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `job_definition_id` | UUID | FK → scheduled_job_definitions, opsional |
| `job_key` | VARCHAR | Identifier pekerjaan |
| `queue_name` | VARCHAR | Nama queue |
| `trigger_type` | ENUM | Scheduled, manual, event |
| `job_status` | ENUM | Pending, running, completed, failed, cancelled |
| `attempt_number` | INTEGER | Nomor percobaan |
| `started_at` | TIMESTAMP | Waktu mulai |
| `completed_at` | TIMESTAMP | Waktu selesai |
| `triggered_by` | UUID | FK → users, opsional |
| `correlation_id` | VARCHAR | Identifier penelusuran |
| `safe_result_summary` | JSONB | Ringkasan hasil yang aman |
| `error_code` | VARCHAR | Kode error |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 12.27.3. Tabel `platform_job_attempts`

Mencatat setiap percobaan dalam satu job apabila terdapat retry.

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `job_run_id` | UUID | FK → platform_job_runs |
| `attempt_number` | INTEGER | Nomor percobaan |
| `attempt_status` | ENUM | Running, succeeded, failed |
| `started_at` | TIMESTAMP | Waktu mulai |
| `completed_at` | TIMESTAMP | Waktu selesai |
| `error_code` | VARCHAR | Kode error |
| `safe_error_summary` | TEXT | Ringkasan error yang telah disaring |

### Job execution rules

- Pekerjaan harus memiliki status yang jelas.
- Retry harus memiliki batas.
- Proses berulang harus mempertimbangkan idempotency.
- Informasi error tidak boleh mengandung secret.
- Domain-specific job menggunakan tabel dan business logic milik domainnya.
- Job queue dan worker runtime tetap mengikuti architecture infrastructure.

---

## 12.28. Platform Incident Management

Platform Incident Management digunakan untuk mencatat gangguan operasional yang perlu ditangani secara administratif.

Contoh:
- API tidak tersedia.
- Database mengalami gangguan.
- Object storage tidak dapat diakses.
- Background worker berhenti.
- Notification delivery mengalami gangguan.
- Gangguan integrasi eksternal.
- Kesalahan deployment yang berdampak terhadap pengguna.

Sistem ini bukan pengganti uptime monitoring.

Uptime Kuma, application logs, metrics, dan tracing tetap menjadi komponen monitoring infrastructure sesuai TECH_STACK.

### 12.28.1. Tabel `platform_incidents`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `incident_code` | VARCHAR | Identifier insiden |
| `title` | VARCHAR | Judul insiden |
| `description` | TEXT | Ringkasan |
| `affected_component` | VARCHAR | Komponen terdampak |
| `severity` | ENUM | Low, medium, high, critical |
| `incident_status` | ENUM | Detected, investigating, identified, monitoring, resolved, closed |
| `started_at` | TIMESTAMP | Waktu mulai |
| `resolved_at` | TIMESTAMP | Waktu pemulihan |
| `created_by` | UUID | FK → users, opsional |
| `created_at` | TIMESTAMP | Waktu pembuatan |

### 12.28.2. Tabel `platform_incident_updates`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `incident_id` | UUID | FK → platform_incidents |
| `update_type` | ENUM | Investigation, impact, mitigation, resolution |
| `update_message` | TEXT | Informasi pembaruan |
| `created_by` | UUID | FK → users, opsional untuk system event |
| `created_at` | TIMESTAMP | Waktu pembaruan |

### Prinsip incident management

- Setiap incident memiliki identitas.
- Severity harus sesuai dampak.
- Update harus mencatat perkembangan penanganan.
- Insiden yang telah selesai tetap dapat disimpan sesuai retention.
- Detail sensitif tidak boleh ditampilkan kepada pengguna publik.
- Status insiden dapat digunakan sebagai sumber informasi untuk system announcement apabila diperlukan.

---

# PART J — LOCALIZATION & CROSS-PLATFORM GOVERNANCE

## 12.29. Localization Management

TORQMETRA memiliki Bahasa Indonesia dan Bahasa Inggris sebagai bahasa awal.

Localization mencakup:
- UI labels.
- Navigation labels.
- System messages.
- Help Center.
- FAQ.
- Tutorial.
- Editorial content.
- Learning materials.
- Notification templates.
- Date, number, and time formatting.

### Prinsip localization

1. Bahasa antarmuka tidak mengubah identitas kendaraan.
2. Vehicle IDs dan kode teknis tetap konsisten.
3. Satuan teknis harus mempertahankan makna yang sama.
4. Istilah teknis tidak boleh diterjemahkan secara keliru.
5. Konten terjemahan harus dapat ditinjau.
6. Terjemahan yang belum tersedia harus memiliki fallback yang jelas.

### 12.29.1. Tabel `supported_locales`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `locale_code` | VARCHAR | Language/locale code |
| `language_name` | VARCHAR | Nama bahasa |
| `native_name` | VARCHAR | Nama asli bahasa |
| `is_default` | BOOLEAN | Bahasa default |
| `is_enabled` | BOOLEAN | Status tersedia |
| `created_at` | TIMESTAMP | Waktu pembuatan |

Contoh:
- `id-ID` — Bahasa Indonesia.
- `en-US` — English.

### Localization ownership

- Preferensi bahasa pengguna tetap berada di Section 02.
- Terjemahan konten mengikuti domain pemilik masing-masing.
- Template notifikasi memiliki versi bahasa pada Section 12.
- Terjemahan UI statis dapat menggunakan localization resource files dalam source code.
- Tabel `supported_locales` hanya mengelola daftar bahasa yang tersedia, bukan menjadi tempat penyimpanan seluruh label UI.

---

## 12.30. Global Navigation Governance

Global Navigation memastikan pengguna memiliki pola navigasi yang konsisten di seluruh platform.

Elemen navigasi dapat mencakup:
- Public navigation.
- Authenticated workspace navigation.
- Administration navigation.
- Global search.
- Breadcrumb.
- Account navigation.
- Notification access.
- Contextual navigation.

Berdasarkan prinsip DESIGN.md, Administration Console menggunakan task-oriented navigation grouping yang berfokus pada registry, verification, content, feedback, access, dan audit.

### Prinsip data

Tidak semua elemen navigasi membutuhkan tabel database.

Pada tahap awal:
- Route dan struktur utama navigasi dikelola melalui aplikasi.
- Permission tetap mengacu pada Section 02.
- Label UI mengikuti localization resources.
- Dynamic menu configuration hanya dibuat jika ada kebutuhan bisnis yang nyata.
- Pengubahan menu tidak boleh memberikan akses yang tidak dimiliki pengguna.

Global Navigation tidak menjadi sumber keputusan authorization.

---

# PART K — ENTITY RELATIONSHIP OVERVIEW

## 12.31. Administration & Content Management Relationships

### A. Content Administration

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `landing_page_sections` | `landing_page_items` | One-to-Many |
| `help_categories` | `help_contents` | One-to-Many |
| `help_contents` | `help_content_versions` | One-to-Many |
| `help_content_versions` | `help_content_blocks` | One-to-Many |
| `help_contents` | `help_content_module_links` | One-to-Many |
| `onboarding_flows` | `onboarding_steps` | One-to-Many |
| `help_content_versions` | `admin_content_review_tasks` | Logical reference |
| `admin_content_review_tasks` | `admin_content_review_decisions` | One-to-Many |

Catatan: Relasi review menuju konten merupakan referensi administratif karena target dapat berasal dari beberapa domain pemilik konten.

### B. Feedback Management

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `feedback_categories` | `feedback_cases` | One-to-Many |
| `users` | `feedback_cases` | One-to-Many, optional sender |
| `feedback_guest_contacts` | `feedback_cases` | One-to-Many, optional sender |
| `feedback_cases` | `feedback_case_messages` | One-to-Many |
| `feedback_cases` | `feedback_case_status_history` | One-to-Many |
| `feedback_cases` | `feedback_case_attachments` | One-to-Many |
| `feedback_cases` | `feedback_case_resource_references` | One-to-Many |

### C. Notification Management

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `notification_templates` | `notification_template_versions` | One-to-Many |
| `notification_template_versions` | `notification_dispatches` | One-to-Many |
| `notification_dispatches` | `notification_delivery_attempts` | One-to-Many |
| `users` | `notification_delivery_attempts` | One-to-Many, optional recipient |
| `user_notifications` | `notification_delivery_attempts` | One-to-Many, optional inbox reference |

### D. Platform Configuration

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `feature_flags` | `feature_flag_rules` | One-to-Many |
| `platform_configuration_revisions` | Configuration target | Logical reference |
| `users` | Configuration changes | One-to-Many |

### E. Audit & Governance

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `admin_audit_events` | `admin_audit_event_changes` | One-to-Many |
| `governance_scan_runs` | `governance_findings` | One-to-Many |

### F. Platform Operations

| Parent Entity | Child Entity | Relationship |
|---|---|---|
| `scheduled_job_definitions` | `platform_job_runs` | One-to-Many |
| `platform_job_runs` | `platform_job_attempts` | One-to-Many |
| `platform_incidents` | `platform_incident_updates` | One-to-Many |

---

## 12.32. Data Integrity & Validation Rules

### A. Administration Integrity

- Seluruh tindakan administratif wajib melewati backend authorization.
- Role dan permission menggunakan Section 02.
- Administrator tidak boleh memperoleh akses hanya karena berada di halaman Admin Console.
- Perubahan data harus mengikuti validasi domain pemilik.
- Tindakan sensitif harus memiliki audit event.
- Reviewer harus memiliki permission yang sesuai.

### B. Content Integrity

- Slug harus unik pada ruang lingkup konten terkait.
- Versi konten harus dapat ditelusuri.
- Konten yang dipublikasikan harus melalui proses review sesuai aturan.
- Landing page tidak boleh menunjuk konten yang sudah diarsipkan sebagai konten aktif.
- Help Center tidak boleh tercampur dengan Automotive Learning.
- Media harus memiliki status hak penggunaan yang sesuai.

### C. Feedback Integrity

- Satu feedback harus memiliki satu jenis identitas pengirim.
- Reference code harus unik.
- Status harus diperbarui melalui alur yang valid.
- Internal notes tidak boleh ditampilkan kepada pengguna.
- Attachment mengikuti aturan akses file.
- Koreksi data dilakukan melalui service domain pemiliknya.

### D. Notification Integrity

- Setiap template memiliki identitas.
- Template harus mendukung locale yang relevan.
- Dispatch harus memiliki target yang jelas.
- Retry harus mempertimbangkan idempotency.
- Kegagalan pengiriman tidak menghapus notifikasi yang telah tersimpan di inbox.
- Data sensitif tidak boleh disisipkan ke dalam template.

### E. Configuration Integrity

- Setting key unik pada environment terkait.
- Nilai harus melalui validation.
- Secret tidak boleh disimpan pada tabel konfigurasi umum.
- Feature flag tidak menggantikan authorization.
- Perubahan konfigurasi harus memiliki actor dan waktu perubahan.
- Konfigurasi production membutuhkan kontrol lebih ketat.

### F. Audit Integrity

- Audit event bersifat append-only.
- Perubahan historis tidak boleh dihapus oleh administrator biasa.
- Informasi sensitif harus di-redact.
- Log harus memiliki retention policy.
- Referensi audit harus dapat ditelusuri selama objek terkait masih tersedia.

### G. Operations Integrity

- Scheduled job memiliki identifier yang stabil.
- Job run memiliki status dan waktu eksekusi.
- Retry harus memiliki batas.
- Error log harus bebas dari secret.
- Domain-specific jobs tetap berada dalam domain masing-masing.
- Incident memiliki status dan riwayat penanganan.

---

## 12.33. Indexing & Query Considerations

Index awal yang disarankan:

| Table | Index | Tujuan |
|---|---|---|
| `landing_page_sections` | `(section_status, visible_from, visible_until)` | Menampilkan section aktif |
| `landing_page_items` | `(section_id, display_order)` | Urutan konten landing page |
| `help_contents` | `(category_id, content_status, content_type)` | Pencarian Help Center |
| `help_content_versions` | `(help_content_id, version_number)` | Riwayat versi |
| `admin_content_review_tasks` | `(review_status, assigned_reviewer_id, due_at)` | Review queue |
| `feedback_cases` | `(case_status, priority, submitted_at)` | Daftar feedback |
| `feedback_cases` | `(assigned_to_user_id, case_status)` | Tugas administrator |
| `feedback_cases` | `(reference_code)` | Pencarian tiket |
| `feedback_case_messages` | `(feedback_case_id, created_at)` | Riwayat percakapan |
| `notification_dispatches` | `(dispatch_status, scheduled_at)` | Proses distribusi |
| `notification_delivery_attempts` | `(dispatch_id, delivery_status)` | Monitoring pengiriman |
| `platform_settings` | `(environment, setting_key)` | Pengambilan konfigurasi |
| `feature_flags` | `(environment, flag_key)` | Feature flag lookup |
| `admin_audit_events` | `(actor_user_id, occurred_at)` | Audit per administrator |
| `admin_audit_events` | `(resource_domain, resource_type, resource_id)` | Riwayat objek |
| `governance_scan_runs` | `(target_domain, scan_status, started_at)` | Riwayat pemeriksaan |
| `governance_findings` | `(finding_status, severity, target_domain)` | Governance queue |
| `platform_job_runs` | `(job_status, started_at)` | Monitoring pekerjaan |
| `platform_incidents` | `(incident_status, severity, started_at)` | Monitoring insiden |

Index tambahan dapat ditentukan melalui query profiling dan kebutuhan akses nyata.

---

## 12.34. Security, Privacy & Data Lifecycle

Administration & Platform Operations menyimpan beberapa jenis data yang sensitif.

### A. Administrative Access

- Akses Admin Console harus membutuhkan autentikasi.
- Permission diperiksa di backend.
- Aksi penting membutuhkan audit.
- Internal Access memiliki batas berdasarkan role dan environment.
- Administrator tidak otomatis dapat mengakses seluruh data personal pengguna.

### B. Feedback Privacy

- Guest contact disimpan terpisah.
- Informasi kontak hanya digunakan untuk penanganan feedback.
- Lampiran private hanya tersedia bagi pihak yang berwenang.
- Internal notes tidak boleh terlihat oleh guest atau pengguna umum.
- Feedback yang berisi data sensitif harus ditangani berdasarkan kebijakan keamanan dan retensi.

### C. Audit Retention

- Audit events mengikuti retention policy.
- Data yang sudah melewati masa retensi dapat diarsipkan berdasarkan kebijakan.
- Penghapusan audit penting tidak boleh menjadi tindakan administratif biasa.
- Data yang diperlukan untuk investigasi keamanan dapat memiliki kebijakan retensi khusus.

### D. Configuration Security

Hal-hal berikut tidak boleh disimpan sebagai konfigurasi dashboard biasa:

- Password.
- API keys.
- Private keys.
- Session tokens.
- OTP secrets.
- Database credentials.
- Infrastructure credentials.

Semua secret harus dikelola di luar konfigurasi umum sesuai mekanisme infrastructure.

### E. Operational Data

- Job logs harus memiliki batas retensi.
- Error messages harus disaring.
- Incident reports tidak boleh mengekspos detail internal kepada publik.
- Monitoring data tidak boleh mengumpulkan informasi personal secara berlebihan.
- Backup dan pemulihan mengikuti kebijakan infrastructure.

---

## 12.35. Open Decisions & Future Considerations

Beberapa hal masih memerlukan keputusan sebelum implementasi penuh.

| Area | Open Decision |
|---|---|
| Administrator Role | Apakah diperlukan role khusus seperti Content Manager, Data Reviewer, Support, dan Operations Manager? |
| Approval Policy | Tindakan apa saja yang membutuhkan persetujuan lebih dari satu administrator? |
| Dashboard Metrics | Statistik apa yang benar-benar ditampilkan pada dashboard tahap awal? |
| Data Review | Apakah seluruh perubahan data kendaraan memerlukan review kedua? |
| Content Workflow | Bagaimana aturan reviewer, editor, dan publisher ditetapkan? |
| Landing Page | Apakah landing page mendukung jadwal publikasi dan beberapa layout? |
| Help Center | Apakah FAQ dan tutorial menggunakan format konten yang sama atau berbeda? |
| Guest Feedback | Apakah guest dapat memeriksa status laporan menggunakan secure reference link? |
| Feedback Priority | Bagaimana kriteria penentuan low, normal, high, dan critical? |
| Notification Channels | Apakah email diaktifkan sejak awal atau dimulai dari in-app notification? |
| Notification Retry | Berapa batas retry dan aturan retry untuk setiap kanal? |
| Feature Flags | Apakah feature flags mendukung percentage rollout pada tahap awal? |
| Platform Settings | Pengaturan dinamis apa saja yang boleh diubah oleh administrator? |
| Audit Retention | Berapa lama audit log disimpan? |
| Governance Scanning | Pemeriksaan kualitas mana yang dijalankan otomatis dan mana yang manual? |
| Background Jobs | Bagaimana prioritas queue, retry policy, dan batas worker ditentukan? |
| Incident Management | Apakah incident record dikelola langsung dalam Admin Console atau diintegrasikan dari monitoring tools? |
| Localization | Kapan bahasa tambahan selain Indonesia dan Inggris akan didukung? |
| Onboarding | Apakah alur onboarding berbeda untuk guest dan registered user? |

Keputusan yang belum disetujui tetap berstatus Open Decision dan tidak boleh dianggap sebagai requirement final.

---

## 12.36. Final Design Principles

Section 12 menggunakan prinsip berikut sebagai fondasi implementasi:

1. **Single Domain Ownership:** setiap data tetap dimiliki domain yang bertanggung jawab terhadapnya.
2. **Permission-Based Administration:** tindakan administratif mengikuti role dan permission Section 02.
3. **No Unnecessary Duplication:** dashboard mengambil data dari domain asli, bukan membuat salinannya.
4. **Controlled Review Workflow:** perubahan konten dan data mengikuti proses review yang sesuai.
5. **Feedback Traceability:** setiap laporan memiliki reference ID, status, dan histori penanganan.
6. **Notification Separation:** pengelolaan distribusi notifikasi dipisahkan dari inbox personal Section 10.
7. **Secure Configuration:** secret dan kredensial tidak disimpan dalam konfigurasi dashboard biasa.
8. **Append-Only Audit:** perubahan administratif penting dapat ditelusuri.
9. **Domain-Owned Quality:** masalah kualitas diselesaikan oleh domain pemilik data.
10. **Observable Operations:** background jobs dan insiden operasional memiliki status yang jelas.
11. **Privacy by Design:** informasi pengguna dan internal platform dilindungi sesuai kebutuhan.
12. **Progressive Implementation:** kemampuan administrasi dikembangkan bertahap berdasarkan kebutuhan platform.

**Hasil akhir:** Section 12 menjadi fondasi pusat pengelolaan TORQMETRA. Administration Console menghubungkan berbagai domain melalui satu lingkungan administratif, sementara data kendaraan, sumber, media, pembelajaran, pengguna, dan simulasi tetap berada pada domain masing-masing. Platform Operations melengkapi kemampuan tersebut dengan audit, governance, background job monitoring, dan incident management.

# SECTION 13 — CROSS-DOMAIN RELATIONSHIPS & DATA INTEGRITY

## 13.1. Tujuan dan Ruang Lingkup

Section 13 merupakan bagian yang menghubungkan seluruh rancangan data TORQMETRA dari Section 01 sampai Section 12.

Jika section sebelumnya menjelaskan tabel, atribut, dan relasi di dalam masing-masing domain, Section 13 menjelaskan bagaimana seluruh domain tersebut bekerja sebagai satu sistem yang terintegrasi.

Fokus utamanya adalah:

1. Cross-Domain Relationships.
2. Data Ownership & Source of Truth.
3. Referential Integrity.
4. Foreign Key & Relationship Constraints.
5. Domain Boundaries.
6. Data Consistency.
7. Transaction Management.
8. Domain Events & Background Communication.
9. Data Lifecycle & Referential Actions.
10. Historical Data & Version Management.
11. Data Validation & Business Rules.
12. Security & Ownership Integrity.
13. Cross-Module Integration.
14. Data Integrity Testing.

### Tujuan utama

- Memastikan hubungan data antarbagian konsisten.
- Mencegah duplikasi entitas dan informasi.
- Memastikan setiap data memiliki domain pemilik.
- Menjaga hubungan kendaraan, spesifikasi, sumber, media, pengguna, dan aktivitas.
- Menetapkan aturan ketika data berubah atau dihapus.
- Menghindari relasi yang terlihat terhubung tetapi tidak memiliki validasi.
- Mencegah perubahan satu domain merusak data domain lainnya.
- Menjaga snapshot historis ketika data kanonis diperbarui.
- Menetapkan aturan komunikasi antardomain.
- Memastikan sistem tetap dapat dikembangkan tanpa membuat ketergantungan yang tidak terkontrol.

**Prinsip utama:** setiap hubungan, proses, dan perilaku data harus memiliki aturan yang dapat dijelaskan. Tidak boleh ada relasi, status, atau proses penting yang hanya bergantung pada asumsi developer.

Hal tersebut tidak berarti setiap komponen kecil harus memiliki tabel database sendiri. Implementasi boleh menggunakan tabel, constraint, service, event, configuration, atau mekanisme lain sesuai kebutuhan. Yang wajib adalah setiap tanggung jawab dan perilakunya tetap terdokumentasi.

---

# PART A — GLOBAL DOMAIN OWNERSHIP

## 13.2. System-Wide Domain Ownership

TORQMETRA memiliki 12 Product Modules dengan tanggung jawab yang berbeda.

Setiap domain harus menjadi sumber utama untuk jenis data yang dimilikinya.

Berikut pembagian kepemilikan data secara menyeluruh:

| Section | Domain | Primary Data Ownership |
|---|---|---|
| 01 | Data Modeling Foundation | Prinsip dan aturan umum data model |
| 02 | Identity & Access | Users, identities, credentials, roles, permissions, sessions, entitlements |
| 03 | Automotive Catalog | Manufacturers, brands, models, generations, variants, configurations, markets |
| 04 | Vehicle Specifications | Specifications, components, powertrain, performance, features |
| 05 | Provenance & Verification | Sources, documents, evidence, conflicts, verification, revisions |
| 06 | Media & 3D Assets | Media assets, files, versions, licenses, 3D metadata |
| 07 | Global Explorer | Geographic entities, facilities, locations, circuits, circuit layouts |
| 08 | AI Intelligence | AI requests, conversations, context, knowledge retrieval, AI outputs |
| 09 | Comparison & Simulator | Comparisons, simulation sessions, calculation models, results, telemetry |
| 10 | User Workspace | Garage, collections, bookmarks, saved items, preferences, personal activity |
| 11 | Maintenance, Modification, Learning & Content | Maintenance guidance, aftermarket components, builds, learning content, glossary, editorial content |
| 12 | Administration & Operations | Feedback, administrative workflow, notifications, audit, configuration, governance, operations |
| 13 | Cross-Domain Integrity | Aturan hubungan dan integritas lintas domain |

### 13.2.1. Aturan Source of Truth

Setiap jenis data harus memiliki satu domain pemilik utama.

Contoh:

**Vehicle Identity**

- Manufacturer dan Brand dimiliki Section 03.
- Domain lain hanya menggunakan referensi kendaraan.
- Tidak boleh ada salinan master manufacturer di Section 09 atau Section 11.

**Vehicle Specifications**

- Engine, Transmission, Drivetrain, dan Performance Specifications dimiliki Section 04.
- Comparison menggunakan data tersebut.
- Simulator menggunakan parameter yang sesuai dengan model perhitungannya.
- AI dapat menjelaskan informasi tersebut, tetapi tidak menjadi sumber spesifikasi resmi.

**User Identity**

- User dan Role dimiliki Section 02.
- User Workspace mengacu ke `users.id`.
- Modification Build mengacu ke `users.id`.
- Feedback menggunakan user identity yang sama apabila pengirim terdaftar.

**Media**

- File dan metadata media dimiliki Section 06.
- Learning Content dan Editorial Content hanya menyimpan referensi media.
- Tidak boleh ada file binary yang disimpan ulang pada setiap domain.

**Source Evidence**

- Sumber dan evidence dimiliki Section 05.
- Setiap domain yang membutuhkan bukti menggunakan hubungan yang sesuai.
- Sumber tidak dibuat ulang hanya karena digunakan oleh modul berbeda.

**Aturan final:** domain lain boleh membaca, menggunakan, dan menampilkan data dari domain pemilik, tetapi tidak boleh mengambil alih kepemilikan data tersebut.

---

## 13.3. Global Data Relationship Map

Berikut gambaran hubungan utama seluruh ekosistem TORQMETRA.

```mermaid
flowchart TB
    IAM[02 Identity and Access]
    CAT[03 Automotive Catalog]
    SPEC[04 Vehicle Specifications]
    PROV[05 Provenance and Verification]
    MEDIA[06 Media and 3D Assets]
    GEO[07 Global Explorer]
    AI[08 AI Intelligence]
    SIM[09 Comparison and Simulator]
    USER[10 User Workspace]
    KNOW[11 Maintenance, Modification, Learning and Content]
    ADMIN[12 Administration and Operations]

    CAT --> SPEC
    CAT --> SIM
    CAT --> USER
    CAT --> KNOW
    CAT --> MEDIA
    CAT --> GEO

    SPEC --> SIM
    SPEC --> KNOW
    SPEC --> AI
    SPEC --> MEDIA

    PROV --> CAT
    PROV --> SPEC
    PROV --> MEDIA
    PROV --> GEO
    PROV --> KNOW

    MEDIA --> CAT
    MEDIA --> KNOW
    MEDIA --> AI
    MEDIA --> USER

    GEO --> CAT
    GEO --> SIM

    IAM --> AI
    IAM --> SIM
    IAM --> USER
    IAM --> KNOW
    IAM --> ADMIN

    AI --> SIM
    AI --> USER
    AI --> ADMIN

    SIM --> USER
    KNOW --> USER

    ADMIN -. governs .-> CAT
    ADMIN -. governs .-> SPEC
    ADMIN -. governs .-> PROV
    ADMIN -. governs .-> MEDIA
    ADMIN -. governs .-> GEO
    ADMIN -. governs .-> AI
    ADMIN -. governs .-> SIM
    ADMIN -. governs .-> USER
    ADMIN -. governs .-> KNOW
```

Diagram tersebut menunjukkan hubungan konseptual, bukan berarti seluruh domain harus mempunyai foreign key langsung satu sama lain.

Hubungan aktual tetap menggunakan aturan pada setiap bagian berikut.

---

# PART B — CANONICAL IDENTITY & VEHICLE RELATIONSHIPS

## 13.4. Automotive Identity as the Main Reference Backbone

Automotive Encyclopedia merupakan salah satu fondasi hubungan data TORQMETRA.

Identitas kendaraan digunakan oleh berbagai domain sehingga struktur identitas harus konsisten.

Hierarki utama:

```text
Manufacturer
    |
    v
Brand
    |
    v
Vehicle Model
    |
    v
Vehicle Generation
    |
    v
Vehicle Variant
    |
    v
Vehicle Configuration
```

Market context dikelola secara terpisah melalui:

```text
Market
    |
    v
Market Country
    |
    v
Vehicle Market Offering
```

Hubungan tersebut tidak berarti setiap data kendaraan selalu memerlukan semua tingkatan sebagai FK.

Tingkat referensi bergantung pada kebutuhan dan cakupan informasi.

### 13.4.1. Hierarki dan Ownership

| Entity | Domain | Referensi yang Digunakan |
|---|---|---|
| `manufacturers` | Section 03 | Manufacturer identity |
| `brands` | Section 03 | Brand identity |
| `manufacturer_brand_relationships` | Section 03 | Hubungan manufacturer dan brand |
| `vehicle_models` | Section 03 | Model identity |
| `vehicle_generations` | Section 03 | Generation identity |
| `vehicle_variants` | Section 03 | Variant identity |
| `vehicle_configurations` | Section 03 | Configuration identity |
| `markets` | Section 03 | Market identity |
| `vehicle_market_offerings` | Section 03 | Kendaraan pada market tertentu |

### 13.4.2. Cross-Domain References

| Domain Tujuan | Vehicle Reference yang Digunakan |
|---|---|
| Section 04 | `vehicle_configurations`, atau referensi ke model/generation sesuai cakupan |
| Section 05 | Record kendaraan melalui typed evidence links |
| Section 06 | Vehicle media attachments dan 3D asset profiles |
| Section 07 | Brand, manufacturer, vehicle, dan geographical relationships |
| Section 08 | AI context references |
| Section 09 | `vehicle_configurations` |
| Section 10 | `vehicle_configurations` melalui `user_garage_entries` |
| Section 11 | Vehicle configuration untuk maintenance dan compatibility |
| Section 12 | Target domain melalui administrative references |

### 13.4.3. Vehicle Configuration as Technical Reference

`vehicle_configuration_id` menjadi referensi utama ketika suatu fitur membutuhkan konteks teknis kendaraan yang spesifik.

Contoh:

- Perbandingan spesifikasi dua kendaraan.
- Pemilihan kendaraan untuk simulasi.
- Program perawatan tertentu.
- Pemeriksaan kompatibilitas aftermarket.
- Data kendaraan yang masuk Personal Garage.
- Keterkaitan aset 3D dengan konfigurasi.
- Learning material yang membahas kendaraan tertentu.

Namun, terdapat kondisi ketika configuration belum diketahui atau belum tersedia.

Dalam kondisi tersebut:
- Jangan membuat configuration palsu.
- Gunakan tingkat referensi yang benar-benar diketahui.
- Simpan status ketidakpastian.
- Jangan menganggap model-level relationship sebagai configuration-level compatibility.

### 13.4.4. Vehicle Identity Invariants

Aturan yang harus selalu berlaku:

1. Satu variant harus berada di bawah generation yang tepat.
2. Satu generation harus mengacu ke vehicle model yang benar.
3. Satu configuration harus mengacu ke variant yang tepat.
4. Market offering harus mengacu pada identitas kendaraan yang sesuai.
5. Perubahan nama tampilan tidak boleh mengubah internal ID.
6. Alias tidak boleh menghasilkan identitas kendaraan baru.
7. Modifikasi tidak boleh membuat canonical vehicle identity baru.
8. Data historis kendaraan harus dipertahankan sesuai lifecycle.

---

## 13.5. Geographic & Market Relationships

Geographical data digunakan oleh Global Explorer dan beberapa bagian Automotive Catalog.

Negara, wilayah, pasar, lokasi fasilitas, dan lokasi sirkuit harus mempunyai hubungan yang konsisten.

### 13.5.1. Shared Geographic Reference

`countries` dan geographic reference entities yang telah ditetapkan pada Section 07 menjadi sumber bersama.

Tidak boleh membuat:
- `vehicle_countries` sebagai master negara kedua.
- `manufacturer_countries` sebagai master negara kedua.
- `source_countries` sebagai master negara kedua.
- `facility_countries` sebagai master negara kedua.

Domain lain cukup menggunakan foreign key menuju geographic entities yang relevan.

### 13.5.2. Hubungan Utama

| Entity | Related Entity | Relationship Purpose |
|---|---|---|
| `brands` | Geographic entities | Brand origin atau headquarters context |
| `manufacturers` | Geographic entities | Manufacturer location |
| `data_sources` | `countries` | Negara asal atau cakupan sumber jika diketahui |
| `markets` | `countries` | Negara yang termasuk dalam market |
| `vehicle_market_offerings` | `markets` | Penawaran kendaraan pada market |
| `automotive_facilities` | Geographic entities | Lokasi fasilitas |
| `racing_circuits` | Geographic entities | Lokasi sirkuit |
| `circuit_layouts` | `racing_circuits` | Variasi layout sirkuit |
| `simulation_track_profiles` | `circuit_layouts` | Referensi lintasan simulasi |

### 13.5.3. Market Is Not Country

Market dan Country tidak boleh disamakan.

Satu market dapat memiliki beberapa negara dan satu negara dapat menjadi bagian dari konteks distribusi market yang lebih luas.

Contoh konteks:
- European market.
- North American market.
- Japanese domestic market.
- Indonesian market.

Aturan:
- `countries` tetap menjadi referensi negara.
- `markets` menjadi konteks pasar.
- `market_countries` menghubungkan keduanya.
- `vehicle_market_offerings` menunjukkan kendaraan tersedia pada market tertentu.

### 13.5.4. Geographic Context Must Remain Specific

Informasi berikut berbeda:

- Country of origin.
- Current headquarters.
- R&D location.
- Manufacturing location.
- Assembly location.
- Sales market.

Satu brand dapat memiliki beberapa jenis hubungan geografis.

Tidak boleh menggunakan satu field `country_id` untuk mewakili seluruh konteks tersebut.

Hubungan harus memiliki jenis atau kategori yang jelas.

---

# PART C — TECHNICAL DATA & COMPONENT RELATIONSHIPS

## 13.6. Vehicle Specifications & Component Integration

Section 04 menjadi sumber utama spesifikasi teknis kendaraan.

Domain lain menggunakan data teknis melalui referensi terhadap entitas yang sesuai.

### 13.6.1. Technical Relationship Map

| Source Entity | Target Entity | Relationship |
|---|---|---|
| `vehicle_configurations` | `configuration_specification_values` | One-to-Many |
| `specification_definitions` | `configuration_specification_values` | One-to-Many |
| `vehicle_configurations` | `configuration_components` | One-to-Many |
| `vehicle_configurations` | `configuration_powertrain_systems` | One-to-Many |
| `configuration_components` | `component_specification_values` | One-to-Many |
| `component_specification_values` | `specification_definitions` | Many-to-One |
| `measurement_dimensions` | `measurement_units` | One-to-Many |
| `measurement_units` | Specification values | Referensi satuan |

### 13.6.2. Shared Component Identity

Komponen standar kendaraan harus menggunakan entitas dari Section 04.

Contoh:
- Engine.
- Electric motor.
- Battery pack.
- Transmission.
- Differential.
- Turbocharger standar.
- Supercharger standar.

Aftermarket component menggunakan entitas Section 11.

Keduanya tidak boleh dicampur.

Contoh:

| Komponen | Domain |
|---|---|
| Standard factory engine | Section 04 |
| Factory transmission | Section 04 |
| Aftermarket turbocharger kit | Section 11 |
| Aftermarket exhaust | Section 11 |
| Aftermarket coilover | Section 11 |

Ketika suatu aftermarket component dipasang pada kendaraan, sistem menyimpan relasi build-to-component pada Section 11. Sistem tidak mengubah factory component record pada Section 04.

### 13.6.3. Component Mapping Integrity

3D component mapping, learning component links, dan aftermarket compatibility memiliki target yang berbeda.

- 3D mapping menghubungkan node model dengan komponen standar konfigurasi kendaraan.
- Learning component link menghubungkan materi dengan komponen yang sedang dijelaskan.
- Compatibility link menghubungkan aftermarket component dengan kendaraan yang didukung.

Jangan menggunakan satu jenis relasi untuk menggantikan tiga kebutuhan yang berbeda.

---

## 13.7. Measurement & Unit Consistency

Satuan merupakan aspek penting dalam seluruh domain teknis TORQMETRA.

Section 04 menyediakan measurement dimensions dan units sebagai referensi bersama.

Domain lain harus menggunakan definisi tersebut ketika menyimpan nilai teknis yang sesuai.

Contoh:

| Data | Unit Context |
|---|---|
| Vehicle weight | kg, lb |
| Engine displacement | L, cc |
| Power | kW, PS, hp |
| Torque | Nm, lb-ft |
| Speed | km/h, mph |
| Distance | km, mi |
| Tire pressure | bar, kPa, psi |
| Temperature | Â°C, Â°F |
| Fuel volume | L, US gal |
| Battery capacity | kWh |

### Aturan pengukuran

1. Nilai numerik harus memiliki satuan jika dimensi pengukuran memang membutuhkan satuan.
2. Satuan harus sesuai dengan measurement dimension.
3. Konversi tidak boleh mengubah makna data.
4. Nilai sumber asli harus dipertahankan jika diperlukan untuk provenance.
5. Nilai yang dikonversi harus mempunyai aturan pembulatan yang konsisten.
6. Jangan membandingkan data dengan definisi pengukuran yang berbeda tanpa penyesuaian.
7. Jangan menggunakan unit dari dimensi berbeda.
8. Untuk nilai yang memang tidak memiliki unit, jangan memaksakan unit numerik.

### Example

Power dapat dinyatakan dalam hp, PS, atau kW.

Ketiganya berhubungan dengan dimensi yang sama, tetapi tidak selalu memiliki faktor konversi identik.

Sistem harus membedakan jenis horsepower yang digunakan.

---

# PART D — SOURCE, EVIDENCE & MEDIA INTEGRITY

## 13.8. Source & Evidence Relationships

Section 05 menjadi sumber utama untuk informasi provenance dan verification.

Setiap domain dapat menghubungkan informasi teknis dengan evidence yang relevan.

### 13.8.1. Evidence Relationship Map

| Domain | Evidence Relationship |
|---|---|
| Section 03 | `catalog_evidence_links` |
| Section 04 | `specification_evidence_links` |
| Section 06 | Asset rights dan source document references |
| Section 07 | Geographic/facility/circuit evidence melalui relasi bertipe |
| Section 11 Maintenance | `maintenance_evidence_links` |
| Section 11 Modification | `component_compatibility_evidence` |
| Section 11 Learning | `learning_content_evidence_links` |

Jika domain membutuhkan relasi evidence tambahan, buat tabel typed relationship sesuai targetnya.

### 13.8.2. Evidence Integrity Rules

- Evidence harus mengacu pada `source_evidence` yang valid.
- Source Evidence harus mengacu pada source atau document yang relevan.
- Evidence harus mempertahankan informasi sumber dan konteks asli.
- Satu evidence dapat mendukung beberapa data jika memang relevan.
- Menghapus satu relasi evidence tidak boleh menghapus source evidence yang masih digunakan domain lain.
- Evidence yang sudah tidak berlaku harus ditandai atau ditinjau, bukan dihilangkan secara diam-diam.
- Conflict tidak boleh dihapus hanya karena salah satu nilai telah dipilih sebagai nilai publik.
- Verification status harus tetap dapat ditelusuri.

### 13.8.3. Different Source Does Not Mean Different Data

Satu spesifikasi dapat memiliki beberapa sumber.

Contoh:
- Manufacturer specification.
- Independent measurement.
- Technical documentation.
- Secondary automotive reference.

Semua sumber tersebut dapat mengacu ke satu specification value atau revision yang relevan.

Sistem tidak boleh membuat spesifikasi kendaraan baru hanya karena ditemukan sumber tambahan.

---

## 13.9. Media, Asset & External Reference Integrity

Section 06 menjadi satu-satunya pemilik metadata media dan file fisik.

Domain lain menggunakan referensi aset melalui tabel yang sesuai.

### 13.9.1. Media Relationship Map

| Domain | Media Relationship |
|---|---|
| Section 03 | Vehicle media attachments |
| Section 05 | Source documents linked to media asset versions |
| Section 07 | Facility/circuit/location imagery jika tersedia |
| Section 08 | AI input assets dan visual references |
| Section 09 | Simulation replay atau visualization assets jika diperlukan |
| Section 10 | Private user uploads dan attachments sesuai use case |
| Section 11 | Maintenance attachments, component media, learning media |
| Section 12 | Landing page, help, editorial placements, feedback attachments |

### 13.9.2. One Asset, Multiple Relationships

Satu media asset dapat dihubungkan dengan beberapa entitas jika penggunaan dan haknya mengizinkan.

Contoh:
- Diagram sistem rem digunakan pada beberapa materi pembelajaran.
- Foto kendaraan digunakan pada halaman katalog dan artikel terkait.
- Ilustrasi komponen digunakan oleh Learning Center dan Component Guide.

Jangan membuat salinan file setiap kali aset dipakai pada halaman berbeda.

### 13.9.3. Asset Version Integrity

- Media asset dan media asset version memiliki identitas berbeda.
- Attachment harus mengacu pada asset atau asset version yang valid sesuai kebutuhan.
- Derivative files tetap menjadi bagian dari asset version.
- Penghapusan attachment tidak otomatis menghapus file asli.
- Media yang sedang dipakai oleh entitas aktif tidak boleh dihapus permanen tanpa pemeriksaan dependensi.
- Hak penggunaan harus tetap melekat pada asset yang digunakan.

### 13.9.4. External Media References

Video yang berasal dari provider eksternal dapat menggunakan `external_media_references`.

Jangan menganggap external video sama dengan file yang disimpan pada `media_assets`.

Hubungan keduanya dapat digunakan untuk thumbnail atau media tambahan, tetapi metadata provider tetap terpisah.

---

# PART E — AI & KNOWLEDGE INTEGRATION

## 13.10. AI Intelligence Cross-Domain Relationships

Section 08 memiliki tanggung jawab terhadap AI request orchestration, conversational context, retrieval, image analysis, dan AI-generated responses.

AI dapat menggunakan informasi dari berbagai domain TORQMETRA.

### 13.10.1. AI Reference Map

| Information Source | AI Usage |
|---|---|
| Section 03 | Vehicle identity and catalog context |
| Section 04 | Technical specifications and components |
| Section 05 | Source and evidence retrieval |
| Section 06 | Uploaded image and media references |
| Section 07 | Geographical and industry context |
| Section 09 | Comparison and simulation result explanations |
| Section 11 | Maintenance, modification, learning, and automotive content |
| Section 10 | Personal context only when authorized |

### 13.10.2. AI Ownership Boundary

AI tidak boleh menjadi pemilik data kanonis.

AI dapat:
- Menjelaskan engine specification.
- Mengidentifikasi kemungkinan kendaraan berdasarkan gambar.
- Menjelaskan hasil comparison.
- Menjelaskan simulation result.
- Memberikan ringkasan materi pembelajaran.
- Membantu pengguna memahami maintenance guidance.

AI tidak boleh:
- Mengubah spesifikasi kendaraan tanpa proses validasi.
- Menetapkan kompatibilitas aftermarket tanpa bukti.
- Mengubah hasil simulator.
- Menganggap jawaban yang dihasilkan sebagai sumber resmi.
- Membagikan catatan personal pengguna tanpa izin.

### 13.10.3. AI Context Integrity

Ketika AI menerima konteks kendaraan atau pengguna:

- Referensi kendaraan harus mengacu pada entity ID yang valid.
- Referensi pengguna harus mengikuti authorization.
- Informasi yang diambil harus mempertahankan market, model year, variant, dan configuration context.
- AI harus mengetahui apakah informasi merupakan verified data, estimation, atau user-provided information.
- Source references harus dipertahankan agar jawaban dapat ditelusuri.
- Context snapshot dapat digunakan ketika diperlukan untuk mereproduksi jawaban historis.

### 13.10.4. AI Output Is Not Canonical Update

Jika AI menghasilkan usulan koreksi data kendaraan, usulan tersebut harus masuk ke proses review atau data correction yang sesuai.

Contoh alur:

```text
AI Suggests Data Correction
          |
          v
Create Review Proposal
          |
          v
Attach Supporting Evidence
          |
          v
Domain Validation
          |
          v
Authorized Review
          |
          v
Approved Data Revision
```

Jawaban AI tidak boleh langsung mengganti nilai pada database utama.

---

# PART F — COMPARISON & SIMULATION INTEGRITY

## 13.11. Comparison Cross-Domain Relationships

Comparison menggunakan data kendaraan dan spesifikasi dari Section 03 dan Section 04.

### Relationship Map

| Comparison Entity | Source |
|---|---|
| `vehicle_comparisons` | Section 09 |
| `comparison_vehicles` | `vehicle_configurations` |
| `comparison_contexts` | Market, model year, and comparison context |
| `comparison_criteria` | Section 09 |
| `comparison_criterion_mappings` | Section 09 and specification definitions |
| `comparison_result_snapshots` | Comparison execution |
| `comparison_result_values` | Source specification and derived values |
| `comparison_result_evidence` | Section 05 evidence references |
| `user_saved_comparisons` | Section 10 |

### Aturan comparison

1. Setiap kendaraan yang dibandingkan harus mempunyai konteks identitas yang jelas.
2. Specification reference harus mengarah pada definisi yang valid.
3. Satuan harus konsisten.
4. Market tidak boleh diabaikan ketika memengaruhi hasil.
5. Missing data harus dipertahankan sebagai status, bukan diisi dengan tebakan.
6. Hasil comparison historis harus memiliki snapshot.
7. Perubahan specification di kemudian hari tidak boleh secara otomatis mengubah hasil historis yang sudah disimpan.

### Saved Comparison Ownership

`user_saved_comparisons` harus memastikan pengguna hanya dapat menyimpan atau membuka perbandingan yang memang boleh diaksesnya.

Jika comparison bersifat personal:
- Ownership harus diperiksa.
- Resource authorization harus dijalankan.
- User tidak boleh mengakses perbandingan milik pengguna lain melalui perubahan ID.

Jika fitur sharing dikembangkan, akses bersama harus memiliki aturan tersendiri dan tidak boleh mengandalkan ID yang sulit ditebak sebagai pengamanan.

---

## 13.12. Simulator Cross-Domain Relationships

Simulator memiliki calculation engine dan hasil sendiri pada Section 09.

Data kendaraan dari Section 03 dan Section 04 menjadi salah satu sumber input perhitungan.

Section 07 menyediakan katalog sirkuit, sedangkan konfigurasi lintasan untuk simulasi berada dalam integrasi Simulator.

### Relationship Map

| Simulator Data | Relationship |
|---|---|
| `simulation_session_participants` | Vehicle configuration |
| `simulation_vehicle_input_snapshots` | Vehicle specifications and simulation inputs |
| `simulation_vehicle_setups` | Setup and tuning parameters |
| `simulation_environment_conditions` | Environmental context |
| `simulation_track_profiles` | Circuit and layout references |
| `simulation_execution_runs` | Calculation model and worker execution |
| `simulation_results` | Execution run |
| `simulation_telemetry_samples` | Execution and participant context |
| `simulation_replays` | Simulation result/run |
| `user_saved_simulations` | Section 10 saved activity |

### Simulator Integrity Rules

- Simulation input harus divalidasi sebelum perhitungan.
- Input snapshot harus mempertahankan nilai dan unit yang digunakan.
- Calculation model version harus dicatat.
- Environment conditions harus dipertahankan.
- Simulation result harus mengacu pada execution run yang valid.
- Retry tidak boleh membuat hasil ganda yang tidak diinginkan.
- Replay tidak boleh menciptakan nilai perhitungan baru.
- Perubahan spesifikasi kendaraan tidak boleh mengubah hasil simulasi historis.
- AI hanya boleh membantu menjelaskan hasil.
- Hasil simulator harus dilabeli sebagai simulasi, bukan hasil pengujian fisik aktual.

### Circuit Relationship

`racing_circuits` dan `circuit_layouts` dimiliki Section 07.

`simulation_track_profiles` dimiliki Section 09.

Satu circuit dapat memiliki beberapa layout, sedangkan simulator dapat menggunakan layout tertentu sebagai referensi lintasan.

Perubahan layout historis tidak boleh mengubah input simulasi lama.

---

# PART G — USER WORKSPACE & PERSONAL DATA

## 13.13. User Workspace Cross-Domain Relationships

Section 10 merupakan pusat data personal pengguna.

Namun, tidak semua data pengguna disimpan di Section 10.

Section 10 mengatur personal references dan workspace activities, sementara domain lain tetap menjadi pemilik detail aktivitas teknisnya.

### 13.13.1. User Relationship Map

| Section 10 Entity | Related Domain |
|---|---|
| `user_garage_entries` | Section 02, Section 03 |
| `user_collections` | Section 02 |
| `user_collection_vehicle_items` | Garage entries |
| `user_saved_vehicles` | Section 03 |
| `user_content_bookmarks` | Section 11 dan konten terkait |
| `user_vehicle_notes` | Section 10, Garage entries |
| `user_saved_comparisons` | Section 09 |
| `user_saved_simulations` | Section 09 |
| `user_garage_modification_builds` | Section 11 |
| `user_learning_progress` | Section 11 |
| `user_activity_events` | Cross-domain navigation references |
| `user_notifications` | Section 12 notification dispatch and related domains |

### 13.13.2. Ownership Integrity

Setiap data personal harus memenuhi hubungan ownership.

Contoh:
- Garage entry harus dimiliki oleh user yang valid.
- Collection harus dimiliki oleh user yang valid.
- Modification build harus dimiliki oleh user yang sesuai.
- Maintenance records harus terkait dengan garage entry milik user yang sama.
- Saved comparison harus memiliki akses yang sah.
- Saved simulation harus mengacu pada session/result yang dapat diakses.
- Learning progress harus dimiliki oleh user yang valid.
- Personal notes tidak boleh diakses tanpa authorization.

### 13.13.3. Cross-Ownership Constraint

Relasi yang mempunyai `user_id` dan parent resource harus memastikan keduanya merujuk pada pemilik yang sama.

Contoh:

```text
users
  |
  v
user_garage_entries
  |
  +---- user_maintenance_records
  |
  +---- modification_builds
```

Pengecekan ownership tidak cukup hanya dengan memeriksa bahwa kedua UUID ada.

Sistem juga harus memastikan:

```text
maintenance_record.user_id
        =
garage_entry.user_id
```

dan:

```text
modification_build.user_id
        =
garage_entry.user_id
```

Kondisi tersebut harus dijalankan melalui application service serta constraint/database design yang sesuai.

### 13.13.4. Saved Simulation Consistency

`user_saved_simulations` dapat mengacu pada `simulation_session_id` dan `simulation_result_id`.

Hubungannya harus memastikan:
- Result tersebut memang berasal dari session yang sama.
- User memiliki akses terhadap session.
- Result bukan milik session pengguna lain yang tidak diizinkan.
- Penghapusan saved reference tidak menghapus simulation result asli.
- Snapshot hasil tetap tersedia mengikuti retention policy domain simulator.

### 13.13.5. Content Bookmark Integrity

Bookmark konten memerlukan perhatian khusus karena Section 11 dan Section 12 memiliki lebih dari satu jenis content entity.

Target yang mungkin:
- `learning_contents`
- `editorial_contents`
- `help_contents`

Relasi tersebut tidak sebaiknya dibuat sebagai satu kolom `content_id` tanpa foreign key yang dapat diverifikasi.

**Aturan desain:**

Gunakan salah satu dari dua pendekatan berikut:

1. Typed target foreign keys, seperti `learning_content_id`, `editorial_content_id`, dan `help_content_id`, dengan constraint bahwa tepat satu target terisi.
2. Satu unified content identity yang memiliki relasi langsung dan tervalidasi ke semua content domain.

Untuk baseline TORQMETRA, pendekatan pertama lebih sederhana dan lebih transparan.

---

# PART H — MAINTENANCE, MODIFICATION & LEARNING INTEGRITY

## 13.14. Maintenance Relationships

Maintenance Center menggunakan tiga kelompok hubungan:

**A. Reference Data**
- Vehicle configurations.
- Maintenance programs.
- Maintenance tasks.
- Maintenance schedules.
- Source evidence.
- Technical specifications.

**B. User Activity**
- Users.
- Garage entries.
- Maintenance records.
- Service items.
- Attachments.
- Reminders.

**C. Notification**
- Reminder events.
- User notifications.
- Notification delivery attempts.

### Maintenance Integrity Rules

- Maintenance program harus mempunyai cakupan kendaraan yang tepat.
- Maintenance schedule harus mempunyai unit dan interval yang valid.
- Maintenance record harus terkait dengan garage entry yang dimiliki user yang sama.
- Maintenance recommendation harus memiliki evidence atau status yang sesuai.
- Reminder yang sudah selesai dapat merujuk pada maintenance record.
- Penghapusan reminder tidak boleh menghapus catatan servis.
- Perubahan jadwal referensi tidak boleh mengubah riwayat servis pengguna.

---

## 13.15. Modification Relationships

Modification menggunakan kombinasi data kendaraan standar, katalog aftermarket, dan konfigurasi personal.

### Relationship Map

```text
Vehicle Configuration
       |
       v
Personal Garage Entry
       |
       v
Modification Build
       |
       v
Modification Build Items
       |
       v
Aftermarket Components
       |
       v
Compatibility Rules
       |
       v
Supporting Evidence
```

### Modification Integrity Rules

- Build harus memiliki user owner.
- Build harus terkait dengan garage entry yang sesuai.
- Component yang digunakan harus mengacu pada katalog aftermarket jika terdaftar.
- Item custom harus dibedakan dari komponen katalog.
- Compatibility status tidak boleh dianggap valid tanpa dasar.
- Estimated cost harus dibedakan dari actual cost.
- Installed date harus memiliki konteks yang benar.
- Build tidak mengubah canonical configuration kendaraan.
- Perubahan katalog komponen tidak boleh diam-diam mengubah riwayat build pengguna.

---

## 13.16. Learning & Content Relationships

Learning Center dan Content Management menggunakan hubungan dengan sumber, media, kendaraan, komponen, dan user activity.

### Relationship Map

| Learning Entity | Cross-Domain Target |
|---|---|
| `learning_contents` | `learning_categories` |
| `learning_content_versions` | `source_evidence` |
| `learning_interactive_assets` | `media_assets` |
| `learning_interactive_assets` | Vehicle 3D asset profiles |
| `learning_content_vehicle_links` | Section 03 vehicle identities |
| `learning_content_component_links` | Section 04 and Section 11 components |
| `learning_content_term_links` | `automotive_terms` |
| `learning_path_items` | Learning contents |
| `user_learning_progress` | Learning contents and versions |
| `user_content_bookmarks` | Typed content references |

### Learning Integrity Rules

- Learning path hanya boleh menghubungkan konten yang valid.
- Learning content harus memiliki versi.
- Published content tidak boleh kehilangan hubungan ke versi yang dipublikasikan.
- Jika sumber diperbarui, hubungan versi historis harus tetap dapat ditelusuri.
- Bookmark dan progress pengguna tidak boleh hilang hanya karena konten diperbarui.
- Perubahan materi harus ditangani sesuai kebijakan revision dan progress migration.

### Learning Progress Versioning

Jika suatu materi berubah secara substansial, sistem perlu menentukan apakah progres pengguna:
- Tetap berlaku pada versi baru.
- Dipindahkan sebagai progress reference.
- Ditandai sebagai perlu ditinjau ulang.
- Dipertahankan pada versi lama.

Progres bukan bukti sertifikasi atau kompetensi.

---

# PART I — ADMINISTRATION & CROSS-PLATFORM INTEGRITY

## 13.17. Administration Cross-Domain Relationships

Section 12 menghubungkan berbagai domain melalui administrative references.

Hubungan tersebut dapat berupa:

- Review task.
- Feedback resource reference.
- Audit resource reference.
- Governance finding.
- Landing page content placement.
- Notification trigger.
- Background job monitoring.
- Incident reference.

### 13.17.1. Typed Foreign Key vs. Logical Reference

Tidak semua relasi harus menggunakan FK langsung.

Namun, pemilihannya harus disertai alasan yang jelas.

**Typed foreign key** digunakan ketika:
- Target entitas memiliki tabel yang jelas.
- Integritas data wajib dijaga oleh database.
- Relasi merupakan bagian inti dari model bisnis.
- Target tidak berubah-ubah jenisnya.

**Logical reference** dapat digunakan ketika:
- Satu sistem administratif perlu menunjuk banyak jenis resource.
- Target dapat berasal dari berbagai domain dengan skema berbeda.
- Foreign key ke satu tabel tidak mungkin mewakili seluruh jenis target.

Contoh logical reference yang memang memiliki kebutuhan:

| Table | Reference |
|---|---|
| `user_activity_events` | `reference_type`, `reference_id` |
| `user_notifications` source references | Source domain and identifier |
| `admin_audit_events` | Resource domain/type/ID |
| `governance_findings` | Target domain/type/ID |
| `feedback_case_resource_references` | Target domain/type/ID |
| `landing_page_items` | Content domain/type/ID |
| `admin_content_review_tasks` | Content domain/type/ID |

Logical reference harus mempunyai:
1. Domain identifier yang valid.
2. Target type yang terdefinisi.
3. Validation service.
4. Resolver untuk mengambil objek.
5. Penanganan target yang tidak lagi tersedia.
6. Authorization terhadap target.
7. Strategi menghadapi perubahan atau penghapusan target.

**Larangan:** jangan memakai `target_id` generik untuk hubungan penting yang sebenarnya dapat menggunakan foreign key langsung.

---

## 13.18. Relationship Cardinality & Integrity

Setiap relasi harus memiliki aturan cardinality yang jelas.

### One-to-One

Digunakan ketika satu record hanya boleh mempunyai satu pasangan.

Contoh:
- Satu user profile untuk satu user.
- Satu identity record sesuai aturan provider dan subject yang unik.
- Satu simulation result utama untuk satu execution run jika model awal menetapkan aturan tersebut.

Implementasi menggunakan foreign key dengan UNIQUE constraint.

### One-to-Many

Digunakan ketika satu parent dapat mempunyai beberapa child.

Contoh:
- Satu manufacturer dapat memiliki beberapa vehicle models.
- Satu vehicle configuration dapat memiliki banyak specification values.
- Satu user dapat mempunyai beberapa garage entries.
- Satu learning content dapat memiliki beberapa versions.
- Satu feedback case dapat memiliki beberapa messages.

Implementasi menggunakan foreign key pada sisi child.

### Many-to-Many

Digunakan ketika kedua sisi dapat mempunyai banyak hubungan.

Contoh:
- Brand dan manufacturer melalui relationship table.
- Market dan country melalui `market_countries`.
- Learning path dan learning content melalui `learning_path_items`.
- User role dan roles melalui `user_roles`.
- Role dan permissions melalui `role_permissions`.

Implementasi menggunakan junction table dengan composite UNIQUE constraint sesuai kebutuhan.

### Conditional Relationship

Digunakan ketika hubungan dapat memiliki salah satu dari beberapa target berbeda.

Contoh:
- `vehicle_media_attachments`.
- `learning_content_component_links`.
- `component_compatibility_targets`.
- `maintenance_evidence_links`.

Kondisi target harus ditulis secara eksplisit dalam constraint dan validation rules.

---

## 13.19. Cross-Domain Foreign Key Rules

### A. Direct Foreign Key Rules

Foreign key langsung wajib digunakan untuk hubungan utama yang berada dalam relational database yang sama dan mempunyai target jelas.

Contoh:
- `user_garage_entries.user_id` → `users.id`
- `user_garage_entries.vehicle_configuration_id` → `vehicle_configurations.id`
- `comparison_vehicles.vehicle_configuration_id` → `vehicle_configurations.id`
- `simulation_session_participants.vehicle_configuration_id` → `vehicle_configurations.id`
- `user_maintenance_records.garage_entry_id` → `user_garage_entries.id`
- `modification_build_items.build_id` → `modification_builds.id`
- `media_asset_files.asset_version_id` → `media_asset_versions.id`
- `source_evidence.source_document_version_id` → `source_document_versions.id`

### B. Composite Relationship Constraints

Untuk relasi yang membutuhkan kesesuaian beberapa field, gunakan composite constraints ketika memungkinkan.

Contoh:
- User dan garage entry harus mempunyai owner yang sama.
- Simulation result harus berasal dari simulation session yang sama.
- Content version harus berasal dari content parent yang sesuai.
- Vehicle configuration harus memiliki relasi hierarchy yang konsisten.

### C. Cross-Domain Ownership Validation

Foreign key memastikan target record tersedia.

Namun foreign key saja tidak cukup untuk memastikan hubungan bisnis benar.

Contoh:
- Foreign key memastikan `garage_entry_id` tersedia.
- Business validation memastikan garage entry tersebut benar-benar milik user yang sedang melakukan tindakan.

Karena itu, relasi lintas domain membutuhkan dua tingkat perlindungan:

1. Database referential integrity.
2. Application-level business integrity.

### D. Cross-Database or External Reference

Jika suatu referensi menunjuk provider eksternal, gunakan identifier provider dan metadata integrasi.

Jangan membuat foreign key palsu ke database yang berada di luar kontrol TORQMETRA.

---

# PART J — NULL, STATUS & DATA STATE CONSISTENCY

## 13.20. Missing Data Semantics

Data kosong tidak selalu memiliki arti yang sama.

TORQMETRA harus mempertahankan perbedaan antara:

| Status | Meaning |
|---|---|
| `unknown` | Informasi belum diketahui |
| `not_available` | Informasi belum tersedia |
| `not_applicable` | Tidak relevan untuk entitas tersebut |
| `unverified` | Informasi ada tetapi belum diverifikasi |
| `conflicting` | Terdapat informasi yang bertentangan |
| `withheld` | Informasi tidak ditampilkan karena pembatasan |
| `not_provided` | Informasi tidak diberikan oleh pengguna/sumber |

Tidak semua status harus menjadi ENUM yang sama untuk semua tabel.

Setiap domain dapat memiliki status yang sesuai, tetapi maknanya harus konsisten.

### 13.20.1. NULL Rules

`NULL` hanya digunakan ketika nilai memang tidak tersedia atau hubungan bersifat opsional.

Jangan menggunakan `NULL` untuk mewakili seluruh jenis status di atas jika perbedaannya penting bagi proses bisnis.

Contoh:
- Configuration belum diketahui → hubungan dapat nullable dengan status identitas yang jelas.
- Spec tidak berlaku → gunakan status `not_applicable`.
- Spec belum diverifikasi → gunakan status `unverified`.
- Data konflik → simpan conflict record pada Section 05.

### 13.20.2. Zero Is Not NULL

Nilai numerik `0` tidak sama dengan `NULL`.

Contoh:
- Zero value dapat menjadi nilai valid.
- Missing value tidak sama dengan nol.
- Tidak diketahui tidak sama dengan tidak ada.

### 13.20.3. Empty String Is Not a Missing-Data Strategy

Field teks yang tidak tersedia harus mengikuti aturan nullability yang jelas.

Hindari menyimpan string kosong sebagai pengganti data yang tidak diketahui.

---

## 13.21. Status Lifecycle & State Transitions

Setiap domain memiliki lifecycle sendiri.

Status yang berbeda tidak boleh digunakan secara sembarangan hanya karena nama statusnya sama.

Contoh:

| Status Group | Example |
|---|---|
| Account | Active, suspended, disabled |
| Vehicle Catalog | Draft, published, archived |
| Verification | Pending, verified, conflicting |
| Content | Draft, review, published, archived |
| Feedback | New, in_progress, resolved, closed |
| Simulation | Queued, running, completed, failed |
| Media Asset | Processing, available, rejected, archived |
| Maintenance Reminder | Active, completed, dismissed |
| Modification Build | Draft, planned, in_progress, completed |
| Background Job | Pending, running, completed, failed |

### Transition Rules

Setiap perubahan status harus mengikuti aturan valid.

Contoh:

```text
Draft
  |
  v
Validation
  |
  v
Review
  |
  +----> Revision Required
  |          |
  |          v
  |        Review
  |
  v
Approved
  |
  v
Published
  |
  v
Archived
```

Tidak semua domain menggunakan seluruh tahapan tersebut.

Setiap domain harus menetapkan:
- Status awal.
- Status akhir.
- Status yang diperbolehkan.
- Actor yang dapat mengubah status.
- Kondisi yang harus dipenuhi.
- Side effects.
- Audit/event yang dihasilkan.

Perubahan status tidak boleh hanya dilakukan dengan mengubah ENUM tanpa menjalankan aturan domain yang berkaitan.

---

# PART K — TRANSACTION & CROSS-DOMAIN COMMUNICATION

## 13.22. Transaction Boundaries

TORQMETRA menggunakan pendekatan Modular Monolith sebagai arsitektur awal.

Dengan demikian, beberapa operasi lintas domain dapat berjalan dalam satu aplikasi backend.

Namun, seluruh operasi tetap harus memiliki transaction boundary yang jelas.

### A. Single-Domain Transaction

Digunakan ketika seluruh perubahan berada dalam satu domain.

Contoh:
- Memperbarui user profile.
- Mengubah vehicle specification.
- Menambahkan media asset version.
- Membuat maintenance record.
- Mengubah modification build.

### B. Cross-Domain Synchronous Operation

Digunakan ketika suatu proses membutuhkan validasi dari domain lain dalam satu alur aplikasi.

Contoh: membuat modification build dari Personal Garage.

```text
User Request
    |
    v
Check User Authorization
    |
    v
Validate Garage Entry Ownership
    |
    v
Call Modification Domain
    |
    v
Create Modification Build
    |
    v
Commit Transaction
```

Aturan:
- Domain terkait menjalankan validasinya sendiri.
- Jangan mengubah tabel internal domain lain secara sembarangan.
- Transaction scope harus dibuat jelas.
- Kesalahan harus membatalkan perubahan yang belum berhasil.

### C. Cross-Domain Asynchronous Operation

Digunakan ketika proses tidak harus selesai dalam request yang sama.

Contoh:
- Notification dispatch.
- Governance scanning.
- Asset processing.
- Data import.
- AI image analysis.
- Simulation execution.

Request dapat menghasilkan job ID dan status pemrosesan.

Tidak semua fitur harus asynchronous. Operasi CRUD sederhana tetap dapat berjalan secara synchronous.

---

## 13.23. Domain Events & Internal Communication

Domain event digunakan untuk memberitahu domain lain bahwa suatu peristiwa telah terjadi.

Contoh:

| Event | Producer | Potential Consumer |
|---|---|---|
| `UserRegistered` | Section 02 | Section 10, Section 12 |
| `UserSuspended` | Section 02 | Section 10, security monitoring |
| `VehicleConfigurationPublished` | Section 03 | Section 04, Section 09 |
| `VehicleSpecificationUpdated` | Section 04 | Section 09, Section 08 |
| `SourceEvidenceVerified` | Section 05 | Section 03, Section 04, Section 11 |
| `MediaAssetAvailable` | Section 06 | Section 03, Section 11, Section 12 |
| `LearningContentPublished` | Section 11 | Section 10, Section 12 |
| `ModificationBuildCompleted` | Section 11 | Section 10 |
| `MaintenanceReminderDue` | Section 11 | Section 12 |
| `FeedbackCaseResolved` | Section 12 | Section 10 |
| `NotificationDispatched` | Section 12 | Notification monitoring |

Nama event tersebut merupakan kandidat kontrak internal, bukan daftar implementasi wajib yang seluruhnya harus dibuat sejak awal.

### Event Rules

Setiap event minimal harus memiliki:
- Event ID.
- Event type.
- Aggregate/domain identity.
- Occurred timestamp.
- Payload version.
- Correlation ID jika relevan.

Payload hanya berisi informasi yang diperlukan consumer.

Jangan mengirim seluruh data personal atau seluruh record domain ke event tanpa kebutuhan.

### Event Ownership

Producer bertanggung jawab menghasilkan event yang benar.

Consumer bertanggung jawab memproses event dengan aman.

Consumer tidak boleh menganggap event sebagai bukti bahwa data sumber masih identik dengan kondisi saat ini. Jika diperlukan, consumer harus mengambil ulang informasi melalui domain pemilik.

---

## 13.24. Transactional Outbox & Idempotency

Jika event perlu diproses setelah transaksi database selesai, TORQMETRA dapat menggunakan Transactional Outbox Pattern.

### Tabel opsional `domain_event_outbox`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key / Event ID |
| `aggregate_type` | VARCHAR | Jenis aggregate |
| `aggregate_id` | UUID | ID aggregate |
| `event_type` | VARCHAR | Nama event |
| `payload_version` | INTEGER | Versi payload |
| `event_payload` | JSONB | Isi event |
| `event_status` | ENUM | Pending, published, failed |
| `occurred_at` | TIMESTAMP | Waktu event |
| `published_at` | TIMESTAMP | Waktu pengiriman |
| `retry_count` | INTEGER | Jumlah percobaan |

### Tabel opsional `domain_event_consumptions`

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | UUID | Primary Key |
| `consumer_key` | VARCHAR | Identifier consumer |
| `event_id` | UUID | ID event |
| `processing_status` | ENUM | Processing, completed, failed |
| `processed_at` | TIMESTAMP | Waktu pemrosesan |
| `last_error_code` | VARCHAR | Error code yang aman |

### Aturan

1. Perubahan data dan pencatatan outbox harus berada dalam transaksi yang sama.
2. Event yang belum berhasil dikirim tidak boleh hilang.
3. Retry tidak boleh membuat side effect ganda.
4. Consumer harus memeriksa apakah event sudah diproses.
5. Event yang gagal harus dapat ditelusuri.
6. Payload lama harus dapat ditangani sesuai strategi versioning.
7. Tidak setiap operasi sederhana memerlukan event.

Outbox dan event consumption merupakan fondasi yang dapat diterapkan ketika integrasi asynchronous mulai digunakan. Tidak perlu memaksakan message broker terpisah hanya untuk menerapkan pola ini.

---

# PART L — DELETE, ARCHIVE & REFERENTIAL ACTIONS

## 13.25. Referential Actions

Foreign key perlu memiliki kebijakan ketika parent dihapus atau diperbarui.

Kebijakan utama:

| Action | Meaning | Usage |
|---|---|---|
| `RESTRICT` | Menolak penghapusan jika masih memiliki child | Canonical entities yang masih digunakan |
| `NO ACTION` | Memeriksa constraint pada waktu pemeriksaan sesuai DB | Relasi yang harus tetap konsisten |
| `CASCADE` | Menghapus child saat parent dihapus | Child yang benar-benar bergantung penuh pada parent |
| `SET NULL` | Mengosongkan referensi ketika parent dihapus | Hubungan opsional yang boleh kehilangan target |

### 13.25.1. Default Policy

Untuk entitas penting TORQMETRA, kebijakan default adalah:

- Jangan melakukan hard delete secara otomatis.
- Gunakan archive/deprecation untuk data kanonis.
- Gunakan RESTRICT pada relasi yang penting.
- Gunakan CASCADE hanya pada child yang benar-benar tidak memiliki makna tanpa parent.
- Gunakan SET NULL hanya pada hubungan yang memang boleh kehilangan referensi.

### 13.25.2. Examples

| Parent | Child | Suggested Policy |
|---|---|---|
| User | User profile | CASCADE sesuai account lifecycle |
| Vehicle configuration | Historical comparison snapshot | Jangan cascade snapshot |
| Vehicle configuration | Garage entry | RESTRICT atau archive flow |
| Media asset | Media attachments | RESTRICT sebelum asset dihapus |
| Learning content | User bookmarks | Pertahankan hubungan atau tampilkan unavailable state |
| Simulation session | Saved simulation reference | Pertahankan hasil sesuai retention |
| Feedback case | Feedback messages | CASCADE hanya bila penghapusan sah dan sesuai retention |
| Source evidence | Evidence links | RESTRICT jika evidence masih digunakan |
| Manufacturer | Vehicle models | RESTRICT selama masih digunakan |

Kebijakan final tetap disesuaikan dengan kebutuhan domain dan kebijakan retensi.

---

## 13.26. Archive, Deprecation & Historical Preservation

Penghapusan data tidak selalu merupakan tindakan yang tepat.

Jenis lifecycle:

**Active**
- Data masih digunakan.

**Inactive**
- Data tidak digunakan saat ini, tetapi masih valid secara historis.

**Deprecated**
- Data tidak direkomendasikan untuk penggunaan baru.

**Archived**
- Data tidak lagi muncul dalam pengalaman normal, tetapi tetap disimpan untuk kebutuhan historis.

**Deleted**
- Data dihapus sesuai kebijakan dan dasar yang sah.

### Historical preservation rules

- Model kendaraan historis tetap dapat diakses.
- Source lama dapat dipertahankan sebagai bukti historis.
- Published content dapat menyimpan versi lama.
- Simulation result tidak berubah karena specification diperbarui.
- Comparison snapshot tetap mempertahankan konteks saat dibuat.
- User activity harus mengikuti kebijakan retensi.
- Penghapusan media harus memeriksa semua attachment dan rights record.

### Soft Delete

Soft delete dapat menggunakan:
- `deleted_at`
- `deleted_by`
- `deletion_reason`

Tidak semua tabel wajib memiliki kolom tersebut.

Gunakan hanya jika proses penghapusan memerlukan status penghapusan yang dapat dipulihkan atau diaudit.

Soft delete tidak boleh menggantikan lifecycle status apabila domain sebenarnya membutuhkan state transition yang lebih detail.

---

# PART M — SNAPSHOT, VERSIONING & TEMPORAL INTEGRITY

## 13.27. Current Data vs. Historical Snapshot

TORQMETRA memiliki dua kebutuhan data yang berbeda:

1. Menyediakan informasi paling mutakhir.
2. Mempertahankan informasi yang digunakan dalam aktivitas historis.

Keduanya tidak boleh dicampurkan.

### Current Data

Digunakan untuk informasi yang berlaku sekarang.

Contoh:
- Current vehicle specifications.
- Current aftermarket compatibility.
- Current maintenance guidance.
- Current platform configuration.

### Historical Snapshot

Digunakan untuk mempertahankan kondisi data pada waktu tertentu.

Contoh:
- Comparison result.
- Simulation input.
- Simulation result.
- Modification build revision.
- Content version.
- Administrative audit changes.

### 13.27.1. Snapshot Rules

Snapshot perlu menyimpan informasi yang cukup untuk menjelaskan konteks historisnya.

Contoh snapshot simulasi:
- Vehicle configuration reference.
- Technical input values.
- Units.
- Environment conditions.
- Setup parameters.
- Calculation model version.
- Assumptions.
- Result values.

Contoh comparison snapshot:
- Selected vehicles.
- Context market.
- Model year.
- Specification values.
- Measurement definitions.
- Comparison criteria.
- Missing-data status.
- Calculation or analysis version.

Snapshot bukan pengganti canonical data.

Snapshot merupakan representasi kondisi yang digunakan dalam proses tertentu.

### 13.27.2. Revision Rules

Versioned entities perlu menjaga:
- Stable parent ID.
- Version number.
- Revision timestamp.
- Author/editor.
- Change summary.
- Publication status.
- Previous version reference bila relevan.

Version number harus unik dalam satu parent.

Contoh:
`(learning_content_id, version_number)` harus UNIQUE.

---

# PART N — BUSINESS INTEGRITY & OWNERSHIP RULES

## 13.28. Critical Cross-Domain Business Constraints

Bagian ini merangkum aturan bisnis yang wajib dijaga agar tidak terjadi kesalahan hubungan antarfitur.

### A. Vehicle Catalog

- Manufacturer, Brand, Model, Generation, Variant, dan Configuration tidak boleh tercampur.
- Alias tidak menciptakan entitas baru.
- Market context harus dipertahankan.
- Histori kendaraan tidak boleh hilang hanya karena status produksi berubah.

### B. Specification

- Specification value harus mengacu pada configuration dan definition yang sesuai.
- Unit harus cocok dengan measurement dimension.
- Nilai dari varian berbeda tidak boleh digabungkan secara diam-diam.
- Historical snapshots tidak boleh berubah karena data terkini diperbarui.

### C. Provenance

- Informasi teknis penting harus mempunyai sumber yang sesuai.
- Evidence tidak boleh dihapus ketika masih digunakan.
- Conflict harus dipertahankan sampai ada proses penyelesaian yang sah.
- Verification status harus dibedakan dari availability status.

### D. Media

- Binary files tetap di object storage.
- Metadata tetap berada pada Section 06.
- Attachment tidak memiliki hak untuk menghapus asset asli.
- Rights harus diperiksa sebelum publikasi.

### E. AI

- AI tidak menjadi sumber data kanonis.
- AI output harus memiliki konteks dan keterbatasan.
- User uploads harus mengikuti ownership dan retention.
- AI tidak boleh mengakses personal data tanpa authorization.

### F. Comparison & Simulation

- Comparison harus menyimpan vehicle context.
- Simulator harus menyimpan input snapshot.
- Model calculation version harus dipertahankan.
- Result dan replay tidak boleh mengubah calculation output.

### G. User Workspace

- Semua personal resources harus memiliki ownership yang dapat diverifikasi.
- Garage, maintenance, modification, dan learning progress tidak boleh mencampurkan data user.
- User tidak boleh mengakses resource personal milik orang lain tanpa izin.

### H. Maintenance & Modification

- Maintenance guidance tidak sama dengan maintenance history.
- Aftermarket component tidak sama dengan factory component.
- Compatibility harus memiliki cakupan kendaraan.
- Build tidak mengubah identitas kendaraan produksi.

### I. Learning & Content

- Learning content berbeda dari Help Center.
- Content version harus dipertahankan.
- Bookmark harus memiliki target yang valid.
- Progress harus memiliki konteks versi materi.
- Konten yang tidak dipublikasikan tidak boleh ditampilkan secara publik.

### J. Administration

- Admin Console tidak memiliki salinan master data seluruh domain.
- Review tidak langsung mengganti data sumber.
- Feedback tidak otomatis menjadi koreksi.
- Feature flag tidak menggantikan authorization.
- Audit event tidak boleh diubah sembarangan.

---

## 13.29. Cross-Domain Authorization Integrity

Integritas hubungan bukan hanya mengenai foreign key. Sistem juga harus memeriksa siapa yang boleh menggunakan hubungan tersebut.

Setiap request yang mengakses resource harus memeriksa:

1. Apakah user telah terautentikasi jika diperlukan?
2. Apakah account status mengizinkan tindakan?
3. Apakah role memiliki permission?
4. Apakah entitlement mengizinkan penggunaan fitur jika relevan?
5. Apakah user merupakan pemilik resource?
6. Apakah resource boleh dibagikan?
7. Apakah target masih aktif dan dapat diakses?
8. Apakah tindakan tersebut diizinkan oleh domain pemilik?

### Example: Personal Garage

User A meminta data garage entry milik User B.

Walaupun `garage_entry_id` valid, backend harus menolak akses jika tidak ada izin.

### Example: Admin Access

Developer memiliki Internal Access untuk menguji fitur simulator.

Hal tersebut tidak otomatis memberikan izin untuk:
- Mengubah role Administrator.
- Membaca semua feedback private.
- Mengubah production configuration.
- Menghapus audit log.

### Example: Shared Content

Konten yang berstatus public tidak otomatis membuat semua data yang terhubung menjadi public.

Contohnya, halaman kendaraan publik tidak boleh menampilkan maintenance record pribadi milik pengguna.

---

# PART O — DATA QUALITY & VALIDATION SYSTEM

## 13.30. Validation Layers

Setiap data yang masuk harus melewati validasi pada tingkat yang tepat.

### Layer 1 — Input Validation

Memeriksa bentuk input:
- Required field.
- Data type.
- Length.
- Format.
- Allowed values.
- File size.
- File extension dan MIME type jika relevan.

### Layer 2 — Domain Validation

Memeriksa aturan bisnis:
- Vehicle hierarchy.
- User ownership.
- Compatibility.
- Schedule applicability.
- Content publication status.
- Simulation input requirements.

### Layer 3 — Database Constraints

Memeriksa konsistensi data:
- Primary key.
- Foreign key.
- Unique constraints.
- Check constraints.
- Not null.
- Composite constraints.

### Layer 4 — Cross-Domain Validation

Memeriksa hubungan antarbagian:
- Vehicle configuration valid.
- User owns garage entry.
- Simulation result belongs to session.
- Content target still exists.
- Evidence belongs to valid source.
- Media attachment has valid rights and availability.

### Layer 5 — Operational Validation

Memeriksa proses:
- Event successfully delivered.
- Background job completed.
- Notification status updated.
- Retry rules followed.
- Audit generated.
- Failure handled safely.

Tidak semua validasi harus dijalankan di frontend.

Frontend membantu usability, sedangkan backend dan database menjaga integritas sebenarnya.

---

## 13.31. Constraint & Uniqueness Guidelines

### Primary Key

- Gunakan UUID untuk entity internal sesuai baseline Section 01.
- Primary key tidak boleh digunakan ulang.
- Display name tidak boleh menjadi satu-satunya identifier.

### Foreign Key

- Gunakan FK untuk hubungan utama.
- Target harus mempunyai tipe entity yang jelas.
- FK tidak boleh menunjuk data yang tidak sesuai domain.

### Unique Constraint

Contoh:
- User identity berdasarkan provider dan provider subject.
- Market code sesuai kebijakan.
- Slug unik dalam ruang lingkup konten.
- Version number unik pada parent.
- Reference code feedback unik.
- Part number unik berdasarkan brand dan konteks yang tepat.
- Event ID unik pada outbox.

### Check Constraint

Contoh:
- Nilai quantity tidak boleh negatif jika konteks tidak mengizinkan.
- End date tidak boleh lebih awal daripada start date.
- Rating atau confidence berada dalam batas yang ditetapkan.
- Exactly one target FK harus terisi untuk typed-target records.
- Currency code harus mengikuti format yang ditentukan.
- Version number harus lebih besar dari nol.

### Conditional Uniqueness

Jika suatu entitas mengizinkan beberapa record aktif historis, gunakan unique constraint yang mempertimbangkan status atau rentang waktu.

Contoh:
- Satu active primary vehicle image untuk satu target dalam satu role.
- Satu current published version per content.
- Satu default locale per environment atau scope yang ditentukan.

---

## 13.32. Concurrency & Simultaneous Updates

Beberapa pengguna atau administrator dapat mengubah data yang sama dalam waktu bersamaan.

Sistem perlu mencegah update yang saling menimpa tanpa diketahui.

### Optimistic Locking

Untuk entitas yang sering diperbarui, dapat digunakan:
- `version_number`
- `row_version`
- `updated_at`

Contoh alur:

1. User A membuka data versi 4.
2. User B memperbarui data menjadi versi 5.
3. User A mencoba menyimpan perubahan berdasarkan versi 4.
4. Backend mendeteksi konflik.
5. Sistem meminta User A memuat data terbaru atau menyelesaikan konflik.

### Concurrency Rules

- Jangan menimpa perubahan terbaru secara diam-diam.
- Gunakan transaction untuk perubahan yang berkaitan.
- Gunakan locking ketika memang diperlukan.
- Gunakan idempotency untuk request yang dapat terkirim ulang.
- Perubahan kritis harus memiliki audit atau revision history.

Tidak semua tabel membutuhkan optimistic locking. Terapkan pada entitas yang memiliki risiko update bersamaan.

---

# PART P — EDGE CASES & FAILURE HANDLING

## 13.33. Cross-Domain Edge Case Scenarios

Sistem harus tetap konsisten ketika terjadi keadaan yang tidak ideal.

### Scenario 1 — Vehicle Configuration Is Archived

Kondisi:
- Vehicle configuration tidak lagi tersedia sebagai konfigurasi aktif.
- Configuration tersebut masih digunakan oleh garage entry dan comparison history.

Aturan:
- Jangan menghapus configuration secara paksa.
- Pertahankan referensi historis.
- Data baru tidak boleh menggunakan configuration yang tidak lagi eligible.
- Pengguna tetap dapat melihat histori selama retention mengizinkan.

### Scenario 2 — Specification Changes After Simulation

Kondisi:
- Specification kendaraan berubah setelah simulation result dibuat.

Aturan:
- Simulation input snapshot tetap memakai nilai lama.
- Result tidak dihitung ulang otomatis.
- Simulasi baru menggunakan data terbaru yang memenuhi validasi.
- Perbedaan nilai dapat dijelaskan kepada pengguna.

### Scenario 3 — Evidence Is No Longer Available

Kondisi:
- Source URL tidak dapat diakses.
- Evidence masih digunakan oleh specification record.

Aturan:
- Evidence tidak langsung dihapus.
- Status sumber diperbarui.
- Verification dapat ditinjau kembali.
- Conflict atau quality issue dicatat jika perlu.

### Scenario 4 — Media Asset Is Deleted

Kondisi:
- Satu media asset akan dihapus.
- Media tersebut digunakan oleh vehicle page, learning content, dan artikel.

Aturan:
- Sistem memeriksa semua attachment.
- Penghapusan ditolak jika masih memiliki dependensi yang wajib dipertahankan.
- Asset dapat diarsipkan atau diganti.
- Penghapusan binary mengikuti retention dan rights policy.

### Scenario 5 — User Account Is Deleted

Kondisi:
- User meminta penghapusan akun.

Aturan:
- Identity dan credentials mengikuti lifecycle Section 02.
- Sesi terkait dicabut.
- Personal resources mengikuti kebijakan retensi dan penghapusan.
- Historical anonymous data hanya dipertahankan jika diperbolehkan kebijakan.
- Data personal tidak boleh tetap dapat diakses melalui public endpoint.
- Audit yang perlu dipertahankan mengikuti kebijakan legal dan keamanan.

### Scenario 6 — User Attempts Cross-Ownership Access

Kondisi:
- User A mengirim ID garage entry atau modification build milik User B.

Aturan:
- Backend memvalidasi ownership.
- Request ditolak.
- Tidak mengungkap detail resource milik User B.
- Event keamanan dapat dicatat sesuai kebutuhan.

### Scenario 7 — Aftermarket Component Compatibility Changes

Kondisi:
- Compatibility rule diperbarui dari compatible menjadi conditional atau incompatible.

Aturan:
- Build historis tetap mempertahankan konteks saat dibuat.
- Sistem dapat memberi peringatan pada build aktif yang terdampak.
- Installed component tidak otomatis dihapus dari catatan pengguna.
- Analisis baru harus menggunakan compatibility rule terbaru.

### Scenario 8 — Learning Content Version Changes

Kondisi:
- Learning content diperbarui setelah user menyelesaikan sebagian materi.

Aturan:
- Progres lama tidak langsung dihapus.
- Perubahan versi dicatat.
- Sistem menentukan apakah progres dapat dibawa ke versi baru.
- Bookmark tetap mengacu pada content identity yang valid.

### Scenario 9 — Feedback Target Is Removed

Kondisi:
- Feedback mengacu pada artikel atau vehicle record yang kemudian diarsipkan.

Aturan:
- Feedback tetap dapat dilihat administrator.
- Target reference menjadi unavailable atau archived.
- Histori feedback tidak dihapus.
- Resolver tidak boleh menganggap target masih aktif.

### Scenario 10 — Notification Delivery Fails

Kondisi:
- In-app notification berhasil dibuat.
- Email provider gagal mengirim pesan.

Aturan:
- Inbox tetap menyimpan notifikasi.
- Delivery attempt diberi status failed.
- Retry mengikuti batas.
- Sistem tidak membuat notifikasi duplikat karena retry.

### Scenario 11 — Background Job Runs Twice

Kondisi:
- Worker mengalami retry atau pesan diproses ulang.

Aturan:
- Job harus memiliki idempotency key atau aturan deduplikasi.
- Side effect tidak boleh terjadi dua kali tanpa sengaja.
- Execution history tetap dapat ditelusuri.

### Scenario 12 — Content Is Published While Media Is Unavailable

Kondisi:
- Artikel sudah melewati review, tetapi aset yang dibutuhkan gagal diproses atau tidak tersedia.

Aturan:
- Publication validator harus memeriksa dependensi penting.
- Konten tidak boleh menampilkan media broken tanpa fallback.
- Status asset harus menjadi bagian dari readiness check.
- Konten dapat menggunakan fallback yang sah atau menunggu proses media selesai.

### Scenario 13 — Country or Market Reference Changes

Kondisi:
- Informasi negara, wilayah, atau market berubah.

Aturan:
- Jangan membuat duplicate country.
- Update geographic reference melalui domain pemilik.
- Historical market offering tetap dapat ditelusuri.
- Perubahan tidak boleh mengubah makna sumber historis.

### Scenario 14 — Event Consumer Is Temporarily Unavailable

Kondisi:
- Domain producer berhasil menyimpan data.
- Consumer tidak tersedia saat event dikirim.

Aturan:
- Event tetap tersimpan di outbox.
- Retry dilakukan sesuai kebijakan.
- Event tidak hilang.
- Consumer memeriksa idempotency sebelum menjalankan side effect.

---

# PART Q — CROSS-DOMAIN INTEGRITY TESTING

## 13.34. Integration & Data Integrity Testing

Seluruh aturan pada Section 13 harus diuji.

Unit testing saja tidak cukup karena banyak masalah muncul ketika beberapa domain digunakan secara bersamaan.

### A. Relationship Tests

Memastikan:
- Foreign key valid.
- Cardinality sesuai.
- Unique constraint bekerja.
- Composite ownership konsisten.
- Typed target constraints bekerja.
- Entity hierarchy tidak rusak.

### B. Authorization Tests

Memastikan:
- User tidak dapat mengakses data personal orang lain.
- Admin hanya dapat mengakses fungsi sesuai permission.
- Developer tidak otomatis mempunyai Administrator privilege.
- Entitlement tidak menggantikan role.
- Resource authorization berjalan pada backend.

### C. Lifecycle Tests

Memastikan:
- Archive tidak merusak data historis.
- Deletion mengikuti referential actions.
- Versioning mempertahankan versi sebelumnya.
- Snapshot tidak berubah karena update kanonis.
- User account lifecycle ditangani dengan konsisten.

### D. Transaction Tests

Memastikan:
- Operasi gagal melakukan rollback dengan benar.
- Partial update tidak meninggalkan hubungan rusak.
- Event outbox tersimpan bersama transaksi.
- Error consumer tidak menghapus event.

### E. Idempotency Tests

Memastikan:
- Retry tidak menghasilkan duplikasi.
- Background job aman diproses ulang.
- Notification dispatch tidak membuat pengiriman ganda yang tidak diinginkan.
- Domain event tidak memicu side effect dua kali.

### F. Data Quality Tests

Memastikan:
- Unit cocok dengan measurement dimension.
- Market context tidak tertukar.
- Source evidence dapat ditelusuri.
- Compatibility tidak menyimpulkan hasil yang tidak didukung.
- Content link tidak menunjuk target yang sudah tidak tersedia.

### G. Concurrency Tests

Memastikan:
- Update bersamaan tidak saling menimpa secara diam-diam.
- Version conflict dapat dikenali.
- Status transition tetap valid.
- Locking dan transaction bekerja sesuai kebutuhan.

---

## 13.35. Cross-Domain Test Scenario Matrix

| Test Scenario | Source Domain | Target Domain | Expected Result |
|---|---|---|---|
| Add vehicle to garage | Section 03 | Section 10 | Valid configuration linked |
| Add invalid configuration | Section 03 | Section 10 | Request rejected |
| Compare two vehicles | Section 03/04 | Section 09 | Correct vehicle/spec context |
| Update vehicle specification | Section 04 | Section 09 | Historical snapshot unchanged |
| Verify source evidence | Section 05 | Section 04 | Verification trace maintained |
| Delete referenced asset | Section 06 | Multiple domains | Restricted or lifecycle-managed |
| Link circuit to simulator | Section 07 | Section 09 | Correct circuit/layout reference |
| AI reads personal context | Section 10 | Section 08 | Ownership and permission checked |
| Save simulation | Section 09 | Section 10 | Correct session/result ownership |
| Create maintenance record | Section 10 | Section 11 | Garage ownership verified |
| Create modification build | Section 10 | Section 11 | Build linked to correct garage entry |
| Publish learning material | Section 11 | Section 12 | Review and publication rules satisfied |
| Bookmark content | Section 11/12 | Section 10 | Typed target reference valid |
| Resolve feedback | Section 12 | Section 10 | User inbox receives proper update |
| Update feature flag | Section 12 | All applicable modules | Backend access still enforced |
| Retry failed notification | Section 12 | Section 10 | No duplicate inbox item |
| Delete account | Section 02 | Personal domains | Lifecycle and retention applied |
| Archive vehicle record | Section 03 | Sections 09/10/11 | Historical references preserved |

### Testing Strategy

- Unit tests untuk aturan setiap domain.
- Integration tests untuk hubungan antar domain.
- Database constraint tests untuk foreign key dan uniqueness.
- API authorization tests untuk akses resource.
- Transaction tests untuk rollback.
- Event processing tests untuk retry dan idempotency.
- Regression tests untuk perubahan schema.
- Migration tests untuk perubahan struktur database.

---

# PART R — CONSOLIDATED RELATIONSHIP MATRIX

## 13.36. Global Cross-Domain Relationship Matrix

Tabel berikut menjadi ringkasan hubungan utama antar-section.

| Source | Target | Main Relationship | Integrity Focus |
|---|---|---|---|
| 02 Identity | 10 Workspace | User ownership | Resource authorization |
| 02 Identity | 08 AI | User/session access | Privacy |
| 02 Identity | 09 Simulator | User/session access | Ownership |
| 02 Identity | 11 Modification | User ownership | Build authorization |
| 02 Identity | 12 Administration | Admin permission | Least privilege |
| 03 Catalog | 04 Specifications | Vehicle configuration | Canonical identity |
| 03 Catalog | 05 Provenance | Catalog evidence | Source traceability |
| 03 Catalog | 06 Media | Vehicle attachments | Asset identity |
| 03 Catalog | 07 Explorer | Brand/facility geography | Geographic consistency |
| 03 Catalog | 09 Comparison | Vehicle selection | Context alignment |
| 03 Catalog | 09 Simulator | Vehicle selection | Input identity |
| 03 Catalog | 10 Workspace | Garage vehicle | Ownership |
| 03 Catalog | 11 Maintenance | Maintenance target | Vehicle specificity |
| 03 Catalog | 11 Modification | Compatibility target | Fitment validity |
| 03 Catalog | 11 Learning | Vehicle reference | Content relevance |
| 04 Specifications | 05 Provenance | Specification evidence | Verification |
| 04 Specifications | 06 3D Assets | Component mapping | Component identity |
| 04 Specifications | 08 AI | Technical context | Source grounding |
| 04 Specifications | 09 Comparison | Comparison values | Unit alignment |
| 04 Specifications | 09 Simulator | Input values | Reproducibility |
| 04 Specifications | 11 Maintenance | Technical requirement | Correct specification |
| 04 Specifications | 11 Modification | Technical impact | Measured vs estimated |
| 05 Provenance | 11 Maintenance | Maintenance evidence | Verified guidance |
| 05 Provenance | 11 Learning | Learning evidence | Source traceability |
| 06 Media | 08 AI | User/knowledge media | Asset privacy |
| 06 Media | 10 Workspace | Personal attachments | Ownership |
| 06 Media | 11 Content | Content media | Rights |
| 07 Explorer | 09 Simulator | Circuit/layout | Track consistency |
| 09 Simulator | 10 Workspace | Saved simulation | Session/result ownership |
| 11 Modification | 10 Workspace | Saved modification build | Garage ownership |
| 11 Learning | 10 Workspace | Learning progress/bookmark | User ownership |
| 11 Content | 12 Administration | Review and publishing | Controlled workflow |
| 12 Administration | All domains | Administrative references | Permission and audit |

Matriks tersebut menggambarkan hubungan bisnis. Implementasi aktual dapat menggunakan direct FK, junction table, application service, atau logical reference sesuai karakter relasinya.

---

## 13.37. Global Data Integrity Checklist

Checklist berikut dapat digunakan sebelum suatu fitur dianggap siap diintegrasikan.

### Entity & Ownership

- [ ] Setiap entity memiliki domain pemilik.
- [ ] Setiap primary key stabil dan tidak bergantung pada nama tampilan.
- [ ] Tidak terdapat master entity ganda.
- [ ] Hubungan antarentity memiliki tujuan yang jelas.
- [ ] Setiap personal resource memiliki ownership yang dapat diverifikasi.

### Referential Integrity

- [ ] Relasi utama menggunakan foreign key.
- [ ] Cardinality sudah ditentukan.
- [ ] Junction table memiliki unique constraint yang tepat.
- [ ] Conditional relationships memiliki check constraint.
- [ ] Logical references memiliki resolver dan validation.
- [ ] Referential actions sudah ditetapkan.

### Data Consistency

- [ ] Market, model year, generation, variant, dan configuration context dipertahankan.
- [ ] Satuan dan measurement definitions konsisten.
- [ ] Missing data mempunyai status yang benar.
- [ ] Source dan evidence dapat ditelusuri.
- [ ] Current data dipisahkan dari historical snapshot.
- [ ] Versioning tidak menimpa histori sebelumnya.

### Cross-Domain Operations

- [ ] Transaction boundary jelas.
- [ ] Rollback dapat berjalan.
- [ ] Cross-domain calls mengikuti interface domain.
- [ ] Event memiliki kontrak yang jelas jika digunakan.
- [ ] Retry dan idempotency diterapkan jika relevan.
- [ ] Consumer failure ditangani.

### Security & Lifecycle

- [ ] Authorization dijalankan pada backend.
- [ ] Resource ownership diperiksa.
- [ ] User privacy dilindungi.
- [ ] Archive dan deletion memiliki aturan.
- [ ] Audit tersedia untuk perubahan penting.
- [ ] Sensitive data tidak terekspos dalam log.

### Testing

- [ ] Unit tests tersedia.
- [ ] Integration tests tersedia.
- [ ] Database integrity tests tersedia.
- [ ] Authorization tests tersedia.
- [ ] Lifecycle tests tersedia.
- [ ] Regression tests tersedia.

---

## 13.38. Open Decisions & Future Considerations

Beberapa keputusan teknis masih perlu difinalisasi sebelum implementasi lintas domain.

| Area | Open Decision |
|---|---|
| Cross-Domain FK | Apakah semua domain menggunakan satu PostgreSQL database dan schema boundaries yang eksplisit sejak awal? |
| Database Schema Layout | Apakah tabel dipisahkan berdasarkan PostgreSQL schema atau package/domain saja? |
| Composite Constraints | Relasi ownership mana yang perlu composite foreign key? |
| Event Contract | Format dan versi domain event apa yang digunakan? |
| Transactional Outbox | Kapan outbox wajib digunakan dan untuk event apa saja? |
| Event Retention | Berapa lama event dan processing history dipertahankan? |
| Idempotency | Standar idempotency key untuk API, worker, dan notification dispatch |
| Cross-Domain Deletion | Kebijakan final deletion dan archive untuk setiap master entity |
| User Account Deletion | Kebijakan retensi dan anonymization personal data |
| Content Registry | Apakah dibutuhkan unified content identity untuk seluruh jenis konten? |
| Snapshot Retention | Berapa lama comparison, simulation, dan audit snapshots dipertahankan? |
| Concurrency | Entitas mana yang memerlukan optimistic locking? |
| Data Migration | Strategi migrasi ketika struktur canonical entity berubah |
| Quality Monitoring | Pemeriksaan integritas mana yang dijalankan otomatis secara terjadwal? |
| Relationship Auditing | Bagaimana broken logical references dideteksi dan diperbaiki? |
| Historical Data | Kebijakan mempertahankan data kendaraan dan market yang discontinued |

Keputusan tersebut dapat ditetapkan berdasarkan kebutuhan implementasi dan pengujian.

---

## 13.39. Final Cross-Domain Design Principles

Seluruh data model TORQMETRA wajib mengikuti prinsip berikut:

1. **One Source of Truth:** setiap data memiliki satu domain pemilik utama.
2. **Stable Identity:** entity menggunakan identifier internal yang stabil.
3. **Explicit Relationship:** setiap hubungan memiliki tujuan, cardinality, dan aturan yang jelas.
4. **Referential Integrity:** hubungan utama menggunakan foreign key atau mekanisme validasi yang sesuai.
5. **Typed Relationships:** jangan menggunakan polymorphic reference untuk relasi utama yang sebenarnya dapat dibuat bertipe.
6. **Ownership Integrity:** data personal harus memastikan pemilik dan akses yang benar.
7. **Canonical Separation:** data kendaraan standar tidak dicampur dengan data personal atau modifikasi.
8. **Context Preservation:** market, model year, variant, configuration, dan measurement context dipertahankan.
9. **Evidence Traceability:** informasi penting harus dapat ditelusuri ke sumber yang sesuai.
10. **Media Integrity:** file dan asset memiliki satu pengelolaan metadata serta lifecycle.
11. **Historical Preservation:** snapshot dan version tidak berubah secara diam-diam.
12. **Controlled Deletion:** data tidak boleh dihapus ketika masih memiliki ketergantungan yang harus dipertahankan.
13. **Domain Communication:** interaksi antardomain mengikuti kontrak dan batas tanggung jawab.
14. **Transaction Safety:** operasi yang saling bergantung harus memiliki transaction boundary.
15. **Reliable Events:** event dan background processing harus mempertimbangkan retry, deduplication, dan idempotency.
16. **Consistent Data States:** missing data, verification status, dan lifecycle status memiliki makna yang jelas.
17. **Backend Authorization:** akses data harus divalidasi di backend.
18. **Operational Observability:** kegagalan proses harus dapat ditelusuri.
19. **Continuous Validation:** integritas data harus diuji selama pengembangan dan operasi.
20. **Progressive Complexity:** sistem harus lengkap secara aturan, tetapi implementasinya tetap mengikuti kebutuhan dan prioritas.

**Hasil akhir:** Section 13 memastikan seluruh domain TORQMETRA dapat bekerja sebagai satu ekosistem tanpa kehilangan batas tanggung jawab. Setiap hubungan data, ownership, transaksi, perubahan, histori, dan lifecycle memiliki aturan yang jelas sehingga integrasi tidak hanya terlihat terhubung pada diagram, tetapi juga benar secara struktur dan perilaku sistem.

# SECTION 14 — DATABASE CONSTRAINTS, INDEXING & LIFECYCLE RULES

## 14.1. Tujuan dan Ruang Lingkup

Section 14 mendefinisikan aturan teknis dan operasional yang digunakan untuk memastikan seluruh struktur database TORQMETRA tetap konsisten, aman, efisien, dan mudah dikembangkan.

Section ini merupakan kelanjutan dari Section 13.

Jika Section 13 membahas hubungan dan integritas antardomain, Section 14 menerjemahkannya menjadi aturan implementasi database.

Cakupan pembahasannya meliputi:

1. Database Design Standards.
2. Naming Conventions.
3. Data Types & Column Standards.
4. Primary Key & Foreign Key Constraints.
5. Unique Constraints.
6. Check Constraints.
7. Referential Actions.
8. NULL & Default Value Rules.
9. Database Indexing Strategy.
10. Composite & Partial Indexing.
11. JSONB & Full-Text Indexing.
12. Query Performance & Optimization.
13. Pagination & Sorting.
14. Database Lifecycle Management.
15. Soft Delete, Archive & Hard Delete.
16. Data Retention & Anonymization.
17. Historical Data & Version Management.
18. Database Migration.
19. Data Seeding & Import.
20. Backup & Recovery.
21. Database Security.
22. Partitioning & Scalability.
23. Data Integrity Monitoring.
24. Database Testing & Validation.

### Tujuan utama

- Menetapkan standar pembuatan tabel dan kolom.
- Menghindari kesalahan tipe data.
- Menjaga hubungan antarrecord.
- Mencegah data duplikat.
- Memastikan nilai yang disimpan valid.
- Menentukan indeks yang dibutuhkan.
- Menghindari query yang tidak efisien.
- Menetapkan aturan lifecycle setiap jenis data.
- Memastikan perubahan schema dapat dikelola melalui migration.
- Menjaga data historis dan aktivitas pengguna.
- Menyediakan strategi backup dan recovery.
- Menjaga keamanan database.
- Menentukan kapan optimasi lanjutan diperlukan.

**Prinsip utama:** database harus mampu menjaga konsistensi meskipun terdapat kesalahan pada frontend, API, proses background, atau integrasi antardomain.

---

# PART A — DATABASE FOUNDATION & STANDARDS

## 14.2. Approved Database Technology

Baseline database TORQMETRA menggunakan:

| Area | Technology |
|---|---|
| Primary Relational Database | PostgreSQL |
| ORM / Database Layer | Drizzle ORM |
| Main Application Language | TypeScript |
| Database Schema | Relational Schema |
| Flexible Structured Data | JSONB |
| Primary Identifier | UUID |
| Database Migration | Version-controlled migrations |
| Media Binary Storage | SeaweedFS / object storage baseline |

PostgreSQL menjadi database utama untuk data yang mempunyai relasi dan membutuhkan konsistensi.

Drizzle ORM digunakan untuk membantu pemodelan tabel, relasi, query, dan pengelolaan schema melalui TypeScript.

### 14.2.1. Database Architecture Principles

1. Data utama yang memiliki hubungan jelas disimpan secara relasional.
2. Primary key menggunakan identifier internal yang stabil.
3. Foreign key digunakan untuk menjaga hubungan penting.
4. Database constraints menjadi lapisan perlindungan data.
5. JSONB digunakan untuk kebutuhan struktur fleksibel, bukan menggantikan seluruh relasi.
6. File binary tidak disimpan sebagai data besar di relational database.
7. Schema database harus mengikuti domain ownership.
8. Schema changes harus memiliki migration.
9. Query harus dapat diuji dan diukur.
10. Optimasi database dilakukan berdasarkan kebutuhan dan bukti performa.

### 14.2.2. Logical Domain Separation

Setiap domain harus memiliki batas tanggung jawab meskipun menggunakan satu PostgreSQL database pada baseline awal.

Contoh kelompok:

- Identity & Access.
- Automotive Catalog.
- Vehicle Specifications.
- Provenance & Verification.
- Media & Assets.
- Global Explorer.
- AI Intelligence.
- Comparison & Simulator.
- User Workspace.
- Maintenance & Modification.
- Administration & Operations.

Pemisahan dapat diwujudkan melalui package/domain boundaries pada aplikasi dan dapat menggunakan PostgreSQL schemas jika pendekatan tersebut ditetapkan.

**Catatan:** keputusan mengenai penggunaan physical PostgreSQL schema untuk setiap domain masih perlu diselaraskan dengan implementasi final. Logical domain separation tetap wajib walaupun semua tabel berada dalam satu schema database.

---

## 14.3. Global Naming Conventions

Seluruh schema database harus menggunakan aturan penamaan yang konsisten.

### 14.3.1. Table Naming

Gunakan:
- `snake_case`.
- Nama tabel plural.
- Nama yang menunjukkan entitas atau hubungan yang disimpan.
- Kata yang jelas dan tidak terlalu umum.

Contoh:

| Correct | Avoid |
|---|---|
| `users` | `User` |
| `vehicle_models` | `VehicleModel` |
| `vehicle_configurations` | `car_data` |
| `configuration_specification_values` | `spec_data` |
| `source_evidence` | `sources2` |
| `user_garage_entries` | `garage` |
| `modification_build_items` | `build_details` |

### 14.3.2. Column Naming

Gunakan:
- `snake_case`.
- Nama spesifik dan mudah dipahami.
- Akhiran `_id` untuk identifier foreign key.
- Akhiran `_at` untuk timestamp.
- Akhiran `_date` untuk tanggal kalender.
- Akhiran `_value` untuk nilai jika diperlukan.
- Akhiran `_unit_id` untuk referensi satuan.

Contoh:

```text
vehicle_configuration_id
created_at
updated_at
published_at
model_year
power_value
measurement_unit_id
```

Hindari nama ambigu seperti:

```text
value
data
type
status
info
reference
```

Nama tersebut boleh digunakan sebagai bagian dari nama yang lebih spesifik, tetapi sebaiknya tidak berdiri sendiri pada struktur yang kompleks.

### 14.3.3. Constraint Naming

Gunakan pola yang konsisten.

| Constraint | Naming Pattern | Example |
|---|---|---|
| Primary Key | `pk_<table>` | `pk_vehicle_models` |
| Foreign Key | `fk_<table>_<column>` | `fk_vehicle_models_brand_id` |
| Unique | `uq_<table>_<columns>` | `uq_users_email` |
| Check | `ck_<table>_<rule>` | `ck_modification_items_quantity` |
| Index | `idx_<table>_<columns>` | `idx_vehicle_models_brand_id` |

Nama harus tetap dapat dibaca tanpa terlalu panjang.

### 14.3.4. Avoid Reserved Keywords

Hindari menggunakan kata-kata yang berpotensi menjadi reserved keywords atau membuat query sulit dibaca.

Contoh yang lebih baik:

- `user_status` daripada `status` jika diperlukan konteks.
- `content_type` daripada `type` jika lebih spesifik.
- `order_number` daripada `order` jika mengacu pada nomor urutan.

### 14.3.5. Consistent Domain Terms

Terminologi harus mengikuti dictionary proyek.

Contoh:
- `vehicle_model` tidak boleh digunakan bergantian dengan `car_model` untuk entitas yang sama.
- `vehicle_configuration` tidak boleh disamakan dengan `vehicle_variant`.
- `manufacturer` berbeda dari `brand`.
- `market` berbeda dari `country`.
- `component` harus dibedakan antara factory component dan aftermarket component.

---

## 14.4. Common Column Standards

Tabel database memiliki kolom yang sesuai kebutuhan lifecycle-nya.

### 14.4.1. Standard Identity Columns

Untuk sebagian besar entity utama:

| Field | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `created_at` | TIMESTAMPTZ | Waktu pembuatan |
| `updated_at` | TIMESTAMPTZ | Waktu pembaruan |

Tidak semua tabel wajib mempunyai seluruh kolom tersebut.

Contohnya:
- Junction table sederhana dapat hanya memerlukan dua FK dan timestamp.
- Append-only event table tidak membutuhkan `updated_at`.
- Immutable revision record tidak boleh diperbarui setelah dibuat.

### 14.4.2. Audit Metadata Columns

Untuk entitas yang memerlukan jejak pembuat dan pengubah:

| Field | Type | Purpose |
|---|---|---|
| `created_by` | UUID | Pembuat record |
| `updated_by` | UUID | Pengubah terakhir |
| `created_at` | TIMESTAMPTZ | Waktu pembuatan |
| `updated_at` | TIMESTAMPTZ | Waktu pembaruan |

Ketentuan:
- `created_by` dapat nullable untuk proses sistem.
- `updated_by` dapat nullable apabila belum pernah diperbarui secara manual.
- Nilai actor harus mengacu pada identity yang valid apabila disimpan sebagai FK.
- Record historis harus mempertahankan informasi pembuat sesuai kebijakan retensi.

### 14.4.3. Soft Delete Columns

Jika suatu tabel membutuhkan soft deletion:

| Field | Type | Purpose |
|---|---|---|
| `deleted_at` | TIMESTAMPTZ | Waktu penghapusan logis |
| `deleted_by` | UUID | Actor penghapus |
| `deletion_reason` | TEXT | Alasan penghapusan |

Kolom ini tidak perlu ditambahkan ke semua tabel.

Gunakan hanya ketika soft deletion memang diperlukan oleh lifecycle domain.

### 14.4.4. Status Columns

Field status harus menggunakan pilihan nilai yang terdefinisi.

Contoh:

```text
draft
published
archived
deprecated
```

Aturan:
- Tidak menggunakan variasi ejaan untuk status yang sama.
- Tidak menyimpan status dalam free-text apabila status mengendalikan business logic.
- Status harus memiliki transition rules.
- Default status harus ditentukan berdasarkan kebutuhan domain.

---

## 14.5. Data Type Standards

Pemilihan tipe data harus mempertimbangkan ketepatan nilai, ukuran penyimpanan, query, dan kebutuhan domain.

### 14.5.1. Primary Identifiers

| Data | Recommended Type |
|---|---|
| Internal entity ID | UUID |
| Provider external ID | VARCHAR |
| Human-readable reference code | VARCHAR |
| Slug | VARCHAR |

Gunakan UUID untuk identitas internal.

Nomor referensi yang dapat dilihat pengguna, seperti feedback reference code, tidak perlu menjadi primary key.

### 14.5.2. Text Data

| Data | Recommended Type |
|---|---|
| Short name | VARCHAR |
| Slug | VARCHAR |
| Email | VARCHAR |
| URL | TEXT atau VARCHAR sesuai batas |
| Description | TEXT |
| Long content | TEXT |
| Error summary | TEXT dengan batas kebijakan |

Untuk input yang memiliki batas maksimum, panjangnya harus divalidasi pada API dan database jika merupakan aturan penting.

### 14.5.3. Integer & Decimal

| Data | Recommended Type |
|---|---|
| Count | INTEGER atau BIGINT |
| Small quantity | INTEGER |
| Model year | SMALLINT atau INTEGER |
| Currency amount | NUMERIC |
| Precise technical measurement | NUMERIC |
| Percentage | NUMERIC |
| Coordinates | NUMERIC atau DOUBLE PRECISION sesuai kebutuhan |

Untuk data teknis yang membutuhkan presisi, gunakan NUMERIC dengan precision dan scale yang ditentukan.

Floating-point hanya digunakan ketika karakteristik nilai dan metode perhitungannya memang sesuai.

Contoh:
- Odometer value.
- Engine displacement.
- Power output.
- Torque.
- Component weight.
- Cost estimation.

### 14.5.4. Financial Data

Nilai uang tidak boleh menggunakan floating-point sebagai representasi utama untuk nominal transaksi atau biaya yang membutuhkan ketepatan.

Contoh:

```text
total_cost NUMERIC(14,2)
currency_code CHAR(3)
```

Aturan:
- Currency harus ditentukan.
- Sistem tidak boleh mengasumsikan seluruh biaya menggunakan satu mata uang.
- Konversi nilai uang harus menyimpan konteks nilai tukar dan waktu apabila dibutuhkan.
- Estimated cost harus dibedakan dari actual cost.

### 14.5.5. Date & Time

Gunakan:

- `DATE` untuk tanggal kalender tanpa waktu.
- `TIMESTAMPTZ` untuk timestamp suatu peristiwa.
- `TIME` hanya untuk kebutuhan waktu tanpa tanggal yang memang relevan.

Contoh:

| Data | Type |
|---|---|
| Model year | SMALLINT |
| Vehicle production date | DATE jika diketahui |
| Installation date | DATE |
| Feedback submitted time | TIMESTAMPTZ |
| Simulation execution time | TIMESTAMPTZ |
| Notification dispatch time | TIMESTAMPTZ |
| Expiration time | TIMESTAMPTZ |

**Standar waktu:**
- Simpan timestamp secara konsisten dalam UTC melalui `TIMESTAMPTZ`.
- Gunakan timezone pengguna untuk tampilan.
- Timezone lokal harus dinyatakan ketika jadwal bergantung pada lokasi atau preferensi pengguna.
- Jangan menyimpan waktu lokal sebagai timestamp tanpa informasi timezone ketika konteksnya penting.

### 14.5.6. Boolean

Gunakan BOOLEAN untuk kondisi biner.

Contoh:
- `is_active`
- `is_verified`
- `is_primary`
- `is_skippable`

Jangan menggunakan string `"yes"` atau `"no"` untuk kondisi boolean.

### 14.5.7. JSONB

JSONB digunakan untuk:
- Flexible metadata.
- Configuration snapshot.
- Structured AI context.
- Validated feature flag rules.
- Variable simulation input.
- Content block configuration.

JSONB tidak digunakan untuk menggantikan:
- Relasi foreign key utama.
- Data identity.
- Data yang sering difilter dan diurutkan tanpa struktur.
- Nilai bisnis yang membutuhkan constraint kuat.
- Informasi yang mempunyai master entity tersendiri.

### 14.5.8. File & Binary

File binary besar tetap berada pada object storage.

Database menyimpan:
- Asset ID.
- File metadata.
- Storage key.
- File size.
- MIME type.
- Checksum.
- Version.
- Ownership.
- License.
- Availability status.

Jangan menyimpan seluruh video, gambar besar, atau model 3D sebagai bytea pada tabel utama kecuali terdapat kebutuhan khusus yang disetujui.

---

# PART B — DATABASE CONSTRAINTS

## 14.6. Primary Key Constraints

Setiap tabel yang merepresentasikan entity mandiri harus memiliki primary key.

Contoh:

```text
users.id
vehicle_models.id
vehicle_configurations.id
media_assets.id
source_evidence.id
simulation_sessions.id
modification_builds.id
feedback_cases.id
```

### Primary Key Rules

1. Satu tabel entity tidak boleh memiliki lebih dari satu primary key.
2. Primary key harus unik.
3. Primary key tidak boleh NULL.
4. Primary key tidak digunakan ulang.
5. Primary key tidak boleh berubah hanya karena nama atau atribut bisnis berubah.
6. Primary key tidak boleh menjadi informasi rahasia.
7. UUID tidak boleh digunakan sebagai satu-satunya pengaman akses resource.

### Junction Tables

Untuk tabel hubungan, dapat digunakan:

- UUID primary key + UNIQUE composite key.
- Composite primary key jika sesuai kebutuhan dan desain ORM.

Contoh:

`market_countries`

```text
market_id
country_id
```

Constraint:

```text
UNIQUE (market_id, country_id)
```

Dengan demikian, hubungan pasangan market-country tidak dapat tercatat dua kali.

---

## 14.7. Foreign Key Constraints

Foreign key menjaga agar suatu record tidak mengacu pada entity yang tidak ada.

Contoh:

```text
vehicle_models.brand_id
    REFERENCES brands.id

vehicle_generations.vehicle_model_id
    REFERENCES vehicle_models.id

vehicle_variants.vehicle_generation_id
    REFERENCES vehicle_generations.id

vehicle_configurations.vehicle_variant_id
    REFERENCES vehicle_variants.id
```

### Foreign Key Rules

- FK harus mengacu pada primary key atau unique key yang sesuai.
- Tipe data FK harus kompatibel dengan tipe data target.
- Relasi penting tidak boleh hanya disimpan sebagai teks identifier.
- Target harus berasal dari entity yang benar.
- Nullable FK hanya digunakan jika hubungan memang opsional.
- Referential action harus ditentukan.
- Index pada referencing column harus dipertimbangkan.

**Penting:** PostgreSQL tidak secara otomatis membuat index untuk seluruh referencing foreign key. Index tersebut harus dipertimbangkan berdasarkan kebutuhan query dan operasi update/delete.

### 14.7.1. Composite Foreign Keys

Composite foreign key digunakan ketika validitas hubungan memerlukan lebih dari satu kolom.

Contoh konseptual:

```text
user_garage_entries
    id
    user_id

user_maintenance_records
    user_id
    garage_entry_id
```

Selain memastikan garage entry ada, sistem perlu memastikan bahwa garage entry tersebut dimiliki oleh user yang sama.

Salah satu pendekatan adalah menyediakan composite unique key pada parent dan composite foreign key pada child.

```text
UNIQUE (id, user_id)
```

Kemudian:

```text
FOREIGN KEY (garage_entry_id, user_id)
REFERENCES user_garage_entries (id, user_id)
```

Pola yang sama dapat dipertimbangkan untuk:
- Modification build dan garage entry.
- Saved resources dan user ownership.
- Child records yang harus memiliki user owner yang sama.

Jika composite FK tidak digunakan, application service wajib melakukan pemeriksaan ownership yang setara.

---

## 14.8. Unique Constraints

Unique constraint digunakan untuk mencegah data duplikat.

Contoh penerapan:

| Table | Unique Key | Purpose |
|---|---|---|
| `users` | Account identifier sesuai kebijakan | Menghindari identitas ganda |
| `user_identities` | Provider + provider subject | Mencegah identity ganda |
| `roles` | Role key | Mencegah role key duplikat |
| `permissions` | Permission key | Mencegah permission duplikat |
| `markets` | Market code | Identitas market |
| `vehicle_model_aliases` | Alias key sesuai scope | Menghindari alias berulang |
| `media_asset_versions` | Asset ID + version number | Version unik |
| `source_document_versions` | Document ID + version number | Version unik |
| `learning_content_versions` | Content ID + version number | Version unik |
| `help_content_versions` | Content ID + version number | Version unik |
| `modification_build_revisions` | Build ID + revision number | Revision unik |
| `feedback_cases` | Reference code | Nomor tiket unik |
| `notification_templates` | Template key | Identitas template |
| `feature_flags` | Environment + flag key | Feature flag unik |
| `domain_event_outbox` | Event ID | Event unik |

### 14.8.1. Scope-Aware Uniqueness

Tidak seluruh nilai harus unik secara global.

Contoh:
- Slug dapat sama pada jenis konten berbeda jika sistem menetapkan namespace terpisah.
- Part number dapat digunakan oleh brand berbeda.
- Alias kendaraan dapat memiliki makna berbeda pada market berbeda.

Karena itu, unique constraint harus mempertimbangkan konteks yang tepat.

### 14.8.2. Partial Unique Constraints

Untuk record yang hanya boleh memiliki satu status aktif pada kondisi tertentu, dapat menggunakan partial unique index.

Contoh:

Satu konten hanya boleh memiliki satu versi yang ditetapkan sebagai current published version, jika desain versioning memakai penanda tersebut.

Aturan implementasi harus memastikan versi lama tetap dapat disimpan tanpa melanggar uniqueness.

---

## 14.9. Check Constraints

Check constraint memastikan nilai memenuhi aturan tertentu.

Contoh:

### A. Positive Values

Untuk nilai yang tidak boleh negatif:

```sql
CHECK (quantity > 0)
```

Contoh penggunaan:
- Quantity komponen.
- File size.
- Version number.
- Attempt number.

Tidak semua nilai numerik harus positif. Nilai delta atau offset dapat sah jika negatif.

### B. Valid Date Range

```sql
CHECK (
    model_year_to IS NULL
    OR model_year_from IS NULL
    OR model_year_to >= model_year_from
)
```

### C. Percentage Range

```sql
CHECK (
    confidence_level_value >= 0
    AND confidence_level_value <= 100
)
```

Gunakan hanya jika field tersebut memang didefinisikan sebagai persentase.

### D. Exactly One Target

Contoh untuk typed target relationships:

```sql
CHECK (
    num_nonnulls(
        vehicle_model_id,
        vehicle_generation_id,
        vehicle_variant_id,
        vehicle_configuration_id
    ) = 1
)
```

Aturan ini memastikan satu record hanya menunjuk satu target yang diizinkan.

### E. Optional Value with Status

Jika nilai boleh tidak tersedia:

- Nilai dapat NULL.
- Status harus menjelaskan alasan ketidaktersediaan.
- Aturan konsistensi antara nilai dan status perlu didefinisikan.

Contoh:

```text
value_status = unknown
value = NULL
```

Jangan membuat record yang berstatus `known` tetapi tidak memiliki nilai ketika nilai wajib tersedia.

### F. Financial Integrity

Contoh:

```sql
CHECK (total_cost >= 0)
```

Jika refund, adjustment, atau cost difference dapat bernilai negatif, aturan harus disesuaikan dengan definisi bisnisnya.

### G. Check Constraint Rules

- Constraint harus mewakili aturan yang dapat divalidasi pada satu row atau struktur yang didukung database.
- Jangan memaksakan complex cross-table business logic ke CHECK constraint.
- Cross-table validation menggunakan foreign key, unique constraint, trigger yang benar-benar dibutuhkan, atau application service.
- Semua constraint penting harus diuji.

---

## 14.10. NOT NULL & DEFAULT Constraints

### A. NOT NULL

Gunakan NOT NULL untuk field yang memang wajib ada.

Contoh:
- Primary key.
- Nama entity utama.
- Parent foreign key pada hubungan wajib.
- Status inti.
- Timestamps wajib pada record tertentu.

Jangan menjadikan seluruh field NOT NULL hanya untuk menghindari NULL.

### B. DEFAULT

Default value digunakan untuk nilai yang mempunyai asumsi bisnis yang jelas.

Contoh:
- `created_at` menggunakan waktu pembuatan.
- `is_active` dapat default TRUE pada entity tertentu.
- `attempt_number` dapat default 1.
- `status` dapat default `draft` pada content entity.

### C. Default Value Rules

- Default tidak boleh menutupi missing information.
- Default tidak boleh menggantikan input teknis yang wajib diketahui.
- Default harus mencerminkan aturan domain.
- Default status harus sesuai lifecycle.
- Default visibility untuk personal resources harus mengikuti privacy-by-default.
- Default market, currency, atau unit tidak boleh diisi berdasarkan asumsi tanpa konteks.

Contoh yang salah:

Mengisi engine displacement dengan `0` karena nilai belum diketahui.

Contoh yang benar:

```text
engine_displacement = NULL
value_status = unknown
```

---

## 14.11. ENUM & Reference Data Constraints

TORQMETRA memiliki banyak status dan kategori.

Namun, tidak semua kategori harus menjadi PostgreSQL ENUM.

### Gunakan ENUM ketika:

- Daftar nilai relatif stabil.
- Perubahan nilai jarang.
- Domain menggunakan pilihan yang sangat terkontrol.
- Nilai digunakan oleh banyak validasi.

Contoh:
- Status eksekusi simulasi.
- Jenis perhitungan.
- Status pengiriman tertentu.

### Gunakan Reference Table ketika:

- Data kategori dapat dikelola administrator.
- Kategori dapat bertambah.
- Kategori membutuhkan deskripsi.
- Kategori memiliki parent-child hierarchy.
- Kategori memiliki urutan tampilan.
- Kategori perlu localization.

Contoh:
- `maintenance_categories`
- `modification_categories`
- `learning_categories`
- `feedback_categories`

### Gunakan CHECK Constraint atau Validated Application Type ketika:

- Daftar nilai sederhana.
- Kebutuhan tidak memerlukan master entity.
- Perubahan nilai dapat dikendalikan melalui migration.

### ENUM Management Rules

- Jangan membuat ENUM untuk setiap field secara berlebihan.
- Jangan memakai free-text untuk status yang mengendalikan operasi penting.
- Perubahan ENUM harus menggunakan database migration.
- Nilai lama yang sudah digunakan tidak boleh dihapus tanpa migration dan pemeriksaan data.
- Status harus memiliki definisi yang konsisten.

---

# PART C — INDEXING STRATEGY

## 14.12. Indexing Fundamentals

Index digunakan agar database dapat menemukan data lebih cepat tanpa harus memeriksa seluruh row.

Namun, index juga mempunyai biaya:

- Menambah penggunaan storage.
- Memperlambat operasi INSERT.
- Menambah biaya UPDATE.
- Membutuhkan maintenance.
- Menambah kompleksitas schema.

Karena itu, index harus dibuat berdasarkan kebutuhan query.

### 14.12.1. Primary Index

Primary key secara otomatis menghasilkan unique index yang diperlukan database.

Jangan membuat index tambahan untuk primary key yang sama tanpa alasan khusus.

### 14.12.2. Foreign Key Index

Kolom foreign key perlu dievaluasi apakah membutuhkan index.

Contoh:
- `vehicle_models.brand_id`
- `vehicle_configurations.vehicle_variant_id`
- `user_garage_entries.user_id`
- `comparison_vehicles.comparison_id`
- `modification_build_items.build_id`

Index sangat berguna ketika:
- Child records sering dicari berdasarkan parent.
- Query menggunakan JOIN.
- Parent record perlu diperiksa untuk operasi delete/update.
- Relasi memiliki jumlah child besar.

### 14.12.3. Query-Driven Indexing

Setiap index harus memiliki tujuan query.

Contoh:
- Pencarian berdasarkan brand.
- Filter berdasarkan market.
- Daftar garage milik user.
- Recent simulation results.
- Pending content review.
- Active notifications.
- Published learning content.

Jangan membuat index hanya karena suatu kolom terlihat penting.

---

## 14.13. B-tree Index

B-tree merupakan pilihan awal untuk sebagian besar kebutuhan query relational.

Cocok untuk:
- Equality comparison.
- Range queries.
- Sorting.
- Join.
- Filtering.
- Lookup berdasarkan identifier atau status.

Contoh:

```sql
CREATE INDEX idx_vehicle_models_brand_id
ON vehicle_models (brand_id);
```

Contoh query:

```sql
SELECT *
FROM vehicle_models
WHERE brand_id = $1;
```

B-tree dapat menjadi baseline untuk:
- Foreign keys yang sering digunakan.
- Timestamp queries.
- Status filtering.
- Name lookup.
- Composite indexes.

---

## 14.14. Composite Index

Composite index memiliki lebih dari satu kolom.

Index ini berguna ketika query sering menggunakan kombinasi field yang sama.

Contoh:

```sql
CREATE INDEX idx_user_garage_user_created
ON user_garage_entries (user_id, created_at DESC);
```

Query yang sesuai:

```sql
SELECT *
FROM user_garage_entries
WHERE user_id = $1
ORDER BY created_at DESC;
```

### Composite Index Rules

1. Urutan kolom harus mempertimbangkan pola query.
2. Kolom dengan filtering equality umumnya ditempatkan sebelum kolom range atau sorting jika sesuai pola query.
3. Urutan field tidak boleh dipilih secara acak.
4. Index harus diuji menggunakan query plan.
5. Hindari membuat banyak composite indexes yang hanya berbeda sedikit tanpa alasan.
6. Periksa apakah index yang lebih umum sudah mencakup kebutuhan query.
7. Pertimbangkan ukuran index dan biaya write.

Contoh lainnya:

```sql
CREATE INDEX idx_feedback_status_priority
ON feedback_cases (case_status, priority, submitted_at DESC);
```

---

## 14.15. Partial Index

Partial index hanya menyimpan index untuk row yang memenuhi kondisi tertentu.

Contoh:
- Record aktif.
- Konten published.
- Notification belum dibaca.
- Feedback yang belum selesai.
- Job yang masih pending.

Contoh:

```sql
CREATE INDEX idx_active_user_notifications
ON user_notifications (user_id, created_at DESC)
WHERE is_read = FALSE;
```

Contoh:

```sql
CREATE INDEX idx_pending_feedback_cases
ON feedback_cases (priority, submitted_at)
WHERE case_status IN ('new', 'triaged', 'assigned', 'in_progress');
```

### Partial Index Rules

- Kondisi harus sesuai dengan query yang benar-benar digunakan.
- Perubahan status dapat memengaruhi keanggotaan row dalam index.
- Jangan membuat partial index untuk setiap kombinasi status.
- Pastikan query planner dapat menggunakan kondisi tersebut.

---

## 14.16. Unique Index

Unique index digunakan untuk menjaga uniqueness.

Contoh:

```sql
CREATE UNIQUE INDEX uq_feature_flags_environment_key
ON feature_flags (environment, flag_key);
```

Unique constraint biasanya lebih tepat untuk aturan uniqueness bisnis yang perlu didefinisikan sebagai constraint.

Unique partial index dapat digunakan untuk aturan uniqueness bersyarat.

Contoh:

```sql
CREATE UNIQUE INDEX uq_primary_vehicle_media
ON vehicle_media_attachments (
    target_type,
    target_id,
    media_role
)
WHERE is_primary = TRUE;
```

Contoh tersebut hanya valid apabila desain target dan scope attachment telah memastikan setiap target memiliki satu primary media untuk role tertentu.

---

## 14.17. GIN & JSONB Index

PostgreSQL mendukung GIN index untuk kebutuhan pencarian struktur seperti JSONB dan array.

Namun, JSONB tidak otomatis harus mempunyai index.

### Penggunaan yang sesuai

- Pencarian pada key metadata tertentu.
- Filter atribut yang disimpan sebagai JSONB.
- Query terhadap JSONB documents.
- Full-text search menggunakan tsvector.

Contoh:

```sql
CREATE INDEX idx_vehicle_asset_metadata
ON media_asset_files
USING GIN (metadata_jsonb);
```

Penggunaan index harus mempertimbangkan operator query yang digunakan.

Jika hanya satu atau dua key yang sering dicari, expression index pada key tersebut dapat lebih tepat daripada membuat GIN index untuk seluruh JSONB.

Contoh:

```sql
CREATE INDEX idx_asset_metadata_format
ON media_asset_files ((metadata_jsonb ->> 'format'));
```

### JSONB Index Rules

- Jangan mengindeks seluruh JSONB tanpa kebutuhan.
- Tentukan key yang benar-benar digunakan pada query.
- Jangan menaruh data utama yang membutuhkan FK ke dalam JSONB.
- Validasi struktur JSONB pada aplikasi dan bila perlu gunakan database constraints.
- Index GIN mempunyai biaya storage dan write yang perlu diperhitungkan.

---

## 14.18. Full-Text Search Index

TORQMETRA memiliki kebutuhan pencarian teks, seperti:
- Vehicle names.
- Brand names.
- Glossary.
- Learning content.
- Help Center.
- Editorial articles.
- Technical descriptions.

PostgreSQL full-text search dapat digunakan sebagai solusi awal jika kebutuhan pencarian sesuai.

Contoh konseptual:

```sql
CREATE INDEX idx_learning_contents_search
ON learning_contents
USING GIN (
    to_tsvector(
        'simple',
        coalesce(title, '') || ' ' || coalesce(summary, '')
    )
);
```

### Full-Text Search Rules

- Tentukan konfigurasi bahasa sesuai konten.
- Bahasa Indonesia dan Inggris dapat membutuhkan strategi tokenisasi yang berbeda.
- Pencarian nama kendaraan dapat memerlukan strategi exact/prefix/alias selain full-text search.
- Fuzzy matching dapat dievaluasi ketika ada kebutuhan pencarian typo.
- Jangan menjadikan full-text search sebagai pengganti relasi kendaraan.
- Dedicated search engine hanya dipertimbangkan jika PostgreSQL tidak lagi memenuhi kebutuhan.

---

## 14.19. BRIN & Large Append-Only Data

BRIN index dapat dipertimbangkan untuk tabel besar yang datanya memiliki keteraturan berdasarkan urutan fisik, biasanya terkait waktu.

Contoh kandidat:
- `simulation_telemetry_samples`
- `admin_audit_events`
- `platform_job_runs`
- `authentication_events`
- Event history yang bertambah terus-menerus

Contoh konseptual:

```sql
CREATE INDEX idx_audit_events_occurred_brin
ON admin_audit_events
USING BRIN (occurred_at);
```

Penggunaan BRIN tidak otomatis menjadi standar untuk semua tabel waktu.

Evaluasi berdasarkan:
- Volume record.
- Physical ordering.
- Query pattern.
- Selectivity.
- Storage overhead.
- Perbandingan query plan.

B-tree dapat tetap lebih sesuai jika query memerlukan lookup dengan selektivitas tinggi.

---

# PART D — INDEXING PLAN PER DOMAIN

## 14.20. Identity & Access Indexing

### Core Tables

| Table | Index | Purpose |
|---|---|---|
| `users` | UNIQUE pada identifier sesuai model akun | User lookup |
| `user_identities` | UNIQUE `(provider, provider_subject)` | Identity uniqueness |
| `user_identities` | `(user_id)` | User identity lookup |
| `user_sessions` | `(user_id, expires_at)` | Session management |
| `user_sessions` | UNIQUE pada token hash | Session token lookup |
| `identity_challenges` | `(user_id, expires_at)` | Challenge validation |
| `user_roles` | UNIQUE `(user_id, role_id)` | Role assignment |
| `role_permissions` | UNIQUE `(role_id, permission_id)` | Permission assignment |
| `user_plan_assignments` | `(user_id, assignment_status)` | Access assignment lookup |
| `entitlement_usage` | `(user_id, entitlement_id, period_start)` | Usage tracking |
| `authentication_events` | `(user_id, occurred_at DESC)` | Security history |
| `access_audit_events` | `(actor_user_id, occurred_at DESC)` | Access audit |

### Special Considerations

- Password hash tidak dicari menggunakan index umum.
- Session token disimpan dalam bentuk hash sesuai desain Section 02.
- Email uniqueness mengikuti account identity policy.
- User status perlu diindeks jika digunakan secara luas pada administrasi.
- Event history perlu strategi retensi agar tidak tumbuh tanpa batas.

---

## 14.21. Automotive Catalog Indexing

| Table | Index | Purpose |
|---|---|---|
| `manufacturers` | `(name)` sesuai kebutuhan | Manufacturer lookup |
| `brands` | `(name)` sesuai kebutuhan | Brand lookup |
| `manufacturer_brand_relationships` | `(manufacturer_id, brand_id)` | Relationship lookup |
| `vehicle_models` | `(brand_id, name)` | Model lookup |
| `vehicle_generations` | `(vehicle_model_id, generation_code)` | Generation lookup |
| `vehicle_variants` | `(vehicle_generation_id, name)` | Variant lookup |
| `vehicle_configurations` | `(vehicle_variant_id)` | Configuration lookup |
| `markets` | UNIQUE `(market_code)` | Market identity |
| `market_countries` | UNIQUE `(market_id, country_id)` | Market-country uniqueness |
| `vehicle_market_offerings` | `(market_id, vehicle_configuration_id)` | Market offering |
| `vehicle_model_aliases` | Index sesuai alias scope | Alias discovery |
| `vehicle_configuration_aliases` | Index sesuai alias scope | Configuration lookup |

### Catalog Index Rules

- Model search harus mempertimbangkan brand.
- Variant lookup harus mempertimbangkan generation.
- Alias harus mempertahankan konteks dan target identity.
- Historical entities tidak boleh hilang dari lookup historis.
- Search field dan display name tidak otomatis menjadi unique global.

---

## 14.22. Vehicle Specifications Indexing

| Table | Index | Purpose |
|---|---|---|
| `specification_definitions` | UNIQUE pada key | Specification lookup |
| `configuration_specification_values` | `(vehicle_configuration_id, specification_definition_id)` | Configuration specification |
| `configuration_components` | `(vehicle_configuration_id, component_type)` | Component lookup |
| `component_specification_values` | `(configuration_component_id, specification_definition_id)` | Component specifications |
| `configuration_powertrain_systems` | `(vehicle_configuration_id)` | Powertrain lookup |
| `configuration_drivetrains` | `(vehicle_configuration_id)` | Drivetrain lookup |
| `transmission_gear_ratios` | `(component_id, gear_number)` | Gear ratio lookup |
| `vehicle_performance_measurements` | `(vehicle_configuration_id, measurement_type)` | Performance lookup |
| `configuration_features` | `(vehicle_configuration_id, feature_id)` | Feature lookup |

Unique constraints harus diterapkan sesuai aturan bahwa satu definisi spesifikasi tidak boleh mempunyai duplikasi nilai untuk kombinasi konteks yang sama, kecuali sistem memang menyimpan beberapa hasil dengan metode atau sumber berbeda.

---

## 14.23. Provenance & Verification Indexing

| Table | Index | Purpose |
|---|---|---|
| `data_sources` | `(source_category_id, reliability_status)` | Source filtering |
| `source_documents` | `(source_id, document_status)` | Document lookup |
| `source_document_versions` | `(source_document_id, version_number)` | Version lookup |
| `source_evidence` | `(source_document_version_id)` | Evidence lookup |
| `data_verification_records` | `(verification_status, reviewed_at)` | Verification queue |
| `data_review_tasks` | `(task_status, assigned_reviewer_id)` | Review work queue |
| `data_conflicts` | `(conflict_status, created_at)` | Conflict lookup |
| `data_quality_issues` | `(issue_status, severity)` | Data quality monitoring |
| `catalog_evidence_links` | `(target_id)` sesuai typed target | Catalog evidence |
| `specification_evidence_links` | `(specification_value_id)` | Specification evidence |

Source URL dan source name dapat memerlukan strategi pencarian tersendiri.

Index tidak otomatis menggantikan pengecekan freshness atau validasi source status.

---

## 14.24. Media & 3D Asset Indexing

| Table | Index | Purpose |
|---|---|---|
| `media_assets` | `(category, purpose, asset_status)` | Asset filtering |
| `media_asset_versions` | UNIQUE `(media_asset_id, version_number)` | Version uniqueness |
| `media_asset_files` | UNIQUE `(storage_provider, container, object_key)` | Storage object identity |
| `media_asset_files` | `(asset_version_id, file_role)` | File role lookup |
| `vehicle_media_attachments` | `(target_type, target_id, display_order)` | Vehicle gallery |
| `asset_rights_records` | `(media_asset_id, rights_status)` | Rights review |
| `vehicle_3d_asset_profiles` | `(vehicle_configuration_id, viewer_status)` | 3D profile lookup |
| `vehicle_3d_component_mappings` | `(vehicle_3d_asset_profile_id)` | Component mappings |
| `external_media_references` | `(provider, external_provider_id)` | External video lookup |

Storage key harus mempunyai uniqueness sesuai provider dan container context.

Object storage availability tidak boleh dianggap hanya dari keberadaan database record.

---

## 14.25. Global Explorer Indexing

| Table | Index | Purpose |
|---|---|---|
| `countries` | UNIQUE `(country_code)` | Country lookup |
| `regions` | `(country_id)` | Region lookup |
| `automotive_facilities` | `(country_id, facility_type)` | Facility filtering |
| `racing_circuits` | `(country_id, circuit_status)` | Circuit lookup |
| `circuit_layouts` | `(racing_circuit_id, layout_status)` | Layout lookup |
| `brand_geographic_relationships` | `(brand_id, relationship_type)` | Brand geography |
| `manufacturer_geographic_relationships` | `(manufacturer_id, relationship_type)` | Manufacturer geography |
| Geographic evidence links | Typed target indexes | Source lookup |

Spatial/geospatial indexing baru ditambahkan apabila kebutuhan query spasial benar-benar diperlukan.

PostGIS tidak otomatis menjadi kewajiban hanya karena TORQMETRA memiliki map atau globe visualization.

---

## 14.26. AI Intelligence Indexing

Index harus mempertimbangkan aktivitas conversation dan retrieval.

| Table | Index | Purpose |
|---|---|---|
| AI conversation entity | `(user_id, updated_at DESC)` | Conversation list |
| AI messages | `(conversation_id, created_at)` | Message history |
| AI requests | `(request_status, created_at)` | Request tracking |
| AI knowledge records | `(knowledge_type, status)` | Knowledge discovery |
| AI retrieval references | `(request_id)` | Context traceability |
| AI source references | `(source_evidence_id)` | Source reference |
| AI asset inputs | `(request_id, media_asset_id)` | Image input lookup |

### Additional Considerations

- Conversation history dapat tumbuh cepat.
- Message retrieval sebaiknya dipagination.
- Large message payload tidak boleh dimasukkan ke index tanpa kebutuhan.
- Embedding atau vector retrieval hanya menggunakan pendekatan yang telah disetujui untuk AI architecture.
- Full-text dan vector search harus dievaluasi berdasarkan kualitas retrieval dan kebutuhan aktual.

---

## 14.27. Comparison & Simulator Indexing

| Table | Index | Purpose |
|---|---|---|
| `vehicle_comparisons` | `(user_id, created_at DESC)` | User comparison history |
| `comparison_vehicles` | `(comparison_id, display_order)` | Selected vehicles |
| `comparison_result_snapshots` | `(comparison_id, created_at DESC)` | Snapshot retrieval |
| `simulation_sessions` | `(created_by_user_id, created_at DESC)` | Session history |
| `simulation_session_participants` | `(simulation_session_id)` | Participant lookup |
| `simulation_vehicle_input_snapshots` | `(participant_id)` | Input snapshot |
| `simulation_jobs` | `(job_status, created_at)` | Pending job monitoring |
| `simulation_execution_runs` | `(simulation_session_id, created_at)` | Execution history |
| `simulation_results` | `(execution_run_id)` | Result lookup |
| `simulation_telemetry_samples` | `(execution_run_id, sample_timestamp)` | Telemetry retrieval |
| `simulation_replays` | `(execution_run_id)` | Replay lookup |
| `user_saved_simulations` | `(user_id, created_at DESC)` | Saved simulation |

### Telemetry Indexing

Telemetry dapat memiliki volume jauh lebih besar daripada tabel transaksi biasa.

Strategi awal:
- Index berdasarkan execution run.
- Index berdasarkan participant jika query membutuhkannya.
- Urutan sample timestamp.
- Pagination berdasarkan time/window.
- Batasi payload yang dimuat bersamaan.

Partitioning dapat dievaluasi jika volume data meningkat.

---

## 14.28. User Workspace Indexing

| Table | Index | Purpose |
|---|---|---|
| `user_garage_entries` | `(user_id, created_at DESC)` | Garage list |
| `user_collections` | `(user_id, created_at DESC)` | Collection lookup |
| `user_collection_vehicle_items` | `(collection_id, display_order)` | Collection items |
| `user_saved_vehicles` | UNIQUE `(user_id, vehicle_configuration_id)` | Saved vehicle uniqueness |
| `user_content_bookmarks` | Index berdasarkan user dan typed target | Bookmark lookup |
| `user_vehicle_notes` | `(user_id, garage_entry_id)` | Personal notes |
| `user_saved_comparisons` | `(user_id, created_at DESC)` | Saved comparisons |
| `user_saved_simulations` | `(user_id, created_at DESC)` | Saved simulations |
| `user_learning_progress` | `(user_id, learning_content_id)` | Learning progress |
| `user_activity_events` | `(user_id, occurred_at DESC)` | User activity history |
| `user_notifications` | `(user_id, created_at DESC)` | Notification inbox |
| `user_notifications` | Partial index pada unread records | Unread notifications |

Index harus mempertimbangkan kebutuhan private ownership dan filtering.

Jangan membuat index yang memungkinkan query mengakses seluruh data pengguna tanpa batas.

---

## 14.29. Maintenance, Modification, Learning & Content Indexing

### Maintenance

| Table | Index | Purpose |
|---|---|---|
| `maintenance_tasks` | `(category_id, name)` | Task lookup |
| `vehicle_maintenance_programs` | `(vehicle_configuration_id, market_id)` | Program lookup |
| `maintenance_schedule_items` | `(maintenance_program_id, maintenance_task_id)` | Schedule lookup |
| `user_maintenance_records` | `(user_id, performed_at DESC)` | Personal history |
| `user_maintenance_records` | `(garage_entry_id, performed_at DESC)` | Vehicle maintenance history |
| `user_maintenance_reminders` | `(user_id, reminder_status, due_at)` | Reminder lookup |

### Modification

| Table | Index | Purpose |
|---|---|---|
| `aftermarket_components` | `(brand_id, category_id)` | Component filtering |
| `component_compatibility_rules` | `(component_id, verification_status)` | Compatibility lookup |
| `component_compatibility_targets` | Index pada typed vehicle target | Vehicle fitment lookup |
| `modification_builds` | `(user_id, updated_at DESC)` | Build list |
| `modification_build_items` | `(build_id, installation_status)` | Build items |
| `modification_build_revisions` | `(build_id, revision_number)` | Revision history |

### Learning & Content

| Table | Index | Purpose |
|---|---|---|
| `learning_categories` | `(parent_category_id, display_order)` | Category navigation |
| `learning_contents` | `(category_id, status, difficulty_level)` | Content filtering |
| `learning_content_versions` | UNIQUE `(learning_content_id, version_number)` | Version history |
| `learning_path_items` | UNIQUE `(learning_path_id, sequence_number)` | Learning sequence |
| `automotive_terms` | `(language_code, term)` | Glossary lookup |
| `editorial_contents` | `(category_id, status, published_at DESC)` | Editorial listing |
| `help_contents` | `(category_id, content_status, content_type)` | Help Center listing |

---

## 14.30. Administration & Operations Indexing

| Table | Index | Purpose |
|---|---|---|
| `admin_content_review_tasks` | `(review_status, assigned_reviewer_id, due_at)` | Review queue |
| `feedback_cases` | UNIQUE `(reference_code)` | Ticket lookup |
| `feedback_cases` | `(case_status, priority, submitted_at DESC)` | Feedback dashboard |
| `feedback_case_messages` | `(feedback_case_id, created_at)` | Case conversations |
| `notification_dispatches` | `(dispatch_status, scheduled_at)` | Dispatch monitoring |
| `notification_delivery_attempts` | `(dispatch_id, delivery_status)` | Delivery status |
| `platform_settings` | UNIQUE `(environment, setting_key)` | Configuration lookup |
| `feature_flags` | UNIQUE `(environment, flag_key)` | Feature flag lookup |
| `admin_audit_events` | `(actor_user_id, occurred_at DESC)` | Actor history |
| `admin_audit_events` | `(resource_domain, resource_type, resource_id)` | Resource audit |
| `governance_findings` | `(finding_status, severity)` | Governance dashboard |
| `platform_job_runs` | `(job_status, started_at DESC)` | Job monitoring |
| `platform_incidents` | `(incident_status, severity, started_at DESC)` | Incident dashboard |
| `domain_event_outbox` | `(event_status, occurred_at)` | Event delivery |

### Retention Consideration

Tabel audit, delivery attempts, event history, dan job runs harus memperhatikan pertumbuhan ukuran data.

Indexing tidak cukup tanpa retention, archival, atau partitioning strategy jika volume berkembang.

---

# PART E — QUERY PERFORMANCE & OPTIMIZATION

## 14.31. Query Design Standards

Query harus ditulis dengan mempertimbangkan jumlah data, relasi, dan kebutuhan hasil.

### A. Avoid Unnecessary SELECT *

Ambil field yang memang diperlukan.

Contoh:

```sql
SELECT
    id,
    name,
    brand_id
FROM vehicle_models
WHERE brand_id = $1;
```

Hindari mengambil seluruh kolom apabila halaman hanya membutuhkan beberapa field.

### B. Avoid N+1 Queries

Jangan mengambil relasi satu per satu pada loop apabila dapat dilakukan melalui join atau batch query.

Contoh:
- Memuat garage entries.
- Kemudian mengambil vehicle configurations satu per satu.
- Kemudian mengambil brand satu per satu.

Gunakan query yang dirancang untuk mengurangi round-trip database.

### C. Use Pagination

Daftar besar harus memiliki pagination atau mekanisme loading bertahap.

Contoh:
- Vehicle catalog.
- Brand directory.
- User list.
- Feedback tickets.
- Learning content.
- Audit events.
- Simulation history.

### D. Avoid Expensive Unbounded Queries

Query tanpa batas terhadap tabel besar harus dihindari.

Contoh:

```sql
SELECT *
FROM admin_audit_events;
```

Sediakan:
- Pagination.
- Filter tanggal.
- Filter actor.
- Filter resource.
- Batas maksimum data per request.

### E. Join Only Required Data

Jangan selalu menggabungkan seluruh relasi hanya untuk mengambil satu informasi.

Query harus sesuai kebutuhan endpoint.

### F. Avoid Repeated Database Calls

Data referensi yang stabil dapat menggunakan cache jika pengukuran menunjukkan manfaat.

Cache tidak boleh menjadi sumber kebenaran untuk data yang membutuhkan konsistensi langsung.

---

## 14.32. Pagination Strategy

TORQMETRA dapat menggunakan dua pendekatan pagination.

### Offset Pagination

Contoh:

```sql
SELECT *
FROM vehicle_models
ORDER BY created_at DESC
LIMIT 20 OFFSET 40;
```

Cocok untuk:
- Daftar berukuran kecil atau menengah.
- Kebutuhan berpindah halaman tertentu.
- Administrative table yang sederhana.

Keterbatasan:
- OFFSET besar dapat semakin mahal.
- Perubahan data saat pagination berlangsung dapat menyebabkan record terlewat atau muncul berulang.

### Cursor Pagination

Contoh konseptual:

```sql
SELECT *
FROM user_activity_events
WHERE user_id = $1
  AND occurred_at < $2
ORDER BY occurred_at DESC, id DESC
LIMIT 20;
```

Cocok untuk:
- Activity history.
- Notifications.
- Large audit logs.
- Simulation history.
- Infinite scrolling.

Cursor harus menggunakan ordering yang stabil.

Jika dua record memiliki timestamp sama, tambahkan identifier sebagai tie-breaker.

### Pagination Rules

- Setiap endpoint list harus memiliki batas pagination.
- Default page size harus ditentukan.
- Maximum page size harus ditetapkan.
- Sorting field harus melalui allowlist.
- Cursor harus divalidasi.
- Pagination harus mempertahankan authorization filter.
- Jangan menghapus batas akses hanya karena menggunakan cursor.

---

## 14.33. Sorting & Filtering Standards

Sorting dan filtering harus menggunakan field yang diizinkan.

Contoh:

Vehicle catalog:
- Brand.
- Model year.
- Body style.
- Powertrain.
- Market.
- Display name.

Maintenance history:
- Performed date.
- Cost.
- Odometer.

Feedback:
- Priority.
- Status.
- Submitted date.
- Assigned administrator.

### Rules

- Filter field harus diketahui API.
- Sorting field tidak boleh berasal dari input SQL bebas.
- Sort direction hanya ASC atau DESC.
- Filter harus mempertahankan domain authorization.
- Kombinasi filter harus mempertimbangkan query plan.
- Filter yang jarang digunakan tidak otomatis membutuhkan index sendiri.

---

## 14.34. Query Performance Evaluation

Sebelum menambahkan index atau mengubah query, periksa performanya.

Metode evaluasi:

- `EXPLAIN`
- `EXPLAIN ANALYZE`
- Execution time.
- Rows scanned.
- Rows returned.
- Join strategy.
- Index usage.
- Sort operations.
- Temporary disk usage jika relevan.

### Query Performance Rules

1. Jangan langsung menambah index karena query terlihat lambat.
2. Periksa query plan terlebih dahulu.
3. Periksa jumlah row yang benar-benar dibutuhkan.
4. Periksa apakah filtering terlalu luas.
5. Periksa apakah JOIN menyebabkan row multiplication.
6. Periksa apakah query memuat kolom besar tanpa kebutuhan.
7. Periksa apakah pagination diterapkan.
8. Periksa apakah statistik database sudah mutakhir.
9. Ukur kembali setelah perubahan.

Index yang terlihat digunakan belum tentu selalu memberikan hasil lebih cepat untuk semua kondisi.

---

# PART F — DATA LIFECYCLE RULES

## 14.35. Global Data Lifecycle Model

Seluruh data TORQMETRA harus memiliki lifecycle yang jelas.

Lifecycle tidak harus identik antarentitas.

Contoh lifecycle umum:

```text
Created
   |
   v
Active
   |
   +------> Updated
   |           |
   |           v
   |         Active
   |
   v
Inactive / Deprecated
   |
   v
Archived
   |
   v
Deleted (when permitted)
```

Data personal, konten, media, audit, dan transaksi dapat memiliki lifecycle berbeda.

### Lifecycle Categories

| Category | Description |
|---|---|
| Active | Data digunakan secara normal |
| Inactive | Data tidak digunakan saat ini |
| Deprecated | Data tidak direkomendasikan untuk penggunaan baru |
| Archived | Data dipertahankan untuk referensi/histori |
| Soft Deleted | Data secara logis tidak aktif atau dihapus |
| Hard Deleted | Data benar-benar dihapus dari penyimpanan aktif |
| Anonymized | Identitas personal dihilangkan atau diputus dari record |

### Lifecycle Rules

- Status harus mengikuti domain pemilik.
- Archive bukan penghapusan permanen.
- Soft delete bukan pengganti archive jika keduanya mempunyai makna berbeda.
- Hard delete memerlukan validasi dependensi.
- Data historis harus mengikuti kebijakan retention.
- Data sensitif harus mengikuti kebijakan privasi dan keamanan.

---

## 14.36. Lifecycle by Data Domain

| Data Domain | Normal Lifecycle | Deletion Strategy |
|---|---|---|
| User Identity | Active, suspended, disabled, deleted | Account lifecycle policy |
| Vehicle Catalog | Draft, published, deprecated, archived | Preserve historical identity |
| Specifications | Active, revised, deprecated | Revision history |
| Source Evidence | Active, disputed, outdated, archived | Preserve evidence history |
| Media Assets | Uploading, processing, available, archived | Rights and dependency validation |
| Geographic Data | Active, inactive, historical | Archive historical records |
| AI Requests | Created, processing, completed, failed | Retention-based deletion |
| Comparison Results | Created, available, archived | Preserve required snapshots |
| Simulation Results | Queued, running, completed, failed | History and retention policy |
| User Workspace | Active, updated, deleted | User privacy lifecycle |
| Maintenance Records | Active, completed, archived | Preserve personal history according to policy |
| Modification Builds | Draft, planned, completed, archived | Ownership-based lifecycle |
| Learning Content | Draft, published, revised, archived | Version preservation |
| Editorial Content | Draft, published, archived | Version preservation |
| Feedback | New, assigned, resolved, closed | Case and contact retention |
| Notifications | Unread, read, expired | Inbox retention |
| Administrative Audit | Appended, retained, archived | Restricted deletion |
| Operational Logs | Generated, retained, expired | Log retention policy |

Setiap domain dapat menggunakan status tambahan jika diperlukan.

---

## 14.37. Soft Delete Standards

Soft delete digunakan untuk record yang perlu dihilangkan dari penggunaan normal tetapi mungkin dibutuhkan kembali atau perlu dipertahankan sementara.

Contoh:
- User-created collections.
- User notes.
- Saved items.
- Personal workspace records.
- Draft content yang belum dipublikasikan.

### Standard Columns

```text
deleted_at
deleted_by
deletion_reason
```

### Soft Delete Rules

- Query normal harus mengecualikan record yang sudah dihapus secara logis.
- Administrative access dapat melihat record sesuai permission.
- Restore hanya boleh dilakukan jika lifecycle mengizinkan.
- Unique constraints harus mempertimbangkan record aktif dan yang telah dihapus.
- Foreign key tetap berfungsi ketika row di-soft-delete.
- Soft delete tidak menghapus file binary secara otomatis.
- Soft delete tidak otomatis menghilangkan data dari backup.

### Unique Constraint with Soft Delete

Jika satu user hanya boleh memiliki satu collection aktif dengan nama tertentu, gunakan partial unique constraint apabila kebijakan mengizinkan nama yang sama setelah collection lama dihapus.

Contoh konseptual:

```sql
CREATE UNIQUE INDEX uq_active_user_collection_name
ON user_collections (user_id, name)
WHERE deleted_at IS NULL;
```

### Important

Tidak seluruh data harus menggunakan soft delete.

Contoh:
- Audit events menggunakan append-only lifecycle.
- Simulation execution run dapat menggunakan status final dan retention.
- Vehicle catalog lebih tepat menggunakan archive atau deprecation.
- User session dapat dicabut dan dibersihkan sesuai aturan keamanan.

---

## 14.38. Hard Delete & Referential Dependency Checks

Hard delete merupakan penghapusan permanen terhadap record dari database aktif.

Tindakan ini harus diperlakukan sebagai operasi yang memiliki dampak luas.

### Sebelum Hard Delete

Sistem harus memeriksa:

1. Apakah record masih memiliki child records?
2. Apakah record masih digunakan domain lain?
3. Apakah record digunakan oleh historical snapshots?
4. Apakah terdapat legal atau security retention requirement?
5. Apakah binary files atau object storage terkait?
6. Apakah deletion harus menghasilkan audit event?
7. Apakah deletion memerlukan anonymization?
8. Apakah pengguna mempunyai hak untuk menghapus data tersebut?

### Hard Delete Rules

- Jangan melakukan hard delete terhadap canonical vehicle identity yang masih mempunyai dependensi.
- Jangan menghapus source evidence yang masih mendukung record aktif atau historis.
- Jangan menghapus media asset sebelum memeriksa semua attachment.
- Jangan menghapus simulation result hanya karena user menghapus saved reference.
- Jangan menghapus notification delivery history secara sembarangan.
- Hard delete user data mengikuti kebijakan account lifecycle dan retention.
- Audit log mengikuti retention dan security policy yang terpisah.

---

## 14.39. Data Retention Policy

Setiap jenis data harus mempunyai kebijakan retensi.

Retensi tidak boleh disamakan untuk seluruh database.

### Retention Matrix

| Data Category | Retention Consideration | Primary Owner |
|---|---|---|
| Account identity | Account lifecycle, legal/security requirements | Section 02 |
| Session records | Expiry, revocation, security investigation | Section 02 |
| Authentication events | Security monitoring and investigation | Section 02 |
| Vehicle catalog | Historical relevance and canonical integrity | Section 03 |
| Specifications | Revision and historical accuracy | Section 04 |
| Source evidence | Verification and historical traceability | Section 05 |
| Media files | Rights, ownership, retention, and dependencies | Section 06 |
| AI conversations | User privacy and retention consent/policy | Section 08 |
| AI uploaded images | Explicit retention and privacy rules | Section 06/08 |
| Comparison snapshots | User history and reproducibility | Section 09 |
| Simulation telemetry | Reproducibility and storage capacity | Section 09 |
| Personal garage | User account lifecycle | Section 10 |
| Maintenance history | User privacy and historical usefulness | Section 11 |
| Modification builds | User ownership and history | Section 11 |
| Learning progress | User privacy and content revision policy | Section 10 |
| Feedback contacts | Support resolution and privacy policy | Section 12 |
| Feedback cases | Support and issue traceability | Section 12 |
| Notification inbox | User preferences and notification utility | Section 10 |
| Delivery attempts | Troubleshooting and delivery audit | Section 12 |
| Administrative audit | Security and accountability | Section 12 |
| Background job history | Operational troubleshooting | Section 12 |
| Application logs | Security, observability, and log retention | Infrastructure |

### Retention Rules

- Retention duration ditentukan berdasarkan kebutuhan dan kebijakan terkait.
- Expired data harus diproses melalui lifecycle job.
- Data yang sedang digunakan untuk investigasi dapat memiliki retention exception yang sah.
- Data personal tidak boleh disimpan tanpa batas hanya karena storage tersedia.
- Data yang diperlukan untuk menjaga integritas historis harus dipertahankan secara proporsional.
- Retention policy harus terdokumentasi dan dapat diuji.
- Backup retention harus dibedakan dari operational database retention.

Nilai durasi setiap kategori masih menjadi Open Decision hingga kebijakan privacy dan operations disetujui.

---

## 14.40. Personal Data Anonymization

Anonymization digunakan ketika data historis perlu dipertahankan tetapi identitas personal tidak lagi diperlukan atau harus dihilangkan sesuai kebijakan.

Contoh:
- Feedback statistics.
- Aggregated usage.
- Historical report.
- Operational metrics.

### Anonymization Rules

- Hapus atau putuskan identifier personal yang tidak lagi dibutuhkan.
- Jangan menganggap penggantian nama menjadi anonim jika masih ada identifier lain yang dapat menghubungkan kembali individu.
- Anonymization harus mengikuti aturan akses dan retensi.
- Data yang telah dianonimkan tidak boleh digabungkan kembali dengan identitas pengguna tanpa dasar yang sah.
- Audit tindakan anonymization jika diperlukan.
- Pertahankan hanya atribut yang memiliki tujuan analisis yang jelas.

### Anonymization vs Pseudonymization

**Anonymization:**
Identitas tidak lagi dapat dihubungkan kembali secara wajar melalui data yang tersisa.

**Pseudonymization:**
Identitas diganti identifier lain tetapi masih dapat dihubungkan melalui mapping yang disimpan terpisah.

Keduanya tidak boleh dianggap sama.

---

# PART G — VERSIONING & HISTORICAL DATA

## 14.41. Versioning Standards

Versioning dibutuhkan untuk data yang dapat berubah dan memerlukan histori.

Entitas yang berpotensi membutuhkan versioning:

- Vehicle specifications.
- Source documents.
- Media assets.
- Learning content.
- Editorial content.
- Help content.
- Modification builds.
- Calculation models.
- Platform configuration.
- AI knowledge documents.

### Versioning Rules

1. Parent identity harus stabil.
2. Version number harus unik pada parent.
3. Versi yang sudah dipublikasikan tidak boleh diubah tanpa jejak.
4. Perubahan signifikan menghasilkan versi baru.
5. Versi lama dapat dipertahankan untuk audit atau reproduksi.
6. Tidak seluruh tabel harus memiliki versioning.
7. Versioning harus digunakan jika memiliki manfaat yang jelas.

### 14.41.1. Version Number

Contoh:

```text
Learning Content ID:  UUID-A

Version 1
Version 2
Version 3
```

Unique constraint:

```text
UNIQUE (learning_content_id, version_number)
```

### 14.41.2. Current Version Pointer

Parent entity dapat memiliki:

```text
current_version_id
```

Pointer ini harus mengacu pada versi milik parent yang sama.

Database design atau application service harus memastikan referensi tidak menunjuk versi dari parent lain.

### 14.41.3. Version Snapshot

Snapshot harus menyimpan informasi yang diperlukan untuk mereproduksi keadaan historis.

Contoh:
- Published content body.
- Specification values.
- Calculation parameters.
- Source references.
- Modification build configuration.

Snapshot tidak boleh dijadikan pengganti seluruh canonical record.

---

## 14.42. Historical Snapshot Rules

Snapshot diperlukan ketika perubahan data terkini tidak boleh mengubah makna aktivitas masa lalu.

### Contoh

**Vehicle Comparison**

Jika spesifikasi kendaraan berubah, hasil comparison lama tetap menggunakan nilai saat comparison dilakukan.

**Simulation**

Jika model kendaraan atau calculation model berubah, hasil simulasi lama tetap mengacu pada input dan calculation model version sebelumnya.

**Maintenance Record**

Jika jadwal perawatan diperbarui, riwayat servis pengguna tidak boleh berubah.

**Modification Build**

Jika informasi komponen aftermarket berubah, build lama tetap mempertahankan catatan konfigurasi dan status yang berlaku ketika build dibuat.

**Content**

Jika artikel diperbarui, versi yang pernah dipublikasikan tetap dapat ditelusuri.

### Snapshot Integrity

- Snapshot harus menyertakan waktu.
- Snapshot harus menyertakan konteks yang penting.
- Snapshot harus memiliki hubungan dengan parent record.
- Snapshot tidak boleh disunting secara sembarangan.
- Retention mengikuti kategori datanya.
- Snapshot tidak perlu menyalin data yang tidak berpengaruh pada reproduksi atau audit.

---

# PART H — DATABASE MIGRATION & SCHEMA MANAGEMENT

## 14.43. Database Migration Strategy

Setiap perubahan database harus menggunakan migration yang terkontrol.

Migration merupakan mekanisme perubahan struktur database yang dapat dilacak dari waktu ke waktu.

Contoh perubahan:
- Membuat tabel.
- Menambahkan kolom.
- Mengubah tipe data.
- Menambahkan foreign key.
- Menambahkan index.
- Menambahkan check constraint.
- Mengubah default value.
- Memperbarui enum.
- Memindahkan atau mengubah struktur data.

### Migration Rules

1. Migration harus menjadi bagian dari version control.
2. Migration harus memiliki urutan yang jelas.
3. Migration harus dapat dijalankan pada environment yang sesuai.
4. Perubahan harus diperiksa sebelum diterapkan.
5. Migration harus mempertimbangkan data lama.
6. Perubahan berisiko harus memiliki recovery strategy.
7. Migration production tidak dilakukan secara manual tanpa dokumentasi.
8. ORM schema dan database actual schema harus tetap sinkron.

### Drizzle ORM Baseline

Drizzle ORM digunakan untuk mengelola schema dan migration sesuai workflow yang ditetapkan.

Aturan:
- Schema source harus berada di repository.
- Migration files harus disimpan dalam version control.
- Perubahan schema harus melalui proses review.
- Migration yang dihasilkan harus diperiksa.
- Raw SQL migration dapat digunakan untuk constraint atau index PostgreSQL yang memerlukan definisi lebih spesifik.
- Jangan mengandalkan perubahan schema manual di production sebagai workflow normal.

---

## 14.44. Migration Naming & Tracking

Gunakan nama migration yang menjelaskan perubahan.

Contoh:

```text
0001_create_identity_tables
0002_create_vehicle_catalog
0003_add_vehicle_market_relationships
0004_add_specification_indexes
0005_add_content_versioning
0006_add_maintenance_records
```

Migration tracking harus mencatat:
- Migration identifier.
- Waktu penerapan.
- Status jika tooling mendukung.
- Urutan migration.
- Informasi error saat gagal.

Migration tidak boleh diubah secara diam-diam setelah sudah digunakan pada environment bersama.

Jika terdapat kesalahan migration yang sudah diterapkan, buat migration perbaikan baru sesuai kondisi database.

---

## 14.45. Safe Schema Evolution

Perubahan struktur database harus mempertimbangkan kompatibilitas aplikasi dan data.

Gunakan pendekatan bertahap ketika perubahan dapat memengaruhi aplikasi yang sedang berjalan.

### Expand–Migrate–Contract

**Stage 1 — Expand**

Menambahkan struktur baru tanpa langsung merusak struktur lama.

Contoh:
- Menambahkan kolom baru yang nullable.
- Membuat tabel baru.
- Menambahkan index.
- Memperkenalkan field pengganti.

**Stage 2 — Migrate**

Memindahkan atau mengisi data lama.

Contoh:
- Backfill field baru.
- Memperbarui data secara bertahap.
- Menyesuaikan aplikasi agar membaca struktur baru.
- Memvalidasi konsistensi hasil.

**Stage 3 — Contract**

Menghapus struktur lama setelah dipastikan tidak lagi digunakan.

Contoh:
- Menghapus kolom lama.
- Menghapus constraint lama.
- Menghapus relasi yang sudah tidak digunakan.

### Rules

- Jangan menghapus kolom sebelum seluruh consumer berhenti menggunakannya.
- Perubahan tipe data harus mempertimbangkan nilai lama.
- Backfill data besar harus mempertimbangkan batch processing.
- Index creation pada tabel besar harus mempertimbangkan dampak locking.
- Constraint dapat ditambahkan melalui tahapan validasi bila diperlukan.
- Setiap perubahan harus diuji pada salinan data yang representatif.

---

## 14.46. Migration Rollback & Recovery

Tidak seluruh migration dapat dibatalkan dengan aman.

Contoh:
- Create table relatif mudah dibatalkan jika belum berisi data penting.
- Rename column dapat membutuhkan compatibility handling.
- Drop column dapat menghilangkan data secara permanen.
- Data transformation tidak selalu dapat dipulihkan tanpa backup atau snapshot.

### Migration Recovery Rules

1. Migration harus memiliki rollback strategy jika memungkinkan.
2. Jika rollback tidak aman, dokumentasikan recovery atau forward-fix procedure.
3. Backup harus dipertimbangkan sebelum perubahan destruktif.
4. Migration production harus diuji pada staging.
5. Migration harus memperhatikan durasi dan pengaruh locking.
6. Migration gagal harus meninggalkan database dalam kondisi yang dapat diperiksa.
7. Jangan melanjutkan migration secara buta setelah kegagalan parsial.

### Important

Rollback aplikasi dan rollback database adalah dua hal yang berbeda.

Mengembalikan versi kode belum tentu dapat mengembalikan struktur database.

Karena itu, keduanya harus direncanakan bersama.

---

# PART I — DATA SEEDING & IMPORT

## 14.47. Database Seeding Standards

Seeding digunakan untuk memasukkan data awal yang diperlukan sistem.

Contoh:
- Initial roles.
- Initial permissions.
- Supported locales.
- Measurement dimensions.
- Measurement units.
- Default categories.
- Initial platform settings.
- System-defined feature flags.

### Seed Categories

| Category | Purpose |
|---|---|
| Reference Seeds | Data referensi awal |
| System Seeds | Data dasar sistem |
| Development Seeds | Data dummy untuk pengembangan |
| Testing Seeds | Data khusus test |
| Sample Seeds | Contoh data demonstrasi |

### Seeding Rules

- Seed harus idempotent jika dijalankan berulang.
- Seed tidak boleh menggandakan record.
- System seed harus dapat dikenali.
- Development seed tidak boleh masuk ke production tanpa alasan.
- User-generated data tidak boleh dibuat sebagai seed.
- Seed tidak boleh mengandung secret.
- Seed initial administrator harus mengikuti security policy.

### Reference Seed Examples

- Measurement units.
- Locale definitions.
- Default access plans.
- Initial roles.
- Permission registry.
- Common classifications.

---

## 14.48. Automotive Data Import

TORQMETRA membutuhkan proses pengumpulan dan pengisian data kendaraan dalam cakupan global.

Data import harus mengikuti provenance dan verification pada Section 05.

### Import Lifecycle

```text
Source Data
    |
    v
Raw Data Intake
    |
    v
Format Validation
    |
    v
Identity Matching
    |
    v
Duplicate Detection
    |
    v
Data Normalization
    |
    v
Source & Evidence Linking
    |
    v
Domain Validation
    |
    v
Review / Verification
    |
    v
Approved Import
    |
    v
Canonical Database
```

### Import Rules

1. Raw data tidak langsung masuk ke canonical tables.
2. Data source harus tercatat.
3. Vehicle identity harus diperiksa.
4. Alias harus diperiksa agar tidak menciptakan duplicate entity.
5. Unit dan measurement definitions harus dinormalisasi.
6. Market dan model year harus dipertahankan.
7. Conflict harus ditangani melalui proses verifikasi.
8. Record yang gagal harus memiliki error reference.
9. Import batch harus memiliki identitas dan status.
10. Import harus aman diulang tanpa menghasilkan duplicate records.

### 14.48.1. Import Batch Metadata

Jika kebutuhan import membutuhkan histori dan monitoring, dapat menggunakan tabel:

`data_import_batches`

| Field | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary Key |
| `source_id` | UUID | FK → data_sources |
| `batch_reference` | VARCHAR | Identifier batch |
| `import_type` | VARCHAR | Jenis import |
| `batch_status` | ENUM | Pending, validating, completed, failed |
| `total_records` | BIGINT | Total record |
| `successful_records` | BIGINT | Record berhasil |
| `failed_records` | BIGINT | Record gagal |
| `started_at` | TIMESTAMPTZ | Waktu mulai |
| `completed_at` | TIMESTAMPTZ | Waktu selesai |

### 14.48.2. Import Error Records

`data_import_errors`

| Field | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary Key |
| `batch_id` | UUID | FK → data_import_batches |
| `record_reference` | VARCHAR | Referensi record sumber |
| `error_code` | VARCHAR | Kode kesalahan |
| `error_summary` | TEXT | Ringkasan |
| `created_at` | TIMESTAMPTZ | Waktu deteksi |

Raw payload yang sensitif harus disaring dan tidak disimpan tanpa kebutuhan.

Import batch merupakan fasilitas pendukung proses data intake. Jika Section 05 sudah memiliki workflow import yang sesuai, gunakan struktur tersebut daripada membuat tabel duplikasi.

---

# PART J — BACKUP, RECOVERY & STORAGE MANAGEMENT

## 14.49. Database Backup Strategy

Database TORQMETRA harus memiliki strategi backup yang dapat dipulihkan.

Backup harus mempertimbangkan:
- Database content.
- Schema.
- Migration history.
- Essential configuration.
- Object storage references.
- Media files yang penting.
- Operational metadata yang perlu dipertahankan.

### Backup Categories

**1. Full Backup**

Backup keseluruhan database pada titik waktu tertentu.

**2. Incremental / Differential Strategy**

Digunakan jika volume data dan kebutuhan backup membenarkan mekanisme tersebut.

**3. Point-in-Time Recovery**

Memungkinkan pemulihan database ke titik waktu tertentu jika infrastruktur dan strategi WAL archiving mendukung.

**4. Object Storage Backup**

File gambar, video, dokumen, dan 3D assets harus mempunyai strategi backup terpisah dari relational database.

### Backup Rules

- Backup dilakukan secara terjadwal.
- Backup harus dienkripsi ketika disimpan atau dipindahkan sesuai kebutuhan keamanan.
- Backup harus memiliki retention policy.
- Backup harus disimpan pada lokasi yang terpisah dari primary storage.
- Backup harus memiliki akses terbatas.
- Backup harus diuji dengan restore.
- Backup yang hanya berhasil dibuat tetapi tidak pernah diuji restore tidak dapat dianggap sebagai recovery readiness.

---

## 14.50. Recovery Objectives

Dua istilah penting:

### Recovery Point Objective (RPO)

Jumlah maksimum kehilangan data berdasarkan waktu yang dapat diterima ketika terjadi gangguan.

Contoh ilustratif:

Jika RPO 1 jam, strategi backup/logging harus memungkinkan pemulihan dengan kehilangan data maksimal yang ditargetkan sebesar satu jam.

### Recovery Time Objective (RTO)

Waktu maksimum yang ditargetkan untuk memulihkan layanan setelah gangguan.

Contoh ilustratif:

Jika RTO 4 jam, prosedur recovery harus dirancang agar layanan dapat dipulihkan dalam target tersebut.

### Open Decisions

| Item | Status |
|---|---|
| Initial RPO | TBD |
| Initial RTO | TBD |
| Database backup frequency | TBD |
| Backup retention | TBD |
| Object storage backup policy | TBD |
| Recovery test frequency | TBD |
| Disaster recovery location | TBD |

Nilai RPO/RTO belum dianggap final sebelum kapasitas infrastruktur, risiko, dan biaya dievaluasi.

---

## 14.51. Object Storage Consistency

Media file berada pada object storage, sedangkan metadata berada pada database.

Hal tersebut menghasilkan dua lifecycle yang perlu dikoordinasikan.

Contoh:

1. User mengunggah gambar.
2. Metadata asset dibuat pada database.
3. File disimpan pada object storage.
4. Sistem memverifikasi checksum.
5. Asset berubah menjadi available.

Jika proses gagal di tengah jalan, database dan storage dapat berada dalam keadaan yang berbeda.

### Storage Integrity Rules

- Asset tidak boleh berstatus available sebelum file tervalidasi.
- File yang belum selesai diunggah harus memiliki status sementara.
- Checksum dapat digunakan untuk memverifikasi integritas.
- File orphan perlu dideteksi melalui housekeeping.
- Metadata tanpa file harus dapat dikenali.
- File tanpa metadata harus dapat diidentifikasi.
- Penghapusan asset harus mempertimbangkan seluruh attachment.
- Object storage backup dan database backup harus mempunyai koordinasi pemulihan.

### Orphan File Handling

Jika file tersimpan tetapi database gagal mencatatnya:
- File masuk status orphan atau temporary.
- Sistem dapat menjalankan cleanup berdasarkan retention.
- File tidak langsung dipublikasikan.

Jika metadata tersedia tetapi file gagal disimpan:
- Asset tidak boleh menjadi available.
- Processing status harus menunjukkan kegagalan.
- Sistem dapat mencoba ulang sesuai aturan.

---

# PART K — DATABASE SECURITY & ACCESS

## 14.52. Database Access Control

Database harus menggunakan hak akses berdasarkan kebutuhan.

Contoh kelompok akses:
- Application database role.
- Migration role.
- Read-only reporting role jika diperlukan.
- Backup service role.
- Operational monitoring role.

### Database Security Rules

1. Hindari penggunaan superuser pada aplikasi.
2. Gunakan least privilege.
3. Pisahkan akses migration dari akses runtime jika memungkinkan.
4. Production credentials tidak boleh masuk repository.
5. Akses database production harus dibatasi.
6. Credentials harus dikelola melalui secret management.
7. Database connection harus menggunakan konfigurasi aman.
8. Database backup harus mempunyai akses terpisah.
9. Query harus menggunakan parameterized statements.
10. Data sensitif tidak boleh diekspos ke role yang tidak memerlukan.

### Environment Separation

Pisahkan:
- Local Development.
- Testing/CI.
- Staging.
- Production.

Database dan kredensial antar-environment harus berbeda.

Data production tidak boleh disalin ke testing tanpa kebijakan data masking atau perlindungan yang sesuai.

---

## 14.53. Personal Data & Sensitive Columns

Kolom tertentu memerlukan perlindungan tambahan.

Contoh:
- Email.
- Contact information.
- User-uploaded content.
- Private notes.
- Authentication challenge data.
- Security-related metadata.
- Sensitive feedback attachments.

### Rules

- Data sensitif harus memiliki akses terbatas.
- Enkripsi digunakan sesuai klasifikasi dan risiko.
- Password tidak disimpan sebagai plaintext.
- Token autentikasi harus disimpan sesuai mekanisme hash atau security design.
- Secret tidak disimpan pada platform settings umum.
- Sensitive fields tidak boleh masuk application logs secara otomatis.
- Data yang tidak diperlukan tidak boleh dikumpulkan.
- Retention harus mengikuti kebijakan privacy.

### Row-Level Security

PostgreSQL Row-Level Security (RLS) dapat dipertimbangkan sebagai lapisan perlindungan tambahan untuk tabel personal yang memenuhi syarat.

Namun:
- RLS bukan pengganti backend authorization.
- RLS harus dirancang dengan benar untuk connection pooling.
- Database role aplikasi tidak boleh melewati kebijakan tanpa alasan.
- RLS harus mempunyai tests untuk setiap role dan jenis akses.
- RLS tidak perlu dipaksakan pada semua tabel.

Penggunaan RLS menjadi keputusan implementasi yang perlu dievaluasi, bukan kewajiban universal sejak awal.

---

# PART L — DATABASE MAINTENANCE & SCALABILITY

## 14.54. Database Maintenance

Database membutuhkan pemeliharaan rutin.

Aktivitas yang perlu diperhatikan:

- Vacuum.
- Analyze.
- Autovacuum monitoring.
- Index health.
- Query performance.
- Table growth.
- Storage utilization.
- Connection usage.
- Long-running transactions.
- Lock contention.
- Replication status jika kelak digunakan.

PostgreSQL memiliki mekanisme vacuum dan autovacuum yang membantu mengelola dead tuples serta menjaga kesehatan database.

### Maintenance Rules

- Autovacuum configuration harus dipantau.
- Jangan menonaktifkan autovacuum tanpa alasan dan evaluasi.
- Perubahan besar pada data dapat memerlukan ANALYZE.
- Index bloat harus dipantau jika memengaruhi performa.
- Long-running transaction harus diinvestigasi.
- Maintenance harus mempertimbangkan workload.
- VACUUM FULL tidak boleh dijalankan secara sembarangan pada production karena dapat memerlukan lock yang berdampak pada layanan.

---

## 14.55. Table Growth & Storage Monitoring

Beberapa tabel dapat bertambah lebih cepat daripada tabel lain.

### High-Growth Candidate Tables

| Table Category | Reason |
|---|---|
| AI messages | Conversation history |
| AI requests | Request activity |
| Simulation telemetry | High-frequency samples |
| User activity | Event accumulation |
| Notifications | User inbox accumulation |
| Audit events | Administrative history |
| Job runs | Background processing history |
| Notification delivery attempts | Retry history |
| Logs | Continuous operational data |

### Monitoring Metrics

- Row count.
- Table size.
- Index size.
- Storage growth rate.
- Insert rate.
- Update/delete rate.
- Query latency.
- Retention backlog.

Jika pertumbuhan tidak terkendali, evaluasi:
- Retention.
- Archival.
- Partitioning.
- Batch processing.
- Data aggregation.
- Query strategy.

---

## 14.56. Partitioning Strategy

Partitioning digunakan untuk membagi satu tabel besar menjadi beberapa bagian fisik yang dikelola database.

Partitioning tidak otomatis diperlukan sejak awal.

### Potential Partition Candidates

- `simulation_telemetry_samples`
- `admin_audit_events`
- `user_activity_events`
- `authentication_events`
- `notification_delivery_attempts`
- `platform_job_runs`

### Range Partitioning

Dapat digunakan berdasarkan waktu.

Contoh:
- Monthly partitions.
- Quarterly partitions.
- Yearly partitions.

### Partitioning Rules

1. Gunakan ketika ukuran atau query workload membenarkannya.
2. Tentukan partition key sesuai pola query dan retention.
3. Pastikan primary key/unique constraints kompatibel dengan partition strategy.
4. Rencanakan partition creation.
5. Tentukan kebijakan untuk late-arriving records.
6. Pastikan archive/drop partition tidak menghapus data yang masih dibutuhkan.
7. Monitor partition size dan query plan.

### Important

Partitioning bukan pengganti indexing.

Tabel partitioned tetap dapat memerlukan index pada setiap partition.

Jangan mempartisi tabel kecil hanya untuk terlihat lebih scalable.

---

## 14.57. Read/Write Workload & Connection Management

TORQMETRA memiliki workload yang berbeda:

**Read-heavy**
- Vehicle catalog.
- Vehicle specifications.
- Learning content.
- Glossary.
- Public editorial.

**Write-heavy atau append-heavy**
- AI messages.
- Simulation telemetry.
- Audit events.
- Notifications.
- Background job attempts.

### Connection Management

- Gunakan connection pool yang terkontrol.
- Hindari membuat koneksi database baru untuk setiap query secara berlebihan.
- Batasi koneksi total sesuai kapasitas PostgreSQL.
- Pisahkan workload worker jika diperlukan.
- Jangan menjalankan query berat pada jalur request umum tanpa batas.

### Read Replica

Read replica dapat dipertimbangkan ketika:
- Read workload tinggi.
- Primary database menjadi bottleneck.
- Reporting query mengganggu transaksi utama.

Namun, replica belum menjadi persyaratan awal.

Jika digunakan:
- Perhatikan replication lag.
- Query yang memerlukan hasil terbaru harus tetap menggunakan primary jika diperlukan.
- Authorization tidak boleh berubah hanya karena data dibaca dari replica.

---

# PART M — DATA QUALITY & DATABASE INTEGRITY MONITORING

## 14.58. Database Integrity Monitoring

Database harus dipantau untuk mendeteksi masalah integritas.

Contoh pemeriksaan:

- Foreign key violations.
- Duplicate candidates.
- Missing required references.
- Unexpected NULL values.
- Invalid status transitions.
- Orphan media metadata.
- Broken logical references.
- Missing source evidence.
- Invalid measurement units.
- Stale content references.
- Unprocessed outbox events.
- Long-running jobs.

### Monitoring Approach

Pemeriksaan dapat dilakukan melalui:
- Database constraints.
- Scheduled validation queries.
- Domain-level validation jobs.
- Integration tests.
- Administrative governance dashboard.

Tidak semua masalah perlu menjadi database constraint.

Beberapa masalah baru dapat dikenali melalui pemeriksaan lintas domain.

### Findings

Setiap temuan harus mempunyai:
- Identifier.
- Domain.
- Target entity.
- Finding code.
- Severity.
- Detection time.
- Status.
- Resolution reference jika ada.

Gunakan sistem governance pada Section 12 jika sesuai, agar tidak membuat tabel issue yang menduplikasi `data_quality_issues`.

---

## 14.59. Data Integrity Health Checks

Baseline pemeriksaan yang disarankan:

| Check | Frequency Consideration | Purpose |
|---|---|---|
| FK integrity | Enforced continuously | Referential integrity |
| Unique constraints | Enforced continuously | Prevent duplicate key |
| Required field validation | Enforced continuously | Required data |
| Broken logical references | Scheduled | Cross-domain integrity |
| Stale source references | Scheduled | Provenance freshness |
| Missing media files | Scheduled | Storage integrity |
| Unprocessed outbox | Continuous/periodic | Event delivery |
| Expired sessions | Scheduled cleanup | Security lifecycle |
| Expired notifications | Scheduled cleanup | User inbox lifecycle |
| Old job history | Scheduled | Retention |
| Audit retention | Scheduled policy evaluation | Compliance and storage |
| Table/index growth | Periodic monitoring | Capacity |

Frequency final ditentukan setelah kebutuhan volume, risiko, dan kapasitas worker diketahui.

---

# PART N — TESTING & VALIDATION STANDARDS

## 14.60. Database Testing Requirements

Setiap perubahan database harus diuji.

### A. Schema Tests

Memastikan:
- Tabel tercipta dengan benar.
- Column type tepat.
- Required fields menerapkan NOT NULL.
- Default value tepat.
- Primary key berfungsi.
- Foreign key valid.

### B. Constraint Tests

Memastikan:
- Duplikasi ditolak.
- Nilai negatif yang tidak diizinkan ditolak.
- Date range tidak valid ditolak.
- Invalid references ditolak.
- Exactly-one-target rule bekerja.
- Ownership composite constraints bekerja.

### C. Migration Tests

Memastikan:
- Migration berjalan dari database kosong.
- Migration berjalan dari schema versi sebelumnya.
- Migration tidak merusak data existing.
- Migration dapat dijalankan sesuai environment.
- Failure handling dapat ditelusuri.

### D. Query Tests

Memastikan:
- Query menghasilkan record yang tepat.
- Filtering konsisten.
- Pagination bekerja.
- Sorting bekerja.
- Authorization filter tidak terlewat.
- Query tidak menghasilkan duplicate rows tanpa alasan.

### E. Lifecycle Tests

Memastikan:
- Archive tidak menghapus historical relationships.
- Soft delete tidak membuka kembali akses.
- Restore mengikuti aturan.
- Hard delete memeriksa dependensi.
- Retention cleanup tidak menghapus data yang wajib dipertahankan.

### F. Performance Tests

Memastikan:
- Query utama memiliki execution time yang dapat diterima.
- Index membantu workload terkait.
- Query plan tidak mengalami regresi signifikan.
- Pagination bekerja pada volume data yang representatif.
- Bulk operation tidak menghabiskan resource secara berlebihan.

---

## 14.61. Migration & Schema Review Checklist

Sebelum migration di-merge atau diterapkan:

### Schema Design
- [ ] Nama tabel dan kolom sesuai standar.
- [ ] Tipe data sesuai kebutuhan.
- [ ] Primary key tersedia.
- [ ] Nullable fields memiliki alasan.
- [ ] Default values benar.
- [ ] Field sensitif diidentifikasi.

### Relationships
- [ ] Foreign key benar.
- [ ] Cardinality sesuai.
- [ ] Unique constraint tepat.
- [ ] Check constraint relevan.
- [ ] Referential action telah dipilih.
- [ ] Cross-domain ownership tervalidasi.

### Indexing
- [ ] Index memiliki query purpose.
- [ ] Composite index memiliki urutan yang tepat.
- [ ] Tidak terdapat redundant index.
- [ ] Unique partial index tidak melanggar business rules.
- [ ] Index creation strategy mempertimbangkan production workload.

### Lifecycle
- [ ] Archive behavior jelas.
- [ ] Deletion policy jelas.
- [ ] Retention policy diketahui.
- [ ] Historical data aman.
- [ ] Storage dependencies diperiksa.

### Migration Safety
- [ ] Migration file disimpan di repository.
- [ ] Schema change telah direview.
- [ ] Migration diuji.
- [ ] Data transformation diperiksa.
- [ ] Rollback atau recovery strategy tersedia.
- [ ] Production deployment mempertimbangkan downtime/locking.

### Security
- [ ] Tidak ada secret dalam migration.
- [ ] Permission database tidak terlalu luas.
- [ ] Sensitive data tidak bocor.
- [ ] Authorization tidak hanya bergantung pada frontend.

---

# PART O — FINAL DATABASE IMPLEMENTATION RULES

## 14.62. Recommended Database Implementation Sequence

Implementasi database sebaiknya dilakukan berdasarkan dependency antardomain.

### Phase 1 — Database Foundation

- PostgreSQL setup.
- Database connection.
- Environment separation.
- Migration workflow.
- UUID conventions.
- Common data types.
- Initial constraints.
- Database backup foundation.

### Phase 2 — Identity & Canonical Catalog

- Users and identity.
- Roles and permissions.
- Manufacturer and brand.
- Vehicle models.
- Generations.
- Variants.
- Configurations.
- Market relationships.

### Phase 3 — Technical & Provenance Foundation

- Specification definitions.
- Measurement units.
- Vehicle specification values.
- Components.
- Source evidence.
- Verification.
- Media metadata.

### Phase 4 — Core Product Integration

- Comparison.
- AI knowledge references.
- Personal Garage.
- Saved activities.
- Learning content.
- Notifications.
- Feedback.

### Phase 5 — Advanced Domain Data

- Simulator.
- 3D metadata.
- Geographic expansion.
- Maintenance.
- Modification.
- Advanced learning interactions.

### Phase 6 — Administration & Operations

- Content review.
- Audit.
- Feature flags.
- Governance.
- Background jobs.
- Incident management.
- Advanced data retention.

### Phase 7 — Optimization

- Query profiling.
- Index review.
- Partitioning evaluation.
- Cache evaluation.
- Read replica evaluation.
- Backup and recovery testing.
- Data lifecycle automation.

Urutan ini merupakan dependency-oriented implementation guide, bukan perubahan terhadap product priorities yang telah disetujui.

---

## 14.63. Final Database Design Principles

Seluruh database TORQMETRA wajib mengikuti prinsip berikut:

1. **Consistent Naming:** semua tabel, kolom, constraint, dan index mengikuti aturan penamaan.
2. **Correct Data Types:** tipe data dipilih berdasarkan makna dan kebutuhan nilai.
3. **Stable Identity:** setiap entity menggunakan identifier yang stabil.
4. **Referential Integrity:** foreign key digunakan untuk menjaga hubungan utama.
5. **Unique Data:** unique constraints mencegah record duplikat.
6. **Business Validation:** check constraints dan domain validation menjaga aturan.
7. **Explicit NULL Semantics:** NULL tidak disamakan dengan zero atau unknown.
8. **Controlled Defaults:** default value hanya digunakan jika mempunyai dasar bisnis.
9. **Purposeful Indexing:** setiap index harus memiliki kebutuhan query yang jelas.
10. **Query Optimization:** query harus diuji berdasarkan volume dan execution plan.
11. **Pagination:** list endpoint tidak boleh membaca data besar tanpa batas.
12. **Lifecycle Ownership:** setiap domain memiliki lifecycle dan retention policy.
13. **Historical Preservation:** snapshot dan revision menjaga kondisi historis.
14. **Safe Migration:** schema changes harus melalui migration yang terkontrol.
15. **Idempotent Seeding:** data awal tidak boleh menghasilkan duplikasi.
16. **Verified Import:** data import harus melewati validation dan provenance workflow.
17. **Recoverable Database:** backup harus dapat dipulihkan dan diuji.
18. **Secure Access:** database menggunakan least privilege dan perlindungan data sensitif.
19. **Measured Scalability:** partitioning, caching, dan replication dipilih berdasarkan kebutuhan.
20. **Continuous Integrity Monitoring:** integritas database harus dipantau.
21. **Tested Constraints:** seluruh constraint dan lifecycle rules harus memiliki test.
22. **No Premature Complexity:** jangan mengimplementasikan optimasi yang belum dibutuhkan.
23. **Domain Boundaries:** perubahan pada satu domain tidak boleh merusak kepemilikan domain lain.
24. **Operational Traceability:** perubahan schema dan data penting dapat ditelusuri.
25. **Documented Decisions:** keputusan yang masih terbuka harus tetap ditandai dan tidak dianggap final.

**Hasil akhir:** Section 14 menetapkan standar bagaimana seluruh data TORQMETRA disimpan, dihubungkan, diakses, diubah, dioptimalkan, dipertahankan, dan dipulihkan. Dengan adanya aturan ini, database bukan hanya memiliki struktur yang benar pada ERD, tetapi juga memiliki pedoman implementasi dan pengelolaan ketika aplikasi mulai digunakan dalam skala nyata.

---

## 14.64. Open Decisions & Pending Validation

Walaupun standar dasarnya telah ditetapkan, beberapa detail operasional masih memerlukan keputusan berdasarkan implementasi dan pengujian.

| Area | Pending Decision |
|---|---|
| PostgreSQL Schema Layout | Apakah tiap domain menggunakan PostgreSQL schema terpisah? |
| UUID Strategy | UUID generation approach pada database dan application layer |
| Enum Management | Standar final untuk native ENUM versus reference tables |
| Index Review | Index mana yang menjadi baseline wajib dan mana yang ditambahkan berdasarkan query profiling? |
| Search | Apakah PostgreSQL full-text search cukup untuk kebutuhan awal? |
| Partitioning | Kapan telemetry, audit, dan event tables memerlukan partitioning? |
| Connection Pooling | Kapasitas dan konfigurasi connection pool |
| RLS | Apakah tabel personal tertentu akan menggunakan Row-Level Security? |
| Retention | Durasi retensi setiap kategori data |
| Anonymization | Aturan anonymization setelah account deletion |
| Migration Policy | Aturan migration deployment dan recovery untuk production |
| Backup | Jadwal, retention, dan storage lokasi backup |
| RPO/RTO | Target recovery yang sesuai kapasitas |
| Object Storage Recovery | Sinkronisasi pemulihan database dan SeaweedFS |
| Monitoring | Threshold table growth, query latency, dan resource usage |
| Read Replica | Apakah beban baca memerlukan replica pada tahap berikutnya? |
| Data Import | Batas ukuran batch, concurrency, dan retry |
| Audit Integrity | Mekanisme pengamanan log tambahan |
| Historical Snapshots | Retention untuk comparison dan simulation snapshots |

Semua keputusan tersebut harus dicatat sesuai mekanisme decision management proyek.

# SECTION 15 — FINAL ENTITY RELATIONSHIP DIAGRAM & DATA DICTIONARY

## 15.1. Tujuan dan Ruang Lingkup

Section 15 merupakan bagian final dari `DATA_MODEL.md`.

Bagian ini menyatukan rancangan dari Section 01 hingga Section 14 menjadi dokumentasi referensi database TORQMETRA.

Tujuannya adalah menyediakan gambaran menyeluruh mengenai:

1. Struktur keseluruhan database.
2. Entity Relationship Diagram (ERD).
3. Entity dan tabel pada setiap domain.
4. Primary Key dan Foreign Key.
5. Hubungan antarentity.
6. Cardinality dan optional relationships.
7. Data ownership dan source of truth.
8. Hubungan lintas domain.
9. Data dictionary.
10. Final integrity rules.
11. Implementasi database reference.
12. Kesiapan rancangan untuk masuk ke tahap implementasi.

Section 15 tidak memperkenalkan domain bisnis baru.

Seluruh entity dan relationship harus berasal dari rancangan yang telah ditetapkan sebelumnya. Jika terdapat kebutuhan perubahan struktur, perubahan tersebut harus dicatat sebagai revisi dari bagian yang memiliki tanggung jawab terhadap entity terkait.

### 15.1.1. Tujuan Akhir

Setelah Section 15 selesai, developer harus dapat menjawab pertanyaan berikut:

- Tabel apa saja yang dibutuhkan TORQMETRA?
- Tabel mana yang menjadi pemilik data?
- Apa fungsi setiap tabel?
- Apa primary key setiap entity?
- Apa foreign key yang digunakan?
- Bagaimana hubungan antarentity?
- Apakah hubungan bersifat one-to-one, one-to-many, atau many-to-many?
- Kapan foreign key boleh NULL?
- Apa yang terjadi ketika parent record berubah atau dihapus?
- Bagaimana data antar-domain diintegrasikan?
- Bagaimana data historis dipertahankan?
- Bagaimana developer menemukan informasi suatu tabel ketika mulai menulis kode?

**Hasil akhir yang diharapkan:** `DATA_MODEL.md` menjadi satu referensi utama untuk memahami dan mengimplementasikan struktur data TORQMETRA.

---

# PART A — FINAL DATABASE STRUCTURE

## 15.2. Overall Database Architecture

TORQMETRA menggunakan pendekatan relational database dengan pemisahan domain secara logis.

Setiap domain memiliki tabel dan tanggung jawab masing-masing, tetapi seluruh domain dapat saling menggunakan data melalui relasi dan kontrak yang telah ditentukan.

### 15.2.1. Database Domain Mapping

| Domain Group | Sections | Main Responsibility |
|---|---|---|
| Identity & Access | 02 | Account, authentication, authorization, roles, entitlements |
| Automotive Knowledge | 03–04 | Vehicle identity and technical specifications |
| Data Trust & Asset | 05–06 | Source evidence, verification, media, 3D assets |
| Geographic Intelligence | 07 | Countries, locations, facilities, circuits |
| AI Intelligence | 08 | AI orchestration, context, knowledge retrieval |
| Analysis & Simulation | 09 | Comparison, simulation, results, telemetry |
| Personal Workspace | 10 | Garage, collections, bookmarks, saved activities |
| Automotive Services & Content | 11 | Maintenance, modification, learning, editorial content |
| Administration & Operations | 12 | Feedback, publishing administration, audit, configuration, operations |
| Cross-Domain Integrity | 13 | Relationships, ownership, consistency, events |
| Database Standards | 14 | Constraints, indexing, lifecycle, migration, backup |
| Final Reference | 15 | Consolidated ERD and data dictionary |

### 15.2.2. Logical Domain Structure

```text
TORQMETRA DATABASE
â”‚
â”œâ”€â”€ 01. IDENTITY & ACCESS
â”‚   â”œâ”€â”€ Users
â”‚   â”œâ”€â”€ Identities
â”‚   â”œâ”€â”€ Credentials
â”‚   â”œâ”€â”€ Sessions
â”‚   â”œâ”€â”€ Roles & Permissions
â”‚   â””â”€â”€ Plans & Entitlements
â”‚
â”œâ”€â”€ 02. AUTOMOTIVE CATALOG
â”‚   â”œâ”€â”€ Manufacturers
â”‚   â”œâ”€â”€ Brands
â”‚   â”œâ”€â”€ Models
â”‚   â”œâ”€â”€ Generations
â”‚   â”œâ”€â”€ Variants
â”‚   â”œâ”€â”€ Configurations
â”‚   â””â”€â”€ Markets
â”‚
â”œâ”€â”€ 03. VEHICLE SPECIFICATIONS
â”‚   â”œâ”€â”€ Specification Definitions
â”‚   â”œâ”€â”€ Measurements & Units
â”‚   â”œâ”€â”€ Components
â”‚   â”œâ”€â”€ Powertrain
â”‚   â”œâ”€â”€ Performance
â”‚   â””â”€â”€ Vehicle Features
â”‚
â”œâ”€â”€ 04. PROVENANCE & VERIFICATION
â”‚   â”œâ”€â”€ Data Sources
â”‚   â”œâ”€â”€ Documents
â”‚   â”œâ”€â”€ Evidence
â”‚   â”œâ”€â”€ Verification
â”‚   â”œâ”€â”€ Conflicts
â”‚   â””â”€â”€ Data Quality
â”‚
â”œâ”€â”€ 05. MEDIA & 3D ASSETS
â”‚   â”œâ”€â”€ Media Assets
â”‚   â”œâ”€â”€ Asset Versions
â”‚   â”œâ”€â”€ Files
â”‚   â”œâ”€â”€ Attachments
â”‚   â”œâ”€â”€ Rights
â”‚   â””â”€â”€ 3D Profiles
â”‚
â”œâ”€â”€ 06. GLOBAL EXPLORER
â”‚   â”œâ”€â”€ Countries & Regions
â”‚   â”œâ”€â”€ Brand Geography
â”‚   â”œâ”€â”€ Facilities
â”‚   â”œâ”€â”€ Automotive Markets
â”‚   â””â”€â”€ Racing Circuits
â”‚
â”œâ”€â”€ 07. AI INTELLIGENCE
â”‚   â”œâ”€â”€ AI Requests
â”‚   â”œâ”€â”€ Conversations
â”‚   â”œâ”€â”€ Context
â”‚   â”œâ”€â”€ Knowledge Retrieval
â”‚   â”œâ”€â”€ AI Responses
â”‚   â””â”€â”€ AI Source References
â”‚
â”œâ”€â”€ 08. COMPARISON & SIMULATOR
â”‚   â”œâ”€â”€ Vehicle Comparisons
â”‚   â”œâ”€â”€ Comparison Results
â”‚   â”œâ”€â”€ Simulation Sessions
â”‚   â”œâ”€â”€ Calculation Models
â”‚   â”œâ”€â”€ Execution Runs
â”‚   â”œâ”€â”€ Simulation Results
â”‚   â””â”€â”€ Telemetry & Replays
â”‚
â”œâ”€â”€ 09. USER WORKSPACE
â”‚   â”œâ”€â”€ Personal Garage
â”‚   â”œâ”€â”€ Collections
â”‚   â”œâ”€â”€ Bookmarks
â”‚   â”œâ”€â”€ Saved Activities
â”‚   â”œâ”€â”€ Notes
â”‚   â””â”€â”€ Notifications
â”‚
â”œâ”€â”€ 10. MAINTENANCE & MODIFICATION
â”‚   â”œâ”€â”€ Maintenance Programs
â”‚   â”œâ”€â”€ Maintenance Records
â”‚   â”œâ”€â”€ Reminders
â”‚   â”œâ”€â”€ Aftermarket Components
â”‚   â”œâ”€â”€ Compatibility
â”‚   â””â”€â”€ Modification Builds
â”‚
â”œâ”€â”€ 11. LEARNING & CONTENT
â”‚   â”œâ”€â”€ Learning Categories
â”‚   â”œâ”€â”€ Learning Paths
â”‚   â”œâ”€â”€ Learning Content
â”‚   â”œâ”€â”€ Glossary
â”‚   â””â”€â”€ Editorial Content
â”‚
â””â”€â”€ 12. ADMINISTRATION & OPERATIONS
    â”œâ”€â”€ Content Administration
    â”œâ”€â”€ Feedback Management
    â”œâ”€â”€ Notification Dispatch
    â”œâ”€â”€ Platform Configuration
    â”œâ”€â”€ Audit
    â”œâ”€â”€ Governance
    â””â”€â”€ Background Jobs & Incidents
```

Diagram ini merupakan pengelompokan logis. Diagram ini tidak memaksakan bahwa setiap kelompok harus menggunakan PostgreSQL schema yang terpisah.

---

## 15.3. ERD Notation & Relationship Rules

Seluruh ERD dalam bagian ini menggunakan notasi berikut.

| Symbol / Notation | Meaning |
|---|---|
| `PK` | Primary Key |
| `FK` | Foreign Key |
| `UQ` | Unique Constraint |
| `1` | Exactly one |
| `0..1` | Zero or one |
| `0..N` | Zero or many |
| `1..N` | One or many |
| Junction Table | Penghubung many-to-many |
| Logical Reference | Referensi lintas domain yang tidak memakai FK langsung |
| Optional FK | Hubungan yang boleh NULL |

### 15.3.1. Relationship Examples

**One-to-One**

```text
users
  1
  |
  | 0..1
  v
user_profiles
```

Satu user memiliki paling banyak satu profile.

**One-to-Many**

```text
brands
  1
  |
  | 0..N
  v
vehicle_models
```

Satu brand dapat mempunyai banyak model.

**Many-to-Many**

```text
markets
   1
   |
   | 0..N
   v
market_countries
   ^
   | 0..N
   |
countries
   1
```

Satu market dapat mempunyai beberapa negara, sedangkan satu negara dapat menjadi bagian dari beberapa market.

**Optional Relationship**

```text
aftermarket_components
   1
   |
   | 0..N
   v
modification_build_items
```

Build item dapat mengacu pada komponen katalog atau merupakan item custom yang belum terdaftar. Aturan exactly-one-target harus diterapkan agar satu item tidak menunjuk dua sumber identitas sekaligus.

---

# PART B — GLOBAL ENTITY RELATIONSHIP DIAGRAMS

## 15.4. ERD 01 — Identity & Access Management

Identity & Access menjadi fondasi autentikasi dan pengelolaan kewenangan seluruh platform.

```mermaid
erDiagram
    users ||--o| user_profiles : has
    users ||--o| user_preferences : has
    users ||--o{ user_identities : owns
    users ||--o{ user_credentials : has
    users ||--o{ user_sessions : opens
    users ||--o{ identity_challenges : receives
    users ||--o{ user_roles : assigned

    roles ||--o{ user_roles : assigned_to
    roles ||--o{ role_permissions : contains
    permissions ||--o{ role_permissions : grants

    access_plans ||--o{ plan_entitlements : defines
    entitlements ||--o{ plan_entitlements : included_in

    users ||--o{ user_plan_assignments : assigned
    access_plans ||--o{ user_plan_assignments : selected

    users ||--o{ entitlement_usage : consumes
    entitlements ||--o{ entitlement_usage : tracks

    users ||--o{ authentication_events : generates
    users ||--o{ access_audit_events : triggers
```

### ERD Relationships

| Relationship | Cardinality | Explanation |
|---|---|---|
| users → user_profiles | 1 : 0..1 | User memiliki maksimal satu profile |
| users → user_preferences | 1 : 0..1 | User memiliki preferensi |
| users → user_identities | 1 : 0..N | User dapat memiliki beberapa identity provider |
| users → user_credentials | 1 : 0..N | Credential mengikuti metode autentikasi |
| users → user_sessions | 1 : 0..N | User dapat memiliki beberapa sesi |
| users → identity_challenges | 1 : 0..N | User dapat menerima beberapa authentication challenge |
| users → roles | M : N | Melalui `user_roles` |
| roles → permissions | M : N | Melalui `role_permissions` |
| access_plans → entitlements | M : N | Melalui `plan_entitlements` |
| users → access_plans | M : N secara historis | Melalui `user_plan_assignments` |
| users → entitlement_usage | 1 : 0..N | Riwayat penggunaan entitlement |

### Domain Ownership

Seluruh tabel identity dan access hanya dimiliki Section 02.

Domain lain menggunakan referensi `users.id` dan mengandalkan backend authorization.

---

## 15.5. ERD 02 — Automotive Catalog & Vehicle Identity

Automotive Catalog merupakan backbone identitas kendaraan TORQMETRA.

```mermaid
erDiagram
    manufacturers ||--o{ manufacturer_brand_relationships : associated
    brands ||--o{ manufacturer_brand_relationships : associated

    brands ||--o{ vehicle_models : owns
    vehicle_models ||--o{ vehicle_generations : has
    vehicle_generations ||--o{ vehicle_variants : has
    vehicle_variants ||--o{ vehicle_configurations : defines

    vehicle_models ||--o{ vehicle_model_aliases : has
    vehicle_generations ||--o{ vehicle_generation_aliases : has
    vehicle_variants ||--o{ vehicle_variant_aliases : has
    vehicle_configurations ||--o{ vehicle_configuration_aliases : has

    vehicle_classification_dimensions ||--o{ vehicle_classification_terms : defines
    vehicle_models ||--o{ vehicle_model_classifications : classified
    vehicle_classification_terms ||--o{ vehicle_model_classifications : assigned

    vehicle_configurations ||--o{ vehicle_configuration_classifications : classified
    vehicle_classification_terms ||--o{ vehicle_configuration_classifications : assigned

    markets ||--o{ market_countries : includes
    countries ||--o{ market_countries : included

    markets ||--o{ vehicle_market_offerings : offers
    vehicle_configurations ||--o{ vehicle_market_offerings : available
```

### ERD Relationships

| Parent | Child | Cardinality |
|---|---|---|
| manufacturers | manufacturer_brand_relationships | 1 : 0..N |
| brands | manufacturer_brand_relationships | 1 : 0..N |
| brands | vehicle_models | 1 : 0..N |
| vehicle_models | vehicle_generations | 1 : 0..N |
| vehicle_generations | vehicle_variants | 1 : 0..N |
| vehicle_variants | vehicle_configurations | 1 : 0..N |
| vehicle_models | vehicle_model_aliases | 1 : 0..N |
| vehicle_generations | vehicle_generation_aliases | 1 : 0..N |
| vehicle_variants | vehicle_variant_aliases | 1 : 0..N |
| vehicle_configurations | vehicle_configuration_aliases | 1 : 0..N |
| vehicle_classification_dimensions | vehicle_classification_terms | 1 : 0..N |
| vehicle_models | vehicle_model_classifications | 1 : 0..N |
| vehicle_configurations | vehicle_configuration_classifications | 1 : 0..N |
| markets | market_countries | 1 : 0..N |
| countries | market_countries | 1 : 0..N |
| markets | vehicle_market_offerings | 1 : 0..N |
| vehicle_configurations | vehicle_market_offerings | 1 : 0..N |

### Important Identity Rule

Hierarki kendaraan tetap:

`Manufacturer → Brand → Vehicle Model → Generation → Variant → Configuration`.

Market merupakan konteks tambahan, bukan bagian dari hierarchy identitas tersebut.

---

## 15.6. ERD 03 — Vehicle Specifications & Technical Components

```mermaid
erDiagram
    measurement_dimensions ||--o{ measurement_units : contains

    specification_groups ||--o{ specification_definitions : contains
    measurement_dimensions ||--o{ specification_definitions : defines

    vehicle_configurations ||--o{ configuration_specification_values : has
    specification_definitions ||--o{ configuration_specification_values : describes
    measurement_units ||--o{ configuration_specification_values : measured_in

    vehicle_configurations ||--o{ configuration_components : contains
    configuration_components ||--o{ component_specification_values : has
    specification_definitions ||--o{ component_specification_values : describes

    vehicle_configurations ||--o{ configuration_powertrain_systems : has
    vehicle_configurations ||--o{ configuration_drivetrains : uses
    configuration_components ||--o{ transmission_gear_ratios : defines

    vehicle_configurations ||--o{ vehicle_performance_measurements : tested
    vehicle_configurations ||--o{ configuration_features : equipped
    vehicle_feature_definitions ||--o{ configuration_features : assigned
```

### Main Relationships

| Relationship | Cardinality |
|---|---|
| Measurement dimension → units | 1 : 0..N |
| Specification group → definitions | 1 : 0..N |
| Vehicle configuration → specification values | 1 : 0..N |
| Specification definition → values | 1 : 0..N |
| Vehicle configuration → components | 1 : 0..N |
| Component → component specification values | 1 : 0..N |
| Vehicle configuration → powertrain systems | 1 : 0..N |
| Vehicle configuration → performance measurements | 1 : 0..N |
| Vehicle configuration → features | M : N melalui `configuration_features` |

### Important Technical Rule

Factory component dan aftermarket component memiliki identitas yang berbeda.

Factory component berada di Section 04, sedangkan aftermarket component berada di Section 11.

Keduanya dapat memiliki definisi spesifikasi yang berkaitan, tetapi tidak boleh saling menggantikan secara langsung.

---

## 15.7. ERD 04 — Provenance & Verification

```mermaid
erDiagram
    data_sources ||--o{ source_document_categories : classified
    data_sources ||--o{ source_documents : provides

    source_documents ||--o{ source_document_versions : versioned
    source_document_versions ||--o{ source_evidence : contains

    source_evidence ||--o{ catalog_evidence_links : supports
    source_evidence ||--o{ specification_evidence_links : supports

    data_review_tasks ||--o{ data_review_task_evidence : uses
    source_evidence ||--o{ data_review_task_evidence : attached

    data_conflicts ||--o{ data_conflict_evidence : includes
    source_evidence ||--o{ data_conflict_evidence : supports

    data_sources ||--o{ source_reliability_assessments : assessed
    data_sources ||--o{ data_verification_records : reviewed
```

### Main Relationship Principles

- Satu source dapat memiliki beberapa dokumen.
- Satu dokumen dapat memiliki beberapa versi.
- Satu versi dokumen dapat mendukung banyak evidence records.
- Satu evidence dapat mendukung beberapa target data melalui typed relationship tables.
- Satu conflict dapat memiliki beberapa evidence.
- Satu review task dapat menggunakan beberapa evidence.

Tabel evidence links harus tetap memakai typed foreign key sesuai target domain.

---

## 15.8. ERD 05 — Media & 3D Asset Management

```mermaid
erDiagram
    media_assets ||--o{ media_asset_versions : versioned
    media_asset_versions ||--o{ media_asset_files : contains
    media_asset_files ||--o{ media_asset_files : derives

    media_assets ||--o{ asset_rights_records : has

    source_documents ||--o{ source_document_assets : linked
    media_asset_versions ||--o{ source_document_assets : attached

    media_assets ||--o{ vehicle_media_attachments : attached

    media_assets ||--o{ vehicle_3d_asset_profiles : represents
    vehicle_3d_asset_profiles ||--o{ vehicle_3d_component_mappings : maps
    vehicle_3d_component_mappings ||--o{ vehicle_3d_hotspots : highlights
```

### Main Relationships

| Relationship | Cardinality |
|---|---|
| Media asset → versions | 1 : 0..N |
| Asset version → files | 1 : 1..N |
| Asset file → derived files | 1 : 0..N |
| Media asset → rights records | 1 : 0..N |
| Media asset → vehicle attachments | 1 : 0..N |
| Media asset → 3D profiles | 1 : 0..N |
| 3D profile → component mappings | 1 : 0..N |
| Component mapping → hotspots | 1 : 0..N |

**Catatan:** satu file dapat digunakan sebagai preview, thumbnail, optimized asset, atau supporting file tanpa membuat media asset baru untuk setiap turunan.

---

## 15.9. ERD 06 — Global Explorer & Geographic Relationships

Geographic entities dibagi menjadi beberapa kelompok.

```mermaid
erDiagram
    countries ||--o{ regions : contains
    countries ||--o{ automotive_facilities : hosts
    countries ||--o{ racing_circuits : hosts

    regions ||--o{ automotive_facilities : contains

    brands ||--o{ brand_geographic_relationships : located
    manufacturers ||--o{ manufacturer_geographic_relationships : located

    racing_circuits ||--o{ circuit_layouts : has
    circuit_layouts ||--o{ simulation_track_profiles : referenced
```

### Main Relationships

| Relationship | Cardinality |
|---|---|
| Country → regions | 1 : 0..N |
| Country → facilities | 1 : 0..N |
| Country → racing circuits | 1 : 0..N |
| Brand → geographic relationships | 1 : 0..N |
| Manufacturer → geographic relationships | 1 : 0..N |
| Circuit → circuit layouts | 1 : 0..N |
| Circuit layout → simulation track profiles | 1 : 0..N |

### Ownership Notes

`countries`, `regions`, facilities, geographic relationships, `racing_circuits`, dan `circuit_layouts` merupakan kelompok entitas Global Explorer.

`markets` dan `market_countries` tetap mengikuti Section 03 sebagai pemilik market context.

Nama fisik tabel geografis selain `racing_circuits` dan `circuit_layouts` harus mengikuti penamaan yang telah ditetapkan pada Section 07, bukan membuat variasi nama baru pada Section 15.

---

## 15.10. ERD 07 — AI Intelligence

AI merupakan domain orkestrasi yang menggunakan data dari domain lain.

Diagram berikut menunjukkan entity families secara konseptual. Nama fisik tabel dan field AI harus mengikuti struktur yang telah ditetapkan pada Section 08.

```mermaid
flowchart TB
    USER[Identity & User Context]
    REQUEST[AI Request]
    CONV[Conversation & Messages]
    CONTEXT[Context Assembly]
    KNOW[Knowledge Retrieval]
    SOURCES[Source & Evidence References]
    MEDIA[Media / Image Input]
    PROVIDER[AI Model / Runtime]
    RESPONSE[AI Response]
    EVAL[Evaluation & Quality Records]

    USER --> REQUEST
    REQUEST --> CONV
    REQUEST --> CONTEXT
    MEDIA --> REQUEST
    CONTEXT --> KNOW
    KNOW --> SOURCES
    CONTEXT --> PROVIDER
    PROVIDER --> RESPONSE
    SOURCES --> RESPONSE
    RESPONSE --> EVAL
    RESPONSE --> CONV
```

### Relationship Responsibilities

| Entity Family | Purpose |
|---|---|
| AI Requests | Menyimpan permintaan AI |
| Conversations & Messages | Menyimpan konteks percakapan |
| Context Assembly | Mengelola konteks kendaraan, pengguna, dan halaman |
| Knowledge Retrieval | Menghubungkan AI dengan knowledge sources |
| Source References | Menyimpan rujukan evidence |
| Media Inputs | Menghubungkan gambar atau file masukan |
| AI Responses | Menyimpan jawaban beserta metadata yang relevan |
| Evaluation Records | Menyimpan hasil evaluasi kualitas jika tersedia |

### AI Integrity Rules

- AI request harus memiliki context yang dapat divalidasi.
- Conversation tidak boleh dapat diakses pengguna lain.
- AI source reference harus dapat ditelusuri.
- Image input mengikuti media security dan retention.
- AI output bukan canonical vehicle data.
- Context yang melibatkan personal data harus melalui authorization.
- AI-generated information harus mempertahankan uncertainty dan provenance context.

---

## 15.11. ERD 08 — Vehicle Comparison & Simulator

```mermaid
erDiagram
    vehicle_configurations ||--o{ comparison_vehicles : selected
    vehicle_comparisons ||--o{ comparison_vehicles : contains
    vehicle_comparisons ||--o{ comparison_contexts : uses
    comparison_criteria ||--o{ comparison_criterion_mappings : maps
    comparison_result_snapshots ||--o{ comparison_result_values : contains
    comparison_result_values ||--o{ comparison_result_evidence : supported

    vehicle_comparisons ||--o{ comparison_result_snapshots : produces
    comparison_result_snapshots ||--o{ comparison_analysis_results : analyzed
    comparison_analysis_results ||--o{ comparison_highlights : highlights

    simulation_types ||--o{ simulation_sessions : defines
    simulation_sessions ||--o{ simulation_session_participants : includes
    vehicle_configurations ||--o{ simulation_session_participants : selected

    simulation_sessions ||--o{ simulation_configurations : uses
    simulation_sessions ||--o{ simulation_environment_conditions : uses
    simulation_sessions ||--o{ simulation_jobs : schedules
    simulation_sessions ||--o{ simulation_execution_runs : executes

    simulation_calculation_models ||--o{ calculation_model_versions : versioned
    calculation_model_versions ||--o{ simulation_execution_runs : calculates

    simulation_execution_runs ||--o{ simulation_results : produces
    simulation_execution_runs ||--o{ simulation_telemetry_samples : generates
    simulation_execution_runs ||--o{ simulation_replays : visualized

    racing_circuits ||--o{ circuit_layouts : contains
    circuit_layouts ||--o{ simulation_track_profiles : configured
```

### Comparison Relationships

| Entity | Relationship |
|---|---|
| Vehicle comparison → comparison vehicles | One-to-Many |
| Vehicle configuration → comparison vehicles | One-to-Many |
| Comparison → contexts | One-to-Many atau versioned relationship sesuai Section 09 |
| Comparison → result snapshots | One-to-Many |
| Result snapshot → values | One-to-Many |
| Result value → evidence | One-to-Many jika satu nilai mempunyai beberapa evidence |
| Comparison analysis → highlights | One-to-Many |

### Simulator Relationships

| Entity | Relationship |
|---|---|
| Simulation type → sessions | One-to-Many |
| Session → participants | One-to-Many |
| Vehicle configuration → participants | One-to-Many |
| Calculation model → versions | One-to-Many |
| Session → execution runs | One-to-Many |
| Execution run → results | Berdasarkan execution result lifecycle |
| Execution run → telemetry samples | One-to-Many |
| Execution run → replays | One-to-Many |
| Racing circuit → layouts | One-to-Many |
| Circuit layout → track profiles | One-to-Many |

Hubungan result harus mempertahankan execution run identity. Jika satu successful execution hanya boleh menghasilkan satu result utama, terapkan unique constraint sesuai desain Section 09.

---

## 15.12. ERD 09 — User Workspace, Maintenance & Modification

```mermaid
erDiagram
    users ||--o{ user_garage_entries : owns
    vehicle_configurations ||--o{ user_garage_entries : references

    users ||--o{ user_collections : creates
    user_collections ||--o{ user_collection_vehicle_items : contains
    user_garage_entries ||--o{ user_collection_vehicle_items : included

    users ||--o{ user_saved_vehicles : saves
    users ||--o{ user_vehicle_notes : writes
    user_garage_entries ||--o{ user_vehicle_notes : receives

    users ||--o{ user_maintenance_records : records
    user_garage_entries ||--o{ user_maintenance_records : serviced
    user_maintenance_records ||--o{ user_maintenance_record_items : contains
    user_maintenance_records ||--o{ maintenance_record_attachments : attached

    users ||--o{ user_maintenance_reminders : creates
    user_garage_entries ||--o{ user_maintenance_reminders : monitored
    user_maintenance_reminders ||--o{ maintenance_reminder_events : triggers

    users ||--o{ modification_builds : owns
    user_garage_entries ||--o{ modification_builds : customized
    modification_builds ||--o{ modification_build_items : contains
    aftermarket_components ||--o{ modification_build_items : selected
    modification_builds ||--o{ modification_build_revisions : versioned
    modification_builds ||--o{ modification_build_analysis : analyzed
```

### User Workspace Relationships

| Parent | Child | Cardinality |
|---|---|---|
| users | user_garage_entries | 1 : 0..N |
| vehicle_configurations | user_garage_entries | 1 : 0..N |
| users | user_collections | 1 : 0..N |
| user_collections | user_collection_vehicle_items | 1 : 0..N |
| user_garage_entries | user_collection_vehicle_items | 1 : 0..N |
| users | user_saved_vehicles | 1 : 0..N |
| users | user_vehicle_notes | 1 : 0..N |
| user_garage_entries | user_vehicle_notes | 1 : 0..N |

### Maintenance Relationships

| Parent | Child | Cardinality |
|---|---|---|
| users | user_maintenance_records | 1 : 0..N |
| user_garage_entries | user_maintenance_records | 1 : 0..N |
| user_maintenance_records | user_maintenance_record_items | 1 : 0..N |
| user_maintenance_records | maintenance_record_attachments | 1 : 0..N |
| users | user_maintenance_reminders | 1 : 0..N |
| user_maintenance_reminders | maintenance_reminder_events | 1 : 0..N |

### Modification Relationships

| Parent | Child | Cardinality |
|---|---|---|
| users | modification_builds | 1 : 0..N |
| user_garage_entries | modification_builds | 1 : 0..N |
| modification_builds | modification_build_items | 1 : 0..N |
| aftermarket_components | modification_build_items | 1 : 0..N |
| modification_builds | modification_build_revisions | 1 : 0..N |
| modification_builds | modification_build_analysis | 1 : 0..N |

### Critical Ownership Constraint

`user_maintenance_records.user_id` harus sesuai dengan pemilik `user_garage_entries.user_id`.

Aturan serupa berlaku untuk `modification_builds`.

---

## 15.13. ERD 10 — Learning, Editorial & Help Content

```mermaid
erDiagram
    learning_categories ||--o{ learning_paths : organizes
    learning_categories ||--o{ learning_contents : organizes

    learning_paths ||--o{ learning_path_items : contains
    learning_contents ||--o{ learning_path_items : included

    learning_contents ||--o{ learning_content_versions : versioned
    learning_content_versions ||--o{ learning_content_blocks : contains
    learning_contents ||--o{ learning_interactive_assets : uses

    automotive_terms ||--o{ automotive_term_translations : translated
    automotive_terms ||--o{ automotive_term_relations : related

    learning_contents ||--o{ learning_content_term_links : explains
    automotive_terms ||--o{ learning_content_term_links : referenced

    content_categories ||--o{ editorial_contents : organizes
    editorial_contents ||--o{ editorial_content_versions : versioned
    editorial_contents ||--o{ editorial_content_media : uses

    help_categories ||--o{ help_contents : organizes
    help_contents ||--o{ help_content_versions : versioned
    help_content_versions ||--o{ help_content_blocks : contains
```

### Learning Relationships

| Relationship | Cardinality |
|---|---|
| Learning category → learning paths | One-to-Many |
| Learning category → learning contents | One-to-Many |
| Learning path → learning contents | Many-to-Many |
| Learning content → versions | One-to-Many |
| Learning content version → blocks | One-to-Many |
| Learning content → interactive assets | One-to-Many |
| Automotive term → translations | One-to-Many |
| Learning content → terms | Many-to-Many |

### Editorial & Help Relationships

| Relationship | Cardinality |
|---|---|
| Content category → editorial contents | One-to-Many |
| Editorial content → versions | One-to-Many |
| Editorial content → media attachments | One-to-Many |
| Help category → help contents | One-to-Many |
| Help content → versions | One-to-Many |
| Help version → blocks | One-to-Many |

**Important:** Learning Content, Editorial Content, dan Help Content merupakan tiga jenis content entity yang berbeda. Ketiganya tidak boleh disatukan hanya karena sama-sama menampilkan tulisan.

---

## 15.14. ERD 11 — Administration & Platform Operations

```mermaid
erDiagram
    landing_page_sections ||--o{ landing_page_items : contains

    help_contents ||--o{ help_content_module_links : related
    onboarding_flows ||--o{ onboarding_steps : contains

    feedback_categories ||--o{ feedback_cases : classifies
    feedback_guest_contacts ||--o{ feedback_cases : submitted
    users ||--o{ feedback_cases : submits

    feedback_cases ||--o{ feedback_case_messages : contains
    feedback_cases ||--o{ feedback_case_status_history : tracks
    feedback_cases ||--o{ feedback_case_attachments : attaches
    feedback_cases ||--o{ feedback_case_resource_references : references

    notification_templates ||--o{ notification_template_versions : versioned
    notification_template_versions ||--o{ notification_dispatches : used
    notification_dispatches ||--o{ notification_delivery_attempts : delivers

    feature_flags ||--o{ feature_flag_rules : evaluates
    admin_audit_events ||--o{ admin_audit_event_changes : records

    governance_scan_runs ||--o{ governance_findings : detects

    scheduled_job_definitions ||--o{ platform_job_runs : schedules
    platform_job_runs ||--o{ platform_job_attempts : retries

    platform_incidents ||--o{ platform_incident_updates : tracks
```

### Key Relationships

- Landing page section memiliki beberapa items.
- Help content dapat dikaitkan dengan beberapa modul.
- Onboarding flow memiliki beberapa step.
- Feedback category mengelompokkan banyak case.
- Feedback case memiliki messages, status history, attachments, dan resource references.
- Notification template memiliki versions.
- Dispatch mempunyai beberapa delivery attempts.
- Feature flag memiliki beberapa rules.
- Audit event memiliki perubahan field.
- Governance scan memiliki banyak findings.
- Scheduled job definition memiliki banyak execution runs.
- Job run memiliki beberapa attempt.
- Platform incident memiliki beberapa update.

Feedback guest dan registered user tetap menggunakan aturan exactly-one-sender.

---

# PART C — FINAL DATA DICTIONARY

## 15.15. Data Dictionary Standards

Data dictionary menyediakan penjelasan mengenai setiap tabel, fungsi, serta hubungan utamanya.

Dictionary ini digunakan sebagai referensi ketika:
- Membuat schema Drizzle.
- Membuat migration.
- Membuat API endpoint.
- Menulis query.
- Membuat seed.
- Menguji relasi.
- Melakukan debugging.
- Menentukan ownership.
- Memperbarui dokumentasi.

### 15.15.1. Data Dictionary Notation

| Label | Meaning |
|---|---|
| PK | Primary Key |
| FK | Foreign Key |
| UQ | Unique Constraint |
| Nullable | Boleh NULL |
| Required | Wajib diisi |
| 1:N | One-to-Many |
| M:N | Many-to-Many |
| Logical Ref | Referensi lintas domain tanpa FK langsung |
| Optional | Relasi atau atribut opsional |

### 15.15.2. Standard Entity Columns

Sebagian besar entity menggunakan:

| Column | Type | Constraint |
|---|---|---|
| `id` | UUID | PK |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Conditional |

Tidak semua tabel harus menggunakan seluruh kolom tersebut.

Append-only logs, immutable revisions, junction tables sederhana, dan event records dapat menggunakan struktur yang berbeda.

---

## 15.16. Section 02 — Identity & Access Dictionary

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `users` | `id` | — | Identitas utama pengguna TORQMETRA |
| `user_profiles` | `id` | `user_id` → users | Informasi profil pengguna |
| `user_preferences` | `id` | `user_id` → users | Preferensi pribadi dan pengaturan pengguna |
| `user_identities` | `id` | `user_id` → users | Identity provider seperti email atau Google |
| `user_credentials` | `id` | `user_id` → users | Credential authentication dalam bentuk aman |
| `user_sessions` | `id` | `user_id` → users | Sesi pengguna dan statusnya |
| `identity_challenges` | `id` | `user_id` → users | Verification, recovery, dan OTP challenges |
| `roles` | `id` | — | Definisi role |
| `permissions` | `id` | — | Definisi permission |
| `user_roles` | PK sesuai rancangan | `user_id`, `role_id` | Hubungan user dan role |
| `role_permissions` | PK sesuai rancangan | `role_id`, `permission_id` | Permission yang dimiliki role |
| `access_plans` | `id` | — | Free, Premium, Internal Access plans |
| `entitlements` | `id` | — | Definisi hak penggunaan fitur |
| `plan_entitlements` | PK sesuai rancangan | `plan_id`, `entitlement_id` | Entitlement yang termasuk dalam plan |
| `user_plan_assignments` | `id` | `user_id`, `plan_id` | Penetapan plan kepada user |
| `entitlement_usage` | `id` | `user_id`, `entitlement_id` | Riwayat penggunaan entitlement |
| `authentication_events` | `id` | `user_id` | Riwayat autentikasi |
| `access_audit_events` | `id` | Actor/user references | Riwayat aktivitas terkait akses |

### Dictionary Rules

- `users` merupakan identity anchor seluruh personal domains.
- `user_identities` memisahkan identitas provider dari akun internal.
- `user_credentials` tidak menyimpan plaintext password.
- `user_sessions` tidak menyimpan token mentah secara sembarangan.
- `roles` dan `permissions` tidak diduplikasi pada Section 12.
- Guest tidak perlu memiliki permanent row pada `users`.

---

## 15.17. Section 03 — Automotive Catalog Dictionary

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `manufacturers` | `id` | Geographic references sesuai Section 07 | Produsen kendaraan atau organisasi pembuat |
| `manufacturer_aliases` | `id` | `manufacturer_id` | Nama alternatif produsen |
| `brands` | `id` | Geographic references sesuai Section 07 | Brand otomotif |
| `manufacturer_brand_relationships` | `id` | `manufacturer_id`, `brand_id` | Hubungan manufacturer dan brand |
| `brand_aliases` | `id` | `brand_id` | Nama alternatif brand |
| `vehicle_models` | `id` | `brand_id` | Identitas model kendaraan |
| `vehicle_model_aliases` | `id` | `vehicle_model_id` | Nama alternatif model |
| `vehicle_model_relationships` | `id` | Model relationship targets | Hubungan antar-model |
| `vehicle_generations` | `id` | `vehicle_model_id` | Generasi kendaraan |
| `vehicle_generation_aliases` | `id` | `vehicle_generation_id` | Nama atau code alternatif generasi |
| `vehicle_variants` | `id` | `vehicle_generation_id` | Variant atau trim kendaraan |
| `vehicle_variant_aliases` | `id` | `vehicle_variant_id` | Alias variant |
| `vehicle_configurations` | `id` | `vehicle_variant_id` | Konfigurasi teknis spesifik kendaraan |
| `vehicle_configuration_aliases` | `id` | `vehicle_configuration_id` | Alias konfigurasi |
| `markets` | `id` | — | Konteks pasar otomotif |
| `market_countries` | PK sesuai rancangan | `market_id`, `country_id` | Hubungan market dan country |
| `vehicle_market_offerings` | `id` | `market_id`, `vehicle_configuration_id` | Penawaran kendaraan dalam market |
| `vehicle_classification_dimensions` | `id` | — | Dimensi klasifikasi kendaraan |
| `vehicle_classification_terms` | `id` | `dimension_id` | Istilah klasifikasi |
| `vehicle_model_classifications` | PK atau ID sesuai rancangan | `vehicle_model_id`, `term_id` | Klasifikasi model |
| `vehicle_configuration_classifications` | PK atau ID sesuai rancangan | `vehicle_configuration_id`, `term_id` | Klasifikasi konfigurasi |

### Dictionary Rules

- Manufacturer berbeda dari Brand.
- Model berbeda dari Generation.
- Generation berbeda dari Variant.
- Variant berbeda dari Configuration.
- Market tidak menjadi bagian dari canonical identity hierarchy.
- Alias merupakan identifier alternatif, bukan entity utama baru.
- Historical vehicle records tetap dapat dipertahankan.

---

## 15.18. Section 04 — Vehicle Specifications Dictionary

### Measurement & Specification

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `measurement_dimensions` | `id` | — | Dimensi pengukuran seperti weight, power, torque |
| `measurement_units` | `id` | `dimension_id` | Satuan pengukuran |
| `specification_groups` | `id` | — | Kelompok spesifikasi |
| `specification_definitions` | `id` | `group_id`, `dimension_id` | Definisi atribut spesifikasi |
| `configuration_specification_values` | `id` | `vehicle_configuration_id`, `definition_id`, `unit_id` | Nilai spesifikasi kendaraan |
| `component_specification_values` | `id` | `configuration_component_id`, `definition_id`, `unit_id` | Spesifikasi komponen |

### Powertrain & Components

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `configuration_powertrain_systems` | `id` | `vehicle_configuration_id` | Sistem powertrain kendaraan |
| `configuration_components` | `id` | `vehicle_configuration_id` | Komponen standar kendaraan |
| `configuration_drivetrains` | `id` | `vehicle_configuration_id` | Konfigurasi drivetrain |
| `transmission_gear_ratios` | `id` | Component reference | Rasio gigi transmisi |
| `vehicle_performance_measurements` | `id` | `vehicle_configuration_id` | Hasil atau data pengukuran performa |

### Feature & Safety

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `vehicle_feature_categories` | `id` | Optional parent category | Kelompok fitur kendaraan |
| `vehicle_feature_definitions` | `id` | `category_id` | Definisi fitur |
| `configuration_features` | PK atau ID sesuai rancangan | `vehicle_configuration_id`, `feature_id` | Fitur yang tersedia pada konfigurasi |

### Dictionary Rules

- Semua nilai teknis harus mempertahankan konteks.
- Unit harus sesuai measurement dimension.
- Performance measurement harus membedakan manufacturer claim, independent measurement, calculation, dan estimation.
- Safety feature tidak sama dengan safety assessment.
- Harga kendaraan bukan data spesifikasi teknis inti.

---

## 15.19. Section 05 — Provenance & Verification Dictionary

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `data_source_categories` | `id` | Optional parent category | Kategori sumber |
| `data_sources` | `id` | Country dan source references jika relevan | Sumber informasi |
| `data_source_category_assignments` | PK sesuai rancangan | `source_id`, `category_id` | Hubungan sumber dan kategori |
| `source_reliability_assessments` | `id` | `source_id` | Penilaian reliabilitas sumber |
| `source_documents` | `id` | `source_id` | Dokumen sumber |
| `source_document_versions` | `id` | `source_document_id` | Versi dokumen |
| `source_evidence` | `id` | Source document/version references | Bukti informasi tertentu |
| `catalog_evidence_links` | `id` | `source_evidence_id`, typed catalog target | Evidence untuk data katalog |
| `specification_evidence_links` | `id` | `source_evidence_id`, specification target | Evidence untuk spesifikasi |
| `data_verification_records` | `id` | Target data dan reviewer references | Hasil verifikasi |
| `data_review_tasks` | `id` | Target data, assigned reviewer | Tugas review data |
| `data_review_task_evidence` | `id` | `task_id`, `source_evidence_id` | Evidence yang dipakai reviewer |
| `data_conflicts` | `id` | Target data reference | Konflik informasi |
| `data_conflict_evidence` | `id` | `conflict_id`, `source_evidence_id` | Evidence konflik |
| `specification_value_revisions` | `id` | Specification value reference | Histori perubahan spesifikasi |
| `catalog_record_revisions` | `id` | Catalog record reference | Histori perubahan katalog |
| `data_quality_issues` | `id` | Target data reference | Issue kualitas data |

### Dictionary Rules

- Source berbeda dari Document.
- Document berbeda dari Evidence.
- Evidence berbeda dari Verification.
- Conflict tidak dihilangkan hanya karena satu nilai dipilih.
- Revision mempertahankan histori.
- Data quality issue tetap dimiliki Section 05.

---

## 15.20. Section 06 — Media & 3D Assets Dictionary

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `media_assets` | `id` | Optional owner user | Logical media asset |
| `media_asset_versions` | `id` | `media_asset_id` | Versi asset |
| `media_asset_files` | `id` | `asset_version_id`, optional `parent_file_id` | File fisik dan derivative metadata |
| `vehicle_media_attachments` | `id` | `media_asset_id`, typed vehicle target | Hubungan media dan kendaraan |
| `source_document_assets` | `id` | `media_asset_version_id`, Section 05 document reference | Hubungan media dengan dokumen sumber |
| `external_media_references` | `id` | Optional thumbnail asset | Metadata video/media eksternal |
| `vehicle_3d_asset_profiles` | `id` | `media_asset_id`, vehicle target | Profil aset 3D kendaraan |
| `vehicle_3d_component_mappings` | `id` | 3D profile, configuration component | Mapping node model 3D |
| `vehicle_3d_hotspots` | `id` | Component mapping | Titik interaksi visual |
| `asset_rights_records` | `id` | `media_asset_id`, source references | Hak penggunaan asset |

### Dictionary Rules

- Logical asset berbeda dari physical file.
- Versi asset berbeda dari versi file turunannya.
- External video tidak otomatis diunduh atau disimpan sebagai binary TORQMETRA.
- Rights records harus mengikuti asset.
- Penghapusan attachment tidak otomatis menghapus logical asset.

---

## 15.21. Section 07 — Global Explorer Dictionary

Nama fisik untuk entitas geografis yang belum disebutkan eksplisit pada bagian sebelumnya harus dipertahankan sesuai penamaan final Section 07.

Entity families yang harus tersedia:

| Entity / Logical Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| Country entity (`countries`) | `id` | — | Referensi negara bersama |
| Region entity | `id` | `country_id` | Wilayah geografis |
| Brand geographic relationships | `id` | `brand_id`, geographic reference | Asal brand dan lokasi geografis |
| Manufacturer geographic relationships | `id` | `manufacturer_id`, geographic reference | Hubungan produsen dan lokasi |
| Automotive facilities | `id` | Country/region references | Fasilitas produksi, perakitan, R&D, dan lokasi industri |
| Facility source references | `id` | `source_evidence_id`, facility reference | Evidence fasilitas |
| Racing circuits (`racing_circuits`) | `id` | Geographic references | Data sirkuit |
| Circuit layouts (`circuit_layouts`) | `id` | `racing_circuit_id` | Variasi layout sirkuit |

### Dictionary Rules

- `countries` menjadi shared geographic entity.
- `markets` tetap dimiliki Section 03.
- Country of origin berbeda dari headquarters.
- Manufacturing location berbeda dari sales market.
- Historical circuits tetap dipertahankan.
- Circuit layout menjadi dasar referensi track profile simulator.

---

## 15.22. Section 08 — AI Intelligence Dictionary

AI entity names dan atribut fisik wajib mengikuti versi final Section 08.

Untuk menghindari pembuatan nama tabel baru yang berbeda dengan rancangan AI yang sudah disetujui, dictionary ini menggunakan entity group berikut sebagai klasifikasi fungsional.

| Entity Group | Primary Identifier | Important References | Description |
|---|---|---|---|
| AI Conversation | AI conversation ID | `user_id` | Identitas percakapan |
| AI Message | Message ID | Conversation ID | Isi dan histori pesan |
| AI Request | Request ID | User, conversation, context references | Permintaan AI |
| AI Context | Context ID | Vehicle/content/user references | Konteks yang disiapkan untuk AI |
| Knowledge Source | Knowledge entity ID | Section 05 evidence/document | Data sumber yang dapat digunakan AI |
| Knowledge Retrieval | Retrieval ID | Request ID, knowledge reference | Hasil pencarian konteks |
| AI Response | Response ID | Request ID | Output AI |
| AI Source Reference | Reference ID | Source evidence | Sumber pendukung jawaban |
| AI Media Input | Input ID | Section 06 media asset | Gambar atau file input |
| AI Evaluation | Evaluation ID | Request/response reference | Hasil evaluasi jika didukung |

### Dictionary Rules

- AI tidak menjadi source of truth kendaraan.
- Identitas user mengikuti Section 02.
- Media input mengikuti Section 06.
- Evidence mengikuti Section 05.
- AI request dan conversation harus menjaga privacy.
- AI response harus dapat dikaitkan dengan konteks yang benar.
- Nama tabel fisik yang sudah ditetapkan Section 08 tidak boleh diganti dengan label konseptual pada implementasi.

---

## 15.23. Section 09 — Comparison & Simulator Dictionary

### Comparison Entities

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `vehicle_comparisons` | `id` | User/creator reference | Sesi comparison |
| `comparison_vehicles` | `id` | `comparison_id`, `vehicle_configuration_id` | Kendaraan dalam comparison |
| `comparison_contexts` | `id` | `comparison_id` | Market dan kondisi comparison |
| `comparison_categories` | `id` | Optional parent | Kategori comparison |
| `comparison_criteria` | `id` | `category_id` | Kriteria perbandingan |
| `comparison_criterion_mappings` | `id` | Criterion dan specification references | Hubungan kriteria dan spesifikasi |
| `comparison_result_snapshots` | `id` | `comparison_id` | Snapshot hasil |
| `comparison_result_values` | `id` | `snapshot_id`, criterion reference | Nilai hasil |
| `comparison_result_evidence` | `id` | `result_value_id`, `source_evidence_id` | Evidence hasil |
| `comparison_analysis_results` | `id` | `snapshot_id` | Analisis hasil |
| `comparison_highlights` | `id` | `analysis_result_id` | Ringkasan perbedaan penting |

### Simulator Entities

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `simulation_types` | `id` | — | Jenis simulasi |
| `simulation_calculation_models` | `id` | — | Definisi model perhitungan |
| `calculation_model_versions` | `id` | `calculation_model_id` | Versi model |
| `calculation_model_validation_records` | `id` | Model version references | Hasil validasi model |
| `simulation_sessions` | `id` | User/creator reference | Sesi simulasi |
| `simulation_session_participants` | `id` | `simulation_session_id`, vehicle configuration | Kendaraan yang ikut simulasi |
| `simulation_vehicle_setups` | `id` | Participant reference | Setup kendaraan |
| `simulation_vehicle_input_snapshots` | `id` | Participant reference | Snapshot input simulasi |
| `simulation_configurations` | `id` | `simulation_session_id` | Parameter simulasi |
| `simulation_environment_conditions` | `id` | `simulation_session_id` | Kondisi lingkungan |
| `race_surface_profiles` | `id` | — | Profil permukaan lintasan |
| `simulation_track_profiles` | `id` | Circuit/layout references | Konfigurasi track simulasi |
| `simulation_jobs` | `id` | Session reference | Job simulasi |
| `simulation_execution_runs` | `id` | Session, model version | Eksekusi perhitungan |
| `simulation_results` | `id` | `execution_run_id` | Hasil simulasi |
| `simulation_participant_results` | `id` | Result dan participant references | Hasil per kendaraan |
| `simulation_result_metrics` | `id` | Result reference | Metrik hasil |
| `simulation_split_results` | `id` | Result/participant references | Split dan segment hasil |
| `simulation_telemetry_samples` | `id` | Execution/participant references | Data telemetry |
| `simulation_replays` | `id` | Execution/result references | Metadata replay |
| `simulation_assumptions` | `id` | Session/model references | Asumsi perhitungan |
| `simulation_data_quality_assessments` | `id` | Session/result references | Penilaian kualitas input |
| `simulation_result_evidence` | `id` | Result dan evidence references | Bukti pendukung hasil |
| `simulation_related_external_videos` | `id` | `external_media_references` | Video eksternal terkait simulasi |

### Dictionary Rules

- Comparison dan Simulator memiliki data sendiri.
- Data kendaraan tetap mengacu pada Section 03.
- Spesifikasi tetap mengacu pada Section 04.
- Simulation result mempertahankan model version dan input snapshot.
- Replay tidak menjadi sumber hasil perhitungan.
- External video menggunakan referensi media Section 06.

---

## 15.24. Section 10 — User Workspace Dictionary

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `user_garage_entries` | `id` | `user_id`, `vehicle_configuration_id` | Kendaraan dalam Personal Garage |
| `user_collections` | `id` | `user_id` | Koleksi personal |
| `user_collection_vehicle_items` | `id` | `collection_id`, `garage_entry_id` | Kendaraan dalam collection |
| `user_saved_vehicles` | `id` | `user_id`, `vehicle_configuration_id` | Saved/wishlist vehicles |
| `user_content_bookmarks` | `id` | `user_id`, typed content targets | Bookmark konten |
| `user_vehicle_notes` | `id` | `user_id`, `garage_entry_id` | Catatan personal kendaraan |
| `user_saved_comparisons` | `id` | `user_id`, comparison reference | Saved comparison |
| `user_saved_simulations` | `id` | `user_id`, session/result references | Saved simulation |
| `user_garage_modification_builds` | ID sesuai rancangan atau kandidat untuk dihapus | Garage/build references | Hubungan garage dan modification build, jika benar-benar diperlukan |
| `user_learning_progress` | `id` | `user_id`, learning content/version | Progres pembelajaran |
| `user_activity_events` | `id` | `user_id` | Riwayat aktivitas |
| `user_notifications` | `id` | `user_id` | Notification inbox |

### Dictionary Rules

- User Workspace menyimpan data personal.
- Canonical vehicle data tidak diduplikasi.
- Saved comparison dan saved simulation mengacu pada Section 09.
- Bookmark harus memiliki target yang dapat diverifikasi.
- Notification inbox dimiliki Section 10, bukan Section 12.

---

## 15.25. Section 11 — Maintenance, Modification, Learning & Content Dictionary

### Maintenance

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `maintenance_categories` | `id` | Optional parent | Kategori perawatan |
| `maintenance_tasks` | `id` | `category_id` | Definisi aktivitas perawatan |
| `vehicle_maintenance_programs` | `id` | Vehicle configuration/generation and market scope | Program perawatan |
| `maintenance_schedule_items` | `id` | `maintenance_program_id`, `maintenance_task_id` | Interval aktivitas |
| `maintenance_task_requirements` | `id` | `maintenance_task_id`, specification references | Kebutuhan teknis perawatan |
| `maintenance_procedure_steps` | `id` | `maintenance_task_id`, media reference | Langkah prosedur |
| `maintenance_evidence_links` | `id` | Target maintenance, `source_evidence_id` | Bukti panduan |
| `user_maintenance_records` | `id` | `user_id`, `garage_entry_id` | Riwayat servis pengguna |
| `user_maintenance_record_items` | `id` | `maintenance_record_id` | Detail pekerjaan servis |
| `maintenance_record_attachments` | `id` | `maintenance_record_id`, `media_asset_id` | Lampiran servis |
| `user_maintenance_reminders` | `id` | `user_id`, `garage_entry_id` | Pengingat perawatan |
| `maintenance_reminder_events` | `id` | `reminder_id`, notification reference | Riwayat pemicu pengingat |

### Modification

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `modification_categories` | `id` | Optional parent | Kategori modifikasi |
| `aftermarket_brands` | `id` | Optional country and media references | Brand aftermarket |
| `aftermarket_components` | `id` | `brand_id`, `category_id` | Produk/komponen aftermarket |
| `aftermarket_component_media` | `id` | `component_id`, `media_asset_id` | Media produk |
| `aftermarket_component_specifications` | `id` | `component_id`, specification definition | Spesifikasi produk |
| `component_compatibility_rules` | `id` | `component_id` | Aturan kompatibilitas |
| `component_compatibility_targets` | `id` | Compatibility rule, typed vehicle targets | Target kendaraan yang didukung |
| `component_compatibility_evidence` | `id` | Compatibility rule, evidence | Bukti kompatibilitas |
| `modification_impact_definitions` | `id` | Optional measurement dimension | Definisi dampak |
| `modification_impact_assessments` | `id` | Component/category/configuration | Penilaian dampak |
| `modification_impact_values` | `id` | `assessment_id`, unit | Nilai dampak |
| `modification_safety_considerations` | `id` | Component/category/configuration | Pertimbangan keselamatan |
| `modification_builds` | `id` | `user_id`, `garage_entry_id` | Konfigurasi modifikasi pengguna |
| `modification_build_items` | `id` | `build_id`, optional `component_id` | Komponen dalam build |
| `modification_build_revisions` | `id` | `build_id` | Histori perubahan build |
| `modification_build_analysis` | `id` | `build_id` | Analisis build |

### Learning

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `learning_categories` | `id` | Optional parent | Kategori pembelajaran |
| `learning_paths` | `id` | `category_id` | Jalur pembelajaran |
| `learning_path_items` | `id` | `learning_path_id`, `learning_content_id` | Materi dalam learning path |
| `learning_contents` | `id` | `category_id`, current version | Materi pembelajaran |
| `learning_content_versions` | `id` | `learning_content_id` | Versi materi |
| `learning_content_blocks` | `id` | `content_version_id`, media reference | Blok materi |
| `automotive_terms` | `id` | Optional category | Istilah glossary |
| `automotive_term_translations` | `id` | `term_id` | Terjemahan istilah |
| `automotive_term_relations` | `id` | Source and target term | Hubungan istilah |
| `learning_interactive_assets` | `id` | Learning content, media, optional 3D profile | Aset pembelajaran interaktif |
| `learning_content_vehicle_links` | `id` | Learning content dan typed vehicle target | Hubungan materi dengan kendaraan |
| `learning_content_component_links` | `id` | Learning content dan typed component target | Hubungan materi dengan komponen |
| `learning_content_term_links` | `id` | Learning content, `term_id` | Hubungan materi dan glossary |
| `learning_content_evidence_links` | `id` | Content version, `source_evidence_id` | Evidence materi |

### Editorial

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `content_categories` | `id` | Optional parent | Kategori editorial |
| `editorial_contents` | `id` | `category_id`, current version | Konten editorial |
| `editorial_content_versions` | `id` | `editorial_content_id` | Versi editorial |
| `editorial_content_media` | `id` | `editorial_content_id`, `media_asset_id` | Media editorial |

---

## 15.26. Section 12 — Administration & Operations Dictionary

### Dashboard & Administration

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `admin_dashboard_snapshots` | `id` | — | Snapshot statistik dashboard; opsional |
| `admin_content_review_tasks` | `id` | Reviewer user, logical content target | Tugas review lintas domain |
| `admin_content_review_decisions` | `id` | `review_task_id`, reviewer | Keputusan review |

### Landing Page, Help & Onboarding

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `landing_page_sections` | `id` | `created_by` | Section landing page |
| `landing_page_items` | `id` | `section_id`, optional `media_asset_id`, logical content target | Item landing page |
| `help_categories` | `id` | Optional parent | Kategori bantuan |
| `help_contents` | `id` | `category_id`, current version | Konten Help Center |
| `help_content_versions` | `id` | `help_content_id` | Versi konten bantuan |
| `help_content_blocks` | `id` | `content_version_id`, media reference | Blok konten bantuan |
| `help_content_module_links` | `id` | `help_content_id` | Hubungan bantuan dan module |
| `onboarding_flows` | `id` | — | Konfigurasi onboarding |
| `onboarding_steps` | `id` | `flow_id`, media reference | Langkah onboarding |

### Feedback

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `feedback_categories` | `id` | Optional parent | Kategori feedback |
| `feedback_guest_contacts` | `id` | — | Informasi kontak guest secara terpisah |
| `feedback_cases` | `id` | Category, optional registered/guest sender, optional assignee | Case feedback |
| `feedback_case_messages` | `id` | `feedback_case_id`, optional author | Percakapan dan tanggapan |
| `feedback_case_status_history` | `id` | `feedback_case_id`, optional actor | Histori status |
| `feedback_case_attachments` | `id` | `feedback_case_id`, `media_asset_id` | Lampiran laporan |
| `feedback_case_resource_references` | `id` | `feedback_case_id`, logical resource target | Sumber daya yang dilaporkan |

### Notification Management

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `notification_templates` | `id` | — | Master template |
| `notification_template_versions` | `id` | `template_id` | Versi template per bahasa/kanal |
| `notification_dispatches` | `id` | `template_version_id`, optional actor | Proses distribusi |
| `notification_delivery_attempts` | `id` | `dispatch_id`, optional recipient, inbox reference | Percobaan pengiriman |

### Configuration & Audit

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `platform_settings` | `id` | Optional updater | Dynamic settings |
| `feature_flags` | `id` | Optional creator | Definisi fitur |
| `feature_flag_rules` | `id` | `feature_flag_id` | Aturan aktivasi fitur |
| `platform_configuration_revisions` | `id` | Optional actor, logical configuration target | Snapshot perubahan konfigurasi |
| `admin_audit_events` | `id` | `actor_user_id` | Audit tindakan administratif |
| `admin_audit_event_changes` | `id` | `audit_event_id` | Detail perubahan field |

### Governance & Operations

| Entity / Table | Primary Key | Important Foreign Keys | Description |
|---|---|---|---|
| `governance_scan_runs` | `id` | Optional triggering user | Proses pemeriksaan |
| `governance_findings` | `id` | `scan_run_id`, logical target reference | Temuan governance |
| `supported_locales` | `id` | — | Bahasa yang didukung |
| `scheduled_job_definitions` | `id` | Optional creator | Definisi scheduled job |
| `platform_job_runs` | `id` | Optional `job_definition_id`, optional trigger actor | Execution history |
| `platform_job_attempts` | `id` | `job_run_id` | Riwayat retry |
| `platform_incidents` | `id` | Optional creator | Insiden platform |
| `platform_incident_updates` | `id` | `incident_id`, optional author | Riwayat insiden |

---

## 15.27. Section 13–14 — Cross-Domain & Supporting Database Entities

Tidak semua struktur pada Section 13 dan Section 14 merupakan entity bisnis TORQMETRA.

Sebagian adalah tabel pendukung yang hanya diperlukan jika suatu pola implementasi benar-benar digunakan.

| Entity / Table | Owner / Concern | Description | Status |
|---|---|---|---|
| `domain_event_outbox` | Cross-domain communication | Event yang menunggu dikirim | Optional implementation pattern |
| `domain_event_consumptions` | Event processing | Riwayat pemrosesan consumer | Optional implementation pattern |
| `data_import_batches` | Data ingestion | Riwayat import batch | Gunakan satu implementasi bersama Section 05 jika tersedia |
| `data_import_errors` | Data ingestion | Kesalahan import | Gunakan satu implementasi bersama Section 05 jika tersedia |
| `admin_dashboard_snapshots` | Administration | Snapshot statistik dashboard | Optional |
| `platform_job_runs` | Operations | Monitoring pekerjaan platform | Implementasikan hanya untuk scope lintas platform |
| Database migration metadata | Database infrastructure | Versi migration | Dikelola migration tooling |
| Backup metadata | Infrastructure | Informasi proses backup | Tidak wajib menjadi tabel product domain |

### Supporting Entity Rules

- Jangan membuat tabel hanya karena suatu pola arsitektur disebutkan sebagai opsi.
- Entity infrastructure harus dibedakan dari entity bisnis.
- Satu fungsi tidak boleh memiliki dua tabel utama yang mencatat hal identik.
- Jika suatu kemampuan sudah dimiliki Section 05 atau Section 09, gunakan domain tersebut.

---

# PART D — FINAL CROSS-DOMAIN RELATIONSHIP MATRIX

## 15.28. Main Entity Relationship Matrix

Matriks ini memperlihatkan hubungan paling penting dari sudut pandang implementasi.

| Source Entity | Target Entity | Relationship | Integrity Rule |
|---|---|---|---|
| `users` | `user_garage_entries` | 1:N | Garage ownership |
| `users` | `user_collections` | 1:N | Collection ownership |
| `users` | `user_maintenance_records` | 1:N | Record ownership |
| `users` | `modification_builds` | 1:N | Build ownership |
| `users` | `user_learning_progress` | 1:N | Learning progress ownership |
| `brands` | `vehicle_models` | 1:N | Canonical identity |
| `vehicle_models` | `vehicle_generations` | 1:N | Generation hierarchy |
| `vehicle_generations` | `vehicle_variants` | 1:N | Variant hierarchy |
| `vehicle_variants` | `vehicle_configurations` | 1:N | Configuration hierarchy |
| `vehicle_configurations` | `configuration_specification_values` | 1:N | Technical specification |
| `vehicle_configurations` | `configuration_components` | 1:N | Factory components |
| `vehicle_configurations` | `user_garage_entries` | 1:N | Vehicle reference |
| `vehicle_configurations` | `comparison_vehicles` | 1:N | Comparison input |
| `vehicle_configurations` | `simulation_session_participants` | 1:N | Simulation input |
| `source_evidence` | Evidence link tables | 1:N | Provenance |
| `media_assets` | Attachment tables | 1:N | Asset reuse |
| `racing_circuits` | `circuit_layouts` | 1:N | Circuit identity |
| `circuit_layouts` | `simulation_track_profiles` | 1:N | Simulation track |
| `vehicle_comparisons` | `comparison_result_snapshots` | 1:N | Historical result |
| `simulation_sessions` | `simulation_execution_runs` | 1:N | Simulation execution |
| `simulation_execution_runs` | `simulation_results` | 1:N atau 1:1 sesuai run model | Execution integrity |
| `simulation_execution_runs` | `simulation_telemetry_samples` | 1:N | Telemetry |
| `user_garage_entries` | `user_maintenance_records` | 1:N | Ownership |
| `user_garage_entries` | `modification_builds` | 1:N | Build ownership |
| `aftermarket_components` | Compatibility rules | 1:N | Fitment |
| `learning_contents` | `learning_content_versions` | 1:N | Content history |
| `learning_contents` | `user_learning_progress` | 1:N | Learning activity |
| `feedback_cases` | `feedback_case_messages` | 1:N | Support history |
| `notification_dispatches` | `notification_delivery_attempts` | 1:N | Delivery tracking |

---

# PART E — FINAL RECONCILIATION & NORMALIZATION

## 15.29. Cross-Section Consistency Decisions

Bagian ini penting untuk memastikan rancangan dari 14 section sebelumnya tidak memiliki duplikasi atau kontradiksi ketika disatukan.

### 15.29.1. Geographic Ownership

**Problem:** Market dan Country digunakan oleh beberapa domain.

**Final rule:**
- Country entity dimiliki Section 07.
- Market entity dimiliki Section 03.
- `market_countries` dimiliki Section 03.
- Data source dapat mengacu pada country melalui FK.
- Geographic location tidak boleh disimpan sebagai salinan master country pada setiap domain.

### 15.29.2. Factory Components vs. Aftermarket Components

**Problem:** Komponen kendaraan terdapat pada Section 04 dan Section 11.

**Final rule:**

| Entity | Owner |
|---|---|
| Factory engine | Section 04 |
| Factory motor | Section 04 |
| Factory transmission | Section 04 |
| Factory drivetrain component | Section 04 |
| Aftermarket turbocharger | Section 11 |
| Aftermarket exhaust | Section 11 |
| Aftermarket suspension | Section 11 |

Kedua domain dapat saling mengacu, tetapi tidak berbagi satu master component table untuk dua konsep berbeda tersebut.

### 15.29.3. Data Import Ownership

**Problem:** Section 05 memiliki data quality dan import-related workflow, sedangkan Section 12 menangani platform operations.

**Final rule:**
- Import data otomotif dan proses evidence menjadi bagian provenance/data-ingestion domain.
- Section 12 boleh memantau proses import melalui administrative dashboard.
- `data_import_batches` dan `data_import_errors` tidak boleh dibuat dua kali di domain berbeda.
- Jika sudah tersedia mekanisme import pada Section 05, gunakan tabel tersebut.

### 15.29.4. Modification Build Ownership

**Problem:** Section 10 memiliki `user_garage_modification_builds`, sedangkan Section 11 memiliki `modification_builds` dan `garage_entry_id`.

**Final decision:**

`modification_builds` pada Section 11 menjadi sumber data utama.

Relasi ke Personal Garage menggunakan:

```text
modification_builds.garage_entry_id
```

Relasi ke pemilik menggunakan:

```text
modification_builds.user_id
```

Dengan struktur tersebut, tabel tambahan `user_garage_modification_builds` tidak diperlukan untuk baseline satu-build-to-one-garage-entry.

Jika di masa depan satu build harus digunakan oleh beberapa garage entries atau kendaraan berbeda, hubungan tersebut dapat dikembangkan menjadi many-to-many melalui junction table yang benar-benar diperlukan.

**Hasil:** tidak ada dua tabel yang menyimpan hubungan build dan garage yang sama.

### 15.29.5. Content Bookmark Ownership

**Problem:** `user_content_bookmarks` pada Section 10 perlu menunjuk beberapa jenis konten.

**Final decision:**

Gunakan typed target foreign keys, bukan satu generic `content_id` yang tidak dapat divalidasi.

Target yang didukung:

- `learning_content_id`
- `editorial_content_id`
- `help_content_id`

Constraint:

```sql
CHECK (
    num_nonnulls(
        learning_content_id,
        editorial_content_id,
        help_content_id
    ) = 1
);
```

Relasi bookmark tetap memiliki:
- `user_id`.
- Target content.
- `created_at`.

Konten utama tetap dimiliki Section 11 atau Section 12.

### 15.29.6. Learning Progress & Content Version

**Problem:** Learning progress harus tetap bermakna ketika materi diperbarui.

**Final rule:**

`user_learning_progress` minimal perlu mempertahankan:

- `user_id`.
- `learning_content_id`.
- `last_version_id` jika progres terikat pada versi.
- Progress status.
- Last position.
- Last activity timestamp.

`last_position` boleh memakai JSONB, tetapi struktur harus divalidasi berdasarkan jenis materi.

Perubahan versi tidak otomatis menghapus progress lama.

### 15.29.7. Notification Ownership

**Problem:** Notification inbox berada di Section 10, sedangkan delivery management berada di Section 12.

**Final rule:**

| Function | Owner |
|---|---|
| User inbox | Section 10 |
| Read/unread status | Section 10 |
| Notification templates | Section 12 |
| Notification dispatch | Section 12 |
| Email delivery attempt | Section 12 |
| Domain notification trigger | Source domain |

Retry pengiriman tidak boleh membuat duplicate inbox notification.

### 15.29.8. Background Job Ownership

**Problem:** Section 09 memiliki `simulation_jobs`, sedangkan Section 12 memiliki `platform_job_runs`.

**Final rule:**

- `simulation_jobs` mengelola pekerjaan simulasi sebagai bagian domain simulator.
- AI-specific jobs tetap berada pada AI domain.
- Media processing mengikuti domain media dan infrastructure.
- `platform_job_runs` hanya digunakan untuk scheduled dan operational jobs yang memang dikelola Section 12.

Jangan menyimpan satu simulation job pada dua tabel seolah-olah keduanya mempunyai lifecycle yang sama.

Section 12 boleh menampilkan monitoring lintas-domain melalui status dan reference.

### 15.29.9. Feedback Identity

**Final rule:**

Satu feedback case harus memiliki tepat satu jenis pengirim:

- Registered user.
- Guest contact.

Constraint harus memastikan salah satu, bukan keduanya dan bukan tidak ada sama sekali.

### 15.29.10. Simulation Result Ownership

**Final rule:**

Setiap simulation result harus dapat ditelusuri ke execution run yang valid.

Jika result memiliki participant-level records, data tersebut juga harus berasal dari participant yang termasuk pada execution/session yang sama.

Saved simulation di Section 10 tidak boleh menghubungkan session dan result dari dua simulasi berbeda.

---

## 15.30. Entity Ownership & Lifecycle Reference

Tabel ini merangkum siapa yang berwenang mengelola data dan aturan lifecycle utamanya.

| Entity Group | Owner | Read Access | Update Authority | Lifecycle |
|---|---|---|---|---|
| User Identity | Section 02 | Authorized domains | Identity service | Account lifecycle |
| Vehicle Catalog | Section 03 | Public/authorized domains | Catalog service | Published, deprecated, archived |
| Vehicle Specifications | Section 04 | Public/authorized domains | Specification service | Revision-based |
| Source Evidence | Section 05 | Authorized domains | Provenance service | Verified, outdated, archived |
| Media Assets | Section 06 | Public/private according to rights | Media service | Processing, available, archived |
| Geographic Data | Section 07 | Public/authorized domains | Geography service | Active/historical |
| AI Records | Section 08 | User/domain authorization | AI service | Request and conversation retention |
| Comparison Results | Section 09 | Owner/authorized access | Comparison service | Snapshot lifecycle |
| Simulation Results | Section 09 | Owner/authorized access | Simulation service | Execution lifecycle |
| Personal Garage | Section 10 | Resource owner | Workspace service | User lifecycle |
| Maintenance Records | Section 11 | Resource owner | Maintenance service | Historical lifecycle |
| Modification Builds | Section 11 | Resource owner/shared access if supported | Modification service | Build lifecycle |
| Learning Content | Section 11 | According to publication status | Learning service | Version lifecycle |
| Editorial Content | Section 11 | According to publication status | Editorial service | Version lifecycle |
| Help Content | Section 12 | Public/authorized | Help content service | Publication lifecycle |
| Feedback | Section 12 | Submitter and authorized support | Feedback service | Case lifecycle |
| Notification Dispatch | Section 12 | Authorized operations | Notification service | Delivery lifecycle |
| Audit | Section 12 | Authorized internal access | Append-only audit service | Retention lifecycle |
| Database Migrations | Infrastructure | Engineering roles | Migration tooling | Version controlled |

---

# PART F — IMPLEMENTATION REFERENCE

## 15.31. Recommended Logical Schema Organization

Seluruh domain dapat diimplementasikan pada PostgreSQL dengan logical boundaries yang jelas.

Contoh pengelompokan:

```text
database/
â”‚
â”œâ”€â”€ schema/
â”‚   â”œâ”€â”€ identity/
â”‚   â”œâ”€â”€ automotive-catalog/
â”‚   â”œâ”€â”€ vehicle-specifications/
â”‚   â”œâ”€â”€ provenance/
â”‚   â”œâ”€â”€ media-assets/
â”‚   â”œâ”€â”€ global-explorer/
â”‚   â”œâ”€â”€ ai-intelligence/
â”‚   â”œâ”€â”€ comparison/
â”‚   â”œâ”€â”€ simulator/
â”‚   â”œâ”€â”€ user-workspace/
â”‚   â”œâ”€â”€ maintenance/
â”‚   â”œâ”€â”€ modification/
â”‚   â”œâ”€â”€ learning/
â”‚   â”œâ”€â”€ content/
â”‚   â””â”€â”€ administration/
â”‚
â”œâ”€â”€ migrations/
â”‚
â”œâ”€â”€ seeds/
â”‚   â”œâ”€â”€ reference-data/
â”‚   â”œâ”€â”€ identity/
â”‚   â”œâ”€â”€ development/
â”‚   â””â”€â”€ testing/
â”‚
â””â”€â”€ tests/
    â”œâ”€â”€ schema/
    â”œâ”€â”€ constraints/
    â”œâ”€â”€ relationships/
    â”œâ”€â”€ migrations/
    â””â”€â”€ integrity/
```

Ini merupakan organization reference untuk repository.

Nama folder dan penempatan source schema dapat menyesuaikan implementasi Drizzle ORM, tetapi setiap domain tetap harus memiliki ownership yang jelas.

### 15.31.1. Schema Ownership

Setiap domain bertanggung jawab terhadap:
- Definisi tabel.
- Field.
- Constraints.
- Indexes.
- Query operations.
- Domain validation.
- Migration changes.
- Domain tests.

Domain lain tidak boleh mengubah schema internal tanpa koordinasi dan kontrak yang jelas.

### 15.31.2. Migration Organization

Migration harus:
- Menggunakan urutan yang stabil.
- Disimpan pada version control.
- Diuji pada development dan staging.
- Memiliki recovery strategy.
- Mempertahankan histori schema.
- Tidak diubah diam-diam setelah diterapkan pada environment bersama.

---

## 15.32. Drizzle ORM Implementation Mapping

Database implementation TORQMETRA menggunakan PostgreSQL dan Drizzle ORM.

Tabel pada data model nantinya akan diterjemahkan ke dalam:

1. Table definitions.
2. Column definitions.
3. Primary key.
4. Foreign key.
5. Unique constraints.
6. Check constraints.
7. Indexes.
8. Relations.
9. Migration files.
10. TypeScript inferred types.

### Example: Vehicle Catalog

Berikut contoh konseptual bentuk schema.

```typescript
import {
  pgTable,
  uuid,
  varchar,
  timestamp
} from "drizzle-orm/pg-core";

export const brands = pgTable("brands", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", {
    length: 160
  }).notNull(),

  slug: varchar("slug", {
    length: 180
  }).notNull().unique(),

  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true
  }).defaultNow().notNull()
});
```

Contoh tersebut hanya menunjukkan pemetaan konsep ke Drizzle ORM.

Implementasi final harus mengikuti:
- Tipe data yang ditetapkan.
- Nama kolom final.
- Foreign key.
- Composite constraints.
- Index plan.
- Domain ownership.
- Migration strategy.

Jangan langsung menganggap contoh kode ini sebagai schema final seluruh tabel.

### 15.32.1. ORM Rules

- Schema TypeScript harus mencerminkan database actual schema.
- Relations ORM tidak menggantikan foreign key database.
- Business validation tetap dijalankan pada backend.
- Complex PostgreSQL constraints dapat menggunakan SQL migration.
- Inferred types digunakan untuk mengurangi ketidaksesuaian model data.
- Migration harus diperiksa sebelum diterapkan.
- Jangan menjadikan ORM sebagai satu-satunya mekanisme integritas data.

---

## 15.33. Data Dictionary Usage in Development

Setiap kali developer membuat fitur baru, data dictionary harus digunakan sebagai referensi.

### Example 1 — Vehicle Detail

Kebutuhan:
Menampilkan halaman detail kendaraan.

Data yang dibutuhkan:

```text
brands
   |
   v
vehicle_models
   |
   v
vehicle_generations
   |
   v
vehicle_variants
   |
   v
vehicle_configurations
   |
   v
configuration_specification_values
```

Developer harus mengetahui tabel mana yang menjadi pemilik masing-masing informasi.

Jangan membuat satu tabel `vehicle_details` yang menyalin semua data tanpa aturan.

### Example 2 — Add to Garage

Kebutuhan:
Pengguna menyimpan kendaraan ke Personal Garage.

Data yang digunakan:

```text
users
  |
  v
user_garage_entries
  |
  +---- vehicle_configurations
```

Backend memeriksa:
- User valid.
- Vehicle configuration valid.
- Ownership.
- Status konfigurasi.
- Duplicate policy.

### Example 3 — AI Vehicle Identification

Kebutuhan:
Pengguna mengunggah gambar kendaraan.

Relasi:

```text
users
  |
  v
media_assets
  |
  v
AI image input
  |
  v
AI request
  |
  v
Vehicle identity candidates
  |
  v
vehicle_models / generations / variants
```

AI memberikan kemungkinan identitas kendaraan, bukan langsung membuat canonical entity.

### Example 4 — Simulation

Kebutuhan:
Pengguna menjalankan simulasi kendaraan.

Relasi:

```text
vehicle_configurations
  |
  v
simulation_session_participants
  |
  v
simulation_vehicle_input_snapshots
  |
  v
simulation_execution_runs
  |
  v
simulation_results
  |
  v
user_saved_simulations
```

Input dan model calculation harus tetap dapat ditelusuri.

### Example 5 — Maintenance

Kebutuhan:
Pengguna mencatat penggantian oli.

Relasi:

```text
users
  |
  v
user_garage_entries
  |
  v
user_maintenance_records
  |
  v
user_maintenance_record_items
```

Jika aktivitas memerlukan foto nota, gunakan:

```text
maintenance_record_attachments
            |
            v
       media_assets
```

Data maintenance reference tetap berada pada tabel referensi yang dimiliki Section 11.

---

# PART G — FINAL VALIDATION & ACCEPTANCE

## 15.34. Final Data Model Validation Checklist

Sebelum `DATA_MODEL.md` dianggap siap digunakan dalam implementasi, lakukan pemeriksaan berikut.

### A. Foundation & Architecture

- [ ] Seluruh entity memiliki domain ownership.
- [ ] Canonical data dan personal data terpisah.
- [ ] Setiap domain memiliki tanggung jawab jelas.
- [ ] Tidak terdapat master entity ganda.
- [ ] Struktur logical domain sesuai architecture.
- [ ] Entity ID menggunakan identifier yang stabil.

### B. Automotive Catalog

- [ ] Manufacturer berbeda dari Brand.
- [ ] Model, Generation, Variant, dan Configuration terpisah.
- [ ] Alias tidak membuat duplicate entity.
- [ ] Market berbeda dari Country.
- [ ] Vehicle offering memiliki context yang tepat.
- [ ] Historical identity tetap dapat dipertahankan.

### C. Technical Specifications

- [ ] Specification definitions terstruktur.
- [ ] Measurement dimensions dan units konsisten.
- [ ] Powertrain mengikuti jenis kendaraan.
- [ ] Performance measurement memiliki method context.
- [ ] Factory components berbeda dari aftermarket components.
- [ ] Missing values mempunyai status yang jelas.

### D. Provenance & Media

- [ ] Source, Document, dan Evidence dipisahkan.
- [ ] Verification dapat ditelusuri.
- [ ] Conflict tetap dipertahankan.
- [ ] Media asset dan physical files terpisah.
- [ ] Version dan derivative files memiliki hubungan valid.
- [ ] Rights dan usage restrictions diperiksa.

### E. AI & Simulation

- [ ] AI memiliki user/context authorization.
- [ ] AI source references dapat ditelusuri.
- [ ] AI tidak menulis langsung ke canonical data.
- [ ] Simulator menggunakan deterministic calculation model.
- [ ] Input snapshots dipertahankan.
- [ ] Result dan telemetry dapat ditelusuri.
- [ ] Replay tidak mengubah hasil.

### F. User Workspace

- [ ] Personal Garage memiliki owner.
- [ ] Saved resources memiliki authorization.
- [ ] Collection relationships valid.
- [ ] Maintenance records sesuai garage ownership.
- [ ] Modification builds sesuai garage ownership.
- [ ] Bookmarks memiliki typed targets.
- [ ] Learning progress memiliki content context.
- [ ] Notification inbox terpisah dari delivery dispatch.

### G. Maintenance, Modification & Content

- [ ] Maintenance schedules memiliki applicability context.
- [ ] Maintenance history terpisah dari maintenance guidance.
- [ ] Component compatibility mempunyai target jelas.
- [ ] Modification build tidak mengubah canonical vehicle identity.
- [ ] Learning content memiliki versioning.
- [ ] Glossary dan localization jelas.
- [ ] Editorial dan Help Center tidak tercampur dengan learning.

### H. Administration & Operations

- [ ] Admin menggunakan permission Section 02.
- [ ] Review workflow mengacu pada domain pemilik.
- [ ] Feedback memiliki reference code dan history.
- [ ] Guest dan registered sender dibedakan.
- [ ] Notification retry idempotent.
- [ ] Feature flags bukan authorization.
- [ ] Audit bersifat append-only.
- [ ] Background jobs memiliki ownership jelas.
- [ ] Governance tidak menduplikasi data quality issues.

### I. Database Implementation

- [ ] Primary keys valid.
- [ ] Foreign keys valid.
- [ ] Unique constraints sesuai kebutuhan.
- [ ] Check constraints sesuai business rules.
- [ ] NULL dan default mempunyai semantik jelas.
- [ ] Index memiliki tujuan query.
- [ ] Migration tersedia.
- [ ] Migration telah diuji.
- [ ] Data retention ditetapkan sesuai domain.
- [ ] Backup dan restore diuji.
- [ ] Query dan ownership memiliki automated tests.

---

## 15.35. Final Open Decisions Register

Berikut daftar keputusan yang belum boleh dianggap selesai hanya karena `DATA_MODEL.md` telah selesai disusun.

| ID | Area | Pending Decision | Related Section |
|---|---|---|---|
| DM-OD-01 | Vehicle Identity | Final boundary antara Variant dan Configuration untuk seluruh jenis kendaraan | 03 |
| DM-OD-02 | Global Coverage | Prioritas coverage vehicle dan market awal | 03, 07 |
| DM-OD-03 | Specifications | Standard specification coverage per powertrain | 04 |
| DM-OD-04 | Measurement | Canonical unit and conversion rules | 04, 14 |
| DM-OD-05 | Verification | Data publication eligibility | 05 |
| DM-OD-06 | Media | Format, size cap, and media quality standards | 06 |
| DM-OD-07 | 3D | Format and quality requirements | 06 |
| DM-OD-08 | Geospatial | Final geographic schema and geospatial query strategy | 07 |
| DM-OD-09 | AI | Final AI model, retrieval, and knowledge implementation | 08 |
| DM-OD-10 | Comparison | Detailed criteria and result retention | 09 |
| DM-OD-11 | Simulator | Physics formulas, input parameters, and validation dataset | 09 |
| DM-OD-12 | Workspace | Multiple physical vehicles with identical configurations | 10 |
| DM-OD-13 | Workspace | Public sharing and collection visibility policies | 10 |
| DM-OD-14 | Maintenance | Data coverage and maintenance source policy | 11 |
| DM-OD-15 | Modification | Compatibility verification and aftermarket catalog policy | 11 |
| DM-OD-16 | Learning | Localization and content revision policy | 11 |
| DM-OD-17 | Administration | Final role and permission matrix | 02, 12 |
| DM-OD-18 | Operations | Retention, backup, RPO, and RTO | 12, 14 |
| DM-OD-19 | Database | Physical schema separation per domain | 14 |
| DM-OD-20 | Database | Partitioning and advanced indexing threshold | 14 |
| DM-OD-21 | Integration | Event contracts and outbox adoption | 13, 14 |

### Decision Management

Setiap keputusan harus memiliki:
- Decision ID.
- Area.
- Context.
- Options jika relevan.
- Selected approach.
- Rationale.
- Status.
- Related section.
- Implementation impact.

Status keputusan:
- Open.
- Under Review.
- Approved.
- Rejected.
- Deferred.
- Superseded.

Keputusan yang belum disetujui tidak boleh diam-diam menjadi aturan implementasi.

---

## 15.36. Final Data Model Governance

`DATA_MODEL.md` harus menjadi acuan utama ketika terdapat perubahan pada schema database.

### Rules

1. Perubahan tabel harus memperbarui bagian domain pemilik.
2. Perubahan relationship harus memperbarui ERD terkait.
3. Perubahan field penting harus memperbarui data dictionary.
4. Penambahan FK harus disertai ownership dan referential action.
5. Perubahan lifecycle harus diselaraskan dengan Section 14.
6. Perubahan domain boundary harus diselaraskan dengan ARCHITECTURE.
7. Perubahan fitur harus memiliki hubungan dengan PRD requirement.
8. Perubahan besar harus memiliki decision record jika memengaruhi desain sistem.
9. Schema migration harus mengikuti dokumentasi yang disetujui.
10. Dokumentasi dan actual database harus dijaga tetap sinkron.

### Documentation Synchronization

| Project Document | Responsibility |
|---|---|
| `README.md` | Project overview |
| `PRD.md` | Product requirements |
| `DESIGN.md` | UI/UX behavior |
| `ARCHITECTURE.md` | System and domain boundaries |
| `TECH_STACK.md` | Approved technology |
| `DATA_MODEL.md` | Entities, relationships, constraints, dictionary |
| `API_SPECIFICATION.md` | API contracts |
| `SECURITY_ARCHITECTURE.md` | Security and privacy controls |
| `TESTING_STRATEGY.md` | Testing and acceptance |
| `GitHub Issues/Projects & PRD.md` | Implementation phases |
| `DEPLOYMENT_OPERATIONS.md` | Deployment and operations |
| `DATA_SOURCES.md` | Automotive data sources |
| `ASSET_LICENSES.md` | Media and asset rights |

---

## 15.37. Final Data Model Principles

Seluruh rancangan database TORQMETRA harus mematuhi prinsip berikut:

1. **Single Source of Truth:** setiap data memiliki pemilik utama.
2. **Stable Identity:** setiap entity memiliki identifier internal yang stabil.
3. **Clear Domain Boundaries:** domain tidak mengambil alih data domain lain.
4. **Explicit Relationships:** setiap hubungan memiliki cardinality dan aturan.
5. **Referential Integrity:** hubungan utama divalidasi pada database.
6. **Ownership Integrity:** seluruh personal resources memiliki pemilik dan otorisasi.
7. **Canonical Vehicle Identity:** identitas kendaraan tidak dicampur dengan modifikasi.
8. **Technical Accuracy:** spesifikasi memiliki konteks, satuan, dan status.
9. **Evidence Traceability:** informasi penting dapat ditelusuri ke sumber.
10. **Media Separation:** metadata dan binary files dikelola secara terpisah.
11. **AI Transparency:** AI tidak dianggap sebagai sumber data kanonis.
12. **Deterministic Simulation:** hasil numerik simulator berasal dari calculation engine.
13. **Historical Preservation:** snapshot dan revision mempertahankan histori.
14. **User Data Protection:** data personal dilindungi dengan benar.
15. **Controlled Lifecycle:** archive, retention, anonymization, dan deletion mempunyai aturan.
16. **Safe Migration:** perubahan schema dapat ditelusuri dan dipulihkan.
17. **Purposeful Indexing:** index dibuat berdasarkan kebutuhan query.
18. **Reliable Integration:** komunikasi lintas domain mempertimbangkan transaction dan idempotency.
19. **Tested Data Integrity:** hubungan, constraints, dan ownership diuji.
20. **Documentation Consistency:** dokumen proyek dan database actual selalu diselaraskan.

---

# 15.38. Final Document Completion

Dengan terselesaikannya Section 15, seluruh struktur utama `DATA_MODEL.md` telah memiliki pembagian berikut:

| Section | Title | Scope |
|---|---|---|
| 01 | Data Modeling Foundation | Principles & Architecture |
| 02 | Identity & Access Data Model | Account & Authorization |
| 03 | Automotive Catalog & Vehicle Identity | Vehicle Master Data |
| 04 | Vehicle Specifications & Technical Attributes | Technical Data |
| 05 | Data Sources, Provenance & Verification | Data Trust |
| 06 | Media, Documents & 3D Asset Data | Media Infrastructure |
| 07 | Global Explorer & Geographical Data | Geographic Intelligence |
| 08 | AI Intelligence & Knowledge | AI Context & Knowledge |
| 09 | Vehicle Comparison & Simulator | Analysis & Simulation |
| 10 | User Workspace, Garage & Ownership | Personal Data |
| 11 | Maintenance, Modification, Tuning, Learning & Content | Automotive Services & Content |
| 12 | Administration & Platform Operations | Administration & Operations |
| 13 | Cross-Domain Relationships & Data Integrity | System Integration |
| 14 | Database Constraints, Indexing & Lifecycle Rules | Database Engineering |
| 15 | Final ERD & Data Dictionary | Consolidated Reference |

### Final Completion Criteria

Dokumen dapat dinyatakan selesai secara dokumentasi setelah:

- Semua 15 section telah disetujui.
- Entity names konsisten.
- ERD dan dictionary telah direkonsiliasi.
- Open Decisions telah dicatat.
- Ownership dan integrity rules jelas.
- Tidak ada duplikasi domain yang tidak disengaja.
- Struktur siap diterjemahkan ke schema implementation.

**Catatan:** penyelesaian dokumentasi tidak berarti seluruh open decisions telah diselesaikan atau seluruh database sudah diimplementasikan. Keduanya merupakan tahapan kerja yang berbeda.