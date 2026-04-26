---
**Dibuat oleh:** Moh.Reva Aulia Al-Bana
**NIM:** H1D024080

# 🎓 Sistem Logika Fuzzy: Penentuan Kelayakan Keringanan UKT

Aplikasi berbasis web statis yang mengimplementasikan **Logika Fuzzy (Metode Sugeno)** untuk membantu proses pengambilan keputusan dalam menentukan tingkat kelayakan mahasiswa menerima bantuan atau keringanan Uang Kuliah Tunggal (UKT).

Proyek ini bertujuan untuk mengatasi kekakuan logika kaku (*crisp*) dengan mempertimbangkan derajat keanggotaan pada variabel-variabel ekonomi yang bersifat dinamis.

## 🌟 Fitur Utama
* **Fuzzy Inference System (FIS):** Menggunakan metode **Sugeno** untuk menghitung skor kelayakan secara matematis.
* **Interactive Sliders:** Input data yang intuitif menggunakan *range slider* untuk mensimulasikan kondisi ekonomi secara fleksibel.
* **Real-time Defuzzification:** Hasil perhitungan (skor 0-100) langsung muncul sesaat setelah data diproses melalui aturan (*rules*) yang ditetapkan.
* **Modern University UI:** Antarmuka bersih dengan gaya *glassmorphism* biru profesional, cocok untuk konteks institusi pendidikan.

## 🛠️ Variabel & Parameter Fuzzy
Sistem ini memproses tiga variabel input utama:
1. **Pendapatan Orang Tua:** Rentang 0 - 15 Juta (Kategori: Rendah, Sedang, Tinggi).
2. **Jumlah Tanggungan:** Rentang 1 - 8 Orang (Kategori: Sedikit, Sedang, Banyak).
3. **Daya Listrik:** Rentang 450 - 3500 VA (Kategori: Rendah, Sedang, Tinggi).

Hasil output berupa **Skor Kelayakan (0-100%)** yang terbagi menjadi:
* **Sangat Layak:** Skor ≥ 75
* **Dipertimbangkan:** Skor 40 - 74
* **Tidak Layak:** Skor < 40

## 📁 Cara Menjalankan
1. Pastikan seluruh file (`index.html`, `css/style.css`, dan `js/fuzzy.js`) berada dalam struktur folder yang benar.
2. Jalankan `index.html` pada browser favorit Anda.
3. Geser slider sesuai data simulasi, lalu klik **"Hitung Kelayakan"**.

## 🧠 Logika Pemrograman
Logika utama sistem ini berada pada file `js/fuzzy.js` yang mencakup tahap:
1. **Fuzzification:** Mengubah nilai input menjadi derajat keanggotaan (μ).
2. **Inference:** Menerapkan aturan *If-Then* berdasarkan kombinasi kondisi ekonomi.
3. **Defuzzification:** Menghitung nilai akhir menggunakan metode rata-rata berbobot (*Weighted Average*).