# TESTING STRATEGY — TORQMETRA

## 1. Overview

Dokumen ini menjelaskan strategi pengujian sistem TORQMETRA, mulai dari pengujian komponen kecil hingga keseluruhan aplikasi.

Testing dilakukan untuk memastikan bahwa fitur, API, database, AI, simulator, dan infrastruktur bekerja sesuai kebutuhan yang telah ditentukan.

**Tujuan utama:**
- Memastikan setiap fitur berjalan sesuai requirement pada `PRD.md`.
- Menemukan bug dan kesalahan sedini mungkin.
- Memastikan integrasi frontend, backend, dan database berjalan dengan benar.
- Memvalidasi keamanan dan perlindungan data.
- Menjaga kualitas serta konsistensi data otomotif.
- Memastikan performa sistem tetap sesuai kapasitas infrastruktur.
- Mengurangi risiko kesalahan ketika melakukan perubahan atau penambahan fitur.

## 2. Testing Principles

Pengujian TORQMETRA mengikuti prinsip berikut.

### 2.1 Test Early

Pengujian dilakukan sejak tahap pengembangan, bukan hanya ketika aplikasi hampir selesai.

### 2.2 Requirement-Based Testing

Setiap pengujian harus memiliki hubungan dengan requirement, aturan bisnis, atau perilaku sistem yang telah ditentukan.

### 2.3 Risk-Based Testing

Fitur dengan dampak dan risiko tinggi mendapatkan perhatian pengujian lebih besar.

Contohnya:
- Authentication dan authorization.
- Pengelolaan data pengguna.
- Automotive Catalog.
- AI Assistant dan Image Analysis.
- Racing Simulator.
- File upload dan media storage.
- Administrasi data.

### 2.4 Automated Where Practical

Pengujian yang dapat diulang secara konsisten sebaiknya diotomatisasi. Pengujian manual tetap digunakan ketika diperlukan, misalnya untuk evaluasi pengalaman pengguna dan pemeriksaan visual.

### 2.5 Regression Prevention

Perubahan kode tidak boleh merusak fitur yang sebelumnya sudah berfungsi. Pengujian regression harus dilakukan pada area yang terdampak.

### 2.6 Testable Architecture

Setiap modul harus memiliki batas tanggung jawab dan antarmuka yang jelas agar dapat diuji secara terpisah maupun melalui integrasi.

## 3. Testing Scope

Pengujian mencakup seluruh bagian utama TORQMETRA.

| Area | Fokus Pengujian |
|---|---|
| Frontend | Tampilan, interaksi, navigasi, dan responsive behavior |
| Backend | Business logic, service, dan validasi |
| API | Request, response, status code, dan authorization |
| Database | Relasi, constraint, integritas, dan transaksi |
| Authentication | Login, logout, registrasi, dan manajemen sesi |
| Automotive Catalog | Identitas kendaraan dan konsistensi spesifikasi |
| AI System | Kualitas jawaban, grounding, dan analisis gambar |
| Racing Simulator | Perhitungan, konfigurasi, dan hasil simulasi |
| Media Storage | Upload, akses, dan pengelolaan file |
| Security | Kerentanan aplikasi dan kontrol akses |
| Infrastructure | Deployment, konektivitas, dan ketersediaan layanan |
| Performance | Waktu respons dan penggunaan resource |

## 4. Testing Levels

### 4.1 Unit Testing

Menguji bagian terkecil dari aplikasi secara terisolasi.

Fokus pengujian:
- Utility functions.
- Validation functions.
- Business logic.
- Backend services.
- Data transformation.
- Calculation functions.
- Frontend components yang memiliki perilaku penting.

Contoh:
- Menghitung konversi satuan spesifikasi kendaraan.
- Memvalidasi format input registrasi.
- Menghitung perbandingan nilai spesifikasi.
- Memeriksa hasil perhitungan pada simulator.

Tujuan utamanya adalah memastikan setiap komponen menghasilkan perilaku yang benar berdasarkan input yang diberikan.

### 4.2 Integration Testing

Menguji komunikasi antara beberapa komponen atau modul yang bekerja bersama.

Fokus pengujian:
- Backend dengan PostgreSQL.
- Backend dengan Drizzle ORM.
- Frontend dengan backend API.
- AI Module dengan Context Builder dan Ollama.
- Backend dengan SeaweedFS.
- Modul autentikasi dengan authorization.
- Modul simulator dengan data kendaraan dan sirkuit.

