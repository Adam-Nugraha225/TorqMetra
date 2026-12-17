# TORQMETRA — System Architecture & Technical Design

> **Tagline:** The Intelligence Behind Every Vehicle.  
> **Product descriptor:** Global Automotive Intelligence Platform  
> **Document version:** 0.1 — Initial Architecture Draft  
> **Document status:** Draft for Review  
> **Document language:** Bahasa Indonesia  
> **Last updated:** 15 December 2026

---

## Document Purpose

Dokumen ini menjelaskan rancangan arsitektur teknis TORQMETRA: bagaimana aplikasi web, backend, database, API, layanan AI, calculation engine, aset 3D, proses asynchronous, keamanan, dan infrastruktur saling terhubung.

ARCHITECTURE.md menerjemahkan kebutuhan pada `PRD.md` dan arah pengalaman pada `DESIGN.md` menjadi rancangan teknis tingkat sistem. Dokumen ini menjadi acuan untuk menyusun `DATA_MODEL.md`, `API_SPECIFICATION.md`, `SECURITY_ARCHITECTURE.md`, `TESTING_STRATEGY.md`, serta `DEPLOYMENT_OPERATIONS.md`.

Dokumen ini belum menetapkan seluruh framework, layanan cloud, provider AI, atau teknologi final. Pilihan teknologi harus dievaluasi berdasarkan kebutuhan produk, kemampuan tim, biaya, performa, keamanan, dan kemudahan pemeliharaan. Usulan yang belum diputuskan ditandai sebagai **Proposed** atau **Open Decision**.

### Cara Membaca Dokumen

- **Architectural Principle:** prinsip yang harus menjadi panduan rancangan dan implementasi.
- **Proposed Baseline:** arah arsitektur yang direkomendasikan untuk tahap awal dan masih dapat ditinjau.
- **Technology Candidate:** teknologi yang dapat dievaluasi, bukan keputusan final.
- **Open Decision:** hal yang masih membutuhkan keputusan.
- **P0–P3:** urutan implementasi produk sesuai PRD, bukan pembagian layanan atau microservices.

---

# 1. Architecture Overview

## 1.1 Architectural Goal

Arsitektur TORQMETRA harus mendukung platform otomotif yang menggabungkan katalog kendaraan global, AI, perbandingan, simulasi performa, 3D, eksplorasi geografis, maintenance, modification, learning, personal workspace, subscription, serta administrasi konten.

Arsitektur harus:

1. Memisahkan tanggung jawab setiap domain produk dengan jelas.
2. Menjaga konsistensi identitas dan spesifikasi kendaraan sebagai data inti.
3. Memungkinkan modul saling menggunakan layanan tanpa membuat ketergantungan yang tidak terkontrol.
4. Menjaga perhitungan deterministik—terutama simulasi—terpisah dari generative AI.
5. Mendukung proses berat melalui pekerjaan asynchronous ketika diperlukan.
6. Melindungi data pengguna, kredensial, file, dan akses administratif.
7. Mendukung pengembangan bertahap P0–P3 tanpa mengunci platform pada arsitektur yang terlalu kompleks sejak awal.
8. Memungkinkan peningkatan kapasitas, penggantian provider, dan pemisahan komponen ketika kebutuhan nyata sudah terbukti.

## 1.2 Recommended Starting Architecture

**Proposed baseline: Modular Monolith dengan background workers dan adapter integrasi.**

Pada tahap awal, backend direkomendasikan dibangun sebagai satu aplikasi modular yang memiliki batas domain, kontrak internal, dan pemisahan lapisan yang jelas. Proses yang membutuhkan waktu atau sumber daya besar dapat dijalankan oleh worker terpisah, tetapi tidak perlu langsung dipecah menjadi banyak microservices.

Alasan pendekatan ini:

- Lebih sederhana untuk dikembangkan, diuji, dan di-deploy oleh tim kecil.
- Mengurangi kompleksitas jaringan, autentikasi antarlayanan, observability, dan deployment.
- Tetap memungkinkan pemisahan domain melalui module boundaries.
- Memudahkan perubahan skema dan integrasi pada tahap awal.
- Menyediakan jalur evolusi apabila kelak sebagian domain membutuhkan deployment atau scaling independen.

Modular monolith bukan berarti semua kode dicampur dalam satu folder. Setiap domain harus memiliki tanggung jawab, interface, dan aturan dependensi yang eksplisit.

Microservices tidak menjadi target awal hanya karena TORQMETRA memiliki 12 modul produk. Pemisahan layanan baru dipertimbangkan ketika ada kebutuhan nyata, misalnya beban komputasi berbeda, kebutuhan scaling independen, kebutuhan isolasi keamanan, atau siklus rilis yang berbeda.

## 1.3 Architecture Scope

Arsitektur mencakup:

- Web client: public experience, authenticated workspace, dan administration console.
- Backend application: domain modules, application services, dan API layer.
- Data layer: relational database, object storage, cache, dan search/geospatial capability apabila diperlukan.
- Background processing: queue, workers, scheduled jobs, dan job status.
- External integrations: AI provider, email/OTP, OAuth, data provider, payment provider di masa mendatang, dan layanan geografis apabila digunakan.
- Operational foundation: configuration, secrets, logging, monitoring, backup, deployment, dan testing.

---

# 2. Architectural Principles

## 2.1 Domain-Oriented Modular Design

Backend dibagi berdasarkan tanggung jawab domain produk, bukan sekadar berdasarkan jenis file teknis. Setiap modul memiliki aturan bisnis dan operasi yang jelas.

## 2.2 Single Source of Truth for Canonical Vehicle Data

Automotive Encyclopedia menjadi sumber utama identitas dan spesifikasi kendaraan yang telah dikelola platform. Modul lain menggunakan referensi/ID kendaraan dan tidak membuat salinan independen yang kemudian dapat berbeda tanpa kontrol.

Data personal, hasil analisis, hasil simulasi, dan konfigurasi modifikasi disimpan sebagai data turunan atau data pengguna yang tetap merujuk ke identitas kendaraan utama.

## 2.3 API-First Contracts

Komunikasi antara frontend dan backend, serta integrasi eksternal, harus memiliki kontrak yang eksplisit. Bentuk request, response, error, authentication, pagination, dan versioning harus terdokumentasi di `API_SPECIFICATION.md`.

## 2.4 Separation of Concerns

Presentation, application logic, domain rules, data access, dan external integration harus dipisahkan. Komponen UI tidak boleh menjadi tempat utama aturan bisnis atau akses langsung ke database.

## 2.5 Deterministic Computation vs. Generative AI

