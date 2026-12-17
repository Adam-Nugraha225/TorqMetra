# API SPECIFICATION — TORQMETRA

## 1. Overview

Dokumen ini menjelaskan standar komunikasi antara frontend dan backend TORQMETRA, termasuk struktur API, endpoint utama, format request dan response, autentikasi, otorisasi, validasi, serta penanganan error.

API TORQMETRA menggunakan pendekatan RESTful dengan format pertukaran data JSON.

**Tujuan utama:**
- Menetapkan standar komunikasi frontend dan backend.
- Menjaga konsistensi struktur API di seluruh fitur.
- Memastikan setiap endpoint memiliki validasi dan kontrol akses.
- Mempermudah pengembangan, pengujian, serta pemeliharaan sistem.

## 2. API Standards

| Aspek | Standar |
|---|---|
| Architecture | RESTful API |
| Base Path | `/api/v1` |
| Data Format | JSON |
| Character Encoding | UTF-8 |
| Backend | NestJS + TypeScript |
| API Documentation | OpenAPI |
| Database Access | Drizzle ORM |
| Timezone | UTC (ISO 8601) |
| Naming | Lowercase, plural nouns untuk resource |
| Versioning | URL-based versioning |

### 2.1 HTTP Methods

| Method | Penggunaan |
|---|---|
| GET | Mengambil data |
| POST | Membuat data atau menjalankan suatu proses |
| PUT | Mengganti keseluruhan resource |
| PATCH | Memperbarui sebagian resource |
| DELETE | Menghapus resource |

### 2.2 URL Convention

Contoh pola endpoint:

- `GET /api/v1/vehicles`
- `GET /api/v1/vehicles/{vehicleId}`
- `POST /api/v1/vehicles`
- `PATCH /api/v1/vehicles/{vehicleId}`

Gunakan resource sebagai bagian utama URL. Hindari penggunaan nama endpoint berupa kalimat atau nama fungsi yang tidak konsisten.

## 3. Response Standards

### 3.1 Successful Response

Response sukses menggunakan struktur yang konsisten.

Contoh:

    {
      "success": true,
      "data": {
        "id": "uuid",
        "name": "Toyota Avanza"
      },
      "meta": null
    }

Untuk response berbentuk daftar dengan pagination:

    {
      "success": true,
      "data": [],
      "meta": {
        "page": 1,
        "limit": 20,
        "totalItems": 100,
        "totalPages": 5
      }
    }

`meta` digunakan ketika informasi tambahan diperlukan, misalnya pagination. Untuk response yang tidak membutuhkannya, nilainya dapat berupa `null` atau dihilangkan sesuai standar implementasi yang ditetapkan.

### 3.2 Error Response

Contoh:

    {
      "success": false,
      "error": {
        "code": "RESOURCE_NOT_FOUND",
        "message": "The requested vehicle was not found.",
        "details": null
      }
    }

Error tidak boleh menampilkan informasi internal seperti stack trace, kredensial, query database, atau detail konfigurasi server kepada pengguna.

### 3.3 HTTP Status Codes

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Resource berhasil dibuat |
| 202 | Request diterima untuk diproses secara asynchronous |
| 204 | Berhasil tanpa response body |
| 400 | Request tidak valid |
| 401 | Belum terautentikasi |
| 403 | Tidak memiliki izin |
| 404 | Resource tidak ditemukan |
| 409 | Konflik data atau kondisi resource |
| 413 | Ukuran payload terlalu besar |
| 415 | Format media tidak didukung |
| 422 | Data gagal memenuhi aturan validasi |
| 429 | Terlalu banyak request |
| 500 | Kesalahan internal server |

## 4. Request Standards

### 4.1 Query Parameters

Query parameters digunakan untuk pencarian, filter, sorting, dan pagination.

Contoh:

    GET /api/v1/vehicles?page=1&limit=20&search=toyota

Parameter umum:

