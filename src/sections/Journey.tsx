import SectionHeading from "@/components/SectionHeading";

export default function Journey() {
  return (
    <section className="section" id="perjalanan">
      <div className="container">
        <SectionHeading
          kicker="Perjalanan"
          title="Progress saya: belajar, mencoba, menyelesaikan."
          desc="Bagian ini sengaja saya buat sebagai timeline “Perjalanan” (lebih cocok untuk mahasiswa). Kamu bisa ganti tanggalnya sesuai riwayatmu."
        />

        <div className="card pad reveal">
          <div className="timeline" aria-label="Timeline perjalanan">
            <div className="t-item">
              <div className="t-dot" aria-hidden="true"></div>
              <div className="t-content">
                <header>
                  <h3>S1 Informatika — Universitas Nahdlatul Ulama Yogyakarta</h3>
                  <time>20XX — Sekarang</time>
                </header>
                <p>Fokus memperkuat fundamental pemrograman, struktur data dasar, dan pengembangan web.</p>
              </div>
            </div>

            <div className="t-item">
              <div className="t-dot" aria-hidden="true"></div>
              <div className="t-content">
                <header>
                  <h3>Latihan Proyek Web (mandiri)</h3>
                  <time>20XX</time>
                </header>
                <p>Membangun beberapa mini-project untuk belajar CRUD, UI layout, dan konsistensi struktur kode.</p>
              </div>
            </div>

            <div className="t-item">
              <div className="t-dot" aria-hidden="true"></div>
              <div className="t-content">
                <header>
                  <h3>Terbuka untuk Magang / Entry-level</h3>
                  <time>Saat ini</time>
                </header>
                <p>Siap membantu tim, belajar cepat, dan mengerjakan task kecil dengan rapi—baik onsite maupun remote.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
