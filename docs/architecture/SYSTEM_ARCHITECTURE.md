# SYSTEM_ARCHITECTURE.md
# TORQMETRA — System Architecture

**Document:** System Architecture  
**Project:** TORQMETRA  
**Version:** 1.0  
**Status:** Architecture Baseline  
**Related Documents:** `PROJECT_OVERVIEW.md`, `PRD.md`, `TECH_STACK.md`, `DATA_MODEL.md`

---

# 1. Introduction

## 1.1 Purpose

Dokumen ini mendefinisikan arsitektur sistem TORQMETRA secara menyeluruh, mulai dari antarmuka pengguna hingga infrastruktur yang menjalankan aplikasi.

Tujuannya adalah memastikan seluruh fitur dan komponen TORQMETRA memiliki struktur teknis yang jelas, memiliki tanggung jawab masing-masing, serta dapat berkomunikasi tanpa menciptakan ketergantungan yang tidak terkontrol.

Dokumen ini menjadi acuan untuk:
- Perancangan frontend dan backend.
- Pembagian domain dan modul aplikasi.
- Komunikasi antar-komponen.
- Integrasi database dan object storage.
- Integrasi AI dan model lokal.
- Sistem visualisasi 3D dan simulasi kendaraan.
- Keamanan, autentikasi, serta otorisasi.
- Deployment, monitoring, backup, dan pemeliharaan.
- Pengembangan fitur baru tanpa merusak fitur yang sudah tersedia.

## 1.2 Architectural Scope

Arsitektur mencakup komponen utama berikut:

1. Client Application.
2. Frontend Application.
3. Backend Application.
4. Domain and Application Modules.
5. Database Layer.
6. Media and Object Storage.
7. AI and Local Model Runtime.
8. 3D Visualization and Simulation.
9. Background Processing.
10. Infrastructure and Deployment.
11. Security and Operational Management.

## 1.3 Architectural Goals

Arsitektur TORQMETRA harus memenuhi tujuan berikut:

| Goal | Description |
|---|---|
| Maintainability | Struktur mudah dipahami, diperbaiki, dan dikembangkan. |
| Modularity | Setiap domain memiliki tanggung jawab yang jelas. |
| Data Integrity | Data otomotif memiliki identitas, relasi, dan validasi yang konsisten. |
| Security | Akses data dan fitur mengikuti autentikasi, otorisasi, dan kepemilikan. |
| Performance | Pengambilan data dan pemrosesan fitur tidak membebani seluruh sistem. |
| Scalability | Komponen dapat ditingkatkan kapasitasnya tanpa harus mengubah keseluruhan arsitektur. |
| Reliability | Kegagalan suatu proses tidak selalu menyebabkan seluruh aplikasi berhenti. |
| Cost Efficiency | Infrastruktur dan layanan wajib mengikuti kebijakan penggunaan teknologi gratis. |
| Extensibility | Fitur baru dapat ditambahkan tanpa membuat struktur aplikasi menjadi tidak terkendali. |

---

# 2. Architectural Principles

Seluruh keputusan arsitektur harus mengikuti prinsip berikut.

## 2.1 Modular Monolith

Backend TORQMETRA menggunakan pendekatan **Modular Monolith**.

Artinya, backend tetap merupakan satu aplikasi utama, tetapi kode di dalamnya dibagi menjadi beberapa modul berdasarkan tanggung jawab dan domain bisnis.

Setiap modul memiliki:
- Tanggung jawab bisnis.
- Entitas dan aturan bisnis yang dikelolanya.
- Service atau use case.
- API atau interface yang diperlukan.
- Akses data melalui lapisan repository atau data access.
- Batas komunikasi dengan modul lain.

Modular Monolith dipilih agar pengembangan dan deployment awal lebih sederhana dibandingkan membangun banyak microservices.

Pemisahan modul tetap harus dijaga. Satu modul tidak boleh sembarangan mengubah data internal milik modul lain.

**Aturan utama:**
- Satu backend utama.
- Modul domain dipisahkan berdasarkan kepemilikan fitur dan data.
- Komunikasi antarmodul menggunakan interface atau application service yang jelas.
- Hindari circular dependency.
- Jangan memecah modul menjadi microservices tanpa alasan teknis yang kuat.

## 2.2 Single Source of Truth

Database dan domain Automotive Catalog merupakan sumber utama identitas kendaraan dan spesifikasi kanonis.

Contohnya:
- Identitas manufacturer, brand, model, generation, dan variant berasal dari Automotive Catalog.
- Spesifikasi kendaraan berasal dari Vehicle Specifications.
- Sumber dan validasi informasi berasal dari Data Provenance & Verification.
- Informasi personal pengguna berada pada domain User Workspace.

AI, artikel, simulator, dan fitur perbandingan tidak boleh membuat salinan data kanonis yang kemudian berkembang menjadi sumber informasi berbeda.

## 2.3 Separation of Concerns

Setiap layer harus memiliki tanggung jawab yang berbeda.

Frontend bertanggung jawab terhadap presentasi dan interaksi pengguna.

Backend bertanggung jawab terhadap aturan bisnis, validasi, otorisasi, dan koordinasi proses.

Database bertanggung jawab terhadap persistensi dan integritas data.

Object storage bertanggung jawab terhadap penyimpanan file biner.

AI bertanggung jawab terhadap analisis dan pembuatan respons berdasarkan konteks yang diberikan sistem.

## 2.4 API-First Communication

Komunikasi antara frontend dan backend menggunakan REST API berbasis JSON.

API harus mempunyai kontrak yang jelas melalui OpenAPI.

Frontend tidak diperbolehkan mengakses database secara langsung.

## 2.5 AI Is Not the Source of Truth

AI adalah lapisan kecerdasan tambahan, bukan pemilik data otomotif.

AI dapat:
- Menjelaskan spesifikasi kendaraan.
- Meringkas informasi otomotif.
- Menganalisis gambar kendaraan atau komponen.
- Memberikan rekomendasi dan penjelasan.
- Membantu pengguna memahami data teknis.

AI tidak boleh:
- Mengubah spesifikasi kanonis tanpa proses verifikasi.
- Menganggap hasil prediksi sebagai fakta terverifikasi.
- Mengarang sumber informasi.
- Menjalankan perhitungan simulator sebagai pengganti calculation engine deterministik.

## 2.6 Cost-Conscious Architecture

Sistem dirancang agar dapat dijalankan menggunakan teknologi dan layanan gratis sesuai `TECH_STACK.md`.

Tidak boleh ada ketergantungan wajib pada:
- Paid AI API.
- Paid cloud GPU.
- Paid managed database.
- Paid managed object storage.
- Paid monitoring service.
- Paid CI/CD runner.

Kebutuhan hardware, listrik, koneksi internet, atau domain tetap dapat menimbulkan biaya operasional.

---

# 3. High-Level System Architecture

## 3.1 System Context

> **Monorepo & Service Isolation:** Aplikasi berjalan dalam satu Monorepo (`apps/web/` untuk Next.js frontend dan `apps/api/` untuk NestJS Modular Monolith backend). Pada pengembangan lokal Windows, Docker Desktop + Docker Compose menjalankan PostgreSQL sebagai service khusus (terikat ke jaringan internal Compose atau `localhost` bila diperlukan untuk tooling lokal—bukan jaringan publik), bersama SeaweedFS dan Ollama. **Supabase tidak digunakan.** Pada production (Ubuntu Server 26.04 LTS), Caddy menjadi satu-satunya pintu masuk publik.