Calculation engine untuk simulasi dan perhitungan teknis harus menjadi komponen deterministik yang dapat diuji. LLM dapat membantu menjelaskan input, hasil, dan konsep, tetapi tidak boleh menjadi sumber angka simulasi yang seharusnya dihitung oleh engine.

## 2.6 Asynchronous Processing for Heavy Tasks

Operasi yang membutuhkan waktu lama atau sumber daya besar—misalnya simulasi, image analysis, import data, pemrosesan aset, atau pekerjaan AI tertentu—dapat dijalankan melalui background job. Frontend menerima job status dan hasil ketika tersedia.

## 2.7 Security by Design

Authentication, authorization, input validation, secret management, data protection, rate limiting, dan audit harus menjadi bagian rancangan sejak awal, bukan tambahan setelah fitur selesai.

## 2.8 Progressive Complexity

Fitur kompleks dapat dimulai dari versi sederhana yang memenuhi kebutuhan P0/P1, lalu dikembangkan lebih jauh. Ketersediaan fitur harus mengikuti kesiapan data, aset, infrastruktur, serta hasil validasi.

## 2.9 Observable and Testable Components

Setiap komponen penting harus dapat diuji dan dipantau. Error, job status, performa API, dan aktivitas penting harus memiliki mekanisme pencatatan yang memadai tanpa membocorkan data sensitif.

## 2.10 Replaceable External Providers

Integrasi AI, email, OAuth, payment, map, dan layanan pihak ketiga harus melalui adapter/interface agar provider dapat diganti tanpa mengubah seluruh domain produk.

---

# 3. High-Level System Context

## 3.1 System Context Diagram

Diagram berikut menggambarkan hubungan TORQMETRA dengan pengguna dan layanan eksternal pada tingkat konseptual.

```mermaid
flowchart TB
    Guest[Guest User]
    User[Registered User]
    Admin[Administrator]
    Internal[Developer / Tester]

    subgraph TM[TORQMETRA Platform]
        Web[Web Application]
        API[Backend API & Application Layer]
        Domain[Product Domain Modules]
        Data[(Primary Data Store)]
        Storage[(Object / Media Storage)]
        Jobs[Background Jobs & Workers]
    end

    AI[Ollama Local AI Runtime]
    Email[Email / OTP Provider]
    OAuth[OAuth Identity Provider]
    Sources[External Automotive Data Sources]
    Maps[Map / Geospatial Provider]
    Payment[Payment Provider - Future]

    Guest --> Web
    User --> Web
    Admin --> Web
    Internal --> Web
    Web <--> API
    API <--> Domain
    Domain <--> Data
    Domain <--> Storage
    Domain --> Jobs
    Jobs <--> Data
    Jobs <--> Storage
    Jobs <--> AI
    API <--> OAuth
    API --> Email
    Jobs --> Email
    Jobs <--> Sources
    Web -. optional map data .-> Maps
    API -. future integration .-> Payment
```

Layanan eksternal pada diagram merupakan kategori integrasi. Provider aktual belum ditetapkan. Akses data eksternal harus memperhatikan legalitas, lisensi, kualitas, dan ketentuan penggunaan.

## 3.2 Main System Actors

- **Guest:** mengakses halaman publik dan fitur yang diperbolehkan tanpa akun.
- **Registered User:** menggunakan fitur personal berdasarkan status akun dan entitlement.
- **Administrator:** mengelola data, konten, pengguna, dan konfigurasi sesuai permission.
- **Developer/Tester:** menggunakan akses internal sesuai kebutuhan pengembangan/pengujian.
- **External Provider:** menyediakan kemampuan eksternal melalui adapter yang dikendalikan backend atau worker.

---

# 4. Logical Architecture

## 4.1 Logical Layer Diagram

```mermaid
flowchart TB
    subgraph Presentation[Presentation Layer]
        Public[Public Landing & Editorial]
        App[Authenticated Workspace]
        AdminUI[Administration Console]
        Immersive[3D / Simulator Experience]
    end

    subgraph Application[Application Layer]
        Controllers[API Controllers / Route Handlers]
        UseCases[Application Services / Use Cases]
        Auth[Authentication & Authorization]
        JobsAPI[Job Orchestration]
    end

    subgraph Domain[Domain Layer]
        Vehicle[Vehicle Domain]
        AI[AI Orchestration Domain]
        Compare[Comparison Domain]
        Sim[Simulation Domain]
        ThreeD[3D Asset & Experience Domain]
        World[Global Explorer Domain]
        Ownership[Ownership / Maintenance / Modification]
        Learning[Learning & Content Domain]
        Workspace[User Workspace Domain]
        Subscription[Subscription & Entitlement Domain]
        AdminDomain[Administration & Governance Domain]
    end

    subgraph Infrastructure[Infrastructure Layer]
        Repositories[Repositories / Data Access]
        Relational[(Relational Database)]
        Object[(Object Storage / CDN)]
        Cache[(Cache - Optional)]
        Queue[(Job Queue)]
        Adapters[External Provider Adapters]
        Observability[Logs / Metrics / Traces]
    end

    Presentation --> Controllers
    Controllers --> UseCases
    Controllers --> Auth
    UseCases --> Domain
    UseCases --> JobsAPI
    Domain --> Repositories
    Repositories --> Relational
    Domain --> Object
    JobsAPI --> Queue
    Queue --> Adapters
    Adapters --> Observability
    Infrastructure --> Observability
```

Aturan dependensi:

- Presentation hanya berkomunikasi melalui application/API contracts, bukan mengakses database secara langsung.
- Controller menangani HTTP/protocol concerns dan delegasi ke application services.
- Application services mengorkestrasi use case.
- Domain layer berisi aturan bisnis utama.
- Infrastructure mengimplementasikan akses database, storage, queue, dan provider eksternal.
- Domain tidak boleh bergantung langsung pada framework UI atau provider eksternal tertentu.

## 4.2 Presentation Layer

Presentation layer berisi pengalaman pengguna:

1. **Public Experience:** landing page, editorial, public vehicle exploration, dan halaman publik.
2. **Authenticated Workspace:** dashboard, Personal Garage, saved activities, dan fitur yang membutuhkan akun.
3. **Administration Console:** dashboard administrator, data verification, content management, feedback, dan access administration.
4. **Immersive Experience:** layar 3D viewer dan simulator yang dapat menggunakan ruang layar lebih luas serta kontrol khusus.

Komponen UI harus mengikuti `DESIGN.md`. Aturan akses tetap diperiksa di backend; menyembunyikan menu atau tombol di frontend bukan pengamanan yang cukup.

## 4.3 Application Layer

Application layer menangani use case dan alur aplikasi, antara lain:

