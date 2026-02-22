import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <strong>{profile.name}</strong>
          <br />
          <span className="muted2">{profile.title} • {profile.location}</span>
        </div>

        <div className="muted2">
          © {year} • Dibuat dengan React + Vite • Dark/Light + Motion Toggle
        </div>
      </div>
    </footer>
  );
}