Diagram berikut menunjukkan hubungan TORQMETRA dengan pengguna dan komponen eksternal atau infrastruktur yang digunakan.

```mermaid
flowchart TB
    User["End Users"]
    Admin["Administrators"]
    Developer["Developers / Testers"]

    subgraph TORQ["TORQMETRA Platform"]
        Frontend["Next.js Frontend"]
        Backend["NestJS Backend"]
        Database[("PostgreSQL")]
        Storage[("SeaweedFS Object Storage")]
        AI["Ollama Local AI Runtime"]
        Worker["Background Processing"]
    end

    Internet["Internet"]
    Sources["External Automotive Sources"]
    
    User --> Internet
    Admin --> Internet
    Developer --> Internet

    Internet --> Frontend
    Frontend <-->|REST API / JSON| Backend

    Backend <--> Database
    Backend <--> Storage
    Backend <--> AI
    Backend --> Worker

    Worker <--> Database
    Worker <--> Storage
    Worker <--> AI

    Backend -. "Authorized research and ingestion workflows" .-> Sources
```

### Penjelasan

| Component | Responsibility |
|---|---|
| End Users | Mengakses katalog, AI Assistant, simulator, garage, dan fitur lainnya. |
| Administrators | Mengelola konten, data, pengguna, konfigurasi, serta operasional. |
| Developers / Testers | Mengembangkan dan menguji aplikasi sesuai izin yang diberikan. |
| Next.js Frontend | Menampilkan antarmuka dan menangani interaksi pengguna. |
| NestJS Backend | Mengatur aturan bisnis, API, autentikasi, dan komunikasi antarmodul. |
| PostgreSQL | Menyimpan data terstruktur dan relasional. |
| SeaweedFS | Menyimpan media dan file biner. |
| Ollama | Menjalankan model AI secara lokal. |
| Background Processing | Menangani pekerjaan yang tidak harus selesai dalam satu permintaan HTTP. |
| External Sources | Menjadi referensi informasi otomotif melalui proses pengumpulan dan verifikasi. |

External Automotive Sources bukan dependensi yang harus selalu tersedia agar aplikasi dapat digunakan. Katalog yang telah disimpan tetap dapat diakses ketika sumber eksternal sedang tidak tersedia.

---

# 4. System Architecture Layers

TORQMETRA menggunakan pemisahan arsitektur berdasarkan tanggung jawab.

## 4.1 Presentation Layer

Presentation Layer adalah bagian yang berinteraksi langsung dengan pengguna.

Teknologi utama:
- Next.js 16.x.
- React 19.x.
- Tailwind CSS 4.x.
- Radix UI Primitives.
- Lucide.
- Motion for React dan GSAP untuk kebutuhan animasi.
- Three.js dan React Three Fiber untuk kebutuhan visualisasi 3D.

Tanggung jawab:
- Menampilkan halaman dan komponen antarmuka.
- Mengelola navigasi.
- Menangani input dan interaksi.
- Menampilkan data dari backend.
- Mengelola state interaksi.
- Memberikan feedback seperti loading, success, empty state, dan error.
- Menampilkan visualisasi kendaraan dan simulator.

Presentation Layer tidak bertanggung jawab menentukan kebenaran data kendaraan, hak akses, atau aturan bisnis.

## 4.2 Application Layer

Application Layer berada di backend dan mengatur pelaksanaan kebutuhan aplikasi.

Teknologi utama:
- Node.js.
- NestJS.
- TypeScript.

Tanggung jawab:
- Menerima request dari frontend.
- Memvalidasi request.
- Memeriksa autentikasi dan otorisasi.
- Menjalankan use case.
- Mengatur komunikasi antarmodul.
- Mengelola transaksi database.
- Mengatur pekerjaan asynchronous.
- Menghubungkan aplikasi dengan storage dan AI runtime.
- Menghasilkan respons API.

## 4.3 Domain Layer

Domain Layer berisi aturan bisnis inti TORQMETRA.

Contohnya:
- Aturan identitas kendaraan.
- Ketentuan validitas spesifikasi.
- Aturan perbandingan kendaraan.
- Aturan modifikasi kendaraan.
- Aturan kepemilikan garage.
- Aturan simulator.
- Aturan verifikasi informasi.
- Aturan akses pengguna.

Aturan bisnis tidak boleh hanya berada di komponen frontend karena harus tetap berlaku meskipun request datang dari sumber lain.

## 4.4 Infrastructure Layer

Infrastructure Layer menyediakan implementasi teknis yang dibutuhkan oleh aplikasi.

Contohnya:
- Drizzle ORM.
- PostgreSQL connection.
- SeaweedFS integration.
- Ollama integration.
- File processing.
- Background worker execution.
- Logging.
- External source integrations.
- Configuration dan environment handling.

Infrastructure Layer dapat diganti atau dikembangkan tanpa mengubah seluruh aturan bisnis.

## 4.5 Data Layer

Data Layer menangani penyimpanan dan pengambilan data.

Komponen:
- PostgreSQL untuk data relasional.
- SeaweedFS untuk file biner.
- Drizzle ORM untuk interaksi database.
- Database migration untuk perubahan struktur.
- Backup dan recovery untuk menjaga keberlangsungan data.

---

# 5. Frontend Architecture

## 5.1 Frontend Structure

Frontend menggunakan Next.js dengan React sebagai library antarmuka.

Struktur diarahkan berdasarkan fitur atau domain, bukan berdasarkan kumpulan file yang tidak memiliki hubungan jelas.

Contoh pembagian fitur:

```text
frontend/
├── app/
│   ├── (public)/
│   │   ├── page
│   │   ├── catalog/
│   │   ├── brands/
│   │   ├── explorer/
│   │   ├── compare/
│   │   ├── simulator/
│   │   ├── learn/
│   │   └── articles/
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   │
│   ├── (workspace)/
│   │   ├── garage/
│   │   ├── collections/
│   │   ├── bookmarks/
│   │   └── profile/
│   │
│   └── admin/
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── features/
│   ├── catalog/
│   ├── comparison/
│   ├── explorer/
│   ├── simulator/
│   ├── ai-assistant/
│   ├── garage/
│   ├── maintenance/
│   ├── modification/
│   ├── learning/
│   └── administration/
│
├── hooks/
├── lib/
├── services/
├── stores/
├── types/
└── styles/
```

Struktur ini merupakan gambaran organisasi awal, bukan ketentuan bahwa seluruh folder dan file harus langsung dibuat sejak awal proyek.

## 5.2 Rendering Strategy

Gunakan strategi rendering sesuai kebutuhan halaman.

| Rendering Approach | Usage |
|---|---|
| Server Components | Halaman katalog, artikel, halaman brand, dan konten yang membutuhkan SEO serta data awal. |
| Client Components | Interaksi dinamis, filter kompleks, form, tab, kontrol simulator, dan visualisasi 3D. |
| Dynamic Rendering | Halaman personal yang bergantung pada sesi atau data pengguna. |
| Static Generation / Caching | Konten publik yang relatif stabil, apabila sesuai kebutuhan freshness data. |

Halaman katalog publik perlu memperhatikan SEO, performa, dan waktu pemuatan.

Data personal seperti garage, profil, serta notifikasi tidak boleh bocor melalui cache publik.

## 5.3 Frontend State Management

Pengelolaan state dibedakan berdasarkan jenisnya.