- Menerima request dan memvalidasi bentuk input.
- Memeriksa authentication dan authorization.
- Menjalankan use case melalui domain services.
- Mengelola transaksi dan batas operasi.
- Mengorkestrasi background job.
- Mengubah hasil domain menjadi response API.
- Menangani error secara konsisten.

Application layer tidak boleh menampung seluruh logika produk dalam controller yang besar.

## 4.4 Domain Layer

Domain layer mengelompokkan aturan bisnis utama TORQMETRA. Pembagian domain rinci dijelaskan pada Bagian 5.

## 4.5 Infrastructure Layer

Infrastructure menyediakan implementasi teknis untuk:

- Database connection dan repositories.
- Object/media storage.
- Cache apabila dibutuhkan.
- Job queue dan worker runtime.
- AI, email, OAuth, map, payment, dan data-source adapters.
- Logging, metrics, tracing, dan error reporting.

---

# 5. Backend Domain Boundaries

## 5.1 Domain Module Mapping

| Product Module | Backend Domain Responsibility |
|---|---|
| 01. Automotive Encyclopedia | Brand, manufacturer, model, generation, variant, configuration, specifications, taxonomy, source provenance |
| 02. Automotive AI Intelligence | AI request orchestration, context retrieval, image-analysis workflow, response/source references |
| 03. Vehicle Comparison & Intelligence | Vehicle selection, specification alignment, comparison result, comparison history |
| 04. Race & Performance Simulator | Simulation setup, validation, calculation engine, job execution, telemetry, replay metadata, result history |
| 05. Interactive 3D Vehicle Experience | 3D asset metadata, asset availability, component mapping, viewer configuration, annotations |
| 06. TORQMETRA WORLD — Global Explorer | Country/region, brand origin, facilities, R&D locations, markets, circuit/geospatial records |
| 07. Maintenance & Ownership Center | Maintenance schedule references, user maintenance records, reminders, ownership-linked records |
| 08. Modification & Tuning Intelligence | Component catalog/references, compatibility rules, modification builds, technical impact metadata |
| 09. Automotive Learning Center | Learning categories, lessons, glossary, learning resources, bookmarks/progress references |
| 10. User Workspace & Personal Garage | User preferences, garage membership, collections, saved items, activity references, personal notes |
| 11. Subscription & Access Management | Identity integration, roles, permissions, entitlements, plans, quotas, account lifecycle |
| 12. Administration & Content Management | Admin workflows, content publishing, verification, moderation, audit, platform configuration |

Cross-Platform Capabilities—landing/editorial, onboarding, help, tutorials, feedback, notifications, localization, and global navigation—dapat diimplementasikan sebagai shared application capabilities atau domain pendukung. Tidak perlu dipaksakan menjadi service terpisah.

## 5.2 Module Ownership Rules

1. Automotive Encyclopedia memiliki kepemilikan atas identitas dan spesifikasi kendaraan kanonis.
2. Modul lain menyimpan referensi ke entitas kendaraan dan hanya menyimpan data tambahan yang memang menjadi tanggung jawab domainnya.
3. AI boleh membaca dan menyintesis informasi yang diizinkan, tetapi tidak boleh langsung mempublikasikan perubahan ke data kendaraan kanonis.
4. Simulator memiliki calculation engine dan hasil simulasi sendiri; AI hanya dapat membantu menjelaskan hasil.
5. User Workspace menyimpan aktivitas dan referensi personal, sedangkan domain sumber tetap mengelola data teknisnya.
6. Administration & Content Management menyediakan workflow administratif, tetapi aturan domain tetap dijalankan oleh domain pemilik data.
7. Subscription & Access Management menjadi sumber keputusan role, permission, dan entitlement. Setiap endpoint terlindungi wajib menggunakan keputusan akses dari backend.

## 5.3 Internal Module Communication

Untuk modular monolith tahap awal, komunikasi antardomain dapat menggunakan application services dan interface internal yang eksplisit.

Hindari:

- Mengakses tabel milik domain lain secara langsung dari sembarang modul.
- Mengimpor internal implementation domain lain tanpa kontrak.
- Membuat circular dependency.
- Menggandakan data kendaraan kanonis ke tabel personal tanpa kebutuhan yang jelas.

Untuk perubahan yang perlu memicu proses lain, pertimbangkan domain event/internal event yang memiliki kontrak dan aturan retry. Event internal tidak harus langsung menggunakan message broker eksternal pada tahap awal.

---

# 6. Frontend Architecture

## 6.1 Frontend Application Areas

Frontend TORQMETRA setidaknya memiliki tiga area pengalaman:

- **Public site:** landing page, editorial, informasi produk, serta akses publik.
- **Application workspace:** dashboard dan fitur pengguna terdaftar.
- **Administration console:** fitur internal yang dilindungi permission.

Area tersebut dapat berada dalam satu web application dengan route/layout boundaries yang jelas. Pemisahan menjadi aplikasi berbeda baru dipertimbangkan jika kebutuhan deployment, keamanan, atau tim mengharuskannya.

## 6.2 Frontend Structure Principles

- Gunakan shared design tokens dan reusable components sesuai `DESIGN.md`.
- Pisahkan route/page composition dari domain-specific components.
- Kelompokkan UI berdasarkan feature/domain, bukan hanya berdasarkan jenis file.
- Pisahkan server state, local UI state, dan form state.
- Gunakan typed API client atau kontrak API yang konsisten.
- Validasi input pada frontend untuk usability, tetapi ulangi validasi penting pada backend.
- Terapkan loading, empty, error, success, dan permission-denied states.
- Gunakan lazy loading untuk fitur berat seperti 3D, map, dan simulator.
- Hindari mengunduh aset berat pada halaman yang tidak membutuhkannya.

## 6.3 Rendering Strategy

Strategi rendering dapat berbeda berdasarkan jenis halaman:

- Public landing, editorial, dan halaman katalog yang dapat diindeks: pertimbangkan server rendering atau static generation sesuai karakter kontennya.
- Dashboard dan workspace personal: gunakan rendering yang sesuai dengan kebutuhan autentikasi dan data dinamis.
- 3D viewer, globe, dan simulator: muat komponen interaktif secara terpisah/lazy dan siapkan fallback ketika perangkat tidak mendukung.

Framework dan strategi rendering final belum diputuskan.

## 6.4 Design System Integration

Implementasi frontend harus mengikuti token dan pola yang disepakati pada `DESIGN.md`, termasuk:

- Contextual dark/light environments.
- Typography, spacing, layout, border, surface, dan elevation.
- Navigation modes.
- Component states dan interaction feedback.
- Motion tokens, scroll storytelling, carousel behavior, dan reduced-motion support.
- Responsive behavior desktop, tablet, dan mobile.