Contoh:
Pengguna menyimpan kendaraan ke dalam Personal Garage. Sistem harus memvalidasi pengguna, memeriksa data kendaraan, menyimpan entri, dan mengembalikan response yang benar.

### 4.3 API Testing

Menguji seluruh kontrak API berdasarkan `API_SPECIFICATION.md`.

Aspek pengujian:
- HTTP method dan endpoint.
- Request parameters dan body.
- Response structure.
- HTTP status code.
- Validasi input.
- Authentication.
- Authorization.
- Error handling.
- Pagination, filtering, dan sorting.
- Asynchronous job status.

Contoh:
- GET kendaraan mengembalikan data yang sesuai.
- POST kendaraan menolak input yang tidak valid.
- Pengguna tidak dapat mengakses resource privat milik pengguna lain.
- Endpoint AI mengembalikan job ID ketika proses dilakukan secara asynchronous.

### 4.4 End-to-End (E2E) Testing

Menguji alur penggunaan aplikasi dari awal hingga akhir melalui interaksi yang menyerupai penggunaan nyata.

Contoh skenario:
1. Pengguna membuka TORQMETRA.
2. Pengguna melakukan registrasi dan login.
3. Pengguna menjelajahi Automotive Catalog.
4. Pengguna membuka detail kendaraan.
5. Pengguna menyimpan kendaraan ke Personal Garage.
6. Pengguna melakukan perbandingan kendaraan.
7. Pengguna menggunakan AI Assistant.
8. Pengguna melihat hasil aktivitasnya.

E2E testing digunakan untuk memastikan seluruh komponen yang terlibat dapat bekerja bersama sesuai alur pengguna.

## 5. Frontend Testing

Pengujian frontend berfokus pada tampilan dan perilaku antarmuka.

### 5.1 Component Testing

Pengujian terhadap komponen seperti:
- Navigation bar.
- Button.
- Card.
- Form.
- Modal dan dialog.
- Dropdown.
- Search component.
- Table.
- Vehicle card.
- Comparison interface.

Hal yang diperiksa:
- Komponen tampil sesuai desain.
- Event dan interaksi berfungsi.
- Data ditampilkan dengan benar.
- Loading, empty, success, dan error states ditangani.
- Komponen dapat digunakan kembali tanpa efek samping yang tidak diinginkan.

### 5.2 UI & Responsive Testing

Pengujian memastikan tampilan sesuai `DESIGN.md`.

Cakupan:
- Konsistensi warna dan typography.
- Spacing dan alignment.
- Hierarki informasi.
- Konsistensi komponen.
- Navigasi.
- Tampilan desktop, tablet, dan mobile.
- Tidak terjadi overflow atau layout yang rusak.

### 5.3 Accessibility Testing

Pemeriksaan aksesibilitas mencakup:
- Penggunaan semantic HTML.
- Label pada form.
- Kontras warna.
- Navigasi menggunakan keyboard.
- Focus state.
- Alternative text pada gambar yang informatif.
- Penggunaan elemen interaktif yang dapat dipahami teknologi bantu.

## 6. Backend & Database Testing

### 6.1 Backend Testing

Fokus pengujian:
- Service dan business logic.
- Controller dan request handling.
- DTO dan validation.
- Authorization.
- Error handling.
- Integrasi antar modul.
- Asynchronous processing.

Aturan bisnis harus diuji melalui kondisi normal maupun kondisi yang tidak valid.

### 6.2 Database Testing

Pengujian database mencakup:
- Primary key dan foreign key.
- Unique constraints.
- Relasi antar tabel.
- Nullability dan default values.
- Database transactions.
- Konsistensi data.
- Query dan filtering.
- Migrasi skema database.
- Proses penghapusan dan pembaruan data.

Pengujian harus menggunakan PostgreSQL yang sesuai dengan database sebenarnya, bukan hanya mengandalkan mock untuk pemeriksaan integrasi database.

### 6.3 Data Integrity Testing

Khusus untuk Automotive Catalog:
- Identitas manufacturer, brand, model, generation, variant, dan configuration harus konsisten.
- Data spesifikasi harus terhubung dengan konfigurasi yang tepat.
- Satuan pengukuran harus sesuai dengan definisinya.
- Data dari pasar yang berbeda tidak boleh tertukar.
- Provenance dan verification status harus dipertahankan.
- Data yang belum diketahui tidak boleh dianggap sebagai nilai yang telah terkonfirmasi.
- Perubahan data canonical harus mengikuti aturan pengelolaan dan audit.