| Technology | Responsibility |
|---|---|
| Zustand | Client-side state dan state interaksi yang perlu dibagikan antarkomponen. |
| TanStack Query | Server state, API fetching, caching, dan synchronization. |
| React Hook Form | Pengelolaan form. |
| Zod | Validasi data dan schema. |
| React State | State lokal komponen yang sederhana. |

**Aturan penting:**

Zustand tidak digunakan sebagai pengganti TanStack Query untuk menyimpan seluruh data dari backend.

Data server harus memiliki mekanisme fetching, loading, error, dan invalidation yang jelas.

## 5.4 UI Component Strategy

Komponen UI dibedakan menjadi:

- Base UI Components: button, input, dialog, select, dropdown, tooltip.
- Layout Components: header, sidebar, footer, container, navigation.
- Feature Components: vehicle card, specification table, comparison panel.
- Visualization Components: 3D viewer, simulator controls, chart, map.
- Feedback Components: loading, empty state, error state, toast.

Komponen yang digunakan lintas fitur ditempatkan pada shared UI atau layout layer.

Komponen yang hanya digunakan oleh satu domain tetap berada pada domain tersebut.

---

# 6. Backend Architecture

## 6.1 Backend Structure

Backend menggunakan NestJS dengan pendekatan Modular Monolith.

Struktur konseptual:

```text
backend/
├── src/
│   ├── main
│   ├── app.module
│   │
│   ├── modules/
│   │   ├── identity/
│   │   ├── access-control/
│   │   ├── automotive-catalog/
│   │   ├── vehicle-specifications/
│   │   ├── data-provenance/
│   │   ├── media-assets/
│   │   ├── geographic-data/
│   │   ├── ai-intelligence/
│   │   ├── vehicle-comparison/
│   │   ├── simulator/
│   │   ├── user-workspace/
│   │   ├── maintenance/
│   │   ├── modification/
│   │   ├── learning/
│   │   ├── editorial-content/
│   │   └── administration/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── storage/
│   │   ├── ai-runtime/
│   │   ├── background-processing/
│   │   ├── external-sources/
│   │   └── logging/
│   │
│   ├── common/
│   ├── config/
│   └── shared/
│
├── migrations/
├── tests/
└── documentation/
```

Struktur tersebut dapat disesuaikan ketika implementasi dimulai. Hal yang wajib dipertahankan adalah batas kepemilikan dan tanggung jawab modulnya.

## 6.2 Backend Module Responsibilities

| Module | Responsibility |
|---|---|
| Identity | Registrasi, login, sesi, dan identitas pengguna. |
| Access Control | Role, permission, entitlement, dan pemeriksaan akses. |
| Automotive Catalog | Manufacturer, brand, model, generation, variant, configuration, dan market offering. |
| Vehicle Specifications | Spesifikasi teknis, komponen, pengukuran, serta fitur kendaraan. |
| Data Provenance | Sumber, bukti, konflik, revisi, dan verifikasi data. |
| Media Assets | Metadata media, file, attachment, hak penggunaan, dan aset 3D. |
| Geographic Data | Data geografis, fasilitas, lokasi, racing circuits, serta layout sirkuit. |
| AI Intelligence | AI request, konteks, pemrosesan, dan hasil analisis. |
| Vehicle Comparison | Perbandingan kendaraan serta penyimpanan hasil. |
| Simulator | Calculation engine, konfigurasi, job, hasil, dan telemetry. |
| User Workspace | Garage, collection, bookmark, catatan, dan aktivitas pengguna. |
| Maintenance | Jadwal, tugas, riwayat perawatan, serta pengingat. |
| Modification | Aftermarket components, compatibility, modification builds, dan analisis dampak. |
| Learning | Materi pembelajaran dan automotive knowledge. |
| Editorial Content | Artikel dan konten publikasi. |
| Administration | Pengelolaan platform, feedback, konfigurasi, audit, dan operasional. |

## 6.3 Internal Module Communication

Komunikasi antarmodul harus mengikuti prinsip berikut:

1. Modul memanggil interface atau application service modul lain.
2. Modul tidak boleh bergantung pada implementasi internal modul lain.
3. Modul tidak boleh melakukan perubahan langsung pada tabel yang dimiliki modul lain.
4. Penggunaan data lintas modul harus mengikuti aturan otorisasi dan konsistensi.
5. Hindari dependensi melingkar.

Contoh:

Ketika fitur Vehicle Comparison membutuhkan spesifikasi kendaraan:

```mermaid
sequenceDiagram
    participant C as Comparison Module
    participant S as Specifications Module
    participant D as PostgreSQL

    C->>S: Request vehicle specifications
    S->>D: Retrieve canonical values
    D-->>S: Specification records
    S-->>C: Validated specification data
    C->>C: Apply comparison rules
```

Comparison Module tidak membuat salinan spesifikasi yang menjadi sumber kebenaran baru.

---

# 7. Database and Data Architecture

## 7.1 Primary Database

Database utama adalah PostgreSQL.

Tanggung jawab:
- Menyimpan data relasional.
- Menjaga referential integrity.
- Menjalankan transaksi.
- Menangani constraint dan indexing.
- Menyimpan metadata file.
- Menyimpan status pekerjaan asynchronous.
- Menjaga histori dan audit yang diperlukan.

Drizzle ORM digunakan sebagai lapisan interaksi database dari backend.

## 7.2 Database Ownership

Setiap domain mempunyai kepemilikan data.

Contohnya:

| Domain | Data Ownership |
|---|---|
| Identity & Access | Users, credentials, sessions, roles, permissions. |
| Automotive Catalog | Vehicle identity and market offerings. |
| Specifications | Technical specifications and configuration components. |
| Provenance | Sources, evidence, verification, and revisions. |
| Media | Asset metadata, versions, files, and rights. |
| AI Intelligence | AI requests, processing records, and knowledge context. |
| Simulator | Simulation configurations, execution, and results. |
| User Workspace | Personal garage, collections, and saved activities. |
| Maintenance & Modification | Maintenance history and modification builds. |
| Learning & Content | Learning materials, articles, and content versions. |
| Administration | Platform configuration, audit, feedback, and operations. |

Detail entity, tabel, relasi, constraint, dan indexing tetap mengikuti `DATA_MODEL.md`.

## 7.3 Data Flow Rules

Semua data yang ditampilkan harus mengikuti sumber domain yang benar.

Contoh alur:

```text
Automotive Catalog
        |
        v
Vehicle Specifications
        |
        v
Provenance & Verification
        |
        v
Published Canonical Data
        |
        +------> Vehicle Comparison
        |
        +------> AI Context
        |
        +------> Simulator Inputs
        |
        +------> Learning & Editorial Content
```

Diagram menunjukkan alur konseptual. Setiap domain tetap memiliki tanggung jawabnya sendiri dan tidak berarti semua proses harus berjalan secara berurutan dalam satu transaksi.

## 7.4 Transaction Management

Transaksi database digunakan ketika beberapa perubahan harus berhasil atau gagal bersama.

Contoh:
- Membuat garage entry dan relasi pendukungnya.
- Menyimpan modification build beserta item awalnya.
- Menerbitkan data setelah proses verifikasi.
- Menyimpan hasil proses yang mempunyai beberapa record terkait.

Operasi lintas domain tidak boleh dipaksakan menjadi satu transaksi besar apabila tidak diperlukan.

Untuk proses lintas domain yang membutuhkan koordinasi, gunakan workflow yang mempunyai status, idempotency, dan mekanisme pemulihan yang sesuai.

