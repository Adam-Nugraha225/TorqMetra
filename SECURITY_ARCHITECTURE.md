# SECURITY ARCHITECTURE — TORQMETRA

## 1. Overview

Dokumen ini menjelaskan rancangan keamanan sistem TORQMETRA, mencakup autentikasi, otorisasi, perlindungan data, keamanan API, database, media, AI, infrastruktur, serta pengelolaan risiko.

Keamanan merupakan bagian dari seluruh proses pengembangan dan operasional TORQMETRA, bukan hanya fitur tambahan.

**Tujuan utama:**
- Melindungi akun dan informasi pengguna.
- Mencegah akses tidak sah terhadap fitur dan data.
- Menjaga integritas serta keakuratan data otomotif.
- Melindungi API, database, file, dan layanan internal.
- Mengurangi risiko serangan terhadap aplikasi dan infrastruktur.
- Menyediakan mekanisme pencatatan dan penanganan insiden keamanan.

## 2. Security Principles

Pengembangan keamanan TORQMETRA mengikuti prinsip berikut.

### 2.1 Defense in Depth

Perlindungan diterapkan pada beberapa lapisan, mulai dari frontend, backend, API, database, penyimpanan file, hingga infrastruktur.

Kegagalan satu lapisan tidak boleh secara otomatis memberikan akses penuh terhadap seluruh sistem.

### 2.2 Least Privilege

Setiap pengguna, role, modul, dan layanan hanya memperoleh hak akses minimum yang dibutuhkan untuk menjalankan tugasnya.

### 2.3 Zero Trust Approach

Setiap request harus diperiksa berdasarkan identitas, hak akses, konteks, dan kepemilikan resource. Request dari frontend maupun layanan internal tidak otomatis dipercaya.

### 2.4 Secure by Default

Konfigurasi awal sistem harus mengutamakan keamanan.

Contohnya:
- Resource privat tidak dapat diakses publik secara default.
- Endpoint sensitif membutuhkan autentikasi dan otorisasi.
- Port layanan internal tidak diekspos ke internet.
- Secret tidak boleh disimpan dalam source code.
- Error tidak boleh membocorkan informasi internal.

### 2.5 Data Integrity

Data otomotif, informasi referensi, dan hasil pengelolaan sistem harus memiliki mekanisme validasi, pembatasan perubahan, dan pencatatan riwayat yang sesuai.

## 3. Security Architecture & Trust Boundaries

Keamanan TORQMETRA diterapkan pada batas komunikasi antarbagian sistem.

### 3.1 Main Security Layers

| Layer | Fokus Keamanan |
|---|---|
| Frontend | Validasi awal, pengelolaan sesi, dan keamanan interaksi |
| Backend | Autentikasi, otorisasi, validasi, dan aturan bisnis |
| API | Pembatasan request, proteksi endpoint, dan konsistensi akses |
| Database | Pembatasan akses, integritas, dan perlindungan data |
| Media Storage | Keamanan file dan kontrol akses media |
| AI Runtime | Isolasi layanan, validasi input, dan perlindungan data |
| Infrastructure | Jaringan, server, container, secret, dan konfigurasi |
| Operations | Logging, monitoring, backup, dan penanganan insiden |

### 3.2 Trust Boundaries

Alur komunikasi utama:

    Internet
       |
       v
    Caddy / HTTPS
       |
       v
    Next.js Frontend
       |
       v
    NestJS Backend
       |
       +---- PostgreSQL
       |
       +---- SeaweedFS
       |
       +---- Ollama Runtime
       |
       +---- Internal Job Processing

Ketentuan:
- Komunikasi dari pengguna menuju aplikasi harus menggunakan HTTPS pada production.
- Request yang membutuhkan akses data harus melewati backend.
- Frontend tidak boleh mengakses PostgreSQL secara langsung.
- Frontend tidak boleh mengakses Ollama atau layanan internal secara langsung.
- PostgreSQL, SeaweedFS, dan Ollama tidak boleh diekspos secara publik.
- Setiap komunikasi antarlayanan harus dibatasi berdasarkan kebutuhan akses.