| Parameter | Fungsi |
|---|---|
| `page` | Nomor halaman |
| `limit` | Jumlah data per halaman |
| `search` | Pencarian berdasarkan kata kunci |
| `sortBy` | Field pengurutan |
| `sortOrder` | `asc` atau `desc` |
| `filter` | Filter sesuai kebutuhan resource |

Setiap endpoint hanya menerima parameter yang relevan dan harus membatasi nilai pagination agar tidak membebani server.

### 4.2 Request Body

- Gunakan JSON untuk request body standar.
- Validasi setiap input di backend.
- Jangan mempercayai validasi frontend sebagai satu-satunya perlindungan.
- Gunakan DTO dan schema validation pada backend.
- Tolak field yang tidak dikenal atau tidak diizinkan sesuai kebijakan validasi endpoint.

### 4.3 Data Types

| Jenis data | Format |
|---|---|
| ID | UUID |
| Date/time | ISO 8601, UTC |
| Boolean | `true` / `false` |
| Numeric | Number atau string numerik sesuai kebutuhan presisi |
| Optional value | `null` atau field yang tidak dikirim |
| File | Multipart form-data atau mekanisme upload yang ditentukan endpoint |

Nilai spesifikasi kendaraan, ukuran, performa, dan satuan pengukuran harus mengikuti definisi pada `DATA_MODEL.md`.

## 5. Main API Modules & Endpoints

Endpoint berikut merupakan rancangan awal berdasarkan modul dan fitur TORQMETRA. Nama serta detail kontraknya dapat disempurnakan saat implementasi dan audit dokumentasi.

### 5.1 Identity & Authentication

Mengelola akun, autentikasi, sesi, dan profil pengguna.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi akun |
| POST | `/auth/login` | Login |
| POST | `/auth/logout` | Logout |
| POST | `/auth/refresh` | Memperbarui sesi atau token |
| POST | `/auth/forgot-password` | Memulai proses pemulihan password |
| POST | `/auth/reset-password` | Mengatur ulang password |
| GET | `/users/me` | Mengambil profil pengguna |
| PATCH | `/users/me` | Memperbarui profil pengguna |

### 5.2 Automotive Catalog

Mengelola katalog produsen, brand, model, generasi, varian, dan konfigurasi kendaraan.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/manufacturers` | Daftar produsen |
| GET | `/brands` | Daftar brand |
| GET | `/vehicles` | Menjelajahi katalog kendaraan |
| GET | `/vehicles/{vehicleId}` | Detail kendaraan |
| GET | `/vehicles/{vehicleId}/specifications` | Spesifikasi kendaraan |
| GET | `/vehicles/{vehicleId}/media` | Media kendaraan |
| GET | `/vehicles/{vehicleId}/markets` | Informasi pasar kendaraan |
| GET | `/vehicle-models` | Daftar model kendaraan |
| GET | `/vehicle-generations` | Daftar generasi kendaraan |
| GET | `/vehicle-variants` | Daftar varian kendaraan |

### 5.3 Geographic Data

Mengelola informasi negara dan wilayah pasar otomotif.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/countries` | Daftar negara |
| GET | `/markets` | Daftar pasar otomotif |
| GET | `/markets/{marketId}` | Detail pasar |
| GET | `/circuits` | Daftar sirkuit |
| GET | `/circuits/{circuitId}` | Detail sirkuit dan layout |

### 5.4 AI Assistant

Menyediakan layanan AI untuk analisis gambar serta penjelasan pengetahuan otomotif.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/ai/conversations` | Membuat percakapan |
| GET | `/ai/conversations` | Mengambil daftar percakapan |
| GET | `/ai/conversations/{conversationId}` | Detail percakapan |
| POST | `/ai/conversations/{conversationId}/messages` | Mengirim pesan |
| POST | `/ai/image-analysis` | Mengirim gambar untuk dianalisis |
| GET | `/ai/jobs/{jobId}` | Memeriksa status pekerjaan AI |

Pemrosesan AI menggunakan model lokal melalui Ollama. Frontend tidak boleh mengakses Ollama secara langsung. Seluruh permintaan harus melalui backend agar autentikasi, validasi, pengelolaan konteks, dan kontrol akses tetap terpusat.

### 5.5 Vehicle Comparison

Mengelola perbandingan kendaraan berdasarkan spesifikasi dan konteks yang relevan.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/comparisons` | Membuat perbandingan |
| GET | `/comparisons/{comparisonId}` | Melihat hasil perbandingan |
| PATCH | `/comparisons/{comparisonId}` | Memperbarui perbandingan |
| DELETE | `/comparisons/{comparisonId}` | Menghapus perbandingan |
| GET | `/vehicles/{vehicleId}/comparison-data` | Mengambil data pembanding kendaraan |

