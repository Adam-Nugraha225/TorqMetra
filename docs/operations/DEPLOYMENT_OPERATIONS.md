# DEPLOYMENT & OPERATIONS — TORQMETRA

## 1. Overview

Dokumen ini menjelaskan strategi deployment dan pengelolaan operasional TORQMETRA, mulai dari konfigurasi server, containerization, pengelolaan layanan, CI/CD, backup, monitoring, hingga maintenance dan recovery.

Tujuannya adalah memastikan TORQMETRA dapat dijalankan secara konsisten, aman, mudah dipelihara, serta dapat dipulihkan ketika terjadi gangguan.

**Operational Principles:**
- Reliability — menjaga ketersediaan layanan.
- Security — melindungi server, data, dan layanan internal.
- Reproducibility — deployment dapat dijalankan kembali dengan konfigurasi yang terdokumentasi.
- Maintainability — mempermudah pembaruan dan pemeliharaan.
- Resource Efficiency — menggunakan sumber daya secara efisien.
- Recoverability — memastikan sistem dan data dapat dipulihkan.

## 2. Infrastructure & Technology

Deployment TORQMETRA mengikuti teknologi yang telah ditetapkan dalam `TECH_STACK.md`.

| Area | Technology |
|---|---|
| Server Operating System | Ubuntu Server 26.04 LTS |
| Development Environment | Windows 11 + WSL2 |
| Container Engine | Docker Engine / Docker Desktop Personal |
| Container Orchestration | Docker Compose |
| Reverse Proxy | Caddy |
| HTTPS | Let's Encrypt |
| Frontend | Next.js |
| Backend | NestJS |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Media Storage | SeaweedFS |
| AI Runtime | Ollama |
| CI/CD | GitHub Actions |
| Backup | Restic + PostgreSQL Backup |
| Monitoring | Uptime Kuma |

Seluruh layanan dan software wajib mengutamakan penggunaan yang gratis. Infrastruktur tidak boleh bergantung pada layanan cloud berbayar, managed database berbayar, AI API berbayar, cloud GPU berbayar, atau CI runner berbayar.

Biaya perangkat keras, listrik, koneksi internet, dan domain dapat tetap diperlukan sesuai kondisi deployment.

## 3. Deployment Architecture

TORQMETRA menggunakan pendekatan containerized deployment dengan Docker Compose.

### 3.1 High-Level Deployment Flow

    User
      |
      v
    Internet
      |
      v
    Caddy Reverse Proxy
      |
      +------------------+
      |                  |
      v                  v
    Next.js            NestJS
    Frontend           Backend
                          |
             +------------+------------+
             |            |            |
             v            v            v
         PostgreSQL   SeaweedFS     Ollama
             |            |            |
             v            v            v
          Database      Media       Local AI
                       Storage      Runtime

    Internal Job Processing
              |
              +---- AI Processing
              +---- Simulator Processing
              +---- Media Processing
              +---- Data Import

Caddy menjadi pintu masuk komunikasi dari internet. Layanan internal hanya dapat diakses melalui jalur yang telah diizinkan.

### 3.2 Main Services

| Service | Responsibility |
|---|---|
| Caddy | Reverse proxy dan HTTPS |
| Frontend | Menyajikan aplikasi web |
| Backend | API, business logic, dan koordinasi layanan |
| PostgreSQL | Penyimpanan data terstruktur |
| SeaweedFS | Penyimpanan file biner |
| Ollama | Menjalankan model AI lokal |
| Internal Workers | Menangani pekerjaan asynchronous |
| Uptime Kuma | Memantau ketersediaan layanan |

Worker dapat dijalankan sebagai proses atau container terpisah sesuai kebutuhan operasional, tetapi tetap menjadi bagian dari arsitektur Modular Monolith, bukan microservices.

## 4. Environment Management

TORQMETRA menggunakan pemisahan environment untuk menghindari tercampurnya data development, testing, dan production.

| Environment | Purpose |
|---|---|
| Development | Pengembangan dan debugging |
| Testing | Pengujian fungsi dan integrasi |
| Staging | Validasi sebelum production |
| Production | Layanan yang digunakan pengguna |

### 4.1 Development