## 4. Identity & Access Security

Bagian ini mengatur keamanan identitas, autentikasi, sesi, dan hak akses pengguna.

### 4.1 Authentication

Sistem autentikasi harus memastikan bahwa identitas pengguna telah diverifikasi sebelum memberikan akses ke resource privat.

Ketentuan:
- Password harus disimpan menggunakan password hashing yang aman dan sesuai untuk autentikasi.
- Password tidak boleh disimpan dalam bentuk teks biasa atau dienkripsi secara reversibel untuk kebutuhan login.
- Proses login dan pemulihan akun harus divalidasi oleh backend.
- Penggunaan sesi harus memiliki masa berlaku dan mekanisme pengakhiran.
- Sesi harus dapat dicabut ketika pengguna logout atau terjadi kondisi keamanan tertentu.
- Percobaan login berlebihan harus dibatasi.
- Pesan error autentikasi tidak boleh mengungkapkan informasi sensitif mengenai akun.

### 4.2 Session Security

Pengelolaan sesi harus memperhatikan:
- Perlindungan terhadap pencurian dan penyalahgunaan sesi.
- Penggunaan HTTPS.
- Pengaturan cookie yang aman apabila autentikasi menggunakan cookie.
- Perlindungan CSRF apabila mekanisme autentikasi yang digunakan memerlukannya.
- Masa berlaku dan pembaruan sesi.
- Pengakhiran sesi ketika logout.
- Pembatasan akses terhadap data sesi.

Keputusan final mengenai penggunaan cookie, token, serta mekanisme refresh tetap harus diselaraskan dengan implementasi autentikasi pada backend.

### 4.3 Authorization

Authorization menggunakan gabungan beberapa mekanisme:

| Mekanisme | Fungsi |
|---|---|
| RBAC | Mengatur hak akses berdasarkan role |
| Permission | Mengatur tindakan spesifik yang diperbolehkan |
| Entitlement | Mengatur hak penggunaan fitur |
| Ownership | Memastikan pengguna hanya mengakses resource yang menjadi haknya |
| Visibility | Mengatur tingkat keterlihatan resource |

Semua pemeriksaan otorisasi harus dilakukan pada backend.

### 4.4 Role & Access Protection

Akses pengguna harus mengikuti konfigurasi identity dan access control pada `DATA_MODEL.md`.

Secara umum:
- Guest hanya dapat mengakses fitur publik.
- Registered User dapat menggunakan fitur yang memerlukan akun.
- Contributor hanya dapat melakukan tindakan sesuai permission.
- Administrator dapat mengelola bagian platform sesuai hak aksesnya.
- Super Administrator memiliki hak istimewa lebih tinggi sesuai kebijakan sistem.

Role tidak boleh menjadi satu-satunya dasar otorisasi. Setiap tindakan tetap harus memeriksa permission, entitlement, ownership, dan visibility yang relevan.

### 4.5 Privileged Account Protection

Akun dengan hak istimewa tinggi harus mendapatkan perlindungan tambahan.

Ketentuan:
- Hak akses administrator diberikan secara terbatas.
- Perubahan role dan permission harus tercatat.
- Tindakan administratif yang sensitif harus dapat diaudit.
- Akun istimewa tidak boleh digunakan untuk aktivitas sehari-hari yang tidak memerlukannya.
- Akses terhadap akun istimewa harus ditinjau secara berkala.

## 5. API & Application Security

API merupakan jalur utama komunikasi frontend dan backend sehingga seluruh endpoint harus memiliki kontrol keamanan yang sesuai.

### 5.1 Input Validation

Backend harus melakukan validasi terhadap seluruh input pengguna.

Validasi mencakup:
- Tipe data.
- Format dan panjang input.
- Field wajib dan opsional.
- Rentang nilai.
- Format UUID.
- Query parameters.
- Request body.
- File dan metadata upload.

