# DEVELOPMENT GUIDELINES — TORQMETRA

## 1. Overview

Dokumen ini menetapkan pedoman pengembangan perangkat lunak TORQMETRA, mencakup struktur kode, standar pemrograman, pengelolaan modul, Git workflow, code review, dokumentasi, serta penggunaan AI coding assistant.

Tujuannya adalah menjaga agar proses pengembangan tetap konsisten, terstruktur, mudah dipahami, dan dapat dipelihara dalam jangka panjang.

**Development Principles:**
- Maintainability — kode mudah dipahami dan diperbarui.
- Consistency — mengikuti standar penulisan dan struktur yang sama.
- Modularity — setiap bagian memiliki tanggung jawab yang jelas.
- Reusability — menghindari duplikasi kode yang tidak diperlukan.
- Readability — mengutamakan kode yang mudah dibaca.
- Security — mempertimbangkan keamanan sejak proses pengembangan.
- Testability — kode dapat diuji secara terpisah maupun terintegrasi.
- Documentation — keputusan dan perubahan penting harus terdokumentasi.

## 2. Development Environment

Pengembangan TORQMETRA mengikuti lingkungan dan teknologi yang telah ditetapkan dalam `TECH_STACK.md`.

| Area | Technology |
|---|---|
| Operating System | Windows 11 + WSL2 |
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | NestJS + TypeScript |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| AI Runtime | Ollama |
| Media Storage | SeaweedFS |
| 3D | Three.js + React Three Fiber |
| Containerization | Docker |
| Development Workflow | Git + GitHub |
| CI | GitHub Actions |

Ketentuan:
- Gunakan versi teknologi yang telah disetujui.
- Ikuti konfigurasi project yang sudah tersedia.
- Jangan mengganti framework atau dependency utama tanpa evaluasi dan persetujuan.
- Pastikan lingkungan development dapat dijalankan kembali dengan konfigurasi yang terdokumentasi.
- Jangan menyimpan credential atau secret dalam source code.

## 3. Project Organization

Struktur project harus mengikuti pendekatan Modular Monolith dan pemisahan tanggung jawab frontend, backend, database, serta layanan pendukung.

### 3.1 Frontend Organization

Frontend menggunakan Next.js dengan pengorganisasian berdasarkan halaman, fitur, dan komponen yang dapat digunakan kembali.

Contoh pengelompokan logis:

    frontend/
    ├── app/
    │   ├── (public)/
    │   ├── (auth)/
    │   ├── (workspace)/
    │   └── admin/
    ├── features/
    │   ├── catalog/
    │   ├── comparison/
    │   ├── simulator/
    │   ├── ai-assistant/
    │   └── garage/
    ├── components/
    │   ├── ui/
    │   └── shared/
    ├── hooks/
    ├── lib/
    ├── services/
    ├── stores/
    ├── types/
    └── styles/

Pembagian tersebut merupakan pedoman pengorganisasian, bukan keharusan membuat seluruh folder sejak awal.

Ketentuan:
- `app/` mengatur routing dan komposisi halaman Next.js.
- `features/` menampung implementasi berdasarkan fitur atau domain frontend.
- `components/ui/` menampung komponen antarmuka yang dapat digunakan kembali.
- `components/shared/` menampung komponen lintas fitur.
- `hooks/` menampung custom React hooks.
- `lib/` menampung helper dan konfigurasi pendukung.
- `services/` mengatur komunikasi dengan backend API.
- `stores/` menampung client-side state.
- `types/` menampung definisi tipe yang digunakan bersama.
- `styles/` menampung kebutuhan styling global.

Gunakan Server Components secara default dan Client Components ketika membutuhkan interaksi atau fitur browser.

### 3.2 Backend Organization

Backend menggunakan NestJS dengan pendekatan modular berdasarkan domain bisnis.

Contoh pengelompokan modul:

    backend/
    ├── src/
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
    │   ├── common/
    │   ├── config/
    │   └── main.ts

Setiap modul dapat memiliki controller, service, DTO, repository atau akses data, serta komponen lain yang diperlukan.

