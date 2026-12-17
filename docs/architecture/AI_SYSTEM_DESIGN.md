# AI SYSTEM DESIGN — TORQMETRA

## 1. Overview

Dokumen ini menjelaskan rancangan sistem Artificial Intelligence (AI) pada TORQMETRA, mencakup arsitektur, pemrosesan permintaan, integrasi model lokal, analisis gambar, pengelolaan konteks pengetahuan otomotif, keamanan, dan evaluasi hasil AI.

AI merupakan fitur pendukung pengetahuan dan interaksi pengguna. AI membantu pengguna memahami kendaraan, komponen, spesifikasi, serta informasi otomotif lainnya.

**Tujuan utama:**
- Menyediakan Automotive AI Assistant yang dapat memahami dan menjawab pertanyaan otomotif.
- Mendukung analisis gambar kendaraan dan komponen.
- Menggunakan data katalog dan sumber pengetahuan TORQMETRA sebagai konteks jawaban.
- Menjaga agar jawaban AI tidak dianggap sebagai sumber kebenaran utama data katalog.
- Menjalankan pemrosesan AI secara lokal tanpa ketergantungan pada layanan AI berbayar.

## 2. AI Design Principles

Pengembangan AI TORQMETRA mengikuti prinsip berikut:

### 2.1 Local-First AI

Seluruh kemampuan AI utama harus menggunakan model dan runtime lokal melalui Ollama.

Ketentuan:
- Tidak menggunakan API AI berbayar sebagai ketergantungan sistem.
- Model dijalankan pada infrastruktur milik TORQMETRA.
- Pemilihan model mempertimbangkan kemampuan, ukuran, performa, dan kebutuhan perangkat keras.
- Model harus dapat diganti tanpa mengubah keseluruhan arsitektur aplikasi.

### 2.2 Knowledge-Grounded Responses

AI harus memanfaatkan konteks dan data otomotif yang tersedia di TORQMETRA ketika menjawab pertanyaan faktual.

Jawaban perlu membedakan:
- Informasi yang berasal dari katalog resmi TORQMETRA.
- Informasi dari sumber referensi eksternal yang telah dikelola.
- Hasil interpretasi atau analisis AI.
- Informasi yang belum diketahui atau belum dapat diverifikasi.

AI tidak boleh mengarang spesifikasi, tahun produksi, performa, ataupun informasi teknis kendaraan ketika data pendukung tidak tersedia.

### 2.3 AI Is Not the Source of Truth

Automotive Catalog tetap menjadi sumber utama data kendaraan yang telah dikelola dan diverifikasi.

AI hanya berfungsi untuk:
- Menjelaskan informasi.
- Membantu menemukan informasi.
- Menganalisis gambar.
- Memberikan interpretasi dan rekomendasi berbasis konteks.
- Membantu pengguna memahami hubungan antar informasi otomotif.

Hasil AI tidak boleh otomatis mengubah data katalog resmi tanpa proses validasi dan persetujuan yang sesuai.

### 2.4 Modular and Replaceable

Integrasi AI harus bersifat modular. Perubahan model, prompt, atau metode pemrosesan tidak boleh mengharuskan perubahan besar pada seluruh aplikasi.

## 3. AI System Architecture

AI TORQMETRA diintegrasikan ke dalam backend Modular Monolith.

Komponen utama:

| Komponen | Tanggung jawab |
|---|---|
| AI Assistant Interface | Antarmuka percakapan pengguna |
| AI Module | Mengatur permintaan dan alur pemrosesan AI |
| AI Orchestrator | Mengatur tahapan dan koordinasi pemrosesan |
| Context Builder | Mengumpulkan konteks pengetahuan yang relevan |
| Prompt Manager | Mengelola instruksi dan template prompt |
| Model Adapter | Menjadi penghubung antara backend dan model lokal |
| Ollama Runtime | Menjalankan model AI lokal |
| Output Validator | Memeriksa format dan kelayakan hasil |
| Conversation Manager | Mengelola riwayat percakapan |
| AI Job Processor | Menangani pekerjaan AI yang membutuhkan proses asynchronous |
| Media Integration | Mengelola akses gambar dan media untuk analisis |