Frontend boleh melakukan validasi awal untuk pengalaman pengguna, tetapi keputusan validasi tetap berada di backend.

### 5.2 Common Web Vulnerabilities

Sistem harus memperhatikan risiko keamanan web berikut:

| Risiko | Perlindungan |
|---|---|
| SQL Injection | Penggunaan query terparameterisasi dan ORM secara aman |
| Cross-Site Scripting (XSS) | Output encoding, sanitasi, dan pengelolaan konten |
| Cross-Site Request Forgery (CSRF) | Perlindungan sesuai mekanisme autentikasi |
| Broken Access Control | Pemeriksaan permission dan ownership pada backend |
| Broken Authentication | Pengamanan kredensial dan sesi |
| Server-Side Request Forgery (SSRF) | Validasi dan pembatasan request ke URL eksternal |
| Path Traversal | Validasi path dan pembatasan akses filesystem |
| Insecure File Upload | Validasi konten, format, dan ukuran file |
| Denial of Service (DoS) | Rate limiting dan pembatasan resource |
| Security Misconfiguration | Konfigurasi layanan yang aman |

### 5.3 Rate Limiting

Rate limiting diterapkan pada endpoint yang berpotensi disalahgunakan.

Prioritas perlindungan meliputi:
- Login dan registrasi.
- Pemulihan password.
- Upload file.
- AI Assistant.
- Image Analysis.
- Racing Simulator.
- Endpoint pencarian yang membutuhkan resource tinggi.

Batas request harus disesuaikan dengan fungsi endpoint, kapasitas server, dan jenis pengguna.

### 5.4 CORS & HTTPS

- CORS hanya mengizinkan origin yang memang diperlukan.
- Hindari konfigurasi wildcard untuk endpoint yang menggunakan kredensial.
- HTTPS wajib digunakan pada production.
- Request sensitif tidak boleh menggunakan koneksi HTTP yang tidak terlindungi.
- Security headers harus dikonfigurasi sesuai kebutuhan aplikasi.

### 5.5 Error Handling

Response error harus memberikan informasi yang cukup untuk memahami kegagalan request tanpa membocorkan:
- Stack trace.
- Query database.
- Secret dan kredensial.
- Struktur internal server.
- Konfigurasi layanan.
- Data pribadi pengguna lain.

Detail teknis hanya boleh tersedia melalui mekanisme logging internal yang memiliki pembatasan akses.

## 6. Database & Data Security

PostgreSQL merupakan penyimpanan utama data terstruktur TORQMETRA. Perlindungan database harus mencakup kerahasiaan, integritas, dan ketersediaan data.

### 6.1 Database Access Control

- Database hanya dapat diakses oleh layanan yang membutuhkannya.
- Kredensial database tidak boleh dikirim ke frontend.
- Gunakan akun database dengan hak akses minimum.
- Hindari penggunaan akun superuser untuk operasi aplikasi sehari-hari.
- Akses administratif database harus dibatasi.
- Koneksi database harus menggunakan konfigurasi yang aman.

### 6.2 Data Integrity

Data harus dilindungi dari perubahan yang tidak sah atau tidak valid.

Perlindungan mencakup:
- Constraint dan relasi database.
- Validasi aturan bisnis.
- Penggunaan transaksi untuk operasi yang memerlukan konsistensi.
- Validasi foreign key dan ownership.
- Pengelolaan lifecycle data.
- Riwayat perubahan untuk data penting.

### 6.3 Automotive Data Protection

Data otomotif merupakan salah satu aset utama TORQMETRA.

Ketentuan:
- Data katalog canonical hanya boleh diubah oleh pihak yang memiliki permission sesuai.
- Perubahan data penting harus dapat ditelusuri.
- Data sumber dan provenance harus dipertahankan.
- Data yang belum diverifikasi tidak boleh ditampilkan sebagai informasi yang telah terkonfirmasi.
- Perubahan spesifikasi harus melalui proses pemeriksaan yang sesuai.
- AI tidak boleh melakukan perubahan langsung terhadap data katalog resmi.