Ketentuan:
- Setiap modul bertanggung jawab terhadap domainnya.
- Hindari menempatkan seluruh business logic di controller.
- Controller menangani request dan response.
- Service menangani aturan bisnis dan koordinasi proses.
- Validasi request harus dilakukan sebelum data diproses.
- Akses data harus mengikuti batas tanggung jawab modul.
- Modul tidak boleh memanipulasi tabel internal modul lain secara langsung.
- Komunikasi antar modul harus menggunakan interface atau application service yang sesuai.
- Hindari circular dependency.

Struktur fisik final dapat disesuaikan dengan repository yang dipilih tanpa mengubah batas tanggung jawab modul.

### 3.3 Shared Code

Kode yang digunakan bersama beberapa fitur boleh ditempatkan dalam bagian shared selama memiliki tanggung jawab lintas domain yang jelas.

Jangan memindahkan kode ke shared hanya karena digunakan oleh lebih dari satu file. Pastikan abstraksi tersebut memang relevan dan tidak membuat ketergantungan antar fitur menjadi sulit dipahami.

## 4. Coding Standards

### 4.1 General Rules

- Tulis kode dengan nama variabel, fungsi, dan class yang deskriptif.
- Hindari nama yang terlalu singkat atau ambigu.
- Buat fungsi dengan satu tanggung jawab utama.
- Hindari duplikasi business logic.
- Hindari penggunaan magic numbers tanpa penjelasan.
- Gunakan constant untuk nilai yang digunakan berulang.
- Hindari kode yang tidak digunakan.
- Tangani error secara eksplisit.
- Hindari penggunaan `any` pada TypeScript kecuali benar-benar diperlukan dan alasannya jelas.
- Jangan membuat abstraksi yang berlebihan untuk kebutuhan yang masih sederhana.

### 4.2 TypeScript

TypeScript digunakan sebagai bahasa utama frontend dan backend.

Ketentuan:
- Gunakan type dan interface sesuai kebutuhan.
- Manfaatkan type inference ketika tipe sudah jelas.
- Definisikan tipe untuk data penting dan kontrak komunikasi.
- Hindari casting yang mengabaikan keamanan tipe.
- Gunakan strict type checking sesuai konfigurasi project.
- Hindari penggunaan `any` sebagai solusi cepat terhadap type error.
- Pastikan tipe frontend dan backend tetap selaras dengan kontrak API.