Lingkungan development dijalankan pada Windows menggunakan **Docker Desktop** (Docker Engine + Docker Compose) dengan konfigurasi target di `infra/docker/` (bukan konfigurasi production).

Ketentuan lokal:
- **PostgreSQL Dedicated Service:** PostgreSQL dijalankan sebagai service container tersendiri melalui Docker Compose dengan *named persistent volume* (bukan Supabase; Supabase tidak digunakan).
- **Keamanan Jaringan Lokal:** Service internal tetap berada di jaringan Compose; bila akses host lokal dibutuhkan untuk tooling, ikat port ke `127.0.0.1` (`localhost`), bukan `0.0.0.0`.
- **Environment Variables:** Gunakan `.env.example` sebagai template yang ter-track; simpan `.env` / `.env.*` lokal di luar Git (ter-ignore oleh `.gitignore`) dan pisahkan dari kredensial production.
- **Worktree & Compose Project Name:** Branch Git tidak otomatis mengisolasi container Docker. Gunakan satu nama project Compose yang konsisten untuk pengembangan solo normal agar tidak menyalakan dua container PostgreSQL pada port yang sama; gunakan nama project, port, dan volume terpisah hanya jika sengaja menguji paralel. Jangan menjalankan perintah destruktif pada volume (`docker volume rm` / `down -v`) tanpa persetujuan.

Digunakan untuk:
- Mengembangkan frontend dan backend.
- Menjalankan PostgreSQL dan layanan pendukung.
- Menguji integrasi antarmodul.
- Menguji AI lokal melalui Ollama.
- Menjalankan pengujian awal.

### 4.2 Testing

Environment testing digunakan untuk pengujian otomatis dan manual.

Ketentuan:
- Menggunakan data pengujian.
- Tidak menggunakan kredensial production.
- Tidak memodifikasi data production.
- Dapat dibuat ulang sesuai kebutuhan pengujian.

### 4.3 Staging

Staging digunakan untuk memastikan aplikasi siap dijalankan pada lingkungan yang mendekati production.

Pemeriksaan meliputi:
- Konfigurasi layanan.
- Database migration.
- Integrasi media dan AI.
- Keamanan.
- Performa.
- Proses deployment dan recovery.

### 4.4 Production

Production merupakan environment aktif yang digunakan pengguna.

Ketentuan:
- Menggunakan HTTPS.
- Menggunakan secret dan kredensial khusus production.
- Layanan internal tidak diekspos secara publik.
- Backup dan monitoring harus aktif.
- Perubahan dilakukan melalui proses release yang terkontrol.

## 5. Docker & Container Management

Docker Compose digunakan untuk mengatur dan menjalankan layanan TORQMETRA.

### 5.1 Containerization

Setiap layanan utama dapat dijalankan menggunakan container sesuai kebutuhan arsitektur.

Ketentuan:
- Setiap container memiliki tanggung jawab yang jelas.
- Gunakan konfigurasi environment sesuai environment yang dijalankan.
- Data persisten harus disimpan pada volume atau lokasi penyimpanan yang sesuai.
- Hindari menaruh data penting hanya di filesystem sementara container.
- Hindari menjalankan container dengan hak istimewa yang tidak diperlukan.
- Gunakan image dari sumber tepercaya.
- Hindari mengekspos port internal secara publik.

### 5.2 Docker Compose

Docker Compose digunakan untuk:
- Mendefinisikan layanan.
- Mengatur network.
- Mengatur volume.
- Mengatur dependency antarlayanan.
- Mengelola environment configuration.
- Menjalankan dan menghentikan layanan.
- Menjalankan proses pembaruan.

File konfigurasi harus dikelola dalam repository. Secret tidak boleh dimasukkan langsung ke file yang dipublikasikan.

### 5.3 Persistent Storage

Data penting harus tetap tersedia meskipun container dihentikan, dibuat ulang, atau diperbarui.

Penyimpanan persisten mencakup:
- PostgreSQL data.
- SeaweedFS data.
- Data konfigurasi yang perlu dipertahankan.
- Data pendukung operasional yang diperlukan.

Penghapusan container tidak boleh secara tidak sengaja menghapus data penting.

## 6. Reverse Proxy & HTTPS

Caddy digunakan sebagai reverse proxy dan pengelola HTTPS.

### 6.1 Reverse Proxy

