import type { MotionMode } from "@/components/Header";
import { profile } from "@/data/profile";
import OrbVisual from "@/components/OrbVisual";
import { IconMail, IconSpark } from "@/components/Icons";

type Props = {
  motion: MotionMode;
  onToggleMotion: () => void;
  onToast: (msg: string) => void;
};

export default function Hero({ motion, onToggleMotion, onToast }: Props) {
  const motionLabel = motion === "on" ? "Animasi/3D: ON" : "Animasi/3D: OFF";

  return (
    <section className="hero" aria-label="Bagian pembuka">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <h1 className="headline">
            Mahasiswa Informatika yang suka membangun produk digital yang rapi dan berguna.
          </h1>

          <p className="subhead">
            Saya <strong>{profile.name}</strong> — mahasiswa S1 Informatika di{" "}
            <strong>{profile.university}</strong>. Saya sedang memperkuat dasar{" "}
            <strong>Web Development</strong> dan pemrograman. Terbuka untuk{" "}
            <strong>magang/entry-level</strong>, peluang kerja <strong>remote</strong>, dan{" "}
            <strong>freelance kecil</strong>.
          </p>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#proyek">
              Lihat Proyek
            </a>
            <a className="btn btn--ghost" href="#kontak">
              <IconMail />
              Hubungi Saya
            </a>
          </div>

          <div className="hero__meta">
            <span className="pill">
              <span className="dot" aria-hidden="true"></span>
              <span>
                <strong>Open to:</strong> Magang • Entry-level • Remote
              </span>
            </span>

            <button
              className="btn btn--ghost"
              type="button"
              aria-pressed={motion === "on"}
              aria-label="Toggle animasi dan 3D"
              onClick={() => {
                onToggleMotion();
                onToast(motion === "on" ? "Animasi/3D dimatikan." : "Animasi/3D diaktifkan.");
              }}
            >
              <IconSpark />
              {motionLabel}
            </button>

            <a className="chip" href={profile.github.url} target="_blank" rel="noreferrer">
              GitHub: {profile.github.handle}
            </a>
          </div>

          <p className="muted2" style={{ margin: "14px 0 0" }}>
            *Jika perangkat kamu terasa berat, kamu bisa mematikan animasi/3D. Website akan tetap rapi dan nyaman dibaca.
          </p>
        </div>

        <OrbVisual motion={motion} />
      </div>
    </section>
  );
}