### 6.4 Sensitive Information

Data pengguna harus dikelola sesuai kebutuhan dan tingkat sensitivitasnya.

Contohnya:
- Kredensial autentikasi.
- Informasi profil.
- Informasi sesi.
- Aktivitas pengguna.
- Percakapan AI.
- File privat.
- Informasi yang berkaitan dengan tindakan administratif.

Data sensitif tidak boleh ditampilkan kepada pengguna yang tidak memiliki hak akses.

### 6.5 Data Retention & Deletion

Sistem harus menentukan kebijakan penyimpanan dan penghapusan data berdasarkan jenis data.

Ketentuan:
- Data tidak disimpan lebih lama dari kebutuhan yang sah.
- Penghapusan harus memperhatikan keterkaitan antardata.
- Data yang perlu dipertahankan untuk audit harus mengikuti kebijakan retensinya.
- Penghapusan akun harus memperhatikan kepemilikan, ketergantungan, dan kewajiban penyimpanan data.
- Backup dan salinan data harus mengikuti kebijakan retensi yang sesuai.

## 7. Media & File Storage Security

TORQMETRA menggunakan SeaweedFS untuk menyimpan file biner, sedangkan metadata file dikelola di PostgreSQL.

### 7.1 File Upload Protection

Setiap file yang diunggah harus melalui pemeriksaan backend.

Pemeriksaan mencakup:
- Ekstensi file yang diizinkan.
- MIME type.
- Validasi signature atau magic bytes.
- Ukuran file.
- Dimensi gambar apabila relevan.
- Validitas konten file.
- Hak akses pengguna yang mengunggah.

Jangan hanya mengandalkan ekstensi atau MIME type yang dikirim oleh browser.

### 7.2 File Access Control

- File privat hanya dapat diakses oleh pihak berwenang.
- URL atau referensi file tidak boleh menjadi pengganti otorisasi.
- File publik dan privat harus memiliki kebijakan akses yang jelas.
- Pengguna tidak boleh mengakses file privat milik pengguna lain.
- File internal tidak boleh diekspos melalui direktori atau endpoint yang tidak terlindungi.

### 7.3 File Storage Protection

- SeaweedFS tidak boleh diekspos langsung ke internet tanpa kebutuhan dan kontrol keamanan yang jelas.
- Akses file harus dilakukan melalui mekanisme backend yang tervalidasi.
- Kredensial penyimpanan harus dilindungi.
- Penghapusan file dan metadata harus dijaga konsistensinya.
- Backup file harus mengikuti kebijakan backup sistem.

## 8. AI Security

AI TORQMETRA menggunakan model lokal melalui Ollama. Penggunaan model lokal mengurangi ketergantungan terhadap layanan AI eksternal, tetapi tidak menghilangkan risiko keamanan AI.

### 8.1 Model Isolation

- Ollama hanya dapat diakses oleh komponen backend yang berwenang.
- Endpoint runtime tidak boleh diekspos secara publik.
- Frontend tidak boleh berkomunikasi langsung dengan Ollama.
- Input dan output AI harus melalui kontrol backend.
- Akses model harus dibatasi berdasarkan kebutuhan layanan.

### 8.2 Prompt Injection Protection

Sistem harus menganggap prompt, dokumen, gambar, dan konten eksternal sebagai input yang tidak tepercaya.

Perlindungan mencakup:
- Memisahkan instruksi sistem dengan konten pengguna.
- Tidak menjalankan instruksi berbahaya yang ditemukan dalam dokumen atau gambar.
- Membatasi informasi sensitif yang diberikan kepada model.
- Tidak memberikan akses database langsung kepada model.
- Memeriksa output sebelum digunakan oleh aplikasi.

### 8.3 AI Output Security

Hasil AI tidak boleh otomatis dianggap benar atau tepercaya.