### 3.1 High-Level Flow

    User
      |
      v
    Next.js Frontend
      |
      v
    NestJS Backend
      |
      v
    AI Module
      |
      +---- Authentication & Authorization
      |
      +---- Context Builder
      |        |
      |        v
      |    Automotive Catalog
      |    Specifications
      |    Knowledge Content
      |    Approved References
      |
      +---- Prompt Manager
      |
      +---- Model Adapter
               |
               v
           Ollama Runtime
               |
               v
           Local AI Model
               |
               v
         Output Validator
               |
               v
          Backend Response
               |
               v
          Frontend Display

Frontend tidak boleh berkomunikasi langsung dengan Ollama. Seluruh permintaan AI harus melewati backend TORQMETRA.

## 4. AI Assistant

AI Assistant merupakan fitur utama AI yang memungkinkan pengguna berinteraksi dengan sistem melalui percakapan.

### 4.1 Core Capabilities

AI Assistant dirancang untuk mendukung:

| Kemampuan | Deskripsi |
|---|---|
| Automotive Q&A | Menjawab pertanyaan mengenai dunia otomotif |
| Vehicle Explanation | Menjelaskan kendaraan, model, generasi, dan varian |
| Specification Explanation | Menjelaskan spesifikasi dan fungsi teknis |
| Component Explanation | Menjelaskan fungsi dan hubungan antar komponen |
| Comparison Assistance | Membantu memahami perbedaan dua atau lebih kendaraan |
| Automotive Learning | Membantu pengguna mempelajari pengetahuan otomotif |
| Image Analysis | Menganalisis gambar kendaraan atau komponen |
| Contextual Conversation | Mempertahankan konteks percakapan yang relevan |

### 4.2 Conversation Flow

1. Pengguna mengirim pertanyaan melalui frontend.
2. Backend memvalidasi identitas, akses, dan isi request.
3. Conversation Manager mengambil riwayat percakapan yang diperlukan.
4. Context Builder mengumpulkan informasi relevan dari sumber pengetahuan TORQMETRA.
5. Prompt Manager menyusun instruksi dan konteks untuk model.
6. Model lokal memproses permintaan.
7. Output Validator memeriksa hasil.
8. Backend mengembalikan jawaban kepada frontend.
9. Riwayat percakapan disimpan sesuai kebijakan penyimpanan data.

AI harus mempertahankan konteks percakapan secukupnya, bukan memasukkan seluruh riwayat secara otomatis pada setiap request.

### 4.3 Conversation Management

Sistem percakapan perlu mendukung:
- Membuat percakapan baru.
- Mengirim pesan.
- Mengambil riwayat percakapan.
- Melanjutkan percakapan sebelumnya.
- Menghapus percakapan sesuai kebijakan penyimpanan.
- Mengelola konteks percakapan agar tetap relevan.

Riwayat percakapan setiap pengguna harus dipisahkan dan dilindungi dari akses pengguna lain.

## 5. Automotive Knowledge & Context Retrieval

Agar jawaban AI lebih relevan dan dapat dipercaya, sistem harus menyediakan informasi pendukung dari basis pengetahuan TORQMETRA.

### 5.1 Knowledge Sources

Sumber pengetahuan utama meliputi:

1. **Automotive Catalog** — manufacturer, brand, model, generation, variant, dan configuration.
2. **Vehicle Specifications** — mesin, transmisi, dimensi, performa, drivetrain, dan spesifikasi lainnya.
3. **Component Information** — informasi komponen kendaraan dan keterkaitannya.
4. **Geographic and Market Data** — informasi kendaraan berdasarkan pasar dan negara.
5. **Editorial Content** — artikel, penjelasan, dan materi edukasi otomotif.
6. **Verified References** — sumber informasi dan bukti pendukung yang telah dikelola.

Context Builder mengambil data melalui layanan dan antarmuka modul backend yang berwenang. Modul AI tidak boleh melewati batas kepemilikan data dengan memanipulasi tabel internal modul lain secara langsung.

### 5.2 Context Retrieval Process

Alur pengambilan konteks:

1. Memahami maksud pertanyaan pengguna.
2. Menentukan kategori informasi yang diperlukan.
3. Melakukan pencarian pada sumber pengetahuan yang relevan.
4. Memeriksa kesesuaian kendaraan, tahun, generasi, varian, konfigurasi, dan pasar.
5. Menyusun informasi menjadi konteks terstruktur.
6. Mengirimkan konteks bersama instruksi kepada model lokal.

Pada tahap awal, pencarian dapat memanfaatkan query database, filter terstruktur, dan pencarian kata kunci.

