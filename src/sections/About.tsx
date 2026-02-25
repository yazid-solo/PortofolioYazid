import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section className="section" id="tentang">
      <div className="container">
        <SectionHeading
          kicker="Tentang"
          title="Sedang membangun fondasi kuat, rapi, dan konsisten."
          desc="Saya fokus belajar lewat proyek kecil yang selesai, dokumentasi yang jelas, dan kebiasaan coding yang terstruktur. Target saya: siap kontribusi di tim (magang/entry-level) dan mengerjakan tugas dengan standar yang baik."
        />

        <div className="about">
          <div className="card pad reveal">
            <div className="avatar">
              <div className="avatar__img" aria-hidden="true">
                {profile.initials}
              </div>
              <div className="avatar__txt">
                <strong>{profile.name}</strong>
                <br />
                <span>
                  Mahasiswa S1 Informatika • {profile.university}
                </span>
              </div>
            </div>

            <ul className="about__list">
              <li>
                <svg className="check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Disiplin belajar dan suka merapikan detail UI/UX agar enak dipakai.
              </li>
              <li>
                <svg className="check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Terbiasa menggunakan Git/GitHub untuk versioning dan backup pekerjaan.
              </li>
              <li>
                <svg className="check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Senang problem solving dan membuat solusi sederhana yang stabil.
              </li>
              <li>
                <svg className="check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20 6 9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Suka dokumentasi singkat: cara jalanin project, struktur folder, dan catatan belajar.
              </li>
            </ul>

            <div className="stats">
              <div className="stat">
                <strong>4+ Proyek</strong>
                <span>Skala kecil–menengah (belajar + latihan)</span>
              </div>
              <div className="stat">
                <strong>Remote-ready</strong>
                <span>Komunikasi jelas & terbiasa tugas mandiri</span>
              </div>
              <div className="stat">
                <strong>Growth mindset</strong>
                <span>Fokus konsistensi, bukan klaim berlebihan</span>
              </div>
            </div>
          </div>

          <div className="card pad reveal">
            <h3 style={{ margin: "0 0 12px", letterSpacing: "-0.01em" }}>Ringkasan singkat</h3>

            <p className="muted" style={{ margin: 0 }}>
              Saat ini saya sedang memperkuat dasar Web Development (HTML, CSS, JavaScript, Python) dan praktik pemrograman.
              Saya terbuka untuk peran <strong>frontend / backend / fullstack</strong> di level{" "}
              <strong>magang</strong> atau <strong>entry-level</strong>, terutama yang memberi ruang untuk belajar dan bertumbuh.
            </p>

            <div className="divider" />

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="tag">📍 {profile.location}</span>
              <span className="tag">🎓 S1 Informatika</span>
              <span className="tag">🧠 Fokus: Fundamental</span>
              <span className="tag">🤝 Terbuka kolaborasi</span>
            </div>

            <div className="divider" />

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a className="btn btn--ghost" href={profile.github.url} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                className="btn btn--ghost"
                href={profile.linkedin.url || "#"}
                aria-disabled={!profile.linkedin.url}
                title={profile.linkedin.url ? "Buka LinkedIn" : "Isi link LinkedIn kamu di src/data/profile.ts"}
              >
                {profile.linkedin.url ? "LinkedIn" : "LinkedIn (isi nanti)"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