Ketentuan:
- Output harus divalidasi sebelum ditampilkan atau digunakan oleh proses lain.
- AI tidak boleh mengubah data canonical secara langsung.
- Hasil analisis gambar harus dinyatakan sebagai identifikasi atau perkiraan apabila belum terverifikasi.
- AI tidak boleh menghasilkan referensi palsu yang ditampilkan sebagai sumber resmi.
- Output tidak boleh langsung dieksekusi sebagai kode, query, atau perintah sistem.

### 8.4 Conversation Privacy

- Riwayat percakapan harus dilindungi berdasarkan ownership.
- Data percakapan tidak boleh tercampur antar pengguna.
- Konteks yang diberikan kepada model harus dibatasi sesuai kebutuhan.
- Informasi sensitif harus diminimalkan dalam prompt dan log.
- Penghapusan percakapan harus mengikuti kebijakan retensi sistem.

## 9. Infrastructure & Deployment Security

Infrastruktur TORQMETRA menggunakan Ubuntu Server 26.04 LTS, Docker Compose, Caddy, dan layanan pendukung yang telah ditetapkan dalam `TECH_STACK.md`.

### 9.1 Server Security

- Sistem operasi harus diperbarui secara berkala.
- Hanya layanan dan port yang dibutuhkan yang boleh diaktifkan.
- Akses administratif server harus dibatasi.
- Autentikasi server harus menggunakan konfigurasi yang aman.
- Penggunaan hak akses root harus diminimalkan.
- Firewall harus membatasi koneksi masuk berdasarkan kebutuhan.

### 9.2 Container Security

- Setiap container hanya menjalankan layanan yang dibutuhkan.
- Hindari menjalankan aplikasi dengan hak istimewa yang tidak diperlukan.
- Secret tidak boleh dimasukkan ke dalam image container.
- Image dan dependency harus berasal dari sumber tepercaya.
- Port internal tidak boleh dipublikasikan tanpa alasan.
- Volume dan filesystem harus memiliki permission yang sesuai.
- Container dan image harus diperbarui ketika terdapat perbaikan keamanan yang relevan.

### 9.3 Network Isolation

Layanan internal harus ditempatkan dalam jaringan yang sesuai.

Contoh pembatasan:

| Service | Akses |
|---|---|
| Caddy | Menerima koneksi publik pada port web yang diperlukan |
| Next.js | Diakses melalui jaringan aplikasi |
| NestJS | Diakses melalui frontend dan jalur internal yang diizinkan |
| PostgreSQL | Hanya dapat diakses oleh layanan yang membutuhkan database |
| SeaweedFS | Akses internal sesuai kebutuhan backend |
| Ollama | Akses internal dari backend atau AI processing |
| Internal Workers | Akses sesuai kebutuhan pekerjaan |

### 9.4 Secrets Management

Secret meliputi:
- Password database.
- Session secret.
- Kredensial penyimpanan.
- Private key.
- API key apabila suatu integrasi memang menggunakannya.
- Kredensial administratif.

Ketentuan:
- Secret tidak boleh disimpan dalam Git repository.
- File environment yang berisi secret harus dikecualikan dari version control.
- Secret harus memiliki akses terbatas.
- Secret harus dapat diganti ketika terjadi kebocoran.
- Nilai secret tidak boleh muncul dalam log atau response API.

### 9.5 TLS & Certificates

Caddy dan Let's Encrypt digunakan untuk pengelolaan HTTPS pada production.

Ketentuan:
- Sertifikat harus memiliki masa berlaku dan proses pembaruan yang terpantau.
- Private key harus dilindungi.
- Koneksi publik harus menggunakan konfigurasi TLS yang aman.
- Komunikasi internal harus menggunakan perlindungan tambahan apabila jaringan dan tingkat sensitivitasnya memerlukannya.

## 10. Logging, Monitoring & Auditing

Keamanan sistem harus didukung dengan pencatatan aktivitas dan pemantauan kondisi layanan.

### 10.1 Security Logging

