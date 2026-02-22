# Portofolio — Muchamad Yazid Ardani (React + Vite)

Website portofolio single-page yang modern, bersih, profesional, dan responsif.

Fitur utama:
- Dark/Light toggle (tersimpan di localStorage)
- Toggle Animasi/3D (prefers-reduced-motion friendly)
- Visual “3D orb” halus + sinkron scroll (feel “4D”)
- Project card tilt halus + modal case study (menggunakan `<dialog>`)
- Scroll reveal dengan IntersectionObserver
- Form kontak via `mailto:` + tombol salin email
- Struktur folder rapi dan mudah dikembangkan

## 1) Cara menjalankan (lokal)

Pastikan Node.js sudah terinstall, lalu:

```bash
npm install
npm run dev
```

Buka URL yang muncul di terminal (biasanya http://localhost:5173).

## 2) Build untuk deploy

```bash
npm run build
npm run preview
```

Folder hasil build ada di `dist/`.

## 3) Deploy ke GitHub Pages (opsional)

1. Buat repo GitHub (misal: `mya-portfolio`).
2. Di `vite.config.ts`, set:

```ts
export default defineConfig({
  base: "/mya-portfolio/",
  plugins: [react()],
});
```

3. Build dan upload folder `dist` ke Pages (atau pakai workflow).

## 4) Yang perlu kamu edit

- `src/data/profile.ts` → data diri (LinkedIn, headline, dsb)
- `src/data/projects.ts` → isi proyek (github/demo, proses, dsb)
- `public/CV-Muchamad-Yazid-Ardani.pdf` → ganti dengan CV asli kamu (nama file boleh sama)

Selamat! 🚀