Figma menjadi acuan visual final ketika komponen dan halaman telah disetujui. Jika implementasi membutuhkan perubahan desain, perubahan harus dicatat dan diselaraskan.

---

# 7. Backend Architecture

## 7.1 Backend Responsibilities

Backend bertanggung jawab atas:

- Authentication integration dan session handling.
- Authorization, role, permission, dan entitlement checks.
- Business rules dan validasi domain.
- Vehicle data management dan source provenance.
- AI request orchestration dan retrieval context.
- Comparison processing.
- Simulation orchestration dan calculation execution.
- 3D asset metadata dan access control.
- Geospatial/global explorer data.
- User workspace, maintenance, modification, dan learning records.
- Administration workflow, notification, feedback, dan audit.
- API contracts dan integrasi layanan eksternal.

## 7.2 Layered Backend Structure

Struktur konseptual backend:

```text
backend/
  src/
    modules/
      identity-access/
      automotive-encyclopedia/
      ai-intelligence/
      vehicle-comparison/
      performance-simulator/
      vehicle-3d/
      global-explorer/
      maintenance-ownership/
      modification-tuning/
      learning-center/
      user-workspace/
      administration/
    shared/
      authorization/
      validation/
      errors/
      events/
      logging/
      pagination/
      files/
    infrastructure/
      database/
      storage/
      queue/
      providers/
      observability/
    api/
      routes-or-controllers/
      middleware/
      schemas/
    workers/
    config/
    tests/
```

Ini adalah contoh pembagian tanggung jawab, bukan struktur folder final yang mengikat framework tertentu. Penamaan dan susunan final dapat menyesuaikan stack yang dipilih.

## 7.3 API Layer

API layer menjadi pintu komunikasi antara frontend dan backend. Tanggung jawabnya:

- Routing dan HTTP handling.
- Authentication middleware.
- Authorization checks.
- Input schema validation.
- Request correlation ID.
- Rate limiting dan abuse protection.
- Standardized response dan error mapping.
- API versioning.

API tidak boleh memberikan akses langsung ke tabel atau fungsi internal yang tidak seharusnya diekspos.

---

# 8. Data Architecture Overview

## 8.1 Data Storage Roles

| Storage Type | Responsibility | Status |
|---|---|---|
| Relational database | Data kendaraan, pengguna, relasi, transaksi, permission, metadata, dan catatan | Core requirement; engine TBD |
| Object storage | Gambar, video yang diizinkan, file upload, dan aset 3D | Proposed |
| CDN | Distribusi aset publik/berizin secara efisien | Proposed |
| Cache | Data sementara, cache query, atau session-related data sesuai desain | Optional / need-based |
| Search index | Pencarian kendaraan, glossary, dan konten dalam skala lebih besar | Future / evaluate |
| Geospatial capability | Query lokasi, wilayah, fasilitas, dan sirkuit | Evaluate; dapat dimulai dari relational extension |
| Job queue | Penjadwalan dan pemrosesan pekerjaan asynchronous | Required when async jobs are introduced |

## 8.2 Recommended Data Principles

1. Gunakan database relasional sebagai kandidat utama untuk data inti karena banyak entitas memiliki relasi yang kuat dan membutuhkan konsistensi.
2. Pisahkan file/media binary dari database; simpan metadata dan referensinya pada database.
3. Simpan identitas kendaraan pada struktur kanonis yang dapat dirujuk modul lain.
4. Gunakan primary key internal yang stabil; jangan menjadikan nama kendaraan sebagai satu-satunya identifier.
5. Pertahankan konteks pasar, model year, generasi, varian, dan konfigurasi.
6. Simpan satuan dan definisi pengukuran secara eksplisit.
7. Simpan sumber, provenance, status verifikasi, dan waktu pembaruan untuk data yang memerlukannya.
8. Bedakan data kanonis platform dari data personal pengguna.
9. Hindari menyimpan ulang hasil turunan jika hasil dapat dihitung ulang dengan aman; tetapi simpan snapshot ketika diperlukan untuk reproduksibilitas, audit, atau riwayat.
10. Kebijakan indeks, partitioning, cache, dan search engine ditentukan dari pengukuran serta kebutuhan akses.

## 8.3 High-Level Data Domains

- Identity & Access: users, identities, sessions, roles, permissions, entitlements.
- Automotive Catalog: manufacturers, brands, models, generations, variants, configurations, specifications, taxonomies.
- Provenance & Verification: sources, source references, verification records, conflicts, review status.
- Content & Learning: editorial content, lessons, glossary, categories, media references.
- User Workspace: garage entries, collections, bookmarks, preferences, notes, activity references.
- Comparison: comparison requests, selected vehicle configurations, saved comparison snapshots.
- Simulation: simulation configuration, engine/model version, input snapshot, run status, telemetry, result snapshot.
- 3D Experience: vehicle asset metadata, variants, component hotspots, asset versions.
- Ownership & Modification: maintenance records, reminders, modification builds, component references.
- Global Explorer: countries, regions, facilities, R&D centers, markets, circuits, coordinates, source references.
- Operations: feedback, notifications, audit events, background jobs, system configuration.

Detail entitas, atribut, key, cardinality, dan relasi akan dijabarkan di `DATA_MODEL.md`.

## 8.4 Canonical Data vs. User Data

Data kanonis kendaraan dikelola melalui Automotive Encyclopedia dan workflow verifikasi. Data personal seperti status kepemilikan, catatan servis, wishlist, atau preferensi pengguna disimpan terpisah dan mengacu pada ID kendaraan kanonis.

Perubahan pada spesifikasi kendaraan kanonis tidak boleh secara diam-diam mengubah catatan personal atau snapshot hasil simulasi/perbandingan yang membutuhkan konteks historis.

---

# 9. API & Integration Architecture

## 9.1 API Style

**Approved baseline:** RESTful HTTP API dengan JSON dan kontrak OpenAPI (`/api/v1`). Detail kontrak didefinisikan di `API_SPECIFICATION.md`.

GraphQL, RPC, atau protokol khusus hanya dipertimbangkan bila terdapat kebutuhan yang jelas dan manfaatnya melebihi kompleksitas tambahan.

## 9.2 API Design Rules

- Gunakan prefix versi, misalnya `/api/v1`, sebagai usulan awal.
- Gunakan resource naming yang konsisten.
- Dokumentasikan request, response, validation, dan error.
- Terapkan pagination/filter/sort untuk daftar data besar.
- Gunakan identifier stabil, bukan nama tampilan sebagai kunci.
- Gunakan idempotency untuk operasi yang dapat memicu duplikasi bila dikirim ulang, ketika sesuai.
- Batasi field dan data sensitif yang dikirim ke client.
- Gunakan request ID/correlation ID untuk membantu tracing.
- Hindari memaparkan detail stack trace atau konfigurasi internal dalam response.