Caddy bertugas:
- Menerima koneksi publik.
- Meneruskan request ke frontend dan backend.
- Mengelola routing berdasarkan domain atau path.
- Menangani HTTPS.
- Menerapkan konfigurasi akses pada jalur layanan.

Frontend dan backend tidak perlu mengekspos seluruh port internal ke internet.

### 6.2 HTTPS Configuration

Let's Encrypt digunakan untuk penerbitan dan pembaruan sertifikat TLS.

Ketentuan:
- HTTPS wajib digunakan pada production.
- Domain harus dikonfigurasi dengan benar.
- Pembaruan sertifikat harus dipantau.
- Private key harus dilindungi.
- Koneksi dan header keamanan harus dikonfigurasi sesuai kebutuhan aplikasi.

### 6.3 Network Exposure

Hanya layanan yang memang perlu menerima koneksi publik yang boleh diekspos melalui reverse proxy atau aturan jaringan yang sesuai.

PostgreSQL, SeaweedFS, Ollama, serta komponen internal lainnya tidak boleh dibuka langsung ke internet.

## 7. Database Deployment & Migration

PostgreSQL menjadi penyimpanan utama data terstruktur TORQMETRA.

### 7.1 Database Deployment

Ketentuan:
- Database berjalan dalam lingkungan yang aksesnya dibatasi.
- Kredensial dikelola melalui secret atau environment configuration yang aman.
- Data disimpan menggunakan persistent storage.
- Akses database diberikan hanya kepada layanan yang membutuhkan.
- Database tidak boleh memiliki akses publik tanpa alasan dan kontrol khusus.

### 7.2 Database Migration

Drizzle ORM digunakan untuk mengelola perubahan skema database.

Proses migration:
1. Perubahan skema dikembangkan pada environment development.
2. Migration dibuat dan diperiksa.
3. Migration diuji pada environment testing.
4. Backup dilakukan sebelum perubahan production yang berisiko.
5. Migration diterapkan pada production.
6. Aplikasi divalidasi setelah perubahan.

Migration harus mengikuti `DATA_MODEL.md` dan tidak boleh menyebabkan ketidaksesuaian struktur data.

### 7.3 Database Maintenance

Maintenance database mencakup:
- Pemeriksaan kapasitas penyimpanan.
- Pemantauan koneksi.
- Pemantauan query yang bermasalah.
- Pemeriksaan indeks dan performa.
- Pemeriksaan integritas data.
- Pengelolaan backup.
- Penghapusan data sesuai kebijakan retensi.

## 8. Media Storage Operations

SeaweedFS digunakan untuk menyimpan file biner, sedangkan metadata dan relasi file dikelola dalam PostgreSQL.

Ketentuan operasional:
- Pastikan layanan storage tersedia sebelum menerima upload.
- Pantau kapasitas penyimpanan.
- Pastikan akses file mengikuti aturan ownership dan permission.
- Lindungi kredensial storage.
- Pastikan mekanisme backup mencakup file yang diperlukan.
- Perhatikan konsistensi antara metadata dan file fisik.
- Tangani file yang gagal diunggah, diproses, atau dihapus.

Gangguan SeaweedFS harus ditangani tanpa mengorbankan integritas metadata database.

## 9. AI Runtime Operations

Ollama digunakan untuk menjalankan model AI lokal.

### 9.1 Runtime Management

Ketentuan:
- Ollama dijalankan pada lingkungan internal.
- Model yang digunakan harus telah dievaluasi dan disetujui.
- Model dan konfigurasi harus memiliki pencatatan versi.
- Kapasitas CPU, RAM, dan VRAM harus dipantau.
- Jumlah request bersamaan harus dibatasi sesuai kemampuan hardware.
- Runtime tidak boleh diekspos langsung ke internet.

### 9.2 Model Management

Pengelolaan model meliputi:
- Download model yang disetujui.
- Pemeriksaan model dan lisensinya.
- Pengelolaan versi.
- Evaluasi kualitas dan resource usage.
- Penggantian model apabila diperlukan.
- Penghapusan model yang sudah tidak digunakan.

Perubahan model harus mempertimbangkan dampaknya terhadap kualitas AI dan kompatibilitas sistem.

### 9.3 AI Availability