### 4.3 Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Variables | camelCase | `vehicleDetails` |
| Functions | camelCase | `getVehicleDetails` |
| Classes | PascalCase | `VehicleService` |
| Interfaces | PascalCase | `VehicleResponse` |
| Types | PascalCase | `VehicleConfiguration` |
| React Components | PascalCase | `VehicleCard` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_PAGE_SIZE` |
| Database Tables | snake_case, plural | `vehicle_models` |
| Database Columns | snake_case | `created_at` |
| Files | Konsisten dengan jenis file dan konvensi project | `vehicle.service.ts` |

Konvensi penamaan harus digunakan secara konsisten, termasuk pada folder, API, dan database.

### 4.4 Comments

Komentar digunakan untuk menjelaskan alasan, batasan, atau logika yang tidak mudah dipahami dari kode.

Ketentuan:
- Hindari komentar yang hanya mengulang isi kode.
- Jelaskan keputusan teknis yang tidak terlihat jelas.
- Berikan penjelasan pada perhitungan atau aturan bisnis yang kompleks.
- Hapus komentar yang sudah tidak relevan.
- Gunakan komentar untuk mencatat TODO hanya ketika memang ada pekerjaan lanjutan yang jelas.

## 5. Frontend Development Guidelines

Pengembangan frontend harus mengikuti `DESIGN.md`, `PRD.md`, dan `SYSTEM_ARCHITECTURE.md`.

### 5.1 Component Development

- Buat komponen berdasarkan tanggung jawab yang jelas.
- Gunakan kembali komponen yang memang memiliki fungsi dan perilaku serupa.
- Hindari membuat komponen terlalu besar.
- Pisahkan komponen UI dari business logic apabila diperlukan.
- Gunakan props dengan tipe yang jelas.
- Hindari prop drilling yang berlebihan.
- Jangan membuat terlalu banyak komponen abstrak tanpa manfaat nyata.

### 5.2 State Management

Pembagian state mengikuti kebutuhan:

| State | Management |
|---|---|
| Server State | TanStack Query |
| Client State | Zustand |
| Form State | React Hook Form |
| Form Validation | Zod |
| Local UI State | React State |

Hindari menyimpan data server yang sama secara redundan pada banyak tempat.

### 5.3 Rendering & Performance

- Gunakan Server Components secara default.
- Gunakan Client Components hanya ketika diperlukan.
- Optimalkan gambar menggunakan Next Image.
- Hindari request API yang tidak diperlukan.
- Gunakan pagination atau mekanisme pemuatan bertahap untuk data besar.
- Hindari render ulang yang tidak diperlukan.
- Optimalkan komponen 3D agar tidak membebani seluruh halaman.
- Perhatikan loading, error, dan empty states.

### 5.4 UI Consistency

Setiap halaman dan komponen harus mengikuti pedoman dalam `DESIGN.md`.

Jangan membuat variasi warna, typography, spacing, atau interaksi secara sembarangan.

Komponen baru harus mempertahankan konsistensi visual dan pengalaman pengguna di seluruh platform.

## 6. Backend Development Guidelines

### 6.1 Controller & Service

- Controller bertanggung jawab terhadap HTTP request dan response.
- Service bertanggung jawab terhadap business logic.
- Validasi request dilakukan menggunakan mekanisme validasi backend.
- Hindari memasukkan business logic kompleks ke controller.
- Jangan mengembalikan objek internal database secara sembarangan.
- Gunakan response contract yang konsisten dengan `API_SPECIFICATION.md`.

### 6.2 Module Boundaries

Setiap modul harus:
- Memiliki tanggung jawab domain yang jelas.
- Mengelola aturan bisnis domainnya.
- Menggunakan interface untuk komunikasi dengan modul lain.
- Menghindari akses langsung ke implementasi internal modul lain.
- Tidak menciptakan circular dependency.
- Menjaga konsistensi data yang menjadi tanggung jawabnya.

### 6.3 Error Handling

- Gunakan mekanisme exception handling backend secara konsisten.
- Bedakan kesalahan validasi, autentikasi, otorisasi, dan internal.
- Jangan menampilkan detail internal kepada pengguna.
- Catat informasi diagnostik yang diperlukan melalui logging.
- Jangan mengabaikan error tanpa penanganan yang jelas.

### 6.4 Asynchronous Processing

Proses seperti AI image analysis, simulasi, import data, dan pemrosesan media dapat menggunakan mekanisme asynchronous.

Ketentuan:
- Job harus memiliki status yang dapat dipantau.
- Kegagalan harus ditangani dan dicatat.
- Pemrosesan harus memperhatikan timeout dan penggunaan resource.
- Operasi yang berisiko dijalankan ulang harus mempertimbangkan idempotency.
- Hasil job harus terhubung dengan resource dan pengguna yang benar.
- Mekanisme worker tidak boleh melewati kontrol keamanan backend.

Teknologi queue tambahan tidak ditetapkan dalam pedoman ini.

## 7. Database Development Guidelines

Database menggunakan PostgreSQL dan Drizzle ORM sesuai `DATA_MODEL.md`.

Ketentuan:
- Gunakan nama tabel plural dengan `snake_case`.
- Gunakan UUID sebagai identitas sesuai model data.
- Gunakan `TIMESTAMPTZ` untuk penyimpanan waktu.
- Gunakan tipe numerik yang sesuai untuk nilai pengukuran dan keuangan.
- Gunakan JSONB hanya untuk kebutuhan struktur fleksibel yang tervalidasi.
- Terapkan foreign key dan constraint yang diperlukan.
- Gunakan index berdasarkan pola query yang nyata.
- Hindari duplikasi data canonical yang tidak diperlukan.
- Gunakan transaksi untuk operasi yang memerlukan konsistensi.

### 7.1 Schema Changes & Migrations

Setiap perubahan struktur database harus dikelola melalui migration.

Ketentuan:
- Migration harus terdokumentasi dan dapat ditelusuri.
- Hindari perubahan langsung pada database tanpa migration yang sesuai.
- Uji migration sebelum diterapkan pada production.
- Perhatikan kompatibilitas dengan versi aplikasi.
- Hindari penghapusan atau perubahan kolom penting tanpa mempertimbangkan data yang sudah tersimpan.
- Siapkan prosedur pemulihan untuk perubahan yang berisiko.

### 7.2 Automotive Data Rules

Data otomotif memiliki aturan khusus:

- Pisahkan data canonical, data pengguna, dan data turunan.
- Pertahankan hubungan manufacturer, brand, model, generation, variant, dan configuration.
- Selalu pertimbangkan tahun, pasar, dan konteks kendaraan.
- Pertahankan provenance dan status verifikasi.
- Jangan mengganti nilai yang tidak diketahui dengan asumsi.
- Gunakan definisi satuan dan dimensi yang telah ditetapkan.
- Perubahan data canonical harus melalui proses yang memiliki otorisasi dan audit.

## 8. API Development Guidelines

API harus mengikuti `API_SPECIFICATION.md`.

Ketentuan:
- Gunakan prefix `/api/v1/`.
- Gunakan HTTP methods sesuai fungsi.
- Gunakan JSON untuk pertukaran data standar.
- Pertahankan konsistensi response dan error.
- Terapkan pagination untuk daftar data yang besar.
- Validasi semua input di backend.
- Terapkan authorization pada setiap endpoint yang memerlukan pembatasan akses.
- Hindari mengekspos detail database dalam response.
- Dokumentasikan perubahan kontrak API.
- Jangan membuat endpoint yang hanya menyalin seluruh struktur tabel tanpa kebutuhan bisnis.

Perubahan API harus mempertimbangkan dampaknya terhadap frontend dan konsumen API lainnya.

## 9. Security Development Guidelines

Setiap pengembangan fitur harus mengikuti `SECURITY_ARCHITECTURE.md`.

Standar minimum:
- Jangan menyimpan secret dalam source code.
- Jangan mempercayai input frontend.
- Lakukan validasi dan authorization pada backend.
- Lindungi data privat dan resource berdasarkan ownership.
- Gunakan query yang aman.
- Hindari kebocoran informasi melalui error dan logging.
- Perhatikan keamanan file upload.
- Batasi akses layanan internal.
- Gunakan konfigurasi HTTPS untuk production.
- Pastikan operasi administratif memiliki kontrol akses yang benar.

Keamanan tidak boleh dikorbankan hanya untuk mempercepat implementasi.

## 10. Code Quality & Testing

Setiap fitur harus dikembangkan dengan mempertimbangkan pengujiannya.

Ketentuan:
- Tambahkan unit test untuk business logic penting.
- Tambahkan integration test untuk interaksi antarkomponen.
- Uji endpoint yang mengalami perubahan.
- Tambahkan E2E test untuk alur pengguna yang penting.
- Lakukan regression testing pada fitur yang terdampak.
- Periksa error handling dan edge cases.
- Jalankan linting, type checking, dan build validation.
- Jangan menganggap build berhasil sebagai bukti seluruh fitur telah benar.

Detail strategi pengujian mengikuti `TESTING_STRATEGY.md`.

## 11. Git & Version Control Workflow

Git digunakan untuk mengelola perubahan kode dan menjaga riwayat pengembangan.

### 11.1 Branching Strategy & Monorepo Workstreams

TORQMETRA menggunakan **Monorepo (`pnpm` workspace)** dengan target struktur aplikasi `apps/web/` (frontend), `apps/api/` (backend & Drizzle ORM/migrasi), `packages/` (shared bila dibutuhkan), `infra/docker/` (Compose), dan `docs/`.

**Branch resmi pada GitHub (tanpa branch `develop` permanen):**

| Branch | Kepemilikan & Tujuan |
|---|---|
| `main` | Branch integrasi stabil; menerima perubahan melalui Pull Request (PR) yang lulus quality & security checks; tidak ada commit pengembangan rutin langsung. |
| `frontend` | Workstream jangka panjang untuk `apps/web/`. Perubahan diajukan via PR langsung ke `main`. |
| `backend` | Workstream jangka panjang untuk `apps/api/`, skema Drizzle, migrasi database, dan infrastruktur backend. Perubahan diajukan via PR langsung ke `main`. |

> **Catatan Solo Developer:** Saat ini satu Project Owner menyimulasikan dua workstream (`frontend` dan `backend`) untuk melatih isolasi branch, PR, sinkronisasi, dan resolusi konflik. Karena belum ada reviewer terpisah, lakukan *self-review* menyeluruh terhadap diff, kontrak API, dan *security checklist* sebelum merge ke `main`.

#### Alur Pull Request & Sinkronisasi (Merge-Based)
1. Kerjakan perubahan di `frontend` atau `backend` menggunakan *Conventional Commits*.
2. Push ke branch terkait, lalu buka **Pull Request langsung ke `main`**.
3. Pastikan seluruh validasi (lint, typecheck, test, security check) lulus sebelum merge.
4. Setelah merge ke `main`, sinkronkan branch lain dengan `main` terbaru menggunakan `git merge main` (hindari `git push --force` atau mengubah riwayat branch bersama):
   ```powershell
   git checkout frontend
   git pull origin main
   ```
5. Selesaikan konflik di branch kerja, jalankan ulang *integration/regression tests*, lalu lanjutkan pekerjaan berikutnya.
6. **Bedakan dua jenis konflik:** *Git merge conflict* (bentrok baris kode di file yang sama) vs *API integration conflict* (perbedaan ekspektasi request/response antara `apps/web` dan `apps/api` meskipun Git merge bersih).

#### Git Worktree (Opsional)
- **Git repository:** Proyek ber-versi bersama; **Git branch:** jalur pengembangan independen; **Git worktree:** direktori kerja terpisah yang terhubung ke branch berbeda pada satu repository yang sama (kedua branch tetap memiliki struktur folder monorepo yang utuh).
- Worktree bersifat **opsional** untuk mengerjakan `frontend` dan `backend` secara bersamaan di satu mesin. Jangan menjalankan dua instance PostgreSQL/Docker Compose pada port host yang sama secara tidak sengaja.

#### Koordinasi File Bersama (*Shared Files*)
Perubahan pada `package.json` root, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `packages/`, `API_SPECIFICATION.md`, konfigurasi Docker Compose, atau CI harus disepakati sebelum implementasi, ditentukan pemiliknya, dan disinkronkan ke kedua branch setelah merge ke `main`. Frontend tidak boleh mengubah internal database backend secara langsung.

#### Perintah Aman & Tindakan Dilarang
- **Aman:** `git status`, `git diff`, `git pull`, `git merge main`, `git switch` / `git checkout`.
- **Dilarang tanpa persetujuan:** `git push --force`, `git reset --hard` pada pekerjaan bersama, atau menghapus branch/riwayat Git.

### 11.2 Commit Convention

Commit message harus singkat, jelas, dan menggambarkan perubahan.

Format yang dianjurkan:

    type(scope): description

Contoh:

    feat(catalog): add vehicle detail endpoint
    fix(auth): resolve session validation issue
    refactor(simulator): separate calculation logic
    test(catalog): add specification tests
    docs(api): update endpoint documentation
    chore(deps): update approved dependencies

Jenis commit yang umum:
- `feat` — penambahan fitur.
- `fix` — perbaikan bug.
- `refactor` — perubahan struktur tanpa mengubah perilaku utama.
- `test` — penambahan atau perbaikan test.
- `docs` — perubahan dokumentasi.
- `chore` — pemeliharaan project.
- `perf` — peningkatan performa.

### 11.3 Pull Request

Perubahan yang akan digabungkan harus memiliki penjelasan yang memadai.

Pull Request setidaknya mencakup:
- Ringkasan perubahan.
- Alasan perubahan.
- Fitur atau modul yang terdampak.
- Pengujian yang telah dilakukan.
- Screenshot atau bukti apabila menyangkut UI.
- Dampak database atau API apabila ada.
- Catatan risiko atau pekerjaan lanjutan.

### 11.4 Code Review

Sebelum perubahan digabungkan, periksa:
- Kesesuaian dengan requirement.
- Kualitas dan keterbacaan kode.
- Konsistensi arsitektur.
- Keamanan.
- Penggunaan dependency.
- Pengujian.
- Dokumentasi.
- Dampak terhadap fitur lain.

Jangan menggabungkan perubahan yang masih memiliki masalah kritis atau belum dipahami dampaknya.

## 12. Dependency Management

Dependency harus dikelola secara terkontrol agar tidak menambah kompleksitas atau risiko yang tidak diperlukan.

Ketentuan:
- Gunakan dependency yang telah disetujui.
- Periksa tujuan dan kebutuhan sebelum menambahkan package baru.
- Pertimbangkan kemampuan teknologi yang sudah tersedia.
- Periksa kompatibilitas dengan versi project.
- Pertimbangkan keamanan, lisensi, pemeliharaan, dan ukuran dependency.
- Hindari package yang tidak aktif atau tidak memiliki kebutuhan jelas.
- Jangan menginstal dependency hanya karena direkomendasikan AI coding assistant.
- Catat perubahan dependency yang berdampak pada arsitektur atau konfigurasi.

Semua dependency baru yang memengaruhi technology stack harus dievaluasi sebelum disetujui.

## 13. Documentation & Change Management

Dokumentasi harus diperbarui ketika terjadi perubahan yang memengaruhi keputusan atau perilaku sistem.

Dokumen yang perlu diperhatikan:
- `README.md`
- `PRD.md`
- `DESIGN.md`
- `TECH_STACK.md`
- `ARCHITECTURE.md`
- `DATA_MODEL.md`
- `SYSTEM_ARCHITECTURE.md`
- `API_SPECIFICATION.md`
- `AI_SYSTEM_DESIGN.md`
- `SECURITY_ARCHITECTURE.md`
- `TESTING_STRATEGY.md`
- `DEVELOPMENT_GUIDELINES.md`

Ketentuan:
- Perubahan requirement harus diselaraskan dengan `PRD.md`.
- Perubahan desain harus diselaraskan dengan `DESIGN.md`.
- Perubahan teknologi harus memperbarui `TECH_STACK.md`.
- Perubahan arsitektur harus memperbarui dokumen arsitektur yang relevan.
- Perubahan struktur database harus memperbarui `DATA_MODEL.md`.
- Perubahan kontrak API harus memperbarui `API_SPECIFICATION.md`.
- Perubahan mekanisme AI harus memperbarui `AI_SYSTEM_DESIGN.md`.
- Perubahan keamanan harus memperbarui `SECURITY_ARCHITECTURE.md`.
- Perubahan cara pengujian harus memperbarui `TESTING_STRATEGY.md`.

Dokumentasi harus mencerminkan implementasi yang sebenarnya, bukan dibiarkan berbeda dari kode.

## 14. AI-Assisted Development

AI coding assistant boleh digunakan untuk membantu proses pengembangan TORQMETRA, tetapi seluruh hasilnya harus tetap mengikuti keputusan proyek.

### 14.1 AI Usage Principles

AI dapat digunakan untuk:
- Membantu membuat komponen frontend.
- Membuat backend service dan API.
- Membantu menyusun database schema.
- Membantu menulis test.
- Membantu memperbaiki bug.
- Menjelaskan kode dan teknologi.
- Membantu melakukan refactoring.
- Membantu melakukan review awal.

AI bukan pengambil keputusan utama untuk perubahan requirement, arsitektur, atau teknologi.

### 14.2 Documentation-First Approach

Setiap pekerjaan pengembangan harus mengacu pada dokumentasi yang relevan.

Urutan kerja:

1. Memahami requirement dari `PRD.md`.
2. Memeriksa desain pada `DESIGN.md` jika pekerjaan berkaitan dengan UI/UX.
3. Memahami teknologi pada `TECH_STACK.md`.
4. Memeriksa arsitektur terkait.
5. Memeriksa `DATA_MODEL.md` apabila menyangkut data.
6. Memeriksa kontrak pada `API_SPECIFICATION.md` apabila menyangkut API.
7. Memahami aturan keamanan dan pengujian yang relevan.
8. Baru melakukan implementasi.

### 14.3 Technology Restrictions

AI coding assistant tidak boleh secara otomatis:
- Mengganti framework atau bahasa utama.
- Menambahkan database atau storage baru.
- Menggunakan layanan AI berbayar.
- Mengubah pendekatan Modular Monolith menjadi microservices.
- Menambahkan teknologi infrastruktur yang belum disetujui.
- Mengubah struktur database tanpa memperhatikan `DATA_MODEL.md`.
- Mengabaikan batas tanggung jawab modul.

Jika terdapat kebutuhan teknologi baru, AI harus menjelaskan alasan, manfaat, dampak, dan alternatifnya terlebih dahulu.

### 14.4 Review AI-Generated Code

Kode yang dihasilkan AI tidak boleh langsung dianggap benar.

Sebelum diterima:
- Bandingkan dengan requirement.
- Periksa kesesuaian arsitektur.
- Periksa lokasi dan struktur file.
- Pahami fungsi setiap bagian penting.
- Periksa dependency yang digunakan.
- Periksa kemungkinan bug dan security issue.
- Jalankan test dan build yang relevan.
- Lakukan perbaikan sebelum mengintegrasikan kode.

Developer tetap bertanggung jawab atas setiap kode yang digabungkan ke project.

## 15. Feature Development Workflow

Setiap fitur dikembangkan melalui tahapan yang terstruktur.

1. **Requirement Review** — memahami tujuan dan ruang lingkup fitur.
2. **Technical Planning** — menentukan modul, komponen, data, dan integrasi yang terlibat.
3. **Design Review** — memeriksa kebutuhan tampilan dan interaksi jika relevan.
4. **Implementation** — membuat kode sesuai standar project.
5. **Testing** — menguji fungsi dan integrasi.
6. **Code Review** — memeriksa kualitas serta kesesuaian implementasi.
7. **Documentation Update** — memperbarui dokumentasi yang terdampak.
8. **Integration** — menggabungkan perubahan ke branch pengembangan.
9. **Validation** — memastikan fitur bekerja dengan fitur lain.

Setiap fitur sebaiknya dikembangkan dalam unit pekerjaan yang terukur agar perubahan lebih mudah diperiksa dan diperbaiki.

## 16. Definition of Done

Sebuah pekerjaan dianggap selesai apabila:

- Requirement telah dipenuhi.
- Implementasi mengikuti teknologi dan arsitektur yang disetujui.
- Kode memenuhi standar project.
- Validasi dan error handling tersedia.
- Keamanan yang relevan telah diperhatikan.
- Pengujian yang diwajibkan berhasil.
- Tidak terdapat defect kritis yang belum ditangani.
- Dokumentasi yang terdampak telah diperbarui.
- Perubahan telah diperiksa sebelum diintegrasikan.
- Tidak ada dependency atau konfigurasi tidak disetujui yang tertinggal.

Status selesai berarti pekerjaan telah memenuhi kriteria yang relevan, bukan hanya file berhasil dibuat atau halaman berhasil ditampilkan.

## 17. Constraints & Future Considerations

Beberapa detail dapat ditetapkan ketika repository dan proses pengembangan mulai diterapkan:

1. Final repository structure dan monorepo atau pemisahan repository.
2. Detail konfigurasi linting dan formatting.
3. Tool dan konfigurasi testing.
4. Detail branch protection dan approval.
5. Aturan release dan versioning.
6. Pengelolaan dependency dan update berkala.
7. Detail CI workflow pada GitHub Actions.
8. Standar kontribusi ketika jumlah developer bertambah.

Keputusan baru tidak boleh bertentangan dengan dokumentasi yang telah disetujui tanpa melalui evaluasi dan pembaruan yang sesuai.

---

**End of Development Guidelines — TORQMETRA**