## 9.3 API Response & Error Handling

Response harus memiliki format konsisten dan tidak mengungkap data internal. Secara konseptual, response dapat memuat:

- Status keberhasilan atau kegagalan.
- Data hasil apabila tersedia.
- Pesan yang aman dan dapat dipahami.
- Error code yang stabil untuk frontend.
- Metadata pagination atau job status apabila relevan.
- Request/correlation ID untuk troubleshooting.

Struktur final ditetapkan dalam `API_SPECIFICATION.md`.

## 9.4 External Integration Adapter

Setiap layanan eksternal harus diakses melalui adapter/interface yang sesuai. Adapter mengelola autentikasi provider, timeout, retry, mapping response, error normalization, dan observability.

Integrasi yang diperkirakan:

- AI inference dan image analysis.
- Email untuk OTP, verifikasi, dan notifikasi.
- OAuth/identity provider.
- Automotive data/reference sources.
- Map/geospatial provider apabila dibutuhkan.
- Payment provider pada fase monetisasi, jika diputuskan.
- CDN atau asset delivery.

## 9.5 Provider Independence

Domain produk tidak boleh terikat langsung pada format internal satu provider. Response provider perlu dinormalisasi ke bentuk internal yang dikendalikan TORQMETRA. Pergantian provider tidak boleh menuntut perubahan besar pada domain yang tidak terkait.

---

# 10. AI Architecture

## 10.1 AI as an Orchestration Capability

Automotive AI Intelligence menjadi lapisan orkestrasi untuk pertanyaan dan analisis otomotif. AI memanfaatkan data katalog, sumber yang diizinkan, konteks halaman, dan layanan eksternal sesuai permission serta kebijakan privasi.

AI tidak menjadi database utama dan bukan sumber kebenaran spesifikasi kendaraan.

## 10.2 Conceptual AI Request Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Web UI
    participant API as Backend API
    participant AI as AI Orchestrator
    participant Data as Vehicle / Content Data
    participant Provider as AI Provider

    User->>UI: Mengirim pertanyaan / gambar
    UI->>API: Request dengan konteks yang diizinkan
    API->>API: Auth, permission, validation, quota
    API->>AI: Jalankan use case AI
    AI->>Data: Ambil konteks dan referensi relevan
    Data-->>AI: Data terstruktur dan sumber
    AI->>Provider: Prompt + context yang telah disiapkan
    Provider-->>AI: Model response
    AI->>AI: Validasi, normalisasi, dan source mapping
    AI-->>API: Jawaban + referensi + batasan
    API-->>UI: Response yang aman
    UI-->>User: Menampilkan hasil
```

## 10.3 AI Guardrails

- AI hanya menjawab ruang lingkup otomotif sesuai kebijakan produk.
- AI harus menggunakan konteks data yang relevan dan tidak mengarang spesifikasi.
- Informasi yang tidak tersedia atau meragukan harus dinyatakan secara transparan.
- Sumber yang diberikan kepada model harus dapat ditelusuri ketika memungkinkan.
- Data pribadi dan file pengguna tidak boleh dikirim ke provider tanpa dasar, tujuan, dan kontrol yang sesuai.
- Output AI tidak boleh langsung menulis ke canonical vehicle data tanpa workflow verifikasi.
- Image recognition adalah identifikasi berbasis visual, bukan sertifikasi atau diagnosis teknis resmi.
- Provider/model, prompt strategy, retrieval design, evaluation dataset, dan quota masih menjadi keputusan lanjutan.

## 10.4 AI vs. Deterministic Calculation

AI dapat menjelaskan perbedaan performa, menafsirkan grafik, atau membantu pengguna memahami hasil. Namun, nilai seperti waktu tempuh, akselerasi, kecepatan, telemetry, dan hasil simulasi harus berasal dari calculation engine yang terdefinisi dan dapat diuji.

---

# 11. Simulation & Compute Architecture

## 11.1 Calculation Engine Boundary

Race & Performance Simulator memiliki calculation engine terpisah secara logis dari API controller, UI, dan AI provider. Engine menerima input terstruktur, menjalankan model perhitungan yang terversi, dan menghasilkan output yang dapat direproduksi berdasarkan input serta versi model.

## 11.2 Simulation Job Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Simulator UI
    participant API as Backend API
    participant Queue as Job Queue
    participant Worker as Simulation Worker
    participant Engine as Calculation Engine
    participant DB as Data Store

    User->>UI: Memilih kendaraan dan parameter
    UI->>API: Membuat simulation request
    API->>API: Auth, permission, validation
    API->>DB: Simpan konfigurasi dan status queued
    API->>Queue: Enqueue simulation job
    API-->>UI: Job ID dan status queued
    Queue->>Worker: Ambil job
    Worker->>Engine: Jalankan model perhitungan
    Engine-->>Worker: Telemetry dan result
    Worker->>DB: Simpan snapshot hasil dan model version
    Worker-->>Queue: Tandai completed/failed
    UI->>API: Poll/subscribe job status
    API-->>UI: Status dan hasil tersedia
```

## 11.3 Simulation Integrity Requirements

- Simpan input snapshot, kondisi simulasi, asumsi, unit, dan model/calculation version.
- Replay harus menggunakan hasil simulasi yang sama; perubahan playback speed hanya mengubah presentasi, bukan perhitungan.
- Validasi input sebelum job dijalankan.
- Job harus memiliki status seperti queued, running, completed, failed, atau cancelled jika didukung.
- Retry harus aman dan tidak membuat hasil ganda yang tidak diinginkan.
- Hasil harus diberi label sebagai simulasi/estimasi, bukan pengukuran nyata.
- Model awal Drag Race mengikuti cakupan dan aturan yang ditetapkan di PRD. Circuit Race dan model lanjut merupakan pengembangan berikutnya.

## 11.4 Resource Isolation

Proses simulasi atau tugas komputasi berat tidak boleh mengunci request web umum. Worker dapat dijalankan dengan kapasitas dan concurrency yang dikendalikan. Kebutuhan scaling worker ditentukan melalui pengukuran.

---

# 12. 3D, Media & Asset Architecture

## 12.1 Asset Separation

File gambar, video, model 3D, texture, dan media lainnya disimpan di object storage atau layanan asset yang sesuai, bukan sebagai binary besar di relational database. Database menyimpan metadata, ownership, license/provenance, version, format, ukuran, dan relasi asset terhadap kendaraan atau konten.

## 12.2 3D Asset Metadata