Perbandingan harus menggunakan konteks spesifikasi yang sesuai, termasuk tahun, generasi, varian, konfigurasi, dan pasar jika relevan. Hasil perbandingan tidak boleh mencampurkan data yang tidak setara tanpa penjelasan.

### 5.6 Racing Simulator

Mengelola sesi simulasi, peserta, konfigurasi kendaraan, dan hasil simulasi.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/simulator/classes` | Daftar kelas simulasi |
| GET | `/simulator/tracks` | Daftar lintasan |
| POST | `/simulator/sessions` | Membuat sesi simulasi |
| GET | `/simulator/sessions/{sessionId}` | Detail sesi |
| POST | `/simulator/sessions/{sessionId}/participants` | Menambahkan peserta |
| POST | `/simulator/sessions/{sessionId}/run` | Menjalankan simulasi |
| GET | `/simulator/jobs/{jobId}` | Memeriksa status simulasi |
| GET | `/simulator/sessions/{sessionId}/results` | Mengambil hasil simulasi |

Sistem harus membedakan kelas balapan dengan aturan keseimbangan dan custom race dengan konfigurasi yang lebih bebas. Perhitungan hasil simulasi berada pada engine backend, bukan ditentukan oleh visualisasi 3D atau AI.

### 5.7 User Workspace

Mengelola garasi pribadi, koleksi, kendaraan tersimpan, catatan, dan aktivitas pengguna.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/garage` | Mengambil garasi pengguna |
| POST | `/garage/entries` | Menambahkan kendaraan ke garasi |
| PATCH | `/garage/entries/{entryId}` | Memperbarui entri garasi |
| DELETE | `/garage/entries/{entryId}` | Menghapus entri garasi |
| GET | `/collections` | Daftar koleksi |
| POST | `/collections` | Membuat koleksi |
| GET | `/saved-vehicles` | Kendaraan tersimpan |
| POST | `/saved-vehicles` | Menyimpan kendaraan |
| DELETE | `/saved-vehicles/{savedVehicleId}` | Menghapus kendaraan tersimpan |
| GET | `/notifications` | Mengambil notifikasi pengguna |

### 5.8 Maintenance & Modification

Mengelola informasi perawatan kendaraan serta modifikasi.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/maintenance/records` | Catatan perawatan |
| POST | `/maintenance/records` | Membuat catatan perawatan |
| PATCH | `/maintenance/records/{recordId}` | Memperbarui catatan |
| DELETE | `/maintenance/records/{recordId}` | Menghapus catatan |
| GET | `/modification-builds` | Daftar modification build |
| POST | `/modification-builds` | Membuat modification build |
| GET | `/modification-builds/{buildId}` | Detail modification build |
| PATCH | `/modification-builds/{buildId}` | Memperbarui modification build |
| DELETE | `/modification-builds/{buildId}` | Menghapus modification build |

### 5.9 Learning & Editorial Content

Mengelola artikel, materi pembelajaran, dan progres belajar.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/articles` | Daftar artikel |
| GET | `/articles/{articleId}` | Detail artikel |
| GET | `/learning/materials` | Daftar materi pembelajaran |
| GET | `/learning/materials/{materialId}` | Detail materi |
| GET | `/learning/progress` | Progres belajar pengguna |
| POST | `/learning/progress` | Menyimpan progres belajar |

### 5.10 Administration