Apabila Ollama tidak tersedia:
- Backend harus menangani kegagalan dengan aman.
- Pengguna mendapatkan informasi bahwa layanan AI sedang tidak tersedia.
- Request tidak boleh menggantung tanpa batas.
- Job yang gagal harus memiliki status dan informasi yang dapat ditelusuri.
- Fitur utama seperti katalog kendaraan harus tetap dapat digunakan.

## 10. CI/CD & Release Management

GitHub Actions digunakan untuk menjalankan proses Continuous Integration dan membantu Continuous Delivery sesuai kebutuhan.

### 10.1 Continuous Integration

Setiap perubahan kode dapat menjalani pemeriksaan otomatis, antara lain:
- Dependency validation.
- Linting.
- Type checking.
- Build validation.
- Unit testing.
- Integration testing.
- Pemeriksaan tambahan berdasarkan risiko perubahan.

Perubahan yang gagal memenuhi pemeriksaan wajib tidak boleh dianggap siap untuk dirilis.

### 10.2 Deployment Workflow

Alur deployment secara umum:

    Developer Changes
           |
           v
       Git Commit
           |
           v
      GitHub Push
           |
           v
      GitHub Actions
           |
           v
      Automated Checks
           |
           v
       Pull Request
           |
           v
        Review
           |
           v
       Merge Changes
           |
           v
     Release Preparation
           |
           v
       Deployment
           |
           v
      Health Checks
           |
           v
      Release Validation

Proses deployment dapat dilakukan secara terkontrol pada server. Mekanisme deployment otomatis penuh dapat diterapkan apabila konfigurasi dan keamanan server sudah siap.

### 10.3 Release Management

Setiap release perlu memiliki:
- Versi atau identitas release.
- Ringkasan perubahan.
- Daftar fitur atau perbaikan.
- Database migration apabila ada.
- Hasil pengujian.
- Catatan risiko.
- Prosedur pemulihan apabila terjadi kegagalan.

Perubahan yang berdampak pada database, konfigurasi, atau layanan utama harus mendapat pemeriksaan lebih lanjut.

### 10.4 Rollback

Apabila deployment gagal:
1. Identifikasi komponen yang bermasalah.
2. Hentikan perubahan lebih lanjut.
3. Tentukan apakah aplikasi dapat dikembalikan ke versi sebelumnya.
4. Periksa kompatibilitas database dan migration.
5. Pulihkan versi atau data sesuai kondisi.
6. Jalankan health check.
7. Catat penyebab dan tindakan perbaikan.

Rollback aplikasi tidak otomatis membatalkan perubahan database. Strategi migration harus mempertimbangkan kompatibilitas dan kemungkinan pemulihan data.

## 11. Backup & Recovery

Backup menjadi bagian penting untuk menjaga ketersediaan dan integritas data TORQMETRA.

Teknologi backup menggunakan Restic dan mekanisme backup PostgreSQL.

### 11.1 Backup Scope

Data yang perlu dipertimbangkan untuk backup:
- PostgreSQL database.
- SeaweedFS media storage.
- File konfigurasi penting.
- Data operasional yang dibutuhkan untuk pemulihan.
- Informasi konfigurasi deployment yang tidak memuat secret secara terbuka.

### 11.2 Backup Strategy

Ketentuan:
- Backup database dilakukan secara berkala.
- File media penting ikut dilindungi.
- Backup harus memiliki enkripsi.
- Kredensial backup harus dibatasi.
- Backup disimpan terpisah dari sumber data utama apabila memungkinkan.
- Tentukan kebijakan retensi berdasarkan kebutuhan.
- Pantau keberhasilan dan kapasitas backup.

Frekuensi dan retensi final ditentukan berdasarkan volume data, kebutuhan operasional, dan kapasitas penyimpanan.

### 11.3 Recovery Procedure

Prosedur pemulihan umum:

1. Identifikasi penyebab kehilangan atau kerusakan data.
2. Tentukan backup yang sesuai.
3. Amankan kondisi sistem sebelum pemulihan.
4. Pulihkan database dan file yang diperlukan.
5. Periksa konsistensi metadata dan file.
6. Jalankan validasi integritas data.
7. Aktifkan kembali layanan secara bertahap.
8. Catat hasil pemulihan.

### 11.4 Recovery Testing