Metadata asset 3D dapat mencakup:

- Vehicle/variant/configuration reference.
- Asset type: exterior, interior, component, animation, texture, atau preview.
- File format dan version.
- Resolution/quality level.
- Supported interactions, seperti rotasi, hotspot, door/hood/trunk, dan lighting, jika memang tersedia.
- Source, license, attribution, dan usage restrictions.
- Processing/availability status.

## 12.3 Delivery & Performance

- Gunakan lazy loading dan asset loading berdasarkan kebutuhan halaman.
- Pertimbangkan level of detail atau quality variants untuk perangkat berbeda.
- Hindari memuat semua asset 3D saat halaman katalog dibuka.
- Siapkan fallback berupa gambar atau media alternatif jika model 3D tidak tersedia atau perangkat tidak mendukung.
- Asset delivery dapat menggunakan CDN apabila skala dan kebutuhan distribusi membenarkannya.
- Hak penggunaan aset harus diperiksa sebelum dipublikasikan.

## 12.4 Interactive Control Boundary

Frontend menangani interaksi kamera dan kontrol viewer, sedangkan backend menyediakan metadata, izin akses, referensi asset, dan informasi komponen. Kemampuan membuka pintu, kap mesin, bagasi, menyalakan lampu, atau mengganti interior bergantung pada struktur dan lisensi model 3D yang tersedia; desain UI tidak boleh mengasumsikan semua model mendukung semua interaksi.

---

# 13. Global Explorer & Geospatial Architecture

TORQMETRA WORLD membutuhkan data negara, wilayah, brand origin, headquarters, R&D centers, assembly/manufacturing facilities, markets, dan racing circuits.

Prinsip arsitektur:

- Simpan koordinat dan konteks geografis bersama sumber serta status verifikasi.
- Bedakan lokasi perusahaan, fasilitas, pasar, dan sirkuit.
- Gunakan identifier geografi yang konsisten.
- Dukungan geospatial query dapat dimulai dari kemampuan database yang dipilih dan dikembangkan sesuai kebutuhan.
- Map tiles, geocoding, atau layanan pihak ketiga harus melalui adapter serta memperhatikan lisensi.
- Marker clustering dan level-of-detail dapat dikerjakan pada layer presentasi dan/atau query service sesuai skala.
- Globe/Map renderer tidak menjadi sumber data utama; ia memvisualisasikan data yang disediakan backend.

Detail entitas dan relasi geografis akan dijabarkan di `DATA_MODEL.md`.

---

# 14. Identity, Authentication & Authorization Architecture

## 14.1 Identity Boundary

Subscription & Access Management menjadi domain utama yang menghubungkan identitas, status akun, role, permission, dan entitlement. Mekanisme autentikasi dapat menggunakan implementasi internal atau identity provider, tetapi keputusan akses produk tetap dikendalikan backend TORQMETRA.

## 14.2 Access Decision

Setiap request terlindungi harus memeriksa:

1. Apakah identitas/sesi valid?
2. Apakah akun dalam status yang diizinkan?
3. Apakah role memiliki permission untuk tindakan tersebut?
4. Apakah entitlement/kuota membolehkan penggunaan fitur jika fitur memiliki batasan?
5. Apakah pengguna memiliki akses terhadap resource tertentu (misalnya data personal miliknya)?

Role, permission, dan subscription/entitlement merupakan konsep berbeda. Premium tidak otomatis memberi hak administrator.

## 14.3 Authentication Options

Kebutuhan produk mencakup email/password, integrasi Google, pemulihan akun, dan OTP via email sesuai desain produk. Provider OAuth dan layanan email final belum ditetapkan.

Credential, token, OTP, dan session secret harus dikelola melalui mekanisme aman yang dijelaskan lebih rinci di `SECURITY_ARCHITECTURE.md`.

---

# 15. Background Jobs, Events & Notifications

## 15.1 When to Use Background Jobs

Gunakan background jobs untuk operasi yang:

- Berpotensi melewati batas waktu request web.
- Membutuhkan komputasi besar.
- Memanggil provider eksternal yang dapat lambat.
- Memproses banyak data atau file.
- Perlu dijadwalkan atau diulang dengan aman.

Contoh: simulation runs, image analysis, AI processing tertentu, bulk import, asset processing, email delivery, scheduled reminders, dan data verification tasks.

## 15.2 Job Lifecycle

Setiap job perlu memiliki identitas, jenis job, status, waktu dibuat/dimulai/diselesaikan, retry count apabila relevan, error category yang aman, serta referensi hasil. Informasi sensitif tidak boleh dimasukkan ke job log secara berlebihan.

## 15.3 Event & Notification Separation

Peristiwa domain seperti maintenance reminder due, feedback replied, atau simulation completed dapat memicu notifikasi. Domain yang menghasilkan peristiwa tidak perlu mengetahui detail UI Notification Center atau provider email. Notification capability mengatur preferensi, target, delivery channel, dan status notifikasi.

---

# 16. Security & Privacy Architecture

Security detail berada pada `SECURITY_ARCHITECTURE.md`, tetapi prinsip arsitektur minimum meliputi:

- HTTPS/TLS untuk komunikasi eksternal.
- Secure password hashing jika password dikelola secara internal.
- Session/token lifecycle dan revocation yang jelas.
- Backend authorization pada setiap endpoint/resource terlindungi.
- Least privilege untuk user, admin, developer, tester, service account, dan database role.
- Input validation dan output encoding sesuai konteks.
- File upload validation, size limits, content checks, dan storage access policy.
- Rate limiting dan abuse protection pada endpoint sensitif.
- Secret management di luar source code dan repository.
- Pencatatan audit untuk tindakan administratif dan keamanan penting.
- Data minimization, retention, deletion, dan consent/notice sesuai kebutuhan.
- Redaction terhadap password, token, OTP, API key, dan data sensitif dari log.
- Dependency updates dan security testing.

## 16.1 Trust Boundaries

Area trust boundary utama:

1. Browser/client ke backend API.
2. Backend ke database dan object storage.
3. Backend/worker ke AI dan provider eksternal.
4. Admin interface ke fungsi administratif.
5. Uploaded files ke pipeline processing.
6. Public content ke data internal yang belum dipublikasikan.

Semua lintas batas tersebut harus memiliki autentikasi, otorisasi, validasi, dan observability yang sesuai.

---

# 17. Deployment & Environment Architecture

## 17.1 Environment Separation

Lingkungan yang direkomendasikan:

- **Local Development:** pengembangan pada mesin developer dengan data dummy atau development-safe.
- **Testing/CI:** menjalankan automated tests dan quality checks.
- **Staging:** lingkungan pra-produksi untuk validasi integrasi dan acceptance.
- **Production:** layanan yang digunakan pengguna.

