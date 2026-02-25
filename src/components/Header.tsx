import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { IconDownload, IconMenu, IconMoon, IconSpark, IconSun } from "./Icons";

export type ThemeMode = "dark" | "light";
export type MotionMode = "on" | "off";

type Props = {
  theme: ThemeMode;
  motion: MotionMode;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
  onToast: (msg: string) => void;
};

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#proyek", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#perjalanan", label: "Perjalanan" },
  { href: "#sertifikat", label: "Sertifikat" },
  { href: "#kontak", label: "Kontak" },
];

export default function Header({ theme, motion, onToggleTheme, onToggleMotion, onToast }: Props) {
  const [open, setOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  // tutup nav ketika resize > 860px
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeNav = () => setOpen(false);

  return (
    <header className={"site-header" + (open ? " nav-open" : "")} id="top">
      <nav className="nav container" aria-label="Navigasi utama">
        <a className="brand" href="#top" aria-label="Kembali ke atas" onClick={closeNav}>
          {/* Logo brand (fallback ke monogram kalau file tidak ada) */}
          {profile.logoUrl && logoOk ? (
            <img
              className="brandLogo"
              src={profile.logoUrl}
              alt={profile.logoAlt}
              width={42}
              height={42}
              loading="eager"
              decoding="async"
              onError={() => setLogoOk(false)}
            />
          ) : (
            <div className="monogram" aria-hidden="true">{profile.initials}</div>
          )}

          <div className="txt">
            <strong>{profile.name}</strong>
            <span>
              {profile.title} • {profile.location}
            </span>
          </div>
        </a>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((v) => !v)}
        >
          <IconMenu />
          <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
        </button>

        <div className="nav__links" id="navLinks">
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="navlink" href={l.href} onClick={closeNav}>
              {l.label}
            </a>
          ))}

          <div className="row" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a className="btn btn--primary" href={profile.cvUrl} download aria-label="Unduh CV">
              <IconDownload />
              Unduh CV
            </a>

            <button
              className="icon-toggle"
              type="button"
              aria-pressed={theme === "dark"}
              aria-label="Ganti tema (Light/Dark)"
              onClick={() => {
                onToggleTheme();
                onToast(theme === "dark" ? "Mode terang diaktifkan." : "Mode gelap diaktifkan.");
              }}
            >
              <span className="sr-only">Ganti tema</span>
              {theme === "dark" ? <IconMoon /> : <IconSun />}
            </button>

            <button
              className="icon-toggle"
              type="button"
              aria-pressed={motion === "on"}
              aria-label="Matikan/nyalakan animasi dan 3D"
              onClick={() => {
                onToggleMotion();
                onToast(motion === "on" ? "Animasi/3D dimatikan." : "Animasi/3D diaktifkan.");
              }}
            >
              <span className="sr-only">Matikan/nyalakan animasi</span>
              <IconSpark />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