Aktivitas yang perlu dicatat antara lain:
- Percobaan login dan kegagalan autentikasi.
- Perubahan kredensial atau sesi.
- Perubahan role dan permission.
- Akses atau perubahan data administratif.
- Perubahan data katalog penting.
- Akses terhadap resource sensitif.
- Kegagalan layanan yang relevan dengan keamanan.
- Aktivitas yang terindikasi sebagai penyalahgunaan sistem.

### 10.2 Audit Trail

Audit trail digunakan untuk mengetahui:
- Siapa yang melakukan tindakan.
- Tindakan apa yang dilakukan.
- Resource yang terdampak.
- Waktu terjadinya tindakan.
- Hasil tindakan.
- Informasi pendukung yang relevan.

Catatan audit tidak boleh dapat diubah secara bebas oleh pengguna yang aktivitasnya sedang diaudit.

### 10.3 Monitoring

Uptime Kuma digunakan untuk memantau ketersediaan layanan.

Pemantauan operasional dapat mencakup:
- Ketersediaan frontend dan backend.
- Status PostgreSQL.
- Status SeaweedFS.
- Status Ollama.
- Penggunaan CPU, RAM, dan penyimpanan.
- Kegagalan proses asynchronous.
- Pertumbuhan log dan kapasitas backup.

Anomali yang berdampak pada keamanan atau ketersediaan harus ditinjau dan ditangani.

## 11. Backup & Recovery Security

Backup merupakan bagian dari perlindungan terhadap kehilangan atau kerusakan data.

TORQMETRA menggunakan Restic dan mekanisme backup PostgreSQL sesuai rancangan infrastruktur.

Ketentuan:
- Backup database dilakukan secara teratur.
- File media penting harus memiliki mekanisme backup.
- Backup harus dilindungi dari akses tidak sah.
- Backup harus memiliki kebijakan retensi.
- Backup perlu dilindungi dengan enkripsi.
- Proses restore harus diuji secara berkala.
- Kredensial backup harus dipisahkan dari akses pengguna biasa.

Target RPO (Recovery Point Objective) dan RTO (Recovery Time Objective) ditetapkan berdasarkan kebutuhan operasional setelah kapasitas infrastruktur dan toleransi kehilangan data diketahui.

## 12. Security Threat Assessment

Berikut risiko utama yang perlu diperhatikan dalam pengembangan TORQMETRA.

| Ancaman | Dampak Potensial | Mitigasi Utama |
|---|---|---|
| Account Takeover | Akun pengguna diambil alih | Pengamanan login, sesi, dan pemulihan akun |
| Privilege Escalation | Pengguna memperoleh hak akses berlebihan | RBAC, permission, dan pemeriksaan otorisasi |
| Data Breach | Informasi privat bocor | Ownership, pembatasan akses, dan perlindungan data |
| SQL Injection | Database diakses atau dimanipulasi | Query terparameterisasi dan validasi |
| Malicious File Upload | File berbahaya masuk ke sistem | Validasi file dan pembatasan pemrosesan |
| Prompt Injection | AI dimanipulasi melalui input | Pemisahan instruksi dan validasi output |
| AI Hallucination | Informasi otomotif keliru | Grounding, provenance, dan evaluasi |
| Resource Abuse | AI atau simulator membebani server | Rate limiting dan batas resource |
| Service Exposure | Layanan internal diakses publik | Network isolation dan firewall |
| Data Loss | Data hilang atau rusak | Backup dan pengujian recovery |
| Supply Chain Risk | Dependency atau image berbahaya | Pemeriksaan dependency dan sumber tepercaya |

Risiko harus ditinjau berdasarkan kemungkinan terjadinya dan dampak terhadap pengguna maupun sistem.

## 13. Security Testing

Keamanan harus diuji selama pengembangan, bukan hanya sebelum aplikasi dirilis.

### 13.1 Application Security Testing

Pengujian mencakup:
- Validasi input.
- Autentikasi dan manajemen sesi.
- Otorisasi dan ownership.
- Perlindungan API.
- Penanganan error.
- Keamanan upload file.
- Keamanan pengelolaan media.
- Pemeriksaan konfigurasi aplikasi.