Backup tidak boleh hanya dianggap berhasil karena proses pembuatannya selesai.

Pengujian restore harus dilakukan secara berkala untuk memastikan:
- Backup dapat dibaca.
- Database dapat dipulihkan.
- File media dapat diakses kembali.
- Relasi data tetap konsisten.
- Aplikasi dapat berjalan menggunakan hasil pemulihan.

Target RPO dan RTO akan ditetapkan setelah kebutuhan operasional dan kapasitas infrastruktur diketahui.

## 12. Monitoring & Logging

Uptime Kuma digunakan untuk memantau ketersediaan layanan.

### 12.1 Service Monitoring

Layanan yang perlu dipantau:

| Component | Monitoring Focus |
|---|---|
| Frontend | Availability dan HTTP response |
| Backend | Availability dan API health |
| PostgreSQL | Ketersediaan dan koneksi |
| SeaweedFS | Ketersediaan storage |
| Ollama | Ketersediaan AI runtime |
| Docker Containers | Status layanan |
| Server | CPU, RAM, disk, dan kapasitas |

Pemantauan infrastruktur secara lebih mendalam dapat disesuaikan dengan kemampuan tool dan kebutuhan operasional tanpa langsung menambahkan platform monitoring baru.

### 12.2 Logging

Log digunakan untuk membantu diagnosis gangguan dan pemeriksaan operasional.

Jenis log:
- Application logs.
- API logs.
- Authentication events.
- Error logs.
- Database-related errors.
- Background job logs.
- Deployment logs.
- Security dan audit logs.

Ketentuan:
- Log harus memiliki informasi waktu yang konsisten.
- Log harus dapat dikaitkan dengan request atau job apabila diperlukan.
- Secret dan informasi sensitif tidak boleh dicatat.
- Akses log harus dibatasi.
- Retensi log harus ditentukan.
- Log yang sudah tidak diperlukan harus dikelola sesuai kebijakan.

### 12.3 Health Checks

Setiap layanan utama sebaiknya menyediakan mekanisme pemeriksaan kesehatan yang sesuai.

Health check digunakan untuk mengetahui:
- Apakah layanan dapat dijangkau.
- Apakah proses aplikasi berjalan.
- Apakah dependency penting tersedia.
- Apakah layanan siap menerima request.

Health check tidak boleh membocorkan informasi internal yang sensitif kepada pengguna publik.

## 13. Maintenance & Update Management

Sistem harus dipelihara secara berkala untuk menjaga stabilitas dan keamanan.

### 13.1 Application Maintenance

Kegiatan meliputi:
- Memperbaiki bug.
- Memperbarui dependency yang disetujui.
- Meninjau performa aplikasi.
- Memeriksa log dan error.
- Menghapus kode atau konfigurasi yang tidak digunakan.
- Memastikan dokumentasi tetap sesuai implementasi.

### 13.2 Infrastructure Maintenance

Kegiatan meliputi:
- Pembaruan sistem operasi.
- Pembaruan Docker dan container image.
- Pemeriksaan kapasitas disk.
- Pemeriksaan status storage.
- Pemeriksaan backup.
- Pemeriksaan sertifikat HTTPS.
- Pemeriksaan konfigurasi jaringan.
- Pemeriksaan keamanan server.

### 13.3 Update Policy

Pembaruan harus dilakukan secara terkontrol.

Sebelum pembaruan penting:
1. Periksa release notes dan perubahan yang relevan.
2. Evaluasi kompatibilitas.
3. Uji pada environment non-production.
4. Siapkan backup jika terdapat risiko perubahan data.
5. Terapkan pembaruan.
6. Jalankan validasi setelah pembaruan.

Jangan memperbarui seluruh komponen secara bersamaan tanpa mengetahui dampak dan hubungan dependensinya.

## 14. Incident & Service Recovery

Ketika terjadi gangguan operasional, penanganan harus dilakukan secara terstruktur.

Tahapan:
1. **Detection** — mendeteksi gangguan melalui monitoring atau laporan.
2. **Assessment** — menentukan layanan yang terdampak dan tingkat keparahan.
3. **Containment** — membatasi dampak gangguan.
4. **Resolution** — memperbaiki penyebab masalah.
5. **Recovery** — memulihkan layanan.
6. **Validation** — memastikan fungsi utama berjalan kembali.
7. **Post-Incident Review** — mencatat penyebab, dampak, dan pencegahan.