## 7.5 Database Migration

Perubahan database dilakukan melalui migration yang terkontrol.

Aturan:
- Migration disimpan dan dilacak dalam source control.
- Perubahan schema tidak dilakukan secara manual di production.
- Migration diuji pada development atau staging terlebih dahulu.
- Perubahan yang berpotensi menghilangkan data membutuhkan backup dan rencana pemulihan.
- Data lama tidak boleh dihapus hanya karena struktur baru tersedia.
- Perubahan harus tetap kompatibel dengan aplikasi selama proses deployment yang diperlukan.

---

# 8. API Architecture

## 8.1 API Communication

Frontend dan backend berkomunikasi menggunakan:

- REST API.
- JSON.
- HTTP/HTTPS.
- OpenAPI documentation.

REST menjadi standar komunikasi aplikasi. GraphQL atau protokol komunikasi lain tidak menjadi bagian dari baseline kecuali disetujui kemudian.

## 8.2 API Responsibilities

Backend menyediakan API untuk:
- Authentication dan account management.
- Automotive catalog.
- Vehicle specifications.
- Search dan filtering.
- Global Explorer.
- AI Assistant.
- Vehicle comparison.
- Racing simulator.
- Garage dan personal workspace.
- Maintenance dan modification.
- Learning dan editorial content.
- Administration dan platform management.

## 8.3 API Versioning

Struktur awal API menggunakan version prefix:

```text
/api/v1/
```

Contoh endpoint konseptual:

```text
/api/v1/auth/login
/api/v1/auth/register

/api/v1/manufacturers
/api/v1/brands
/api/v1/vehicles
/api/v1/vehicles/:vehicleId

/api/v1/comparisons
/api/v1/simulations

/api/v1/ai/requests

/api/v1/users/me/garage
/api/v1/users/me/collections

/api/v1/admin/
```

Contoh tersebut merupakan gambaran pengorganisasian API, bukan daftar endpoint final.

## 8.4 API Response Standards

Respons API harus memiliki format konsisten.

Contoh success response:

```json
{
  "success": true,
  "data": {},
  "meta": {}
}
```

Contoh error response:

```json
{
  "success": false,
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Requested resource was not found"
  }
}
```

Ketentuan:
- Error menggunakan kode yang konsisten.
- Pesan internal dan detail sensitif tidak dikirim ke pengguna.
- Pagination digunakan untuk daftar data yang besar.
- Filter dan sorting divalidasi backend.
- Request penting dapat menggunakan idempotency key.
- Dokumentasi API mengikuti implementasi yang benar-benar tersedia.

---

# 9. AI Architecture

## 9.1 AI Integration Overview

AI TORQMETRA menggunakan model lokal melalui Ollama.

AI terintegrasi melalui AI Intelligence Module di backend.

Frontend tidak berkomunikasi secara langsung dengan Ollama.

```mermaid
flowchart TB
    User["User"]
    UI["AI Assistant Interface"]
    API["NestJS API"]
    AIM["AI Intelligence Module"]
    Context["Knowledge Context Builder"]
    Data["Canonical Data Modules"]
    Media["Media Storage"]
    Runtime["Ollama Local Runtime"]
    Result["Response Validation & Formatting"]

    User --> UI
    UI --> API
    API --> AIM
    AIM --> Context
    Context --> Data
    AIM --> Media
    Context --> Runtime
    AIM --> Runtime
    Runtime --> Result
    Result --> AIM
    AIM --> API
    API --> UI
```

## 9.2 AI Responsibilities

AI dapat menjalankan beberapa jenis pekerjaan.

| Capability | Responsibility |
|---|---|
| Automotive Q&A | Menjawab pertanyaan mengenai dunia otomotif. |
| Vehicle Explanation | Menjelaskan spesifikasi dan karakteristik kendaraan. |
| Image Analysis | Menganalisis gambar kendaraan atau komponen. |
| Component Explanation | Membantu mengidentifikasi dan menjelaskan komponen otomotif. |
| Knowledge Summarization | Meringkas informasi berdasarkan konteks yang tersedia. |
| Recommendation | Memberikan saran dan rekomendasi berbasis konteks. |
| Learning Assistance | Membantu pengguna memahami materi otomotif. |

## 9.3 Knowledge Context

AI harus mendapatkan konteks dari data yang relevan.

Sumber konteks dapat meliputi:
- Automotive Catalog.
- Vehicle Specifications.
- Data Provenance & Verification.
- Geographic Data.
- Learning Content.
- Editorial Content.
- Data komponen dan modification knowledge.

AI tidak boleh mengambil keputusan bahwa data yang tidak ditemukan berarti data tersebut tidak ada.

Jika informasi belum tersedia, AI harus menyatakan keterbatasan informasi tersebut.

## 9.4 Image Analysis Workflow

Alur analisis gambar:

1. Pengguna mengunggah gambar melalui frontend.
2. Backend memvalidasi tipe, ukuran, dan hak akses file.
3. Media Module menyimpan file dan metadata sesuai klasifikasi privasinya.
4. AI Intelligence Module membuat request analisis.
5. Worker atau proses AI mengambil file yang diizinkan.
6. Gambar diproses menggunakan kemampuan model lokal yang sesuai.
7. Hasil analisis diperiksa dan disusun menjadi respons.
8. Hasil dikirim ke frontend.
9. File dan hasil pemrosesan mengikuti aturan retensi dan privasi.

Hasil analisis gambar merupakan prediksi AI, bukan identitas atau spesifikasi kendaraan yang otomatis terverifikasi.

## 9.5 AI Security and Privacy

Ketentuan:
- File pengguna tidak otomatis menjadi aset publik.
- Upload pengguna tidak otomatis digunakan untuk training.
- Akses file AI harus mengikuti kepemilikan dan otorisasi.
- Prompt dan file tidak boleh dapat digunakan untuk mengakses data pengguna lain.
- Prompt injection dari dokumen atau gambar harus diperlakukan sebagai input tidak tepercaya.
- AI tidak boleh mempunyai akses database tanpa batas.
- AI tidak boleh menjalankan operasi administratif hanya karena pengguna memintanya melalui prompt.

## 9.6 AI Runtime Limitations

Model lokal memiliki batas hardware, kapasitas memori, ukuran input, dan waktu inferensi.

Karena itu:
- Request AI harus memiliki batas ukuran dan kompleksitas.
- Proses berat dapat dijalankan asynchronous.
- Kegagalan runtime harus menghasilkan error yang terkontrol.
- Fitur non-AI harus tetap dapat digunakan ketika Ollama tidak tersedia.
- Versi model dan konfigurasi inferensi perlu dicatat untuk kebutuhan reproduksi hasil.

Nama model, parameter inferensi, dan strategi optimasi final ditentukan pada tahap implementasi setelah kemampuan hardware diuji.

---

# 10. 3D Visualization and Simulator Architecture

## 10.1 3D Visualization

Visualisasi 3D menggunakan:
- Three.js.
- React Three Fiber.
- WebGL.
- GLB/glTF.

3D Viewer berada pada frontend, sedangkan metadata, hak akses, dan referensi aset dikelola backend.

Alur:

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant M as Media Module
    participant S as SeaweedFS

    U->>F: Open 3D Vehicle Viewer
    F->>B: Request vehicle 3D asset
    B->>M: Validate asset access
    M->>S: Retrieve asset reference
    S-->>M: Asset location / file data
    M-->>B: Authorized asset information
    B-->>F: Asset metadata and access information
    F->>S: Load authorized GLB/glTF asset
    F->>U: Render interactive 3D model