### 13.2 Database Security Testing

Pengujian mencakup:
- Hak akses database.
- Isolasi data pengguna.
- Integritas relasi.
- Perlindungan query.
- Penanganan perubahan dan penghapusan data.
- Pemulihan dari backup.

### 13.3 Infrastructure Security Testing

Pengujian mencakup:
- Port dan layanan yang terekspos.
- Konfigurasi HTTPS.
- Firewall.
- Hak akses server.
- Konfigurasi container.
- Perlindungan secret.
- Akses terhadap layanan internal.

### 13.4 AI Security Testing

Pengujian mencakup:
- Prompt injection.
- Kebocoran informasi percakapan.
- Manipulasi konteks.
- Output yang tidak valid.
- Informasi otomotif yang tidak didukung sumber.
- Penyalahgunaan resource model.

Pengujian lebih lanjut akan diselaraskan dengan `TESTING_STRATEGY.md`.

## 14. Incident Response

TORQMETRA harus memiliki prosedur dasar untuk menangani insiden keamanan.

Tahapan penanganan:

1. **Detection** — mengidentifikasi aktivitas atau kondisi yang mencurigakan.
2. **Assessment** — menentukan jenis, cakupan, dan tingkat dampak insiden.
3. **Containment** — membatasi akses atau layanan yang terdampak.
4. **Eradication** — menghilangkan penyebab insiden.
5. **Recovery** — memulihkan layanan dan memastikan keamanan sebelum operasi normal.
6. **Post-Incident Review** — mendokumentasikan kejadian dan menentukan perbaikan.

Setiap insiden penting harus dicatat, ditinjau, dan digunakan sebagai dasar peningkatan keamanan.

Tindakan penanganan harus mempertimbangkan ketersediaan layanan dan integritas bukti yang diperlukan untuk investigasi.

## 15. Implementation Priorities

Implementasi keamanan dilakukan bertahap berdasarkan risiko dan ketergantungan sistem.

### Phase 1 — Security Foundation
- Autentikasi dan manajemen sesi.
- RBAC dan permission.
- Input validation.
- Backend authorization.
- Database access control.
- HTTPS.
- Secret management.
- Proteksi endpoint utama.

### Phase 2 — Data & Application Protection
- Ownership dan visibility checks.
- File upload security.
- Media access control.
- Audit logging.
- Rate limiting.
- Perlindungan data privat.
- Backup dan recovery.

### Phase 3 — Advanced Protection
- AI security testing.
- Infrastructure hardening.
- Dependency dan container security review.
- Pemeriksaan konfigurasi deployment.
- Pengujian keamanan secara menyeluruh.
- Penyempurnaan monitoring dan incident response.

Urutan tersebut merupakan prioritas pengembangan, bukan alasan untuk menunda perlindungan dasar yang wajib tersedia sebelum fitur terkait dirilis.

## 16. Constraints & Future Considerations

Beberapa keputusan implementasi masih memerlukan penetapan lebih lanjut:

1. Detail mekanisme session dan token.
2. Kebijakan masa berlaku dan pencabutan sesi.
3. Detail permission setiap endpoint dan fitur.
4. Kebijakan klasifikasi serta retensi data.
5. Kebijakan batas ukuran dan tipe upload.
6. Detail firewall dan aturan jaringan production.
7. Mekanisme perlindungan secret pada deployment.
8. RPO dan RTO.
9. Prosedur penanganan insiden yang lebih operasional.
10. Jadwal dan cakupan security testing.

Keputusan tersebut harus mengikuti teknologi yang telah disetujui dalam `TECH_STACK.md` dan arsitektur pada `ARCHITECTURE.md` serta `SYSTEM_ARCHITECTURE.md`.

Teknologi keamanan tambahan tidak perlu diperkenalkan tanpa kebutuhan yang jelas dan persetujuan.

---

**End of Security Architecture — TORQMETRA**