Environment harus memisahkan konfigurasi, kredensial, database, dan storage. Data production tidak boleh disalin sembarangan ke local/testing tanpa perlindungan dan dasar yang sesuai.

## 17.2 Deployment Components

Komponen deployment konseptual:

- Web application runtime.
- Backend/API runtime (dapat berada dalam deployment yang sama pada tahap awal atau dipisah sesuai stack).
- Background worker runtime.
- Relational database.
- Object storage/media delivery.
- Queue/cache jika digunakan.
- Monitoring dan log collection.

Pemisahan fisik dan provider deployment belum ditetapkan. Untuk awal, pilih susunan yang mudah dioperasikan dan memenuhi kebutuhan keamanan, performa, backup, serta biaya.

## 17.3 CI/CD Principles

Pipeline sebaiknya memeriksa:

- Formatting dan linting.
- Type checking/static analysis sesuai stack.
- Unit tests.
- Integration tests yang relevan.
- Build validation.
- Security/dependency checks.
- Migration validation.
- Deployment approval sesuai lingkungan.

Perubahan database harus memiliki migration dan rencana rollback atau recovery yang sesuai.

---

# 18. Observability, Reliability & Recovery

## 18.1 Observability

Sistem harus menyediakan:

- Structured application logs.
- Error tracking.
- API latency dan request metrics.
- Background job status dan duration.
- Database health dan query metrics yang relevan.
- Resource utilization.
- Availability monitoring.
- Correlation/request IDs untuk menelusuri satu alur request.

## 18.2 Reliability

- Gunakan timeout untuk komunikasi ke provider eksternal.
- Retry hanya pada operasi yang aman untuk diulang.
- Terapkan idempotency untuk pekerjaan yang dapat terduplikasi.
- Gunakan fallback ketika layanan pendukung tidak tersedia.
- Pisahkan kegagalan worker dari request web utama.
- Hindari cascading failure akibat satu provider eksternal.

## 18.3 Backup & Recovery

Database dan aset penting memerlukan strategi backup yang diuji secara berkala. RPO, RTO, retensi backup, lokasi penyimpanan, dan prosedur pemulihan merupakan keputusan operasional yang masih perlu ditetapkan berdasarkan risiko dan kemampuan infrastruktur.

---

# 19. Performance & Scalability Strategy

## 19.1 Performance Priorities

- Optimalkan halaman publik dan katalog agar tidak memuat aset yang tidak dibutuhkan.
- Gunakan image optimization, responsive images, dan lazy loading.
- Gunakan pagination/filter pada katalog besar.
- Hindari query database berulang yang tidak diperlukan.
- Cache data baca yang stabil jika pengukuran menunjukkan manfaat.
- Jalankan pekerjaan berat melalui worker.
- Muat 3D, globe, dan visualisasi kompleks secara on-demand.
- Batasi ukuran payload API dan file upload.

## 19.2 Scaling Strategy

Scaling dilakukan berdasarkan pengukuran:

- Web/API capacity dapat ditingkatkan secara horizontal atau vertikal sesuai platform.
- Worker dapat ditingkatkan terpisah dari web/API ketika beban asynchronous bertambah.
- Database dapat dioptimalkan melalui indeks, query tuning, connection management, dan strategi kapasitas.
- Media dapat didistribusikan melalui object storage/CDN.
- Search service terpisah dipertimbangkan ketika kebutuhan pencarian melampaui kemampuan solusi awal.

Target awal NFR pada PRD—termasuk API p95, Core Web Vitals, availability, dan pengujian concurrent users—menjadi sasaran validasi, bukan jaminan kapasitas sebelum diuji.

---

# 20. Technology Selection Strategy

## 20.1 Technology Decisions Are Separate from Architecture Principles

Arsitektur menetapkan tanggung jawab, batas komponen, alur data, dan aturan integrasi. Pemilihan framework/library/provider adalah keputusan teknologi yang harus dievaluasi secara terpisah.

## 20.2 Approved Technology Baseline (`TECH_STACK.md`)

> **Monorepo & Ownership:** Frontend (`apps/web/`) dan backend (`apps/api/`) dipisahkan sebagai dua aplikasi dalam satu **Monorepo (`pnpm` workspace)**, bukan microservices. Frontend berkomunikasi dengan backend hanya melalui REST API (`/api/v1`) dan tidak pernah mengakses PostgreSQL secara langsung. Backend (`apps/api/`) memiliki tanggung jawab penuh atas akses database, skema Drizzle ORM, dan migrasi. **Supabase tidak digunakan.**

Ringkasan teknologi yang telah disetujui pada `TECH_STACK.md` dan `SYSTEM_ARCHITECTURE.md`:

| Area | Approved Baseline | Notes |
|---|---|---|
| Frontend | Next.js 16.x + React 19.x + TypeScript + Tailwind CSS 4.x | Public pages, workspace, routing, Server Components default |
| Backend | Node.js 26.x LTS + NestJS 12.x + TypeScript | Modular Monolith dengan pemisahan domain |
| Relational database | PostgreSQL 18.x | Relasi kendaraan, user data, provenance, transaksi |
| ORM / query layer | Drizzle ORM 0.45.x (`node-postgres`) | Type-safe schema, migration, query control |
| Cache / queue | PostgreSQL job records (tanpa Redis di baseline) | Redis/queue eksternal ditunda kecuali terbukti dibutuhkan |
| Object storage | SeaweedFS | Penyimpanan biner media dan aset 3D (GLB/glTF) |
| Search | PostgreSQL full-text & structured filtering awal | Dedicated search engine ditunda kecuali dibutuhkan |
| 3D rendering | Three.js + React Three Fiber + WebGL | Asset pipeline GLB/glTF, kontrol kamera & hotspots |
| Globe / map | Web-based geospatial visualization | Evaluasi lisensi data, map tiles, dan performa |
| AI | Ollama (local-first AI runtime) | Melalui backend `AI Intelligence` module; tanpa AI API berbayar |
| Email / OTP | Provider TBD | Perlu delivery monitoring dan abuse control |
| Hosting / container | Ubuntu Server 26.04 LTS + Docker Compose + Caddy | Self-managed, free-first infrastructure |

Pemilihan final harus mempertimbangkan skill tim, kemampuan maintenance, biaya, dokumentasi, komunitas, keamanan, dan integrasi. Hindari memilih teknologi hanya karena sedang populer.

## 20.3 Architecture Decision Records

Keputusan teknologi atau perubahan arsitektur yang berdampak besar sebaiknya dicatat di `docs/decisions/` menggunakan Architecture Decision Record (ADR).