## 7. Authentication & Security Testing

Pengujian keamanan mengikuti `SECURITY_ARCHITECTURE.md`.

### 7.1 Authentication Testing

Skenario pengujian:
- Registrasi akun dengan data valid.
- Registrasi dengan data tidak valid.
- Login berhasil dan gagal.
- Logout.
- Pemulihan password.
- Masa berlaku sesi.
- Pencabutan sesi.
- Pembatasan percobaan login.

### 7.2 Authorization Testing

Skenario pengujian:
- Guest tidak dapat mengakses fitur yang memerlukan login.
- Pengguna tidak dapat mengakses resource privat pengguna lain.
- Pengguna tidak dapat menjalankan tindakan administratif tanpa permission.
- Perubahan role dan permission berjalan sesuai aturan.
- Entitlement membatasi akses terhadap fitur yang relevan.

### 7.3 Application Security Testing

Pemeriksaan mencakup:
- SQL Injection.
- Cross-Site Scripting (XSS).
- Cross-Site Request Forgery (CSRF).
- Broken Access Control.
- Broken Authentication.
- Server-Side Request Forgery (SSRF).
- Path Traversal.
- Insecure File Upload.
- Rate limiting.
- Security misconfiguration.

Pengujian harus dilakukan secara terkontrol pada lingkungan testing, bukan dengan mengganggu layanan production.

### 7.4 Infrastructure Security Testing

Pemeriksaan mencakup:
- Port yang terekspos.
- Konfigurasi HTTPS.
- Firewall.
- Hak akses server.
- Keamanan container.
- Penyimpanan secret.
- Isolasi layanan internal.

## 8. AI System Testing

AI memiliki karakteristik khusus karena hasilnya tidak selalu deterministik. Oleh karena itu, pengujiannya tidak cukup hanya memastikan API mengembalikan response sukses.

### 8.1 AI Functional Testing

Menguji:
- AI Assistant dapat menerima dan menjawab pertanyaan.
- Conversation Management berfungsi.
- Riwayat percakapan sesuai dengan pengguna.
- Context Builder mengambil informasi yang relevan.
- AI dapat menggunakan konteks katalog.
- Model lokal dapat dipanggil melalui backend.
- Kegagalan runtime ditangani dengan benar.

### 8.2 AI Quality Evaluation

Kualitas jawaban dinilai berdasarkan:

| Kriteria | Tujuan |
|---|---|
| Accuracy | Ketepatan informasi |
| Relevance | Kesesuaian jawaban |
| Grounding | Kesesuaian dengan data pendukung |
| Hallucination | Kemampuan menghindari informasi palsu |
| Consistency | Konsistensi jawaban |
| Language Quality | Kualitas Bahasa Indonesia dan Inggris |
| Response Time | Kecepatan menghasilkan jawaban |

### 8.3 Image Analysis Testing

Skenario:
- Gambar kendaraan dengan kualitas baik.
- Gambar kendaraan dari sudut berbeda.
- Gambar komponen otomotif.
- Gambar dengan objek yang sulit dikenali.
- Gambar dengan kualitas buruk.
- File dengan format yang tidak didukung.
- File berukuran melebihi batas.
- Gambar yang tidak berkaitan dengan otomotif.

Sistem harus dapat memberikan hasil yang wajar atau menyampaikan keterbatasannya.

### 8.4 AI Security Testing

Pengujian mencakup:
- Prompt injection.
- Manipulasi konteks.
- Kebocoran riwayat percakapan.
- Permintaan data tanpa izin.
- Output dengan format yang tidak valid.
- Instruksi berbahaya di dalam gambar atau dokumen.
- Informasi palsu yang diklaim sebagai data katalog resmi.

### 8.5 Model Evaluation

Model AI yang digunakan harus dievaluasi berdasarkan dataset dan skenario pengujian yang sama agar dapat dibandingkan secara adil.

Pengujian mempertimbangkan:
- Kualitas jawaban.
- Kemampuan memahami istilah otomotif.
- Kemampuan Bahasa Indonesia dan Inggris.
- Kemampuan analisis gambar.
- Kebutuhan CPU, RAM, dan VRAM.
- Waktu inference.
- Konsistensi hasil.

