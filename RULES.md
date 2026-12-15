# Aturan Pengembangan (RULES.md)

1. **Teknologi Inti:** Gunakan React + Vite (JavaScript `.jsx`) tanpa library UI eksternal agar struktur komponen tetap ringan dan mudah dipahami.
2. **Arsitektur Komponen:** Pisahkan antarmuka menjadi komponen modular di dalam `src/components/` (`TaskForm.jsx` dan `TaskList.jsx`), sementara state utama `tasks` dikelola terpusat di `src/App.jsx`.
3. **Styling:** Gunakan CSS murni pada `src/App.css` dengan tata letak responsif dan pewarnaan badge prioritas yang kontras (`Tinggi`, `Sedang`, `Rendah`).
4. **Kualitas Kode:**
   - Gunakan functional component dan React Hooks (`useState`, `useEffect`).
   - Pastikan tidak ada error maupun warning pada `npm run lint` dan `npm run build`.
   - Simpan data secara persisten menggunakan `localStorage` dengan key `"kanban-mandiri-tasks"`.
5. **Komentar Kode:** Gunakan komentar seminimal mungkin, cukup sebagai penanda pemisah fitur utama.