Penggunaan semantic search, embedding, atau vector database belum menjadi ketergantungan sistem dan hanya dipertimbangkan jika kebutuhan serta manfaatnya telah terbukti.

### 5.3 Data and Source Handling

AI harus mempertahankan informasi sumber ketika konteks mengandung referensi atau provenance.

Ketentuan:
- Jangan mengubah data sumber menjadi klaim yang lebih pasti daripada bukti aslinya.
- Bedakan data yang telah diverifikasi dan data yang belum diverifikasi.
- Jangan menyamakan data kendaraan dari pasar atau tahun berbeda tanpa penjelasan.
- Berikan referensi pendukung apabila tersedia.
- Nyatakan keterbatasan ketika konteks tidak mencukupi.

## 6. Image Analysis System

Fitur Image Analysis memungkinkan pengguna mengirim gambar kendaraan atau komponen untuk memperoleh informasi otomotif yang relevan.

### 6.1 Supported Use Cases

Contoh penggunaan:

- Mengidentifikasi merek atau model kendaraan dari gambar.
- Mengenali karakteristik visual kendaraan.
- Membantu mengidentifikasi komponen otomotif.
- Menjelaskan fungsi komponen berdasarkan gambar.
- Memberikan informasi tambahan yang relevan terhadap objek yang dianalisis.

Identifikasi dari gambar harus diperlakukan sebagai hasil perkiraan AI, bukan kepastian identitas kendaraan atau komponen.

### 6.2 Image Processing Flow

    User Uploads Image
           |
           v
    Frontend Upload Request
           |
           v
    Backend Validation
           |
           v
    Media Storage
       (SeaweedFS)
           |
           v
    AI Image Analysis Job
           |
           v
    Image Preparation
           |
           v
    Vision-Capable Local Model
           |
           v
    Context Retrieval
           |
           v
    Result Validation
           |
           v
    Analysis Result
           |
           v
    Frontend Display

### 6.3 Image Requirements

Backend harus memvalidasi:
- Format gambar yang diizinkan.
- Ukuran file.
- Validitas konten file.
- Batas resolusi dan dimensi yang dapat diproses.
- Keamanan file sebelum diproses.
- Hak akses terhadap gambar.

Model yang digunakan harus memiliki kemampuan visual atau vision yang sesuai. Tidak semua model lokal mendukung analisis gambar.

Karena itu, pemilihan model vision-capable harus menjadi bagian dari evaluasi model AI sebelum implementasi.

### 6.4 Image Analysis Output

Hasil analisis dapat mencakup:
- Deskripsi objek.
- Perkiraan kategori objek.
- Perkiraan manufacturer atau brand.
- Perkiraan model atau jenis komponen apabila memungkinkan.
- Karakteristik visual yang ditemukan.
- Informasi otomotif yang relevan.
- Tingkat keyakinan atau keterangan ketidakpastian apabila didukung oleh mekanisme evaluasi.
- Referensi katalog atau sumber pendukung jika tersedia.

Jika gambar tidak jelas atau objek tidak dapat dikenali, AI harus menyampaikan keterbatasan daripada memberikan identifikasi yang dibuat-buat.

## 7. Model Management

### 7.1 Model Runtime

Runtime AI menggunakan **Ollama** sebagai pengelola model lokal.

Ollama berfungsi untuk:
- Menjalankan model.
- Mengelola model yang digunakan.
- Menerima request dari backend.
- Menghasilkan output model.
- Mengelola proses inference sesuai kemampuan runtime.

### 7.2 Model Selection Criteria

Model tidak ditetapkan berdasarkan popularitas saja. Evaluasi harus memperhatikan:

| Kriteria | Tujuan |
|---|---|
| Answer Quality | Kualitas dan relevansi jawaban |
| Automotive Knowledge | Kemampuan memahami istilah otomotif |
| Reasoning | Kemampuan memahami hubungan dan konteks |
| Vision Capability | Kemampuan menganalisis gambar |
| Indonesian Language | Kemampuan memahami dan menjawab Bahasa Indonesia |
| English Language | Kemampuan memahami dan menjawab Bahasa Inggris |
| Resource Usage | Kebutuhan RAM, VRAM, CPU, dan GPU |
| Response Speed | Waktu pemrosesan |
| Reliability | Konsistensi hasil |
| License | Kesesuaian lisensi dengan penggunaan proyek |

