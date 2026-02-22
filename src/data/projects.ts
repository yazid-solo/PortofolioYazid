export type ProjectIcon = "list" | "chart" | "lock" | "layout";

export type Project = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  problem: string;
  role: string;
  process: string[]; // 3 langkah
  result: string;
  status: string;
  tags: string[];
  github: string;
  demo: string;
  icon: ProjectIcon;
};

export const projects: Project[] = [
  {
    id: "taskapp",
    title: "Aplikasi Manajemen Tugas",
    meta: "CRUD + autentikasi sederhana • Proyek latihan",
    summary:
      "Aplikasi untuk membuat, mengedit, dan menyelesaikan daftar tugas dengan fokus pada UI yang rapi dan alur penggunaan yang jelas.",
    problem:
      "Latihan membangun aplikasi CRUD yang terasa “nyata” dan bisa dipakai untuk kebutuhan sederhana sehari-hari.",
    role: "Frontend / Fullstack (latihan)",
    process: [
      "Menyusun user flow (tambah tugas → edit → tandai selesai → hapus) dan membuat layout responsif.",
      "Membangun fitur CRUD, validasi input, dan penyimpanan data (LocalStorage atau endpoint API sederhana).",
      "Merapikan UI: empty state, pesan error, dan micro-interaction ringan.",
    ],
    result:
      "Fitur CRUD berjalan stabil, UI lebih konsisten, dan saya belajar pentingnya struktur kode serta naming CSS yang rapi.",
    status: "Aktif dirapikan (iterasi kecil)",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage", "A11y dasar"],
    github: "https://github.com/yazid-solo/nama-repo-taskapp",
    demo: "#",
    icon: "list",
  },
  {
    id: "dashboard",
    title: "Mini Dashboard Data",
    meta: "Tabel + filter + ringkasan • Proyek latihan UI",
    summary:
      "Dashboard mini untuk menampilkan data dalam tabel, melakukan pencarian/filter, dan menampilkan ringkasan sederhana.",
    problem:
      "Latihan mengelola state UI: filter, sorting sederhana, dan tampilan data yang tetap rapi di mobile.",
    role: "Frontend (latihan)",
    process: [
      "Mendesain layout dashboard: header, filter bar, table, dan komponen ringkasan.",
      "Mengimplementasikan pencarian & filter berbasis JavaScript (DOM + data array).",
      "Merapikan UX: empty state, loading state (dummy), dan responsivitas.",
    ],
    result:
      "Saya lebih paham manipulasi DOM, struktur data sederhana di frontend, dan pentingnya UI state.",
    status: "Selesai (bisa dikembangkan)",
    tags: ["JavaScript", "DOM", "Filter/Search", "Responsive UI"],
    github: "https://github.com/yazid-solo/nama-repo-dashboard",
    demo: "#",
    icon: "chart",
  },
  {
    id: "api",
    title: "API Sederhana",
    meta: "REST API + dokumentasi • Tugas/eksperimen",
    summary:
      "API kecil untuk latihan membuat endpoint yang rapi, validasi input, dan dokumentasi penggunaan.",
    problem:
      "Membiasakan diri dengan konsep REST: endpoint, request/response, dan struktur project yang jelas.",
    role: "Backend (latihan) + Dokumentasi",
    process: [
      "Merancang resource dan menentukan endpoint utama (GET/POST/PUT/DELETE).",
      "Menambahkan validasi input, struktur folder, dan contoh response yang konsisten.",
      "Membuat dokumentasi ringkas: cara run, daftar endpoint, dan contoh request.",
    ],
    result:
      "Saya belajar membuat kontrak API yang konsisten dan pentingnya dokumentasi untuk memudahkan orang lain menggunakan API.",
    status: "Eksperimen (bisa ditingkatkan)",
    tags: ["REST", "JSON", "Validasi", "Dokumentasi"],
    github: "https://github.com/yazid-solo/nama-repo-api",
    demo: "#",
    icon: "lock",
  },
  {
    id: "portfolio",
    title: "Website Portofolio Ini",
    meta: "Single page • Dark/Light • 3D Visual halus",
    summary:
      "Portofolio single-page yang clean, cepat, dan tetap menarik perhatian tanpa terlihat berlebihan.",
    problem:
      "Saya ingin punya portofolio yang profesional untuk magang/entry-level, remote, dan freelance kecil.",
    role: "Frontend",
    process: [
      "Menyusun struktur section yang cocok untuk mahasiswa (Tentang, Proyek, Keahlian, Perjalanan, Sertifikat, Kontak).",
      "Membangun sistem desain (CSS variables) + responsif + aksesibilitas dasar.",
      "Menambahkan micro-interactions + 3D orb sinkron scroll yang bisa dimatikan (prefers-reduced-motion friendly).",
    ],
    result:
      "Website terasa premium tapi tetap ringan. Saya belajar mengatur komponen UI dan menjaga aksesibilitas.",
    status: "Aktif dipakai",
    tags: ["HTML Semantik", "CSS Variables", "React", "A11y", "Prefers Reduced Motion"],
    github: "https://github.com/yazid-solo/nama-repo-portfolio",
    demo: "#top",
    icon: "layout",
  },
];