Pemilihan model final tidak boleh hanya berdasarkan hasil satu atau dua pertanyaan percobaan.

## 9. Racing Simulator Testing

Racing Simulator membutuhkan pengujian khusus karena hasilnya melibatkan perhitungan dan banyak parameter.

### 9.1 Calculation Testing

Pengujian meliputi:
- Input spesifikasi kendaraan.
- Parameter performa.
- Konfigurasi kendaraan.
- Kondisi lintasan.
- Kondisi lingkungan.
- Perhitungan hasil simulasi.
- Perhitungan metrik dan hasil peserta.

### 9.2 Simulation Validation

Skenario:
- Simulasi dengan konfigurasi valid.
- Simulasi dengan konfigurasi tidak valid.
- Kendaraan dengan kelas berbeda.
- Balapan dengan kelas yang seimbang.
- Custom race tanpa batasan kelas yang sama.
- Perubahan setup kendaraan.
- Simulasi yang gagal atau dibatalkan.

### 9.3 Deterministic Testing

Untuk input dan versi engine serta konfigurasi yang sama, hasil perhitungan deterministik harus dapat direproduksi.

Setiap hasil perlu dapat ditelusuri ke:
- Versi engine.
- Data kendaraan dan setup yang digunakan.
- Konfigurasi simulasi.
- Parameter lingkungan.
- Asumsi perhitungan.

Perubahan model atau formula simulasi harus melalui regression testing.

### 9.4 3D Visualization Testing

Pengujian visualisasi mencakup:
- Kendaraan dan lintasan ditampilkan dengan benar.
- Model 3D sesuai dengan aset yang digunakan.
- Navigasi dan kamera berfungsi.
- Animasi berjalan dengan baik.
- Tampilan tetap layak pada perangkat yang didukung.
- Visualisasi tidak mengubah atau menggantikan hasil perhitungan engine simulasi.

## 10. Media & File Testing

Pengujian media mencakup:
- Upload gambar yang valid.
- Penolakan format yang tidak didukung.
- Penolakan file terlalu besar.
- Validasi MIME type dan file signature.
- Pemeriksaan metadata.
- Pengambilan file berdasarkan hak akses.
- Penghapusan file.
- Konsistensi metadata PostgreSQL dengan file SeaweedFS.
- Penanganan file yang gagal diproses.

File privat harus tetap terlindungi selama upload, penyimpanan, pemrosesan, dan pengambilan kembali.

## 11. Performance & Load Testing

Pengujian performa dilakukan untuk mengetahui kemampuan sistem menghadapi beban penggunaan.

### 11.1 Performance Testing

Aspek yang diukur:
- API response time.
- Page loading time.
- Database query performance.
- Image loading.
- AI inference time.
- Simulation execution time.
- Penggunaan CPU, RAM, VRAM, dan storage.

### 11.2 Load Testing

Menguji sistem pada tingkat request dan jumlah pengguna yang berbeda untuk mengetahui kapasitas normal dan batas kemampuan sistem.

Fokus:
- Endpoint katalog.
- Pencarian kendaraan.
- Pengambilan spesifikasi.
- Authentication.
- Upload gambar.
- AI Assistant.
- Racing Simulator.

### 11.3 Stress Testing

Menguji sistem pada beban di atas kondisi penggunaan yang direncanakan untuk mengetahui:
- Titik penurunan performa.
- Batas penggunaan resource.
- Kemungkinan kegagalan layanan.
- Kemampuan sistem pulih setelah beban berkurang.

### 11.4 Resource Testing

Pengujian perlu memperhatikan keterbatasan infrastruktur lokal.

AI dan simulator tidak boleh menghabiskan resource sehingga mengganggu layanan penting seperti katalog, autentikasi, dan database.

Pengujian performa harus dilakukan pada kondisi perangkat keras yang dicatat dengan jelas agar hasil pengukuran dapat dibandingkan.

## 12. Test Environments & Test Data

### 12.1 Test Environments

Pengujian mengikuti lingkungan yang telah direncanakan dalam arsitektur sistem.

| Environment | Tujuan |
|---|---|
| Development | Pengujian selama proses pengembangan |
| Testing | Pengujian fitur dan integrasi secara terkontrol |
| Staging | Validasi sistem yang mendekati production |
| Production | Monitoring dan pemeriksaan operasional |