Setiap ADR minimal mencatat:

- ID dan judul keputusan.
- Status (Proposed, Accepted, Rejected, Superseded).
- Context/problem.
- Options considered.
- Decision.
- Rationale.
- Consequences/trade-offs.
- Related documents.

---

# 21. Development Phase Alignment

| Phase | Architectural Focus | Product Enablement |
|---|---|---|
| P0 — Foundation | Web app foundation, modular backend, relational data foundation, identity/access, admin/data workflow, logging/testing/deployment baseline | Module 01, 11, 12 and base landing/navigation |
| P1 — Core Experience | AI adapter/orchestration, comparison services, learning/content, user workspace, notification/feedback, saved activity | Module 02, 03, 09, 10 and core cross-platform capabilities |
| P2 — Interactive Experience | Job queue/workers, calculation engine, 3D asset pipeline, geospatial capability, ownership/modification services | Module 04, 05, 06, 07, 08 |
| P3 — Expansion | Optimize scaling, advanced search/AI, expanded asset/data pipeline, premium/payment integration if approved, advanced analytics | Pendalaman dan ekspansi seluruh modul |

Fondasi untuk fitur tahap berikutnya boleh disiapkan lebih awal, tetapi implementasi penuh mengikuti prioritas, dependensi, dan kesiapan.

---

# 22. Architecture Quality Attributes & Validation

Arsitektur harus divalidasi melalui implementasi dan pengujian, bukan hanya melalui diagram.

| Quality Attribute | Validation Approach |
|---|---|
| Modularity | Dependency review, module boundary tests, code review |
| Data integrity | Database constraints, transaction tests, data validation tests |
| Security | Authorization tests, security testing, dependency checks, upload tests |
| Performance | Load tests, API latency, Core Web Vitals, query profiling |
| Reliability | Provider failure tests, retry/idempotency tests, worker failure tests |
| Scalability | Load tests and capacity evaluation |
| Maintainability | Static analysis, code review, documentation, test coverage review |
| AI quality | Groundedness/source evaluation, test prompts, image recognition evaluation set |
| Simulation integrity | Deterministic/reproducibility tests, model validation, input boundary tests |
| 3D usability/performance | Device/browser testing, asset loading measurements, fallback tests |

Detail strategi pengujian dan acceptance test akan ditulis dalam `TESTING_STRATEGY.md`.

---

# 23. Open Architecture Decisions

Hal berikut belum diputuskan dan harus dicatat sebelum memengaruhi implementasi terkait:

1. Frontend framework dan rendering strategy final.
2. Backend framework dan struktur package final.
3. Relational database engine dan ORM/query layer.
4. Cache, queue, dan worker technology.
5. Search engine dan strategi indexing.
6. AI provider, model, retrieval strategy, dan data-processing policy.
7. 3D engine/library serta pipeline aset.
8. Map/globe/geospatial provider dan ketentuan lisensinya.
9. OAuth provider dan email/OTP provider.
10. Hosting/cloud provider, deployment topology, dan region.
11. Backup retention, RPO, dan RTO.
12. Observability, error tracking, dan alerting tools.
13. Apakah ada kebutuhan untuk memisahkan deployment domain tertentu setelah beban dan tim berkembang.
14. Standar API final, termasuk versioning dan strategi streaming/progress update.

Keputusan tersebut tidak harus diselesaikan sekaligus. Putuskan sesuai prioritas dan kebutuhan implementasi. Jangan membuat asumsi seolah-olah pilihan kandidat sudah disetujui.

---

# 24. Relationship to Other Project Documents

| Document | Relationship with ARCHITECTURE.md |
|---|---|
| README.md | Menyediakan konteks umum dan cara memulai proyek |
| PRD.md | Menentukan apa yang harus disediakan produk; ARCHITECTURE menjelaskan rancangan teknisnya |
| DESIGN.md | Menentukan pengalaman dan tampilan; frontend architecture mengimplementasikan pola tersebut |
| DATA_MODEL.md | Merinci entitas, atribut, keys, dan relasi data yang digunakan arsitektur |
| API_SPECIFICATION.md | Merinci kontrak komunikasi API yang diimplementasikan backend |
| SECURITY_ARCHITECTURE.md | Merinci kontrol keamanan dan privasi yang diwajibkan arsitektur |
| TESTING_STRATEGY.md | Memvalidasi fungsi, kualitas, dan batas arsitektur melalui pengujian |
| DEPLOYMENT_OPERATIONS.md | Menjelaskan prosedur deployment dan operasional secara rinci |
| DATA_SOURCES.md | Mencatat sumber data otomotif, provenance, dan ketentuan penggunaannya |
| ASSET_LICENSES.md | Mencatat lisensi media, model 3D, font, dan aset lainnya |

---

# 25. Architecture Governance

1. Perubahan arsitektur harus tetap selaras dengan visi, ruang lingkup, dan aturan produk pada PRD.
2. Batas tanggung jawab domain harus dijaga dan perubahan lintas domain harus dievaluasi.
3. Keputusan teknologi penting harus dicatat melalui ADR.
4. Perubahan API atau data model harus memperbarui dokumen terkait.
5. Secret, credential, token, dan private key tidak boleh dimasukkan ke dokumentasi publik atau repository.
6. Diagram harus diperbarui jika struktur sistem berubah secara substansial.
7. AI coding assistant harus membaca dokumen arsitektur yang relevan sebelum membuat perubahan sistem, serta melaporkan konflik atau asumsi yang belum diputuskan.
8. Implementasi tidak boleh menambahkan layanan, dependensi, atau kompleksitas arsitektur tanpa kebutuhan yang jelas.

## Expected Outcomes

Dengan adanya ARCHITECTURE.md, TORQMETRA diharapkan memiliki:

- Gambaran sistem dan batas komponen yang jelas.
- Rancangan modular backend dan lapisan aplikasi.
- Pembagian tanggung jawab untuk 12 Product Modules.
- Aturan pengelolaan data kendaraan kanonis dan data pengguna.
- Rancangan integrasi AI, calculation engine, 3D, geospatial, dan background jobs.
- Prinsip API, authentication, authorization, dan external adapters.
- Fondasi deployment, observability, reliability, dan scalability.
- Arah evaluasi teknologi tanpa mengunci pilihan sebelum waktunya.
- Daftar keputusan arsitektur yang masih terbuka.

**Catatan status:** Dokumen ini merupakan rancangan arsitektur awal. Modular monolith, pemisahan worker, dan kandidat teknologi adalah rekomendasi untuk dievaluasi. Keputusan stack, provider, deployment, serta detail database/API akan difinalkan melalui pembahasan dan dokumen teknis terkait.
