import SectionHeading from "@/components/SectionHeading";

export default function Certificates() {
  return (
    <section className="section" id="sertifikat">
      <div className="container">
        <SectionHeading
          kicker="Sertifikat"
          title="Sertifikat & pencapaian (jujur, apa adanya)."
          desc="Kalau belum ada sertifikat, tidak masalah. Tulis “dalam proses” supaya terlihat arah belajarnya."
        />

        <div className="grid certs">
          <div className="card cert reveal">
            <strong>Dalam Proses: Web Development Fundamental</strong>
            <small>20XX • Online Course</small>
            <span className="tag">Sedang berjalan</span>
            <p className="muted">Target: memahami HTML/CSS/JS + praktik proyek kecil.</p>
          </div>

          <div className="card cert reveal">
            <strong>Dalam Proses: Git & GitHub</strong>
            <small>20XX • Practice</small>
            <span className="tag">Sedang berjalan</span>
            <p className="muted">Target: workflow commit, branch, PR, dan dokumentasi repo.</p>
          </div>

          <div className="card cert reveal">
            <strong>Placeholder: Sertifikat / Pencapaian</strong>
            <small>20XX</small>
            <span className="tag">Isi nanti</span>
            <p className="muted">Ganti dengan sertifikat, lomba, kepanitiaan, atau prestasi akademik.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