```

Metode akses file yang aman, termasuk penggunaan URL sementara atau mekanisme streaming melalui backend, diputuskan pada tahap implementasi berdasarkan konfigurasi SeaweedFS.

3D Viewer bertanggung jawab atas:
- Rendering model.
- Camera controls.
- Rotation dan zoom.
- Hotspots dan informasi komponen.
- Pemilihan bagian kendaraan.
- Pengelolaan tekstur serta optimasi tampilan.

Backend bertanggung jawab atas identitas model, relasi komponen, metadata, versi, dan hak akses.

## 10.2 Simulator Architecture

Simulator dipisahkan secara logis dari visualisasi 3D.

**Calculation Engine** menjadi komponen yang bertanggung jawab melakukan perhitungan deterministik.

Three.js atau React Three Fiber tidak digunakan sebagai sumber kebenaran hasil perhitungan performa.

```mermaid
flowchart TB
    User["User"]
    UI["Simulator Interface"]
    API["Simulator API"]
    Module["Simulator Module"]
    Input["Input Validation"]
    Snapshot["Vehicle & Environment Snapshot"]
    Engine["Deterministic Calculation Engine"]
    Results["Simulation Results"]
    DB[("PostgreSQL")]

    User --> UI
    UI --> API
    API --> Module
    Module --> Input
    Input --> Snapshot
    Snapshot --> DB
    Snapshot --> Engine
    Engine --> Results
    Results --> DB
    Results --> Module
    Module --> API
    API --> UI
```

## 10.3 Simulator Responsibilities

Simulator Module mengelola:
- Simulation type.
- Calculation model.
- Calculation model version.
- Vehicle setup.
- Input validation.
- Environment conditions.
- Race surface profile.
- Simulation job.
- Execution run.
- Result metrics.
- Split results.
- Telemetry.
- Replay metadata.
- Data quality assessment.

## 10.4 Calculation Engine Rules

- Perhitungan harus deterministik berdasarkan input, model, dan versi yang sama.
- Model perhitungan harus mempunyai versi.
- Input dan kondisi lingkungan harus disimpan sebagai snapshot.
- Hasil simulator harus dapat ditelusuri ke execution run.
- AI tidak boleh mengganti hasil perhitungan.
- Replay tidak boleh mengubah nilai hasil perhitungan.
- Kegagalan proses tidak boleh menghasilkan status sukses palsu.

Untuk baseline Drag Race, ketentuan yang telah ditetapkan pada `DATA_MODEL.md` tetap digunakan, yaitu standing start dan jarak quarter mile 402.336 meter dengan kondisi yang distandardisasi tanpa memperhitungkan waktu reaksi pengemudi.

Balanced Class dan Open Class juga harus tetap dipisahkan berdasarkan aturan simulator yang telah dirancang.

---

# 11. Background Processing Architecture

## 11.1 Purpose

Tidak seluruh pekerjaan cocok dijalankan langsung dalam satu HTTP request.

Beberapa proses membutuhkan waktu, sumber daya, atau tahapan pemrosesan yang lebih besar.

Contoh:
- AI image analysis.
- AI request yang kompleks.
- Simulation execution.
- Large data import.
- Batch processing.
- Media processing.
- Proses administrasi yang membutuhkan banyak data.

Untuk itu TORQMETRA menggunakan konsep asynchronous background processing.

## 11.2 Background Job Flow

```mermaid
flowchart TB
    Request["User / Internal Request"]
    API["Backend API"]
    Validation["Validation"]
    Job["Create Job Record"]
    Worker["Background Worker"]
    Process["Execute Job"]
    Success["Mark Completed"]
    Failed["Mark Failed"]
    Retry["Retry When Allowed"]
    DB[("PostgreSQL")]

    Request --> API
    API --> Validation
    Validation --> Job
    Job --> DB
    Job --> Worker
    Worker --> Process
    Process --> Success
    Process --> Failed
    Failed --> Retry
    Retry --> Worker
    Success --> DB
    Failed --> DB
```

## 11.3 Job Lifecycle

Status pekerjaan harus dapat diidentifikasi.

Status konseptual:
- Queued.
- Running.
- Succeeded.
- Failed.
- Cancelled.

Setiap job yang penting perlu menyimpan:
- Job identifier.
- Job type.
- Request reference.
- User atau owner reference bila diperlukan.
- Status.
- Created time.
- Started time.
- Completed time.
- Error information yang aman.
- Attempt information.
- Idempotency information bila diperlukan.

## 11.4 Worker Architecture

Worker tetap menggunakan kode domain dan application logic yang sama dengan backend Modular Monolith.

Worker dapat dijalankan sebagai proses terpisah dari API agar pekerjaan berat tidak mengganggu respons API.

Namun, hal tersebut tidak berarti worker harus menjadi microservice tersendiri.

**Baseline design:** orkestrasi job menggunakan mekanisme persistence dan koordinasi yang sesuai dengan PostgreSQL serta job records pada domain masing-masing.

Teknologi job queue tambahan belum ditetapkan dan tidak boleh ditambahkan tanpa evaluasi serta persetujuan.

---

# 12. Media and Object Storage Architecture

## 12.1 Storage Responsibilities

TORQMETRA menggunakan dua jenis penyimpanan utama.

| Storage | Responsibility |
|---|---|
| PostgreSQL | Metadata, relasi, hak akses, dan informasi file. |
| SeaweedFS | Binary file seperti gambar, video, dokumen, texture, dan model 3D. |

Database tidak digunakan untuk menyimpan file media berukuran besar sebagai binary object secara langsung.

## 12.2 Media Categories

Media dapat mencakup:
- Vehicle images.
- Brand media.
- Technical diagrams.
- Automotive documents.
- Educational illustrations.
- 3D models.
- 3D textures.
- User uploads.
- AI input files.
- Administrative attachments.

## 12.3 Media Upload Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant M as Media Module
    participant DB as PostgreSQL
    participant S as SeaweedFS

    U->>F: Upload file
    F->>B: Submit upload request
    B->>M: Validate request and authorization
    M->>M: Validate file metadata and constraints
    M->>S: Store binary file
    S-->>M: Storage reference
    M->>DB: Save asset metadata
    DB-->>M: Persisted record
    M-->>B: Upload result
    B-->>F: Success response
    F-->>U: Upload confirmation
```

Urutan ini merupakan gambaran konseptual. Implementasi harus menangani kemungkinan storage berhasil tetapi penyimpanan metadata gagal, atau sebaliknya.

## 12.4 Asset Lifecycle

Setiap aset perlu mengikuti lifecycle yang jelas:
1. Upload.
2. Validation.
3. Metadata registration.
4. Rights and visibility assignment.
5. Processing atau derivative generation jika diperlukan.
6. Publication atau private usage.
7. Revision atau replacement.
8. Archival atau deletion sesuai kebijakan.

## 12.5 Storage Security

- File private tidak boleh dapat diakses secara publik.
- Hak akses diperiksa berdasarkan ownership dan permission.
- Tipe file diperiksa berdasarkan isi file, bukan hanya ekstensi.
- Ukuran file dibatasi.
- Nama file asli tidak dijadikan satu-satunya identifier.
- File harus memiliki metadata, checksum, dan relasi yang sesuai.
- Penghapusan file harus memperhitungkan relasi dan penggunaan oleh fitur lain.
- Rights unknown tidak boleh dianggap sebagai izin publikasi.