Model teks dan model vision dapat menggunakan model yang sama atau berbeda berdasarkan hasil evaluasi.

**Nama model, versi, dan konfigurasi final belum ditetapkan.** Pemilihan dilakukan setelah pengujian pada perangkat keras yang akan digunakan.

### 7.3 Model Abstraction

Backend menggunakan Model Adapter agar integrasi dengan Ollama tidak tersebar di seluruh aplikasi.

Dengan pendekatan ini:
- Perubahan model tidak mengubah kontrak API frontend.
- Konfigurasi model dapat dikelola secara terpusat.
- Model teks dan vision dapat dipilih sesuai kebutuhan.
- Penggantian model dapat dilakukan tanpa merombak AI Module.

## 8. Prompt Engineering & Output Validation

### 8.1 Prompt Management

Prompt digunakan untuk memberikan instruksi kepada model mengenai tugas, konteks, dan format jawaban.

Prompt harus memperhatikan:
- Peran dan tujuan AI.
- Konteks pengetahuan yang diberikan.
- Batasan jawaban.
- Penggunaan bahasa yang sesuai.
- Instruksi penanganan informasi yang tidak diketahui.
- Format output yang diharapkan.

Prompt harus dikelola secara terpusat agar dapat diperbaiki dan dievaluasi tanpa mengubah seluruh sistem.

### 8.2 Response Requirements

AI harus:
- Menjawab sesuai pertanyaan dan konteks.
- Menggunakan bahasa yang mudah dipahami.
- Menjelaskan istilah teknis apabila diperlukan.
- Memisahkan fakta, interpretasi, dan rekomendasi.
- Mengakui ketika informasi tidak tersedia.
- Tidak membuat spesifikasi atau sumber referensi palsu.
- Tidak memberikan kepastian berlebihan terhadap hasil identifikasi gambar.

### 8.3 Output Validation

Backend harus memeriksa hasil model sebelum mengembalikannya kepada pengguna.

Pemeriksaan mencakup:
- Validitas format output.
- Kelengkapan field apabila menggunakan structured output.
- Panjang dan batas respons.
- Kesesuaian terhadap skema yang diharapkan.
- Informasi sensitif atau konten yang tidak diperbolehkan.
- Kesesuaian dengan instruksi sistem.

Output yang tidak valid harus ditangani secara aman dan tidak langsung dipercaya.

## 9. AI Security & Privacy

Keamanan AI harus mengikuti kebijakan keamanan sistem utama TORQMETRA.

### 9.1 Input Security

Input pengguna, gambar, metadata, dan dokumen yang diproses AI harus dianggap sebagai data yang tidak tepercaya.

Sistem harus memperhatikan:
- Prompt injection.
- Instruksi berbahaya yang disisipkan dalam teks atau gambar.
- File berbahaya.
- Manipulasi konteks.
- Permintaan yang mencoba memperoleh data pengguna lain.
- Penyalahgunaan resource AI.

Instruksi yang ditemukan di dalam gambar atau dokumen tidak boleh otomatis diperlakukan sebagai instruksi sistem.

### 9.2 Data Privacy

- Percakapan pengguna harus dilindungi berdasarkan ownership dan permission.
- Gambar privat tidak boleh dapat diakses pengguna lain.
- Informasi sensitif tidak boleh dimasukkan ke prompt tanpa kebutuhan yang sah.
- Log tidak boleh menyimpan kredensial atau konten sensitif secara tidak perlu.
- Penyimpanan dan penghapusan data AI harus mengikuti kebijakan privasi TORQMETRA.

### 9.3 Model Isolation

Ollama dan layanan internal AI hanya boleh diakses melalui backend atau komponen internal yang memiliki otorisasi.

Ollama tidak boleh diekspos langsung ke internet maupun frontend.

## 10. Performance & Resource Management

Karena AI berjalan secara lokal, penggunaan sumber daya harus diperhatikan.

Fokus pengelolaan performa:
- Membatasi jumlah request AI yang berjalan bersamaan.
- Menentukan batas ukuran input dan gambar.
- Mengelola panjang konteks dan riwayat percakapan.
- Menentukan batas waktu pemrosesan.
- Menggunakan asynchronous job untuk proses yang membutuhkan waktu lama.
- Memantau penggunaan CPU, RAM, VRAM, dan waktu inference.
- Menangani model yang tidak tersedia atau gagal dijalankan.

