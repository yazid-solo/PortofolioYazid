import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  return (
    <section className="section" id="keahlian">
      <div className="container">
        <SectionHeading
          kicker="Keahlian"
          title="Skill yang saya gunakan sekarang (dan yang sedang saya pelajari)."
          desc="Saya menuliskan level secara halus: Dasar, Menengah, atau Sedang dipelajari—supaya tetap jujur dan profesional."
        />

        <div className="skills">
          <div className="card pad reveal skill-group">
            <h3>Dasar Pemrograman</h3>
            <div className="badges">
              <span className="badge">Java <span className="level basic">Dasar</span></span>
              <span className="badge">Python <span className="level basic">Dasar</span></span>
              <span className="badge">C++ <span className="level basic">Dasar</span></span>
              <span className="badge">Problem Solving <span className="level mid">Menengah</span></span>
            </div>

            <div className="divider" />

            <h3>Web</h3>
            <div className="badges">
              <span className="badge">HTML <span className="level mid">Menengah</span></span>
              <span className="badge">CSS <span className="level mid">Menengah</span></span>
              <span className="badge">JavaScript <span className="level basic">Dasar</span></span>
              <span className="badge">Responsive Layout <span className="level mid">Menengah</span></span>
            </div>
          </div>

          <div className="card pad reveal skill-group">
            <h3>Tools</h3>
            <div className="badges">
              <span className="badge">Git <span className="level basic">Dasar</span></span>
              <span className="badge">GitHub <span className="level basic">Dasar</span></span>
              <span className="badge">VS Code <span className="level mid">Menengah</span></span>
              <span className="badge">Debugging <span className="level basic">Dasar</span></span>
            </div>

            <div className="divider" />

            <h3>Database</h3>
            <div className="badges">
              <span className="badge">MySQL <span className="level basic">Dasar</span></span>
              <span className="badge">SQLite <span className="level basic">Dasar</span></span>
              <span className="badge">Desain Tabel <span className="level basic">Dasar</span></span>
            </div>

            <div className="divider" />

            <h3>Sedang Dipelajari</h3>
            <div className="badges">
              <span className="badge">React <span className="level learn">Sedang dipelajari</span></span>
              <span className="badge">Node.js <span className="level learn">Sedang dipelajari</span></span>
              <span className="badge">REST API <span className="level learn">Sedang dipelajari</span></span>
              <span className="badge">UI/UX Dasar <span className="level learn">Sedang dipelajari</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
