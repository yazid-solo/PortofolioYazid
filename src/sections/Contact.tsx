import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { IconCopy, IconMail } from "@/components/Icons";

type Props = {
  onToast: (msg: string) => void;
};

export default function Contact({ onToast }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();

    if (!n || !em || !msg) {
      onToast("Lengkapi nama, email, dan pesan dulu ya.");
      return;
    }

    const subject = encodeURIComponent(`Portofolio - Pesan dari ${n}`);
    const body = encodeURIComponent(
      `Nama: ${n}
Email: ${em}

Pesan:
${msg}

—
Dikirim dari website portofolio ${profile.name}.`
    );

    onToast("Siap! Membuka aplikasi email…");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onToast("Email disalin ke clipboard ✅");
    } catch {
      const t = document.createElement("textarea");
      t.value = profile.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
      onToast("Email disalin (fallback) ✅");
    }
  };

  return (
    <section className="section" id="kontak">
      <div className="container">
        <SectionHeading
          kicker="Kontak"
          title="Saya terbuka untuk magang, kolaborasi, dan proyek kecil."
          desc="Kirim pesan lewat form ini (akan membuka email di perangkat kamu), atau klik kontak langsung di samping."
        />

        <div className="contact">
          <div className="card reveal">
            <form className="form" onSubmit={submit} aria-label="Form kontak">
              <div className="field">
                <label htmlFor="name">Nama</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Nama kamu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="message">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tulis pesan singkat: konteks, kebutuhan, dan timeline."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn btn--primary" type="submit">
                  <IconMail />
                  Siapkan Email
                </button>

                <button className="btn btn--ghost" type="button" onClick={copyEmail}>
                  <IconCopy />
                  Salin Email
                </button>
              </div>

              <p className="muted2" style={{ margin: 0 }}>
                *Website ini bersifat statis. Tombol “Siapkan Email” akan membuka aplikasi email kamu dengan pesan yang sudah terisi.
              </p>
            </form>
          </div>

          <aside className="card contact-aside reveal" aria-label="Kontak cepat">
            <div className="link-row">
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>

            <div className="link-row">
              <span>GitHub</span>
              <a href={profile.github.url} target="_blank" rel="noreferrer">
                {profile.github.handle}
              </a>
            </div>

            <div className="link-row">
              <span>LinkedIn</span>
              {profile.linkedin.url ? (
                <a href={profile.linkedin.url} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              ) : (
                <a href="#" aria-disabled="true" title="Isi link LinkedIn kamu di src/data/profile.ts">
                  [isi nanti]
                </a>
              )}
            </div>

            <div className="divider" style={{ margin: "12px 0" }} />

            <p className="muted" style={{ margin: 0 }}>
              Kalau kamu ingin menghubungi saya untuk peluang magang, kerja remote, kolaborasi proyek, atau sekadar ngobrol tentang teknologi dan pemrograman, jangan ragu untuk mengirim pesan. Saya akan berusaha membalas secepat mungkin!
            </p>

            <div className="row" style={{ marginTop: 10 }}>
              <a className="btn btn--ghost" href="#proyek">
                Lihat Proyek
              </a>
              <a className="btn btn--ghost" href="#top">
                Kembali ke atas
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