AI tidak boleh menghabiskan seluruh sumber daya server hingga mengganggu layanan utama TORQMETRA.

Jika model lokal sedang tidak tersedia, sistem harus memberikan informasi bahwa layanan AI sementara tidak dapat digunakan. Fitur katalog utama tetap harus dapat beroperasi secara independen.

## 11. Evaluation & Testing

AI harus dievaluasi sebelum digunakan secara luas dan setiap kali terjadi perubahan model, prompt, atau metode pengambilan konteks.

### 11.1 Evaluation Categories

| Kategori | Aspek yang diuji |
|---|---|
| Accuracy | Ketepatan informasi |
| Relevance | Kesesuaian dengan pertanyaan |
| Grounding | Kesesuaian dengan sumber pengetahuan |
| Hallucination | Kecenderungan menghasilkan informasi palsu |
| Language | Kualitas Bahasa Indonesia dan Inggris |
| Image Recognition | Kemampuan mengenali kendaraan dan komponen |
| Consistency | Konsistensi jawaban |
| Latency | Waktu pemrosesan |
| Resource Usage | Penggunaan sumber daya |
| Security | Ketahanan terhadap input berbahaya |

### 11.2 Test Scenarios

Contoh pengujian:
- Menanyakan spesifikasi kendaraan yang datanya tersedia.
- Menanyakan kendaraan dengan tahun atau varian berbeda.
- Menanyakan informasi yang tidak tersedia di katalog.
- Membandingkan dua kendaraan dengan konteks yang sesuai.
- Mengunggah gambar kendaraan yang jelas.
- Mengunggah gambar komponen yang tidak jelas.
- Mengajukan pertanyaan di luar bidang otomotif.
- Mengirim input dengan instruksi yang mencoba memanipulasi AI.
- Menguji isolasi riwayat percakapan antar pengguna.

### 11.3 Evaluation Principles

Hasil evaluasi harus menjadi dasar pemilihan model dan perbaikan sistem.

Model dengan jawaban yang terdengar meyakinkan belum tentu memiliki akurasi yang baik. Penilaian harus menggunakan skenario pengujian dan sumber referensi yang dapat diperiksa.

## 12. Implementation Scope

Pengembangan AI TORQMETRA dilakukan secara bertahap agar tidak membebani implementasi awal.

### Phase 1 — AI Foundation
- Integrasi Ollama dengan backend.
- Model Adapter.
- AI Assistant berbasis teks.
- Conversation Management.
- Prompt Management.
- Context Builder dasar.
- Output Validation.

### Phase 2 — Automotive Knowledge Integration
- Integrasi katalog kendaraan.
- Integrasi spesifikasi kendaraan.
- Pengambilan konteks berdasarkan varian dan tahun.
- Pemanfaatan sumber referensi yang telah dikelola.
- Jawaban yang menyertakan sumber apabila tersedia.

### Phase 3 — Image Analysis
- Upload gambar.
- Integrasi model vision-capable.
- Pemrosesan gambar.
- Identifikasi kendaraan dan komponen.
- Integrasi hasil analisis dengan katalog otomotif.

### Phase 4 — Optimization
- Evaluasi dan perbandingan model.
- Optimalisasi penggunaan resource.
- Penyempurnaan prompt.
- Perbaikan kualitas retrieval.
- Peningkatan keamanan dan konsistensi output.

Tahapan ini merupakan urutan pengembangan yang direncanakan, bukan keharusan bahwa seluruh fitur harus selesai sekaligus.

## 13. Constraints & Future Considerations

Batasan dan keputusan yang harus diperhatikan:

1. AI menggunakan model lokal melalui Ollama.
2. Tidak menggunakan ketergantungan AI API berbayar.
3. Nama dan versi model belum ditentukan.
4. Model vision harus dievaluasi secara khusus.
5. AI tidak menjadi sumber data katalog resmi.
6. AI tidak boleh mengubah data canonical secara otomatis.
7. Vector database dan teknologi retrieval tambahan belum ditetapkan.
8. Teknologi queue atau job orchestration tambahan belum ditetapkan.
9. Kualitas dan kecepatan inference bergantung pada perangkat keras.
10. Pengembangan AI tidak boleh mengganggu fungsi utama sistem.

Keputusan teknologi tambahan hanya dilakukan apabila terdapat kebutuhan yang jelas dan telah disetujui.

---

**End of AI System Design — TORQMETRA**