Pengujian eksperimental yang berisiko tidak boleh dijalankan langsung pada production.

### 12.2 Test Data

Data pengujian harus disiapkan sesuai kebutuhan setiap modul.

Ketentuan:
- Gunakan data khusus untuk testing.
- Hindari penggunaan data pribadi pengguna production.
- Sediakan data kendaraan dengan variasi manufacturer, model, tahun, generasi, dan konfigurasi.
- Sediakan data valid, tidak lengkap, dan tidak valid.
- Sediakan file gambar untuk menguji Image Analysis.
- Sediakan skenario percakapan AI.
- Sediakan konfigurasi simulator yang dapat direproduksi.
- Pastikan test data dapat dibuat ulang setelah proses pengujian selesai.

### 12.3 Test Isolation

Pengujian harus memiliki isolasi yang cukup agar:
- Tidak memengaruhi data pengguna lain.
- Tidak menimbulkan konflik antar test.
- Tidak bergantung pada urutan eksekusi secara tidak sengaja.
- Dapat dijalankan ulang dengan hasil yang konsisten.

## 13. Bug & Defect Management

Setiap masalah yang ditemukan harus dicatat dan dikelola sampai diselesaikan atau diputuskan secara jelas.

Informasi minimal:
- Judul masalah.
- Deskripsi.
- Langkah reproduksi.
- Expected result.
- Actual result.
- Environment.
- Tingkat prioritas.
- Bukti pendukung apabila tersedia.
- Status perbaikan.

### 13.1 Severity Classification

| Severity | Deskripsi |
|---|---|
| Critical | Sistem utama tidak dapat digunakan atau terdapat risiko keamanan/data yang sangat serius |
| High | Fitur penting gagal atau menghasilkan kerusakan signifikan |
| Medium | Fitur mengalami gangguan tetapi masih memiliki alternatif penggunaan |
| Low | Gangguan kecil atau masalah visual dengan dampak terbatas |

### 13.2 Defect Lifecycle

Alur pengelolaan bug:

    New
      |
      v
    Reviewed
      |
      v
    Assigned
      |
      v
    In Progress
      |
      v
    Fixed
      |
      v
    Retesting
      |
      +---- Failed ----> In Progress
      |
      v
    Closed

Bug yang belum selesai harus diketahui dan dipertimbangkan sebelum fitur atau versi dirilis.

## 14. Automation & CI Testing

Pengujian otomatis digunakan untuk menjaga kualitas setiap perubahan kode.

GitHub Actions digunakan sebagai bagian dari workflow CI.

### 14.1 CI Checks

Pipeline dapat menjalankan pemeriksaan berikut:

1. Dependency dan project validation.
2. Code linting.
3. Type checking.
4. Build validation.
5. Unit testing.
6. Integration testing.
7. API testing.
8. Test tambahan sesuai kebutuhan perubahan.

Pengujian E2E, security, dan performance dapat dijalankan berdasarkan kebutuhan pipeline, tingkat risiko perubahan, atau jadwal pengujian.

### 14.2 Pull Request Validation

Sebelum perubahan digabungkan:
- Perubahan harus melalui pemeriksaan.
- CI checks yang diwajibkan harus berhasil.
- Bug kritis yang diketahui harus diselesaikan atau ditangani secara resmi.
- Perubahan kontrak API harus memperbarui dokumentasi.
- Perubahan skema database harus disertai migrasi yang sesuai.
- Fitur yang terdampak harus menjalani regression testing.

### 14.3 Test Result Documentation

Hasil pengujian penting harus dapat ditelusuri berdasarkan:
- Versi kode.
- Modul atau fitur yang diuji.
- Environment.
- Skenario pengujian.
- Status hasil.
- Defect yang ditemukan.

## 15. Testing Workflow

Alur umum pengujian dalam pengembangan fitur TORQMETRA:

1. **Requirement Review** — memahami requirement dan acceptance criteria.
2. **Test Planning** — menentukan cakupan dan skenario pengujian.
3. **Test Preparation** — menyiapkan environment dan test data.
4. **Development Testing** — menjalankan unit test dan pemeriksaan selama pengembangan.
5. **Integration Testing** — memeriksa hubungan antar komponen.
6. **E2E Testing** — memeriksa alur penggunaan lengkap.
7. **Security & Performance Testing** — memeriksa risiko dan kemampuan sistem sesuai kebutuhan.
8. **Defect Resolution** — memperbaiki masalah yang ditemukan.
9. **Regression Testing** — memastikan perbaikan tidak merusak fitur lain.
10. **Release Validation** — memastikan kriteria rilis terpenuhi.