---

# 13. Geographic and External Data Architecture

## 13.1 Geographic Data

Global Explorer menggunakan data geografis yang dikelola oleh Geographic Data Module.

Data dapat mencakup:
- Countries.
- Regions.
- Brand origins.
- Manufacturer headquarters.
- R&D facilities.
- Manufacturing facilities.
- Assembly locations.
- Racing circuits.
- Circuit layouts.
- Geographic attributes.

Sistem harus menggunakan entitas geografis bersama yang telah ditentukan dalam `DATA_MODEL.md`, bukan membuat duplikasi negara atau market pada setiap modul.

## 13.2 External Data Sources

Data otomotif dapat berasal dari:
- Official manufacturer websites.
- Official specifications and brochures.
- Technical documents.
- Regulatory publications.
- Reputable automotive publications.
- Other verified sources.

External source integration harus mengikuti aturan Data Sources, Provenance & Verification.

Pengambilan data eksternal tidak boleh langsung mengubah data kanonis yang sudah dipublikasikan tanpa validasi.

## 13.3 Data Ingestion Workflow

```mermaid
flowchart TB
    Source["External Source"]
    Collection["Data Collection"]
    Normalize["Normalization"]
    Validation["Validation"]
    Evidence["Evidence Registration"]
    Review["Verification / Review"]
    Decision{"Approved?"}
    Catalog["Canonical Catalog"]
    Rejected["Rejected / Needs Correction"]

    Source --> Collection
    Collection --> Normalize
    Normalize --> Validation
    Validation --> Evidence
    Evidence --> Review
    Review --> Decision
    Decision -->|Yes| Catalog
    Decision -->|No| Rejected
```

Data import dan pembaruan informasi harus dapat dilacak, termasuk sumber, waktu pengambilan, dan hasil verifikasi.

---

# 14. Authentication and Authorization Architecture

## 14.1 Authentication

Identity Module bertanggung jawab terhadap autentikasi pengguna.

Alur konseptual:

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant I as Identity Module
    participant D as PostgreSQL

    U->>F: Submit login credentials
    F->>I: Authentication request
    I->>D: Retrieve identity and credential record
    D-->>I: User credential data
    I->>I: Validate credentials
    I->>D: Create session record
    D-->>I: Session persisted
    I-->>F: Authentication result and secure session cookie
    F-->>U: Authenticated interface
```

Sesi pengguna harus mengikuti ketentuan pada `DATA_MODEL.md`, termasuk penyimpanan token sesi dalam bentuk hash dan perlindungan cookie.

## 14.2 Authorization

Authorization menggunakan kombinasi:

1. Role-Based Access Control.
2. Permission checks.
3. Entitlement checks.
4. Resource ownership checks.
5. Resource visibility rules.

Contoh:
- Pengguna biasa dapat melihat kendaraan publik.
- Pengguna hanya dapat mengubah garage miliknya.
- Premium access tidak otomatis berarti administrator.
- Developer dan Tester hanya memperoleh akses sesuai cakupan pekerjaan.
- Administrator membutuhkan permission yang sesuai untuk melakukan perubahan administratif.

## 14.3 Security Boundary

Semua keputusan otorisasi wajib dilakukan atau divalidasi di backend.

Frontend hanya menyembunyikan atau menampilkan elemen berdasarkan informasi akses yang diberikan backend. Menyembunyikan tombol bukan mekanisme keamanan.

---

# 15. Deployment Architecture

## 15.1 Infrastructure Baseline

Infrastruktur mengikuti keputusan `TECH_STACK.md`.

| Component | Technology |
|---|---|
| Operating System | Ubuntu Server 26.04 LTS |
| Development Environment | Windows 11 + WSL2 |
| Container Runtime | Docker Engine / Docker Desktop Personal |
| Container Orchestration | Docker Compose |
| Reverse Proxy | Caddy |
| TLS | Let's Encrypt |
| Frontend | Next.js |
| Backend | NestJS |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Object Storage | SeaweedFS |
| AI Runtime | Ollama |
| CI/CD | GitHub Actions |
| Backup | Restic + PostgreSQL backup strategy |
| Monitoring | Uptime Kuma |
| Logging | Application and container logs |

## 15.2 Deployment Overview

```mermaid
flowchart TB
    Internet["Internet"]
    Caddy["Caddy Reverse Proxy / TLS"]

    subgraph SERVER["Ubuntu Server"]
        Frontend["Next.js Container"]
        API["NestJS API Container"]
        Worker["Background Worker Process"]
        DB[("PostgreSQL Container")]
        Storage[("SeaweedFS")]
        Ollama["Ollama Runtime"]
        Monitor["Uptime Kuma"]
    end

    Backup["Backup Storage"]

    Internet --> Caddy
    Caddy --> Frontend
    Caddy --> API

    Frontend <--> API

    API <--> DB
    API <--> Storage
    API <--> Ollama
    API --> Worker

    Worker <--> DB
    Worker <--> Storage
    Worker <--> Ollama

    DB --> Backup
    Storage --> Backup

    Monitor -.-> Frontend
    Monitor -.-> API
    Monitor -.-> DB
    Monitor -.-> Storage
```

Diagram menunjukkan penempatan logis, bukan keputusan bahwa semua container wajib berada pada satu mesin fisik selamanya.

## 15.3 Network Separation

Komunikasi eksternal hanya dibuka untuk layanan yang memang diperlukan.

Arahan baseline:
- Caddy menjadi entry point aplikasi dari internet.
- Frontend dan API berjalan pada jaringan internal.
- PostgreSQL tidak diekspos langsung ke internet.
- SeaweedFS hanya diakses melalui jalur yang diizinkan.
- Ollama tidak dibuka sebagai public API.
- Akses administrasi server dilakukan melalui mekanisme yang aman.
- Backup memiliki lokasi dan kredensial akses terpisah.

## 15.4 Initial Deployment Strategy

Pada tahap awal, deployment dapat dimulai dari satu server yang memenuhi kebutuhan sumber daya aplikasi.

Namun, setiap komponen harus tetap memiliki konfigurasi dan lifecycle yang jelas agar nantinya dapat dipisahkan ke host berbeda jika kebutuhan meningkat.

Tidak perlu menerapkan Kubernetes atau microservices hanya untuk membuat deployment terlihat kompleks.

---

# 16. Development and CI/CD Architecture

## 16.1 Development Environment

Pengembangan dilakukan melalui:
- Windows 11.
- WSL2.
- VS Code.
- Docker Desktop Personal atau Docker Engine sesuai lingkungan.
- Git dan GitHub.
- Local development configuration.

Semua developer harus menggunakan konfigurasi dasar yang konsisten.

## 16.2 Environment Separation

Lingkungan aplikasi dibagi menjadi:

| Environment | Purpose |
|---|---|
| Development | Pengembangan dan pengujian lokal. |
| Testing | Pengujian fitur, integrasi, dan regresi. |
| Staging | Simulasi kondisi deployment sebelum production. |
| Production | Aplikasi yang digunakan pengguna sebenarnya. |

Tidak semua lingkungan harus mempunyai infrastruktur fisik terpisah pada tahap awal, tetapi konfigurasi, data, secrets, dan hak aksesnya harus tetap dipisahkan.

## 16.3 CI/CD Pipeline

GitHub Actions digunakan sebagai sistem otomasi pipeline.

Alur konseptual:

```mermaid
flowchart LR
    Code["Code Changes"]
    Commit["Commit / Pull Request"]
    Check["Lint and Type Check"]
    Test["Automated Tests"]
    Build["Build"]
    Approval["Deployment Approval"]
    Deploy["Deployment"]
    Verify["Health Verification"]

    Code --> Commit
    Commit --> Check
    Check --> Test
    Test --> Build
    Build --> Approval
    Approval --> Deploy
    Deploy --> Verify
