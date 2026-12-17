# TECH_STACK.md — Technology Stack & Selection

## 01. Technology Selection Overview

**Project:** TORQMETRA  
**Document:** TECH_STACK.md  
**Section:** 01 — Technology Selection Overview  
**Status:** Draft for Review  
**Purpose:** Technology Evaluation & Selection Guidelines

### 1.1 Overview

Technology Selection Overview merupakan bagian yang menjelaskan tujuan, prinsip, kriteria, dan proses pemilihan teknologi yang akan digunakan dalam pengembangan TORQMETRA.

Pemilihan teknologi harus didasarkan pada kebutuhan produk, arsitektur sistem, pengalaman pengguna, kompleksitas fitur, kemampuan pengembangan, keamanan, performa, serta keberlanjutan teknologi dalam jangka panjang.

TORQMETRA dirancang sebagai Global Automotive Intelligence Platform yang mengintegrasikan berbagai kemampuan, seperti automotive data management, AI intelligence, vehicle comparison, performance simulation, interactive 3D experience, global exploration, learning center, dan personal workspace.

Karena cakupan produk cukup luas, pemilihan teknologi tidak boleh dilakukan secara sembarangan atau hanya berdasarkan popularitas sebuah framework maupun bahasa pemrograman.

Setiap teknologi harus memiliki fungsi yang jelas dan dapat bekerja secara terintegrasi dengan komponen lainnya.

### 1.2 Technology Selection Objectives

Pemilihan teknologi bertujuan untuk:

1. Menentukan teknologi yang sesuai dengan kebutuhan seluruh Product Modules dan Cross-Platform Capabilities TORQMETRA.
2. Membangun fondasi frontend, backend, database, API, dan infrastruktur yang saling kompatibel.
3. Memastikan aplikasi memiliki performa, keamanan, stabilitas, dan scalability yang baik.
4. Mendukung pengembangan fitur kompleks seperti AI processing, image recognition, 3D rendering, geospatial exploration, dan performance simulation.
5. Mempermudah pengembangan, debugging, testing, pemeliharaan, dan pengembangan fitur baru.
6. Menghindari penggunaan teknologi yang tidak diperlukan atau menambah kompleksitas tanpa memberikan manfaat yang sepadan.
7. Memastikan teknologi memiliki ekosistem, dokumentasi, komunitas, dan dukungan jangka panjang yang memadai.
8. Membentuk technology stack yang dapat digunakan secara konsisten oleh developer maupun AI coding assistant.

### 1.3 Technology Selection Principles

Seluruh keputusan teknologi harus mengikuti prinsip berikut.

**A. Product-Driven Technology Selection**

Teknologi dipilih berdasarkan kebutuhan TORQMETRA, bukan sebaliknya. Arsitektur dan fitur produk menjadi dasar penentuan teknologi.

**B. Modern & Future-Ready**

Mengutamakan teknologi modern yang aktif dikembangkan, memiliki arah pengembangan jelas, serta relevan untuk kebutuhan aplikasi web dan sistem digital dalam beberapa tahun mendatang.

**C. Stability & Production Readiness**

Mengutamakan versi stabil yang layak digunakan pada production. Teknologi eksperimental, alpha, beta, atau release candidate tidak digunakan sebagai fondasi utama tanpa alasan dan persetujuan khusus.

**D. Compatibility & Integration**

Setiap teknologi harus dapat diintegrasikan dengan komponen lain tanpa menimbulkan konflik versi, dependensi, atau arsitektur yang tidak diperlukan.

**E. Performance & Scalability**

Teknologi harus mampu mendukung kebutuhan performa dan pertumbuhan pengguna, data, serta aktivitas komputasi TORQMETRA.

**F. Security & Reliability**

Pemilihan teknologi harus mempertimbangkan keamanan, rekam jejak pemeliharaan, proses pembaruan, serta mekanisme penanganan kegagalan.

**G. Maintainability & Developer Experience**

Struktur dan teknologi harus mudah dipahami, dikembangkan, diperbaiki, diuji, serta dipelihara oleh developer.

**H. Ecosystem & Documentation**

Mengutamakan teknologi dengan dokumentasi resmi, ekosistem yang matang, komunitas aktif, dan dukungan integrasi yang baik.

**I. Cost Efficiency**

Mempertimbangkan biaya lisensi, hosting, layanan eksternal, konsumsi sumber daya, dan biaya pemeliharaan. Teknologi yang paling mahal tidak otomatis menjadi pilihan terbaik.

**J. Avoid Unnecessary Complexity**

Menghindari terlalu banyak bahasa pemrograman, framework, library, dan layanan yang memiliki fungsi tumpang tindih.

**K. Vendor & Technology Independence**

Menghindari ketergantungan yang tidak diperlukan terhadap satu provider apabila terdapat alternatif yang lebih fleksibel. Ketergantungan eksternal harus dapat diidentifikasi dan dikelola.

### 1.4 Technology Evaluation Criteria

Setiap teknologi yang dipertimbangkan harus dievaluasi menggunakan kriteria berikut.

| Criteria | Evaluation Focus |
|---|---|
| Functional Suitability | Kesesuaian dengan kebutuhan fitur TORQMETRA |
| Technical Capability | Kemampuan teknis dan fitur yang disediakan |
| Stability & Maturity | Tingkat kematangan dan kesiapan production |
| Active Maintenance | Aktivitas pengembangan dan pemeliharaan |
| Long-Term Support | Dukungan versi dan keberlanjutan teknologi |
| Security | Keamanan, vulnerability handling, dan pembaruan |
| Performance | Kecepatan, efisiensi, dan penggunaan sumber daya |
| Scalability | Kemampuan mendukung pertumbuhan sistem |
| Compatibility | Kompatibilitas dengan teknologi lain |
| Ecosystem | Ketersediaan library, package, plugin, dan integrasi |
| Documentation | Kualitas dokumentasi resmi dan referensi |
| Developer Experience | Kemudahan penggunaan dan pemeliharaan |
| Cost Efficiency | Biaya implementasi dan operasional |
| Licensing | Ketentuan lisensi dan penggunaan |
| Portability | Kemudahan migrasi dan risiko vendor lock-in |
| AI Development Compatibility | Kemudahan dipahami dan diimplementasikan oleh AI coding assistant |

Tidak semua kriteria memiliki bobot yang sama. Keamanan, kompatibilitas, kestabilan, serta kesesuaian terhadap kebutuhan produk merupakan persyaratan penting yang tidak boleh dikorbankan hanya demi popularitas atau performa yang lebih tinggi.

### 1.5 Version & Compatibility Policy

Pemilihan teknologi harus memperhatikan versi spesifik dan kompatibilitas antar-dependensi.

Ketentuan:

1. Mengutamakan versi stabil yang secara resmi didukung.
2. Memeriksa status release, maintenance, dan end-of-life sebelum memilih versi.
3. Menyesuaikan versi framework dengan runtime, library, plugin, serta tooling yang kompatibel.
4. Menghindari penggunaan package versi lama yang sudah tidak mendapatkan pemeliharaan apabila tersedia pengganti yang lebih sesuai.
5. Tidak menggunakan versi alpha, beta, canary, atau release candidate sebagai dependency production utama tanpa justifikasi dan persetujuan khusus.
6. Menetapkan versi runtime dan dependency secara konsisten.
7. Menggunakan lockfile untuk menjaga konsistensi instalasi dependency.
8. Melakukan pengujian sebelum memperbarui versi mayor atau dependency yang memiliki dampak besar.
9. Mencatat kebutuhan upgrade serta perubahan yang dapat memengaruhi kompatibilitas sistem.

Versi akhir yang disetujui akan dicantumkan pada bagian Final Technology Stack dan dikunci melalui konfigurasi repository yang sesuai.

### 1.6 Technology Selection Workflow

Proses pemilihan teknologi dilakukan melalui tahapan berikut:

**Step 1 — Identify Requirements**

Mengidentifikasi kebutuhan teknis berdasarkan PRD, DESIGN, dan ARCHITECTURE.

**Step 2 — Identify Alternatives**

Menentukan teknologi yang relevan untuk fungsi yang sedang dibahas.

**Step 3 — Research & Comparison**

Membandingkan alternatif berdasarkan fitur, performa, stabilitas, ekosistem, keamanan, kompatibilitas, biaya, dan dukungan jangka panjang.

**Step 4 — Compatibility Evaluation**

Memeriksa apakah teknologi dapat bekerja bersama komponen lain dalam arsitektur TORQMETRA.

**Step 5 — Practical Validation**

Melakukan proof of concept atau pengujian teknis apabila terdapat risiko atau ketidakpastian yang signifikan.

**Step 6 — Recommendation & Decision**

Menentukan rekomendasi berdasarkan hasil evaluasi dan mendiskusikan keputusan sebelum menetapkannya.

**Step 7 — Documentation**

Mencatat teknologi terpilih, versi, fungsi, alasan pemilihan, dependensi, dan aturan penggunaannya.

**Step 8 — Stack Consistency Review**

Memeriksa kompatibilitas keseluruhan technology stack sebelum digunakan untuk implementasi.

### 1.7 Technology Decision & Implementation Rules

TECH_STACK.md digunakan sebagai sumber acuan pemilihan teknologi untuk pengembangan TORQMETRA.

Untuk mencegah kesalahan interpretasi oleh AI coding assistant, berlaku aturan berikut:

1. Hanya teknologi yang tercantum dalam Final Technology Stack dan sudah berstatus Approved yang menjadi acuan implementasi.
2. Teknologi yang masih dibahas atau dibandingkan tidak boleh dianggap sebagai dependency yang harus dipasang.
3. Teknologi yang ditunda tidak boleh digunakan tanpa keputusan baru.
4. AI coding assistant tidak boleh mengganti teknologi utama secara sepihak.
5. Setiap penambahan dependency harus memiliki fungsi dan alasan yang jelas.
6. Versi package harus mengikuti versi yang telah dikunci pada konfigurasi proyek.
7. Jika ditemukan konflik kompatibilitas, masalah harus dilaporkan dan dievaluasi sebelum mengganti stack.
8. Perubahan teknologi yang berdampak pada arsitektur harus dicatat dan diselaraskan dengan ARCHITECTURE.md.
9. Teknologi yang telah disetujui harus digunakan secara konsisten pada seluruh modul yang membutuhkan fungsi terkait.

Selama proses penyusunan dokumen, daftar alternatif dan hasil perbandingan merupakan materi evaluasi, bukan instruksi instalasi.

### 1.8 Relationship With Other Documents

TECH_STACK.md memiliki hubungan dengan dokumentasi utama TORQMETRA:

| Document | Relationship |
|---|---|
| README.md | Menampilkan ringkasan teknologi yang telah disetujui |
| PRD.md | Menyediakan kebutuhan produk sebagai dasar pemilihan teknologi |
| DESIGN.md | Menyediakan kebutuhan UI, UX, rendering, dan motion |
| ARCHITECTURE.md | Menjelaskan bagaimana teknologi terpilih digunakan dalam arsitektur |
| DATA_MODEL.md | Menjelaskan implementasi struktur dan relasi data |
| API_SPEC.md | Menjelaskan kontrak komunikasi dan integrasi |
| SECURITY.md | Menjelaskan implementasi keamanan pada technology stack |
| TESTING.md | Menentukan tools dan strategi pengujian |
| DEPLOYMENT.md | Menjelaskan penerapan teknologi pada lingkungan deployment |
| IMPLEMENTATION_PLAN.md | Mengatur implementasi berdasarkan stack yang telah dipilih |
| AGENTS.md | Menginstruksikan AI agar mengikuti seluruh keputusan teknologi dan aturan repository |

### 1.9 Final Technology Stack Governance

Bagian Final Technology Stack hanya boleh diisi dengan teknologi yang telah dipilih dan disetujui.

Setiap keputusan final minimal mencantumkan:

- Technology Name
- Version
- Category / Layer
- Primary Function
- Reason for Selection
- Compatibility Requirements
- Installation or Configuration Reference
- Related Documentation

Apabila suatu teknologi diganti, dokumentasi dan konfigurasi proyek harus diperbarui secara konsisten.

Perubahan tidak boleh hanya dilakukan pada TECH_STACK.md tanpa mempertimbangkan dampaknya terhadap architecture, dependencies, source code, testing, dan deployment.

### 1.10 Expected Outcomes

Dengan adanya Technology Selection Overview, TORQMETRA diharapkan memiliki:

- Prinsip pemilihan teknologi yang jelas.
- Standar evaluasi teknologi yang konsisten.
- Proses pengambilan keputusan yang terstruktur.
- Kebijakan versi dan kompatibilitas dependency.
- Aturan penggunaan teknologi oleh developer dan AI coding assistant.
- Dasar yang kuat untuk menyusun technology stack yang modern, stabil, aman, dan berkelanjutan.

**Catatan:** Bagian ini menetapkan pedoman pemilihan teknologi. Keputusan mengenai bahasa pemrograman, framework, database, API, AI, 3D, cloud, dan tools pendukung akan dibahas pada bagian berikutnya dalam dokumen ini.

## 02. Programming Languages

**Project:** TORQMETRA  
**Document:** TECH_STACK.md  
**Section:** 02 — Programming Languages  
**Status:** Draft for Review  
**Evaluation Date:** 15 December 2026

### 2.1 Overview

Programming Languages menentukan bahasa pemrograman yang digunakan untuk membangun seluruh komponen TORQMETRA.

Pemilihan bahasa harus mempertimbangkan kebutuhan frontend, backend, integrasi API, AI, image recognition, data processing, interactive 3D, serta performance simulation.

TORQMETRA mengutamakan pendekatan multi-language yang terkontrol, yaitu menggunakan bahasa utama untuk sebagian besar aplikasi dan bahasa pendukung hanya ketika terdapat kebutuhan teknis yang jelas.

Tujuannya adalah menjaga konsistensi pengembangan, mengurangi kompleksitas, mempermudah pemeliharaan, dan memastikan setiap bahasa memiliki tanggung jawab yang jelas.

### 2.2 Primary Programming Language — TypeScript

**Recommended Language:** TypeScript  
**Role:** Primary Programming Language

TypeScript merupakan bahasa pemrograman berbasis JavaScript yang menambahkan static type system untuk membantu mendeteksi kesalahan, meningkatkan kualitas kode, serta mempermudah pengembangan aplikasi berskala besar.

TypeScript dapat digunakan pada frontend maupun backend sehingga memungkinkan penggunaan pendekatan dan kontrak tipe data yang lebih konsisten di seluruh aplikasi.

**Primary Responsibilities:**
- Frontend application development.
- Backend application development.
- API request and response typing.
- Business logic and domain operations.
- Data validation and type definitions.
- Shared data contracts antara frontend dan backend.
- Authentication and authorization logic.
- Application integration.
- Interactive user interface functionality.

**Reasons for Selection:**
1. Mendukung pengembangan frontend dan backend menggunakan bahasa utama yang sama.
2. Memiliki static typing untuk membantu menjaga konsistensi struktur data.
3. Terintegrasi dengan ekosistem React, Next.js, dan Node.js.
4. Memiliki ekosistem library dan tooling yang luas.
5. Mempermudah pengembangan aplikasi modular dan berskala besar.
6. Memiliki dukungan IDE dan AI coding assistant yang baik.
7. Mempermudah pemeliharaan dan pengembangan fitur dalam jangka panjang.

**TORQMETRA Implementation Direction:**

TypeScript digunakan sebagai bahasa utama untuk sebagian besar source code aplikasi.

Ketentuan:
- Source code frontend dan backend diprioritaskan menggunakan TypeScript.
- File `.ts` digunakan untuk implementasi TypeScript umum.
- File `.tsx` digunakan untuk komponen React yang menggunakan JSX.
- Terapkan strict type checking.
- Hindari penggunaan `any` tanpa alasan teknis yang jelas.
- Definisi tipe data penting harus dikelola secara konsisten.
- Validasi input runtime tetap wajib dilakukan; TypeScript types tidak menggantikan validasi data aktual.
- Kontrak frontend dan backend harus dikelola agar tidak menimbulkan ketidaksesuaian struktur data.
- JavaScript tetap menjadi bahasa runtime yang menjalankan kode hasil kompilasi atau proses build TypeScript.

**Version Considerations:**

TypeScript 6.0 merupakan versi stabil yang tersedia pada Maret 2026. TypeScript 7.0 memperkenalkan native compiler berbasis Go, sedangkan TypeScript 7.1 masih berada pada tahap Release Candidate pada tanggal evaluasi dokumen ini.

Untuk fondasi proyek, gunakan compiler yang stabil dan kompatibel dengan framework, linting, build tools, serta library yang dipilih. Versi final ditentukan ketika frontend dan backend stack divalidasi.

TypeScript 7.x menjadi arah upgrade yang dipertimbangkan setelah versi stabil dan kompatibilitas ekosistem telah diverifikasi.

### 2.3 Supporting Programming Language — Python

**Recommended Language:** Python  
**Role:** Supporting Language for AI, Data Processing & Scientific Computing

Python merupakan bahasa pemrograman tingkat tinggi yang memiliki ekosistem luas untuk artificial intelligence, machine learning, scientific computing, data engineering, dan image processing.

Python tidak digunakan sebagai bahasa utama seluruh aplikasi. Penggunaannya difokuskan pada pekerjaan khusus yang lebih sesuai dengan ekosistem Python.

**Potential Responsibilities:**

**A. Artificial Intelligence & Machine Learning**
- Eksperimen dan pengembangan model AI.
- Machine learning dan deep learning.
- Computer vision dan image recognition.
- Image and component classification.
- Model evaluation and inference.
- AI research and prototyping.

**B. Data Processing & Engineering**
- Automotive data processing.
- Data import, cleaning, transformation, dan validation.
- Dataset preparation.
- Data analysis.
- Automation for data management.

**C. Scientific & Engineering Computing**
- Mathematical calculations.
- Physics model prototyping.
- Numerical computation.
- Simulation research and validation.
- Engineering data analysis.

**Reasons for Selection:**
1. Ekosistem AI dan machine learning yang luas.
2. Memiliki library untuk pengolahan data dan scientific computing.
3. Mendukung eksperimen image recognition dan computer vision.
4. Memiliki library numerik untuk kebutuhan engineering.
5. Cocok untuk pengembangan service khusus yang membutuhkan ekosistem Python.
6. Dapat diintegrasikan dengan backend TypeScript melalui API atau background processing.

**TORQMETRA Implementation Direction:**

Python digunakan secara selektif berdasarkan kebutuhan.

Ketentuan:
- Integrasi AI eksternal dapat tetap dikelola langsung oleh backend TypeScript.
- Python tidak harus menjadi backend kedua sejak tahap awal.
- Python service dapat dikembangkan apabila terdapat kebutuhan AI, image processing, data processing, atau scientific computing yang lebih sesuai dikerjakan menggunakan Python.
- Jika dipisahkan menjadi service, komunikasi dengan backend utama harus menggunakan kontrak API yang jelas.
- Data yang dikirim antarlayanan harus memiliki struktur dan validasi yang konsisten.
- Pemrosesan Python harus dapat dikelola melalui worker atau service terpisah apabila diperlukan.
- Penggunaan Python tidak boleh menyebabkan duplikasi business logic yang sudah menjadi tanggung jawab backend utama.

**Version Considerations:**

Python 3.15.3 merupakan maintenance release terbaru pada 8 Desember 2026. Python 3.14.11 juga tersedia sebagai lini versi yang telah lebih lama mendapatkan dukungan ekosistem.

Untuk kebutuhan ilmiah, NumPy 2.5.5 telah mencantumkan dukungan Python 3.12–3.15, dan SciPy 1.18.1 telah menyediakan binary untuk Python 3.15.

Versi Python final harus mengikuti kompatibilitas seluruh library AI/ML, computer vision, dan scientific computing yang benar-benar digunakan.

Target versi yang dievaluasi adalah Python 3.15.x. Python 3.14.x dapat digunakan apabila terdapat dependency produksi penting yang belum kompatibel dengan 3.15.

### 2.4 JavaScript — Runtime & Ecosystem Language

**Language:** JavaScript  
**Role:** Runtime Language and Web Ecosystem Foundation

JavaScript merupakan bahasa yang menjadi dasar eksekusi aplikasi web pada browser dan ekosistem Node.js.

TypeScript dibangun di atas JavaScript dengan tambahan sistem tipe, sehingga JavaScript tetap menjadi bagian penting dari lingkungan eksekusi TORQMETRA.

**Responsibilities:**
- Runtime execution pada browser.
- Runtime execution pada Node.js.
- Interaksi dengan web platform APIs.
- Integrasi dengan library dan package JavaScript.
- Kompatibilitas dengan ekosistem React dan Next.js.

**Implementation Rules:**
- TypeScript menjadi format utama source code aplikasi.
- JavaScript tidak digunakan sebagai bahasa alternatif untuk seluruh business logic tanpa alasan teknis.
- File JavaScript dapat digunakan untuk konfigurasi atau tooling apabila memang dibutuhkan oleh ekosistem tertentu.
- Runtime compatibility harus mengikuti standar ECMAScript dan kebutuhan framework.
- Jangan menganggap TypeScript dan JavaScript sebagai dua backend language yang berbeda.

### 2.5 Alternative Language — Go

**Language:** Go (Golang)  
**Role:** Potential Specialized Backend & Infrastructure Services

Go merupakan bahasa pemrograman compiled yang memiliki pendekatan sederhana, concurrency support, serta performa yang baik untuk layanan backend dan infrastruktur.

**Potential Use Cases:**
- High-throughput background services.
- Data ingestion services.
- Event processing.
- Specialized backend services.
- Infrastructure utilities.
- Network-intensive services.

**Advantages:**
- Compiled binary dengan deployment relatif sederhana.
- Built-in concurrency melalui goroutines dan channels.
- Standard library yang kuat.
- Cocok untuk layanan jaringan dan pemrosesan paralel.
- Mendukung pengembangan service yang ringan dan efisien.

**Limitations:**
- Memperkenalkan bahasa tambahan di luar TypeScript dan Python.
- Membutuhkan struktur integrasi dan proses debugging tersendiri.
- Tidak memberikan manfaat signifikan apabila kebutuhan masih dapat ditangani oleh backend utama.

**TORQMETRA Decision Direction:**

Go tidak digunakan sebagai bahasa utama pada tahap awal. Go dapat dipertimbangkan apabila terdapat kebutuhan layanan khusus yang terbukti membutuhkan throughput, concurrency, atau karakteristik operasional yang lebih sesuai dengan Go.

Go 1.27 merupakan versi stabil yang telah dirilis pada Agustus 2026. Versi aktual harus diperiksa kembali ketika kebutuhan service khusus benar-benar muncul.

### 2.6 Alternative Language — Rust

**Language:** Rust  
**Role:** Potential High-Performance Computing & Native Integration

Rust merupakan bahasa compiled yang mengutamakan memory safety, performance, dan kontrol terhadap sumber daya sistem.

**Potential Use Cases:**
- High-performance computation.
- Specialized physics simulation components.
- Native computation modules.
- WebAssembly modules.
- Performance-critical processing.
- Low-level integration.

**Advantages:**
- Memory safety tanpa garbage collector tradisional.
- Performance native.
- Dukungan concurrency dengan perlindungan terhadap beberapa kategori kesalahan memory access.
- Mendukung pengembangan komponen komputasi khusus.
- Dapat dikompilasi menuju WebAssembly untuk kebutuhan yang sesuai.

**Limitations:**
- Learning curve lebih tinggi.
- Waktu pengembangan dan debugging dapat lebih kompleks.
- Integrasi dengan TypeScript membutuhkan binding, FFI, atau komunikasi antarlayanan.
- Tidak diperlukan apabila performa bahasa utama masih mencukupi.

**TORQMETRA Decision Direction:**

Rust tidak menjadi bahasa utama atau dependency awal.

Rust dapat dipertimbangkan untuk bagian tertentu dari simulator, physics computation, atau native processing apabila hasil profiling menunjukkan adanya kebutuhan performa yang belum dapat dipenuhi secara efisien oleh teknologi utama.

Rust 1.100.1 telah diumumkan pada November 2026. Pemilihan versi aktual akan mengikuti release stabil dan kompatibilitas toolchain pada saat implementasi.

### 2.7 C & C++ — Specialized Technology Consideration

C dan C++ merupakan bahasa pemrograman yang masih relevan untuk native application, real-time computing, scientific simulation, dan high-performance engine.

Potential Use Cases:
- Specialized physics engines.
- Native simulation libraries.
- High-performance mathematical computation.
- Existing third-party engineering libraries.
- Hardware-level or low-level integration.

Namun, TORQMETRA tidak memerlukan C atau C++ sebagai bahasa utama aplikasi.

Pertimbangannya:
- Kompleksitas pengembangan dan pemeliharaan lebih tinggi.
- Membutuhkan perhatian tambahan terhadap memory management.
- Integrasi dengan TypeScript membutuhkan lapisan komunikasi khusus.
- Dapat menambah kompleksitas build dan deployment.

C dan C++ hanya dipertimbangkan apabila terdapat library atau kebutuhan native computing yang memberikan manfaat teknis nyata.

### 2.8 Supporting Technical Languages

Selain bahasa pemrograman utama, TORQMETRA akan menggunakan beberapa bahasa atau format khusus berdasarkan kebutuhan.

| Technology | Purpose |
|---|---|
| SQL | Query, manipulation, dan pengelolaan data relasional |
| HTML | Struktur dokumen web |
| CSS | Styling, layout, dan visual presentation |
| Bash / Shell | Automation dan command-line scripting |
| PowerShell | Automation pada lingkungan Windows |
| JSON | Pertukaran dan konfigurasi data |
| YAML | Konfigurasi tooling dan infrastructure |
| Markdown | Dokumentasi proyek |

Bahasa dan format tersebut bukan pengganti TypeScript atau Python, melainkan bagian dari kebutuhan pengembangan aplikasi dan infrastruktur.

### 2.9 Programming Language Responsibility Matrix

Pembagian tanggung jawab bahasa pemrograman TORQMETRA:

| Language | Primary Responsibility | Usage Direction |
|---|---|---|
| TypeScript | Frontend, backend, API, business logic | Primary |
| Python | AI/ML, data processing, scientific computing | Supporting |
| JavaScript | Browser and Node.js runtime ecosystem | Foundational |
| Go | Specialized backend and infrastructure services | Deferred |
| Rust | High-performance computation and native modules | Deferred |
| C / C++ | Specialized native and engineering libraries | Deferred |
| SQL | Relational database operations | Required supporting language |
| HTML / CSS | Web structure and styling | Required supporting technologies |
| Bash / PowerShell | Automation and development scripts | Supporting tools |

### 2.10 Multi-Language Architecture Rules

Penggunaan lebih dari satu bahasa harus mengikuti aturan berikut:

1. TypeScript menjadi bahasa utama aplikasi.
2. Python hanya digunakan ketika kebutuhan AI, data, atau scientific computing memang membutuhkannya.
3. Bahasa tambahan tidak boleh diperkenalkan hanya karena popularitas atau preferensi pribadi.
4. Setiap bahasa harus memiliki tanggung jawab dan batas domain yang jelas.
5. Komunikasi antarlayanan harus menggunakan kontrak data yang terdefinisi.
6. Hindari implementasi business logic yang sama pada beberapa bahasa.
7. Setiap service harus dapat diuji dan dipelihara secara independen sesuai kebutuhannya.
8. Versi runtime harus dicatat dan dikunci dalam konfigurasi proyek.
9. Penambahan bahasa baru harus mempertimbangkan biaya, kompleksitas, kompatibilitas, dan kebutuhan nyata.
10. AI coding assistant tidak boleh memperkenalkan Go, Rust, atau C/C++ tanpa persetujuan dan alasan teknis yang terdokumentasi.

### 2.11 Recommended Programming Language Direction

Arah pemilihan bahasa pemrograman TORQMETRA:

**Primary Language**
- TypeScript — digunakan untuk pengembangan frontend dan backend.

**Supporting Language**
- Python — digunakan secara selektif untuk AI, image processing, data engineering, dan scientific computing.

**Runtime Foundation**
- JavaScript — menjadi dasar eksekusi TypeScript pada browser dan Node.js.

**Deferred Languages**
- Go — untuk kemungkinan specialized backend services.
- Rust — untuk kemungkinan performance-critical computation.
- C/C++ — untuk kemungkinan integrasi native engineering libraries.

**Supporting Technical Languages**
- SQL, HTML, CSS, Bash, PowerShell, JSON, dan YAML.

### 2.12 References & Official Documentation

Versi dan status teknologi harus mengacu pada dokumentasi resmi berikut:

- TypeScript: https://www.typescriptlang.org/
- TypeScript Release Announcements: https://devblogs.microsoft.com/typescript/
- JavaScript / ECMAScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- Node.js: https://nodejs.org/
- Python: https://www.python.org/
- Python Release Documentation: https://www.python.org/doc/versions/
- NumPy: https://numpy.org/
- SciPy: https://scipy.org/
- Go: https://go.dev/
- Rust: https://www.rust-lang.org/

Tanggal pemeriksaan versi dan status rilis: 15 December 2026.

### 2.13 Expected Outcomes

Dengan adanya Programming Languages Specification, TORQMETRA diharapkan memiliki:

- Bahasa utama yang jelas untuk frontend dan backend.
- Bahasa pendukung untuk kebutuhan AI dan scientific computing.
- Pembagian tanggung jawab bahasa yang tidak tumpang tindih.
- Aturan penggunaan dan penambahan bahasa.
- Dasar kompatibilitas runtime serta tooling.
- Pendekatan pengembangan multi-language yang terkontrol.
- Fondasi yang dapat digunakan secara konsisten oleh developer dan AI coding assistant.

**Catatan:** Rekomendasi bahasa di bagian ini menjadi dasar evaluasi. Versi compiler, runtime, framework, dan library final akan ditetapkan setelah seluruh dependensi pada bagian Frontend, Backend, AI, dan Supporting Tools diperiksa kompatibilitasnya.

## 03. Frontend Technology

**Project:** TORQMETRA  
**Document:** TECH_STACK.md  
**Section:** 03 — Frontend Technology  
**Status:** Draft for Review  
**Evaluation Date:** 15 December 2026

### 3.1 Overview

Frontend Technology mendefinisikan teknologi, framework, library, dan pendekatan pengembangan antarmuka pengguna TORQMETRA.

Frontend bertanggung jawab terhadap tampilan visual, navigasi, interaksi, penyajian informasi, pengelolaan state, dan komunikasi dengan backend.

TORQMETRA membutuhkan frontend yang mampu menangani dua karakter pengalaman utama:

1. Public Platform Experience: landing page, automotive encyclopedia, vehicle catalog, articles, dan halaman informasi yang membutuhkan SEO serta performa pemuatan yang baik.
2. Interactive Application Experience: dashboard, AI Assistant, vehicle comparison, global explorer, personal garage, dan racing simulator yang membutuhkan interaksi dinamis.

Frontend harus mampu menggabungkan kedua pengalaman tersebut dalam satu arsitektur yang konsisten.

Pengembangan frontend wajib mengikuti DESIGN.md, termasuk visual identity, layout, design system, responsive behavior, dan motion design.

### 3.2 Frontend Framework — Next.js

**Selected Technology:** Next.js  
**Role:** Primary Frontend Framework  
**Recommended Architecture:** App Router  
**Recommended Version Line:** Next.js 16.x stable

Next.js merupakan framework berbasis React yang menyediakan berbagai kemampuan untuk membangun aplikasi web modern.

**Primary Responsibilities:**
- Application routing and navigation.
- Server-side rendering.
- Static rendering and generation.
- Dynamic page rendering.
- Data fetching and caching.
- Image optimization.
- Metadata and SEO.
- Loading and error handling.
- Frontend application structure.

**Reasons for Selection:**

1. Mendukung public-facing website dan application dashboard dalam satu framework.
2. Memiliki App Router untuk pengelolaan routing dan layout secara terstruktur.
3. Mendukung Server Components dan Client Components.
4. Mendukung berbagai strategi rendering sesuai karakteristik halaman.
5. Memiliki kemampuan SEO dan metadata management.
6. Mendukung optimasi gambar dan aset frontend.
7. Memiliki ekosistem React yang luas.
8. Cocok untuk pengembangan aplikasi modular dan berskala besar.
9. Memiliki dukungan resmi dan roadmap pengembangan yang jelas.

**TORQMETRA Implementation Direction:**

Next.js menjadi framework utama untuk seluruh frontend TORQMETRA.

Ketentuan:
- Menggunakan App Router.
- Menggunakan TypeScript untuk source code.
- Menggunakan modular component architecture.
- Memisahkan public pages dan authenticated application areas berdasarkan routing dan layout.
- Menggunakan Server Components sebagai pendekatan default.
- Menggunakan Client Components untuk kebutuhan interaksi.
- Menggunakan metadata API untuk SEO.
- Mengoptimalkan pemuatan gambar dan aset.
- Menggunakan loading, error, dan not-found states secara konsisten.
- Menghindari penggunaan Client Components secara berlebihan.

Next.js tidak menggantikan backend utama TORQMETRA. Business logic utama, database operations, dan domain services tetap mengikuti arsitektur backend yang ditentukan dalam ARCHITECTURE.md.

### 3.3 Core UI Library — React

**Selected Technology:** React  
**Role:** Core UI Library  
**Recommended Version Line:** React 19.3.x stable

React merupakan library untuk membangun antarmuka berbasis komponen.

React digunakan sebagai fondasi pembuatan seluruh elemen UI TORQMETRA melalui reusable components dan composable interface architecture.

**Primary Responsibilities:**
- Component-based UI development.
- Interactive user interfaces.
- Reusable components.
- Local component state.
- Event handling.
- UI composition.
- Client-side interactivity.

**Reasons for Selection:**

1. Memiliki ekosistem frontend yang matang.
2. Terintegrasi secara langsung dengan Next.js.
3. Mendukung pengembangan komponen reusable.
4. Mempermudah pengelolaan UI yang kompleks.
5. Memiliki dukungan library yang luas.
6. Mempermudah pengembangan aplikasi modular.
7. Mendukung berbagai kebutuhan interaksi dan visualisasi.

**Implementation Rules:**
- Seluruh komponen utama menggunakan React.
- Komponen harus memiliki tanggung jawab yang jelas.
- Komponen yang digunakan berulang harus dibuat reusable.
- Hindari membuat satu komponen terlalu besar dengan banyak tanggung jawab.
- Gunakan TypeScript untuk props, state, dan component contracts.
- Pisahkan presentation logic dan business logic apabila kompleksitasnya membutuhkan.
- Hindari penggunaan global state untuk kebutuhan state lokal.
- Komponen harus mengikuti TORQMETRA Design System.

React merupakan bagian dari Next.js dan tidak diperlakukan sebagai framework frontend terpisah.

### 3.4 Frontend Build & Development Tooling — Next.js Built-in Tooling

**Selected Approach:** Next.js Integrated Tooling  
**Role:** Development Server, Build System, and Production Bundling

Next.js menyediakan tooling yang terintegrasi untuk menjalankan development server, melakukan build, dan mengoptimalkan aplikasi.

**Implementation Direction:**
- Menggunakan tooling resmi Next.js.
- Menggunakan Turbopack sesuai dukungan dan stabilitas versi yang dipilih.
- Menggunakan konfigurasi build yang sesuai dengan deployment target.
- Menghindari penggunaan build tool tambahan yang memiliki fungsi tumpang tindih.
- Memastikan development dan production build memiliki hasil yang konsisten.

**Vite Evaluation:**

Vite merupakan build tool modern yang memiliki development server cepat dan cocok untuk aplikasi berbasis React.

Namun, Vite tidak menjadi build tool utama TORQMETRA karena Next.js sudah menyediakan sistem build dan development tooling yang terintegrasi.

Vite dapat digunakan untuk proyek frontend terpisah, prototyping, atau kebutuhan tooling tertentu apabila memiliki justifikasi teknis.

### 3.5 Styling & Design System — Tailwind CSS

**Selected Technology:** Tailwind CSS  
**Role:** Primary CSS Framework  
**Recommended Version Line:** Tailwind CSS 4.x stable

Tailwind CSS merupakan utility-first CSS framework yang digunakan untuk membangun layout, styling, responsive interface, dan design system.

**Reasons for Selection:**

1. Mendukung pengembangan UI secara konsisten.
2. Mempermudah responsive design.
3. Mendukung penggunaan design tokens.
4. Mempermudah implementasi custom styling.
5. Mengurangi kebutuhan penulisan CSS berulang.
6. Terintegrasi dengan ekosistem React dan Next.js.
7. Mempermudah pemeliharaan styling dalam proyek modular.

**TORQMETRA Implementation Direction:**

Tailwind CSS digunakan sebagai styling foundation.

Ketentuan:
- Mengikuti warna dan visual identity pada DESIGN.md.
- Menggunakan design tokens untuk warna, typography, spacing, radius, dan elemen visual.
- Menggunakan responsive utility classes.
- Menghindari penulisan utility classes yang berulang secara tidak terkontrol.
- Menggunakan reusable component variants.
- Menggunakan custom CSS apabila kebutuhan styling tidak dapat ditangani dengan baik oleh utility classes.
- Tidak menggunakan template visual generik sebagai pengganti desain TORQMETRA.

**CSS Modules:**

CSS Modules dapat digunakan sebagai supporting styling approach untuk komponen yang membutuhkan stylesheet terisolasi atau styling khusus.

Tailwind CSS tetap menjadi metode styling utama.

### 3.6 UI Component Foundation — Radix UI Primitives

**Selected Technology:** Radix UI Primitives  
**Role:** Accessible Component Behavior Foundation

Radix UI Primitives merupakan kumpulan komponen React yang menyediakan perilaku interaktif dengan dukungan accessibility dan customization.

**Potential Components:**
- Dialog.
- Dropdown Menu.
- Popover.
- Select.
- Tooltip.
- Tabs.
- Accordion.
- Checkbox.
- Radio Group.
- Slider.

**Reasons for Selection:**

1. Menyediakan fondasi komponen interaktif yang accessible.
2. Mendukung keyboard navigation.
3. Memiliki focus management.
4. Mendukung penggunaan screen reader.
5. Tidak memaksakan visual styling tertentu.
6. Mempermudah pembuatan custom design system.
7. Dapat digunakan secara selektif.

**TORQMETRA Implementation Direction:**

Radix digunakan sebagai fondasi perilaku komponen tertentu, bukan sebagai template visual seluruh aplikasi.

Ketentuan:
- Visual appearance harus mengikuti DESIGN.md.
- Komponen yang tidak membutuhkan Radix dapat dibuat secara langsung menggunakan React.
- Accessibility harus menjadi bagian dari implementasi.
- Tidak semua komponen wajib menggunakan library eksternal.
- Hanya primitive yang diperlukan yang boleh dipasang.

**Custom Component Policy:**

TORQMETRA harus memiliki custom component system yang mempertahankan identitas visual produk.

Komponen seperti button, navigation, vehicle card, information card, data panel, modal, dan dashboard elements harus memiliki karakter desain yang konsisten dan tidak terlihat seperti template generik.

### 3.7 Client State Management — Zustand

**Selected Technology:** Zustand  
**Role:** Global Client-Side State Management

Zustand merupakan state management library untuk React yang digunakan untuk mengelola state bersama antar-komponen.

**Potential Responsibilities:**
- Shared interface state.
- Sidebar and navigation state.
- Selected vehicle state.
- User interface preferences.
- Shared interaction state.
- Temporary application state.

**Reasons for Selection:**
1. Relatif ringan dan sederhana.
2. Memiliki API yang mudah dipahami.
3. Mendukung TypeScript.
4. Memudahkan pengelolaan shared state.
5. Menghindari kebutuhan global context yang terlalu kompleks.
6. Cocok untuk aplikasi dengan banyak komponen interaktif.

**Implementation Rules:**
- Gunakan React State untuk kebutuhan lokal.
- Gunakan Zustand hanya untuk state yang benar-benar dibutuhkan bersama.
- Hindari menyimpan seluruh data aplikasi di global store.
- Pisahkan store berdasarkan domain apabila kompleksitas meningkat.
- Hindari menyimpan informasi sensitif yang tidak diperlukan di client state.
- Persist hanya state yang memang perlu dipertahankan dan tidak mengandung informasi sensitif.

### 3.8 Server State & Data Fetching — TanStack Query

**Selected Technology:** TanStack Query  
**Role:** Client-Side Asynchronous Server State Management  
**Recommended Version Line:** TanStack Query v5 stable

TanStack Query digunakan untuk mengelola data asynchronous yang berasal dari server dan dibutuhkan oleh Client Components.

**Potential Responsibilities:**
- API data fetching.
- Client-side caching.
- Background refetching.
- Data synchronization.
- Mutation management.
- Loading and error state.
- Query invalidation.

**TORQMETRA Implementation Direction:**

TanStack Query digunakan ketika kebutuhan interaksi client membutuhkan pengelolaan server state yang lebih kompleks.

Contoh:
- Dynamic vehicle search.
- Interactive vehicle comparison.
- Garage data updates.
- User-generated content.
- AI Assistant request status.
- Data synchronization pada dashboard.

**Implementation Rules:**
- Server Components menggunakan pendekatan data fetching Next.js apabila sesuai.
- TanStack Query digunakan untuk kebutuhan asynchronous client-side data.
- Hindari menduplikasi data yang sama di Zustand dan TanStack Query.
- Tentukan caching dan invalidation strategy berdasarkan karakteristik data.
- Data yang membutuhkan autentikasi harus diakses melalui mekanisme API yang aman.
- Query keys harus terstruktur dan konsisten.

TanStack Query bukan pengganti seluruh mekanisme data fetching Next.js.

### 3.9 Form Management & Validation

**Selected Technologies:**
- React Hook Form.
- Zod.

**Responsibilities:**

React Hook Form:
- Form state management.
- Input handling.
- Submission handling.
- Form validation integration.

Zod:
- Runtime data validation.
- Schema definition.
- Type inference.
- Structured input validation.

**Potential Use Cases:**
- User registration and login.
- Profile management.
- Vehicle search and filtering.
- Vehicle data submission.
- AI image upload forms.
- Admin data management.
- User preferences.

**Implementation Rules:**
- Form harus memiliki validation feedback yang jelas.
- Schema harus disusun secara konsisten.
- Frontend validation tidak menggantikan backend validation.
- Input yang dikirim ke backend harus tetap diverifikasi.
- File upload harus mengikuti aturan keamanan pada SECURITY.md.

### 3.10 Icons, Images & Asset Management

**Recommended Technologies:**

**A. Lucide React**
- Icon untuk navigasi.
- Action buttons.
- Interface indicators.
- Supporting visual elements.

**B. Next.js Image**
- Optimasi gambar.
- Responsive image delivery.
- Image loading strategies.
- Image sizing.

**C. SVG**
- TORQMETRA logo.
- Custom icons.
- Vector illustrations.
- Supporting graphical elements.

**D. Modern Image Formats**
- WebP.
- AVIF.
- Format lain sesuai kebutuhan browser dan media pipeline.

**Implementation Rules:**
- Menggunakan icon secara fungsional dan konsisten.
- Menghindari penggunaan emoji sebagai pengganti icon UI utama.
- Mengoptimalkan ukuran dan format gambar.
- Menghindari pemuatan aset berukuran besar yang tidak diperlukan.
- Menggunakan lazy loading untuk media yang tidak langsung terlihat.
- Logo dan aset brand harus mengikuti visual identity TORQMETRA.

### 3.11 Rendering & Application Architecture

**Selected Approach:** Next.js App Router with Server and Client Components.

TORQMETRA menggunakan pendekatan rendering yang berbeda berdasarkan kebutuhan setiap halaman.

**A. Static Rendering / Static Generation**

Digunakan untuk konten yang relatif stabil dan dapat disiapkan sebelum request pengguna.

Potential Use Cases:
- Informational pages.
- Public content.
- Selected landing page sections.
- Static documentation.

**B. Server-Side Rendering / Dynamic Rendering**

Digunakan untuk halaman yang membutuhkan data terbaru atau konteks request tertentu.

Potential Use Cases:
- Personalized content.
- Authenticated pages.
- Dynamic vehicle information.
- User-specific dashboard content.

**C. Client-Side Interactivity**

Digunakan untuk komponen yang membutuhkan interaksi langsung di browser.

Potential Use Cases:
- Interactive filters.
- Comparison controls.
- Dynamic charts.
- 3D viewer.
- Simulation interface.
- Interactive maps.
- Dashboard widgets.

**D. Streaming & Suspense**

Digunakan untuk menyajikan bagian halaman secara bertahap ketika terdapat proses pemuatan data yang berbeda.

Implementation Rules:
- Gunakan rendering sesuai karakteristik data.
- Hindari menjadikan seluruh aplikasi sebagai Client Components.
- Gunakan loading boundaries yang sesuai.
- Hindari pemuatan library berat pada halaman yang tidak membutuhkannya.
- Perhatikan hydration dan browser compatibility.
- Terapkan caching secara sadar berdasarkan kebutuhan data dan keamanan.

### 3.12 Frontend Routing & Navigation

**Selected Technology:** Next.js App Router.

Responsibilities:
- Public page routing.
- Authenticated application routing.
- Nested layouts.
- Dynamic route segments.
- Loading states.
- Error boundaries.
- Not-found handling.
- Metadata management.

**TORQMETRA Implementation Direction:**

Routing harus mendukung pemisahan pengalaman antara public platform dan authenticated application.

Contoh kelompok halaman:

- Landing Page.
- Automotive Encyclopedia.
- Vehicle Detail.
- Articles & Learning.
- Dashboard.
- AI Assistant.
- Vehicle Comparison.
- Global Explorer.
- Racing Simulator.
- Personal Garage.
- User Settings.
- Administrative Interfaces.

Struktur URL final akan ditetapkan ketika penyusunan application routing dan API specification.

### 3.13 Responsive Design & Accessibility

**Implementation Standards:**

- Responsive layout untuk desktop, laptop, tablet, dan smartphone.
- Konsistensi layout dan navigasi.
- Keyboard accessibility.
- Screen reader support.
- Appropriate color contrast.
- Semantic HTML.
- Accessible form labels.
- Focus visibility.
- Reduced-motion support.
- Responsive images and media.

**Design Direction:**

Frontend harus mempertahankan karakter visual TORQMETRA, yaitu modern automotive technology, dark-oriented visual identity, blue accents, clean layout, dan custom interactive components.

Komponen tidak boleh sekadar meniru dashboard template yang umum digunakan.

### 3.14 Performance & Frontend Optimization

Frontend harus mengutamakan pengalaman pengguna dan efisiensi pemuatan aplikasi.

**Implementation Principles:**
- Mengoptimalkan Core Web Vitals.
- Mengurangi JavaScript yang tidak diperlukan.
- Menggunakan dynamic imports untuk komponen berat.
- Menggunakan lazy loading pada aset dan komponen yang sesuai.
- Mengoptimalkan gambar dan font.
- Menghindari unnecessary re-renders.
- Menggunakan memoization berdasarkan kebutuhan yang terukur.
- Menggunakan pagination atau infinite loading sesuai karakteristik data.
- Memastikan halaman tetap usable ketika layanan eksternal lambat.
- Mengoptimalkan pemuatan library 3D dan visualisasi.

**Initial Performance Targets:**

| Metric | Target |
|---|---|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |

Target Core Web Vitals mengikuti pengukuran pengalaman pengguna pada persentil ke-75. Detail validasi mengikuti TESTING.md.

### 3.15 Frontend Development Structure

Frontend harus memiliki struktur modular agar komponen, fitur, dan logika aplikasi mudah dipelihara.

Recommended organizational approach:

- App: routing, layouts, and page composition.
- Components: reusable UI components.
- Features: domain-specific frontend modules.
- Hooks: reusable React hooks.
- Services: API communication.
- Stores: client-side shared state.
- Schemas: frontend validation schemas.
- Types: shared frontend types.
- Styles: global styles and design tokens.
- Assets: images, icons, and static resources.

Struktur folder final akan ditentukan pada tahap implementation planning dan diselaraskan dengan ARCHITECTURE.md.

### 3.16 Frontend Dependency & Integration Rules

1. Next.js menjadi framework utama.
2. React menjadi core UI library.
3. TypeScript menjadi bahasa source code.
4. Tailwind CSS menjadi styling foundation.
5. Radix UI digunakan secara selektif untuk accessible component behavior.
6. Zustand digunakan untuk shared client state.
7. TanStack Query digunakan untuk kebutuhan asynchronous client-side server state.
8. React Hook Form dan Zod digunakan untuk kebutuhan form dan validasi.
9. Lucide React digunakan untuk kebutuhan icon.
10. Next.js Image digunakan untuk optimasi gambar.
11. Hindari penggunaan library dengan fungsi yang tumpang tindih.
12. Semua dependency harus memiliki alasan penggunaan yang jelas.
13. Versi dependency harus kompatibel dengan Next.js, React, dan runtime yang digunakan.
14. Hindari dependency eksperimental sebagai fondasi utama production.
15. Semua library tambahan harus mengikuti proses evaluasi dan persetujuan technology stack.

### 3.17 Recommended Frontend Technology Stack

| Category | Selected Technology | Responsibility |
|---|---|---|
| Framework | Next.js 16.x | Frontend application |
| UI Library | React 19.3.x | Component-based UI |
| Language | TypeScript | Application source code |
| Styling | Tailwind CSS 4.x | Styling and design system |
| UI Primitives | Radix UI | Accessible component behavior |
| Client State | Zustand | Shared client state |
| Server State | TanStack Query v5 | Async client data |
| Form Management | React Hook Form | Form handling |
| Validation | Zod | Runtime schema validation |
| Icons | Lucide React | Interface icons |
| Image Optimization | Next.js Image | Image delivery |
| Build Tooling | Next.js integrated tooling | Development and production builds |

Versi patch dan dependency transitive akan dikunci pada saat project initialization setelah kompatibilitas keseluruhan stack diverifikasi.

### 3.18 Deferred & Excluded Frontend Technologies

**Deferred:**

- Vite as a separate build system for the main Next.js application.
- Redux Toolkit unless application state complexity justifies it.
- Additional styling frameworks that duplicate Tailwind CSS responsibilities.
- Additional component libraries that duplicate the selected Radix foundation.
- Experimental rendering or compiler features that are not production-ready.

**Not Required Initially:**

- A separate Vue or Angular frontend.
- Multiple competing React component libraries.
- A second primary frontend framework.
- Unnecessary global state management packages.

Libraries for 3D rendering, advanced motion, carousel, mapping, and data visualization will be evaluated in their respective sections to avoid premature dependency selection.

### 3.19 Official References

- Next.js: https://nextjs.org/docs
- Next.js Support Policy: https://nextjs.org/support-policy
- React: https://react.dev/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/docs
- Radix UI: https://www.radix-ui.com/primitives
- Zustand: https://zustand.docs.pmnd.rs/
- TanStack Query: https://tanstack.com/query/latest
- React Hook Form: https://react-hook-form.com/
- Zod: https://zod.dev/
- Lucide: https://lucide.dev/

### 3.20 Expected Outcomes

Dengan adanya Frontend Technology Specification, TORQMETRA diharapkan memiliki:

- Framework frontend utama yang jelas.
- Arsitektur rendering yang sesuai dengan kebutuhan public dan interactive pages.
- Component architecture yang modular dan reusable.
- Custom design system yang mempertahankan identitas TORQMETRA.
- Pengelolaan state yang terstruktur.
- Integrasi API yang konsisten.
- Responsive dan accessible user interface.
- Strategi optimasi performa.
- Dependency yang terkontrol dan kompatibel.
- Fondasi frontend yang dapat diimplementasikan secara konsisten oleh developer dan AI coding assistant.

**Final Direction:** Next.js + React + TypeScript menjadi fondasi utama frontend TORQMETRA, dengan Tailwind CSS sebagai styling foundation dan ekosistem pendukung yang dipilih berdasarkan kebutuhan aplikasi.

Catatan: Pemilihan versi mayor di atas merupakan target teknologi. Versi patch, peer dependencies, browser compatibility, dan konfigurasi final wajib diverifikasi kembali sebelum instalasi dependency dan inisialisasi proyek.

# 04. Backend Technology

**Status:** Draft for Review

## 4.1. Backend Technology Overview

Backend TORQMETRA berfungsi sebagai pusat pengelolaan data, business logic, autentikasi dan otorisasi, integrasi layanan eksternal, serta pemrosesan permintaan dari frontend.

Backend dirancang sebagai aplikasi terpisah dari frontend Next.js agar tanggung jawab keduanya jelas. Frontend bertanggung jawab pada antarmuka dan pengalaman pengguna, sedangkan backend bertanggung jawab pada aturan bisnis, keamanan, validasi, dan pengelolaan data aplikasi.

Teknologi backend utama yang dipilih:

| Komponen | Teknologi | Peran |
|---|---|---|
| Runtime Environment | Node.js 26.x LTS | Menjalankan aplikasi backend |
| Backend Framework | NestJS 12.x | Framework utama untuk membangun backend |
| Programming Language | TypeScript | Bahasa pemrograman backend |
| HTTP Adapter | NestJS NodeAdapter | Menangani HTTP request dan response |
| Application Architecture | Modular Monolith | Struktur aplikasi berbasis modul dalam satu backend |
| Architectural Approach | Layered Architecture dengan prinsip Clean Architecture secara selektif | Memisahkan tanggung jawab dan mengurangi ketergantungan antarlapisan |

Versi mayor dan minor akan mengikuti rilis stabil yang kompatibel. Versi patch serta seluruh dependency akan dikunci melalui package manager saat implementasi.

## 4.2. Node.js — Runtime Environment

**Node.js 26.x LTS** dipilih sebagai runtime environment untuk menjalankan backend TORQMETRA.

Node.js memungkinkan penggunaan JavaScript dan TypeScript di luar browser. Dengan demikian, frontend dan backend dapat menggunakan bahasa utama yang sama, yaitu TypeScript.

Alasan pemilihan:

- Menyatukan ekosistem bahasa pemrograman frontend dan backend.
- Cocok untuk menangani aplikasi yang banyak berinteraksi dengan database, API eksternal, dan layanan lain.
- Memiliki ekosistem package yang luas.
- Mendukung pengembangan aplikasi asynchronous dan I/O-intensive.
- Memiliki dukungan LTS untuk penggunaan jangka panjang.

Node.js 26 dipilih karena sudah berada pada status Active LTS dan didukung oleh kebutuhan minimum NestJS 12. Versi ini juga memenuhi kebutuhan Nest CLI untuk menjalankan perintah pembuatan dan pengelolaan proyek.

**Ketentuan:** Gunakan versi Node.js LTS yang masih mendapatkan dukungan keamanan. Hindari versi Current, Alpha, atau versi yang sudah berstatus End-of-Life untuk lingkungan produksi.

## 4.3. NestJS — Backend Framework

**NestJS 12.x** dipilih sebagai framework utama backend TORQMETRA.

NestJS merupakan framework Node.js yang dirancang untuk membangun aplikasi server-side yang terstruktur, scalable, dan mudah dipelihara. Framework ini menggunakan TypeScript dan menyediakan sistem modular, dependency injection, serta berbagai mekanisme untuk mengelola request dan business logic.

Alasan pemilihan NestJS:

- Struktur aplikasi lebih terorganisasi melalui Modules, Controllers, dan Providers.
- Mendukung TypeScript secara langsung.
- Memiliki dependency injection untuk mengelola hubungan antarkomponen.
- Memiliki mekanisme seperti Guards, Pipes, Interceptors, dan Exception Filters.
- Mendukung pengembangan aplikasi dari skala kecil hingga aplikasi yang memiliki banyak domain.
- Memiliki dukungan untuk pengujian unit, integrasi, dan end-to-end.

NestJS dipilih dibandingkan framework yang lebih minimal karena TORQMETRA mempunyai banyak fitur dengan tanggung jawab berbeda. Struktur yang konsisten akan membantu menjaga kode agar tidak berkembang menjadi satu kumpulan file dan fungsi yang saling bergantung.

### Perbandingan dengan alternatif

| Framework | Karakteristik | Keputusan |
|---|---|---|
| NestJS | Terstruktur, TypeScript-first, modular, dan memiliki dependency injection | **Dipilih** |
| Express.js | Minimalis dan fleksibel, tetapi struktur arsitektur lebih banyak ditentukan sendiri | Tidak dipilih sebagai framework utama |
| Fastify | Berorientasi pada performa dan memiliki ekosistem plugin | Tidak dipilih secara langsung karena NestJS sudah menyediakan integrasi adapter |
| Hono | Ringan dan cocok untuk kebutuhan tertentu, termasuk lingkungan edge | Tidak dipilih sebagai backend utama |

Express.js dan Fastify tetap menjadi teknologi yang relevan. Namun, TORQMETRA lebih membutuhkan struktur aplikasi yang konsisten dan dukungan arsitektur daripada sekadar framework HTTP minimalis.

## 4.4. HTTP Adapter — NestJS NodeAdapter

Untuk menangani HTTP request dan response, TORQMETRA menggunakan **NodeAdapter dari NestJS**.

NodeAdapter menjalankan NestJS di atas modul `node:http` tanpa menggunakan framework HTTP tambahan sebagai lapisan perantara.

Alasan pemilihan:

- Direkomendasikan dalam dokumentasi NestJS mulai versi 12.3.
- Menawarkan performa yang baik pada pengujian rute HTTP sederhana.
- Menyediakan banyak helper dengan gaya Express sehingga sebagian middleware yang kompatibel dapat tetap digunakan.
- Mengurangi ketergantungan pada framework HTTP tambahan.

Adapter alternatif tetap dapat digunakan apabila kebutuhan integrasi mengharuskannya:

- **ExpressAdapter:** dipertimbangkan apabila dependency tertentu hanya mendukung Express.
- **FastifyAdapter:** dipertimbangkan apabila fitur atau plugin khusus Fastify memang diperlukan.

Pemilihan adapter tidak boleh hanya berdasarkan hasil benchmark. Kompatibilitas middleware, autentikasi, upload file, logging, dan kebutuhan aplikasi tetap harus diuji.

## 4.5. Backend Application Architecture

TORQMETRA menggunakan pendekatan **Modular Monolith Architecture**.

Modular Monolith berarti seluruh domain backend pada tahap awal berada dalam satu aplikasi yang dapat dijalankan dan dikelola sebagai satu kesatuan. Namun, kode di dalamnya tetap dipisahkan menjadi modul-modul berdasarkan tanggung jawab dan fitur.

Pendekatan ini dipilih karena TORQMETRA masih dikembangkan sebagai satu produk utama. Microservices akan menambah kebutuhan komunikasi antarlayanan, deployment, monitoring, dan pengelolaan infrastruktur yang belum diperlukan pada tahap awal.

Setiap modul harus memiliki tanggung jawab yang jelas dan tidak boleh bergantung secara langsung pada detail internal modul lain tanpa batasan yang terdefinisi.

### Struktur lapisan aplikasi

Backend menerapkan pemisahan tanggung jawab dengan prinsip Layered Architecture dan mengambil prinsip Clean Architecture apabila memang memberikan manfaat.

| Layer | Tanggung Jawab |
|---|---|
| Presentation Layer | Menerima request, mengatur endpoint, dan mengirim response |
| Application Layer | Mengatur use case dan alur proses aplikasi |
| Domain Layer | Menyimpan aturan bisnis, kebijakan, dan logika inti |
| Infrastructure Layer | Menghubungkan aplikasi dengan database, file storage, dan layanan eksternal |

Contoh pembagian tanggung jawab:

- Controller menerima permintaan untuk membandingkan dua kendaraan.
- Application Service menjalankan proses perbandingan.
- Domain Layer memastikan aturan dan perhitungan perbandingan sesuai kebutuhan bisnis.
- Infrastructure Layer menyediakan data kendaraan dari sumber penyimpanan yang digunakan.

Controller tidak boleh menampung seluruh business logic. Begitu pula business logic tidak boleh terikat langsung pada detail database atau layanan eksternal.

Penerapan pola ini harus tetap proporsional. Tidak semua fungsi sederhana memerlukan abstraksi, interface, atau lapisan tambahan yang tidak memberikan manfaat nyata.

## 4.6. Backend Domain Modules

Modul backend disusun berdasarkan domain utama TORQMETRA.

| Module | Tanggung Jawab |
|---|---|
| Authentication & Authorization | Login, registrasi, identitas pengguna, role, dan hak akses |
| User Management | Profil dan pengelolaan akun pengguna |
| Vehicle Catalog | Data merek, model, varian, tipe, dan spesifikasi kendaraan |
| Vehicle Discovery | Pencarian, filter, dan eksplorasi katalog |
| Vehicle Comparison | Pengambilan dan pengolahan data perbandingan kendaraan |
| Personal Garage | Pengelolaan kendaraan dan koleksi pribadi pengguna |
| Automotive Knowledge | Artikel, ensiklopedia, informasi, dan sumber referensi otomotif |
| AI Assistant | Pengelolaan permintaan analisis AI dan integrasi layanan AI |
| Simulator Management | Sesi balapan, aturan kelas, hasil balapan, dan leaderboard |
| Media Management | Pengelolaan metadata file dan proses upload media |
| Admin Management | Pengelolaan data, pengguna, konten, dan aktivitas administrasi |
| Analytics & Insights | Pengolahan data analitik dan insight kendaraan |

Daftar modul ini merupakan batas tanggung jawab domain, bukan keharusan membuat satu layanan terpisah untuk setiap modul.

Modul dapat dikembangkan dan disesuaikan selama implementasi, tetapi pemisahan tanggung jawab dan hubungan antarmodul harus tetap jelas.

## 4.7. Frontend and Backend Separation

TORQMETRA memisahkan frontend dan backend menjadi dua aplikasi utama:

| Application | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js 16.x + React | UI, routing, rendering, dan interaksi pengguna |
| Backend | NestJS 12.x + Node.js 26.x | Business logic, API, keamanan, dan pengelolaan data |

Alur komunikasi secara umum:

1. Pengguna berinteraksi dengan frontend Next.js.
2. Frontend mengirim permintaan ke backend NestJS.
3. NestJS memvalidasi request dan memeriksa hak akses.
4. Backend menjalankan business logic dan mengakses sumber data yang diperlukan.
5. Backend mengembalikan response kepada frontend.
6. Frontend menampilkan hasil kepada pengguna.

Ketentuan pemisahan:

- Frontend tidak boleh mengakses database secara langsung.
- Business logic utama harus berada di backend.
- Secret key, kredensial database, dan proses sensitif tidak boleh ditempatkan di kode frontend.
- Next.js Server Components dapat mengambil data dari backend, tetapi tidak menggantikan tanggung jawab backend NestJS.
- Next.js Route Handlers dapat digunakan untuk kebutuhan frontend-specific atau proxy apabila diperlukan, bukan sebagai duplikasi business logic NestJS.

Detail komunikasi, struktur endpoint, format request dan response, serta protokol API akan dibahas pada bagian API & Integration.

## 4.8. Asynchronous Processing & Background Tasks

Beberapa fitur TORQMETRA berpotensi membutuhkan pemrosesan yang tidak harus diselesaikan langsung dalam satu HTTP request.

Contohnya:

- Analisis gambar kendaraan melalui AI Assistant.
- Pemrosesan dan pemeriksaan file yang diunggah.
- Import atau pembaruan data katalog kendaraan.
- Pemrosesan data analitik.
- Pembuatan laporan atau perhitungan yang membutuhkan waktu lebih lama.

Untuk proses seperti ini, backend harus mendukung pendekatan asynchronous dan background processing.

Request pengguna sebaiknya tidak menunggu proses yang berat apabila proses tersebut dapat dijalankan secara terpisah. Sistem dapat memberikan status proses dan hasil ketika pekerjaan sudah selesai.

Pemrosesan yang membutuhkan komputasi berat tidak boleh sembarangan dijalankan di event loop utama Node.js. Jika kebutuhan AI, image processing, atau komputasi khusus berkembang, pekerjaan tersebut dapat dialihkan ke worker atau layanan Python yang terpisah.

Teknologi queue, worker, dan mekanisme komunikasi antarlayanan akan ditentukan pada bagian Infrastructure & Deployment serta Supporting Tools.

## 4.9. AI and Specialized Processing Integration

Backend utama tetap menggunakan TypeScript dan NestJS, tetapi tidak berarti seluruh kebutuhan pemrosesan khusus harus dipaksakan menggunakan Node.js.

Untuk AI Assistant, backend bertugas mengelola alur permintaan, autentikasi, validasi, komunikasi dengan penyedia AI, dan pengelolaan hasil.

Python dapat digunakan sebagai layanan pendukung secara selektif apabila terdapat kebutuhan khusus, seperti:

- Image processing.
- Pemrosesan data ilmiah atau numerik.
- Machine learning dan model inference.
- Analisis data yang lebih sesuai dengan ekosistem Python.

Namun, Python tidak akan langsung dijadikan backend kedua atau microservice sejak awal. Pemisahan layanan baru dilakukan apabila kebutuhan teknis, performa, atau kompleksitas memang membenarkannya.

Detail teknologi AI dan integrasi model akan ditentukan pada bagian AI & Machine Learning.

## 4.10. Backend Security Principles

Keamanan backend menjadi salah satu aspek utama TORQMETRA karena aplikasi akan menyimpan akun pengguna, data kendaraan pribadi, aktivitas pengguna, dan data administrasi.

Prinsip keamanan yang harus diterapkan:

1. **Authentication:** Memastikan identitas pengguna sebelum mengakses fitur yang membutuhkan autentikasi.
2. **Authorization:** Memeriksa hak akses berdasarkan role dan kepemilikan sumber daya.
3. **Input Validation:** Memvalidasi seluruh data yang diterima backend, termasuk data yang berasal dari frontend.
4. **Data Protection:** Melindungi data sensitif dan tidak mengekspos informasi internal melalui response.
5. **Secret Management:** Menyimpan API key, token rahasia, dan kredensial pada konfigurasi server yang aman.
6. **File Upload Security:** Memvalidasi tipe, ukuran, dan isi file serta membatasi akses terhadap file yang diunggah.
7. **Rate Limiting:** Membatasi request yang berlebihan dan mengurangi risiko penyalahgunaan endpoint.
8. **Error Handling:** Mengembalikan pesan kesalahan yang aman tanpa membocorkan stack trace atau informasi internal.
9. **Audit Logging:** Mencatat aktivitas penting, terutama tindakan administratif dan perubahan data kritis.

Penggunaan role seperti user dan admin harus diterapkan dan diperiksa pada backend. Menyembunyikan tombol atau halaman admin pada frontend tidak dapat dianggap sebagai mekanisme keamanan.

Detail autentikasi, otorisasi, validasi API, dan mekanisme keamanan tambahan akan dijabarkan lebih lanjut pada bagian API & Integration dan Supporting Tools.

## 4.11. Performance, Reliability & Maintainability

Backend harus dirancang agar dapat dikembangkan dalam jangka panjang tanpa mengorbankan stabilitas aplikasi.

Prinsip yang diterapkan:

- Menghindari business logic yang terlalu besar dalam satu service atau controller.
- Memisahkan modul berdasarkan domain.
- Menggunakan pagination dan filtering untuk data katalog yang besar.
- Menghindari query dan pemanggilan layanan eksternal yang tidak diperlukan.
- Menggunakan caching apabila memiliki manfaat yang terukur.
- Menyediakan timeout dan penanganan kegagalan ketika berkomunikasi dengan layanan eksternal.
- Mengelola error secara konsisten.
- Menggunakan unit test, integration test, dan end-to-end test sesuai kebutuhan.
- Memantau performa dan error pada lingkungan produksi.

Pemilihan tools untuk logging, monitoring, testing, caching, dan observability akan dibahas pada bagian Supporting Tools serta Infrastructure & Deployment.

## 4.12. Deferred Technologies & Architectural Decisions

Teknologi dan pendekatan berikut tidak digunakan sebagai pilihan awal, tetapi dapat dievaluasi kembali jika kebutuhan aplikasi berkembang.

| Technology / Approach | Status | Reason |
|---|---|---|
| Express.js as primary framework | Not selected | Struktur utama menggunakan NestJS |
| Fastify as standalone framework | Not selected | NestJS sudah menjadi framework utama |
| Microservices | Deferred | Belum diperlukan untuk tahap awal |
| Python as second primary backend | Deferred | Python digunakan secara selektif untuk kebutuhan khusus |
| Multiple backend applications | Deferred | Menghindari kompleksitas operasional yang belum dibutuhkan |
| Dedicated real-time backend service | Deferred | Ditentukan jika kebutuhan simulator dan komunikasi real-time membenarkannya |
| Heavy CPU processing on main Node.js event loop | Not recommended | Dapat menghambat penanganan request lainnya |

## 4.13. Final Backend Technology Stack

Berikut keputusan utama backend TORQMETRA:

| Category | Selected Technology |
|---|---|
| Runtime Environment | Node.js 26.x LTS |
| Backend Framework | NestJS 12.x |
| Programming Language | TypeScript |
| HTTP Adapter | NestJS NodeAdapter |
| Application Architecture | Modular Monolith |
| Architectural Pattern | Layered Architecture + selective Clean Architecture |
| Backend Communication | Ditentukan pada API & Integration |
| Database & ORM | Ditentukan pada Database & ORM |
| AI Processing | NestJS integration + Python selectively when needed |
| Background Processing | Asynchronous processing; queue and worker technology to be determined |

**Final Decision:**

TORQMETRA akan menggunakan Node.js dan NestJS sebagai fondasi backend utama dengan TypeScript sebagai bahasa pemrograman. Arsitektur Modular Monolith dipilih agar domain aplikasi dapat dipisahkan dengan baik tanpa memperkenalkan kompleksitas microservices sejak awal.

Frontend Next.js dan backend NestJS akan dikembangkan sebagai aplikasi terpisah dengan pembagian tanggung jawab yang jelas. Python tetap menjadi teknologi pendukung untuk kebutuhan AI, image processing, dan komputasi khusus apabila dibutuhkan.

### Official References

- [Node.js Release Schedule](https://nodejs.org/en/about/previous-releases)
- [NestJS Official Documentation — Architecture](https://docs.nestjs.com/guide/architecture)
- [NestJS Official Documentation — Modules](https://docs.nestjs.com/modules)
- [NestJS Official Documentation — Providers](https://docs.nestjs.com/providers)
- [NestJS Official Documentation — HTTP Adapters & Performance](https://docs.nestjs.com/techniques/performance)
- [NestJS Official Documentation — Migration Guide](https://docs.nestjs.com/migration-guide)
- [NestJS Official GitHub Releases](https://github.com/nestjs/nest/releases) 

# 05. Database & ORM

**Status:** Draft for Review

## 5.1. Database & ORM Overview

Database merupakan komponen yang bertanggung jawab untuk menyimpan, mengelola, dan menyediakan data yang dibutuhkan oleh aplikasi TORQMETRA.

TORQMETRA memiliki berbagai jenis data yang saling berhubungan, seperti informasi merek kendaraan, model, generasi, varian, spesifikasi teknis, akun pengguna, garasi pribadi, artikel otomotif, serta riwayat aktivitas simulator.

Oleh karena itu, database utama harus mampu menangani hubungan data yang kompleks, menjaga konsistensi informasi, serta menyediakan query yang fleksibel.

Teknologi yang dipilih:

| Component | Technology | Responsibility |
|---|---|---|
| Primary Database | PostgreSQL 18.x | Penyimpanan data utama aplikasi |
| ORM | Drizzle ORM 0.45.x | Menghubungkan backend dengan database |
| Database Driver | node-postgres (`pg`) | Menangani koneksi Node.js ke PostgreSQL |
| Migration Tool | Drizzle Kit | Mengelola perubahan struktur database |
| Data Format | Relational Data + Selective JSONB | Mengelola data terstruktur dan atribut fleksibel |

**Prinsip utama:** PostgreSQL menjadi sumber data utama (*single source of truth*) bagi aplikasi. Seluruh perubahan data harus dikelola melalui backend dengan validasi dan aturan yang sesuai.

## 5.2. PostgreSQL — Primary Database

**PostgreSQL 18.x** dipilih sebagai sistem database relasional utama TORQMETRA.

PostgreSQL merupakan relational database management system (RDBMS) yang mendukung SQL, relasi antartabel, transaksi, constraint, indexing, serta berbagai fitur pengolahan data.

Alasan pemilihan:

- Mendukung hubungan data yang kompleks melalui primary key dan foreign key.
- Menjaga konsistensi data melalui constraint dan transaksi.
- Mendukung query yang kompleks untuk pencarian, filtering, perbandingan, serta analisis kendaraan.
- Memiliki dukungan JSONB untuk menyimpan atribut tambahan yang fleksibel.
- Memiliki berbagai metode indexing untuk membantu performa query.
- Open-source dan memiliki ekosistem yang luas.
- Cocok untuk aplikasi yang membutuhkan integritas data dalam jangka panjang.

### Mengapa PostgreSQL 18.x?

PostgreSQL 19 telah dirilis pada 19 November 2026. Namun, untuk baseline awal TORQMETRA, PostgreSQL 18.x dipilih karena sudah memiliki waktu penggunaan dan kompatibilitas ekosistem yang lebih matang.

PostgreSQL 18 masih mendapatkan dukungan resmi hingga November 2030.

Keputusan ini bukan berarti PostgreSQL 19 tidak layak digunakan. Sebelum deployment produksi, kompatibilitas versi 19 dengan ORM, driver, hosting, serta ekstensi yang mungkin dibutuhkan tetap perlu dievaluasi.

**Ketentuan versi:**
- Gunakan PostgreSQL 18.x sebagai target awal.
- Ikuti pembaruan minor yang masih didukung.
- Jangan menggunakan versi PostgreSQL yang sudah mencapai End-of-Life.
- Evaluasi upgrade major berdasarkan kompatibilitas dan hasil pengujian.

## 5.3. Database Technology Comparison

Beberapa alternatif database yang dapat digunakan untuk aplikasi seperti TORQMETRA:

| Database | Characteristics | Decision |
|---|---|---|
| PostgreSQL | Relational database, mendukung query kompleks, transaksi, constraint, dan JSONB | **Selected** |
| MySQL | Relational database dengan ekosistem luas dan dukungan aplikasi web | Not selected |
| MongoDB | Document-oriented NoSQL database dengan struktur dokumen fleksibel | Not selected as primary database |
| SQLite | Relational database ringan untuk penggunaan lokal dan aplikasi tertentu | Not selected as production database |

### Mengapa tidak menggunakan MongoDB sebagai database utama?

Data TORQMETRA memiliki hubungan yang kuat.

Sebagai contoh, satu merek dapat memiliki banyak model. Setiap model dapat memiliki beberapa generasi, dan setiap generasi dapat memiliki berbagai varian dengan spesifikasi yang berbeda.

Data pengguna juga saling berhubungan dengan kendaraan yang disimpan di Personal Garage, daftar perbandingan, serta aktivitas lainnya.

Pola data seperti ini lebih sesuai dikelola menggunakan database relasional.

MongoDB tetap merupakan teknologi yang berguna untuk kebutuhan tertentu, tetapi TORQMETRA tidak memerlukannya sebagai database utama sejak tahap awal.

## 5.4. Database Structure & Data Modeling

TORQMETRA menggunakan pendekatan **Relational Data Modeling**.

Data disusun berdasarkan entitas dan hubungan antardata agar informasi dapat dikelola secara konsisten dan tidak menghasilkan duplikasi yang tidak diperlukan.

### Gambaran entitas utama

| Domain | Example Entities | Description |
|---|---|---|
| Vehicle Catalog | Brands, Models, Generations, Variants | Data utama katalog kendaraan |
| Vehicle Specification | Engines, Transmissions, Drivetrains, Specifications | Informasi teknis kendaraan |
| Market & Classification | Countries, Vehicle Types, Categories | Wilayah pemasaran dan klasifikasi |
| User Management | Users, Profiles, Roles | Data akun dan identitas pengguna |
| Personal Garage | Garages, Garage Vehicles, Saved Vehicles | Kendaraan pribadi pengguna |
| Comparison | Comparison Sessions, Comparison Items | Data perbandingan kendaraan |
| Automotive Knowledge | Articles, Sources, Categories | Artikel dan sumber informasi otomotif |
| AI Assistant | AI Requests, AI Results, Uploaded Media Metadata | Riwayat dan metadata permintaan AI |
| Simulator | Race Sessions, Participants, Race Results | Data aktivitas simulator |

Daftar tersebut merupakan gambaran domain dan calon entitas. Struktur tabel, kolom, relasi, serta cardinality yang lebih rinci akan ditentukan ketika memasuki tahap database schema design.

### Data Modeling Principles

Prinsip yang digunakan dalam pengelolaan struktur database:

1. **Normalization:** Mengurangi duplikasi data dan menjaga konsistensi informasi.
2. **Referential Integrity:** Menggunakan hubungan antartabel dan foreign key ketika data saling bergantung.
3. **Unique Constraints:** Mencegah data unik seperti identitas atau kombinasi tertentu tersimpan secara duplikat.
4. **Appropriate Data Types:** Menggunakan tipe data sesuai karakteristik informasi.
5. **Scalable Structure:** Memungkinkan penambahan merek, model, generasi, varian, serta kategori kendaraan tanpa harus mengubah keseluruhan desain database.
6. **Data Provenance:** Menyimpan referensi sumber informasi untuk data otomotif yang berasal dari sumber eksternal.

### Vehicle Catalog Data Strategy

Katalog kendaraan merupakan salah satu bagian terpenting TORQMETRA.

Informasi kendaraan perlu diatur agar mendukung pencarian, filtering, perbandingan, dan penyajian spesifikasi.

Contohnya:

- Manufacturer atau brand.
- Model dan generasi kendaraan.
- Tahun produksi atau model year.
- Variant atau trim.
- Jenis kendaraan.
- Engine dan powertrain.
- Transmission.
- Drivetrain.
- Dimensions dan weight.
- Performance specifications.
- Fuel atau energy information.

Data yang sering digunakan untuk pencarian dan perbandingan sebaiknya mempunyai struktur relasional dan tipe data yang jelas.

Untuk spesifikasi yang berbeda-beda antarprodusen atau kategori kendaraan, sistem dapat menyediakan struktur tambahan tanpa harus memasukkan semua atribut ke dalam satu tabel yang terlalu besar.

Data spesifikasi juga perlu memperhatikan satuan pengukuran agar informasi dari berbagai negara dapat dibandingkan secara konsisten.

## 5.5. JSONB — Flexible Data Storage

PostgreSQL menyediakan tipe data `JSONB` yang dapat digunakan untuk menyimpan data berbentuk JSON secara terstruktur.

TORQMETRA dapat menggunakannya untuk atribut tambahan yang tidak selalu tersedia pada setiap kendaraan.

Contoh penggunaan:

- Spesifikasi khusus dari produsen tertentu.
- Informasi tambahan kendaraan yang tidak termasuk atribut standar.
- Metadata tertentu dari hasil pemrosesan.
- Atribut opsional yang berbeda antarjenis kendaraan.

Contoh ilustrasi:

```json
{
  "manufacturerDetails": {
    "specialEdition": true,
    "marketDesignation": "Indonesia",
    "additionalFeatures": [
      "Adaptive Cruise Control",
      "Lane Keeping Assist"
    ]
  }
}
```

JSONB tidak digunakan untuk menggantikan seluruh struktur relasional.

**Ketentuan penggunaan:**

- Atribut inti kendaraan tetap menggunakan kolom atau tabel relasional.
- Data yang sering digunakan sebagai filter dan pembanding harus mudah di-query secara terstruktur.
- JSONB digunakan untuk informasi tambahan yang memang memiliki variasi.
- Indexing JSONB hanya diterapkan apabila pola query membutuhkannya.
- Jangan menjadikan JSONB sebagai tempat penyimpanan semua spesifikasi hanya untuk menghindari perancangan database.

Pendekatan ini memberikan keseimbangan antara konsistensi database relasional dan fleksibilitas data otomotif.

## 5.6. Drizzle ORM — Database Interaction

**Drizzle ORM 0.45.x** dipilih sebagai ORM utama untuk menghubungkan backend NestJS dengan PostgreSQL.

Drizzle ORM merupakan TypeScript-first ORM yang memungkinkan developer mendefinisikan struktur tabel dan membuat query menggunakan pendekatan yang dekat dengan SQL.

Alasan pemilihan:

- Memiliki dukungan TypeScript dan type inference.
- Struktur tabel dapat ditulis langsung menggunakan TypeScript.
- Query menggunakan pendekatan SQL-like query builder.
- Mendukung PostgreSQL dan berbagai relational database lainnya.
- Memiliki integrasi dengan NestJS.
- Memberikan kontrol yang baik terhadap query yang dijalankan.
- Memiliki runtime yang relatif ringan.
- Tidak membutuhkan generated query client seperti pendekatan Prisma.

Drizzle juga sesuai dengan pendekatan pembelajaran TORQMETRA karena developer tetap perlu memahami relasi, query, indexing, dan konsep SQL.

### Perbandingan ORM

| ORM | Characteristics | Decision |
|---|---|---|
| Drizzle ORM | TypeScript-first, SQL-like, ringan, dan memberikan kontrol langsung terhadap query | **Selected** |
| Prisma ORM | Schema-first, generated client, serta API query yang lebih abstrak | Alternative |
| TypeORM | Entity dan decorator-based ORM dengan integrasi NestJS | Not selected |
| MikroORM | Mendukung Data Mapper, Unit of Work, dan Identity Map | Not selected |

### Mengapa tidak memilih Prisma?

Prisma merupakan ORM yang baik dan mempunyai ekosistem yang luas. Namun, TORQMETRA memilih Drizzle karena pendekatannya lebih dekat dengan SQL dan memberikan kontrol yang lebih langsung terhadap struktur serta query database.

Perbedaan pendekatan tersebut bukan berarti Prisma tidak mampu menangani kebutuhan TORQMETRA.

Drizzle dipilih karena lebih sesuai dengan tujuan pengembangan proyek yang mengutamakan pemahaman struktur database dan proses query.

**Ketentuan versi:** Gunakan jalur stabil Drizzle ORM 0.45.x. Jangan menggunakan versi 1.0 Release Candidate untuk implementasi utama selama belum mencapai rilis stabil dan belum dievaluasi kompatibilitasnya.

## 5.7. Database Driver & Connection Management

Untuk menghubungkan aplikasi Node.js dengan PostgreSQL, TORQMETRA menggunakan:

**node-postgres (`pg`)**

Driver ini bertugas menangani koneksi dan komunikasi antara aplikasi backend dengan PostgreSQL.

Drizzle ORM akan menggunakan driver tersebut melalui integrasi `drizzle-orm/node-postgres`.

### Connection Pooling

TORQMETRA menggunakan connection pooling melalui `pg.Pool`.

Connection pooling memungkinkan aplikasi menggunakan kembali koneksi database daripada membuat koneksi baru untuk setiap permintaan.

Prinsip implementasi:

- Database connection pool dikelola melalui provider yang terpusat di backend.
- Jangan membuat pool baru setiap kali request diterima.
- Atur batas maksimum koneksi sesuai kapasitas database.
- Kelola koneksi yang gagal dan proses shutdown dengan benar.
- Gunakan konfigurasi koneksi berbeda untuk lingkungan development, testing, dan production.
- Jangan mengekspos connection string kepada frontend.

Jumlah koneksi dan parameter pool akan disesuaikan dengan konfigurasi server serta kebutuhan deployment.

## 5.8. Database Schema & Migration Management

TORQMETRA menggunakan **Drizzle Kit** untuk mengelola perubahan struktur database.

Perubahan struktur database harus memiliki riwayat yang jelas sehingga dapat diperiksa, diuji, dan diterapkan secara konsisten.

### Database Schema

Struktur tabel didefinisikan menggunakan TypeScript dengan Drizzle ORM.

Contohnya:

- `users`
- `vehicle_brands`
- `vehicle_models`
- `vehicle_generations`
- `vehicle_variants`
- `vehicle_specifications`
- `garage_vehicles`

Nama tersebut merupakan gambaran awal dan belum menjadi keputusan final mengenai keseluruhan tabel.

### Migration Workflow

Proses perubahan database:

1. Developer mengubah definisi schema TypeScript.
2. Drizzle Kit menghasilkan SQL migration melalui `drizzle-kit generate`.
3. Developer memeriksa SQL migration yang dihasilkan.
4. Migration disimpan dan dicatat di Git.
5. Migration diterapkan ke database melalui `drizzle-kit migrate`.
6. Perubahan diuji untuk memastikan struktur database dan aplikasi tetap berjalan.

### Migration Rules

- Setiap perubahan struktur database harus memiliki migration yang jelas.
- Migration harus disimpan di repository.
- Perubahan schema harus ditinjau sebelum diterapkan.
- Migration produksi tidak boleh dijalankan secara sembarangan.
- Perubahan yang berisiko terhadap data harus memiliki strategi backup dan recovery.
- Hindari mengubah struktur database produksi secara manual tanpa mencatatnya sebagai migration.

`drizzle-kit push` dapat digunakan untuk eksperimen schema di lingkungan lokal, tetapi bukan pilihan utama untuk perubahan database produksi.

## 5.9. Data Integrity & Transaction Management

Database TORQMETRA harus menjaga integritas dan konsistensi data.

Mekanisme yang digunakan:

| Mechanism | Purpose |
|---|---|
| Primary Key | Mengidentifikasi setiap record secara unik |
| Foreign Key | Menjaga hubungan antartabel |
| Unique Constraint | Mencegah nilai tertentu tersimpan secara duplikat |
| Not Null Constraint | Memastikan kolom wajib tidak kosong |
| Check Constraint | Membatasi nilai berdasarkan aturan tertentu |
| Database Transaction | Menjaga konsistensi beberapa operasi database |

### Transaction Management

Transaksi digunakan ketika beberapa operasi database harus berhasil sebagai satu kesatuan.

Contoh:

- Menyimpan kendaraan ke Personal Garage beserta metadata yang berkaitan.
- Membuat sesi simulator beserta data pesertanya.
- Menyimpan hasil balapan dan perubahan statistik terkait.
- Melakukan perubahan data yang melibatkan beberapa tabel.

Dengan transaksi, sistem dapat memastikan bahwa operasi terkait tidak meninggalkan data dalam keadaan setengah berhasil.

## 5.10. File & Media Storage Separation

Database utama tidak digunakan sebagai tempat penyimpanan langsung seluruh file media berukuran besar.

TORQMETRA akan menggunakan pemisahan antara:

| Storage | Responsibility |
|---|---|
| PostgreSQL | Data terstruktur, relasi, metadata, dan referensi file |
| External Object Storage | File gambar, media kendaraan, dan file unggahan pengguna |

Contoh data gambar kendaraan:

- File gambar disimpan pada object storage.
- PostgreSQL menyimpan metadata file.
- Database menyimpan storage key atau referensi lokasi file.
- Backend mengatur proses upload, validasi, dan akses file.

Pendekatan ini membantu menjaga database tetap berfokus pada pengelolaan data aplikasi.

Penyedia object storage dan konfigurasi deployment akan ditentukan pada bagian Infrastructure & Deployment.

## 5.11. Indexing & Query Performance

Database TORQMETRA perlu mendukung pencarian dan filtering katalog kendaraan dalam jumlah data yang terus berkembang.

Indexing digunakan untuk membantu PostgreSQL menemukan data tanpa harus membaca seluruh record pada setiap query.

Contoh kebutuhan indexing:

- Pencarian berdasarkan brand.
- Pencarian model dan generasi kendaraan.
- Filtering berdasarkan tahun atau model year.
- Filtering berdasarkan jenis kendaraan.
- Filtering berdasarkan engine, fuel type, atau drivetrain.
- Pencarian data berdasarkan relasi foreign key.
- Pengambilan daftar kendaraan milik pengguna.

Jenis index ditentukan berdasarkan kebutuhan query.

Contohnya, B-tree dapat digunakan untuk banyak kebutuhan pencarian dan pengurutan. GIN dapat dipertimbangkan untuk query tertentu pada JSONB atau full-text search.

**Ketentuan:**

- Jangan membuat index pada setiap kolom tanpa alasan.
- Index harus disesuaikan dengan pola query.
- Gunakan pagination untuk pengambilan data dalam jumlah besar.
- Periksa query yang lambat melalui tools analisis query PostgreSQL.
- Lakukan optimasi berdasarkan hasil pengukuran, bukan sekadar perkiraan.

## 5.12. Data Security & Database Access

Keamanan database harus menjadi bagian dari implementasi backend.

Prinsip yang diterapkan:

1. **Environment Variables:** Connection string dan kredensial database disimpan dalam konfigurasi server yang aman.
2. **Least Privilege:** Akun database memperoleh izin sesuai tanggung jawabnya.
3. **No Direct Frontend Access:** Frontend tidak diperbolehkan mengakses database secara langsung.
4. **Query Safety:** Gunakan parameterized query dan hindari membangun SQL dari input pengguna secara tidak aman.
5. **Data Validation:** Validasi data sebelum disimpan ke database.
6. **Sensitive Data Protection:** Data sensitif harus dilindungi dan tidak boleh terekspos melalui response.
7. **Backup & Recovery:** Data penting harus memiliki mekanisme backup dan pemulihan.

Pengaturan backup otomatis, database hosting, dan infrastruktur keamanan akan ditentukan lebih lanjut pada bagian Infrastructure & Deployment.

## 5.13. Database Performance & Scalability Principles

TORQMETRA menggunakan PostgreSQL sebagai sumber data utama dan tidak langsung menambahkan banyak sistem database hanya untuk mengantisipasi kebutuhan masa depan.

Prinsip pengembangan:

- Mulai dengan satu primary relational database.
- Optimalkan struktur tabel dan query sebelum menambahkan sistem tambahan.
- Gunakan connection pooling.
- Terapkan pagination dan indexing sesuai kebutuhan.
- Gunakan transaksi pada proses yang membutuhkan konsistensi.
- Pisahkan pekerjaan berat dari request utama melalui background processing.
- Evaluasi caching apabila query yang sama sering diakses dan memang membutuhkan optimasi.
- Pertimbangkan read replica atau strategi database scaling apabila beban aplikasi sudah membenarkannya.

Redis atau sistem caching lainnya bukan bagian dari primary database pada tahap ini. Teknologi tersebut akan dievaluasi di bagian Infrastructure & Deployment atau Supporting Tools.

## 5.14. Deferred Technologies & Database Decisions

Teknologi dan pendekatan berikut belum menjadi bagian dari stack utama TORQMETRA.

| Technology / Approach | Status | Reason |
|---|---|---|
| PostgreSQL 19.x | Deferred for initial baseline | Dievaluasi kembali setelah pengujian kompatibilitas |
| MongoDB | Not selected as primary DB | Kebutuhan utama lebih sesuai dengan relational database |
| Prisma ORM | Alternative | Drizzle dipilih untuk pendekatan SQL-like dan TypeScript |
| TypeORM | Not selected | Tidak diperlukan karena ORM utama sudah dipilih |
| Redis | Deferred | Dievaluasi jika caching atau kebutuhan tertentu muncul |
| Dedicated Search Engine | Deferred | Evaluasi setelah kebutuhan pencarian katalog berkembang |
| Dedicated Vector Database | Deferred | Dievaluasi berdasarkan kebutuhan AI dan semantic search |
| Multiple Primary Databases | Not recommended initially | Menghindari kompleksitas pengelolaan data sejak awal |

## 5.15. Final Database & ORM Stack

Berikut keputusan utama teknologi database dan ORM TORQMETRA:

| Category | Selected Technology |
|---|---|
| Primary Database | PostgreSQL 18.x |
| ORM | Drizzle ORM 0.45.x |
| Database Driver | node-postgres (`pg`) |
| Connection Management | `pg.Pool` |
| Database Migrations | Drizzle Kit |
| Data Modeling | Relational Data Modeling |
| Flexible Data | PostgreSQL JSONB, selectively |
| Database Architecture | Single Primary Relational Database |
| File Storage | External Object Storage (provider TBD) |

### Final Decision

TORQMETRA menggunakan PostgreSQL sebagai database relasional utama untuk mengelola katalog kendaraan, spesifikasi teknis, akun pengguna, Personal Garage, aktivitas simulator, dan seluruh data aplikasi lainnya.

Drizzle ORM digunakan sebagai penghubung antara backend NestJS dan PostgreSQL dengan pendekatan TypeScript-first dan SQL-like query builder.

Sistem database dirancang menggunakan relasi yang terstruktur, integritas data, serta penggunaan JSONB secara selektif untuk kebutuhan atribut tambahan.

Database menjadi sumber data utama aplikasi, sedangkan file media berukuran besar dikelola secara terpisah melalui object storage.

### Official References

- [PostgreSQL — Official Website](https://www.postgresql.org/)
- [PostgreSQL — Versioning Policy](https://www.postgresql.org/support/versioning/)
- [PostgreSQL — Official Documentation](https://www.postgresql.org/docs/current/)
- [PostgreSQL — JSON Types](https://www.postgresql.org/docs/current/datatype-json.html)
- [Drizzle ORM — Official Documentation](https://orm.drizzle.team/docs/overview)
- [Drizzle ORM — PostgreSQL](https://orm.drizzle.team/docs/get-started/postgresql-new)
- [Drizzle ORM — Migrations](https://orm.drizzle.team/docs/migrations)
- [Drizzle ORM — Latest Releases](https://orm.drizzle.team/docs/latest-releases)
- [NestJS — Database Integration](https://docs.nestjs.com/techniques/database)
- [NestJS — Drizzle Integration](https://docs.nestjs.com/data/drizzle)
- [node-postgres — Official Documentation](https://node-postgres.com/)

# 06. API & Integration

**Status:** Draft for Review

## 6.1. API & Integration Overview

API (Application Programming Interface) merupakan mekanisme komunikasi antara frontend, backend, dan layanan eksternal yang digunakan oleh TORQMETRA.

API menjadi penghubung agar setiap bagian aplikasi dapat bertukar data dan menjalankan fungsi tanpa harus mengetahui detail implementasi internal masing-masing komponen.

TORQMETRA menggunakan pendekatan **RESTful API** sebagai standar komunikasi utama dengan format pertukaran data JSON.

Teknologi utama yang dipilih:

| Component | Technology | Responsibility |
|---|---|---|
| API Architecture | RESTful API | Standar komunikasi aplikasi |
| Communication Protocol | HTTP/HTTPS | Mengirim dan menerima request serta response |
| Data Exchange Format | JSON | Format pertukaran data |
| API Versioning | URI Versioning | Mengelola versi endpoint |
| API Documentation | OpenAPI + Swagger | Dokumentasi dan kontrak API |
| Request Validation | Zod + NestJS StandardSchemaValidationPipe | Validasi input API |
| HTTP Client | `@nestjs/http-client` | Menghubungkan backend dengan layanan eksternal |
| Real-time Communication | SSE / WebSocket selectively | Komunikasi dan pembaruan data real-time |
| API Security | HTTPS, authentication, authorization, CORS, rate limiting | Melindungi komunikasi API |

**Prinsip utama:** API harus memiliki kontrak yang jelas, konsisten, terdokumentasi, dan aman. Frontend maupun layanan eksternal tidak boleh bergantung pada detail internal database atau struktur kode backend.

## 6.2. RESTful API — Primary API Architecture

TORQMETRA menggunakan RESTful API sebagai pendekatan utama komunikasi antara frontend dan backend.

REST (Representational State Transfer) merupakan pendekatan arsitektur komunikasi yang menggunakan standar HTTP untuk mengakses dan mengelola resource.

REST dipilih karena:

- Memiliki standar komunikasi yang umum digunakan dalam pengembangan aplikasi web.
- Mendukung berbagai jenis client, tidak hanya frontend Next.js.
- Memisahkan frontend dan backend sehingga keduanya dapat dikembangkan secara independen.
- Mendukung integrasi dengan layanan eksternal.
- Memiliki mekanisme HTTP method dan status code yang terstandardisasi.
- Mudah didokumentasikan menggunakan OpenAPI.
- Cocok untuk kebutuhan CRUD, pencarian, filtering, dan pengelolaan data kendaraan TORQMETRA.

### Perbandingan API Architecture

| Technology | Characteristics | Decision |
|---|---|---|
| REST API | Menggunakan HTTP method, resource endpoint, dan response terstruktur | **Selected** |
| GraphQL | Memungkinkan client menentukan data yang ingin diambil melalui query | Alternative |
| tRPC | Menyediakan komunikasi yang sangat terintegrasi dengan TypeScript | Deferred |
| gRPC | Menggunakan komunikasi berbasis RPC dan Protobuf, cocok untuk kebutuhan service-to-service tertentu | Deferred |

### Mengapa tidak menggunakan GraphQL?

GraphQL berguna ketika aplikasi memiliki kebutuhan pengambilan data yang sangat fleksibel dan hubungan data yang kompleks dari perspektif client.

Namun, kebutuhan utama TORQMETRA masih dapat ditangani dengan REST API.

Endpoint dapat dirancang secara terstruktur untuk mengambil data kendaraan, spesifikasi, perbandingan, dan informasi lainnya tanpa memperkenalkan kompleksitas schema, resolver, dan query management GraphQL sejak awal.

GraphQL dapat dievaluasi kembali apabila kebutuhan frontend berkembang menjadi sangat kompleks.

### Mengapa tidak menggunakan tRPC?

tRPC memberikan pengalaman pengembangan TypeScript yang terintegrasi antara client dan server.

Namun, TORQMETRA ingin mempertahankan API contract yang dapat dikonsumsi oleh berbagai client dan layanan eksternal tanpa harus bergantung pada ekosistem TypeScript tertentu.

REST lebih sesuai dengan tujuan tersebut.

## 6.3. API Communication Flow

Frontend Next.js dan backend NestJS berkomunikasi melalui HTTP/HTTPS.

Alur komunikasi secara umum:

1. Pengguna melakukan interaksi pada frontend TORQMETRA.
2. Frontend membuat HTTP request menuju backend API.
3. Backend menerima request melalui controller.
4. Backend melakukan autentikasi, otorisasi, dan validasi data.
5. Application Service menjalankan business logic.
6. Backend mengakses database atau layanan eksternal apabila diperlukan.
7. Backend mengembalikan response sesuai kontrak API.
8. Frontend mengolah dan menampilkan hasilnya kepada pengguna.

### Communication Architecture

```text
User
  |
  v
Next.js Frontend
  |
  | HTTP / HTTPS + JSON
  v
NestJS Backend
  |
  +---- Authentication & Authorization
  |
  +---- Request Validation
  |
  +---- Application Services
  |
  +---- PostgreSQL
  |
  +---- External Services
          |
          +---- AI Provider
          +---- Automotive Data Sources
          +---- Object Storage
          +---- Other Integrations
```

Frontend dapat melakukan request dari browser maupun dari sisi server Next.js sesuai kebutuhan halaman.

Next.js Route Handlers dapat digunakan sebagai Backend-for-Frontend (BFF) apabila dibutuhkan untuk kebutuhan proxy, session handling, atau integrasi yang spesifik dengan frontend.

Namun, Next.js tidak boleh menduplikasi business logic utama yang sudah menjadi tanggung jawab NestJS.

## 6.4. API Base URL & Versioning

TORQMETRA menggunakan **URI Versioning** untuk membedakan versi API.

Format dasar:

```text
/api/v1/
```

Contoh endpoint:

```text
/api/v1/vehicles
/api/v1/users
/api/v1/garage
/api/v1/comparisons
/api/v1/ai
/api/v1/simulator
```

Dengan adanya versioning, perubahan API yang berpotensi merusak kompatibilitas client dapat diperkenalkan melalui versi baru.

Contoh:

```text
/api/v1/vehicles
/api/v2/vehicles
```

### Versioning Principles

- Versi pertama menggunakan `/api/v1`.
- Perubahan yang tidak merusak kompatibilitas tidak harus membuat versi API baru.
- Perubahan breaking changes harus memiliki strategi migrasi.
- Versi lama tidak boleh dihapus secara tiba-tiba jika masih digunakan oleh client.
- Setiap versi harus memiliki dokumentasi dan pengujian yang sesuai.
- Endpoint yang tidak lagi didukung harus memiliki jadwal deprecation yang jelas.

NestJS menyediakan beberapa mekanisme versioning, seperti URI, Header, Media Type, dan Custom Versioning. URI Versioning dipilih karena mudah dikenali, dipahami, dan digunakan oleh berbagai client.

## 6.5. HTTP Methods & Status Codes

TORQMETRA menggunakan HTTP methods sesuai fungsi masing-masing operasi.

### HTTP Methods

| Method | Function | Example |
|---|---|---|
| GET | Mengambil data | Mengambil detail kendaraan |
| POST | Membuat resource atau menjalankan operasi | Menambahkan kendaraan ke garasi |
| PUT | Mengganti representasi resource secara keseluruhan | Memperbarui seluruh konfigurasi tertentu |
| PATCH | Memperbarui sebagian data | Mengubah informasi profil |
| DELETE | Menghapus resource | Menghapus kendaraan dari garasi |

Penggunaan HTTP methods harus konsisten dengan semantik HTTP.

Contohnya, GET tidak boleh digunakan untuk menjalankan operasi yang mengubah data.

Operasi yang dapat diulang dengan aman perlu dirancang dengan memperhatikan sifat idempotency. PUT dan DELETE secara semantik bersifat idempotent, sedangkan POST tidak otomatis memiliki sifat tersebut.

### HTTP Status Codes

| Status Code | Meaning | Example |
|---|---|---|
| 200 | OK | Permintaan berhasil |
| 201 | Created | Resource berhasil dibuat |
| 202 | Accepted | Proses diterima dan berjalan secara asynchronous |
| 204 | No Content | Operasi berhasil tanpa response body |
| 400 | Bad Request | Request tidak valid |
| 401 | Unauthorized | Pengguna belum terautentikasi atau kredensial tidak valid |
| 403 | Forbidden | Pengguna tidak memiliki hak akses |
| 404 | Not Found | Resource tidak ditemukan |
| 409 | Conflict | Terjadi konflik data |
| 422 | Unprocessable Content | Data tidak dapat diproses berdasarkan aturan aplikasi |
| 429 | Too Many Requests | Request melewati batas yang diizinkan |
| 500 | Internal Server Error | Terjadi kesalahan internal server |
| 502 / 503 | Bad Gateway / Service Unavailable | Gangguan komunikasi atau layanan tidak tersedia |

Backend harus mengembalikan status code yang sesuai, bukan selalu menggunakan status 200 untuk seluruh kondisi.

## 6.6. Request & Response Data Format

TORQMETRA menggunakan **JSON** sebagai format utama pertukaran data API.

JSON dipilih karena mudah digunakan oleh JavaScript dan TypeScript serta didukung oleh berbagai bahasa pemrograman dan layanan eksternal.

### Request Example

Contoh request untuk menambahkan kendaraan ke Personal Garage:

```json
{
  "vehicleId": "vehicle-001",
  "nickname": "My Daily Car"
}
```

### Successful Response Example

Response berhasil menggunakan struktur yang konsisten:

```json
{
  "data": {
    "id": "garage-001",
    "vehicleId": "vehicle-001",
    "nickname": "My Daily Car"
  },
  "meta": {
    "timestamp": "2026-12-15T10:30:00Z",
    "requestId": "req-123456"
  }
}
```

Field `meta` dapat digunakan untuk informasi tambahan yang relevan. Tidak semua response harus memiliki metadata apabila tidak dibutuhkan.

### Response Principles

- Memisahkan informasi data utama dengan metadata tambahan.
- Menggunakan nama property yang konsisten.
- Menggunakan format tanggal dan waktu ISO 8601 dalam UTC.
- Tidak mengirim seluruh struktur database kepada frontend.
- Tidak menampilkan data sensitif yang tidak diperlukan.
- Menggunakan tipe data yang sesuai.
- Menjaga struktur response agar konsisten antarendpoint.

Response API harus menggunakan DTO atau response model yang dirancang untuk kebutuhan client, bukan langsung mengembalikan object database.

## 6.7. API Error Handling

TORQMETRA menggunakan standar **RFC 9457 — Problem Details for HTTP APIs** sebagai dasar format error response.

Standar ini menyediakan format error yang dapat dipahami oleh client dan sistem secara konsisten.

Contoh error response:

```json
{
  "type": "https://torqmetra.example/problems/validation-error",
  "title": "Validation Error",
  "status": 400,
  "detail": "The submitted vehicle data is invalid.",
  "instance": "/api/v1/vehicles",
  "code": "VALIDATION_ERROR",
  "requestId": "req-123456"
}
```

Field tambahan seperti `code` dan `requestId` dapat ditambahkan untuk membantu frontend mengidentifikasi jenis kesalahan dan tim pengembang melakukan penelusuran.

### Error Handling Principles

- Menggunakan HTTP status code yang sesuai.
- Memiliki error code yang konsisten dan mudah dikenali.
- Tidak mengirim stack trace ke client.
- Tidak mengungkapkan kredensial, query sensitif, maupun struktur internal server.
- Memisahkan error validasi, autentikasi, otorisasi, dan server.
- Menyediakan informasi yang cukup bagi frontend untuk menampilkan pesan yang sesuai.
- Mencatat error internal melalui logging backend.

Frontend harus dapat membedakan kesalahan yang berasal dari input pengguna, hak akses, gangguan layanan eksternal, dan kesalahan internal server.

## 6.8. Request Validation & Data Transfer Objects

TORQMETRA menggunakan **Zod** sebagai teknologi validasi schema untuk request API, melalui `StandardSchemaValidationPipe` yang tersedia pada NestJS.

Keputusan ini menyelaraskan pendekatan validasi backend dengan penggunaan Zod pada frontend yang sudah ditentukan dalam Section 03.

### Why Zod?

- Mendukung validasi data secara runtime.
- Mendukung TypeScript type inference.
- Memiliki schema yang dapat digunakan untuk menghasilkan tipe data.
- Mendukung validasi object, array, string, number, dan data kompleks.
- Mengurangi ketergantungan pada beberapa library validasi dengan pendekatan berbeda.
- Memudahkan penyelarasan kontrak request antara frontend dan backend.

### Validation Example

```typescript
import { z } from 'zod';

export const CreateGarageVehicleSchema = z.object({
  vehicleId: z.string().min(1),
  nickname: z.string().max(50).optional()
});

export type CreateGarageVehicleDto =
  z.infer<typeof CreateGarageVehicleSchema>;
```

Schema tersebut dapat digunakan untuk memeriksa apakah data yang dikirim pengguna sesuai dengan ketentuan sebelum diproses lebih lanjut.

### Validation Rules

- Seluruh input dari client harus divalidasi di backend.
- Validasi frontend tidak boleh menjadi satu-satunya mekanisme validasi.
- Request body, query parameter, dan path parameter harus diperiksa sesuai kebutuhannya.
- Data yang tidak dikenal harus ditangani secara eksplisit.
- Validasi format harus disertai pemeriksaan business rules.
- Data yang diterima tidak boleh langsung dianggap aman hanya karena memiliki TypeScript type.
- Data Transfer Objects harus dipisahkan dari database schema.

Schema API dapat dibagikan antara frontend dan backend apabila struktur serta aturan penggunaannya memang sama. Namun, schema form frontend, API contract, dan database model tidak harus selalu identik.

## 6.9. API Documentation — OpenAPI & Swagger

TORQMETRA menggunakan **OpenAPI Specification** sebagai standar dokumentasi kontrak REST API.

Untuk menghasilkan dokumentasi tersebut, backend menggunakan:

- `@nestjs/swagger`
- Swagger UI
- OpenAPI Specification

OpenAPI memungkinkan struktur endpoint, parameter, request body, response, serta authentication scheme dijelaskan secara terstandardisasi.

Swagger UI digunakan untuk menampilkan dokumentasi API dalam bentuk antarmuka yang dapat dibaca dan diuji oleh developer.

### Documentation Example

Contoh dokumentasi endpoint:

```text
GET /api/v1/vehicles/{id}

Description:
Retrieve detailed information about a vehicle.

Parameters:
- id: Vehicle identifier

Responses:
- 200: Vehicle information retrieved
- 404: Vehicle not found
- 500: Internal server error
```

### Documentation Rules

- Setiap endpoint harus memiliki deskripsi.
- Request parameter dan request body harus didokumentasikan.
- Response sukses dan error harus dijelaskan.
- Authentication requirement harus dicantumkan.
- Contoh request dan response harus sesuai dengan implementasi.
- Dokumentasi harus diperbarui ketika API mengalami perubahan.
- API documentation harus konsisten dengan kontrak yang benar-benar digunakan backend.

Dokumentasi API dapat digunakan untuk membantu developer memahami integrasi tanpa harus membaca seluruh source code backend.

**Security Note:** Swagger UI dan file OpenAPI internal tidak boleh secara otomatis terbuka untuk publik di lingkungan produksi apabila mengungkapkan endpoint administratif atau informasi internal. Aksesnya perlu dibatasi sesuai kebijakan TORQMETRA.

## 6.10. API Pagination, Filtering & Sorting

Katalog TORQMETRA akan memiliki banyak data kendaraan dari berbagai negara, merek, model, generasi, dan varian.

Untuk itu, API harus mendukung pagination, filtering, dan sorting.

### Pagination

Pagination digunakan untuk membagi hasil query menjadi beberapa bagian agar backend tidak harus mengirim seluruh data sekaligus.

Contoh:

```text
GET /api/v1/vehicles?page=1&limit=20
```

Contoh response:

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "totalItems": 500,
    "totalPages": 25
  }
}
```

Pagination berbasis page dan limit dapat digunakan untuk halaman katalog dan pengelolaan data administratif.

Untuk daftar aktivitas berjumlah besar atau data yang terus berubah, cursor-based pagination dapat digunakan apabila memberikan hasil dan performa yang lebih baik.

### Filtering

Contoh:

```text
GET /api/v1/vehicles?brand=Toyota&year=2026&type=SUV
```

Filtering dapat dilakukan berdasarkan:

- Brand.
- Model.
- Model year.
- Vehicle type.
- Engine type.
- Transmission.
- Drivetrain.
- Fuel type.
- Market atau country.

### Sorting

Contoh:

```text
GET /api/v1/vehicles?sortBy=releaseYear&order=desc
```

Parameter sorting harus menggunakan daftar field yang diizinkan backend. Jangan langsung menggunakan nama kolom database dari input pengguna.

### Search

API harus menyediakan pencarian berdasarkan kebutuhan fitur, misalnya:

- Nama brand.
- Nama model.
- Nama kendaraan.
- Kategori kendaraan.
- Spesifikasi tertentu.

Teknologi pencarian khusus belum ditentukan dalam bagian ini. Implementasi awal dapat memanfaatkan kemampuan PostgreSQL, kemudian dievaluasi berdasarkan performa dan kebutuhan pencarian.

## 6.11. Authentication & Authorization Integration

API harus menerapkan autentikasi dan otorisasi pada seluruh endpoint yang membutuhkan perlindungan.

Authentication memastikan identitas pengguna, sedangkan authorization menentukan tindakan dan data yang boleh diakses pengguna tersebut.

### Authentication

TORQMETRA menggunakan konsep token-based authentication untuk komunikasi API yang membutuhkan autentikasi.

Format standar pengiriman access token:

```http
Authorization: Bearer <access-token>
```

Token harus memiliki masa berlaku dan mekanisme pembaruan yang aman.

Untuk lingkungan browser, token sensitif tidak boleh disimpan sembarangan pada localStorage. Mekanisme penyimpanan, refresh token, cookie Secure, HttpOnly, SameSite, serta perlindungan CSRF perlu ditentukan dan diuji dalam implementasi authentication.

### Authorization

Hak akses dikelola oleh backend melalui role dan permission.

Contoh role:

| Role | Access |
|---|---|
| Guest | Mengakses fitur dan data publik |
| User | Mengelola profil, Personal Garage, dan aktivitas pribadi |
| Admin | Mengelola data, pengguna, konten, dan administrasi |

Contoh:

- User hanya dapat melihat dan mengubah kendaraan yang dimiliki dalam Personal Garage miliknya.
- User tidak boleh mengakses data administratif.
- Admin dapat melakukan tindakan administratif sesuai permission.
- Endpoint sensitif harus melakukan pemeriksaan hak akses meskipun frontend sudah menyembunyikan fitur tersebut.

Pemeriksaan authorization harus dilakukan pada tingkat fungsi, resource, dan property sesuai kebutuhan. Mengetahui ID suatu resource tidak berarti pengguna otomatis berhak mengaksesnya.

## 6.12. Third-Party API Integration

TORQMETRA akan terhubung dengan beberapa layanan eksternal.

Untuk menjaga agar backend tidak terikat langsung dengan satu penyedia layanan, integrasi menggunakan pendekatan modular dan provider abstraction.

### External Integration Categories

| Integration | Purpose | Status |
|---|---|---|
| AI Provider API | Memproses permintaan AI Assistant | Required; provider dibahas pada Section 07 |
| Automotive Data Sources | Mendapatkan dan memperkaya informasi kendaraan | Required; provider dievaluasi berdasarkan kredibilitas dan lisensi data |
| Object Storage API | Mengelola gambar dan file media | Required; provider dibahas pada Section 10 |
| Authentication Provider | Mendukung OAuth atau external identity provider jika diperlukan | Optional |
| Mapping / Geographic API | Mendukung fitur peta dan eksplorasi lokasi otomotif apabila diperlukan | Optional |
| Analytics Integration | Mengumpulkan data penggunaan dan insight aplikasi | Evaluated later |

### Integration Principles

- Integrasi eksternal harus dilakukan melalui backend atau mekanisme server-side yang aman.
- API key dan credential tidak boleh ditempatkan pada source code frontend.
- Setiap integrasi harus mempunyai konfigurasi sendiri.
- Response eksternal harus divalidasi sebelum diproses.
- Backend harus menangani timeout, error, dan layanan eksternal yang tidak tersedia.
- Penggunaan layanan eksternal harus memperhatikan rate limit dan ketentuan penggunaannya.
- Integrasi harus menggunakan abstraction agar provider dapat diganti tanpa mengubah seluruh business logic.
- Hindari membuat ketergantungan berlebihan terhadap satu penyedia eksternal.

## 6.13. External HTTP Client — NestJS HTTP Client

Untuk mengirim request dari backend kepada layanan eksternal, TORQMETRA menggunakan **`@nestjs/http-client`**.

Paket ini merupakan HTTP client resmi dalam ekosistem NestJS yang menggunakan native Fetch API Node.js.

Fitur yang disediakan meliputi:

- Base URL.
- Default headers.
- JSON request dan response.
- Query dan path parameters.
- Typed responses.
- Timeout.
- Retry.
- Interceptors.
- Named clients.

Alasan pemilihan:

- Terintegrasi dengan sistem dependency injection NestJS.
- Menggunakan native Fetch API.
- Tidak memerlukan Axios sebagai dependency utama.
- Menyediakan pengaturan HTTP client yang dapat disesuaikan untuk setiap penyedia layanan.
- Mendukung pengelolaan komunikasi eksternal secara terstruktur.

### External Request Rules

1. Setiap integrasi harus memiliki timeout.
2. Retry hanya dilakukan ketika operasi dan kondisi kegagalan memungkinkan.
3. Jangan melakukan retry otomatis terhadap operasi non-idempotent tanpa mekanisme pencegahan duplikasi.
4. Error eksternal harus ditangani tanpa membocorkan detail sensitif.
5. Log integrasi tidak boleh mencatat API key, access token, atau informasi rahasia.
6. Endpoint eksternal yang dapat diakses harus dibatasi dan divalidasi untuk menghindari penyalahgunaan SSRF.
7. Setiap provider harus dapat dimonitor secara terpisah.

Untuk penggunaan HTTP client lama berbasis Axios melalui `@nestjs/axios`, migrasi atau pemakaiannya hanya dipertimbangkan apabila ada kebutuhan kompatibilitas tertentu.

## 6.14. Asynchronous API & Background Integration

Beberapa fitur TORQMETRA membutuhkan proses yang tidak selalu dapat diselesaikan dalam satu HTTP request.

Contoh:

- AI image analysis.
- Pemrosesan gambar kendaraan.
- Import data katalog dalam jumlah besar.
- Sinkronisasi data dari sumber eksternal.
- Proses analitik atau laporan.
- Pemrosesan hasil simulator yang membutuhkan pekerjaan tambahan.

Untuk proses tersebut, API dapat menggunakan pendekatan asynchronous.

### Example Workflow

```text
Frontend
   |
   v
POST /api/v1/ai/analysis
   |
   v
NestJS Backend
   |
   v
Create Analysis Request
   |
   v
Background Processing
   |
   v
AI Provider / Worker
   |
   v
Store Result
   |
   v
Frontend Retrieves Result
```

Backend dapat mengembalikan status `202 Accepted` ketika pekerjaan sudah diterima tetapi belum selesai.

Frontend kemudian dapat memeriksa status pekerjaan melalui endpoint yang disediakan.

Untuk operasi penting yang mungkin dikirim ulang akibat gangguan jaringan, gunakan idempotency mechanism sesuai kebutuhan agar tidak menghasilkan pekerjaan ganda.

Teknologi queue, worker, dan message broker belum ditentukan pada bagian ini karena pemilihan infrastrukturnya dibahas lebih lanjut.

## 6.15. Real-Time Communication

Tidak semua fitur TORQMETRA membutuhkan komunikasi real-time.

REST API tetap menjadi transport utama. Teknologi tambahan hanya digunakan ketika kebutuhan interaksi memang membenarkannya.

### Server-Sent Events (SSE)

SSE digunakan untuk komunikasi satu arah dari server menuju client melalui koneksi HTTP.

SSE dapat dipertimbangkan untuk:

- Streaming hasil teks AI Assistant.
- Status pemrosesan AI.
- Progress pekerjaan background.
- Notifikasi atau pembaruan informasi dari server.

SSE cocok ketika client hanya perlu menerima pembaruan dari server dan tidak harus mengirim pesan dua arah melalui koneksi yang sama.

### WebSocket

WebSocket memungkinkan komunikasi dua arah melalui koneksi yang tetap terbuka.

Teknologi ini dapat dipertimbangkan apabila TORQMETRA mengembangkan kebutuhan seperti:

- Multiplayer racing simulation.
- Sinkronisasi kondisi balapan.
- Komunikasi antarpartisipan.
- Update posisi atau status balapan secara real-time.
- Live interaction yang membutuhkan komunikasi dua arah dan latensi rendah.

NestJS menyediakan WebSocket Gateway dan mendukung integrasi dengan Socket.IO maupun `ws`.

### Real-Time Technology Decision

| Technology | Function | Decision |
|---|---|---|
| REST API | Komunikasi request-response utama | **Selected** |
| SSE | Streaming dan pembaruan satu arah dari server | Selectively used |
| WebSocket | Komunikasi dua arah real-time | Deferred until required |
| Polling | Memeriksa status proses secara berkala | Acceptable for simple status updates |
| MQTT / Kafka / Other Messaging | Komunikasi dan event processing khusus | Deferred |

**Catatan:** Fitur racing simulator belum otomatis berarti harus menggunakan WebSocket. Kebutuhan multiplayer, sinkronisasi, serta model eksekusi simulator harus dipastikan terlebih dahulu. Apabila kebutuhan komunikasi dua arah sudah jelas, Socket.IO dapat dievaluasi sebagai pilihan awal karena mendukung event, room, dan mekanisme koneksi tambahan.

## 6.16. Webhook Integration

Webhook dapat digunakan untuk menerima pemberitahuan atau event dari layanan eksternal tanpa harus terus-menerus melakukan polling.

Contoh penggunaannya:

- Pemberitahuan penyelesaian proses dari provider eksternal.
- Notifikasi perubahan status pekerjaan.
- Pemberitahuan status layanan tertentu.
- Integrasi dengan sistem pihak ketiga yang mendukung webhook.

### Webhook Security Rules

- Memverifikasi signature dari penyedia layanan.
- Memeriksa timestamp dan mencegah replay attack.
- Memvalidasi struktur payload.
- Membatasi endpoint webhook sesuai kebutuhan.
- Menggunakan mekanisme idempotency untuk mencegah pemrosesan event duplikat.
- Tidak mempercayai payload hanya karena berasal dari URL webhook yang dikenal.
- Menyimpan log event yang relevan tanpa mengekspos data sensitif.

Webhook diproses melalui backend dan harus mengikuti aturan keamanan yang sama dengan endpoint API lainnya.

## 6.17. API Security Principles

Keamanan API menjadi salah satu fondasi penting TORQMETRA.

API dapat menjadi pintu masuk menuju data kendaraan, informasi akun, serta fungsi administratif dan layanan internal.

Standar keamanan yang diterapkan:

1. **HTTPS:** Semua komunikasi API di lingkungan produksi harus menggunakan HTTPS.
2. **Authentication:** Memeriksa identitas pengguna sebelum mengakses endpoint yang dilindungi.
3. **Authorization:** Memeriksa role, permission, kepemilikan resource, dan akses property.
4. **Input Validation:** Memvalidasi seluruh input menggunakan schema.
5. **Rate Limiting:** Membatasi jumlah request dalam periode tertentu.
6. **CORS:** Mengizinkan origin frontend yang telah ditentukan.
7. **CSRF Protection:** Melindungi endpoint yang menggunakan mekanisme autentikasi berbasis cookie.
8. **Secure Error Handling:** Tidak mengekspos stack trace dan informasi internal.
9. **Secret Protection:** Menyimpan token serta API key di lingkungan server yang aman.
10. **Request Logging:** Mencatat informasi request penting tanpa menyimpan credential atau data sensitif.
11. **Payload Limitation:** Membatasi ukuran request, file, dan parameter tertentu.
12. **External API Validation:** Tidak mempercayai seluruh response dari layanan eksternal.

### CORS Configuration

CORS digunakan untuk mengatur origin yang boleh melakukan komunikasi melalui browser.

TORQMETRA harus menggunakan daftar origin frontend yang diizinkan, terutama pada lingkungan produksi.

Jangan menggunakan konfigurasi wildcard secara sembarangan, khususnya ketika request melibatkan credential.

### Rate Limiting

Rate limiting diterapkan berdasarkan risiko dan jenis endpoint.

Contohnya:

- Login dan registrasi.
- AI Assistant.
- Upload gambar.
- Endpoint pencarian.
- Endpoint administratif.
- Endpoint publik yang berpotensi menerima request berlebihan.

Batas request harus disesuaikan berdasarkan kebutuhan fitur dan perilaku pengguna, bukan menggunakan satu angka yang sama untuk seluruh endpoint.

Untuk implementasi awal, NestJS menyediakan integrasi melalui `@nestjs/throttler`.

### Security Reference

Implementasi keamanan API harus memperhatikan OWASP API Security Top 10, terutama:

- Broken Object Level Authorization.
- Broken Authentication.
- Broken Object Property Level Authorization.
- Unrestricted Resource Consumption.
- Broken Function Level Authorization.
- Server Side Request Forgery.
- Unsafe Consumption of APIs.

API tidak cukup hanya memiliki authentication. Setiap operasi juga harus memeriksa apakah pengguna berhak mengakses resource dan melakukan tindakan yang diminta.

## 6.18. API Reliability & Testing

API TORQMETRA harus dapat diuji dan dipantau agar perubahan backend tidak merusak fungsi frontend maupun integrasi eksternal.

Prinsip yang diterapkan:

- Unit testing untuk business logic.
- Integration testing untuk komunikasi antarmodul dan database.
- End-to-end testing untuk alur request dan response.
- Contract testing untuk memastikan kesesuaian antara implementasi dan kontrak API.
- Pengujian autentikasi dan otorisasi.
- Pengujian validasi request.
- Pengujian penanganan error.
- Pengujian batas request dan rate limiting.
- Pengujian timeout dan kegagalan layanan eksternal.

Setiap API yang digunakan frontend harus mempunyai perilaku yang dapat diprediksi, termasuk saat request gagal atau layanan eksternal tidak tersedia.

Tools testing dan monitoring yang lebih spesifik akan ditentukan pada bagian Supporting Tools serta Infrastructure & Deployment.

## 6.19. Deferred Technologies & API Decisions

Teknologi dan pendekatan berikut belum menjadi bagian dari stack utama.

| Technology / Approach | Status | Reason |
|---|---|---|
| REST API | Selected | Standar komunikasi utama |
| GraphQL | Deferred | Belum ada kebutuhan query fleksibel yang membenarkan kompleksitas tambahannya |
| tRPC | Not selected | Tidak menjadi standar utama komunikasi lintas client |
| gRPC | Deferred | Belum ada kebutuhan service-to-service khusus |
| WebSocket | Deferred until required | Bergantung pada kebutuhan real-time simulator |
| SSE | Selectively used | Untuk streaming dan update server-to-client |
| MQTT / Kafka | Deferred | Belum diperlukan pada tahap awal |
| Multiple API Gateways | Not recommended initially | Menambah kompleksitas yang belum dibutuhkan |
| Multiple External API Providers | Evaluated per integration | Dipilih berdasarkan kebutuhan dan kualitas layanan |

## 6.20. Final API & Integration Stack

Berikut keputusan utama API dan integrasi TORQMETRA:

| Category | Selected Technology |
|---|---|
| API Architecture | RESTful API |
| Communication Protocol | HTTP / HTTPS |
| Data Exchange | JSON |
| API Versioning | URI Versioning (`/api/v1`) |
| API Documentation | OpenAPI + Swagger |
| API Framework Integration | NestJS Controllers, Providers, Pipes, Guards, Interceptors |
| Request Validation | Zod + StandardSchemaValidationPipe |
| Success Response | Consistent JSON Response Structure |
| Error Response | RFC 9457 Problem Details |
| External HTTP Client | `@nestjs/http-client` |
| Authentication Transport | Bearer Access Token; secure refresh mechanism to be finalized |
| Real-Time Communication | SSE selectively; WebSocket when required |
| Webhook | Verified and validated webhook integration |
| API Security | HTTPS, CORS, authorization, validation, rate limiting, and CSRF protection where applicable |

### Final Decision

TORQMETRA menggunakan RESTful API berbasis HTTP/HTTPS dengan JSON sebagai standar komunikasi utama antara frontend Next.js dan backend NestJS.

API menggunakan URI Versioning, dokumentasi OpenAPI, serta validasi request berbasis Zod. Format error mengikuti RFC 9457 agar komunikasi antara client dan server konsisten.

Integrasi layanan eksternal dikelola melalui `@nestjs/http-client` dan struktur provider yang modular. Koneksi real-time menggunakan SSE atau WebSocket secara selektif sesuai kebutuhan fitur, bukan sebagai pengganti REST API.

Keamanan API harus mencakup autentikasi, otorisasi, validasi input, pembatasan request, pengelolaan credential, dan pemeriksaan terhadap seluruh integrasi eksternal.

Dengan keputusan ini, TORQMETRA memiliki fondasi API yang terstruktur, terdokumentasi, dan dapat dikembangkan untuk mendukung fitur katalog kendaraan, Personal Garage, AI Assistant, simulator, serta kebutuhan integrasi di masa depan.

### Official References

- [NestJS — Official Documentation](https://docs.nestjs.com/)
- [NestJS — HTTP Client](https://docs.nestjs.com/application/http-client)
- [NestJS — Validation](https://docs.nestjs.com/application/validation)
- [NestJS — OpenAPI / Swagger](https://docs.nestjs.com/openapi/introduction)
- [NestJS — Versioning](https://docs.nestjs.com/http/versioning)
- [NestJS — CORS](https://docs.nestjs.com/security/cors)
- [NestJS — Rate Limiting](https://docs.nestjs.com/security/rate-limiting)
- [NestJS — Server-Sent Events](https://docs.nestjs.com/techniques/server-sent-events)
- [NestJS — WebSocket Gateways](https://docs.nestjs.com/websockets/gateways)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 9457 — Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html)
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) 

# 06. API & Integration

**Status:** Draft for Review

## 6.1. API & Integration Overview

API (Application Programming Interface) merupakan mekanisme komunikasi antara frontend, backend, dan layanan eksternal yang digunakan oleh TORQMETRA.

API menjadi penghubung agar setiap bagian aplikasi dapat bertukar data dan menjalankan fungsi tanpa harus mengetahui detail implementasi internal masing-masing komponen.

TORQMETRA menggunakan pendekatan **RESTful API** sebagai standar komunikasi utama dengan format pertukaran data JSON.

Teknologi utama yang dipilih:

| Component | Technology | Responsibility |
|---|---|---|
| API Architecture | RESTful API | Standar komunikasi aplikasi |
| Communication Protocol | HTTP/HTTPS | Mengirim dan menerima request serta response |
| Data Exchange Format | JSON | Format pertukaran data |
| API Versioning | URI Versioning | Mengelola versi endpoint |
| API Documentation | OpenAPI + Swagger | Dokumentasi dan kontrak API |
| Request Validation | Zod + NestJS StandardSchemaValidationPipe | Validasi input API |
| HTTP Client | `@nestjs/http-client` | Menghubungkan backend dengan layanan eksternal |
| Real-time Communication | SSE / WebSocket selectively | Komunikasi dan pembaruan data real-time |
| API Security | HTTPS, authentication, authorization, CORS, rate limiting | Melindungi komunikasi API |

**Prinsip utama:** API harus memiliki kontrak yang jelas, konsisten, terdokumentasi, dan aman. Frontend maupun layanan eksternal tidak boleh bergantung pada detail internal database atau struktur kode backend.

## 6.2. RESTful API — Primary API Architecture

TORQMETRA menggunakan RESTful API sebagai pendekatan utama komunikasi antara frontend dan backend.

REST (Representational State Transfer) merupakan pendekatan arsitektur komunikasi yang menggunakan standar HTTP untuk mengakses dan mengelola resource.

REST dipilih karena:

- Memiliki standar komunikasi yang umum digunakan dalam pengembangan aplikasi web.
- Mendukung berbagai jenis client, tidak hanya frontend Next.js.
- Memisahkan frontend dan backend sehingga keduanya dapat dikembangkan secara independen.
- Mendukung integrasi dengan layanan eksternal.
- Memiliki mekanisme HTTP method dan status code yang terstandardisasi.
- Mudah didokumentasikan menggunakan OpenAPI.
- Cocok untuk kebutuhan CRUD, pencarian, filtering, dan pengelolaan data kendaraan TORQMETRA.

### Perbandingan API Architecture

| Technology | Characteristics | Decision |
|---|---|---|
| REST API | Menggunakan HTTP method, resource endpoint, dan response terstruktur | **Selected** |
| GraphQL | Memungkinkan client menentukan data yang ingin diambil melalui query | Alternative |
| tRPC | Menyediakan komunikasi yang sangat terintegrasi dengan TypeScript | Deferred |
| gRPC | Menggunakan komunikasi berbasis RPC dan Protobuf, cocok untuk kebutuhan service-to-service tertentu | Deferred |

### Mengapa tidak menggunakan GraphQL?

GraphQL berguna ketika aplikasi memiliki kebutuhan pengambilan data yang sangat fleksibel dan hubungan data yang kompleks dari perspektif client.

Namun, kebutuhan utama TORQMETRA masih dapat ditangani dengan REST API.

Endpoint dapat dirancang secara terstruktur untuk mengambil data kendaraan, spesifikasi, perbandingan, dan informasi lainnya tanpa memperkenalkan kompleksitas schema, resolver, dan query management GraphQL sejak awal.

GraphQL dapat dievaluasi kembali apabila kebutuhan frontend berkembang menjadi sangat kompleks.

### Mengapa tidak menggunakan tRPC?

tRPC memberikan pengalaman pengembangan TypeScript yang terintegrasi antara client dan server.

Namun, TORQMETRA ingin mempertahankan API contract yang dapat dikonsumsi oleh berbagai client dan layanan eksternal tanpa harus bergantung pada ekosistem TypeScript tertentu.

REST lebih sesuai dengan tujuan tersebut.

## 6.3. API Communication Flow

Frontend Next.js dan backend NestJS berkomunikasi melalui HTTP/HTTPS.

Alur komunikasi secara umum:

1. Pengguna melakukan interaksi pada frontend TORQMETRA.
2. Frontend membuat HTTP request menuju backend API.
3. Backend menerima request melalui controller.
4. Backend melakukan autentikasi, otorisasi, dan validasi data.
5. Application Service menjalankan business logic.
6. Backend mengakses database atau layanan eksternal apabila diperlukan.
7. Backend mengembalikan response sesuai kontrak API.
8. Frontend mengolah dan menampilkan hasilnya kepada pengguna.

### Communication Architecture

```text
User
  |
  v
Next.js Frontend
  |
  | HTTP / HTTPS + JSON
  v
NestJS Backend
  |
  +---- Authentication & Authorization
  |
  +---- Request Validation
  |
  +---- Application Services
  |
  +---- PostgreSQL
  |
  +---- External Services
          |
          +---- AI Provider
          +---- Automotive Data Sources
          +---- Object Storage
          +---- Other Integrations
```

Frontend dapat melakukan request dari browser maupun dari sisi server Next.js sesuai kebutuhan halaman.

Next.js Route Handlers dapat digunakan sebagai Backend-for-Frontend (BFF) apabila dibutuhkan untuk kebutuhan proxy, session handling, atau integrasi yang spesifik dengan frontend.

Namun, Next.js tidak boleh menduplikasi business logic utama yang sudah menjadi tanggung jawab NestJS.

## 6.4. API Base URL & Versioning

TORQMETRA menggunakan **URI Versioning** untuk membedakan versi API.

Format dasar:

```text
/api/v1/
```

Contoh endpoint:

```text
/api/v1/vehicles
/api/v1/users
/api/v1/garage
/api/v1/comparisons
/api/v1/ai
/api/v1/simulator
```

Dengan adanya versioning, perubahan API yang berpotensi merusak kompatibilitas client dapat diperkenalkan melalui versi baru.

Contoh:

```text
/api/v1/vehicles
/api/v2/vehicles
```

### Versioning Principles

- Versi pertama menggunakan `/api/v1`.
- Perubahan yang tidak merusak kompatibilitas tidak harus membuat versi API baru.
- Perubahan breaking changes harus memiliki strategi migrasi.
- Versi lama tidak boleh dihapus secara tiba-tiba jika masih digunakan oleh client.
- Setiap versi harus memiliki dokumentasi dan pengujian yang sesuai.
- Endpoint yang tidak lagi didukung harus memiliki jadwal deprecation yang jelas.

NestJS menyediakan beberapa mekanisme versioning, seperti URI, Header, Media Type, dan Custom Versioning. URI Versioning dipilih karena mudah dikenali, dipahami, dan digunakan oleh berbagai client.

## 6.5. HTTP Methods & Status Codes

TORQMETRA menggunakan HTTP methods sesuai fungsi masing-masing operasi.

### HTTP Methods

| Method | Function | Example |
|---|---|---|
| GET | Mengambil data | Mengambil detail kendaraan |
| POST | Membuat resource atau menjalankan operasi | Menambahkan kendaraan ke garasi |
| PUT | Mengganti representasi resource secara keseluruhan | Memperbarui seluruh konfigurasi tertentu |
| PATCH | Memperbarui sebagian data | Mengubah informasi profil |
| DELETE | Menghapus resource | Menghapus kendaraan dari garasi |

Penggunaan HTTP methods harus konsisten dengan semantik HTTP.

Contohnya, GET tidak boleh digunakan untuk menjalankan operasi yang mengubah data.

Operasi yang dapat diulang dengan aman perlu dirancang dengan memperhatikan sifat idempotency. PUT dan DELETE secara semantik bersifat idempotent, sedangkan POST tidak otomatis memiliki sifat tersebut.

### HTTP Status Codes

| Status Code | Meaning | Example |
|---|---|---|
| 200 | OK | Permintaan berhasil |
| 201 | Created | Resource berhasil dibuat |
| 202 | Accepted | Proses diterima dan berjalan secara asynchronous |
| 204 | No Content | Operasi berhasil tanpa response body |
| 400 | Bad Request | Request tidak valid |
| 401 | Unauthorized | Pengguna belum terautentikasi atau kredensial tidak valid |
| 403 | Forbidden | Pengguna tidak memiliki hak akses |
| 404 | Not Found | Resource tidak ditemukan |
| 409 | Conflict | Terjadi konflik data |
| 422 | Unprocessable Content | Data tidak dapat diproses berdasarkan aturan aplikasi |
| 429 | Too Many Requests | Request melewati batas yang diizinkan |
| 500 | Internal Server Error | Terjadi kesalahan internal server |
| 502 / 503 | Bad Gateway / Service Unavailable | Gangguan komunikasi atau layanan tidak tersedia |

Backend harus mengembalikan status code yang sesuai, bukan selalu menggunakan status 200 untuk seluruh kondisi.

## 6.6. Request & Response Data Format

TORQMETRA menggunakan **JSON** sebagai format utama pertukaran data API.

JSON dipilih karena mudah digunakan oleh JavaScript dan TypeScript serta didukung oleh berbagai bahasa pemrograman dan layanan eksternal.

### Request Example

Contoh request untuk menambahkan kendaraan ke Personal Garage:

```json
{
  "vehicleId": "vehicle-001",
  "nickname": "My Daily Car"
}
```

### Successful Response Example

Response berhasil menggunakan struktur yang konsisten:

```json
{
  "data": {
    "id": "garage-001",
    "vehicleId": "vehicle-001",
    "nickname": "My Daily Car"
  },
  "meta": {
    "timestamp": "2026-12-15T10:30:00Z",
    "requestId": "req-123456"
  }
}
```

Field `meta` dapat digunakan untuk informasi tambahan yang relevan. Tidak semua response harus memiliki metadata apabila tidak dibutuhkan.

### Response Principles

- Memisahkan informasi data utama dengan metadata tambahan.
- Menggunakan nama property yang konsisten.
- Menggunakan format tanggal dan waktu ISO 8601 dalam UTC.
- Tidak mengirim seluruh struktur database kepada frontend.
- Tidak menampilkan data sensitif yang tidak diperlukan.
- Menggunakan tipe data yang sesuai.
- Menjaga struktur response agar konsisten antarendpoint.

Response API harus menggunakan DTO atau response model yang dirancang untuk kebutuhan client, bukan langsung mengembalikan object database.

## 6.7. API Error Handling

TORQMETRA menggunakan standar **RFC 9457 — Problem Details for HTTP APIs** sebagai dasar format error response.

Standar ini menyediakan format error yang dapat dipahami oleh client dan sistem secara konsisten.

Contoh error response:

```json
{
  "type": "https://torqmetra.example/problems/validation-error",
  "title": "Validation Error",
  "status": 400,
  "detail": "The submitted vehicle data is invalid.",
  "instance": "/api/v1/vehicles",
  "code": "VALIDATION_ERROR",
  "requestId": "req-123456"
}
```

Field tambahan seperti `code` dan `requestId` dapat ditambahkan untuk membantu frontend mengidentifikasi jenis kesalahan dan tim pengembang melakukan penelusuran.

### Error Handling Principles

- Menggunakan HTTP status code yang sesuai.
- Memiliki error code yang konsisten dan mudah dikenali.
- Tidak mengirim stack trace ke client.
- Tidak mengungkapkan kredensial, query sensitif, maupun struktur internal server.
- Memisahkan error validasi, autentikasi, otorisasi, dan server.
- Menyediakan informasi yang cukup bagi frontend untuk menampilkan pesan yang sesuai.
- Mencatat error internal melalui logging backend.

Frontend harus dapat membedakan kesalahan yang berasal dari input pengguna, hak akses, gangguan layanan eksternal, dan kesalahan internal server.

## 6.8. Request Validation & Data Transfer Objects

TORQMETRA menggunakan **Zod** sebagai teknologi validasi schema untuk request API, melalui `StandardSchemaValidationPipe` yang tersedia pada NestJS.

Keputusan ini menyelaraskan pendekatan validasi backend dengan penggunaan Zod pada frontend yang sudah ditentukan dalam Section 03.

### Why Zod?

- Mendukung validasi data secara runtime.
- Mendukung TypeScript type inference.
- Memiliki schema yang dapat digunakan untuk menghasilkan tipe data.
- Mendukung validasi object, array, string, number, dan data kompleks.
- Mengurangi ketergantungan pada beberapa library validasi dengan pendekatan berbeda.
- Memudahkan penyelarasan kontrak request antara frontend dan backend.

### Validation Example

```typescript
import { z } from 'zod';

export const CreateGarageVehicleSchema = z.object({
  vehicleId: z.string().min(1),
  nickname: z.string().max(50).optional()
});

export type CreateGarageVehicleDto =
  z.infer<typeof CreateGarageVehicleSchema>;
```

Schema tersebut dapat digunakan untuk memeriksa apakah data yang dikirim pengguna sesuai dengan ketentuan sebelum diproses lebih lanjut.

### Validation Rules

- Seluruh input dari client harus divalidasi di backend.
- Validasi frontend tidak boleh menjadi satu-satunya mekanisme validasi.
- Request body, query parameter, dan path parameter harus diperiksa sesuai kebutuhannya.
- Data yang tidak dikenal harus ditangani secara eksplisit.
- Validasi format harus disertai pemeriksaan business rules.
- Data yang diterima tidak boleh langsung dianggap aman hanya karena memiliki TypeScript type.
- Data Transfer Objects harus dipisahkan dari database schema.

Schema API dapat dibagikan antara frontend dan backend apabila struktur serta aturan penggunaannya memang sama. Namun, schema form frontend, API contract, dan database model tidak harus selalu identik.

## 6.9. API Documentation — OpenAPI & Swagger

TORQMETRA menggunakan **OpenAPI Specification** sebagai standar dokumentasi kontrak REST API.

Untuk menghasilkan dokumentasi tersebut, backend menggunakan:

- `@nestjs/swagger`
- Swagger UI
- OpenAPI Specification

OpenAPI memungkinkan struktur endpoint, parameter, request body, response, serta authentication scheme dijelaskan secara terstandardisasi.

Swagger UI digunakan untuk menampilkan dokumentasi API dalam bentuk antarmuka yang dapat dibaca dan diuji oleh developer.

### Documentation Example

Contoh dokumentasi endpoint:

```text
GET /api/v1/vehicles/{id}

Description:
Retrieve detailed information about a vehicle.

Parameters:
- id: Vehicle identifier

Responses:
- 200: Vehicle information retrieved
- 404: Vehicle not found
- 500: Internal server error
```

### Documentation Rules

- Setiap endpoint harus memiliki deskripsi.
- Request parameter dan request body harus didokumentasikan.
- Response sukses dan error harus dijelaskan.
- Authentication requirement harus dicantumkan.
- Contoh request dan response harus sesuai dengan implementasi.
- Dokumentasi harus diperbarui ketika API mengalami perubahan.
- API documentation harus konsisten dengan kontrak yang benar-benar digunakan backend.

Dokumentasi API dapat digunakan untuk membantu developer memahami integrasi tanpa harus membaca seluruh source code backend.

**Security Note:** Swagger UI dan file OpenAPI internal tidak boleh secara otomatis terbuka untuk publik di lingkungan produksi apabila mengungkapkan endpoint administratif atau informasi internal. Aksesnya perlu dibatasi sesuai kebijakan TORQMETRA.

## 6.10. API Pagination, Filtering & Sorting

Katalog TORQMETRA akan memiliki banyak data kendaraan dari berbagai negara, merek, model, generasi, dan varian.

Untuk itu, API harus mendukung pagination, filtering, dan sorting.

### Pagination

Pagination digunakan untuk membagi hasil query menjadi beberapa bagian agar backend tidak harus mengirim seluruh data sekaligus.

Contoh:

```text
GET /api/v1/vehicles?page=1&limit=20
```

Contoh response:

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "totalItems": 500,
    "totalPages": 25
  }
}
```

Pagination berbasis page dan limit dapat digunakan untuk halaman katalog dan pengelolaan data administratif.

Untuk daftar aktivitas berjumlah besar atau data yang terus berubah, cursor-based pagination dapat digunakan apabila memberikan hasil dan performa yang lebih baik.

### Filtering

Contoh:

```text
GET /api/v1/vehicles?brand=Toyota&year=2026&type=SUV
```

Filtering dapat dilakukan berdasarkan:

- Brand.
- Model.
- Model year.
- Vehicle type.
- Engine type.
- Transmission.
- Drivetrain.
- Fuel type.
- Market atau country.

### Sorting

Contoh:

```text
GET /api/v1/vehicles?sortBy=releaseYear&order=desc
```

Parameter sorting harus menggunakan daftar field yang diizinkan backend. Jangan langsung menggunakan nama kolom database dari input pengguna.

### Search

API harus menyediakan pencarian berdasarkan kebutuhan fitur, misalnya:

- Nama brand.
- Nama model.
- Nama kendaraan.
- Kategori kendaraan.
- Spesifikasi tertentu.

Teknologi pencarian khusus belum ditentukan dalam bagian ini. Implementasi awal dapat memanfaatkan kemampuan PostgreSQL, kemudian dievaluasi berdasarkan performa dan kebutuhan pencarian.

## 6.11. Authentication & Authorization Integration

API harus menerapkan autentikasi dan otorisasi pada seluruh endpoint yang membutuhkan perlindungan.

Authentication memastikan identitas pengguna, sedangkan authorization menentukan tindakan dan data yang boleh diakses pengguna tersebut.

### Authentication

TORQMETRA menggunakan konsep token-based authentication untuk komunikasi API yang membutuhkan autentikasi.

Format standar pengiriman access token:

```http
Authorization: Bearer <access-token>
```

Token harus memiliki masa berlaku dan mekanisme pembaruan yang aman.

Untuk lingkungan browser, token sensitif tidak boleh disimpan sembarangan pada localStorage. Mekanisme penyimpanan, refresh token, cookie Secure, HttpOnly, SameSite, serta perlindungan CSRF perlu ditentukan dan diuji dalam implementasi authentication.

### Authorization

Hak akses dikelola oleh backend melalui role dan permission.

Contoh role:

| Role | Access |
|---|---|
| Guest | Mengakses fitur dan data publik |
| User | Mengelola profil, Personal Garage, dan aktivitas pribadi |
| Admin | Mengelola data, pengguna, konten, dan administrasi |

Contoh:

- User hanya dapat melihat dan mengubah kendaraan yang dimiliki dalam Personal Garage miliknya.
- User tidak boleh mengakses data administratif.
- Admin dapat melakukan tindakan administratif sesuai permission.
- Endpoint sensitif harus melakukan pemeriksaan hak akses meskipun frontend sudah menyembunyikan fitur tersebut.

Pemeriksaan authorization harus dilakukan pada tingkat fungsi, resource, dan property sesuai kebutuhan. Mengetahui ID suatu resource tidak berarti pengguna otomatis berhak mengaksesnya.

## 6.12. Third-Party API Integration

TORQMETRA akan terhubung dengan beberapa layanan eksternal.

Untuk menjaga agar backend tidak terikat langsung dengan satu penyedia layanan, integrasi menggunakan pendekatan modular dan provider abstraction.

### External Integration Categories

| Integration | Purpose | Status |
|---|---|---|
| AI Provider API | Memproses permintaan AI Assistant | Required; provider dibahas pada Section 07 |
| Automotive Data Sources | Mendapatkan dan memperkaya informasi kendaraan | Required; provider dievaluasi berdasarkan kredibilitas dan lisensi data |
| Object Storage API | Mengelola gambar dan file media | Required; provider dibahas pada Section 10 |
| Authentication Provider | Mendukung OAuth atau external identity provider jika diperlukan | Optional |
| Mapping / Geographic API | Mendukung fitur peta dan eksplorasi lokasi otomotif apabila diperlukan | Optional |
| Analytics Integration | Mengumpulkan data penggunaan dan insight aplikasi | Evaluated later |

### Integration Principles

- Integrasi eksternal harus dilakukan melalui backend atau mekanisme server-side yang aman.
- API key dan credential tidak boleh ditempatkan pada source code frontend.
- Setiap integrasi harus mempunyai konfigurasi sendiri.
- Response eksternal harus divalidasi sebelum diproses.
- Backend harus menangani timeout, error, dan layanan eksternal yang tidak tersedia.
- Penggunaan layanan eksternal harus memperhatikan rate limit dan ketentuan penggunaannya.
- Integrasi harus menggunakan abstraction agar provider dapat diganti tanpa mengubah seluruh business logic.
- Hindari membuat ketergantungan berlebihan terhadap satu penyedia eksternal.

## 6.13. External HTTP Client — NestJS HTTP Client

Untuk mengirim request dari backend kepada layanan eksternal, TORQMETRA menggunakan **`@nestjs/http-client`**.

Paket ini merupakan HTTP client resmi dalam ekosistem NestJS yang menggunakan native Fetch API Node.js.

Fitur yang disediakan meliputi:

- Base URL.
- Default headers.
- JSON request dan response.
- Query dan path parameters.
- Typed responses.
- Timeout.
- Retry.
- Interceptors.
- Named clients.

Alasan pemilihan:

- Terintegrasi dengan sistem dependency injection NestJS.
- Menggunakan native Fetch API.
- Tidak memerlukan Axios sebagai dependency utama.
- Menyediakan pengaturan HTTP client yang dapat disesuaikan untuk setiap penyedia layanan.
- Mendukung pengelolaan komunikasi eksternal secara terstruktur.

### External Request Rules

1. Setiap integrasi harus memiliki timeout.
2. Retry hanya dilakukan ketika operasi dan kondisi kegagalan memungkinkan.
3. Jangan melakukan retry otomatis terhadap operasi non-idempotent tanpa mekanisme pencegahan duplikasi.
4. Error eksternal harus ditangani tanpa membocorkan detail sensitif.
5. Log integrasi tidak boleh mencatat API key, access token, atau informasi rahasia.
6. Endpoint eksternal yang dapat diakses harus dibatasi dan divalidasi untuk menghindari penyalahgunaan SSRF.
7. Setiap provider harus dapat dimonitor secara terpisah.

Untuk penggunaan HTTP client lama berbasis Axios melalui `@nestjs/axios`, migrasi atau pemakaiannya hanya dipertimbangkan apabila ada kebutuhan kompatibilitas tertentu.

## 6.14. Asynchronous API & Background Integration

Beberapa fitur TORQMETRA membutuhkan proses yang tidak selalu dapat diselesaikan dalam satu HTTP request.

Contoh:

- AI image analysis.
- Pemrosesan gambar kendaraan.
- Import data katalog dalam jumlah besar.
- Sinkronisasi data dari sumber eksternal.
- Proses analitik atau laporan.
- Pemrosesan hasil simulator yang membutuhkan pekerjaan tambahan.

Untuk proses tersebut, API dapat menggunakan pendekatan asynchronous.

### Example Workflow

```text
Frontend
   |
   v
POST /api/v1/ai/analysis
   |
   v
NestJS Backend
   |
   v
Create Analysis Request
   |
   v
Background Processing
   |
   v
AI Provider / Worker
   |
   v
Store Result
   |
   v
Frontend Retrieves Result
```

Backend dapat mengembalikan status `202 Accepted` ketika pekerjaan sudah diterima tetapi belum selesai.

Frontend kemudian dapat memeriksa status pekerjaan melalui endpoint yang disediakan.

Untuk operasi penting yang mungkin dikirim ulang akibat gangguan jaringan, gunakan idempotency mechanism sesuai kebutuhan agar tidak menghasilkan pekerjaan ganda.

Teknologi queue, worker, dan message broker belum ditentukan pada bagian ini karena pemilihan infrastrukturnya dibahas lebih lanjut.

## 6.15. Real-Time Communication

Tidak semua fitur TORQMETRA membutuhkan komunikasi real-time.

REST API tetap menjadi transport utama. Teknologi tambahan hanya digunakan ketika kebutuhan interaksi memang membenarkannya.

### Server-Sent Events (SSE)

SSE digunakan untuk komunikasi satu arah dari server menuju client melalui koneksi HTTP.

SSE dapat dipertimbangkan untuk:

- Streaming hasil teks AI Assistant.
- Status pemrosesan AI.
- Progress pekerjaan background.
- Notifikasi atau pembaruan informasi dari server.

SSE cocok ketika client hanya perlu menerima pembaruan dari server dan tidak harus mengirim pesan dua arah melalui koneksi yang sama.

### WebSocket

WebSocket memungkinkan komunikasi dua arah melalui koneksi yang tetap terbuka.

Teknologi ini dapat dipertimbangkan apabila TORQMETRA mengembangkan kebutuhan seperti:

- Multiplayer racing simulation.
- Sinkronisasi kondisi balapan.
- Komunikasi antarpartisipan.
- Update posisi atau status balapan secara real-time.
- Live interaction yang membutuhkan komunikasi dua arah dan latensi rendah.

NestJS menyediakan WebSocket Gateway dan mendukung integrasi dengan Socket.IO maupun `ws`.

### Real-Time Technology Decision

| Technology | Function | Decision |
|---|---|---|
| REST API | Komunikasi request-response utama | **Selected** |
| SSE | Streaming dan pembaruan satu arah dari server | Selectively used |
| WebSocket | Komunikasi dua arah real-time | Deferred until required |
| Polling | Memeriksa status proses secara berkala | Acceptable for simple status updates |
| MQTT / Kafka / Other Messaging | Komunikasi dan event processing khusus | Deferred |

**Catatan:** Fitur racing simulator belum otomatis berarti harus menggunakan WebSocket. Kebutuhan multiplayer, sinkronisasi, serta model eksekusi simulator harus dipastikan terlebih dahulu. Apabila kebutuhan komunikasi dua arah sudah jelas, Socket.IO dapat dievaluasi sebagai pilihan awal karena mendukung event, room, dan mekanisme koneksi tambahan.

## 6.16. Webhook Integration

Webhook dapat digunakan untuk menerima pemberitahuan atau event dari layanan eksternal tanpa harus terus-menerus melakukan polling.

Contoh penggunaannya:

- Pemberitahuan penyelesaian proses dari provider eksternal.
- Notifikasi perubahan status pekerjaan.
- Pemberitahuan status layanan tertentu.
- Integrasi dengan sistem pihak ketiga yang mendukung webhook.

### Webhook Security Rules

- Memverifikasi signature dari penyedia layanan.
- Memeriksa timestamp dan mencegah replay attack.
- Memvalidasi struktur payload.
- Membatasi endpoint webhook sesuai kebutuhan.
- Menggunakan mekanisme idempotency untuk mencegah pemrosesan event duplikat.
- Tidak mempercayai payload hanya karena berasal dari URL webhook yang dikenal.
- Menyimpan log event yang relevan tanpa mengekspos data sensitif.

Webhook diproses melalui backend dan harus mengikuti aturan keamanan yang sama dengan endpoint API lainnya.

## 6.17. API Security Principles

Keamanan API menjadi salah satu fondasi penting TORQMETRA.

API dapat menjadi pintu masuk menuju data kendaraan, informasi akun, serta fungsi administratif dan layanan internal.

Standar keamanan yang diterapkan:

1. **HTTPS:** Semua komunikasi API di lingkungan produksi harus menggunakan HTTPS.
2. **Authentication:** Memeriksa identitas pengguna sebelum mengakses endpoint yang dilindungi.
3. **Authorization:** Memeriksa role, permission, kepemilikan resource, dan akses property.
4. **Input Validation:** Memvalidasi seluruh input menggunakan schema.
5. **Rate Limiting:** Membatasi jumlah request dalam periode tertentu.
6. **CORS:** Mengizinkan origin frontend yang telah ditentukan.
7. **CSRF Protection:** Melindungi endpoint yang menggunakan mekanisme autentikasi berbasis cookie.
8. **Secure Error Handling:** Tidak mengekspos stack trace dan informasi internal.
9. **Secret Protection:** Menyimpan token serta API key di lingkungan server yang aman.
10. **Request Logging:** Mencatat informasi request penting tanpa menyimpan credential atau data sensitif.
11. **Payload Limitation:** Membatasi ukuran request, file, dan parameter tertentu.
12. **External API Validation:** Tidak mempercayai seluruh response dari layanan eksternal.

### CORS Configuration

CORS digunakan untuk mengatur origin yang boleh melakukan komunikasi melalui browser.

TORQMETRA harus menggunakan daftar origin frontend yang diizinkan, terutama pada lingkungan produksi.

Jangan menggunakan konfigurasi wildcard secara sembarangan, khususnya ketika request melibatkan credential.

### Rate Limiting

Rate limiting diterapkan berdasarkan risiko dan jenis endpoint.

Contohnya:

- Login dan registrasi.
- AI Assistant.
- Upload gambar.
- Endpoint pencarian.
- Endpoint administratif.
- Endpoint publik yang berpotensi menerima request berlebihan.

Batas request harus disesuaikan berdasarkan kebutuhan fitur dan perilaku pengguna, bukan menggunakan satu angka yang sama untuk seluruh endpoint.

Untuk implementasi awal, NestJS menyediakan integrasi melalui `@nestjs/throttler`.

### Security Reference

Implementasi keamanan API harus memperhatikan OWASP API Security Top 10, terutama:

- Broken Object Level Authorization.
- Broken Authentication.
- Broken Object Property Level Authorization.
- Unrestricted Resource Consumption.
- Broken Function Level Authorization.
- Server Side Request Forgery.
- Unsafe Consumption of APIs.

API tidak cukup hanya memiliki authentication. Setiap operasi juga harus memeriksa apakah pengguna berhak mengakses resource dan melakukan tindakan yang diminta.

## 6.18. API Reliability & Testing

API TORQMETRA harus dapat diuji dan dipantau agar perubahan backend tidak merusak fungsi frontend maupun integrasi eksternal.

Prinsip yang diterapkan:

- Unit testing untuk business logic.
- Integration testing untuk komunikasi antarmodul dan database.
- End-to-end testing untuk alur request dan response.
- Contract testing untuk memastikan kesesuaian antara implementasi dan kontrak API.
- Pengujian autentikasi dan otorisasi.
- Pengujian validasi request.
- Pengujian penanganan error.
- Pengujian batas request dan rate limiting.
- Pengujian timeout dan kegagalan layanan eksternal.

Setiap API yang digunakan frontend harus mempunyai perilaku yang dapat diprediksi, termasuk saat request gagal atau layanan eksternal tidak tersedia.

Tools testing dan monitoring yang lebih spesifik akan ditentukan pada bagian Supporting Tools serta Infrastructure & Deployment.

## 6.19. Deferred Technologies & API Decisions

Teknologi dan pendekatan berikut belum menjadi bagian dari stack utama.

| Technology / Approach | Status | Reason |
|---|---|---|
| REST API | Selected | Standar komunikasi utama |
| GraphQL | Deferred | Belum ada kebutuhan query fleksibel yang membenarkan kompleksitas tambahannya |
| tRPC | Not selected | Tidak menjadi standar utama komunikasi lintas client |
| gRPC | Deferred | Belum ada kebutuhan service-to-service khusus |
| WebSocket | Deferred until required | Bergantung pada kebutuhan real-time simulator |
| SSE | Selectively used | Untuk streaming dan update server-to-client |
| MQTT / Kafka | Deferred | Belum diperlukan pada tahap awal |
| Multiple API Gateways | Not recommended initially | Menambah kompleksitas yang belum dibutuhkan |
| Multiple External API Providers | Evaluated per integration | Dipilih berdasarkan kebutuhan dan kualitas layanan |

## 6.20. Final API & Integration Stack

Berikut keputusan utama API dan integrasi TORQMETRA:

| Category | Selected Technology |
|---|---|
| API Architecture | RESTful API |
| Communication Protocol | HTTP / HTTPS |
| Data Exchange | JSON |
| API Versioning | URI Versioning (`/api/v1`) |
| API Documentation | OpenAPI + Swagger |
| API Framework Integration | NestJS Controllers, Providers, Pipes, Guards, Interceptors |
| Request Validation | Zod + StandardSchemaValidationPipe |
| Success Response | Consistent JSON Response Structure |
| Error Response | RFC 9457 Problem Details |
| External HTTP Client | `@nestjs/http-client` |
| Authentication Transport | Bearer Access Token; secure refresh mechanism to be finalized |
| Real-Time Communication | SSE selectively; WebSocket when required |
| Webhook | Verified and validated webhook integration |
| API Security | HTTPS, CORS, authorization, validation, rate limiting, and CSRF protection where applicable |

### Final Decision

TORQMETRA menggunakan RESTful API berbasis HTTP/HTTPS dengan JSON sebagai standar komunikasi utama antara frontend Next.js dan backend NestJS.

API menggunakan URI Versioning, dokumentasi OpenAPI, serta validasi request berbasis Zod. Format error mengikuti RFC 9457 agar komunikasi antara client dan server konsisten.

Integrasi layanan eksternal dikelola melalui `@nestjs/http-client` dan struktur provider yang modular. Koneksi real-time menggunakan SSE atau WebSocket secara selektif sesuai kebutuhan fitur, bukan sebagai pengganti REST API.

Keamanan API harus mencakup autentikasi, otorisasi, validasi input, pembatasan request, pengelolaan credential, dan pemeriksaan terhadap seluruh integrasi eksternal.

Dengan keputusan ini, TORQMETRA memiliki fondasi API yang terstruktur, terdokumentasi, dan dapat dikembangkan untuk mendukung fitur katalog kendaraan, Personal Garage, AI Assistant, simulator, serta kebutuhan integrasi di masa depan.

### Official References

- [NestJS — Official Documentation](https://docs.nestjs.com/)
- [NestJS — HTTP Client](https://docs.nestjs.com/application/http-client)
- [NestJS — Validation](https://docs.nestjs.com/application/validation)
- [NestJS — OpenAPI / Swagger](https://docs.nestjs.com/openapi/introduction)
- [NestJS — Versioning](https://docs.nestjs.com/http/versioning)
- [NestJS — CORS](https://docs.nestjs.com/security/cors)
- [NestJS — Rate Limiting](https://docs.nestjs.com/security/rate-limiting)
- [NestJS — Server-Sent Events](https://docs.nestjs.com/techniques/server-sent-events)
- [NestJS — WebSocket Gateways](https://docs.nestjs.com/websockets/gateways)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 9457 — Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html)
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) 

# 07. AI & Machine Learning

**Status:** Draft for Review — Revised for Free-Only Requirement

## 7.1. AI & Machine Learning Overview

AI (Artificial Intelligence) dan Machine Learning (ML) menjadi salah satu teknologi utama pendukung TORQMETRA, terutama untuk menghadirkan AI Assistant sebagai bagian dari automotive knowledge platform.

AI Assistant dirancang agar pengguna dapat berinteraksi menggunakan bahasa natural, bertanya tentang kendaraan, meminta penjelasan komponen, memahami teknologi otomotif, serta mengunggah gambar kendaraan atau komponen untuk dianalisis.

TORQMETRA menerapkan pendekatan **Open-Weight AI + Local Inference**. Artinya, sistem menggunakan model dengan bobot yang dapat diunduh dan dijalankan pada perangkat atau server sendiri, bukan bergantung pada layanan inference API berbayar.

### Main Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| AI Model | Qwen3-VL 8B Instruct | Model utama awal untuk teks dan gambar |
| Advanced Model Candidate | Qwen4-35B-A3B | Kandidat model dengan kemampuan lebih tinggi |
| Model Runtime | Ollama | Menjalankan model secara lokal |
| AI Integration | Ollama API / Ollama JavaScript Library | Komunikasi backend dengan model lokal |
| Programming Language | TypeScript | Integrasi AI dengan backend NestJS |
| Multimodal Processing | Text + Image Input | Memahami pertanyaan dan gambar |
| Tool Integration | Function Calling | Menghubungkan AI dengan fungsi backend |
| Structured Response | JSON Schema + Zod | Menjaga format keluaran AI |
| Knowledge Retrieval | RAG | Mengambil informasi dari sumber pengetahuan |
| Primary Knowledge Source | PostgreSQL | Menyediakan data otomotif terstruktur |
| Document Search | PostgreSQL Full-Text Search | Pencarian informasi artikel dan dokumen |
| Specialized Processing | Python selectively | Mendukung kebutuhan ML dan image processing khusus |

**Prinsip utama:** Seluruh fitur AI harus dapat diakses pengguna tanpa biaya berlangganan dan tanpa biaya API per penggunaan. Implementasi harus memprioritaskan software open-source, model dengan lisensi yang sesuai, serta inference pada perangkat atau infrastruktur yang dikelola sendiri.

## 7.2. Free-Only AI Policy

TORQMETRA menetapkan bahwa penggunaan AI tidak boleh mengharuskan developer atau pengguna membayar layanan model eksternal.

Ketentuan ini berlaku untuk seluruh komponen AI, bukan hanya model utama.

### Free Access Requirements

1. Tidak menggunakan API model komersial berbayar sebagai kebutuhan utama.
2. Tidak menggunakan sistem pay-per-token.
3. Tidak mewajibkan langganan premium untuk mengakses AI Assistant.
4. Mengutamakan model open-weight yang dapat dijalankan sendiri.
5. Mengutamakan runtime, library, dan tools yang tersedia secara gratis.
6. Tidak menjadikan free-tier API pihak ketiga sebagai fondasi produksi yang wajib selalu tersedia.
7. Tidak melakukan fallback otomatis ke layanan AI berbayar.
8. Memeriksa lisensi model dan dependency sebelum digunakan.

### Important Cost Consideration

Model open-weight dan software gratis tidak berarti seluruh proses komputasi tidak membutuhkan sumber daya.

Model tetap memerlukan:
- CPU atau GPU.
- RAM atau VRAM.
- Ruang penyimpanan untuk model.
- Listrik dan koneksi internet saat mengunduh model.
- Infrastruktur yang mampu menjalankan inference.

TORQMETRA tidak membayar biaya API per token, tetapi harus memiliki perangkat keras atau server untuk menjalankan model.

**Production requirement:** AI harus dijalankan pada hardware yang dimiliki atau dapat digunakan tanpa biaya layanan inference berbayar. Jika kapasitas komputasi tidak tersedia, sistem harus membatasi penggunaan atau menonaktifkan sementara layanan AI, bukan diam-diam berpindah ke API berbayar.

## 7.3. Open-Weight AI Model Strategy

TORQMETRA menggunakan model open-weight agar model dapat dijalankan secara lokal dan tidak bergantung pada biaya penggunaan API komersial.

Model open-weight menyediakan file bobot model yang dapat diunduh. Model tersebut kemudian dijalankan menggunakan inference runtime yang kompatibel.

### Model Selection Criteria

Pemilihan model tidak hanya berdasarkan peringkat benchmark umum.

Kriteria yang lebih relevan untuk TORQMETRA:

| Criteria | Importance |
|---|---|
| Indonesian Language Understanding | Sangat penting |
| Automotive Knowledge Explanation | Sangat penting |
| Text Understanding & Reasoning | Sangat penting |
| Image Understanding / Vision | Sangat penting |
| Tool Calling | Sangat penting |
| Structured Output | Penting |
| Response Quality | Sangat penting |
| Hardware Requirements | Sangat penting |
| Model License | Wajib diperiksa |
| Local Deployment Support | Wajib |
| Inference Cost | Harus tanpa biaya API |

Model harus diuji menggunakan pertanyaan otomotif dalam bahasa Indonesia maupun bahasa Inggris, bukan hanya mengandalkan benchmark yang dibuat oleh pengembang model.

## 7.4. Qwen3-VL 8B Instruct — Initial Primary Model

**Qwen3-VL 8B Instruct** dipilih sebagai baseline model awal AI Assistant TORQMETRA.

Qwen3-VL merupakan keluarga vision-language model dari Qwen yang dapat memahami teks dan gambar.

Alasan pemilihan:

- Mendukung pemahaman teks dan gambar.
- Memiliki kemampuan visual reasoning.
- Mendukung interaksi dengan tools.
- Dapat digunakan untuk memahami pertanyaan otomotif.
- Memiliki varian model yang lebih ringan.
- Tersedia untuk local inference melalui Ollama.
- Model Qwen3-VL 8B Instruct memiliki lisensi Apache 2.0.

Distribusi Ollama mencantumkan ukuran unduhan sekitar 6,2 GB untuk varian 8B yang tersedia.

### Example Use Cases

- Menjawab pertanyaan mengenai teknologi kendaraan.
- Menjelaskan perbedaan jenis mesin.
- Menjelaskan fungsi komponen otomotif.
- Memahami gambar kendaraan.
- Mengidentifikasi kandidat kendaraan berdasarkan ciri visual.
- Menjelaskan informasi yang diperoleh dari database TORQMETRA.

### Why 8B?

Varian 8B dipilih sebagai kompromi awal antara kemampuan model dan kebutuhan sumber daya komputasi.

Varian yang lebih kecil seperti 2B dan 4B tetap dapat diuji apabila perangkat keras tidak cukup kuat. Namun, kualitas reasoning dan pemahaman kompleksnya harus dibandingkan terlebih dahulu.

**Ketentuan:** Qwen3-VL 8B merupakan baseline pengembangan, bukan klaim bahwa model ini adalah model open-weight terbaik untuk seluruh tugas.

Model dapat diganti setelah pengujian kualitas, kecepatan, dan kebutuhan perangkat keras.

## 7.5. Qwen4-35B-A3B — Advanced Model Candidate

Selain model awal, TORQMETRA mempertimbangkan **Qwen4-35B-A3B** sebagai kandidat lanjutan.

Qwen4 merupakan keluarga open model terbaru dari Qwen yang dirancang untuk kemampuan reasoning, knowledge work, dan pekerjaan agentic.

Qwen4-35B-A3B memiliki dukungan input teks dan gambar serta bobot model dengan lisensi Apache 2.0.

Alasan dipertimbangkan:

- Kemampuan reasoning dan knowledge work yang lebih kompleks.
- Mendukung input multimodal.
- Mendukung workflow yang membutuhkan beberapa langkah.
- Dapat dijalankan secara lokal melalui framework inference yang kompatibel.
- Tidak mewajibkan penggunaan API berbayar apabila dijalankan pada hardware sendiri.

### Hardware Consideration

Varian Qwen4-35B-A3B yang tersedia pada Ollama memiliki ukuran unduhan sekitar 36–37 GB untuk distribusi quantized tertentu.

Karena itu, model ini tidak otomatis menjadi model utama.

Penggunaannya harus mempertimbangkan:

- RAM.
- VRAM.
- CPU dan GPU.
- Kapasitas storage.
- Kecepatan inference.
- Kapasitas menangani beberapa request.

Model ini digunakan sebagai kandidat benchmark lanjutan apabila TORQMETRA memiliki perangkat komputasi yang mencukupi.

## 7.6. Model Comparison & Selection

Berikut perbandingan model yang relevan terhadap kebutuhan TORQMETRA.

| Model | Text | Image | Local Runtime | Approx. Model Download | Decision |
|---|---|---|---|---:|---|
| Qwen3-VL 8B Instruct | Yes | Yes | Ollama | 6.2 GB | **Initial baseline** |
| Qwen3-VL 4B | Yes | Yes | Ollama | 3.3 GB | Lightweight alternative |
| Qwen3-VL 2B | Yes | Yes | Ollama | 1.9 GB | Low-resource alternative |
| Qwen4-35B-A3B | Yes | Yes | Ollama / llama.cpp and compatible runtimes | 36–37 GB | Advanced candidate |

Ukuran merupakan ukuran unduhan model yang ditampilkan pada distribusi terkait, bukan total RAM atau VRAM yang pasti dibutuhkan saat inference.

### Final Model Selection Principle

- Mulai dengan Qwen3-VL 8B.
- Uji kualitas bahasa Indonesia dan bahasa otomotif.
- Evaluasi kecepatan inference pada perangkat yang tersedia.
- Bandingkan dengan Qwen4-35B-A3B apabila perangkat keras memungkinkan.
- Pilih model berdasarkan hasil pengujian nyata.

Jangan otomatis memilih model terbesar atau model dengan benchmark tertinggi apabila kebutuhan perangkat kerasnya membuat aplikasi tidak praktis.

## 7.7. Ollama — Local AI Runtime

TORQMETRA menggunakan **Ollama** sebagai runtime awal untuk menjalankan model open-weight.

Ollama menyediakan aplikasi dan API lokal yang dapat digunakan untuk mengunduh, menjalankan, dan berinteraksi dengan model AI.

Alasan pemilihan:

- Dapat menjalankan model pada komputer sendiri.
- Tidak membutuhkan biaya API per token untuk model lokal.
- Mendukung berbagai model open-weight.
- Tersedia untuk Windows, macOS, dan Linux.
- Menyediakan API untuk integrasi dengan backend.
- Mendukung input gambar pada model vision.
- Mendukung function calling dan structured output untuk model dan konfigurasi yang kompatibel.
- Memiliki JavaScript library untuk integrasi dengan aplikasi TypeScript.

### Local Model Workflow

1. Developer memasang Ollama.
2. Model diunduh dari model registry.
3. Model dijalankan pada komputer lokal atau server TORQMETRA.
4. Ollama menyediakan API lokal.
5. NestJS mengirim request kepada Ollama.
6. Model menghasilkan response.
7. NestJS memproses dan mengembalikan hasil kepada frontend.

### Example Model Installation

```bash
ollama pull qwen3-vl:8b
```

### Example Local API

```text
http://localhost:11434
```

Endpoint tersebut digunakan oleh backend pada lingkungan lokal.

Untuk lingkungan produksi, alamat runtime harus disesuaikan dengan lokasi server model.

### Important Rules

- Model harus dijalankan secara lokal, bukan melalui layanan cloud berbayar.
- Jangan menggunakan tag model `:cloud` untuk kebutuhan AI utama TORQMETRA.
- Model yang sudah diuji harus menggunakan tag atau versi yang ditetapkan.
- Jangan mengekspos Ollama API secara langsung ke internet.
- Semua request AI dari frontend harus melewati backend NestJS.
- Backend harus mengelola timeout, error, dan kapasitas request.

## 7.8. Backend Integration — NestJS & Ollama

Backend NestJS menjadi penghubung antara frontend dan local AI runtime.

Integrasi dapat menggunakan:

- Official Ollama JavaScript Library.
- Ollama HTTP API melalui NestJS HTTP Client.

Ollama JavaScript Library dipilih sebagai pendekatan integrasi awal karena tersedia untuk ekosistem JavaScript dan TypeScript.

### Application Structure

| Component | Responsibility |
|---|---|
| AI Module | Modul utama fitur AI |
| AI Controller | Menerima permintaan dari frontend |
| AI Service | Mengelola workflow AI Assistant |
| AI Provider Adapter | Menghubungkan aplikasi dengan model runtime |
| Ollama Client | Mengirim request ke runtime lokal |
| Prompt Manager | Mengelola instruksi dan konfigurasi prompt |
| Knowledge Retrieval | Mengambil data relevan dari PostgreSQL |
| Tool Service | Menjalankan fungsi backend yang diizinkan |
| Response Validator | Memeriksa keluaran model sebelum dikirim |

### Architecture Principles

- Frontend tidak boleh mengakses Ollama secara langsung.
- API runtime hanya dapat diakses melalui backend.
- API key layanan model komersial tidak dibutuhkan untuk inference lokal.
- Model runtime harus dapat diganti tanpa merombak business logic AI.
- Seluruh hasil model harus melewati validasi backend.
- Jangan memberikan akses database langsung kepada model.

## 7.9. AI Assistant — Core Capabilities

AI Assistant dirancang sebagai fitur edukasi dan pengetahuan otomotif yang mudah digunakan oleh berbagai kalangan.

Pengguna dapat bertanya menggunakan bahasa sehari-hari tanpa harus memahami istilah teknis terlebih dahulu.

### Core Capabilities

| Capability | Description |
|---|---|
| Automotive Q&A | Menjawab pertanyaan seputar dunia otomotif |
| Vehicle Information | Menjelaskan merek, model, generasi, varian, dan spesifikasi |
| Component Explanation | Menjelaskan fungsi komponen kendaraan |
| Image Understanding | Menganalisis gambar kendaraan dan komponen |
| Vehicle Identification Support | Membantu mengidentifikasi kandidat kendaraan |
| Specification Explanation | Menjelaskan arti spesifikasi teknis |
| Vehicle Comparison | Membantu memahami perbedaan antar kendaraan |
| Automotive Learning | Menjelaskan konsep dan teknologi otomotif |
| Source-Based Answers | Memberikan jawaban dengan referensi informasi |
| Follow-up Conversation | Mempertahankan konteks pertanyaan sebelumnya |

### User-Friendly Behavior

AI Assistant harus:

- Menggunakan bahasa Indonesia secara natural ketika pengguna bertanya dalam bahasa Indonesia.
- Mengikuti bahasa pengguna apabila mereka menggunakan bahasa Inggris.
- Menjelaskan istilah teknis dengan bahasa sederhana.
- Menggunakan contoh yang mudah dimengerti.
- Tidak langsung memberikan jawaban terlalu teknis untuk pertanyaan dasar.
- Memberikan penjelasan lebih mendalam apabila diminta.
- Menyampaikan ketidakpastian apabila informasi tidak cukup.
- Menghindari jawaban panjang yang tidak diperlukan.

AI Assistant harus berperan seperti asisten pengetahuan otomotif, bukan hanya chatbot yang menghasilkan teks.

## 7.10. Multimodal AI & Image Understanding

TORQMETRA menyediakan kemampuan analisis gambar kendaraan dan komponen melalui model vision.

Pengguna dapat mengunggah gambar dan memberikan pertanyaan mengenai objek yang terlihat.

### Vehicle Image Analysis

AI dapat membantu:

- Mengenali bentuk dan karakteristik kendaraan.
- Mengidentifikasi logo atau badge yang terlihat.
- Menghasilkan kandidat brand dan model.
- Menjelaskan karakteristik desain kendaraan.
- Menghubungkan kandidat kendaraan dengan katalog TORQMETRA.

### Automotive Component Analysis

AI dapat membantu:

- Mengidentifikasi kemungkinan nama komponen.
- Menjelaskan fungsi komponen.
- Menjelaskan prinsip kerja secara umum.
- Menghubungkan komponen dengan sistem kendaraan.
- Memberikan informasi tambahan berdasarkan referensi yang tersedia.

### Image Processing Rules

- File harus divalidasi sebelum diproses.
- Ukuran gambar harus dibatasi.
- Format file harus diperiksa.
- Gambar dapat dikompres atau di-resize untuk efisiensi.
- File asli tidak perlu selalu dikirim ke model jika gambar hasil optimasi sudah mencukupi.
- Gambar pengguna tidak boleh digunakan untuk training model secara otomatis.

### Identification Limitations

Identifikasi kendaraan melalui foto bukan proses yang selalu pasti.

Beberapa kendaraan memiliki bentuk yang mirip. Perbedaan varian atau tahun produksi bisa jadi tidak terlihat dari bagian luar.

Karena itu:

- AI dapat memberikan beberapa kandidat.
- AI tidak boleh memastikan tahun produksi tanpa bukti.
- AI harus membedakan hasil pengamatan visual dari data katalog.
- AI dapat meminta gambar tambahan apabila diperlukan.
- AI harus mengakui ketidakpastian.

AI juga tidak boleh memastikan kondisi mekanis atau kerusakan internal kendaraan hanya dari gambar.

## 7.11. RAG — Retrieval-Augmented Generation

TORQMETRA menggunakan pendekatan **Retrieval-Augmented Generation (RAG)** agar AI Assistant dapat memberikan jawaban berdasarkan sumber informasi yang tersedia di dalam platform.

RAG menggabungkan proses pencarian informasi dengan generasi jawaban menggunakan model AI.

Tujuannya adalah mengurangi ketergantungan pada pengetahuan bawaan model.

### RAG Workflow

1. Pengguna mengirim pertanyaan.
2. Backend menentukan informasi yang diperlukan.
3. Backend melakukan pencarian pada sumber pengetahuan yang relevan.
4. Informasi yang ditemukan disusun menjadi context.
5. Context dikirim kepada model bersama pertanyaan pengguna.
6. Model menghasilkan jawaban berdasarkan context.
7. Backend memeriksa hasil dan referensinya.
8. Frontend menampilkan jawaban beserta sumber yang tersedia.

### Knowledge Sources

RAG dapat memanfaatkan:

- Automotive Encyclopedia.
- Katalog kendaraan TORQMETRA.
- Data spesifikasi kendaraan.
- Artikel otomotif.
- Informasi teknologi kendaraan.
- Dokumentasi resmi produsen.
- Manual kendaraan yang penggunaannya diizinkan.
- Referensi teknis dari sumber yang kredibel.

### Retrieval Strategy

**1. Structured Data Retrieval**

Mengambil data langsung dari PostgreSQL.

Contoh:
- Spesifikasi mesin.
- Horsepower dan torque.
- Transmission.
- Drivetrain.
- Model year.
- Brand dan model.
- Generasi dan varian.

**2. Document Retrieval**

Mengambil informasi dari artikel dan dokumen pengetahuan.

Contoh:
- Cara kerja turbocharger.
- Perbedaan mesin naturally aspirated dan turbocharged.
- Penjelasan sistem pengereman.
- Sejarah perkembangan produsen kendaraan.

### Retrieval Technology

- PostgreSQL sebagai sumber data utama.
- PostgreSQL Full-Text Search untuk pencarian awal.
- `pgvector` dapat dipertimbangkan untuk semantic search apabila sudah diperlukan.

RAG tidak harus langsung menggunakan vector database terpisah.

## 7.12. Automotive Knowledge & Data Grounding

Informasi otomotif menjadi bagian penting dari kepercayaan pengguna terhadap TORQMETRA.

Karena itu, AI harus mendapatkan informasi berdasarkan sumber yang memiliki kualitas dan provenance yang jelas.

### Source Priority

| Priority | Source Type | Example |
|---|---|---|
| 1 | Official Manufacturer Sources | Situs resmi produsen dan spesifikasi resmi |
| 2 | Technical Documentation | Manual dan dokumen teknis resmi |
| 3 | Reliable Automotive Publications | Media otomotif dengan reputasi editorial |
| 4 | Verified Automotive Databases | Database spesifikasi yang memiliki referensi |
| 5 | Community Sources | Forum dan komunitas sebagai referensi tambahan |

### Source Metadata

Informasi yang diambil perlu menyimpan:

- Source title.
- Publisher atau manufacturer.
- Source URL.
- Publication date jika tersedia.
- Access date.
- Country atau market.
- Kendaraan yang terkait.
- Model year atau generation.
- Data licence atau usage permission.

### Grounding Rules

- AI harus memprioritaskan data katalog yang telah diverifikasi.
- AI tidak boleh mengarang spesifikasi kendaraan.
- AI harus membedakan informasi resmi, referensi, dan perkiraan.
- Jawaban harus menyediakan referensi apabila informasi berasal dari sumber tertentu.
- Perbedaan informasi antar sumber harus dijelaskan.
- Jika tidak ada data yang cukup, AI harus mengatakan bahwa informasi belum tersedia.

RAG membantu memberikan konteks, tetapi tidak menjamin seluruh jawaban otomatis benar. Kualitas retrieval dan validasi tetap harus diuji.

## 7.13. Function Calling & Backend Tool Integration

AI Assistant harus mampu mengambil informasi dari database TORQMETRA agar dapat memberikan jawaban yang sesuai dengan kebutuhan pengguna.

Untuk itu, sistem menggunakan Function Calling.

Function Calling memungkinkan model meminta backend menjalankan fungsi tertentu dengan parameter yang terstruktur.

Model tidak diberikan akses langsung ke database.

### Example Functions

| Function | Responsibility |
|---|---|
| `searchVehicleCatalog` | Mencari kendaraan berdasarkan kata kunci dan filter |
| `getVehicleDetails` | Mengambil detail kendaraan |
| `compareVehicles` | Mengambil data untuk perbandingan |
| `searchAutomotiveKnowledge` | Mencari artikel dan referensi otomotif |
| `getComponentInformation` | Mengambil informasi komponen |
| `getUserGarage` | Mengambil data Personal Garage sesuai hak akses |

### Function Calling Workflow

1. Pengguna mengirim pertanyaan.
2. Model menentukan kebutuhan informasi.
3. Model meminta backend menjalankan fungsi.
4. Backend memvalidasi parameter.
5. Backend memeriksa otorisasi pengguna apabila diperlukan.
6. Backend menjalankan fungsi yang diizinkan.
7. Hasil fungsi diberikan kepada model.
8. Model menyusun jawaban.
9. Backend memvalidasi keluaran dan mengirimkannya ke frontend.

### Security Rules

- Model tidak boleh menjalankan SQL secara langsung.
- Fungsi yang tersedia harus dibatasi.
- Setiap function call harus divalidasi.
- Permission pengguna harus diperiksa oleh backend.
- Fungsi administratif tidak boleh tersedia untuk pengguna umum.
- Operasi yang mengubah data penting memerlukan pemeriksaan tambahan.
- Model tidak boleh memperoleh akses shell atau akses penuh ke server.

## 7.14. Structured Outputs & Response Validation

AI Assistant harus menghasilkan response dengan struktur yang dapat diproses secara konsisten oleh backend dan frontend.

Teknologi yang digunakan:

- JSON Schema.
- Ollama Structured Outputs.
- Zod untuk validasi runtime.

### Example Response

```json
{
  "answer": "Turbocharger membantu meningkatkan jumlah udara yang masuk ke mesin.",
  "topic": "Engine Technology",
  "relatedVehicle": null,
  "sources": [],
  "limitations": []
}
```

Contoh tersebut hanya ilustrasi format.

### Validation Rules

- Response harus mengikuti schema yang telah ditentukan.
- Backend wajib melakukan validasi.
- Informasi spesifikasi harus dicocokkan dengan hasil retrieval.
- Data yang tidak diketahui harus dapat ditulis sebagai null atau status tidak tersedia.
- Backend harus menangani output yang tidak valid.
- Structured output tidak boleh dianggap sebagai bukti bahwa isi jawaban benar secara faktual.

## 7.15. Conversation & Context Management

AI Assistant harus dapat mempertahankan konteks percakapan.

Contohnya:

1. Pengguna bertanya tentang Toyota Avanza.
2. AI memberikan penjelasan.
3. Pengguna bertanya tentang konsumsi bahan bakarnya.
4. AI memahami bahwa pertanyaan tersebut masih berkaitan dengan kendaraan yang sebelumnya dibahas.

### Context Management Principles

- Riwayat percakapan disimpan apabila diperlukan.
- Context harus dibatasi berdasarkan relevansi.
- Jangan selalu mengirim seluruh riwayat ke model.
- Gunakan conversation summary apabila percakapan terlalu panjang.
- Data percakapan dipisahkan dari katalog kendaraan.
- Kepemilikan percakapan harus diverifikasi.
- Pengguna harus memiliki mekanisme pengelolaan dan penghapusan riwayat.

PostgreSQL digunakan untuk menyimpan data percakapan, sedangkan gambar disimpan melalui mekanisme media storage yang sudah ditetapkan pada bagian sebelumnya.

## 7.16. Prompt & AI Behavior Management

AI Assistant harus memiliki karakteristik yang sesuai dengan identitas TORQMETRA sebagai automotive knowledge platform.

### Prompt Layers

| Prompt Layer | Responsibility |
|---|---|
| System Instructions | Menentukan identitas dan batasan utama AI |
| Developer Instructions | Menentukan perilaku khusus aplikasi |
| User Input | Pertanyaan atau perintah pengguna |
| Retrieved Context | Informasi dari database dan sumber referensi |
| Tool Results | Hasil fungsi yang dijalankan backend |

### AI Personality

- Informatif dan edukatif.
- Natural serta mudah dipahami.
- Objektif terhadap informasi otomotif.
- Tidak berlebihan dalam membuat klaim.
- Dapat menjelaskan istilah teknis dengan sederhana.
- Mengakui ketidakpastian.
- Mengikuti bahasa yang digunakan pengguna.

### Prompt Management Rules

- Prompt harus disimpan dan dikelola secara terstruktur.
- Perubahan prompt harus memiliki versi.
- Prompt perlu diuji sebelum diterapkan.
- Instruksi keselamatan dan sumber harus konsisten.
- Prompt AI Assistant harus dipisahkan berdasarkan kebutuhan tugas jika diperlukan.

## 7.17. Python — Specialized AI & ML Processing

Python tetap digunakan sebagai bahasa pendukung untuk kebutuhan AI dan Machine Learning khusus.

Namun, AI Assistant tahap awal tidak membutuhkan Python sebagai backend kedua.

Python baru digunakan apabila kebutuhan teknis memerlukannya.

### Potential Use Cases

- Image processing.
- Computer vision.
- Machine learning model development.
- Image classification.
- Object detection.
- Dataset preparation.
- Numerical computing.
- Model evaluation.

### Supporting Ecosystem

| Technology | Purpose | Status |
|---|---|---|
| PyTorch | Deep learning framework | Deferred |
| Hugging Face Transformers | Model loading dan inference | Deferred |
| OpenCV | Image processing | Selectively used |
| NumPy | Numerical computing | Selectively used |
| Pandas | Data processing | Selectively used |

Library tersebut tersedia secara gratis dengan lisensi yang perlu diperiksa per dependency.

## 7.18. AI Development & Implementation Strategy

Pengembangan AI dilakukan secara bertahap agar tidak menambah kompleksitas sebelum fondasi utama berjalan.

### Phase 1 — Local AI Foundation

Fokus:
- Instalasi Ollama.
- Menjalankan Qwen3-VL 8B.
- Menghubungkan model dengan backend NestJS.
- Mengimplementasikan AI Assistant berbasis teks.
- Menyediakan conversation history.
- Menguji bahasa Indonesia.
- Mengatur response validation dan error handling.

### Phase 2 — Automotive Knowledge Integration

Fokus:
- Menghubungkan AI dengan database kendaraan.
- Mengimplementasikan function calling.
- Menyediakan structured responses.
- Menggunakan data katalog sebagai sumber jawaban.
- Menyediakan referensi sumber.
- Menguji ketepatan informasi otomotif.

### Phase 3 — Multimodal Image Understanding

Fokus:
- Upload gambar kendaraan dan komponen.
- Validasi gambar.
- Menghubungkan image input dengan vision model.
- Mengidentifikasi kandidat kendaraan.
- Menjelaskan komponen.
- Menampilkan keterbatasan identifikasi.

### Phase 4 — RAG & Advanced Knowledge Retrieval

Fokus:
- Membangun knowledge repository.
- Menghubungkan artikel dan sumber referensi.
- Mengimplementasikan document retrieval.
- Mengevaluasi semantic search.
- Menguji pgvector apabila diperlukan.

### Phase 5 — Advanced AI & ML Exploration

Fokus:
- Menguji model Qwen4.
- Computer vision khusus kendaraan.
- Rekomendasi kendaraan.
- Analitik dan insight berbasis data.
- Eksperimen model ML khusus jika memiliki dataset yang memadai.

Tahapan ini merupakan roadmap pengembangan, bukan kewajiban mengimplementasikan seluruh teknologi sejak awal.

## 7.19. AI Evaluation & Quality Assurance

Kualitas AI Assistant harus diuji berdasarkan hasil yang benar-benar relevan dengan kebutuhan TORQMETRA.

### Evaluation Criteria

| Category | Evaluation Focus |
|---|---|
| Indonesian Language | Kemampuan memahami dan menjawab bahasa Indonesia |
| Automotive Knowledge | Ketepatan informasi otomotif |
| Source Grounding | Kesesuaian jawaban dengan sumber |
| Vehicle Identification | Ketepatan kandidat kendaraan dari gambar |
| Component Recognition | Ketepatan identifikasi komponen |
| Structured Output | Kesesuaian dengan schema |
| Tool Calling | Ketepatan fungsi backend yang digunakan |
| Context Retention | Konsistensi percakapan |
| Response Latency | Waktu menghasilkan jawaban |
| Hardware Usage | RAM, VRAM, CPU, dan GPU utilization |
| Safety | Penanganan input tidak tepercaya |

### Evaluation Dataset

Pengujian harus mencakup:

- Kendaraan populer dari berbagai negara.
- Kendaraan yang tersedia di Indonesia.
- Kendaraan dengan desain mirip.
- Perbedaan generasi dan varian.
- Pertanyaan spesifikasi yang memiliki data.
- Pertanyaan yang tidak memiliki data.
- Gambar kendaraan dari beberapa sudut.
- Gambar komponen otomotif.
- Pertanyaan dengan informasi yang keliru.
- Pertanyaan yang mencoba mengabaikan aturan AI.

### Model Benchmarking

Qwen3-VL 8B dan Qwen4-35B-A3B dapat dibandingkan berdasarkan dataset pengujian TORQMETRA.

Parameter perbandingan:

- Ketepatan informasi.
- Kualitas penjelasan.
- Pemahaman bahasa Indonesia.
- Kemampuan vision.
- Keberhasilan tool calling.
- Konsumsi memori.
- Kecepatan response.

Model dengan performa terbaik dalam pengujian TORQMETRA akan diprioritaskan, bukan model dengan peringkat benchmark umum tertinggi.

## 7.20. AI Security, Privacy & Responsible Usage

AI Assistant memproses input pengguna, termasuk pertanyaan, gambar, dan data yang diambil dari akun pengguna.

### Data Protection

- Data diproses melalui backend yang terkontrol.
- Gambar tidak dikirim ke penyedia inference cloud eksternal.
- Riwayat percakapan harus memiliki kontrol akses.
- Informasi pribadi tidak boleh masuk ke prompt jika tidak diperlukan.
- Log tidak boleh menyimpan data sensitif secara berlebihan.
- Gambar dan percakapan harus memiliki kebijakan retensi yang jelas.

Local inference mengurangi kebutuhan mengirim prompt dan gambar ke provider AI eksternal. Namun, keamanan server dan database TORQMETRA tetap harus dijaga.

### Prompt Injection Protection

Input pengguna, gambar, hasil OCR, artikel, dan dokumen harus dianggap sebagai data yang tidak tepercaya.

Ketentuan:

- Model tidak boleh mengubah instruksi sistem berdasarkan isi dokumen.
- Function calling harus dibatasi.
- Setiap argumen fungsi harus divalidasi.
- Hak akses harus diperiksa oleh backend.
- Model tidak boleh memperoleh akses SQL atau shell.
- Penggunaan tools harus dibatasi berdasarkan kebutuhan fitur.
- Hasil dari sumber eksternal harus diperiksa sebelum digunakan.

### Responsible AI

- AI harus mengakui keterbatasan informasi.
- AI tidak boleh mengarang spesifikasi kendaraan.
- AI harus membedakan data resmi dan perkiraan.
- AI tidak boleh memastikan kerusakan mekanis hanya berdasarkan foto.
- AI tidak boleh menggantikan pemeriksaan teknisi profesional apabila diperlukan.

## 7.21. AI Performance & Resource Management

Karena model berjalan pada perangkat keras sendiri, optimasi sumber daya menjadi bagian penting dalam implementasi.

### Performance Principles

- Gunakan model sesuai kemampuan perangkat.
- Hindari memuat beberapa model besar secara bersamaan.
- Gunakan quantized model apabila kualitasnya masih memenuhi kebutuhan.
- Batasi panjang context.
- Optimalkan ukuran gambar.
- Atur batas maksimum output.
- Gunakan streaming response apabila didukung.
- Terapkan antrean untuk mengatur request.
- Pantau RAM, VRAM, CPU, dan GPU.
- Batasi concurrent requests berdasarkan kapasitas perangkat.

### User Access Management

AI Assistant tetap gratis bagi seluruh pengguna TORQMETRA.

Namun, untuk menjaga ketersediaan, sistem dapat menerapkan batas penggunaan yang wajar berdasarkan kapasitas server.

Contohnya:
- Membatasi jumlah request bersamaan.
- Mengatur antrean pemrosesan.
- Membatasi ukuran gambar.
- Menampilkan status ketika model sedang sibuk.
- Memberikan pesan ketika layanan AI sementara tidak tersedia.

Pembatasan tersebut bertujuan menjaga performa dan bukan mekanisme pembayaran atau premium subscription.

## 7.22. AI Infrastructure & Free Access Limitations

Local inference memungkinkan TORQMETRA menghindari biaya API, tetapi layanan AI tetap membutuhkan komputer atau server yang aktif.

### Development Environment

Pada tahap pengembangan, model dapat dijalankan pada komputer developer menggunakan Ollama.

### Production Environment

Untuk melayani pengguna melalui website publik, model harus berjalan pada server yang dapat diakses backend TORQMETRA.

Pilihan implementasi:
- Menggunakan komputer atau server milik sendiri.
- Menggunakan hardware yang sudah tersedia.
- Menjalankan model secara lokal pada mesin yang dikelola proyek.
- Mengevaluasi optimasi model agar bisa dijalankan dengan sumber daya lebih kecil.

### Important Limitation

Tidak ada jaminan bahwa layanan AI multimodal yang selalu aktif, dapat menangani banyak pengguna sekaligus, dan memiliki kualitas model tinggi dapat disediakan secara permanen tanpa sumber daya komputasi.

Oleh karena itu, TORQMETRA tidak boleh menjanjikan kapasitas AI tanpa batas.

Apabila infrastruktur inference sedang tidak tersedia:
- Katalog kendaraan tetap dapat digunakan.
- Automotive Encyclopedia tetap dapat diakses.
- Fitur perbandingan tetap berjalan.
- AI Assistant menampilkan status layanan yang sedang tidak tersedia.
- Tidak ada fallback ke API berbayar.

## 7.23. Deferred Technologies & AI Decisions

| Technology / Approach | Status | Reason |
|---|---|---|
| Qwen3-VL 8B Instruct | Selected baseline | Multimodal dan lebih praktis untuk pengujian lokal |
| Qwen4-35B-A3B | Advanced candidate | Kebutuhan hardware lebih besar |
| Ollama | Selected runtime | Local inference tanpa API billing |
| OpenAI API | Not selected | Mengharuskan biaya API untuk penggunaan aplikasi |
| Claude API | Not selected | Mengharuskan biaya API |
| Gemini API | Not selected | Tidak menjadi fondasi yang dijamin gratis |
| Hugging Face Paid Inference | Not selected | Tidak sesuai free-only requirement |
| Cloud-hosted AI | Not selected as primary | Bergantung pada biaya atau kuota provider |
| Dedicated Vector Database | Deferred | Belum dibutuhkan pada tahap awal |
| pgvector | Future option | Ekstensi PostgreSQL yang dapat dievaluasi |
| PyTorch | Deferred | Untuk kebutuhan pengembangan ML khusus |
| Custom Model Training | Deferred | Belum ada kebutuhan dan dataset yang memadai |
| Fine-tuning | Deferred | Prompt, RAG, dan evaluasi diprioritaskan terlebih dahulu |
| Paid AI Fallback | Not allowed | Bertentangan dengan kebijakan gratis |
| Autonomous AI Agents | Not selected initially | Workflow terkendali lebih mudah diuji dan diamankan |

## 7.24. Final AI & Machine Learning Stack

| Category | Selected Technology |
|---|---|
| AI Model | Qwen3-VL 8B Instruct |
| Advanced Model Candidate | Qwen4-35B-A3B |
| Model License | Apache 2.0 for selected Qwen model versions |
| AI Runtime | Ollama |
| Backend Integration | NestJS + Ollama JavaScript Library |
| Multimodal Processing | Text + Image Input |
| Function Calling | Ollama Tool Calling |
| Structured Response | JSON Schema + Zod |
| Knowledge Architecture | RAG |
| Structured Knowledge Retrieval | PostgreSQL |
| Document Search | PostgreSQL Full-Text Search |
| Semantic Search | pgvector selectively |
| Specialized Processing | Python selectively |
| AI Deployment | Local / Self-Hosted Inference |
| AI Cost Model | No paid API and no per-token billing |

### Final Decision

TORQMETRA menggunakan pendekatan Open-Weight AI dan Local Inference sebagai fondasi AI Assistant.

Qwen3-VL 8B Instruct menjadi baseline model awal karena menyediakan kemampuan teks dan gambar dengan ukuran model yang lebih praktis untuk pengujian lokal. Qwen4-35B-A3B menjadi kandidat lanjutan yang dapat dievaluasi apabila perangkat keras mencukupi.

Ollama digunakan untuk menjalankan model secara lokal, sedangkan backend NestJS bertanggung jawab atas integrasi, pemrosesan input, pengelolaan tools, validasi hasil, dan komunikasi dengan frontend.

AI Assistant akan menggabungkan kemampuan multimodal, function calling, structured outputs, serta RAG untuk memanfaatkan katalog kendaraan dan automotive knowledge repository TORQMETRA.

Semua fitur AI dirancang agar dapat diakses secara gratis oleh pengguna. Tidak ada ketergantungan pada API berbayar, layanan pay-per-token, atau fallback berbayar.

**Prinsip akhir: TORQMETRA membangun AI Assistant yang informatif, user-friendly, multimodal, berbasis sumber pengetahuan yang dapat diverifikasi, dan tidak mengharuskan pengguna membayar untuk mengakses fitur AI.**

### Official References

- [Qwen3-VL — Official GitHub](https://github.com/QwenLM/Qwen3-VL)
- [Qwen3-VL 8B Instruct — Hugging Face](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)
- [Qwen4 — Official GitHub](https://github.com/QwenLM/Qwen4)
- [Qwen4-35B-A3B — Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Qwen4-35B-A3B — License](https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/LICENSE)
- [Ollama — Official Website](https://ollama.com/)
- [Ollama — Model Library](https://ollama.com/library)
- [Ollama — Qwen3-VL](https://ollama.com/library/qwen3-vl)
- [Ollama — Qwen4](https://ollama.com/library/qwen4)
- [Ollama — Pricing](https://ollama.com/pricing)
- [Ollama — JavaScript Library](https://github.com/ollama/ollama-js)
- [Ollama — API Documentation](https://github.com/ollama/ollama/blob/main/docs/api.md)
- [Ollama — Structured Outputs](https://github.com/ollama/ollama/blob/main/docs/capabilities/structured-outputs.mdx)
- [PostgreSQL — Full Text Search](https://www.postgresql.org/docs/current/textsearch.html)
- [pgvector — PostgreSQL Vector Search](https://github.com/pgvector/pgvector)

# 08. 3D & Interactive Experience

**Status:** Draft for Review

## 8.1. 3D & Interactive Experience Overview

3D & Interactive Experience merupakan bagian teknologi yang digunakan untuk menghadirkan pengalaman visual dan interaktif berbasis objek tiga dimensi pada TORQMETRA.

Sebagai automotive knowledge platform, TORQMETRA tidak hanya menampilkan informasi kendaraan dalam bentuk teks dan gambar. Platform ini juga dirancang agar pengguna dapat berinteraksi dengan objek kendaraan, melihat detail visual, mengeksplorasi komponen, dan merasakan pengalaman simulasi berkendara.

Teknologi 3D akan digunakan secara selektif pada fitur yang benar-benar memberikan nilai tambah bagi pengguna.

Teknologi utama yang dipilih:

| Component | Technology | Responsibility |
|---|---|---|
| 3D Engine | Three.js 0.187.x | Rendering objek dan scene 3D |
| React Integration | React Three Fiber 9.x | Mengintegrasikan Three.js dengan React |
| 3D Utilities | React Three Drei 10.x | Menyediakan helper dan komponen pendukung |
| 3D Modeling | Blender | Membuat dan mengoptimalkan model 3D |
| 3D Asset Format | glTF / GLB | Format distribusi objek 3D |
| Physics Engine | Rapier 3D | Mengelola collision dan rigid-body physics |
| React Physics Integration | @react-three/rapier 2.x | Integrasi Rapier dengan React Three Fiber |
| Graphics API | WebGL 2 | Baseline rendering pada browser |
| Advanced Graphics | WebGPU | Evaluasi peningkatan rendering di masa mendatang |

**Prinsip utama:** Seluruh library dan tools 3D yang digunakan harus tersedia secara gratis dan memiliki lisensi yang sesuai. Implementasi 3D harus mempertimbangkan performa perangkat pengguna, terutama laptop dan smartphone dengan keterbatasan GPU dan memori.

## 8.2. 3D Engine — Three.js

**Three.js** dipilih sebagai 3D engine utama TORQMETRA.

Three.js merupakan JavaScript library untuk membangun dan menampilkan pengalaman 3D pada browser menggunakan teknologi grafis web.

Three.js menyediakan berbagai kemampuan seperti:

- Scene management.
- Camera management.
- Geometry dan mesh.
- Material dan texture.
- Lighting.
- Shadows.
- Object interaction.
- Loading 3D assets.
- Rendering melalui WebGL dan dukungan WebGPU.

### Alasan Pemilihan

- Terintegrasi dengan ekosistem JavaScript dan TypeScript.
- Cocok untuk aplikasi web berbasis Next.js.
- Mendukung objek dan model kendaraan dengan detail visual.
- Memiliki ekosistem library dan komunitas yang luas.
- Mendukung format glTF dan GLB.
- Memungkinkan pengembangan visualizer dan pengalaman 3D interaktif.
- Open-source dan menggunakan MIT License.

### Perbandingan 3D Engine

| Technology | Characteristics | Decision |
|---|---|---|
| Three.js | Fleksibel, ringan, dan memiliki ekosistem React yang kuat | **Selected** |
| Babylon.js | Engine 3D lengkap dengan fitur game development, physics integration, dan WebGPU | Alternative |
| Unity | Game engine lengkap dengan kebutuhan build dan runtime tersendiri | Not selected |
| Unreal Engine | Game engine dengan kemampuan grafis tingkat tinggi dan kebutuhan komputasi besar | Not selected |
| PlayCanvas | Web-based 3D engine dengan editor dan ekosistem tersendiri | Alternative |

### Mengapa Three.js dibandingkan Babylon.js?

Babylon.js merupakan alternatif yang kuat, terutama ketika aplikasi membutuhkan fitur game engine yang lebih lengkap dalam satu ekosistem.

Namun, TORQMETRA sudah menggunakan Next.js, React, dan TypeScript sebagai fondasi frontend. Three.js yang diintegrasikan melalui React Three Fiber memungkinkan scene 3D dikembangkan menggunakan pendekatan komponen React.

Dengan demikian, integrasi dengan UI, state, dan struktur aplikasi menjadi lebih konsisten.

Babylon.js tidak dianggap lebih buruk. Teknologi tersebut hanya tidak dipilih sebagai engine utama karena kebutuhan integrasi TORQMETRA lebih cocok dengan ekosistem React.

## 8.3. React Three Fiber — React Integration

**React Three Fiber (R3F)** dipilih sebagai integrasi utama antara Three.js dan React.

React Three Fiber merupakan React renderer untuk Three.js yang memungkinkan developer membangun scene 3D dengan pendekatan deklaratif dan reusable components.

Alasan pemilihan:

- Terintegrasi dengan React.
- Mendukung TypeScript.
- Memungkinkan objek 3D dibangun melalui komponen.
- Mempermudah pengelolaan state dan interaksi.
- Mendukung reusable 3D components.
- Mempermudah integrasi dengan aplikasi Next.js.
- Dapat menggunakan ekosistem Three.js.

### Version Compatibility

Baseline kompatibilitas yang digunakan:

| Package | Version Baseline |
|---|---|
| React | 19.3.x |
| Three.js | 0.187.x |
| @react-three/fiber | 9.8.x |
| @react-three/drei | 10.7.x |

Versi tersebut dipilih berdasarkan kompatibilitas ekosistem React 19 yang sudah digunakan pada Section 03.

**Ketentuan:**

- Gunakan React Three Fiber 9.x yang kompatibel dengan React 19.
- Gunakan Drei 10.x yang kompatibel dengan Fiber 9.
- Hindari menggabungkan versi mayor yang tidak kompatibel.
- React Three Fiber 10 yang masih berstatus prerelease tidak digunakan sebagai fondasi awal.
- Seluruh dependency harus dikunci pada versi yang telah diuji melalui package lock.

## 8.4. Drei — 3D Utilities & Helpers

TORQMETRA menggunakan **@react-three/drei** sebagai library pendukung React Three Fiber.

Drei menyediakan kumpulan helper dan abstraksi yang mempermudah pengembangan scene 3D.

Contoh kemampuan yang relevan:

| Utility | Purpose |
|---|---|
| OrbitControls | Mengatur rotasi, zoom, dan pergerakan kamera |
| PerspectiveCamera | Mengatur perspektif kamera |
| Environment | Mengatur lingkungan pencahayaan |
| useGLTF | Memuat model kendaraan dari GLB/glTF |
| ContactShadows | Menghasilkan bayangan pendukung |
| Html | Menampilkan elemen HTML yang terhubung dengan objek 3D |
| Loader Components | Menangani proses pemuatan asset |

Alasan pemilihan:

- Mengurangi kebutuhan membuat helper dasar dari awal.
- Menyediakan komponen yang dapat digunakan kembali.
- Mempercepat pengembangan vehicle viewer.
- Mendukung pengelolaan kamera dan asset.
- Tersedia secara gratis dengan MIT License.

**Ketentuan penggunaan:**

Gunakan hanya helper yang memang dibutuhkan. Tidak seluruh library harus dimasukkan atau digunakan dalam satu scene.

Komponen yang tidak digunakan tidak boleh menjadi alasan untuk menambah dependency secara berlebihan.

## 8.5. 3D Rendering & Graphics Technology

Three.js menjadi lapisan utama untuk menampilkan objek 3D melalui browser.

TORQMETRA menggunakan WebGL 2 sebagai baseline graphics API karena merupakan jalur rendering yang dipelihara dan direkomendasikan untuk penggunaan WebGL.

### WebGL 2

WebGL 2 digunakan untuk:

- Menampilkan objek kendaraan.
- Mengatur material dan texture.
- Menampilkan lighting dan shadow.
- Menampilkan scene showroom.
- Mendukung interaksi dengan objek.
- Menjalankan pengalaman 3D pada browser yang kompatibel.

### WebGPU

WebGPU merupakan teknologi grafis web yang lebih modern dan berpotensi memberikan kemampuan rendering serta komputasi GPU yang lebih baik.

Three.js telah menyediakan WebGPURenderer dengan kemampuan fallback ke backend WebGL 2.

Namun, dokumentasi Three.js masih mencatat WebGPURenderer sebagai teknologi eksperimental yang belum sepenuhnya menggantikan jalur WebGL 2.

**Decision:**

- WebGL 2 digunakan sebagai baseline.
- WebGPU menjadi teknologi yang dievaluasi pada tahap selanjutnya.
- Jangan mewajibkan seluruh pengguna memiliki perangkat yang mendukung WebGPU.
- Fitur utama harus tetap memiliki fallback yang dapat digunakan.

## 8.6. Blender — 3D Modeling & Asset Creation

**Blender** dipilih sebagai software utama untuk membuat, mengedit, dan mengoptimalkan model 3D TORQMETRA.

Blender merupakan open-source 3D creation software yang dapat digunakan untuk modeling, material creation, texturing, lighting, serta berbagai kebutuhan produksi aset 3D.

### Potential Use Cases

- Membuat model kendaraan.
- Membuat model komponen otomotif.
- Membuat model interior kendaraan.
- Membuat bagian mesin.
- Membuat model lingkungan dan racing track.
- Mengoptimalkan geometry.
- Membuat material dan texture.
- Mengekspor model ke format GLB.

### Mengapa Blender?

- Gratis dan open-source.
- Tidak membutuhkan langganan.
- Mendukung ekspor glTF dan GLB.
- Memiliki fitur modeling dan texturing yang lengkap.
- Dapat digunakan untuk kebutuhan proyek personal maupun komersial.
- Cocok untuk membuat asset orisinal TORQMETRA.

### Asset Creation Principles

Model 3D perlu dibuat sesuai kebutuhan visual dan interaksi.

Contohnya, model mobil untuk vehicle viewer membutuhkan detail yang cukup untuk dilihat dari berbagai sudut.

Sementara itu, model kendaraan untuk simulator membutuhkan struktur tambahan seperti:

- Chassis.
- Wheel positions.
- Wheel pivot.
- Body components.
- Collider references.
- Camera reference points.

Model kendaraan untuk kebutuhan visual dan simulasi tidak harus menggunakan tingkat detail yang sama.

## 8.7. glTF / GLB — 3D Asset Format

TORQMETRA menggunakan **glTF 2.0** sebagai format standar distribusi model 3D.

Untuk penggunaan utama pada website, format yang diprioritaskan adalah **GLB**.

glTF merupakan format 3D yang dirancang untuk pengiriman dan pemuatan aset secara efisien pada aplikasi web maupun aplikasi lainnya.

### GLB Advantages

- Mendukung geometry dan mesh.
- Mendukung material dan texture.
- Mendukung hierarchy objek.
- Mendukung camera dan scene information.
- Mendukung animasi yang disimpan pada asset.
- Memungkinkan berbagai resource disimpan dalam satu file binary.
- Memiliki dukungan pada Three.js melalui GLTFLoader.

### Asset Workflow

```text
Blender
   |
   v
3D Modeling
   |
   v
Material & Texture
   |
   v
Geometry Optimization
   |
   v
Export as GLB
   |
   v
Three.js / React Three Fiber
   |
   v
Interactive 3D Experience
```

### Asset Format Rules

- Gunakan GLB sebagai format distribusi utama.
- Gunakan glTF apabila terdapat kebutuhan resource terpisah.
- Hindari file model yang terlalu besar.
- Optimalkan geometry dan texture.
- Pastikan struktur objek sesuai kebutuhan interaksi.
- Validasi model sebelum digunakan pada website.
- Pertahankan file sumber Blender untuk proses pembaruan.

glTF merupakan royalty-free specification. Namun, hal ini tidak berarti seluruh file model 3D yang ditemukan di internet otomatis bebas hak cipta atau boleh digunakan.

## 8.8. Free 3D Assets & Licensing Policy

TORQMETRA menetapkan bahwa kebutuhan aset 3D juga harus mengikuti prinsip gratis.

Software modeling yang gratis tidak otomatis membuat semua model yang tersedia di internet menjadi gratis untuk digunakan.

### Asset Sources

Aset 3D dapat diperoleh melalui:

1. Membuat model sendiri menggunakan Blender.
2. Menggunakan model open-source dengan lisensi yang memperbolehkan penggunaan dan distribusi.
3. Menggunakan model dengan lisensi CC0.
4. Menggunakan model dengan lisensi CC BY apabila atribusi dapat dipenuhi dan ketentuan penggunaannya sesuai.
5. Mengembangkan model sederhana dari bentuk dan komponen yang dibuat sendiri.

### Licensing Rules

- Tidak menggunakan model yang mengharuskan pembayaran.
- Tidak menggunakan asset marketplace berbayar.
- Tidak menggunakan model dengan lisensi yang melarang distribusi atau penggunaan yang direncanakan.
- Hindari lisensi NonCommercial apabila TORQMETRA berpotensi dikembangkan menjadi produk komersial.
- Simpan informasi creator, source URL, dan license setiap asset eksternal.
- Penuhi kewajiban atribusi jika menggunakan model CC BY.
- Periksa hak penggunaan untuk logo, emblem, dan desain kendaraan bermerek.
- Jangan menggunakan hasil ripping dari game atau aplikasi komersial tanpa izin.

### Original Asset Priority

Model yang dibuat sendiri menggunakan Blender menjadi prioritas karena memberikan kontrol lebih baik terhadap:

- Kualitas model.
- Struktur komponen.
- Material.
- Ukuran file.
- Kebutuhan interaksi.
- Hak penggunaan aset.

Untuk model kendaraan yang menyerupai kendaraan produksi nyata, izin dan hak terkait desain serta merek tetap harus diperiksa secara terpisah.

## 8.9. Interactive Vehicle Viewer

Salah satu penerapan utama teknologi 3D TORQMETRA adalah **Interactive Vehicle Viewer**.

Fitur ini memungkinkan pengguna melihat dan mengeksplorasi kendaraan secara interaktif melalui model tiga dimensi.

### Planned Features

| Feature | Description |
|---|---|
| 360° Vehicle View | Memutar kendaraan untuk melihat berbagai sudut |
| Zoom & Camera Control | Memperbesar dan memperkecil objek |
| Color Selection | Mengganti warna kendaraan jika material tersedia |
| Component Hotspots | Menampilkan titik interaksi pada bagian kendaraan |
| Vehicle Details | Menampilkan informasi bagian yang dipilih |
| Interior Exploration | Mengeksplorasi bagian interior apabila model tersedia |
| Exterior Exploration | Melihat detail bagian luar kendaraan |
| Component Visualization | Menampilkan komponen tertentu secara visual |
| Variant Visualization | Menampilkan perbedaan varian apabila asset tersedia |

### Example User Experience

Pengguna membuka halaman detail kendaraan.

Kemudian pengguna dapat:

1. Melihat model kendaraan dalam tampilan 3D.
2. Memutar kendaraan menggunakan mouse atau layar sentuh.
3. Memperbesar bagian tertentu.
4. Memilih hotspot pada komponen.
5. Melihat informasi tentang komponen tersebut.
6. Menghubungkan informasi visual dengan spesifikasi kendaraan.

Data spesifikasi tetap diperoleh dari backend dan database TORQMETRA. Model 3D hanya berfungsi sebagai sarana visualisasi dan interaksi.

### Interactive Visualization Principles

- Interaksi harus mudah dipahami.
- Tersedia petunjuk kontrol.
- Mendukung mouse dan touch input.
- Tidak memaksa pengguna menggunakan 3D untuk mengakses informasi utama.
- Informasi penting tetap tersedia dalam bentuk teks.
- Sediakan fallback apabila browser atau perangkat tidak mendukung rendering 3D.

## 8.10. Interactive Automotive Components

Selain kendaraan secara keseluruhan, TORQMETRA dapat menggunakan 3D untuk membantu pengguna memahami komponen otomotif.

### Planned Features

- Engine component visualization.
- Brake system visualization.
- Transmission component visualization.
- Suspension system visualization.
- Drivetrain visualization.
- Exhaust system visualization.
- Vehicle chassis visualization.
- Electrical component visualization.

### Component Exploration

Model komponen dapat dibuat dengan beberapa bagian terpisah agar pengguna dapat memilih dan mengeksplorasi bagian tertentu.

Contohnya:

Pengguna membuka visualisasi mesin kendaraan, lalu memilih bagian seperti cylinder block, piston, crankshaft, atau camshaft.

Sistem menampilkan nama, fungsi, dan penjelasan komponen yang diambil dari Automotive Knowledge TORQMETRA.

### Advanced Visualization

Jika aset sudah disiapkan, fitur dapat dikembangkan menjadi:

- Exploded View.
- Cutaway View.
- Component Highlighting.
- Component Isolation.
- Part-by-Part Exploration.

Fitur tersebut membutuhkan model 3D dengan struktur bagian yang sesuai. Model yang hanya terdiri dari satu mesh tidak otomatis dapat menampilkan setiap komponen secara terpisah.

## 8.11. Rapier 3D — Physics Engine

Untuk kebutuhan fisika dan interaksi objek pada simulator, TORQMETRA memilih **Rapier 3D** sebagai kandidat physics engine utama.

Rapier merupakan physics engine open-source yang ditulis menggunakan Rust dan menyediakan binding untuk JavaScript, sehingga dapat dijalankan pada browser menggunakan WebAssembly.

Kemampuan Rapier meliputi:

- Rigid-body physics.
- Collision detection.
- Gravity.
- Forces dan impulses.
- Joint constraints.
- Ray casting.
- Vehicle controller.
- Physics simulation.

Alasan pemilihan:

- Gratis dan open-source dengan Apache 2.0 License.
- Mendukung JavaScript dan TypeScript.
- Memanfaatkan WebAssembly.
- Memiliki kemampuan physics simulation.
- Mendukung kebutuhan physics untuk aplikasi interaktif dan game.
- Memiliki vehicle controller untuk simulasi kendaraan berbasis chassis dan ray-cast wheels.

### React Integration

Untuk integrasi dengan React Three Fiber, TORQMETRA menggunakan:

**@react-three/rapier 2.x**

Library tersebut menyediakan integrasi Rapier ke dalam scene React Three Fiber.

Rapier digunakan hanya ketika suatu fitur membutuhkan simulasi fisika. Interactive Vehicle Viewer yang hanya menampilkan model tidak membutuhkan physics engine.

### Physics Use Cases

- Collision antarobjek.
- Physics kendaraan.
- Wheel contact.
- Suspension-like behavior.
- Ground collision.
- Obstacle interaction.
- Vehicle movement.
- Basic racing simulation.

### Physics Limitations

Rapier merupakan general-purpose physics engine. Penggunaan vehicle controller tidak otomatis menghasilkan simulasi kendaraan yang sama dengan simulator otomotif profesional.

Untuk mencapai perilaku kendaraan yang lebih mendekati kondisi nyata, diperlukan pengembangan dan kalibrasi tambahan seperti:

- Tire grip model.
- Steering response.
- Suspension tuning.
- Brake behavior.
- Engine torque curve.
- Transmission behavior.
- Drivetrain configuration.
- Aerodynamic effects.

Dengan demikian, Rapier menjadi fondasi fisika awal, sedangkan karakteristik handling kendaraan perlu dikembangkan dan diuji secara khusus.

## 8.12. Racing Simulation — Interactive Driving Experience

TORQMETRA memiliki fitur racing simulation sebagai salah satu pengalaman interaktif utama.

Fitur ini dirancang agar pengguna dapat mengendarai kendaraan, mencoba berbagai konfigurasi, serta mengikuti balapan berdasarkan aturan yang telah ditentukan.

### Simulation Components

| Component | Responsibility |
|---|---|
| Vehicle Model | Model 3D kendaraan |
| Vehicle Physics | Simulasi pergerakan dan handling |
| Track Environment | Lingkungan lintasan balap |
| Camera System | Perspektif kamera saat mengemudi |
| Input Controller | Input keyboard, mouse, atau controller yang didukung |
| Collision System | Interaksi kendaraan dan lingkungan |
| Race State | Pengelolaan kondisi balapan |
| Vehicle Configuration | Pengaturan karakteristik kendaraan |
| Race Rules | Aturan kompetisi dan kategori balapan |

### Race Modes

TORQMETRA mempertahankan dua pendekatan balapan:

**1. Structured Racing**

Balapan mengikuti aturan dan kelas kendaraan yang telah ditentukan.

Sistem dapat mengelompokkan kendaraan berdasarkan kategori dan parameter performa agar kompetisi lebih seimbang.

**2. Custom Racing**

Pengguna dapat melakukan balapan dengan pengaturan yang lebih bebas sesuai kebutuhan dan preferensi.

### Physics and Race Separation

Physics engine bertanggung jawab atas perilaku kendaraan dan interaksi fisik.

Sementara itu, race management bertanggung jawab terhadap:

- Pemilihan kendaraan.
- Klasifikasi kelas balapan.
- Aturan kompetisi.
- Pemilihan lintasan.
- Pengelolaan sesi.
- Pencatatan hasil balapan.

Keduanya harus dipisahkan agar aturan permainan tidak tercampur dengan perhitungan fisika kendaraan.

### Simulation Scope

Implementasi awal diprioritaskan pada pengalaman driving simulation berbasis browser dengan skala yang dapat dikelola.

Fokus awal:

- Single-player driving.
- Satu atau beberapa kendaraan dalam scene.
- Lintasan terbatas.
- Kontrol kendaraan dasar.
- Collision dan vehicle physics.
- Pengelolaan sesi balapan.

Multiplayer, sinkronisasi pemain, dan simulasi berskala besar tidak menjadi kewajiban pada tahap awal.

Jika fitur multiplayer dikembangkan, kebutuhan network synchronization, server-authoritative race state, dan validasi hasil kompetisi harus dirancang secara terpisah.

**Important:** Simulasi awal tidak boleh diklaim sebagai simulator profesional dengan akurasi fisika kendaraan nyata. Tingkat realisme harus dinilai berdasarkan pengujian dan kalibrasi.

## 8.13. Next.js Integration & Rendering Strategy

Three.js dan React Three Fiber digunakan sebagai bagian dari frontend Next.js yang sudah ditetapkan pada Section 03.

Namun, scene 3D membutuhkan akses browser dan graphics API, sehingga implementasinya harus dibatasi pada bagian yang memang memerlukan rendering interaktif.

### Rendering Strategy

| Component | Rendering Approach |
|---|---|
| Vehicle Information | Server Components |
| Vehicle Specifications | Server Components |
| Automotive Content | Server Components |
| Interactive 3D Viewer | Client Components |
| 3D Scene | Client-side rendering |
| Racing Simulation | Client-side rendering |
| 3D Controls | Client Components |

### Implementation Principles

- Gunakan `use client` pada entry point komponen 3D.
- Gunakan dynamic import dengan SSR disabled apabila diperlukan oleh library yang bergantung pada browser APIs.
- Jangan memasukkan seluruh halaman Next.js ke dalam Client Component hanya karena terdapat satu viewer 3D.
- Data kendaraan tetap dapat diambil melalui backend di sisi server.
- Informasi kendaraan disiapkan sebagai data yang dapat diberikan kepada komponen 3D.
- Tampilkan loading placeholder sebelum model berhasil dimuat.
- Tampilkan fallback ketika model gagal dimuat.
- Pisahkan scene 3D dengan komponen UI standar.

Pendekatan ini mempertahankan keuntungan Server Components dan membatasi JavaScript 3D hanya pada halaman atau fitur yang membutuhkannya.

## 8.14. 3D Performance Optimization

Penggunaan 3D dapat meningkatkan beban GPU, memori, dan ukuran asset.

Karena itu, optimasi harus menjadi bagian dari pengembangan sejak awal.

### Asset Optimization

- Mengurangi polygon yang tidak diperlukan.
- Mengoptimalkan texture resolution.
- Menggunakan format GLB.
- Menggunakan geometry compression jika diperlukan.
- Menggunakan texture compression apabila kompatibel.
- Menghapus mesh dan material yang tidak digunakan.
- Menggunakan model detail berbeda sesuai kebutuhan tampilan.

### Rendering Optimization

- Lazy loading pada komponen 3D.
- Memuat model ketika fitur dibutuhkan.
- Menghindari rendering scene yang tidak terlihat.
- Menggunakan on-demand rendering untuk viewer statis.
- Membatasi pixel ratio.
- Mengoptimalkan lighting dan shadow.
- Menggunakan instancing untuk objek berulang apabila sesuai.
- Mengelola dan membersihkan resource yang tidak lagi digunakan.

### Performance Strategy

Model 3D yang digunakan pada halaman katalog tidak harus memiliki tingkat detail yang sama dengan model simulator.

Contohnya:

- Model katalog menggunakan detail rendah hingga menengah.
- Model detail kendaraan menggunakan kualitas visual lebih tinggi.
- Model simulator menggunakan geometri dan collider yang disesuaikan dengan kebutuhan fisika.

Dengan pendekatan ini, TORQMETRA dapat menjaga pengalaman 3D tanpa mengirim seluruh aset berukuran besar pada setiap halaman.

## 8.15. Responsive Design, Accessibility & Compatibility

Pengalaman 3D harus dapat digunakan pada berbagai ukuran layar dan perangkat.

### Responsive Support

- Desktop dan laptop.
- Tablet.
- Smartphone.

Kontrol harus menyesuaikan jenis perangkat.

Contohnya:

- Mouse drag untuk rotasi pada desktop.
- Touch drag untuk rotasi pada smartphone.
- Pinch gesture untuk zoom jika didukung.
- Tombol kontrol alternatif untuk aksesibilitas.

### Accessibility

Canvas 3D tidak boleh menjadi satu-satunya sarana untuk menyampaikan informasi.

Ketentuan:

- Nama kendaraan dan spesifikasi tetap tersedia dalam teks HTML.
- Setiap hotspot memiliki nama yang dapat dibaca.
- Informasi penting tidak hanya dibedakan menggunakan warna.
- Kontrol memiliki label dan petunjuk.
- Pengguna dapat mengakses informasi penting tanpa harus berinteraksi dengan objek 3D.
- Sediakan fallback berupa gambar atau informasi 2D.

### Device Compatibility

Sebelum menampilkan pengalaman 3D, aplikasi harus memperhatikan kemampuan perangkat dan browser.

Jika perangkat tidak mendukung atau tidak mampu menjalankan scene dengan baik, sistem harus menyediakan alternatif tampilan yang lebih ringan.

## 8.16. 3D Assets, Storage & Delivery

Model 3D dan file texture tidak disimpan langsung sebagai binary besar di dalam tabel PostgreSQL.

Sesuai pendekatan pada Section 05, PostgreSQL digunakan untuk menyimpan metadata dan referensi asset, sedangkan file 3D dikelola melalui media storage.

### Storage Responsibility

| Component | Responsibility |
|---|---|
| PostgreSQL | Metadata, ownership, license information, dan file reference |
| Object Storage | Menyimpan GLB, texture, dan asset pendukung |
| Frontend | Memuat asset sesuai kebutuhan scene |
| Backend | Mengelola akses dan metadata asset |

### Asset Management Data

Setiap asset sebaiknya memiliki:

- Asset ID.
- File name.
- Asset type.
- Related vehicle atau component.
- File format.
- File size.
- Creator.
- Source URL.
- License type.
- Attribution requirement.
- Version information.

### Delivery Principles

- Asset tidak boleh diunduh seluruhnya ketika halaman pertama kali dibuka.
- Gunakan lazy loading sesuai kebutuhan.
- Pastikan file asset dapat diakses secara aman.
- File yang tidak digunakan harus dapat diperbarui atau dihapus melalui mekanisme pengelolaan asset.
- Jangan memasukkan file model besar secara langsung ke source code frontend.

Lokasi deployment dan penyedia object storage akan ditentukan lebih lanjut pada Section 10 — Infrastructure & Deployment.

## 8.17. Motion & Animation Separation

Bagian ini berfokus pada model 3D, rendering, interaksi objek, serta physics simulation.

Sementara itu, sistem motion dan animation secara lebih luas akan dibahas pada Section 09 — Motion & Animation.

Contoh batas pembahasan:

| Function | Section |
|---|---|
| 3D vehicle model | Section 08 |
| 3D camera interaction | Section 08 |
| Object selection and hotspots | Section 08 |
| Physics and collision | Section 08 |
| Racing simulation physics | Section 08 |
| UI transitions | Section 09 |
| Scroll-based storytelling | Section 09 |
| Hero motion effects | Section 09 |
| Page transitions | Section 09 |
| Cinematic animation direction | Section 09 |

Animasi yang melekat pada model 3D dapat menjadi bagian asset pipeline. Namun, pendekatan motion design dan efek antarmuka tetap ditetapkan secara terpisah.

## 8.18. Deferred Technologies & 3D Decisions

Teknologi dan pendekatan berikut belum menjadi bagian utama implementasi awal.

| Technology / Approach | Status | Reason |
|---|---|---|
| Three.js | Selected | 3D engine utama |
| React Three Fiber | Selected | Integrasi dengan React |
| Drei | Selected | Helper dan utility 3D |
| Blender | Selected | Pembuatan dan optimasi asset |
| glTF / GLB | Selected | Format model 3D |
| Rapier 3D | Selected for physics needs | General-purpose physics engine |
| @react-three/rapier | Selected for React integration | Integrasi physics pada scene React |
| Babylon.js | Alternative | Engine 3D yang kuat, tetapi bukan pilihan utama ekosistem React |
| WebGPU | Future evaluation | Masih perlu pengujian kompatibilitas dan stabilitas |
| Unity | Not selected | Tidak diperlukan untuk fondasi 3D web awal |
| Unreal Engine | Not selected | Kebutuhan komputasi dan kompleksitas terlalu tinggi |
| Paid 3D Asset Marketplace | Not allowed | Tidak sesuai kebijakan free-only |
| Paid 3D Plugins | Not allowed | Menghindari biaya lisensi dan langganan |
| Dedicated Simulation Engine | Deferred | Dievaluasi jika simulasi kendaraan berkembang lebih kompleks |
| Multiplayer Racing | Deferred | Memerlukan arsitektur network simulation tersendiri |

## 8.19. Final 3D & Interactive Experience Stack

Berikut teknologi utama yang ditetapkan untuk kebutuhan 3D TORQMETRA:

| Category | Selected Technology |
|---|---|
| 3D Engine | Three.js 0.187.x |
| React Integration | React Three Fiber 9.x |
| 3D Utilities | @react-three/drei 10.x |
| 3D Modeling | Blender |
| 3D Asset Format | glTF 2.0 / GLB |
| Rendering Baseline | WebGL 2 |
| Advanced Rendering | WebGPU selectively in the future |
| Physics Engine | Rapier 3D |
| React Physics Integration | @react-three/rapier 2.x |
| Asset Compression | Draco / Meshopt / KTX2 selectively |
| Asset Storage | External Object Storage |
| Rendering Strategy | Client-side 3D Scene + Next.js Server Components for content |
| Asset Licensing | Original Assets / CC0 / Permissive Licenses |
| Development Cost | Free Software and Open-Source Libraries |

### Final Decision

TORQMETRA menggunakan Three.js sebagai fondasi utama untuk pengembangan 3D dan Interactive Experience.

React Three Fiber digunakan agar Three.js dapat terintegrasi dengan ekosistem React dan Next.js. Drei menyediakan helper tambahan untuk mempermudah pengembangan scene dan interaksi objek.

Blender digunakan untuk pembuatan serta optimasi model kendaraan dan komponen otomotif. Format glTF dan GLB menjadi standar distribusi aset 3D.

Untuk kebutuhan simulator, Rapier 3D digunakan sebagai physics engine yang dapat dikembangkan dengan konfigurasi kendaraan sesuai kebutuhan. Integrasinya dengan React Three Fiber menggunakan @react-three/rapier.

Seluruh teknologi dipilih dengan memperhatikan kebijakan gratis TORQMETRA. Tidak ada ketergantungan pada software berbayar, plugin premium, atau marketplace model 3D berbayar.

Implementasi 3D dikembangkan secara bertahap, dimulai dari Interactive Vehicle Viewer dan Component Visualization, kemudian dilanjutkan dengan Racing Simulation sesuai kesiapan aset dan perangkat keras.

**Prinsip akhir: pengalaman 3D TORQMETRA harus interaktif, informatif, responsif, efisien, dan dapat digunakan tanpa mewajibkan pengguna membayar untuk mengakses fitur utama.**

### Official References

- [Three.js — Official Website](https://threejs.org/)
- [Three.js — Documentation](https://threejs.org/docs/)
- [Three.js — License](https://threejs.org/license/)
- [Three.js — WebGPU Renderer](https://threejs.org/manual/pages/webgpurenderer.html)
- [React Three Fiber — Official Documentation](https://r3f.docs.pmnd.rs/)
- [React Three Fiber — Introduction](https://r3f.docs.pmnd.rs/getting-started/introduction)
- [React Three Drei — Official Documentation](https://drei.docs.pmnd.rs/)
- [React Three Rapier — Official Documentation](https://pmndrs.github.io/react-three-rapier/)
- [Rapier — Official Documentation](https://rapier.rs/docs/)
- [Rapier — JavaScript Vehicle Controller](https://rapier.rs/docs/user_guides/javascript/character_controller/)
- [Blender — Official Website](https://www.blender.org/)
- [Blender — License & Artwork Usage](https://www.blender.org/about/license/)
- [Blender — glTF Export Documentation](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html)
- [Khronos — glTF 2.0 Specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Three.js — GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)
- [Next.js — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js — Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading)

# 09. Motion & Animation

**Status:** Draft for Review

## 9.1. Motion & Animation Overview

Motion & Animation merupakan bagian teknologi yang digunakan untuk menciptakan gerakan, transisi, dan respons visual pada antarmuka TORQMETRA.

Tujuannya bukan sekadar membuat website terlihat bergerak, tetapi membantu pengguna memahami interaksi, perpindahan informasi, dan hubungan antarbagian aplikasi.

Sebagai automotive knowledge platform, TORQMETRA membutuhkan pengalaman visual yang modern dan interaktif, tetapi tetap nyaman digunakan untuk membaca informasi dan mengeksplorasi katalog kendaraan.

TORQMETRA menggunakan pendekatan **Hybrid Motion System**, yaitu menggabungkan teknologi animasi native browser dengan library khusus sesuai tingkat kompleksitas animasi.

### Main Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| Native Animation | CSS Transitions & Keyframes | Animasi sederhana dan micro-interactions |
| React Animation | Motion for React | Animasi UI berbasis state dan interaksi |
| Advanced Animation | GSAP 3.13+ | Timeline dan animasi kompleks |
| Scroll Animation | GSAP ScrollTrigger | Scroll-based storytelling |
| Carousel | Embla Carousel 8.6.x | Pengelolaan carousel |
| Carousel Autoplay | Embla Autoplay Plugin | Perpindahan slide otomatis |
| Accessibility | prefers-reduced-motion | Menghormati preferensi pengurangan gerakan |
| Animation Assets | CSS / SVG / Original Assets | Elemen visual animasi |

**Prinsip utama:** Animasi harus mendukung pengalaman pengguna, bukan mengganggu aktivitas utama. Semua library dan fitur animasi yang digunakan harus tersedia secara gratis dan tidak membutuhkan subscription atau plugin premium.

## 9.2. Motion Design Principles

Motion design TORQMETRA mengikuti karakter visual yang sudah ditetapkan pada Design.md.

Arah desain tetap mempertahankan:
- Modern dan minimalis.
- Automotive technology character.
- Dark-oriented interface dengan aksen biru.
- Gerakan yang halus dan terkontrol.
- Interaksi yang terasa responsif.
- Animasi yang tidak berlebihan.

### Motion Intensity

TORQMETRA menggunakan tingkat animasi **Balanced Motion**.

Artinya, animasi harus cukup terasa untuk memberikan pengalaman interaktif, tetapi tidak mendominasi perhatian pengguna.

Contohnya:

- Button memberikan respons ketika di-hover atau ditekan.
- Card memberikan perubahan visual ketika dipilih.
- Konten muncul secara bertahap ketika memasuki viewport.
- Hero carousel berpindah dengan transisi halus.
- Elemen kendaraan dapat memiliki efek visual yang lebih dinamis.
- Scroll storytelling menghubungkan beberapa bagian konten secara visual.

### Motion Principles

| Principle | Description |
|---|---|
| Purposeful Motion | Setiap animasi harus memiliki tujuan |
| Consistent Timing | Durasi dan easing harus konsisten |
| Smooth Transition | Perpindahan visual tidak terasa mendadak |
| Responsive Interaction | Animasi merespons tindakan pengguna |
| Performance First | Animasi tidak menghambat interaksi |
| Accessibility | Mendukung pengguna yang membutuhkan reduced motion |
| Visual Hierarchy | Animasi membantu mengarahkan perhatian |

Animasi tidak boleh digunakan hanya untuk memenuhi ruang kosong atau membuat halaman terlihat ramai.

## 9.3. CSS Transitions & Keyframes — Native Animation

CSS menjadi pilihan pertama untuk animasi sederhana.

CSS sudah tersedia pada browser sehingga TORQMETRA tidak membutuhkan library tambahan untuk seluruh jenis animasi.

### CSS Transitions

CSS Transitions digunakan untuk perubahan visual yang terjadi akibat perubahan state atau interaksi pengguna.

Contoh:
- Button hover.
- Card hover.
- Border transition.
- Background transition.
- Color transition.
- Icon movement.
- Focus state.
- Dropdown appearance.

### CSS Keyframes

CSS Keyframes digunakan untuk animasi yang membutuhkan rangkaian gerakan tertentu.

Contoh:
- Loading indicator.
- Skeleton loading.
- Subtle pulse.
- Small decorative motion.
- Continuous visual effect yang memang diperlukan.

### Why CSS First?

- Tidak memerlukan dependency tambahan.
- Ringan untuk animasi sederhana.
- Didukung secara luas oleh browser modern.
- Mudah dipelihara.
- Dapat memanfaatkan hardware acceleration pada properti tertentu.

### Implementation Rules

- Gunakan CSS untuk animasi sederhana.
- Prioritaskan `transform` dan `opacity` untuk animasi yang sering berjalan.
- Hindari menganimasikan properti yang menyebabkan layout recalculation secara berlebihan.
- Jangan menggunakan animasi infinite tanpa tujuan.
- Pastikan hover dan focus memiliki tampilan yang konsisten.

CSS menjadi baseline sebelum mempertimbangkan penggunaan library animasi tambahan.

## 9.4. Motion for React — UI Animation

**Motion for React** dipilih sebagai library utama untuk animasi antarmuka yang terintegrasi dengan React.

Motion sebelumnya dikenal sebagai Framer Motion. Library ini memungkinkan animasi dibangun melalui komponen React, props, state, dan hooks.

Package yang digunakan adalah `motion`, dengan import React melalui `motion/react`.

### Capabilities

| Feature | Responsibility |
|---|---|
| Enter Animations | Mengatur animasi ketika elemen muncul |
| Exit Animations | Mengatur animasi ketika elemen dihapus |
| Hover Animations | Memberikan respons visual ketika pointer berada pada elemen |
| Tap Animations | Memberikan respons ketika tombol atau elemen ditekan |
| Drag Gestures | Mendukung interaksi drag |
| Layout Animations | Menganimasikan perubahan layout |
| Scroll Animations | Menghubungkan animasi dengan posisi scroll |
| Spring Animation | Menghasilkan transisi dengan karakteristik gerakan spring |

### Use Cases in TORQMETRA

- Button interactions.
- Navigation transitions.
- Dropdown dan menu.
- Modal appearance.
- Card interactions.
- Tab transitions.
- Content entrance.
- Notification appearance.
- Loading state.
- State-based UI animation.

### Why Motion?

- Dirancang untuk React.
- Mendukung TypeScript.
- Memiliki pendekatan deklaratif.
- Dapat menghubungkan animasi dengan state dan props.
- Mendukung gesture dan layout animation.
- Memiliki dukungan reduced motion.
- Menggunakan lisensi MIT pada core library.

### Version & Licensing

Gunakan rilis stabil Motion yang kompatibel dengan React 19 dan Next.js 16 saat implementasi.

Tidak perlu menggunakan fitur Motion+ atau layanan premium.

**Important:** Motion core merupakan library MIT. Namun, produk tambahan seperti Motion+ dan fitur premium yang ditawarkan secara terpisah tidak menjadi bagian dari dependency TORQMETRA.

## 9.5. GSAP — Advanced Animation

**GSAP (GreenSock Animation Platform)** dipilih sebagai teknologi untuk animasi kompleks yang membutuhkan timeline dan pengaturan urutan gerakan secara presisi.

GSAP memungkinkan developer mengatur beberapa animasi dalam satu timeline, menghubungkan animasi dengan event, dan mengontrol gerakan berdasarkan waktu atau posisi scroll.

### Main Capabilities

| Feature | Responsibility |
|---|---|
| Tween | Mengatur perubahan properti dari satu nilai ke nilai lain |
| Timeline | Mengatur rangkaian animasi |
| Stagger | Menampilkan elemen secara berurutan |
| Easing | Mengatur karakteristik gerakan |
| ScrollTrigger | Menghubungkan animasi dengan scroll |
| SplitText | Mengatur animasi teks berdasarkan bagian tertentu |
| Flip | Menganimasikan perubahan layout dan posisi |
| MotionPath | Menggerakkan objek mengikuti jalur |

### Use Cases in TORQMETRA

- Hero section storytelling.
- Scroll-based content sequence.
- Automotive landing page transitions.
- Coordinated vehicle showcase.
- Text reveal.
- Timeline-based animation.
- Advanced section transitions.
- Visual storytelling yang melibatkan beberapa elemen.

### Why GSAP?

- Memiliki sistem timeline yang fleksibel.
- Mendukung animasi kompleks.
- Menyediakan kontrol terhadap waktu dan urutan.
- Memiliki plugin untuk kebutuhan scroll dan visual tertentu.
- Dapat digunakan bersama JavaScript, React, dan Next.js.

### Free Licensing

Sejak GSAP 3.13, library dan plugin GSAP tersedia melalui npm tanpa ketergantungan pada private npm repository.

Seluruh fitur dan plugin GSAP yang sebelumnya berbayar telah tersedia melalui free GSAP Library.

TORQMETRA menggunakan GSAP 3.13 atau versi stabil yang lebih baru.

Tidak ada kebutuhan untuk berlangganan GSAP atau membeli plugin tambahan.

### React Integration

Untuk penggunaan GSAP pada React, gunakan integrasi `@gsap/react` dan hook `useGSAP()` apabila diperlukan.

Integrasi harus mengelola lifecycle serta cleanup animasi agar tidak meninggalkan event listener, trigger, atau timeline yang tidak digunakan.

## 9.6. Motion & GSAP — Technology Separation

Motion dan GSAP mempunyai kemampuan yang saling bersinggungan. Karena itu, penggunaan keduanya harus memiliki pembagian yang jelas.

| Animation Type | Primary Technology |
|---|---|
| Button hover | CSS |
| Card hover | CSS / Motion |
| Tap interaction | Motion |
| Modal appearance | Motion |
| Dropdown transition | Motion |
| Layout transition | Motion |
| Content entrance | Motion |
| Complex timeline | GSAP |
| Scroll storytelling | GSAP + ScrollTrigger |
| Advanced text reveal | GSAP selectively |
| Complex multi-element sequence | GSAP |
| Simple loading animation | CSS |
| Carousel transition | Embla / CSS |

### Implementation Rules

- Jangan menggunakan Motion dan GSAP untuk mengontrol properti animasi elemen yang sama secara bersamaan.
- Jangan menggunakan GSAP untuk setiap interaksi button sederhana.
- Jangan menggunakan Motion untuk menggantikan seluruh fungsi CSS.
- Animasi yang sederhana harus tetap menggunakan teknologi yang paling ringan.
- Setiap animasi harus mempunyai satu sistem pengendali utama.

Dengan pembagian ini, penggunaan library tidak menghasilkan konflik dan source code lebih mudah dipelihara.

## 9.7. Embla Carousel — Carousel System

TORQMETRA menggunakan **Embla Carousel** untuk mengelola komponen carousel.

Embla merupakan library carousel yang ringan dan tidak memaksakan desain visual tertentu. Developer tetap memiliki kontrol terhadap struktur HTML, styling, dan perilaku carousel.

Alasan pemilihan:

- Ringan dan dependency-free pada core library.
- Mendukung mouse dan touch interaction.
- Memiliki plugin tambahan.
- Mendukung penggunaan bersama React.
- Memberikan fleksibilitas styling.
- Memiliki lisensi MIT.

### Version Decision

Embla Carousel 8.6.x digunakan sebagai baseline stabil.

Embla v9 masih berada pada tahap Release Candidate berdasarkan daftar rilis yang diperiksa. Karena TORQMETRA mengutamakan stabilitas dependency, versi prerelease tidak digunakan sebagai fondasi awal.

### Carousel Autoplay

Untuk perpindahan slide otomatis, gunakan:

`embla-carousel-autoplay`

Plugin ini mendukung:
- Autoplay delay.
- Pause dan resume.
- Stop dan reset.
- Pengaturan perilaku ketika pengguna berinteraksi.
- Event untuk memantau status autoplay.

### Carousel Use Cases

- Homepage hero carousel.
- Featured vehicle carousel.
- Automotive brand showcase.
- Featured articles.
- Vehicle recommendation.
- Promotional content.

Tidak semua carousel harus menggunakan autoplay. Carousel katalog dan artikel dapat tetap dikendalikan secara manual oleh pengguna.

## 9.8. Hero Carousel & Automatic Slide Transition

Hero carousel pada TORQMETRA telah ditentukan menggunakan sistem perpindahan slide otomatis.

Karena itu, implementasinya menggunakan Embla Carousel dengan Autoplay Plugin.

### Behavior

- Slide berpindah secara otomatis.
- Transisi harus halus.
- Pengguna dapat memilih slide secara manual.
- Tersedia tombol next dan previous.
- Tersedia indikator posisi slide.
- Autoplay dapat dijeda dan dilanjutkan.
- Autoplay berhenti atau dinonaktifkan ketika pengguna memilih reduced motion.

### Recommended Configuration

| Parameter | Initial Direction |
|---|---|
| Autoplay Interval | Sekitar 6 detik |
| Transition | Smooth slide transition |
| Loop | Enabled jika jumlah slide mencukupi |
| User Control | Previous, Next, dan Pause |
| Desktop Interaction | Mendukung mouse dan keyboard |
| Mobile Interaction | Mendukung swipe |
| Focus Behavior | Menghormati interaksi keyboard |
| Reduced Motion | Autoplay dinonaktifkan |

Enam detik merupakan konfigurasi awal yang dapat dievaluasi pada tahap implementasi, bukan nilai yang harus dipertahankan apabila pengujian UX menunjukkan kebutuhan berbeda.

### Accessibility Requirements

Hero carousel yang berjalan otomatis harus menyediakan mekanisme untuk menghentikan atau menjeda gerakan.

Kontrol pause harus tetap dapat diakses pengguna dan tidak hanya mengandalkan hover.

Ketika pengguna mengaktifkan pause, carousel tidak boleh berjalan kembali hanya karena pointer meninggalkan area carousel.

Perilaku tersebut membantu mengurangi gangguan dan mendukung WCAG 2.2 Success Criterion 2.2.2 — Pause, Stop, Hide.

## 9.9. Scroll-Based Animation & Storytelling

TORQMETRA menggunakan **scroll-based storytelling** sebagai salah satu pendekatan motion design.

Scroll storytelling merupakan teknik yang menghubungkan perubahan visual dengan posisi scroll pengguna.

Tujuannya adalah menyusun informasi secara bertahap dan membuat pengalaman eksplorasi lebih menarik.

Untuk kebutuhan ini, GSAP dengan ScrollTrigger menjadi teknologi utama.

### Potential Applications

- Hero storytelling.
- Automotive technology explanation.
- Vehicle showcase.
- Feature introduction.
- Component explanation.
- Sequential content reveal.
- Visual comparison storytelling.

### Example Experience

Pada halaman yang menjelaskan sebuah kendaraan:

1. Pengguna memasuki section kendaraan.
2. Informasi utama muncul secara bertahap.
3. Elemen visual kendaraan menjadi fokus.
4. Ketika pengguna melakukan scroll, bagian informasi berikutnya muncul.
5. Informasi spesifikasi ditampilkan secara berurutan.
6. Section berikutnya melanjutkan informasi tanpa membuat pengguna kehilangan konteks.

### Scroll Animation Principles

- Scroll harus tetap berada dalam kendali pengguna.
- Jangan memaksa pengguna mengikuti urutan scroll tertentu untuk membaca konten.
- Hindari scroll hijacking.
- Hindari efek pinning yang terlalu panjang.
- Hindari parallax berlebihan.
- Jangan membuat pengguna sulit mengakses section berikutnya.
- Sediakan tampilan normal ketika efek animasi dinonaktifkan.

Scroll animation berfungsi memperkuat narasi visual, bukan menjadi pengganti struktur konten.

## 9.10. Scroll Behavior & Smooth Scrolling

TORQMETRA menggunakan native browser scrolling sebagai perilaku dasar.

Smooth scrolling tambahan tidak diwajibkan secara global.

Alasannya:

- Native scrolling lebih sesuai dengan perilaku browser.
- Mempertahankan pengalaman aksesibilitas.
- Mengurangi dependency tambahan.
- Menghindari konflik dengan nested scrolling.
- Mengurangi potensi masalah pada perangkat mobile.

### Lenis — Optional Evaluation

Lenis merupakan library smooth scrolling open-source dengan lisensi MIT.

Lenis dapat dipertimbangkan apabila pengalaman storytelling membutuhkan sinkronisasi scroll dengan animasi tertentu.

Namun, Lenis tidak menjadi dependency wajib karena:
- Tidak semua halaman membutuhkan smooth scrolling khusus.
- Native scrolling sudah cukup untuk sebagian besar interaksi.
- Penggunaan smooth scrolling harus diuji pada perangkat dan browser yang berbeda.
- Fitur tersebut tidak boleh mengurangi aksesibilitas.
- Lenis tetap harus menghormati reduced motion.

### Decision

- Native scrolling sebagai baseline.
- GSAP ScrollTrigger untuk scroll-based animation.
- Lenis hanya dievaluasi apabila terdapat kebutuhan teknis yang jelas.
- Jangan menggunakan beberapa smooth scrolling library sekaligus.
- Jangan menggunakan GSAP ScrollSmoother dan Lenis secara bersamaan.

## 9.11. Micro-Interactions & UI Feedback

Micro-interactions merupakan animasi kecil yang memberikan respons terhadap tindakan pengguna.

TORQMETRA menggunakan micro-interactions untuk meningkatkan kejelasan dan kenyamanan interaksi.

### Button Interaction

- Hover state.
- Press state.
- Focus state.
- Loading state.
- Disabled state.

### Card Interaction

- Subtle hover transition.
- Image reveal.
- Border emphasis.
- Elevation atau shadow transition.
- Selection state.

### Navigation Interaction

- Active navigation indicator.
- Dropdown transition.
- Mobile menu appearance.
- Sidebar transition.
- Tab selection.

### Feedback Interaction

- Success notification.
- Error notification.
- Loading indicator.
- Progress state.
- Empty state transition.

### Implementation Rules

- Micro-interactions harus cepat dan tidak menghambat tindakan pengguna.
- Hindari efek scale yang berlebihan.
- Hindari gerakan yang terlalu sering atau terlalu mencolok.
- State visual harus tetap dapat dipahami tanpa animasi.
- Pastikan keyboard focus mendapatkan feedback yang jelas.

CSS menjadi teknologi utama untuk interaksi sederhana, sedangkan Motion digunakan ketika interaksi membutuhkan state-based animation.

## 9.12. Page Transition & Content Entrance

Untuk halaman yang mempunyai perpindahan konten atau state, TORQMETRA dapat menggunakan animasi entrance dan exit.

Contohnya:

- Modal dibuka dan ditutup.
- Sidebar ditampilkan dan disembunyikan.
- Tab berubah.
- Filter panel muncul.
- Notification muncul.
- Konten berpindah berdasarkan navigasi.

Motion for React digunakan untuk mengatur animasi yang berhubungan dengan lifecycle komponen.

### Page Transition Principles

- Perpindahan halaman tidak boleh terasa lambat.
- Hindari transisi panjang pada navigasi utama.
- Jangan membuat pengguna menunggu animasi sebelum dapat menggunakan halaman.
- Prioritaskan feedback terhadap perubahan state.
- Gunakan animasi pendek dan konsisten.
- Pastikan refresh dan direct URL navigation tetap berfungsi.

Animasi perpindahan halaman tidak diwajibkan pada setiap route. Hanya gunakan ketika memberikan manfaat UX yang jelas.

## 9.13. Typography & SVG Animation

TORQMETRA dapat menggunakan animasi teks dan SVG secara selektif untuk mendukung karakter visual automotive technology.

### Typography Animation

Contoh:
- Heading reveal.
- Subtle text fade.
- Staggered text appearance.
- Animated number.
- Text transition.

### SVG Animation

Contoh:
- Icon transition.
- Line drawing.
- Progress indicator.
- Simple visual diagram.
- Loading graphic.

GSAP dapat digunakan untuk animasi teks atau SVG yang membutuhkan kontrol timeline, sementara CSS dan Motion cukup untuk animasi yang lebih sederhana.

### Rules

- Teks utama harus tetap mudah dibaca.
- Jangan menggunakan text animation berlebihan.
- Jangan mengorbankan keterbacaan demi efek visual.
- Pastikan konten tetap tersedia ketika animasi gagal atau dinonaktifkan.

## 9.14. Animation Assets & Free Licensing

TORQMETRA menetapkan bahwa seluruh teknologi animasi dan aset pendukung harus dapat digunakan secara gratis.

### Asset Creation Priority

1. CSS animations.
2. SVG buatan sendiri.
3. JavaScript-based animation.
4. Original assets.
5. Open-source animation assets dengan lisensi yang sesuai.

### Licensing Rules

- Jangan menggunakan plugin animation premium.
- Jangan mewajibkan subscription layanan animasi.
- Jangan menggunakan template berbayar.
- Periksa lisensi SVG dan ilustrasi dari pihak ketiga.
- Pastikan lisensi aset memperbolehkan penggunaan proyek.
- Simpan informasi sumber dan atribusi jika diperlukan.

### Lottie Decision

Lottie dapat dievaluasi untuk animasi ilustrasi ringan apabila benar-benar diperlukan.

Namun, Lottie tidak menjadi dependency awal karena:
- Animasi sederhana dapat dibuat menggunakan CSS atau SVG.
- Tidak seluruh halaman membutuhkan animasi berbasis JSON.
- Penambahan player dapat meningkatkan jumlah dependency.

Apabila digunakan di kemudian hari, prioritaskan player dan aset dengan lisensi yang sesuai serta tidak mewajibkan layanan premium.

## 9.15. Animation Performance Optimization

Animasi harus tetap berjalan dengan lancar tanpa membuat halaman terasa berat.

### Performance Principles

- Prioritaskan animasi `transform` dan `opacity`.
- Hindari animasi layout yang berlebihan.
- Gunakan `will-change` hanya ketika benar-benar diperlukan.
- Hindari animasi banyak elemen secara bersamaan tanpa alasan.
- Batasi penggunaan efek blur dan filter yang berat.
- Bersihkan timeline dan event listener ketika komponen dilepas.
- Hindari rendering animasi terus-menerus ketika elemen tidak terlihat.
- Gunakan lazy initialization untuk animasi yang tidak langsung diperlukan.
- Pertimbangkan kemampuan hardware perangkat pengguna.

### Responsive Strategy

Pada perangkat desktop, efek animasi dapat diberikan lebih lengkap apabila performa mencukupi.

Pada perangkat mobile:
- Batasi elemen yang bergerak.
- Kurangi animasi dekoratif.
- Hindari parallax berat.
- Utamakan interaksi yang sederhana.
- Pertahankan fungsi utama tanpa animasi.

Pengurangan efek tidak boleh menyebabkan informasi atau fitur penting hilang.

## 9.16. Accessibility & Reduced Motion

TORQMETRA harus memperhatikan pengguna yang memilih untuk mengurangi gerakan pada perangkatnya.

Teknologi yang digunakan:

- CSS `prefers-reduced-motion`.
- Motion `useReducedMotion()`.
- GSAP `matchMedia()` untuk mengatur perilaku animasi berdasarkan preferensi dan breakpoint.

### Reduced Motion Behavior

Ketika pengguna mengaktifkan reduced motion:

- Nonessential animation dinonaktifkan atau dikurangi.
- Parallax dinonaktifkan.
- Animasi scroll yang kompleks disederhanakan.
- Perpindahan layout yang besar diganti dengan transisi sederhana atau tampilan langsung.
- Autoplay carousel dinonaktifkan.
- Animasi berulang yang tidak diperlukan dihentikan.

### Accessibility Principles

- Animasi otomatis harus memiliki kontrol pengguna apabila disyaratkan.
- Jangan membuat konten hanya bisa diakses ketika animasi sedang berlangsung.
- Semua interaksi harus dapat dilakukan menggunakan keyboard.
- Focus indicator harus tetap terlihat.
- Hindari flashing yang dapat memicu masalah kesehatan.
- Hindari gerakan cepat dan berulang yang tidak diperlukan.
- Pastikan konten tetap dapat dipahami oleh screen reader.

### Reduced Motion Policy

Preferensi sistem operasi pengguna harus dihormati.

TORQMETRA juga dapat menyediakan pengaturan motion preference di dalam aplikasi apabila diperlukan.

Reduced motion bukan sekadar mengurangi durasi animasi. Untuk efek tertentu, animasi harus benar-benar diganti dengan tampilan statis atau perubahan visual sederhana.

## 9.17. Motion Integration with Other Technologies

Motion & Animation terintegrasi dengan teknologi frontend dan 3D yang telah ditetapkan pada bagian sebelumnya.

### Technology Integration

| Technology | Integration |
|---|---|
| Next.js | Menyediakan halaman dan struktur rendering |
| React | Mengelola state dan komponen animasi |
| Tailwind CSS | Styling elemen UI |
| CSS | Animasi native |
| Motion | Animasi berbasis React |
| GSAP | Timeline dan scroll storytelling |
| Embla | Carousel |
| Three.js | Rendering objek 3D |
| React Three Fiber | Integrasi Three.js dengan React |

### Integration Rules

- Motion digunakan untuk UI dan komponen berbasis state.
- GSAP digunakan untuk timeline dan animasi terkoordinasi.
- Three.js dan React Three Fiber mengelola objek 3D.
- Animasi gerak objek 3D yang sudah diatur pada Section 08 tetap menjadi tanggung jawab sistem 3D.
- Jangan membuat dua library mengontrol properti yang sama.
- Library animasi harus dipasang hanya pada area yang membutuhkan.

## 9.18. Motion Development Strategy

Implementasi motion dilakukan secara bertahap.

### Phase 1 — UI Micro-Interactions

Fokus:
- Button interaction.
- Card hover.
- Navigation state.
- Focus transition.
- Modal dan dropdown.
- Loading state.
- Simple content entrance.

Teknologi:
- CSS.
- Motion for React.

### Phase 2 — Hero Carousel & Content Transitions

Fokus:
- Hero autoplay.
- Slide transition.
- Navigation controls.
- Featured content carousel.
- Page content transition.
- Loading and notification feedback.

Teknologi:
- Embla Carousel.
- Embla Autoplay Plugin.
- Motion.
- CSS.

### Phase 3 — Scroll Storytelling

Fokus:
- Scroll reveal.
- Section sequence.
- Vehicle showcase.
- Text animation.
- Visual storytelling.

Teknologi:
- GSAP.
- ScrollTrigger.

### Phase 4 — Advanced Motion Integration

Fokus:
- Motion system yang konsisten.
- Responsive animation.
- Integrasi dengan fitur 3D.
- Reduced motion support.
- Performance optimization.
- Accessibility review.

Tahapan tersebut merupakan urutan implementasi, bukan kewajiban menggunakan seluruh library secara bersamaan sejak awal.

## 9.19. Deferred Technologies & Motion Decisions

| Technology / Approach | Status | Reason |
|---|---|---|
| CSS Transitions & Keyframes | Selected | Animasi dasar |
| Motion for React | Selected | Animasi UI React |
| GSAP 3.13+ | Selected | Animasi timeline dan kompleks |
| ScrollTrigger | Selected | Scroll storytelling |
| Embla Carousel 8.6.x | Selected | Carousel utama |
| Embla Autoplay | Selected | Hero carousel otomatis |
| Lenis | Deferred | Native scrolling menjadi baseline |
| Lottie | Deferred | Tidak diperlukan pada tahap awal |
| Motion+ | Not selected | Fitur premium tidak diperlukan |
| Paid Animation Templates | Not allowed | Tidak sesuai kebijakan free-only |
| Paid Motion Plugins | Not allowed | Tidak sesuai kebijakan free-only |
| Multiple Smooth Scroll Libraries | Not allowed | Menghindari konflik scroll |
| Excessive Parallax | Not recommended | Mengurangi kenyamanan dan aksesibilitas |
| Full Page Scroll Hijacking | Not recommended | Mengurangi kontrol pengguna |

## 9.20. Final Motion & Animation Stack

Berikut teknologi utama yang ditetapkan:

| Category | Selected Technology |
|---|---|
| Native Animation | CSS Transitions & Keyframes |
| React Animation | Motion for React |
| Advanced Animation | GSAP 3.13+ |
| GSAP React Integration | @gsap/react |
| Scroll Animation | GSAP ScrollTrigger |
| Carousel | Embla Carousel 8.6.x |
| Carousel Autoplay | Embla Autoplay Plugin |
| Smooth Scrolling | Native Browser Scrolling |
| Reduced Motion | prefers-reduced-motion + Motion Hooks |
| Animation Assets | CSS / SVG / Original Assets |
| Licensing | Free / Open-Source Dependencies |

### Final Decision

TORQMETRA menggunakan Hybrid Motion System yang menggabungkan CSS native animation, Motion for React, GSAP, dan Embla Carousel.

CSS digunakan untuk interaksi sederhana. Motion digunakan untuk animasi UI berbasis React. GSAP digunakan untuk animasi kompleks, timeline, dan scroll storytelling. Embla mengelola carousel, termasuk hero carousel otomatis melalui Autoplay Plugin.

Native browser scrolling dipertahankan sebagai perilaku utama. Lenis hanya dapat dievaluasi apabila terdapat kebutuhan teknis yang jelas.

Seluruh implementasi harus mengutamakan performa, konsistensi visual, responsivitas, dan aksesibilitas. Pengguna harus dapat mengontrol animasi otomatis dan memperoleh pengalaman yang tetap nyaman ketika reduced motion diaktifkan.

Seluruh library dan fitur yang dipilih dapat digunakan secara gratis tanpa dependency premium atau subscription berbayar.

**Prinsip akhir: motion TORQMETRA harus terasa halus, modern, terarah, dan memperkuat pengalaman otomotif tanpa mengorbankan kenyamanan, performa, maupun aksesibilitas.**

### Official References

- [Motion for React — Official Documentation](https://motion.dev/docs/react)
- [Motion for React — Accessibility](https://motion.dev/docs/react-accessibility)
- [Motion for React — Reduced Motion](https://motion.dev/docs/react-use-reduced-motion)
- [Motion — GitHub Repository and License](https://github.com/motiondivision/motion)
- [GSAP — Official Documentation](https://gsap.com/docs/v3/)
- [GSAP — Installation](https://gsap.com/docs/v3/Installation/)
- [GSAP — ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [GSAP — React Integration](https://gsap.com/resources/React/)
- [Embla Carousel — Official Documentation](https://www.embla-carousel.com/docs/v8/)
- [Embla Carousel — Autoplay Plugin](https://www.embla-carousel.com/docs/v8/plugins/autoplay)
- [Embla Carousel — GitHub and License](https://github.com/davidjerleke/embla-carousel)
- [MDN — CSS Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions)
- [MDN — CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C — Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)

# 10. Infrastructure & Deployment

**Status:** Draft for Review

## 10.1. Infrastructure & Deployment Overview

Infrastructure & Deployment merupakan bagian yang mengatur bagaimana seluruh komponen TORQMETRA dijalankan, dihubungkan, disimpan, diamankan, dan dipublikasikan agar dapat digunakan secara konsisten.

TORQMETRA memiliki beberapa aplikasi dan layanan yang saling terhubung, seperti frontend Next.js, backend NestJS, PostgreSQL, AI runtime, serta penyimpanan media dan aset 3D.

Karena itu, diperlukan infrastruktur yang mampu mengelola seluruh komponen tersebut tanpa membuat proses deployment menjadi terlalu kompleks.

TORQMETRA menerapkan pendekatan **Containerized Self-Hosted Infrastructure**.

Artinya, aplikasi dikemas menggunakan container dan dapat dijalankan pada server atau komputer yang dikelola sendiri. Pendekatan ini dipilih agar sistem tidak bergantung pada layanan cloud berbayar.

### Main Infrastructure Stack

| Component | Technology | Responsibility |
|---|---|---|
| Operating System | Ubuntu Server LTS | Sistem operasi server |
| Containerization | Docker Engine | Menjalankan aplikasi dalam container |
| Container Orchestration | Docker Compose | Mengelola beberapa container |
| Reverse Proxy | Caddy | Mengatur routing dan akses aplikasi |
| HTTPS / SSL | Let's Encrypt | Menyediakan sertifikat HTTPS gratis |
| CI/CD | GitHub Actions | Otomatisasi testing dan deployment |
| Deployment Architecture | Self-Hosted | Menjalankan aplikasi pada infrastruktur sendiri |
| Object Storage | SeaweedFS | Penyimpanan media dengan kompatibilitas S3 |
| Backup | PostgreSQL Backup + Restic | Melindungi dan memulihkan data |
| Monitoring | Uptime Kuma | Memantau ketersediaan aplikasi |
| Logging | Docker Logs + Application Logs | Mencatat aktivitas aplikasi |
| AI Runtime | Ollama | Menjalankan model AI secara lokal |

**Prinsip utama:** Seluruh software, tools, dan lisensi infrastruktur harus dapat digunakan secara gratis. Layanan hosting berbayar, subscription wajib, dan sistem yang secara otomatis menggunakan layanan berbayar tidak menjadi dependency utama TORQMETRA.

Namun, perangkat keras, listrik, koneksi internet, dan domain khusus dapat memiliki biaya tersendiri. Karena itu, desain teknis harus membedakan antara software gratis dan biaya operasional infrastruktur.

## 10.2. Operating System — Ubuntu Server

**Ubuntu Server LTS** dipilih sebagai sistem operasi utama untuk menjalankan infrastruktur TORQMETRA.

Ubuntu Server merupakan distribusi Linux yang dapat digunakan secara gratis dan memiliki ekosistem yang luas untuk pengembangan serta deployment aplikasi.

Untuk baseline saat penyusunan dokumen ini, Ubuntu Server 26.04 LTS menjadi target produksi awal.

Alasan pemilihan:

- Gratis dan open-source.
- Memiliki dukungan jangka panjang.
- Mendukung Docker Engine.
- Memiliki ekosistem deployment yang luas.
- Cocok untuk aplikasi berbasis Node.js.
- Mendukung PostgreSQL dan berbagai layanan server.
- Memiliki dukungan command-line untuk administrasi infrastruktur.

### Development vs Production Environment

| Environment | Operating System | Purpose |
|---|---|---|
| Development | Windows 11 + WSL2 | Pengembangan pada komputer developer |
| Container Runtime Development | Docker Desktop | Menjalankan container selama pengembangan |
| Production | Ubuntu Server LTS | Menjalankan aplikasi pada server |
| Testing | Linux Container / CI Runner | Menjalankan pengujian aplikasi |

Docker Desktop digunakan pada lingkungan pengembangan Windows, sedangkan server Linux menggunakan Docker Engine secara langsung.

### Operating System Rules

- Gunakan versi Ubuntu LTS yang masih mendapatkan dukungan keamanan.
- Hindari menggunakan versi interim sebagai baseline produksi jangka panjang.
- Terapkan pembaruan keamanan secara teratur.
- Gunakan akun non-root untuk aktivitas aplikasi yang tidak membutuhkan hak administratif.
- Batasi akses SSH dan layanan jaringan server.
- Jangan menjalankan seluruh aplikasi menggunakan root user.

## 10.3. Docker Engine — Containerization

**Docker Engine** dipilih sebagai teknologi utama containerization TORQMETRA.

Docker memungkinkan aplikasi beserta dependency dan konfigurasi runtime dikemas dalam bentuk container.

Container membuat lingkungan eksekusi aplikasi lebih konsisten sehingga konfigurasi yang digunakan pada development dapat direproduksi pada server deployment.

### Why Docker?

- Mendukung aplikasi frontend dan backend yang berbeda.
- Memisahkan dependency setiap layanan.
- Memudahkan instalasi dan konfigurasi.
- Mengurangi masalah perbedaan lingkungan pengembangan.
- Memudahkan pembaruan dan penggantian container.
- Mendukung deployment pada berbagai mesin.
- Memiliki ekosistem dan dokumentasi yang luas.

### Application Containerization

TORQMETRA dapat menjalankan beberapa komponen secara terpisah:

| Container | Application |
|---|---|
| Frontend Container | Next.js |
| Backend Container | NestJS |
| Database Container | PostgreSQL |
| AI Runtime Container / Host Service | Ollama |
| Object Storage Container | SeaweedFS |
| Reverse Proxy Container | Caddy |
| Monitoring Container | Uptime Kuma |

Tidak seluruh komponen harus langsung dijalankan sebagai container sejak tahap awal. Beberapa layanan seperti Ollama dapat dijalankan pada host apabila akses hardware dan GPU lebih mudah dikelola dengan cara tersebut.

### Containerization Rules

- Gunakan Dockerfile terpisah untuk frontend dan backend.
- Gunakan multi-stage build untuk mengurangi ukuran image produksi.
- Pisahkan build dependencies dan runtime dependencies.
- Jangan memasukkan secret ke dalam Docker image.
- Gunakan image resmi dan tepercaya.
- Tetapkan image version secara jelas.
- Gunakan health checks pada layanan penting.
- Jalankan container menggunakan user non-root apabila kompatibel.
- Hindari penggunaan container privileged tanpa alasan khusus.

### Docker Licensing

Docker Engine merupakan bagian dari ekosistem open-source Docker dan tersedia dengan Apache License 2.0.

Docker Desktop dapat digunakan secara gratis untuk personal use, pendidikan, proyek open-source nonkomersial, serta organisasi kecil yang memenuhi ketentuan lisensinya.

Untuk proyek TORQMETRA pada tahap pengembangan personal dan pendidikan, Docker Desktop dapat digunakan tanpa subscription tambahan.

## 10.4. Docker Compose — Container Management

**Docker Compose** dipilih sebagai teknologi utama untuk mengelola beberapa container TORQMETRA.

Docker Compose memungkinkan beberapa layanan aplikasi didefinisikan dalam satu file konfigurasi YAML.

Dengan demikian, developer dapat mengatur layanan frontend, backend, database, reverse proxy, dan layanan pendukung melalui satu konfigurasi.

### Why Docker Compose?

- Mudah digunakan untuk aplikasi Modular Monolith.
- Mengelola beberapa container dalam satu konfigurasi.
- Mendukung network antarlayanan.
- Mendukung persistent volume.
- Mempermudah proses start, stop, dan restart.
- Mendukung development, testing, dan deployment.
- Tidak membutuhkan Kubernetes untuk aplikasi awal.

### Example Service Structure

```text
TORQMETRA Infrastructure
│
├── frontend
│   └── Next.js Container
│
├── backend
│   └── NestJS Container
│
├── database
│   └── PostgreSQL Container
│
├── ai-runtime
│   └── Ollama
│
├── object-storage
│   └── SeaweedFS
│
├── reverse-proxy
│   └── Caddy
│
└── monitoring
    └── Uptime Kuma
```

### Docker Compose Rules

- Setiap layanan memiliki konfigurasi yang jelas.
- Gunakan Docker network untuk komunikasi antarlayanan.
- Gunakan persistent volume untuk data penting.
- Jangan mengekspos database ke internet secara langsung.
- Pisahkan konfigurasi development dan production.
- Gunakan health check dan restart policy sesuai kebutuhan.
- Pastikan data tetap tersedia setelah container dibuat ulang.
- Jangan menyimpan data penting hanya pada container filesystem.

### Environment Configuration

Docker Compose dapat menggunakan beberapa file konfigurasi:

| File | Responsibility |
|---|---|
| `compose.yaml` | Konfigurasi dasar layanan |
| `compose.development.yaml` | Konfigurasi pengembangan |
| `compose.production.yaml` | Konfigurasi deployment produksi |

Nama file merupakan konvensi awal dan dapat disesuaikan dengan struktur repository.

## 10.5. Deployment Architecture — Self-Hosted

TORQMETRA menggunakan **Self-Hosted Deployment** sebagai pendekatan utama.

Seluruh layanan dijalankan pada server atau perangkat yang dikendalikan oleh pemilik proyek.

Alasan pemilihan:

- Tidak bergantung pada subscription hosting.
- Tidak memiliki biaya inference API AI.
- Developer mempunyai kendali lebih besar terhadap lingkungan aplikasi.
- Data dapat dikelola pada infrastruktur sendiri.
- Memungkinkan integrasi dengan Ollama dan model AI lokal.
- Mendukung penggunaan Docker Compose.
- Tidak bergantung pada satu penyedia cloud tertentu.

### Deployment Flow

```text
Developer
   |
   v
GitHub Repository
   |
   v
CI Pipeline
   |
   v
Build & Test
   |
   v
Docker Images
   |
   v
Self-Hosted Server
   |
   v
Docker Compose
   |
   +---- Next.js
   |
   +---- NestJS
   |
   +---- PostgreSQL
   |
   +---- Ollama
   |
   +---- SeaweedFS
   |
   +---- Caddy
   |
   +---- Uptime Kuma
```

### Deployment Principles

- Aplikasi harus dapat dijalankan pada satu server terlebih dahulu.
- Tidak perlu memiliki banyak server untuk menjalankan setiap fitur.
- Backend dan frontend tetap merupakan aplikasi terpisah.
- Database dan file storage menggunakan penyimpanan persisten.
- AI runtime dijalankan pada mesin dengan sumber daya yang mencukupi.
- Seluruh service harus dapat diperbarui tanpa menghapus data penting.

Pendekatan single-server self-hosting menjadi baseline awal. Infrastruktur dapat dikembangkan apabila jumlah pengguna dan kebutuhan resource meningkat.

## 10.6. Application Hosting Strategy

TORQMETRA tidak mengunci aplikasi pada satu layanan cloud hosting berbayar.

Self-hosted server menjadi target utama untuk deployment yang membutuhkan kontrol dan akses terhadap seluruh layanan.

### Hosting Options Evaluation

| Platform | Free Availability | Limitation | Decision |
|---|---|---|---|
| Self-Hosted Docker Server | Software gratis; memakai hardware sendiri | Membutuhkan komputer/server dan koneksi internet | **Selected** |
| Render Free | Tersedia untuk pengujian | Service tidur ketika idle dan terdapat batas penyimpanan serta durasi database | Not selected for production |
| Vercel Hobby | Gratis untuk penggunaan personal nonkomersial | Batas penggunaan dan ketentuan penggunaan plan | Optional frontend preview |
| Cloudflare Workers Free | Gratis dengan batas request dan CPU | Memiliki batas runtime dan adapter deployment tersendiri | Not selected as primary |
| Paid VPS / Cloud Hosting | Berbayar | Memerlukan biaya bulanan | Not selected |

### Why Not Free Cloud Hosting as the Main Infrastructure?

Free-tier hosting dapat menjadi pilihan yang menarik untuk demonstrasi atau pengujian, tetapi memiliki keterbatasan.

Contohnya:

- Render Free dapat melakukan spin-down setelah tidak menerima traffic.
- Free PostgreSQL Render mempunyai masa berlaku terbatas.
- Vercel Hobby dibatasi untuk penggunaan personal nonkomersial.
- Cloudflare Workers Free mempunyai batas request dan CPU time.

TORQMETRA juga memiliki kebutuhan khusus seperti local AI inference dan penyimpanan aset 3D, sehingga layanan yang hanya menyediakan serverless runtime terbatas belum tentu sesuai untuk keseluruhan sistem.

**Decision:** Free cloud hosting boleh digunakan untuk kebutuhan preview atau eksperimen, tetapi tidak menjadi ketergantungan utama aplikasi produksi.

## 10.7. Frontend & Backend Deployment

Frontend dan backend dideploy sebagai dua aplikasi yang terpisah.

### Frontend Deployment

**Technology:** Next.js

Tanggung jawab:
- Menjalankan antarmuka pengguna.
- Menyediakan rendering halaman.
- Menghubungkan pengguna dengan API backend.
- Mengelola interaksi dan navigasi.
- Menyediakan optimasi gambar dan halaman.

Next.js menggunakan production build melalui Docker image.

### Backend Deployment

**Technology:** NestJS

Tanggung jawab:
- Menyediakan API.
- Menjalankan business logic.
- Mengelola komunikasi dengan PostgreSQL.
- Mengelola autentikasi dan otorisasi.
- Menghubungkan aplikasi dengan Ollama.
- Mengelola file dan layanan eksternal.

NestJS dijalankan sebagai container Node.js production.

### Application Communication

```text
Browser
   |
   v
Caddy Reverse Proxy
   |
   +---- Frontend (Next.js)
   |          |
   |          v
   |      Backend API
   |
   +---- Backend (NestJS)
              |
              +---- PostgreSQL
              |
              +---- Ollama
              |
              +---- SeaweedFS
```

Port internal aplikasi tidak perlu dipublikasikan secara langsung kepada seluruh pengguna.

Caddy menjadi pintu masuk utama yang mengatur routing ke frontend dan backend.

## 10.8. Reverse Proxy — Caddy

**Caddy** dipilih sebagai reverse proxy utama TORQMETRA.

Reverse proxy menerima request dari pengguna, kemudian meneruskannya ke layanan yang sesuai di dalam server.

Caddy memiliki fitur automatic HTTPS dan dapat mengelola sertifikat TLS melalui Let's Encrypt.

Alasan pemilihan:

- Open-source dengan Apache License 2.0.
- Konfigurasi relatif sederhana.
- Mendukung reverse proxy.
- Mendukung HTTPS otomatis.
- Dapat memperbarui sertifikat secara otomatis.
- Mendukung HTTP dan berbagai konfigurasi routing.
- Cocok untuk menjalankan beberapa layanan pada satu server.

### Reverse Proxy Responsibilities

- Menerima request HTTP dan HTTPS.
- Mengarahkan request ke frontend atau backend.
- Menjaga port internal agar tidak diakses langsung dari publik.
- Menangani TLS termination.
- Mengatur routing berdasarkan hostname atau path.
- Meneruskan header yang diperlukan.
- Membatasi ukuran request sesuai kebijakan aplikasi.

### Routing Example

```text
torqmetra.example
        |
        v
      Caddy
        |
        +---- /        → Next.js
        |
        +---- /api/*   → NestJS
```

Domain tersebut merupakan ilustrasi struktur routing, bukan domain yang sudah dimiliki.

## 10.9. HTTPS & SSL — Let's Encrypt

TORQMETRA menggunakan **Let's Encrypt** sebagai penyedia sertifikat TLS gratis.

HTTPS diperlukan untuk melindungi komunikasi antara browser dan server.

### Security Benefits

- Mengenkripsi komunikasi pengguna dengan server.
- Mengurangi risiko penyadapan data.
- Melindungi credential selama transmisi.
- Membantu menjaga integritas komunikasi.
- Menjadi bagian penting dari keamanan autentikasi dan API.

### HTTPS Implementation

Caddy dapat mengelola sertifikat TLS secara otomatis menggunakan Let's Encrypt.

Ketentuan:
- Akses produksi harus menggunakan HTTPS.
- HTTP diarahkan ke HTTPS.
- Sertifikat harus diperpanjang otomatis.
- Sertifikat tidak boleh kedaluwarsa.
- Konfigurasi TLS harus mengikuti rekomendasi keamanan yang relevan.

**Domain Requirement:** Let's Encrypt menyediakan sertifikat gratis, tetapi pengguna tetap membutuhkan domain atau hostname publik yang memenuhi persyaratan sertifikat.

Sertifikat gratis tidak berarti pendaftaran domain khusus juga gratis.

Jika TORQMETRA belum memiliki domain, deployment dapat menggunakan alamat subdomain gratis yang tersedia pada platform hosting yang digunakan. Pembelian custom domain tidak menjadi persyaratan teknis pada tahap awal.

## 10.10. Object Storage — SeaweedFS

Untuk penyimpanan media, TORQMETRA menggunakan **SeaweedFS** sebagai kandidat utama self-hosted object storage.

SeaweedFS merupakan distributed storage system yang juga menyediakan kompatibilitas Amazon S3 API.

Teknologi ini dipilih karena:
- Open-source dengan Apache License 2.0.
- Dapat dijalankan pada hardware sendiri.
- Mendukung S3-compatible API.
- Dapat mengelola file media dan objek.
- Memiliki mode deployment sederhana untuk kebutuhan awal.
- Dapat berkembang menjadi sistem storage yang lebih besar.

### Storage Use Cases

- Gambar kendaraan.
- Gambar komponen.
- Gambar artikel otomotif.
- File unggahan AI Assistant.
- Model 3D GLB.
- Texture dan asset visual.
- Media pendukung lainnya.

### Storage Architecture

| Component | Responsibility |
|---|---|
| PostgreSQL | Metadata file dan referensi asset |
| SeaweedFS | Menyimpan file media |
| NestJS | Mengelola upload dan akses file |
| Next.js | Menampilkan media kepada pengguna |

### Storage Rules

- File media tidak disimpan sebagai binary besar di PostgreSQL.
- PostgreSQL hanya menyimpan metadata dan storage reference.
- Backend memvalidasi file sebelum penyimpanan.
- File disimpan pada persistent volume.
- Akses file harus mengikuti hak akses pengguna.
- File penting perlu masuk dalam strategi backup.
- S3 credential harus disimpan di lingkungan backend.

SeaweedFS belum harus dijalankan sejak hari pertama pengembangan. Penyimpanan lokal persisten dapat digunakan selama tahap awal, kemudian SeaweedFS diaktifkan ketika pengelolaan file terpisah sudah dibutuhkan.

### MinIO Decision

MinIO Community Edition tidak dipilih sebagai dependency baru TORQMETRA karena distribusi open-source lamanya telah mencapai End-of-Life pada September 2025 menurut informasi resmi MinIO.

SeaweedFS menjadi alternatif self-hosted yang lebih sesuai untuk kebutuhan object storage gratis pada rancangan ini.

## 10.11. AI Runtime Deployment — Ollama

AI Assistant TORQMETRA menggunakan Ollama yang telah ditetapkan pada Section 07.

Untuk kebutuhan deployment, Ollama dijalankan pada mesin yang mempunyai resource komputasi mencukupi.

### Deployment Strategy

- Ollama dapat dijalankan langsung pada host.
- Ollama dapat dijalankan di container apabila dukungan hardware sesuai.
- Backend NestJS mengakses Ollama melalui jaringan internal.
- API Ollama tidak boleh dibuka langsung ke internet.
- Model AI disimpan pada persistent storage.
- Model tidak harus diunduh kembali setiap kali container dibuat ulang.

### GPU & Resource Management

AI inference memerlukan RAM dan dapat memanfaatkan GPU apabila didukung oleh perangkat keras.

Karena itu:
- Jangan mengasumsikan seluruh server mempunyai GPU yang mencukupi.
- Gunakan model sesuai kapasitas komputer.
- Pisahkan resource AI dari resource database jika memungkinkan.
- Batasi jumlah request AI bersamaan.
- Pertahankan fungsi katalog saat AI runtime tidak aktif.
- Jangan menggunakan paid cloud GPU sebagai fallback.

### Availability Rule

Ketika mesin Ollama tidak aktif, AI Assistant dapat menampilkan status bahwa layanan sedang tidak tersedia.

Fitur katalog, pencarian, dan perbandingan kendaraan harus tetap bisa berjalan tanpa AI.

## 10.12. CI/CD — GitHub Actions

TORQMETRA menggunakan **GitHub Actions** untuk otomatisasi proses pemeriksaan dan deployment aplikasi.

CI/CD membantu menjaga agar perubahan kode diuji sebelum dijalankan pada lingkungan deployment.

### Continuous Integration (CI)

Pipeline CI menjalankan pemeriksaan seperti:

- TypeScript type checking.
- ESLint.
- Unit tests.
- Integration tests jika dibutuhkan.
- Build frontend.
- Build backend.
- Dependency audit.
- Pemeriksaan migration.

### Continuous Deployment (CD)

Setelah pemeriksaan berhasil, perubahan dapat dipublikasikan ke server deployment.

Contoh alur:

```text
Developer Push
      |
      v
GitHub Repository
      |
      v
GitHub Actions
      |
      v
Lint & Type Check
      |
      v
Run Tests
      |
      v
Build Applications
      |
      v
Deployment Approval
      |
      v
Self-Hosted Server
      |
      v
Docker Compose Update
```

### Free Usage Policy

GitHub Actions memiliki kuota penggunaan yang berbeda berdasarkan jenis repository dan runner.

Ketentuan TORQMETRA:
- Standard hosted runners untuk public repository dapat digunakan tanpa biaya usage standar.
- Private repository menggunakan kuota compute yang tersedia pada plan.
- Penggunaan di luar kuota dapat menimbulkan biaya tambahan.
- Self-hosted runners tidak mengurangi kuota compute GitHub-hosted runner.
- Pengeluaran tambahan tidak boleh diaktifkan secara otomatis.

Untuk menjaga penggunaan tetap gratis:
- Gunakan workflow yang efisien.
- Batasi frekuensi build.
- Aktifkan budget dan spending controls.
- Hindari larger runners yang berbayar.
- Pertimbangkan self-hosted runner apabila penggunaan private repository melebihi kuota gratis.

### Deployment Decision

Pada tahap awal, CI menjadi prioritas, sedangkan deployment dapat dilakukan secara terkontrol melalui Docker Compose.

Automated deployment dapat diaktifkan setelah server, credential, dan pipeline telah diuji.

## 10.13. Environment Configuration & Secrets Management

TORQMETRA memiliki beberapa lingkungan aplikasi yang membutuhkan konfigurasi berbeda.

### Environments

| Environment | Purpose |
|---|---|
| Development | Pengembangan fitur |
| Testing | Pengujian otomatis |
| Staging | Pengujian sebelum deployment produksi |
| Production | Aplikasi yang digunakan pengguna |

### Environment Variables

Setiap lingkungan memiliki konfigurasi sendiri.

Contoh konfigurasi:

```env
NODE_ENV=production

DATABASE_URL=postgresql://...

API_BASE_URL=https://api.example.com

OLLAMA_BASE_URL=http://ollama:11434

STORAGE_ENDPOINT=http://seaweedfs:8333
```

Contoh tersebut hanya ilustrasi konfigurasi, bukan nilai credential yang dapat langsung digunakan.

### Secrets Rules

- Jangan memasukkan credential ke GitHub repository.
- `.env` harus masuk `.gitignore`.
- Pisahkan development dan production credentials.
- Jangan menyimpan API key dalam Dockerfile.
- Batasi izin akses terhadap file konfigurasi.
- Gunakan GitHub Actions Secrets untuk credential pipeline apabila dibutuhkan.
- Lakukan rotasi credential jika terjadi kebocoran.

## 10.14. Networking & Server Security

Infrastruktur TORQMETRA harus memiliki pembagian akses yang jelas antara layanan publik dan internal.

### Public Services

Layanan yang dapat diakses pengguna:

- Frontend.
- Backend API melalui reverse proxy.

### Internal Services

Layanan yang tidak boleh diakses langsung dari internet:

- PostgreSQL.
- Ollama.
- SeaweedFS administration.
- Internal management endpoints.
- Monitoring dashboard yang bersifat privat.

### Network Security Rules

- Gunakan Docker internal network untuk komunikasi layanan.
- Hanya publikasikan port yang diperlukan.
- Batasi akses SSH.
- Gunakan SSH key authentication.
- Nonaktifkan login root melalui SSH jika tidak diperlukan.
- Gunakan firewall.
- Batasi hak akses antarcontainer.
- Jangan mengekspos database atau AI runtime secara langsung.
- Gunakan HTTPS untuk koneksi publik.

### Port Example

| Service | Internal Port | Public Access |
|---|---:|---|
| Caddy HTTP | 80 | Yes |
| Caddy HTTPS | 443 | Yes |
| Next.js | 3000 | No direct exposure |
| NestJS | 3001 | No direct exposure |
| PostgreSQL | 5432 | No |
| Ollama | 11434 | No |
| SeaweedFS S3 | 8333 | No direct exposure |
| Uptime Kuma | 3001 (separate internal service) | Restricted |

Port merupakan contoh konfigurasi dan dapat diubah selama tidak menimbulkan konflik.

## 10.15. Backup & Disaster Recovery

TORQMETRA membutuhkan backup agar data tidak hilang ketika terjadi kerusakan perangkat, kesalahan konfigurasi, atau kegagalan deployment.

### Backup Technology

- PostgreSQL `pg_dump`.
- Restic.
- Docker volume backup.
- Backup storage file.

Restic merupakan backup software open-source dengan BSD 2-Clause License yang mendukung penyimpanan pada berbagai backend seperti local directory, SFTP, dan S3-compatible storage.

### Backup Scope

| Data | Backup Method |
|---|---|
| PostgreSQL | Logical backup menggunakan pg_dump |
| SeaweedFS | Backup data dan konfigurasi storage |
| Application Configuration | Secure configuration backup |
| Docker Compose Files | Git repository |
| AI Model | Dapat diunduh ulang apabila tersedia |
| User Uploaded Media | Backup file storage |

### Backup Principles

- Backup database secara teratur.
- Backup file media dan asset penting.
- Simpan backup pada lokasi terpisah dari sumber data utama.
- Jangan menganggap salinan pada disk yang sama sebagai backup yang cukup.
- Lindungi backup yang berisi data pribadi.
- Uji proses restore secara berkala.
- Catat tanggal dan hasil backup.
- Pastikan migration dan aplikasi dapat kembali berjalan menggunakan data hasil restore.

### Initial Backup Policy

Sebagai kebijakan awal:
- Database backup harian.
- Backup tambahan sebelum migration besar.
- Backup file media berdasarkan frekuensi perubahan.
- Retensi awal tujuh backup harian dan empat backup mingguan apabila kapasitas penyimpanan mencukupi.

Frekuensi dan retensi dapat disesuaikan dengan kapasitas server serta tingkat kepentingan data.

## 10.16. Monitoring, Logging & Health Checks

TORQMETRA menggunakan pendekatan monitoring mandiri agar tidak bergantung pada layanan observability berbayar.

### Monitoring Technology

**Uptime Kuma** dipilih sebagai aplikasi monitoring utama.

Uptime Kuma merupakan self-hosted monitoring tool open-source dengan MIT License.

Kemampuan yang relevan:
- HTTP monitoring.
- TCP monitoring.
- Ping monitoring.
- DNS monitoring.
- WebSocket monitoring.
- Docker container monitoring.
- Notification integration.
- Status page.

### Application Health Checks

Setiap layanan penting harus memiliki mekanisme untuk mengetahui apakah aplikasi berjalan normal.

Contoh:
- Frontend health check.
- Backend health endpoint.
- Database connectivity check.
- Ollama availability.
- Object storage availability.

### Logging

Logging menggunakan:
- Docker logs.
- Backend application logs.
- Frontend server logs.
- Database logs.
- Infrastructure logs.

Log harus memiliki informasi waktu, level, dan konteks yang cukup untuk membantu proses troubleshooting.

### Monitoring Rules

- Jangan mencatat credential atau access token.
- Jangan mencatat informasi sensitif secara berlebihan.
- Pantau penggunaan disk.
- Pantau penggunaan RAM dan CPU.
- Pantau kesehatan layanan database.
- Pantau ketersediaan AI runtime.
- Pastikan monitoring dashboard tidak terbuka tanpa perlindungan.

Prometheus dan Grafana dapat dievaluasi apabila kebutuhan observability semakin kompleks, tetapi belum menjadi dependency wajib.

## 10.17. Deployment Workflow

Proses deployment TORQMETRA harus memiliki urutan yang jelas agar perubahan aplikasi tidak merusak data atau layanan yang sedang berjalan.

### Initial Deployment Workflow

1. Developer menyelesaikan fitur pada environment development.
2. Perubahan disimpan ke Git repository.
3. GitHub Actions menjalankan linting, type checking, testing, dan build.
4. Developer memeriksa hasil pipeline.
5. Docker image dibangun untuk frontend dan backend.
6. Database migration diperiksa.
7. Perubahan dipublikasikan pada environment staging atau pengujian.
8. Aplikasi diuji.
9. Deployment ke production dijalankan melalui Docker Compose.
10. Health checks dan monitoring memverifikasi layanan.
11. Backup dan rollback plan tersedia apabila deployment gagal.

### Deployment Rules

- Jangan menjalankan migration produksi secara sembarangan.
- Jangan menghapus volume database saat redeploy.
- Gunakan versi image atau release yang jelas.
- Periksa log setelah deployment.
- Sediakan strategi rollback.
- Jangan menyebarkan credential dalam workflow.
- Pastikan aplikasi dapat dipulihkan jika deployment gagal.

## 10.18. Infrastructure Scalability & Future Expansion

TORQMETRA menggunakan pendekatan single-node deployment pada tahap awal.

Ketika kebutuhan meningkat, infrastruktur dapat dikembangkan secara bertahap.

### Future Expansion

| Area | Potential Development |
|---|---|
| Application | Multiple backend instances |
| Database | Read replicas and advanced database optimization |
| Storage | Distributed SeaweedFS storage |
| AI Runtime | Dedicated inference machine |
| Networking | Advanced reverse proxy and load balancing |
| Monitoring | Prometheus and Grafana |
| Deployment | Automated release orchestration |
| Caching | Dedicated cache service |
| Background Processing | Separate worker nodes |

### Technologies Deferred

- Kubernetes.
- Docker Swarm.
- Multi-region deployment.
- Complex load balancing.
- Paid managed databases.
- Paid cloud GPU.
- Paid monitoring service.
- Paid CDN subscription.

Teknologi tersebut tidak diperlukan pada tahap awal dan baru dipertimbangkan apabila peningkatan kebutuhan benar-benar membenarkannya.

## 10.19. Free-Only Infrastructure Policy

TORQMETRA mempertahankan prinsip free-only yang juga sudah diterapkan pada Section 07.

Kebijakan ini mencakup bukan hanya AI, tetapi seluruh infrastruktur dan layanan pendukung.

### Allowed

- Open-source software.
- Free container runtime.
- Free development tools.
- Self-hosted applications.
- Free TLS certificates.
- Free CI/CD usage within allowed quotas.
- Free hosting tiers untuk testing dan preview.
- Free open-source monitoring.
- Self-hosted database dan object storage.

### Not Allowed as Mandatory Dependencies

- Paid VPS subscription.
- Paid cloud database.
- Paid object storage requirement.
- Paid AI inference API.
- Paid GPU inference.
- Paid deployment platform.
- Paid monitoring subscription.
- Paid CI/CD runner.
- Mandatory domain subscription.
- Automatic paid fallback.

### Spending Protection

- Jangan mengaktifkan layanan pay-as-you-go sebagai dependency aplikasi.
- Jangan memasukkan metode pembayaran hanya untuk mengandalkan free-tier tanpa memahami risiko overage.
- Matikan penggunaan layanan jika kuota gratis habis dan layanan berpotensi menimbulkan biaya.
- Gunakan budget dan spending controls apabila platform menyediakannya.
- Periksa perubahan kebijakan free tier secara berkala.

**Important:** Kebijakan gratis berlaku untuk software dan layanan yang dipilih. Server, listrik, internet, serta kapasitas penyimpanan tetap membutuhkan perangkat keras dan infrastruktur yang tersedia.

## 10.20. Final Infrastructure & Deployment Stack

Berikut keputusan utama infrastruktur TORQMETRA:

| Category | Selected Technology |
|---|---|
| Operating System | Ubuntu Server 26.04 LTS baseline |
| Development Environment | Windows 11 + WSL2 |
| Containerization | Docker Engine |
| Development Container Runtime | Docker Desktop Personal |
| Container Management | Docker Compose |
| Deployment Architecture | Self-Hosted |
| Server Architecture | Single-Node Deployment initially |
| Reverse Proxy | Caddy |
| HTTPS / SSL | Let's Encrypt |
| CI/CD | GitHub Actions |
| Object Storage | SeaweedFS |
| Database Hosting | Self-Hosted PostgreSQL |
| AI Runtime Deployment | Ollama on self-hosted hardware |
| Backup | pg_dump + Restic |
| Monitoring | Uptime Kuma |
| Logging | Docker Logs + Application Logs |
| Security | Firewall, SSH hardening, HTTPS, isolated networks |
| Deployment Method | Docker Compose |
| Infrastructure Cost | Free Software + Existing Hardware |

### Final Decision

TORQMETRA menggunakan Docker Engine dan Docker Compose sebagai fondasi utama containerization dan deployment.

Aplikasi frontend Next.js, backend NestJS, database PostgreSQL, AI runtime Ollama, dan layanan pendukung dijalankan pada infrastruktur self-hosted yang dikelola sendiri.

Ubuntu Server LTS digunakan sebagai target sistem operasi produksi, sedangkan Windows 11 dengan WSL2 dan Docker Desktop digunakan pada lingkungan pengembangan.

Caddy mengatur reverse proxy dan HTTPS melalui Let's Encrypt. SeaweedFS disiapkan untuk kebutuhan object storage self-hosted, sedangkan Restic dan PostgreSQL backup digunakan untuk melindungi data aplikasi.

GitHub Actions digunakan untuk mengotomatisasi proses testing dan build. Uptime Kuma digunakan untuk memonitor layanan.

Tidak ada layanan hosting, database, object storage, AI API, atau deployment berbayar yang menjadi dependency wajib.

**Prinsip akhir: TORQMETRA harus dapat dibangun, dijalankan, diuji, dan dikembangkan menggunakan software gratis serta infrastruktur yang dikendalikan sendiri. Ketersediaan layanan publik akan mengikuti kapasitas hardware dan koneksi yang benar-benar tersedia.**

### Official References

- [Ubuntu Server — Official Download](https://ubuntu.com/download/server)
- [Ubuntu — Release Lifecycle](https://ubuntu.com/about/release-cycle)
- [Docker Engine — Documentation](https://docs.docker.com/engine/)
- [Docker Engine — Installation](https://docs.docker.com/engine/install/)
- [Docker Desktop — License](https://docs.docker.com/subscription-billing/desktop-license/)
- [Docker Compose — Official Documentation](https://docs.docker.com/compose/)
- [Docker Compose — Production Deployment](https://docs.docker.com/compose/how-tos/production/)
- [Next.js — Self-Hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [NestJS — Deployment](https://docs.nestjs.com/deployment)
- [Caddy — Official Documentation](https://caddyserver.com/docs/)
- [Caddy — Automatic HTTPS](https://caddyserver.com/docs/automatic-https)
- [Let's Encrypt — About](https://letsencrypt.org/about/)
- [GitHub Actions — Billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [SeaweedFS — Official GitHub](https://github.com/seaweedfs/seaweedfs)
- [Restic — Official GitHub](https://github.com/restic/restic)
- [Uptime Kuma — Official GitHub](https://github.com/louislam/uptime-kuma)
- [Render — Free Deployment Limitations](https://render.com/docs/free)
- [Vercel — Hobby Plan](https://vercel.com/docs/plans/hobby)
- [Cloudflare Workers — Limits](https://developers.cloudflare.com/workers/platform/limits/)
- [MinIO — Legal and Product Status](https://www.min.io/legal) 

# 11. Supporting Tools

**Status:** Draft for Review

## 11.1. Supporting Tools Overview

Supporting Tools merupakan kumpulan perangkat lunak dan utilitas yang mendukung proses pengembangan, pengujian, pengelolaan source code, keamanan, dokumentasi, serta pemeliharaan TORQMETRA.

Tools ini tidak menjadi bagian langsung dari fitur yang digunakan pengunjung website. Namun, keberadaannya membantu developer membangun aplikasi secara lebih terstruktur dan menjaga kualitas proyek.

TORQMETRA menggunakan tools yang tersedia secara gratis atau open-source, tanpa mewajibkan subscription premium.

### Main Supporting Tools Stack

| Category | Technology | Responsibility |
|---|---|---|
| Code Editor | Visual Studio Code | Pengembangan dan pengelolaan source code |
| Version Control | Git | Melacak perubahan source code |
| Repository Hosting | GitHub Free | Menyimpan repository dan berkolaborasi |
| Package Manager | pnpm 12.x | Mengelola dependency JavaScript dan TypeScript |
| Code Linting | ESLint | Memeriksa pola dan potensi masalah kode |
| Code Formatting | Prettier | Menjaga konsistensi format kode |
| Unit & Integration Testing | Vitest | Menguji fungsi dan modul aplikasi |
| Backend Testing | NestJS Testing + Supertest | Menguji modul dan endpoint backend |
| End-to-End Testing | Playwright | Menguji aplikasi melalui browser |
| API Testing Client | Bruno | Menguji dan mengelola request API |
| Database GUI | DBeaver Community | Mengelola dan mengeksplorasi PostgreSQL |
| Dependency Security | Dependabot + pnpm audit | Mengidentifikasi dependency rentan |
| Secret Scanning | Gitleaks | Mendeteksi credential yang tidak sengaja masuk repository |
| Container Security | Trivy | Memeriksa image container dan dependency |
| Web Security Testing | OWASP ZAP | Melakukan pengujian keamanan aplikasi web |
| Documentation | Markdown + Mermaid | Menyusun dokumentasi dan diagram |
| Project Management | GitHub Issues & Projects | Mengelola tugas dan progres pengembangan |
| Personal Documentation | Notion | Mengelola catatan dan dokumentasi pembelajaran |

**Prinsip utama:** Supporting Tools harus melengkapi teknologi utama, bukan menggantikannya atau membuat arsitektur menjadi terlalu kompleks.

## 11.2. Visual Studio Code — Code Editor

**Visual Studio Code (VS Code)** dipilih sebagai code editor utama untuk pengembangan TORQMETRA.

VS Code merupakan code editor yang mendukung JavaScript, TypeScript, Python, HTML, CSS, JSON, YAML, dan berbagai bahasa lainnya.

Alasan pemilihan:

- Gratis untuk penggunaan pribadi maupun komersial berdasarkan lisensi produknya.
- Mendukung pengembangan frontend dan backend.
- Memiliki built-in terminal.
- Memiliki debugger.
- Mendukung integrasi Git.
- Mendukung extension ecosystem.
- Dapat digunakan bersama Docker dan WSL2.
- Mendukung berbagai kebutuhan pengembangan melalui extension.

### Recommended Extensions

| Extension | Purpose |
|---|---|
| ESLint | Integrasi linting |
| Prettier | Integrasi code formatting |
| Docker | Mengelola container dari editor |
| GitHub Pull Requests | Mengelola pull request dan repository |
| Playwright Test | Menjalankan serta memeriksa browser tests |
| Python | Mendukung pengembangan Python |
| Markdown All in One | Membantu pengelolaan dokumentasi Markdown |

Extension bersifat pendukung. Tidak semua harus dipasang apabila fitur yang sama sudah tersedia dari editor atau CLI.

### Editor Rules

- Gunakan VS Code sebagai editor utama.
- Gunakan extension yang memang relevan.
- Hindari extension yang tidak memiliki kebutuhan jelas.
- Periksa lisensi extension sebelum digunakan.
- Jangan menjadikan extension berbayar sebagai dependency wajib.
- Simpan konfigurasi workspace yang diperlukan di repository.

VS Code merupakan produk gratis, tetapi source code distribusinya dan lisensi produk VS Code perlu dibedakan dari lisensi extension pihak ketiga. <Cite refs={["turn174996search3","turn174996search9"]}/>

## 11.3. Git — Version Control System

**Git** dipilih sebagai teknologi utama version control.

Git merupakan distributed version control system yang digunakan untuk mencatat perubahan source code dan mengelola riwayat pengembangan.

### Capabilities

- Tracking perubahan kode.
- Commit history.
- Branch management.
- Merge.
- Conflict resolution.
- Rollback.
- Collaboration.
- Repository synchronization.

### Why Git?

Git memungkinkan setiap perubahan TORQMETRA dicatat dengan jelas.

Developer dapat mengetahui:
- Kapan perubahan dilakukan.
- File yang mengalami perubahan.
- Tujuan perubahan.
- Versi aplikasi yang digunakan.
- Perubahan yang perlu diperbaiki atau dibatalkan.

### Git Workflow

TORQMETRA menggunakan pendekatan branch-based development yang sederhana.

Contoh branch:

| Branch | Responsibility |
|---|---|
| `main` | Source code yang dianggap stabil |
| `develop` | Integrasi pekerjaan pengembangan apabila diperlukan |
| `feature/*` | Pengembangan fitur baru |
| `fix/*` | Perbaikan bug |
| `docs/*` | Perubahan dokumentasi |

Untuk pengembangan personal, workflow dapat tetap dibuat sederhana dan tidak harus selalu menggunakan seluruh jenis branch.

### Commit Convention

Gunakan Conventional Commits sebagai standar penamaan commit.

Contoh:

```text
feat: add vehicle comparison
fix: correct garage authorization
docs: update backend architecture
refactor: reorganize vehicle service
test: add vehicle catalog tests
chore: update dependencies
```

Tujuannya adalah membuat riwayat perubahan lebih mudah dipahami dan dipelihara.

Git tersedia gratis dan open-source. <Cite refs={["turn922869search1"]}/>

## 11.4. GitHub — Repository Hosting & Collaboration

**GitHub Free** dipilih sebagai platform utama untuk menyimpan repository TORQMETRA.

GitHub mendukung pengelolaan repository, pull request, issues, project boards, dan integrasi dengan CI/CD.

### Main Responsibilities

- Menyimpan source code.
- Menyimpan dokumentasi proyek.
- Mengelola perubahan melalui commit.
- Menyimpan branch.
- Mengelola pull request.
- Mengelola issues dan bug reports.
- Menyimpan workflow GitHub Actions.
- Mengelola dependency security alerts.

### GitHub Free

GitHub Free saat ini menyediakan:

- Unlimited public repositories.
- Unlimited private repositories.
- Dependabot security dan version updates.
- GitHub Issues & Projects.
- 2.000 GitHub Actions minutes per bulan untuk private repository.
- Standard GitHub Actions usage gratis untuk public repositories.

Beberapa layanan tambahan seperti Codespaces dan larger runners memiliki ketentuan biaya tersendiri.

### Repository Organization

TORQMETRA menggunakan GitHub repository sebagai tempat utama penyimpanan:

- Source code frontend.
- Source code backend.
- Docker configuration.
- Database migration.
- Environment example files.
- Technical documentation.
- AI coding instructions.
- Testing configuration.

### Repository Rules

- Jangan mengunggah secret atau credential.
- Gunakan `.gitignore`.
- Jangan menyimpan file database runtime ke repository.
- Hindari mengunggah file 3D berukuran besar tanpa kebutuhan.
- Pisahkan file source asset dengan file produksi apabila diperlukan.
- Gunakan README dan dokumentasi untuk menjelaskan proyek.
- Catat perubahan penting melalui commit.

### Free Usage Rules

GitHub Free menjadi pilihan utama, tetapi fitur yang memiliki kuota harus dikelola.

- Jangan menganggap GitHub Actions pada private repository tidak terbatas.
- Jangan mengaktifkan produk usage-based tanpa kebutuhan.
- Hindari ketergantungan pada Codespaces berbayar.
- Gunakan self-hosted runner apabila kapasitas GitHub-hosted runner tidak mencukupi.
- Tidak perlu menggunakan fitur GitHub Team atau Enterprise untuk workflow awal.

GitHub Free juga menyediakan Issues dan Projects sehingga tidak diperlukan project management berbayar sebagai kewajiban proyek. <Cite refs={["turn481019view0","turn876119search2"]}/>

## 11.5. pnpm — Package Manager

**pnpm 12.x** dipilih sebagai package manager utama untuk proyek JavaScript dan TypeScript TORQMETRA.

Package manager bertugas mengelola dependency yang dibutuhkan oleh frontend, backend, testing, dan tooling lainnya.

Alasan pemilihan pnpm:

- Pengelolaan dependency yang efisien.
- Penggunaan disk yang lebih hemat melalui package store.
- Mendukung workspace.
- Mendukung lockfile.
- Memiliki mekanisme dependency isolation.
- Mendukung ekosistem Next.js dan NestJS.
- Dapat digunakan bersama Node.js 26.

### Why pnpm?

TORQMETRA memiliki beberapa aplikasi dan modul TypeScript.

pnpm dapat membantu mengelola dependency secara konsisten tanpa perlu membuat instalasi package yang berulang pada setiap proyek.

### Workspace Support

Jika frontend dan backend dikelola dalam satu repository, pnpm workspace dapat digunakan untuk mengatur beberapa package sekaligus.

Contoh struktur:

```text
TORQMETRA/
│
├── apps/
│   ├── frontend/
│   └── backend/
│
├── packages/
│   └── shared/
│
├── package.json
└── pnpm-workspace.yaml
```

Struktur tersebut merupakan contoh. Penggunaan shared package hanya dilakukan apabila memang diperlukan.

### Package Management Rules

- Gunakan pnpm sebagai package manager utama.
- Simpan `pnpm-lock.yaml`.
- Gunakan `pnpm install --frozen-lockfile` pada CI.
- Hindari mencampur pnpm, npm, dan Yarn pada satu workspace.
- Jangan menghapus lockfile tanpa alasan.
- Gunakan versi dependency yang kompatibel.
- Periksa dependency sebelum menambahkan package baru.

pnpm 12 mendukung Node.js 26 berdasarkan compatibility table pada dokumentasi resminya. <Cite refs={["turn784698search0","turn876119search13"]}/>

## 11.6. ESLint — Code Linting

**ESLint** dipilih sebagai tool utama untuk menganalisis kode JavaScript dan TypeScript.

ESLint membantu menemukan pola kode yang berpotensi menimbulkan bug, kesalahan implementasi, serta ketidakkonsistenan aturan penulisan kode.

### Responsibilities

- Memeriksa pola JavaScript dan TypeScript.
- Mengidentifikasi unused variables.
- Membantu memeriksa kesalahan umum.
- Memeriksa aturan React.
- Membantu menjaga konsistensi penulisan.
- Mengintegrasikan linting ke dalam workflow development.

### Implementation

ESLint digunakan pada:

- Next.js frontend.
- NestJS backend.
- Shared TypeScript packages.
- Test files apabila konfigurasi membutuhkannya.

Gunakan konfigurasi yang kompatibel dengan framework dan versi TypeScript yang dipilih.

### Rules

- Linting harus dapat dijalankan melalui CLI.
- Gunakan konfigurasi bersama sejauh memungkinkan.
- Hindari menonaktifkan banyak aturan tanpa alasan.
- Perbaikan lint error harus menjadi bagian dari proses sebelum perubahan diselesaikan.
- Gunakan ESLint bersama TypeScript type checking.

ESLint bukan pengganti compiler TypeScript dan tidak menjamin seluruh logika aplikasi benar.

## 11.7. Prettier — Code Formatter

**Prettier** dipilih sebagai code formatter utama.

Prettier berfungsi untuk mengatur format source code secara otomatis sehingga seluruh file memiliki pola penulisan yang konsisten.

### Supported Files

- TypeScript.
- JavaScript.
- JSX dan TSX.
- CSS.
- HTML.
- JSON.
- Markdown.
- YAML.
- GraphQL.

### Why Prettier?

- Mengurangi perbedaan gaya penulisan.
- Mengatur indentation.
- Menjaga konsistensi formatting.
- Mempercepat proses code review.
- Mendukung integrasi editor.
- Dapat dijalankan secara lokal dan melalui CI.

### Formatting Rules

- Gunakan satu konfigurasi Prettier pada repository apabila memungkinkan.
- Simpan `.prettierrc` atau konfigurasi sejenis.
- Format file sebelum commit.
- Gunakan `prettier --check` untuk memeriksa hasil formatting.
- Hindari formatter lain yang menghasilkan konflik konfigurasi.

### ESLint vs Prettier

Kedua tools memiliki tanggung jawab berbeda.

| Tool | Responsibility |
|---|---|
| ESLint | Memeriksa kualitas dan pola kode |
| Prettier | Mengatur format penulisan kode |
| TypeScript Compiler | Memeriksa kesesuaian tipe data |

Ketiganya dapat digunakan bersama tanpa melakukan pekerjaan yang sama.

Prettier mendukung TypeScript, JavaScript, CSS, JSON, Markdown, dan YAML. <Cite refs={["turn922869search0","turn922869search4"]}/>

## 11.8. Vitest — Unit & Integration Testing

**Vitest** dipilih sebagai testing framework utama untuk unit testing dan sebagian integration testing.

Vitest merupakan testing framework yang menyediakan test runner, assertions, mocking, dan utility untuk menguji kode JavaScript serta TypeScript.

Alasan pemilihan:

- Mendukung TypeScript.
- Mendukung mocking dan spies.
- Memiliki test runner yang modern.
- Cocok dengan ekosistem JavaScript dan Vite-based tooling.
- Dapat digunakan pada proyek frontend maupun backend.
- Terintegrasi dengan testing infrastructure NestJS.
- Menggunakan lisensi MIT.

### Test Categories

| Testing Type | Example |
|---|---|
| Unit Testing | Menguji fungsi perhitungan spesifikasi |
| Service Testing | Menguji business logic kendaraan |
| Component Testing | Menguji interaksi komponen React |
| Utility Testing | Menguji fungsi helper |
| Integration Testing | Menguji hubungan beberapa modul |
| Validation Testing | Menguji schema Zod |

### Example

```typescript
import { describe, expect, it } from "vitest";

describe("Vehicle Utility", () => {
  it("should return the correct vehicle category", () => {
    const result = getVehicleCategory("SUV");

    expect(result).toBe("SUV");
  });
});
```

Contoh tersebut hanya ilustrasi penggunaan test runner.

### NestJS Integration

NestJS menyediakan `@nestjs/testing` untuk membantu membuat testing module serta melakukan pengujian terhadap dependency injection.

Proyek NestJS terbaru juga sudah menyediakan konfigurasi Vitest sebagai default testing runner pada scaffold baru.

Dengan demikian, kita dapat menggunakan pendekatan pengujian yang konsisten antara frontend dan backend.

### Testing Rules

- Setiap business logic penting harus memiliki unit tests.
- Business logic kendaraan harus diuji dengan beberapa kasus.
- Validasi request harus memiliki test cases.
- Test harus mencakup kondisi sukses dan gagal.
- Jangan menggunakan production database untuk automated tests.
- Gunakan environment dan data testing yang terpisah.

NestJS secara resmi mendukung integrasi Vitest dan Supertest. <Cite refs={["turn387005search5","turn784698search2"]}/>

## 11.9. Playwright — End-to-End Testing

**Playwright** dipilih sebagai tool utama End-to-End (E2E) Testing.

Playwright memungkinkan pengujian aplikasi melalui browser sehingga interaksi dapat diperiksa seperti ketika pengguna benar-benar menggunakan TORQMETRA.

### Browser Support

Playwright mendukung:
- Chromium.
- Firefox.
- WebKit.
- Browser emulation untuk perangkat mobile.
- Berbagai viewport desktop dan tablet.

### Testing Use Cases

| Test Scenario | Example |
|---|---|
| Authentication | Login dan registrasi |
| Vehicle Catalog | Mencari dan membuka kendaraan |
| Vehicle Details | Membuka informasi spesifikasi |
| Comparison | Membandingkan dua kendaraan |
| Personal Garage | Menambahkan dan menghapus kendaraan |
| Admin Access | Memeriksa pembatasan akses admin |
| Responsive UI | Menguji halaman pada viewport berbeda |
| AI Assistant UI | Menguji alur interaksi frontend dengan AI |
| Simulator UI | Menguji navigasi dan kontrol antarmuka simulator |

### Why Playwright?

- Mendukung browser testing.
- Mendukung auto-waiting.
- Memiliki assertion khusus untuk web.
- Mendukung parallel execution.
- Mendukung tracing dan test reporting.
- Dapat dijalankan pada local machine maupun Docker.

### Testing Strategy

E2E testing dilakukan setelah fitur telah terintegrasi dengan frontend dan backend.

Tidak seluruh test harus dijalankan setiap kali developer mengubah satu baris kode. Test dapat dikelompokkan berdasarkan fitur dan tingkat kepentingannya.

Playwright menggunakan lisensi Apache 2.0 dan menyediakan dukungan pengujian pada beberapa browser utama. <Cite refs={["turn174996search6","turn481019search1","turn784698search7"]}/>

## 11.10. Backend Testing — NestJS Testing & Supertest

Untuk pengujian backend secara khusus, TORQMETRA menggunakan:

- `@nestjs/testing`
- Supertest
- Vitest

### Responsibility

| Tool | Purpose |
|---|---|
| @nestjs/testing | Menyiapkan testing module dan dependency injection |
| Vitest | Menjalankan test |
| Supertest | Mengirim HTTP request untuk pengujian endpoint |

### Testing Examples

- Memastikan controller mengembalikan response yang benar.
- Memeriksa validasi request.
- Memastikan endpoint tidak mengizinkan unauthorized access.
- Memeriksa authorization berdasarkan role.
- Menguji pagination dan filtering.
- Menguji error handling.
- Menguji integrasi service dan repository.

### Rules

- Gunakan test database.
- Mock layanan eksternal jika tidak dibutuhkan dalam pengujian.
- Jangan mengirim request ke AI provider eksternal berbayar.
- Pengujian AI lokal dapat dilakukan apabila Ollama tersedia.
- Jangan menggunakan data pribadi pengguna pada automated tests.

Penggunaan Supertest dan NestJS Testing membantu menjaga agar pengujian endpoint tetap sesuai dengan arsitektur backend.

## 11.11. Bruno — API Testing Client

**Bruno** dipilih sebagai aplikasi utama untuk melakukan pengujian API secara manual.

Bruno merupakan API client yang mendukung REST, GraphQL, gRPC, dan WebSocket.

Alasan pemilihan:

- Open-source.
- Gratis digunakan.
- Tidak membutuhkan akun untuk penggunaan desktop dasar.
- Mendukung penyimpanan collection secara lokal.
- Mendukung Git-based workflow.
- Dapat menjalankan API assertions.
- Mendukung environment variables.
- Memiliki CLI untuk pengujian otomatis.

### Usage in TORQMETRA

Bruno digunakan untuk:

- Menguji login dan registrasi.
- Memeriksa endpoint katalog kendaraan.
- Menguji filtering dan pagination.
- Memeriksa response backend.
- Menguji error status code.
- Menguji hak akses.
- Menguji integrasi API.
- Memeriksa endpoint AI Assistant.

### Collection Management

API collection dapat disimpan dalam repository sebagai dokumentasi pengujian yang dapat diperiksa dan dikelola menggunakan Git.

### Security Rules

- Jangan memasukkan token pribadi ke shared collection.
- Jangan commit credential.
- Gunakan environment variables.
- Gunakan environment terpisah untuk local dan testing.
- Jangan mengirim request yang mengubah data produksi secara tidak sengaja.

Bruno menggunakan pendekatan local-first dengan collection berbasis file dan tanpa ketergantungan cloud untuk workflow dasar. <Cite refs={["turn342379view1","turn174996search8"]}/>

## 11.12. DBeaver Community — Database Management GUI

**DBeaver Community Edition** dipilih sebagai GUI utama untuk mengelola PostgreSQL.

DBeaver membantu developer melihat struktur database dan menjalankan query tanpa harus selalu menggunakan terminal.

### Capabilities

- Database connection management.
- Table exploration.
- SQL editor.
- Data viewing and editing.
- Query execution.
- Schema exploration.
- Relationship inspection.
- Export dan import data sesuai fitur Community.
- Database administration dasar.

### Why DBeaver?

- Gratis dan open-source pada Community Edition.
- Mendukung PostgreSQL.
- Memiliki graphical interface.
- Mendukung berbagai database lain jika dibutuhkan.
- Mempermudah proses debugging data.
- Membantu memahami relasi database.

### Usage in TORQMETRA

DBeaver digunakan untuk:
- Memeriksa tabel kendaraan.
- Melihat relasi database.
- Menjalankan query SQL.
- Memeriksa data hasil migration.
- Memeriksa data Personal Garage.
- Melakukan troubleshooting.
- Memeriksa hasil perubahan database.

### Security Rules

- Gunakan database development atau testing ketika melakukan eksperimen.
- Hindari mengubah data production tanpa alasan dan prosedur yang jelas.
- Jangan menyimpan credential production secara sembarangan.
- Batasi akses database berdasarkan user dan permission.

Community Edition menjadi pilihan utama, bukan DBeaver PRO atau Ultimate. <Cite refs={["turn784698search4","turn174996search7"]}/>

## 11.13. Dependency Management & Security

Selain mengelola dependency melalui pnpm, TORQMETRA perlu memeriksa apakah package yang digunakan masih aman.

Hal ini penting karena aplikasi mengandalkan berbagai library eksternal pada frontend, backend, testing, dan infrastruktur.

### Dependency Security Tools

| Tool | Responsibility |
|---|---|
| Dependabot | Memberikan notifikasi dependency rentan dan update dependency |
| pnpm audit | Memeriksa advisories kerentanan dependency |
| Trivy | Memeriksa dependency, image container, dan misconfiguration |
| GitHub Dependency Graph | Menampilkan dependency repository |

### Dependabot

Dependabot digunakan untuk:
- Mendeteksi dependency rentan.
- Memberikan pemberitahuan keamanan.
- Mengusulkan update dependency.
- Membantu menjaga dependency tetap diperbarui.

Dependabot tersedia pada GitHub Free untuk fitur security dan version updates yang didukung.

### pnpm audit

Gunakan `pnpm audit` untuk memeriksa advisory kerentanan dependency berdasarkan package yang digunakan.

Contoh:

```bash
pnpm audit
```

Hasil pemeriksaan harus dievaluasi sebelum update dependency dilakukan.

Jangan melakukan update otomatis tanpa memperhatikan breaking changes dan kompatibilitas.

## 11.14. Gitleaks — Secret Scanning

**Gitleaks** digunakan sebagai tool untuk mendeteksi secret yang tidak sengaja tersimpan pada file atau Git history.

Contoh informasi sensitif yang perlu ditemukan:

- Database credentials.
- API keys.
- Access tokens.
- Private keys.
- Authentication secrets.
- Password yang tertulis langsung dalam source code.

### Why Gitleaks?

- Open-source.
- Dapat dijalankan secara lokal.
- Dapat melakukan repository scanning.
- Mendukung penggunaan melalui Docker.
- Dapat diintegrasikan dengan pre-commit workflow.

### Example

```bash
gitleaks git .
```

### Important Rules

- Jangan menyimpan `.env` berisi credential di repository.
- Gunakan `.env.example` tanpa secret asli.
- Jalankan secret scanning sebelum perubahan penting dipublikasikan.
- Apabila credential terdeteksi telah bocor, lakukan revoke atau rotasi segera.
- Menghapus secret dari file terbaru saja tidak cukup apabila secret masih berada pada Git history.

Gitleaks saat ini berada pada fase feature-complete dan berfokus pada security fixes. Karena itu, implementasi akan menggunakan release stabil yang masih mendapatkan pembaruan keamanan. Betterleaks dapat dievaluasi sebagai alternatif lanjutan setelah versi stabilnya siap. <Cite refs={["turn387005search1","turn784698search1"]}/>

## 11.15. Trivy — Container & Vulnerability Scanner

**Trivy** dipilih sebagai tool utama untuk memeriksa keamanan image Docker dan dependency.

Trivy merupakan security scanner open-source yang dapat mendeteksi berbagai masalah pada source code, dependency, filesystem, dan container image.

### Capabilities

- Vulnerability scanning.
- Container image scanning.
- Misconfiguration scanning.
- Secret scanning.
- License scanning.
- Software Bill of Materials (SBOM) support.

### Usage in TORQMETRA

Trivy digunakan untuk:
- Memeriksa Docker image frontend.
- Memeriksa Docker image backend.
- Mendeteksi package yang rentan.
- Memeriksa konfigurasi image.
- Membantu mengevaluasi lisensi dependency.
- Memeriksa komponen software sebelum deployment.

### Example

```bash
trivy image torqmetra-backend:latest
```

### Rules

- Lakukan scan sebelum release penting.
- Evaluasi kerentanan berdasarkan severity dan dampaknya.
- Jangan langsung mengabaikan vulnerability tanpa alasan.
- Update image apabila terdapat patch keamanan yang relevan.
- Periksa lisensi dependency yang memiliki aturan khusus.

Trivy menggunakan lisensi Apache 2.0 dan mendukung pemindaian vulnerability, secret, misconfiguration, serta lisensi pada target yang sesuai. <Cite refs={["turn387005search9","turn387005search2","turn387005search0"]}/>

## 11.16. OWASP ZAP — Dynamic Application Security Testing

**OWASP ZAP (Zed Attack Proxy)** dipilih sebagai salah satu tool pengujian keamanan aplikasi web.

ZAP digunakan untuk melakukan Dynamic Application Security Testing (DAST).

DAST menguji aplikasi ketika sedang berjalan dengan mengirim request dan memeriksa respons dari aplikasi.

### Testing Scope

- HTTP security headers.
- Cookie security.
- Input handling.
- Authentication-related behavior.
- Information exposure.
- Common web vulnerabilities.
- API security testing.
- Misconfigured endpoints.

### Usage in TORQMETRA

Pengujian dilakukan terhadap environment TORQMETRA yang dimiliki atau telah mendapatkan izin untuk diuji.

Contohnya:
- Development environment.
- Local staging environment.
- Self-hosted test deployment.

### Security Testing Rules

- Jangan menjalankan active scan terhadap website milik pihak lain tanpa izin.
- Mulai dari passive scanning.
- Gunakan authentication context apabila melakukan authenticated testing.
- Jangan melakukan pengujian yang dapat merusak data.
- Gunakan backup sebelum melakukan pengujian agresif.
- Periksa hasil scan secara manual karena tidak seluruh alert merupakan vulnerability yang benar-benar dapat dieksploitasi.

ZAP memiliki dokumentasi resmi untuk automated scanning, Docker, dan pengujian keamanan aplikasi web. <Cite refs={["turn342379view0","turn876119search5"]}/>

## 11.17. Documentation Tools — Markdown & Mermaid

Dokumentasi teknis TORQMETRA disimpan menggunakan **Markdown**.

Markdown dipilih karena:
- Mudah dibaca.
- Mudah diedit.
- Mendukung version control.
- Dapat disimpan langsung di GitHub.
- Dapat digunakan oleh berbagai AI coding assistants.
- Tidak terikat pada satu platform dokumentasi tertentu.

### Documentation Format

Dokumentasi utama proyek mencakup:

- `README.md`
- `PRD.md`
- `DESIGN.md`
- `ARCHITECTURE.md`
- `TECH_STACK.md`
- `AGENTS.md`

File tambahan dapat dibuat ketika terdapat kebutuhan dokumentasi khusus.

### Mermaid

**Mermaid** digunakan untuk membuat diagram berbasis teks.

Contoh penggunaan:
- System architecture diagram.
- Database relationship overview.
- Application workflow.
- API communication flow.
- Deployment architecture.
- User journey.
- Feature processing workflow.

### Example

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[NestJS Backend]
    C --> D[PostgreSQL]
    C --> E[Ollama AI]
```

Keuntungan Mermaid:
- Diagram berada dalam source text.
- Mudah diperbarui melalui Git.
- Dapat ditampilkan pada platform yang mendukung Mermaid.
- Tidak selalu memerlukan software diagram terpisah.

### Notion Integration

Notion tetap digunakan sebagai personal documentation dan knowledge management workspace.

Peran Notion:
- Menyimpan catatan pengembangan.
- Menyusun roadmap.
- Mengelola referensi pembelajaran.
- Mencatat ide dan evaluasi.
- Mengorganisasi aktivitas proyek.

Namun, source of truth untuk dokumentasi teknis implementasi tetap berada di repository Markdown.

Jika isi Notion dan dokumentasi repository berbeda, dokumen teknis terbaru yang sudah dikonfirmasi dalam repository menjadi acuan implementasi.

## 11.18. GitHub Issues & Projects — Project Management

Untuk pengelolaan task pengembangan, TORQMETRA menggunakan GitHub Issues dan GitHub Projects.

### GitHub Issues

Digunakan untuk mencatat:
- Bug.
- Feature request.
- Technical improvements.
- Documentation tasks.
- Security findings.
- Technical debt.

### GitHub Projects

Digunakan untuk mengatur:
- Planned tasks.
- In Progress tasks.
- Completed tasks.
- Development priorities.
- Feature milestones.

### Example Workflow

```text
Backlog
   |
   v
To Do
   |
   v
In Progress
   |
   v
Review / Testing
   |
   v
Done
```

### Project Management Rules

- Setiap fitur besar sebaiknya memiliki issue.
- Task harus mempunyai deskripsi yang jelas.
- Bug harus memiliki langkah reproduksi.
- Fitur yang sudah selesai dapat ditautkan ke pull request atau commit.
- Prioritas task harus mengikuti roadmap proyek.
- Hindari membuat terlalu banyak board atau workflow yang tidak diperlukan.

GitHub Projects digunakan sebagai task tracker teknis, sementara Notion tetap menjadi tempat dokumentasi dan perencanaan personal.

## 11.19. AI Coding Assistant & Development Automation

AI coding assistant dapat digunakan untuk membantu proses pengembangan TORQMETRA, tetapi tidak menjadi dependency wajib yang harus dibayar.

### AI Coding Assistant Responsibilities

- Membaca dokumentasi proyek.
- Membantu menghasilkan kode.
- Membantu memahami source code.
- Membantu melakukan debugging.
- Mengusulkan refactoring.
- Membantu menulis unit tests.
- Membantu menjelaskan dependency.
- Membantu mengidentifikasi potensi masalah.

### AGENTS.md Integration

`AGENTS.md` berfungsi sebagai instruksi teknis bagi AI coding assistants yang mendukung format tersebut.

Dokumen tersebut harus menjelaskan:
- Identitas dan tujuan TORQMETRA.
- Arsitektur aplikasi.
- Teknologi yang digunakan.
- Struktur repository.
- Coding conventions.
- Aturan keamanan.
- Testing requirements.
- Batasan penggunaan dependency.
- Aturan pengembangan fitur.
- Proses verifikasi hasil pekerjaan.

### AI-Assisted Development Rules

- AI harus membaca dokumentasi sebelum mengubah kode.
- AI tidak boleh mengganti teknologi utama tanpa alasan dan persetujuan.
- AI tidak boleh menambahkan dependency berbayar.
- AI harus menjelaskan perubahan penting.
- AI harus mengikuti PRD dan Architecture.
- AI harus menjalankan atau menjelaskan test yang relevan.
- Developer tetap bertanggung jawab memeriksa hasil kode.
- Kode yang dihasilkan AI tidak otomatis dianggap benar.

### Free-Only Rule

AI coding assistant bersifat opsional.

TORQMETRA tidak bergantung pada subscription AI coding berbayar agar proses development dapat dilanjutkan.

Tools yang memiliki free tier boleh digunakan sebagai bantuan tambahan selama tidak menjadi dependency wajib dan tidak menimbulkan biaya otomatis.

## 11.20. Development Workflow Integration

Supporting Tools harus saling melengkapi dalam satu alur pengembangan.

### Development Workflow

1. Developer membuka proyek melalui VS Code.
2. Source code dikelola menggunakan Git.
3. Dependency diatur dengan pnpm.
4. Kode diperiksa menggunakan ESLint.
5. Kode diformat menggunakan Prettier.
6. Unit dan integration tests dijalankan menggunakan Vitest.
7. Endpoint API diuji menggunakan Bruno.
8. Database diperiksa menggunakan DBeaver.
9. Browser workflow diuji menggunakan Playwright.
10. Security scanner memeriksa dependency, secret, container, dan aplikasi yang berjalan.
11. Perubahan disimpan ke GitHub.
12. GitHub Actions menjalankan proses CI sesuai konfigurasi.
13. Aplikasi diperbarui melalui Docker Compose sesuai Section 10.

### Quality Assurance Principles

- Jangan mengirim perubahan tanpa memeriksa error penting.
- Gunakan automated test untuk fungsi kritis.
- Periksa keamanan dependency.
- Jangan memasukkan secret ke repository.
- Gunakan environment testing.
- Dokumentasikan perubahan arsitektur.
- Pastikan hasil pengujian sesuai tujuan fitur.

Tidak seluruh proses harus dijalankan dengan satu klik. Setiap tool dapat digunakan sesuai kebutuhan dan tingkat risiko perubahan.

## 11.21. Free-Only Supporting Tools Policy

TORQMETRA menerapkan kebijakan gratis pada semua supporting tools.

### Allowed

- Free software.
- Open-source tools.
- Free community editions.
- Self-hosted tools.
- Local development tools.
- Free CLI utilities.
- Free documentation tools.
- Free browser testing tools.
- Free security scanners.

### Not Allowed as Mandatory Dependencies

- VS Code paid extensions.
- Paid API testing subscriptions.
- Paid database management software.
- Paid CI/CD runners.
- Paid security scanner subscriptions.
- Paid project management subscriptions.
- Paid documentation platforms.
- AI coding assistant subscription.
- Paid code formatting or linting tools.
- Paid test management platforms.

### Subscription & Quota Rules

- Tidak boleh mengandalkan fitur trial sementara.
- Tidak boleh mengaktifkan layanan usage-based secara otomatis.
- Free-tier cloud tools hanya sebagai tambahan.
- Periksa batas penggunaan dan lisensi setiap tools.
- Jangan menggantikan software open-source dengan versi premium tanpa kebutuhan yang jelas.
- Fitur premium boleh dievaluasi hanya apabila ada alasan teknis dan persetujuan terpisah, bukan sebagai syarat proyek.

## 11.22. Deferred Supporting Tools & Decisions

| Technology / Approach | Status | Reason |
|---|---|---|
| Visual Studio Code | Selected | Code editor utama |
| Git | Selected | Version control |
| GitHub Free | Selected | Repository hosting dan project management |
| pnpm 12.x | Selected | Package manager |
| ESLint | Selected | Code linting |
| Prettier | Selected | Code formatting |
| Vitest | Selected | Unit dan integration testing |
| Playwright | Selected | End-to-end testing |
| Supertest | Selected | Backend HTTP testing |
| Bruno | Selected | API testing client |
| DBeaver Community | Selected | Database GUI |
| Dependabot | Selected | Dependency security updates |
| Gitleaks | Selected | Secret scanning |
| Trivy | Selected | Dependency dan container security |
| OWASP ZAP | Selected | Dynamic application security testing |
| Markdown + Mermaid | Selected | Technical documentation |
| GitHub Projects | Selected | Technical task management |
| Notion | Supporting Tool | Personal knowledge management |
| CodeQL GitHub Code Scanning | Conditional | Gratis untuk public repository; private repository memerlukan lisensi tambahan |
| Betterleaks | Future Evaluation | Stable v2 belum menjadi baseline |
| SonarQube Server | Deferred | Belum diperlukan sebagai dependency tambahan |
| Paid IDE / Plugins | Not allowed | Tidak sesuai kebijakan free-only |
| Paid Security Scanner | Not allowed | Tidak sesuai kebijakan free-only |

## 11.23. Final Supporting Tools Stack

Berikut rangkuman teknologi pendukung TORQMETRA:

| Category | Selected Technology |
|---|---|
| Code Editor | Visual Studio Code |
| Version Control | Git |
| Repository Hosting | GitHub Free |
| Package Manager | pnpm 12.x |
| Code Linting | ESLint |
| Code Formatting | Prettier |
| Unit Testing | Vitest |
| Backend Testing | NestJS Testing + Supertest |
| End-to-End Testing | Playwright |
| API Testing | Bruno |
| Database GUI | DBeaver Community |
| Dependency Security | Dependabot + pnpm audit |
| Secret Scanning | Gitleaks |
| Container Security | Trivy |
| Web Security Testing | OWASP ZAP |
| Documentation | Markdown + Mermaid |
| Personal Documentation | Notion |
| Project Management | GitHub Issues & Projects |
| AI Coding Instructions | AGENTS.md |

### Final Decision

TORQMETRA menggunakan kombinasi tools gratis dan open-source untuk mendukung seluruh aktivitas pengembangan.

VS Code digunakan sebagai editor utama, Git dan GitHub sebagai sistem version control dan repository hosting, serta pnpm sebagai package manager utama.

ESLint dan Prettier menjaga kualitas serta konsistensi kode. Vitest, NestJS Testing, Supertest, dan Playwright digunakan untuk menguji aplikasi pada tingkat fungsi, integrasi, API, dan browser.

Bruno digunakan untuk pengujian API secara manual, sedangkan DBeaver Community digunakan untuk membantu pengelolaan database.

Dependabot, Gitleaks, Trivy, dan OWASP ZAP menjadi bagian dari workflow pemeriksaan keamanan. Markdown dan Mermaid digunakan untuk dokumentasi teknis, sedangkan Notion tetap digunakan sebagai personal knowledge management workspace.

Seluruh workflow didesain agar dapat dijalankan tanpa mewajibkan subscription berbayar.

**Prinsip akhir: Supporting Tools TORQMETRA harus membantu proses development menjadi terstruktur, dapat diuji, aman, dan mudah dipelihara tanpa menambah kompleksitas atau biaya yang tidak diperlukan.**

### Official References

- [Visual Studio Code — Official Website](https://code.visualstudio.com/)
- [VS Code — License](https://code.visualstudio.com/license)
- [Git — Official Website](https://git-scm.com/)
- [GitHub — Plans & Pricing](https://github.com/pricing)
- [GitHub — Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)
- [GitHub — Code Scanning Availability](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning)
- [pnpm — Official Documentation](https://pnpm.io/)
- [pnpm — Installation & Compatibility](https://pnpm.io/installation)
- [ESLint — Official Documentation](https://eslint.org/docs/latest/)
- [Prettier — Official Documentation](https://prettier.io/docs/)
- [Vitest — Official Documentation](https://vitest.dev/)
- [NestJS — Testing](https://docs.nestjs.com/fundamentals/testing)
- [Playwright — Official Documentation](https://playwright.dev/docs/intro)
- [Playwright — Browser Support](https://playwright.dev/docs/browsers)
- [Bruno — Official Website](https://www.usebruno.com/)
- [Bruno — GitHub Repository](https://github.com/usebruno/bruno)
- [DBeaver Community — Official Download](https://dbeaver.com/edition/community/)
- [Trivy — Official Documentation](https://trivy.dev/docs/)
- [Gitleaks — GitHub Repository](https://github.com/gitleaks/gitleaks)
- [Betterleaks — GitHub Repository](https://github.com/betterleaks/betterleaks)
- [OWASP ZAP — Official Documentation](https://www.zaproxy.org/docs/)
- [OWASP ZAP — GitHub Repository](https://github.com/zaproxy/zaproxy)
- [Mermaid — Official Documentation](https://mermaid.js.org/)
- [Notion — Official Website](https://www.notion.com/) 

# 12. Final Technology Stack

**Status:** Draft for Final Review

## 12.1. Overview

Bagian ini merupakan rekap akhir seluruh teknologi yang telah dipilih dan disetujui untuk pengembangan TORQMETRA.

Technology Stack ini menjadi acuan utama dalam proses perancangan, pengembangan, pengujian, deployment, dan pemeliharaan aplikasi.

Seluruh keputusan disusun berdasarkan kebutuhan TORQMETRA sebagai automotive knowledge platform yang mencakup katalog kendaraan global, automotive encyclopedia, AI Assistant, vehicle comparison, racing simulator, Global Explorer, Personal Garage, serta fitur pendukung lainnya.

### Main Technology Principles

1. **Approved Only:** Hanya teknologi yang sudah disetujui yang boleh digunakan dalam implementasi.
2. **Free-Only:** Tidak boleh ada dependency wajib yang membutuhkan subscription atau pembayaran.
3. **Compatibility:** Seluruh teknologi harus kompatibel satu sama lain.
4. **Maintainability:** Mengutamakan teknologi yang stabil, terdokumentasi, dan mudah dipelihara.
5. **Performance:** Memprioritaskan performa aplikasi pada desktop maupun perangkat mobile.
6. **Security:** Setiap komponen harus mengikuti prinsip keamanan yang sesuai dengan tanggung jawabnya.
7. **Scalability:** Arsitektur dapat dikembangkan tanpa harus membangun ulang fondasi aplikasi.
8. **AI-Assisted Development:** Struktur teknologi harus jelas agar AI coding assistant dapat mengikuti aturan proyek tanpa mengambil keputusan teknologi secara sembarangan.

## 12.2. Approved Core Technology Stack

Bagian ini berisi teknologi utama yang menjadi fondasi aplikasi TORQMETRA.

### A. Programming Languages

| Technology | Responsibility | Status |
|---|---|---|
| TypeScript | Bahasa utama frontend, backend, dan application logic | Approved |
| Python | AI/ML, image processing, data processing, dan scientific computing secara selektif | Approved |
| JavaScript | Runtime ecosystem dan kompatibilitas ekosistem web | Approved |
| SQL | Database queries dan pengelolaan data relasional | Approved |
| HTML | Struktur halaman web | Approved |
| CSS | Styling dan visual presentation | Approved |
| Bash / PowerShell | Automation dan system scripting | Approved |
| JSON / YAML | Data exchange dan konfigurasi aplikasi | Approved |

Go, Rust, C, dan C++ tidak menjadi bahasa utama TORQMETRA. Penggunaannya hanya dapat dipertimbangkan apabila terdapat kebutuhan teknis khusus yang terbukti.

### B. Frontend Technology

| Technology | Responsibility | Status |
|---|---|---|
| Next.js 16.x | Frontend framework dan application routing | Approved |
| React 19.x | UI component library | Approved |
| TypeScript | Frontend application language | Approved |
| Tailwind CSS 4.x | Utility-first styling | Approved |
| Radix UI Primitives | Accessible unstyled UI primitives | Approved |
| Zustand | Shared client-side state management | Approved |
| TanStack Query v5 | Client-side server-state management apabila diperlukan | Approved |
| React Hook Form | Form management | Approved |
| Zod | Runtime schema validation | Approved |
| Lucide React | Icon library | Approved |
| Next.js Image | Image optimization | Approved |
| Next.js App Router | Routing dan rendering architecture | Approved |

Frontend menggunakan Server Components sebagai default. Client Components hanya digunakan ketika fitur membutuhkan interaksi, state, browser API, atau kemampuan client-side lainnya.

### C. Backend Technology

| Technology | Responsibility | Status |
|---|---|---|
| Node.js | Backend JavaScript runtime | Approved |
| NestJS | Backend application framework | Approved |
| TypeScript | Backend application language | Approved |
| Modular Monolith | Backend architectural approach | Approved |
| Backend Modules | Pemisahan domain dan business logic | Approved |

Backend bertanggung jawab terhadap business logic, autentikasi, otorisasi, pengelolaan data, integrasi AI, file processing, dan API.

Frontend tidak boleh mengambil alih tanggung jawab backend yang berhubungan dengan keamanan, database, dan business logic utama.

### D. Database & ORM

| Technology | Responsibility | Status |
|---|---|---|
| PostgreSQL | Relational database utama | Approved |
| Drizzle ORM | Database ORM dan query management | Approved |
| SQL | Database query language | Approved |
| Database Migration | Pengelolaan perubahan struktur database | Approved |

PostgreSQL menjadi sumber utama penyimpanan data terstruktur TORQMETRA, termasuk informasi kendaraan, pengguna, artikel, spesifikasi, dan data aplikasi lainnya.

Drizzle ORM digunakan untuk mengelola interaksi antara backend dan database dengan pendekatan TypeScript.

Detail schema, relasi, index, constraint, dan migration akan ditetapkan dalam `DATA_MODEL.md`.

### E. API & Integration

| Technology | Responsibility | Status |
|---|---|---|
| REST API | Komunikasi frontend dan backend | Approved |
| JSON | Format pertukaran data | Approved |
| OpenAPI | API specification dan documentation | Approved |
| HTTP / HTTPS | Application communication protocol | Approved |
| Backend API Validation | Validasi request dan response | Approved |
| API Versioning | Pengelolaan evolusi API | Approved |

REST API menjadi pendekatan utama komunikasi aplikasi.

Backend menjadi sumber otoritatif untuk validasi, autentikasi, otorisasi, dan pemrosesan business logic.

Detail endpoint, request, response, error handling, dan kontrak API akan ditetapkan dalam `API_SPEC.md`.

### F. AI & Machine Learning

| Technology | Responsibility | Status |
|---|---|---|
| Ollama | Local AI model runtime | Approved |
| Approved AI Model(s) from Section 07 | Model untuk automotive knowledge dan AI Assistant | Approved |
| Python | Supporting AI/ML processing | Approved |
| Local Inference | Menjalankan AI tanpa paid inference API | Approved |
| Image Processing | Pemrosesan gambar kendaraan dan komponen | Approved |
| Backend AI Integration | Penghubung AI dengan aplikasi | Approved |

AI Assistant menggunakan pendekatan local inference melalui Ollama sesuai model yang telah ditetapkan pada Section 07.

AI digunakan untuk mendukung pencarian dan pemahaman informasi otomotif, penjelasan spesifikasi kendaraan, serta analisis gambar kendaraan atau komponennya sesuai kemampuan model.

### AI Cost Policy

- Tidak menggunakan paid AI API sebagai dependency wajib.
- Tidak menggunakan model yang mengharuskan subscription.
- Tidak mengaktifkan paid cloud inference secara otomatis.
- Model harus dapat dijalankan melalui runtime yang telah disetujui.
- Ukuran model harus mempertimbangkan kemampuan hardware.
- AI Assistant harus memiliki fallback ketika model tidak tersedia.
- Fitur katalog dan informasi kendaraan tetap berjalan tanpa AI.

Nama, varian, quantization, dan konfigurasi model mengikuti keputusan spesifik pada Section 07. Model lain tidak otomatis disetujui hanya karena dianggap lebih baru atau lebih kuat.

### G. 3D & Interactive Experience

| Technology | Responsibility | Status |
|---|---|---|
| Three.js | 3D rendering engine | Approved |
| React Three Fiber | Integrasi Three.js dengan React | Approved |
| WebGL | Browser-based 3D rendering | Approved |
| GLB / glTF | Format asset 3D | Approved |

Teknologi 3D digunakan untuk mendukung pengalaman visual kendaraan dan fitur interaktif yang telah ditetapkan dalam desain TORQMETRA.

Implementasi harus mempertimbangkan performa perangkat, ukuran asset, loading, dan kemampuan browser.

Detail penggunaan library tambahan, simulator, dan integrasi visual mengikuti keputusan pada Section 08.

### H. Motion & Animation

| Technology | Responsibility | Status |
|---|---|---|
| CSS Transitions & Keyframes | Native UI animation | Approved |
| Motion for React | React UI animation | Approved |
| GSAP 3.13+ | Advanced animation dan timeline | Approved |
| @gsap/react | Integrasi GSAP dengan React | Approved |
| GSAP ScrollTrigger | Scroll-based storytelling | Approved |
| Embla Carousel 8.6.x | Carousel management | Approved |
| Embla Autoplay Plugin | Automatic carousel transition | Approved |
| prefers-reduced-motion | Accessibility dan motion preference | Approved |

TORQMETRA menggunakan Hybrid Motion System.

CSS menjadi pilihan utama untuk animasi sederhana, Motion untuk interaksi UI berbasis React, GSAP untuk animasi kompleks dan scroll storytelling, serta Embla untuk carousel.

Hero carousel menggunakan autoplay dengan kontrol pengguna dan dukungan reduced motion.

### I. Infrastructure & Deployment

| Technology | Responsibility | Status |
|---|---|---|
| Ubuntu Server 26.04 LTS | Production operating system baseline | Approved |
| Windows 11 + WSL2 | Development environment | Approved |
| Docker Engine | Containerization | Approved |
| Docker Desktop Personal | Local container development | Approved |
| Docker Compose | Multi-container management | Approved |
| Caddy | Reverse proxy | Approved |
| Let's Encrypt | Free TLS certificates | Approved |
| GitHub Actions | CI/CD automation | Approved |
| SeaweedFS | Self-hosted object storage | Approved |
| Ollama | Self-hosted AI runtime | Approved |
| Restic | Backup management | Approved |
| PostgreSQL Backup | Database backup | Approved |
| Uptime Kuma | Service monitoring | Approved |
| Docker Logs + Application Logs | Logging | Approved |

Deployment menggunakan Containerized Self-Hosted Infrastructure.

Docker dan Docker Compose menjadi fondasi utama agar aplikasi dapat dijalankan dan dikontrol pada perangkat atau server yang dikelola sendiri.

Tidak ada layanan hosting, database, object storage, AI inference, atau deployment berbayar yang menjadi dependency wajib.

## 12.3. Approved Supporting Technology Stack

Supporting Stack merupakan teknologi pendukung yang membantu proses development, testing, debugging, version control, dokumentasi, dan pemeliharaan aplikasi.

Seluruh tools yang telah dipilih pada Section 11 menjadi bagian dari kategori ini.

| Category | Selected Technology | Responsibility |
|---|---|---|
| Development Tools | Mengikuti keputusan Section 11 | Lingkungan pengembangan |
| Code Editor / IDE | Mengikuti keputusan Section 11 | Penulisan dan pengelolaan source code |
| Version Control | Mengikuti keputusan Section 11 | Pengelolaan perubahan kode |
| Repository Management | Mengikuti keputusan Section 11 | Penyimpanan dan kolaborasi source code |
| Package Management | Mengikuti keputusan Section 11 | Dependency management |
| Code Quality | Mengikuti keputusan Section 11 | Linting dan formatting |
| Testing Tools | Mengikuti keputusan Section 11 | Pengujian aplikasi |
| API Development Tools | Mengikuti keputusan Section 11 | API testing dan debugging |
| Database Tools | Mengikuti keputusan Section 11 | Database inspection dan management |
| Security Tools | Mengikuti keputusan Section 11 | Security assessment |
| Documentation Tools | Mengikuti keputusan Section 11 | Technical documentation |
| Productivity Tools | Mengikuti keputusan Section 11 | Pengelolaan proses development |

**Implementation Rule:** Nama tool, versi, lisensi, dan batas penggunaan mengikuti daftar Approved pada Section 11. Tabel ini merupakan pengelompokan tanggung jawab, bukan izin untuk mengganti atau menambahkan tool baru.

## 12.4. Final Architecture Overview

Secara keseluruhan, teknologi TORQMETRA membentuk arsitektur sebagai berikut:

```text
                         USER
                           |
                           v
                     WEB BROWSER
                           |
                           v
                  CADDY REVERSE PROXY
                           |
                +----------+----------+
                |                     |
                v                     v
           NEXT.JS FRONTEND       NESTJS BACKEND
                |                     |
                |             +-------+-------+
                |             |       |       |
                |             v       v       v
                |        POSTGRESQL  OLLAMA  SEAWEEDFS
                |             |       |       |
                |             |       |       |
                +-------------       |       |
                                      |       |
                                      v       |
                               APPROVED AI   |
                                  MODEL       |
                                              |
                                              v
                                      MEDIA / ASSETS

       ADDITIONAL APPLICATION TECHNOLOGIES

       React + TypeScript
       Tailwind CSS + Radix UI
       Zustand + TanStack Query
       Three.js + React Three Fiber
       Motion + GSAP + Embla Carousel

       INFRASTRUCTURE

       Ubuntu Server
       Docker Engine
       Docker Compose
       Caddy + Let's Encrypt
       GitHub Actions
       Restic + PostgreSQL Backup
       Uptime Kuma
```

Diagram tersebut merupakan gambaran hubungan teknologi, bukan diagram deployment yang menggambarkan seluruh detail jaringan dan keamanan. Detail implementasi akan diperjelas dalam dokumen arsitektur dan deployment tersendiri.

## 12.5. Technology Decision Classification

Seluruh teknologi TORQMETRA dibagi menjadi tiga kategori.

### A. Approved — Core Stack

Teknologi utama yang menjadi fondasi aplikasi dan wajib digunakan sesuai tanggung jawabnya.

Contoh:
- TypeScript.
- Next.js.
- React.
- NestJS.
- PostgreSQL.
- Drizzle ORM.
- REST API.
- Ollama dan model AI yang disetujui.
- Three.js.
- React Three Fiber.
- Docker Engine.
- Docker Compose.

### B. Approved — Supporting Stack

Teknologi yang telah disetujui untuk membantu kebutuhan khusus dalam pengembangan dan pemeliharaan.

Contoh:
- Tailwind CSS.
- Radix UI.
- Zustand.
- TanStack Query.
- React Hook Form.
- Zod.
- Lucide React.
- Motion.
- GSAP.
- Embla Carousel.
- Caddy.
- SeaweedFS.
- GitHub Actions.
- Restic.
- Uptime Kuma.
- Seluruh supporting tools yang telah disetujui pada Section 11.

### C. Deferred — Future Expansion

Teknologi yang belum menjadi bagian dari implementasi saat ini.

Teknologi Deferred tidak boleh dipasang atau digunakan oleh AI coding assistant tanpa persetujuan baru.

Contoh teknologi yang ditunda atau tidak dipilih sebagai fondasi awal:
- Go, Rust, dan C/C++ sebagai bahasa utama.
- Redux Toolkit tanpa kebutuhan state management yang terbukti.
- Vite sebagai build system terpisah untuk aplikasi utama Next.js.
- UI framework tambahan yang menduplikasi fungsi Radix UI.
- Kubernetes dan Docker Swarm.
- Multi-region deployment.
- Paid managed database.
- Paid object storage.
- Paid cloud GPU dan AI inference API.
- Lenis sebagai dependency wajib.
- Lottie sebagai dependency awal.
- Motion+ dan plugin premium.
- Paid animation templates.
- Monitoring dan observability service berbayar.

Daftar Deferred dapat berkembang apabila kebutuhan teknis baru benar-benar muncul, tetapi setiap perubahan harus melalui evaluasi dan persetujuan.

## 12.6. Global Technology Rules

Seluruh implementasi TORQMETRA harus mengikuti aturan berikut.

### 1. Approved Technology Only

AI coding assistant harus menggunakan teknologi yang telah ditetapkan sebagai Approved.

Tidak boleh menambahkan framework, library, database, atau layanan baru tanpa alasan teknis dan persetujuan.

### 2. No Unapproved Dependency

Sebelum menambahkan dependency:
- Periksa apakah teknologi sudah terdaftar.
- Periksa tanggung jawabnya.
- Periksa kompatibilitas.
- Periksa lisensi.
- Periksa apakah sudah ada teknologi lain dengan fungsi yang sama.
- Pastikan tidak ada subscription wajib.

### 3. Free-Only Requirement

Seluruh dependency wajib harus dapat digunakan tanpa biaya berlangganan.

Jika sebuah layanan mempunyai free tier dengan kuota terbatas, kuota tersebut harus diperiksa dan tidak boleh menjadi sumber biaya otomatis.

### 4. Version Compatibility

Gunakan versi stabil yang kompatibel dengan keseluruhan stack.

- Hindari versi prerelease untuk dependency produksi.
- Hindari upgrade major tanpa evaluasi.
- Periksa peer dependencies.
- Pertahankan lockfile.
- Dokumentasikan perubahan versi penting.

Versi patch terbaru tidak harus langsung digunakan apabila belum terbukti kompatibel dengan project.

### 5. No Duplicate Responsibilities

Jangan menggunakan beberapa library untuk tanggung jawab yang sama tanpa kebutuhan yang jelas.

Contoh:
- Jangan menggunakan dua ORM untuk database yang sama.
- Jangan menggunakan beberapa UI framework untuk komponen yang sama.
- Jangan mengendalikan elemen animasi yang sama menggunakan Motion dan GSAP sekaligus.
- Jangan menggunakan beberapa smooth-scrolling library secara bersamaan.

### 6. Security First

- Jangan mengekspos credential.
- Jangan mempercayai validasi frontend sebagai satu-satunya validasi.
- Backend harus memeriksa hak akses.
- Database tidak boleh diakses langsung dari browser.
- AI runtime tidak boleh dibuka langsung ke internet.
- File upload harus divalidasi.
- Dependency harus diperiksa keamanannya.

### 7. Performance First

- Hindari dependency yang tidak dibutuhkan.
- Optimalkan gambar dan asset 3D.
- Gunakan rendering strategy sesuai kebutuhan halaman.
- Batasi penggunaan animasi berat.
- Perhatikan penggunaan RAM dan CPU.
- Pastikan aplikasi tetap dapat digunakan pada perangkat dengan kemampuan terbatas.

### 8. Maintainable Codebase

- Gunakan TypeScript secara konsisten.
- Pisahkan tanggung jawab setiap module.
- Hindari duplikasi kode.
- Gunakan struktur folder yang konsisten.
- Dokumentasikan keputusan teknis penting.
- Gunakan testing untuk menjaga kualitas aplikasi.

### 9. No Automatic Paid Fallback

Jika layanan gratis atau local runtime tidak tersedia, aplikasi harus memberikan status error atau fallback yang telah dirancang.

Aplikasi tidak boleh otomatis beralih ke layanan berbayar.

### 10. Technology Changes Require Approval

Perubahan terhadap teknologi utama harus:
1. Menjelaskan masalah yang ingin diselesaikan.
2. Membandingkan alternatif.
3. Memeriksa biaya dan lisensi.
4. Memeriksa kompatibilitas.
5. Menilai dampak terhadap arsitektur.
6. Mendapatkan persetujuan sebelum implementasi.

## 12.7. Relationship with Other Project Documents

TECH_STACK.md menjadi sumber acuan teknologi untuk dokumen teknis berikutnya.

| Document | Relationship with TECH_STACK.md |
|---|---|
| PRD.md | Menentukan kebutuhan dan fitur produk |
| README.md | Menjelaskan identitas dan gambaran proyek |
| DESIGN.md | Menetapkan visual dan pengalaman pengguna |
| ARCHITECTURE.md | Menjelaskan struktur dan hubungan sistem |
| TECH_STACK.md | Menetapkan teknologi yang digunakan |
| DATA_MODEL.md | Menentukan struktur dan relasi database |
| API_SPEC.md | Menentukan kontrak API |
| SECURITY.md | Menentukan aturan dan mekanisme keamanan |
| TESTING.md | Menentukan strategi dan tools pengujian |
| DEPLOYMENT.md | Menentukan prosedur deployment |
| IMPLEMENTATION_PLAN.md | Menentukan urutan pengembangan |
| AGENTS.md | Memberikan instruksi teknis kepada AI coding assistant |

Dokumen berikutnya harus mengikuti keputusan yang telah ditetapkan pada TECH_STACK.md.

Jika terdapat kebutuhan yang belum tercakup, kebutuhan tersebut harus dievaluasi sebelum teknologi baru ditambahkan.

## 12.8. Final Technology Stack Decision

Seluruh Section 01 sampai Section 11 telah melalui pembahasan dan persetujuan.

Section 12 mengonsolidasikan keputusan tersebut menjadi satu Technology Stack resmi untuk TORQMETRA.

Technology Stack ini mengutamakan:

- TypeScript sebagai bahasa utama aplikasi.
- Next.js dan React untuk frontend.
- NestJS untuk backend.
- PostgreSQL dan Drizzle ORM untuk database.
- REST API untuk komunikasi aplikasi.
- Ollama dan model yang disetujui untuk AI Assistant.
- Three.js dan React Three Fiber untuk pengalaman 3D.
- CSS, Motion, GSAP, dan Embla untuk motion dan interaksi.
- Docker Engine dan Docker Compose untuk deployment.
- Self-hosted infrastructure sebagai fondasi operasional.
- Supporting tools yang telah disetujui untuk pengembangan dan pemeliharaan.

Seluruh dependency wajib harus mengikuti kebijakan gratis, kompatibilitas, keamanan, dan maintainability.

**Final Principle:**

TORQMETRA harus dibangun menggunakan technology stack yang konsisten, terstruktur, modern, dapat dipelihara, dan sesuai dengan kebutuhan automotive knowledge platform.

Tidak ada teknologi yang ditambahkan hanya karena sedang populer atau dianggap paling canggih. Setiap teknologi harus mempunyai fungsi yang jelas dan memberikan manfaat nyata terhadap kebutuhan aplikasi.

Seluruh keputusan Approved menjadi acuan implementasi, sedangkan teknologi Deferred tetap berada di luar scope sampai terdapat evaluasi dan persetujuan baru.

**TECH_STACK.md menjadi satu-satunya referensi utama pemilihan teknologi untuk seluruh tahap pengembangan TORQMETRA.**