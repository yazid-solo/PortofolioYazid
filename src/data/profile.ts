export const profile = {
  name: "Muchamad Yazid Ardani",
  initials: "MYA",

  title: "Mahasiswa Informatika",
  university: "Universitas Nahdlatul Ulama Yogyakarta",
  location: "Sleman, DIY, Indonesia",

  email: "muhzee16@gmail.com",

  // Logo brand (taruh file SVG/PNG di folder: public/brand/)
  // Contoh: public/brand/logo.svg
  logoUrl: "/brand/logo.svg",
  logoAlt: "Logo MYA",

  github: {
    handle: "yazid-solo",
    url: "https://github.com/yazid-solo",
  },

  linkedin: {
    label: "LinkedIn (isi nanti)",
    url: "", // <-- isi link LinkedIn kamu di sini
  },

  cvUrl: "/CV-Muchamad-Yazid-Ardani.pdf", // file ada di public/
} as const;