Tidak semua perubahan membutuhkan seluruh jenis pengujian dengan tingkat kedalaman yang sama. Cakupan harus disesuaikan dengan dampak dan risiko perubahan.

## 16. Quality Gates & Release Criteria

Sebuah fitur atau versi tidak boleh dinyatakan siap hanya karena berhasil dibangun.

Kriteria kesiapan meliputi:
- Requirement utama telah terpenuhi.
- Fitur berjalan sesuai acceptance criteria.
- Pemeriksaan build dan type checking berhasil.
- Pengujian yang diwajibkan telah lulus.
- Tidak ada defect Critical yang belum ditangani.
- Risiko High telah diperbaiki atau memiliki keputusan penerimaan risiko yang jelas.
- Kontrol keamanan yang relevan telah diuji.
- Data dan migrasi database tetap konsisten.
- Dokumentasi yang terdampak telah diperbarui.
- Proses deployment dan rollback telah dipertimbangkan.

Target angka seperti persentase code coverage dan batas response time akan ditetapkan berdasarkan baseline pengukuran serta kebutuhan fitur, bukan dibuat secara sembarangan sejak awal.

## 17. Implementation Priorities

Testing TORQMETRA dilakukan secara bertahap.

### Phase 1 — Testing Foundation
- Unit testing.
- Backend dan frontend component testing.
- API testing.
- Database integration testing.
- Build dan type checking.
- Basic E2E testing.

### Phase 2 — Functional & Security Validation
- Authentication dan authorization testing.
- Automotive Catalog data integrity testing.
- Media upload testing.
- AI functional testing.
- Simulator calculation testing.
- Security testing.
- Regression testing.

### Phase 3 — Advanced Validation
- AI quality evaluation.
- AI image analysis evaluation.
- Simulator validation yang lebih mendalam.
- Performance dan load testing.
- Accessibility testing.
- Infrastructure testing.
- Backup dan recovery testing.
- Release validation yang lebih menyeluruh.

Urutan ini menjadi prioritas implementasi. Pengujian keamanan dasar dan validasi penting tetap harus dilakukan sebelum fitur terkait digunakan dalam production.

## 18. Constraints & Future Considerations

### 18.1 Validasi Branch & Pull Request (`main`, `frontend`, `backend`)

- **Branch `frontend`:** Lint, typecheck, unit/component test (`Vitest`), dan UI/E2E (`Playwright`) untuk `apps/web/`.
- **Branch `backend`:** Lint, typecheck, unit test, API contract test (`NestJS Testing + Supertest`), dan database integration test terhadap PostgreSQL riil untuk `apps/api/`.
- **Pull Request ke `main` & Pasca-Merge:** Wajib lulus validasi branch terkait, pemeriksaan kontrak `API_SPECIFICATION.md`, *security checks* sesuai `AGENTS.md` Section 8.1, serta *regression & integration test* menyeluruh setelah sinkronisasi antar-branch.

Berdasarkan `TECH_STACK.md` (Section 11), tool pengujian yang telah dipilih meliputi:

- **Unit & Integration (Frontend/Shared):** Vitest.
- **Backend & API Testing:** NestJS Testing + Supertest.
- **E2E & Browser Automation:** Playwright.
- **API Inspection & Manual Testing:** Bruno.

Beberapa hal yang masih ditetapkan lebih lanjut ketika implementasi dimulai:

1. Tool untuk load testing dan performance benchmarking.
2. Target code coverage.
3. Batas waktu respons berdasarkan baseline perangkat keras.
4. Dataset evaluasi AI.
5. Dataset validasi simulator.
6. Detail workflow GitHub Actions.
7. Kebijakan pengujian pada staging dan production.
8. Format dokumentasi hasil pengujian dan defect tracking.

Penambahan tool testing baru di luar yang telah disetujui pada `TECH_STACK.md` memerlukan evaluasi dan persetujuan terlebih dahulu.

Pengujian harus tetap mengikuti arsitektur dan teknologi yang telah ditetapkan dalam dokumen TORQMETRA lainnya.

---

**End of Testing Strategy — TORQMETRA**