```

Pipeline minimal harus mendukung:
- Code linting.
- Type checking.
- Automated testing.
- Build validation.
- Migration validation.
- Deployment verification.

Deployment production harus mengikuti proses yang terkontrol. Pipeline tidak boleh otomatis menerapkan perubahan database berisiko tanpa pemeriksaan dan rencana pemulihan.

---

# 17. Security Architecture

## 17.1 Application Security

Keamanan harus diterapkan pada seluruh layer.

### Frontend
- Melindungi sesi.
- Tidak menyimpan secrets server.
- Tidak menampilkan informasi sensitif.
- Melakukan validasi input awal.
- Menghindari penggunaan data personal pada cache publik.

### Backend
- Authentication dan authorization.
- Input validation.
- Output sanitization sesuai konteks.
- Rate limiting untuk endpoint yang membutuhkan perlindungan.
- Pengendalian akses file.
- Validasi request dan file upload.
- Penggunaan parameterized database queries.
- Penanganan error yang aman.

### Database
- Least privilege.
- Kredensial terpisah sesuai tanggung jawab.
- Backup.
- Constraint dan integrity checks.
- Pembatasan akses jaringan.

### Infrastructure
- TLS.
- Pengelolaan secrets.
- Pembatasan port publik.
- Update keamanan.
- Monitoring.
- Backup dan restore test.

## 17.2 Cross-Site Request Forgery and Session Security

Apabila sesi menggunakan cookie, mekanisme perlindungan CSRF harus diterapkan sesuai pola request.

Cookie autentikasi harus menggunakan konfigurasi keamanan seperti:
- HttpOnly.
- Secure pada koneksi HTTPS.
- SameSite sesuai kebutuhan aplikasi.

Kebijakan session expiration, renewal, dan revocation mengikuti ketentuan Identity & Access pada `DATA_MODEL.md`.

## 17.3 AI Security

AI harus diperlakukan sebagai komponen yang menerima input tidak tepercaya.

Pengaman meliputi:
- Pembatasan ukuran dan tipe input.
- Isolasi file pribadi.
- Context access berdasarkan izin.
- Pencegahan akses lintas pengguna.
- Pemeriksaan output sebelum digunakan sebagai tindakan sistem.
- Tidak memberikan akses database atau administrasi tanpa kontrol.
- Pencatatan aktivitas yang relevan tanpa membocorkan isi sensitif.

## 17.4 Administrative Security

Tindakan administratif harus memiliki:
- Permission yang sesuai.
- Validasi server-side.
- Audit event.
- Actor identification.
- Timestamp.
- Resource reference.
- Perubahan sebelum dan sesudah apabila diperlukan.

Audit penting tidak boleh dapat diubah sembarangan melalui antarmuka administrator biasa.

---

# 18. Reliability, Monitoring, and Recovery

## 18.1 Reliability Principles

Sistem harus mampu menghadapi kegagalan sebagian.

Contoh:
- Ollama down tidak boleh membuat katalog kendaraan ikut tidak bisa dibuka.
- Kegagalan upload tidak boleh meninggalkan status sukses yang keliru.
- Kegagalan simulator harus menghasilkan status job yang jelas.
- Kegagalan sumber eksternal tidak boleh menghilangkan data kanonis yang sudah tersedia.
- Gangguan background processing tidak boleh membuat request utama menggantung tanpa batas.

## 18.2 Health Checks

Setiap komponen penting harus mempunyai mekanisme pemeriksaan kondisi.

Jenis pemeriksaan:

| Health Check | Purpose |
|---|---|
| Liveness | Memastikan proses aplikasi masih hidup. |
| Readiness | Memastikan aplikasi siap menerima pekerjaan. |
| Dependency Health | Memeriksa ketergantungan penting seperti database atau storage. |
| Job Health | Memastikan pekerjaan asynchronous tidak terhenti tanpa penanganan. |

## 18.3 Logging

Log minimal mencakup:
- Timestamp.
- Application component.
- Severity level.
- Request correlation ID.
- Relevant operation.
- Error code bila terjadi kegagalan.

Log harus membantu investigasi tanpa menyimpan password, session token, secret, atau informasi personal yang tidak diperlukan.

## 18.4 Backup and Recovery

Backup harus mencakup:
- PostgreSQL database.
- SeaweedFS data.
- Konfigurasi penting.
- Informasi dan kunci pemulihan yang diperlukan.

Backup database dan object storage harus memiliki strategi konsistensi yang jelas.

Pemulihan perlu diuji, bukan hanya mengandalkan keberadaan file backup.

Target RPO, RTO, frekuensi backup, dan retensi belum ditetapkan dan harus ditentukan berdasarkan kemampuan infrastruktur.

---

# 19. Performance and Scalability Strategy

## 19.1 Frontend Performance

Fokus:
- Mengurangi ukuran JavaScript yang dikirim ke browser.
- Menggunakan Server Components sesuai kebutuhan.
- Optimasi gambar.
- Lazy loading media dan komponen berat.
- Menunda loading 3D viewer sampai diperlukan.
- Menghindari rendering ulang yang tidak diperlukan.
- Menggunakan pagination untuk data besar.

## 19.2 Backend Performance

Fokus:
- Query database yang efisien.
- Indexing sesuai pola akses.
- Pagination.
- Menghindari N+1 queries.
- Membatasi ukuran respons.
- Menggunakan asynchronous processing untuk pekerjaan berat.
- Memisahkan workload AI dan simulator dari request ringan.

## 19.3 Database Performance

Database mengikuti optimasi pada `DATA_MODEL.md` dan Section 14.

Penerapan meliputi:
- Index pada kolom pencarian dan relasi penting.
- Composite index untuk pola query gabungan.
- Pagination yang sesuai.
- Query analysis.
- Pengendalian pertumbuhan tabel.
- Monitoring transaksi dan koneksi.

Redis atau sistem cache eksternal belum menjadi bagian dari baseline karena belum ditetapkan pada `TECH_STACK.md`.

Caching tambahan baru boleh diputuskan setelah ditemukan kebutuhan performa yang dapat dibuktikan.

## 19.4 Scalability Path

Pengembangan kapasitas dilakukan bertahap:

**Stage 1 — Initial Deployment**
- Modular Monolith.
- Satu backend utama.
- PostgreSQL.
- SeaweedFS.
- Ollama lokal.
- Background processing sesuai kebutuhan.
- Docker Compose.

**Stage 2 — Workload Separation**
- Memisahkan proses worker dari API.
- Mengatur kapasitas AI dan simulator secara terpisah.
- Mengoptimalkan database dan object storage.
- Memperbaiki monitoring.

**Stage 3 — Infrastructure Expansion**
- Memisahkan layanan ke host yang berbeda apabila diperlukan.
- Menambah kapasitas worker.
- Meningkatkan sumber daya AI runtime.
- Mengatur strategi database dan storage sesuai pertumbuhan.

Pemisahan layanan harus berdasarkan kebutuhan nyata, bukan dilakukan terlalu dini.

---

# 20. Dependency and Failure Isolation

Setiap komponen harus memiliki batas kegagalan yang jelas.

| Component Failure | Expected Impact |
|---|---|
| Ollama unavailable | AI Assistant tidak tersedia, tetapi fitur utama lain tetap berjalan. |
| SeaweedFS unavailable | Fitur yang membutuhkan media dapat terganggu; data relasional tetap tersimpan. |
| External source unavailable | Pengumpulan data baru terganggu; katalog yang ada tetap dapat diakses. |
| Worker unavailable | Job tertunda, tetapi API untuk pekerjaan ringan tetap dapat berjalan. |
| Simulator engine failure | Simulasi terkait gagal dan dicatat; katalog dan fitur lain tetap tersedia. |
| PostgreSQL unavailable | Operasi aplikasi yang memerlukan database tidak dapat berjalan normal. |
| Frontend unavailable | UI tidak tersedia meskipun service backend mungkin masih berjalan. |

Penanganan kegagalan harus memberikan status yang jelas dan tidak mengubah proses gagal menjadi sukses palsu.

---

# 21. Architecture Decisions and Boundaries

## 21.1 Confirmed Architecture Decisions

Keputusan berikut mengikuti dokumen proyek yang telah disetujui:

| Area | Decision |
|---|---|
| Frontend | Next.js 16.x + React 19.x |
| Styling | Tailwind CSS 4.x |
| UI Primitives | Radix UI Primitives |
| Frontend State | Zustand + TanStack Query |
| Form Validation | React Hook Form + Zod |
| Backend | Node.js + NestJS + TypeScript |
| Backend Pattern | Modular Monolith |
| API | REST / JSON / OpenAPI |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| AI Runtime | Ollama local runtime |
| AI API Policy | Tidak bergantung pada paid AI API |
| 3D | Three.js + React Three Fiber + WebGL |
| 3D Asset Format | GLB/glTF |
| Infrastructure OS | Ubuntu Server 26.04 LTS |
| Containers | Docker Engine / Docker Desktop Personal |
| Container Configuration | Docker Compose |
| Reverse Proxy | Caddy |
| TLS | Let's Encrypt |
| Object Storage | SeaweedFS |
| CI/CD | GitHub Actions |
| Backup | Restic + PostgreSQL backup |
| Monitoring | Uptime Kuma |

## 21.2 Architecture Boundaries

Hal berikut tidak boleh dianggap sebagai keputusan final hanya karena muncul dalam contoh diagram atau struktur:

- Nama dan ukuran pasti setiap container.
- Jumlah server fisik.
- Hostname dan domain deployment.
- Exact API endpoint dan request schema.
- Exact database schema implementation.
- Exact Ollama model dan inference configuration.
- Exact worker concurrency.
- Job queue tambahan.
- Redis atau external cache.
- Dedicated vector database.
- Dedicated search engine.
- CDN.
- Kubernetes.
- Microservices.
- Multi-region deployment.
- RPO dan RTO.

Setiap tambahan teknologi harus dievaluasi terhadap kebutuhan, kompatibilitas, biaya, keamanan, dan keputusan pada `TECH_STACK.md`.

## 21.3 Open Architecture Decisions

Keputusan berikut perlu diselesaikan sebelum atau selama implementasi awal:

1. Struktur repository final.
2. Strategi autentikasi dan konfigurasi session.
3. Format dan mekanisme file access.
4. Strategi background worker dan job coordination.
5. Batas resource untuk Ollama.
6. Mekanisme pencarian katalog dan konten.
7. Strategi caching jika benar-benar diperlukan.
8. Detail deployment server dan domain.
9. Strategi backup, retention, RPO, dan RTO.
10. Logging dan monitoring detail.
11. Pengaturan environment dan secret management.
12. Strategi testing dan release.

Open decisions bukan berarti arsitektur belum memiliki arah. Hal tersebut menunjukkan bagian yang harus dibuktikan atau ditetapkan saat kebutuhan implementasi sudah lebih jelas.

---

# 22. Implementation Architecture Rules

Seluruh implementasi TORQMETRA harus mematuhi aturan berikut.

1. Jangan membuat fitur yang mengakses database langsung dari frontend.
2. Jangan meletakkan seluruh business logic dalam controller.
3. Jangan mencampur domain yang memiliki tanggung jawab berbeda.
4. Jangan membuat data kanonis baru yang menduplikasi Automotive Catalog.
5. Jangan menjadikan respons AI sebagai fakta terverifikasi.
6. Jangan menjalankan perhitungan simulator utama di frontend.
7. Jangan menyimpan file biner besar di tabel PostgreSQL tanpa alasan yang telah disetujui.
8. Jangan mengekspos database, SeaweedFS, atau Ollama sebagai public service tanpa kontrol.
9. Jangan menghilangkan ownership check hanya karena pengguna sudah login.
10. Jangan menambahkan library atau layanan baru tanpa mengecek kesesuaian dengan `TECH_STACK.md`.
11. Jangan menambahkan layanan berbayar sebagai dependensi wajib.
12. Jangan mengubah database tanpa migration yang dapat dilacak.
13. Jangan mengabaikan error dan status background job.
14. Jangan mengimplementasikan fitur tanpa mencocokkannya dengan PRD dan domain terkait.
15. Jangan menganggap contoh struktur folder atau API dalam dokumen ini sebagai file dan endpoint yang sudah selesai dibuat.

---

# 23. Relationship with Other Documents

| Document | Relationship |
|---|---|
| `PROJECT_OVERVIEW.md` | Menjelaskan identitas, visi, dan gambaran umum TORQMETRA. |
| `PRD.md` | Menentukan kebutuhan dan perilaku fitur. |
| `TECH_STACK.md` | Menetapkan teknologi yang digunakan. |
| `DATA_MODEL.md` | Menetapkan data, entitas, relasi, serta aturan integritas. |
| `SYSTEM_ARCHITECTURE.md` | Menjelaskan bagaimana komponen dan domain bekerja bersama. |

System Architecture tidak menggantikan PRD, Tech Stack, atau Data Model.

Apabila terdapat perbedaan antara contoh teknis dalam dokumen ini dan keputusan yang sudah disetujui pada dokumen lain, perbedaan tersebut harus diselesaikan melalui cross-document review sebelum implementasi.

---

# 24. Final Architecture Summary

TORQMETRA menggunakan arsitektur **Layered Modular Monolith** dengan frontend Next.js, backend NestJS, PostgreSQL sebagai database utama, dan SeaweedFS sebagai penyimpanan aset.

AI berjalan melalui Ollama lokal dan terintegrasi dengan backend. Visualisasi 3D menggunakan Three.js dan React Three Fiber, sedangkan simulator memiliki calculation engine deterministik yang terpisah dari tampilan visual.

Backend dibagi menjadi modul-modul berdasarkan domain bisnis, dengan kepemilikan data dan komunikasi antarmodul yang jelas.

Infrastruktur menggunakan Docker Compose, Caddy, Ubuntu Server, GitHub Actions, Restic, dan Uptime Kuma.

Prinsip utamanya adalah membangun sistem yang modular, aman, dapat dipelihara, efisien, dan dapat berkembang tanpa melakukan over-engineering pada tahap awal.

**SYSTEM_ARCHITECTURE.md menjadi acuan utama untuk memahami bagaimana keseluruhan TORQMETRA diimplementasikan dan dioperasikan.**