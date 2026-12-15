# Product Requirements Document (PRD): Papan Kanban Mandiri

## 1. Ringkasan Produk
**Papan Kanban Mandiri** adalah aplikasi manajemen tugas (*to-do list*) berbasis web satu halaman (*Single Page Application*) yang dirancang untuk membantu mahasiswa mengelola daftar tugas kuliah maupun aktivitas harian secara terstruktur, cepat, dan tersimpan otomatis di peramban.

## 2. Target Pengguna & Tujuan
- **Target Pengguna:** Mahasiswa dan individu yang membutuhkan pencatat tugas ringan tanpa perlu login atau koneksi server.
- **Tujuan:** Menyediakan antarmuka yang bersih untuk menambah tugas dengan tingkat prioritas, memfilter status pengerjaan, mencari tugas secara instan, menandai tugas selesai, serta menghapus tugas yang tidak lagi diperlukan.

## 3. Spesifikasi Fungsional
1. **Tambah Tugas (`TaskForm`):**
   - Input teks judul tugas dengan batas maksimal **60 karakter** dan indikator penghitung karakter.
   - Pilihan tingkat prioritas: `Rendah`, `Sedang` (default), dan `Tinggi`.
   - Tombol tambah dinonaktifkan (*disabled*) jika input kosong/hanya spasi atau melebihi 60 karakter.
2. **Daftar, Filter, dan Pencarian Tugas (`TaskList`):**
   - Filter berdasarkan status: `Semua`, `Aktif`, dan `Selesai`.
   - **Search Bar (Tugas 1):** Kolom pencarian teks secara *real-time* (case-insensitive) untuk menyaring daftar tugas berdasarkan kata kunci judul.
   - Setiap kartu tugas menampilkan checkbox status selesai, judul tugas, badge prioritas (`badge-Tinggi`, `badge-Sedang`, `badge-Rendah`), dan tombol hapus.
   - Menampilkan pesan `"Tidak ada tugas pada kategori ini."` ketika hasil filter atau pencarian kosong.
3. **Persistensi Data (`App`):**
   - Seluruh daftar tugas disimpan otomatis ke `localStorage` dengan kunci `"kanban-mandiri-tasks"`.

## 4. Struktur Data Tugas
```json
{
  "id": 1700000000000,
  "title": "Menyelesaikan Laporan Praktikum Web",
  "priority": "Tinggi",
  "completed": false
}
```
