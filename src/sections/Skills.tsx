import { useMemo, useState } from "react";
import SectionHeading from "@/components/SectionHeading";

type Level = "Dasar" | "Menengah" | "Sedang dipelajari";

type Skill = {
  name: string;
  level: Level;
  /** Path icon dari folder /public (contoh: /tech/html.svg). Boleh kosong untuk fallback. */
  icon?: string;
  /** Singkatan untuk fallback icon jika file tidak ada. */
  abbr: string;
};

function levelClass(level: Level) {
  if (level === "Dasar") return "basic";
  if (level === "Menengah") return "mid";
  return "learn";
}

function SkillIcon({ src, abbr }: { src?: string; abbr: string }) {
  const [ok, setOk] = useState(true);

  // kalau src tidak ada atau gagal load → fallback ke miniMark
  if (!src || !ok) {
    return (
      <span className="miniMark" aria-hidden="true">
        {abbr}
      </span>
    );
  }

  return (
    <img
      className="techIcon"
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      onError={() => setOk(false)}
    />
  );
}

function SkillBadge({ skill }: { skill: Skill }) {
  return (
    <span className="badge">
      <SkillIcon src={skill.icon} abbr={skill.abbr} />
      {skill.name}
      <span className={`level ${levelClass(skill.level)}`}>{skill.level}</span>
    </span>
  );
}

export default function Skills() {
  const groups = useMemo(() => {
    const programming: Skill[] = [
      { name: "Java", level: "Dasar", icon: "/tech/java.svg", abbr: "JV" },
      { name: "Python", level: "Dasar", icon: "/tech/python.svg", abbr: "PY" },
      { name: "C++", level: "Dasar", icon: "/tech/cpp.svg", abbr: "C+" },
      { name: "Problem Solving", level: "Menengah", icon: "/tech/logic.svg", abbr: "PS" },
    ];

    const web: Skill[] = [
      { name: "HTML", level: "Menengah", icon: "/tech/html.svg", abbr: "HT" },
      { name: "CSS", level: "Menengah", icon: "/tech/css.svg", abbr: "CS" },
      { name: "JavaScript", level: "Dasar", icon: "/tech/javascript.svg", abbr: "JS" },
      { name: "Responsive Layout", level: "Menengah", icon: "/tech/responsive.svg", abbr: "RS" },
    ];

    const tools: Skill[] = [
      { name: "Git", level: "Dasar", icon: "/tech/git.svg", abbr: "GT" },
      { name: "GitHub", level: "Dasar", icon: "/tech/github.svg", abbr: "GH" },
      { name: "VS Code", level: "Menengah", icon: "/tech/vscode.svg", abbr: "VS" },
      { name: "Debugging", level: "Dasar", icon: "/tech/debug.svg", abbr: "DB" },
    ];

    const database: Skill[] = [
      { name: "MySQL", level: "Dasar", icon: "/tech/mysql.svg", abbr: "MY" },
      { name: "SQLite", level: "Dasar", icon: "/tech/sqlite.svg", abbr: "SQ" },
      { name: "Desain Tabel", level: "Dasar", icon: "/tech/table.svg", abbr: "TB" },
    ];

    const learning: Skill[] = [
      { name: "React", level: "Sedang dipelajari", icon: "/tech/react.svg", abbr: "RC" },
      { name: "Node.js", level: "Sedang dipelajari", icon: "/tech/nodejs.svg", abbr: "ND" },
      { name: "REST API", level: "Sedang dipelajari", icon: "/tech/rest.svg", abbr: "API" },
      { name: "UI/UX Dasar", level: "Sedang dipelajari", icon: "/tech/uiux.svg", abbr: "UX" },
      { name: "TypeScript", level: "Sedang dipelajari", icon: "/tech/typescript.svg", abbr: "TS" },
    ];

    return { programming, web, tools, database, learning };
  }, []);

  return (
    <section className="section" id="keahlian">
      <div className="container">
        <SectionHeading
          kicker="Keahlian"
          title="Skill yang saya gunakan sekarang (dan yang sedang saya pelajari)."
          desc="Semua badge punya ikon (SVG). Kalau file ikon belum ada, otomatis pakai fallback singkatan agar tetap rapi."
        />

        <div className="skills">
          <div className="card pad reveal skill-group">
            <h3>Dasar Pemrograman</h3>
            <div className="badges">
              {groups.programming.map((s) => (
                <SkillBadge key={s.name} skill={s} />
              ))}
            </div>

            <div className="divider" />

            <h3>Web</h3>
            <div className="badges">
              {groups.web.map((s) => (
                <SkillBadge key={s.name} skill={s} />
              ))}
            </div>
          </div>

          <div className="card pad reveal skill-group">
            <h3>Tools</h3>
            <div className="badges">
              {groups.tools.map((s) => (
                <SkillBadge key={s.name} skill={s} />
              ))}
            </div>

            <div className="divider" />

            <h3>Database</h3>
            <div className="badges">
              {groups.database.map((s) => (
                <SkillBadge key={s.name} skill={s} />
              ))}
            </div>

            <div className="divider" />

            <h3>Sedang Dipelajari</h3>
            <div className="badges">
              {groups.learning.map((s) => (
                <SkillBadge key={s.name} skill={s} />
              ))}
            </div>
          </div>
        </div>

        <p className="muted2" style={{ marginTop: 12 }}>
          Tips: taruh ikon SVG di folder <code>public/tech</code> (contoh: <code>public/tech/html.svg</code>), lalu badge akan otomatis menampilkan logo.
        </p>
      </div>
    </section>
  );
}