Mengelola katalog, konten, pengguna, moderasi, dan operasional platform.

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/admin/dashboard` | Data dashboard admin |
| GET | `/admin/users` | Daftar pengguna |
| GET | `/admin/review-tasks` | Daftar tugas pemeriksaan |
| POST | `/admin/review-tasks/{taskId}/decisions` | Menyimpan keputusan pemeriksaan |
| POST | `/admin/vehicles` | Menambahkan data kendaraan |
| PATCH | `/admin/vehicles/{vehicleId}` | Memperbarui data kendaraan |
| POST | `/admin/articles` | Membuat artikel |
| PATCH | `/admin/articles/{articleId}` | Memperbarui artikel |
| GET | `/admin/audit-events` | Melihat catatan audit |

Endpoint administrasi hanya dapat digunakan oleh pengguna dengan permission yang sesuai. Perubahan data katalog penting harus dapat ditelusuri melalui audit log.

## 6. Authentication & Authorization

### 6.1 Authentication

API harus memastikan identitas pengguna sebelum memberikan akses ke resource yang memerlukan autentikasi.

Ketentuan:
- Password disimpan menggunakan mekanisme hashing yang aman.
- Sesi atau token dikelola oleh backend.
- Kredensial tidak boleh dikirim atau disimpan melalui mekanisme yang tidak aman.
- Cookie autentikasi, apabila digunakan, harus menerapkan konfigurasi keamanan yang sesuai.
- Endpoint autentikasi harus memiliki perlindungan terhadap percobaan login berlebihan.
- Logout harus mengakhiri atau mencabut sesi yang relevan.

Detail implementasi session, token, dan mekanisme refresh ditetapkan pada tahap implementasi keamanan.

### 6.2 Authorization

Authorization menggunakan gabungan:
- Role-Based Access Control (RBAC).
- Permission.
- Entitlement atau hak akses fitur.
- Ownership atau kepemilikan resource.
- Visibility atau tingkat keterlihatan data.

Setiap request harus diperiksa di backend. Menyembunyikan tombol atau halaman pada frontend tidak dianggap sebagai mekanisme keamanan.

### 6.3 Access Categories

Secara umum, akses dibedakan menjadi:

| Kategori | Hak akses |
|---|---|
| Guest | Fitur publik yang tidak membutuhkan akun |
| Registered User | Fitur pengguna yang memerlukan akun |
| Authorized Contributor | Fitur pengelolaan atau kontribusi sesuai permission |
| Administrator | Pengelolaan platform sesuai hak akses |
| Super Administrator | Pengelolaan dengan hak istimewa tertinggi |

Kategori ini merupakan gambaran akses. Penentuan role dan permission sebenarnya harus mengikuti konfigurasi pada sistem identity dan access control.

## 7. File Upload & Media Handling

Media mencakup gambar kendaraan, gambar komponen, dokumen sumber, dan aset lain yang digunakan platform.

Ketentuan:
- Upload dilakukan melalui backend API.
- Backend memvalidasi tipe file, ukuran, ekstensi, dan konten file.
- File berbahaya atau tidak sesuai kebijakan harus ditolak.
- File privat tidak boleh dapat diakses secara publik tanpa otorisasi.
- Metadata media dikelola dalam PostgreSQL.
- File biner disimpan menggunakan SeaweedFS.
- Akses file harus mengikuti ownership, permission, dan visibility.
- File yang diunggah untuk analisis AI harus diproses dengan kontrol akses yang sesuai.

Penyimpanan file tidak boleh mengekspos kredensial atau endpoint internal SeaweedFS ke frontend.

## 8. Asynchronous Processing

Beberapa proses TORQMETRA membutuhkan waktu pemrosesan lebih lama, seperti:
- Analisis gambar menggunakan AI.
- Pemrosesan dan validasi data katalog.
- Import data.
- Pemrosesan media.
- Perhitungan racing simulator.

Untuk proses tersebut, backend dapat menerima request dan mengembalikan HTTP `202 Accepted` beserta identitas pekerjaan (`jobId`).

Contoh:

    {
      "success": true,
      "data": {
        "jobId": "uuid",
        "status": "pending"
      }
    }

Status pekerjaan setidaknya mencakup:
- `pending`
- `processing`
- `completed`
- `failed`
- `cancelled` apabila pembatalan didukung oleh proses tersebut.

Mekanisme worker dan koordinasi job mengikuti keputusan arsitektur sistem. Teknologi queue tambahan tidak ditetapkan dalam dokumen ini.

## 9. Security Requirements

Setiap API wajib mengikuti ketentuan berikut:

1. Validasi input di backend.
2. Otorisasi pada setiap resource yang membutuhkan kontrol akses.
3. Perlindungan terhadap SQL injection melalui query yang aman dan penggunaan ORM.
4. Perlindungan terhadap XSS, CSRF, dan request berbahaya sesuai konteks.
5. Rate limiting pada endpoint yang rentan disalahgunakan.
6. Pengelolaan CORS secara terbatas dan terkontrol.
7. Penggunaan HTTPS pada lingkungan production.
8. Penyimpanan secret dan kredensial di luar source code.
9. Sanitasi output dan pembatasan informasi error.
10. Audit logging untuk aktivitas sensitif.
11. Pembatasan akses terhadap file dan media privat.
12. Pembatasan penggunaan resource pada endpoint AI dan simulator.

API tidak boleh mempercayai input pengguna, hasil AI, metadata file, maupun data dari sumber eksternal tanpa validasi.

## 10. API Documentation & Maintenance

Dokumentasi API harus mengikuti kontrak implementasi backend dan dikelola menggunakan OpenAPI.

Dokumentasi setiap endpoint sekurang-kurangnya mencakup:
- HTTP method dan URL.
- Deskripsi serta tujuan endpoint.
- Authentication dan permission yang dibutuhkan.
- Path dan query parameters.
- Request body beserta tipe datanya.
- Contoh response sukses.
- Kemungkinan error dan HTTP status.
- Aturan validasi.
- Catatan tambahan jika terdapat proses asynchronous.

Perubahan API harus memperhatikan kompatibilitas dengan frontend dan konsumen API lainnya.

Perubahan yang memutus kompatibilitas harus dipertimbangkan melalui versioning atau mekanisme migrasi yang jelas.

## 11. Implementation Principles

Pengembangan API TORQMETRA harus mengikuti prinsip berikut:

- API menjadi penghubung resmi antara frontend dan backend.
- Frontend tidak mengakses database secara langsung.
- Frontend tidak mengakses Ollama atau layanan infrastruktur internal secara langsung.
- Setiap modul backend bertanggung jawab atas domain dan aturan bisnisnya.
- Endpoint tidak boleh melewati validasi serta aturan bisnis hanya untuk mempermudah implementasi.
- Struktur response dan error harus konsisten.
- Dokumentasi OpenAPI harus diperbarui ketika kontrak API berubah.
- Endpoint dikembangkan berdasarkan kebutuhan fitur yang tercantum dalam `PRD.md` dan struktur data dalam `DATA_MODEL.md`.
- Tidak perlu membuat endpoint untuk seluruh tabel database. API harus berorientasi pada kebutuhan dan alur bisnis aplikasi, bukan sekadar menyalin struktur database.

## 12. Scope & Future Refinement

Dokumen ini menetapkan standar dan rancangan endpoint utama API TORQMETRA.

Hal-hal yang akan diperjelas pada implementasi atau audit akhir:
- Detail request dan response setiap endpoint.
- Mekanisme session dan token yang dipilih.
- Kebijakan pagination, filter, dan sorting per resource.
- Kebijakan upload dan akses media.
- Mekanisme job processing dan worker.
- Detail permission per endpoint.
- Dokumentasi OpenAPI yang sesuai dengan implementasi sebenarnya.

Spesifikasi akhir harus konsisten dengan `PRD.md`, `DESIGN.md`, `TECH_STACK.md`, `ARCHITECTURE.md`, `DATA_MODEL.md`, dan `SYSTEM_ARCHITECTURE.md`.

---

**End of API Specification — TORQMETRA**