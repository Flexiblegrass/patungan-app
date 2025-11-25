# Simulasi Split Bill Berbasis Sistem Persamaan Linear (SPL)

Proyek ini merupakan aplikasi web simulasi pembagian biaya patungan (*split bill*) berbasis TypeScript yang menerapkan konsep **Sistem Persamaan Linear (SPL)** sebagai dasar perhitungan. Aplikasi ini dirancang untuk membantu pengguna membagi total tagihan secara adil berdasarkan item yang dikonsumsi masing-masing individu.

Aplikasi ini hadir sebagai solusi untuk permasalahan pembagian biaya yang kompleks, terutama ketika setiap orang mengonsumsi item yang berbeda-beda.

---

## ✨ Fitur Utama

- Penambahan item secara manual  
- Penentuan peserta yang mengonsumsi setiap item  
- Tombol “Bagi Rata” untuk item yang dikonsumsi seluruh peserta  
- Pengaturan pajak, diskon, dan biaya tambahan  
- Perhitungan biaya per orang secara *real-time* berbasis SPL  
- Ringkasan akhir pembagian biaya yang rapi dan dapat diunduh  

---

## 🧮 Konsep SPL dalam Sistem

Aplikasi ini menggunakan model Sistem Persamaan Linear dengan struktur:

- **Variabel (x₁, x₂, x₃, …)** → peserta  
- **Persamaan** → item yang ditambahkan  
- **Konstanta** → harga item  

Setiap item dikonsumsi oleh beberapa orang, sehingga membentuk persamaan linear yang selanjutnya diselesaikan untuk mengetahui kontribusi akhir masing-masing peserta.

---

# 🛠️ Alur Implementasi Sistem

## 1. Penambahan Item Tagihan
Pengguna dapat menambahkan item beserta harga melalui tombol **“Tambah Item”**.  
Tahap ini menyelesaikan masalah pencatatan konsumsi yang sering tidak akurat ketika dilakukan secara manual.

---

## 2. Penentuan Peserta Konsumsi per Item
Fitur ini memungkinkan pengguna untuk:

- Menambah daftar peserta  
- Mengatur siapa yang mengonsumsi setiap item  
- Menggunakan **“Bagi Rata”** untuk item yang dinikmati seluruh anggota  

Tahap ini penting karena di sinilah struktur SPL terbentuk:  
**Peserta → Variabel**, **Item → Persamaan**, **Harga item → Konstanta**.

---

## 3. Penyesuaian Pajak, Diskon, dan Biaya Tambahan
Pengguna dapat mengatur:

- Pajak  
- Service charge  
- Diskon promo  
- Biaya tambahan lainnya  

Semua perubahan dihitung ulang secara real-time.  
Fitur ini membantu menghindari kesalahan perhitungan yang sering terjadi saat pembagian manual.

---

## 4. Ringkasan Akhir dan Unduhan
Pada tahap akhir, aplikasi menampilkan ringkasan berisi:

- Total tagihan keseluruhan  
- Total konsumsi per orang  
- Pembagian akhir berbasis SPL  
- Rincian kontribusi tiap peserta  
- Fitur unduh hasil sebagai gambar  

Ringkasan ini memudahkan pengguna untuk membagikan hasil perhitungan kepada anggota kelompok.

---

## 🚀 Teknologi yang Digunakan
- TypeScript  
- HTML/CSS  
- Algoritma penyelesaian SPL  

---

## 📌 Tujuan Proyek
Proyek ini dibuat untuk mensimulasikan penerapan konsep **Sistem Persamaan Linear (SPL)** dalam kehidupan nyata, yaitu pembagian tagihan. Aplikasi ini menunjukkan bagaimana konsep aljabar dapat digunakan untuk memecahkan permasalahan praktis secara akurat dan transparan.