Contoh insiden:
- Backend tidak dapat diakses.
- PostgreSQL mengalami kegagalan.
- SeaweedFS mengalami gangguan.
- Ollama kehabisan resource atau tidak tersedia.
- Storage hampir penuh.
- HTTPS certificate gagal diperbarui.
- Deployment menyebabkan aplikasi tidak dapat digunakan.
- Database atau media mengalami kerusakan.

Penanganan insiden keamanan juga harus mengikuti prosedur dalam `SECURITY_ARCHITECTURE.md`.

## 15. Resource & Capacity Management

Karena TORQMETRA menggunakan infrastruktur yang dikelola sendiri, kapasitas resource menjadi pertimbangan penting.

### 15.1 Resource Monitoring

Pantau:
- CPU usage.
- RAM usage.
- GPU dan VRAM apabila tersedia.
- Disk usage.
- Database storage.
- Media storage.
- Network utilization.
- Jumlah request.
- Jumlah AI dan simulator jobs.
- Waktu pemrosesan.

### 15.2 Workload Prioritization

Layanan penting tidak boleh terganggu oleh proses yang membutuhkan resource besar.

Contohnya:
- AI Image Analysis.
- AI Assistant.
- Racing Simulator.
- Import dan pemrosesan data.
- Media processing.

Batas penggunaan resource, concurrency, dan jumlah job perlu disesuaikan dengan kapasitas hardware.

### 15.3 Capacity Planning

Kapasitas perlu dievaluasi ketika:
- Jumlah pengguna bertambah.
- Katalog dan media semakin besar.
- Request API meningkat.
- AI semakin sering digunakan.
- Simulasi berjalan lebih banyak.
- Kapasitas penyimpanan mendekati batas.

Peningkatan infrastruktur dilakukan berdasarkan hasil pengukuran, bukan dengan menambahkan teknologi baru tanpa kebutuhan.

## 16. Operational Checklist

### Deployment Checklist
- [ ] Konfigurasi environment telah diperiksa.
- [ ] Secret tersedia dengan aman.
- [ ] Database siap digunakan.
- [ ] Migration telah diperiksa.
- [ ] Layanan container berjalan.
- [ ] Caddy dan HTTPS berfungsi.
- [ ] Layanan internal tidak terekspos secara publik.
- [ ] Health check berhasil.
- [ ] Fitur utama telah divalidasi.

### Backup Checklist
- [ ] Database memiliki backup terbaru.
- [ ] Media storage termasuk dalam strategi backup.
- [ ] Backup terlindungi dan memiliki akses terbatas.
- [ ] Kapasitas penyimpanan mencukupi.
- [ ] Proses backup berhasil.
- [ ] Pengujian restore dilakukan secara berkala.

### Maintenance Checklist
- [ ] Status layanan diperiksa.
- [ ] Log error ditinjau.
- [ ] Kapasitas disk dan resource diperiksa.
- [ ] Dependency dan container image ditinjau.
- [ ] Sertifikat HTTPS diperiksa.
- [ ] Backup dan monitoring diperiksa.
- [ ] Dokumentasi perubahan diperbarui.

## 17. Constraints & Future Considerations

Beberapa keputusan operasional ditetapkan ketika implementasi dan infrastruktur final sudah tersedia:

1. Domain dan konfigurasi DNS.
2. Spesifikasi server dan kapasitas hardware.
3. Detail Docker Compose dan network.
4. Struktur deployment repository.
5. Strategi deployment otomatis atau manual.
6. Frekuensi dan retensi backup.
7. Lokasi penyimpanan backup.
8. Target RPO dan RTO.
9. Kebijakan retensi dan rotasi log.
10. Batas resource dan concurrency AI serta simulator.
11. Detail health check setiap layanan.
12. Prosedur maintenance dan release yang lebih operasional.

Keputusan tersebut harus mengikuti teknologi dan arsitektur yang telah disetujui.

Tidak ada kebutuhan untuk menambahkan Kubernetes, microservices, managed cloud services, atau layanan berbayar sebagai bagian dari deployment awal TORQMETRA.

---

**End of Deployment & Operations — TORQMETRA**