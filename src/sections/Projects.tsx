import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import type { MotionMode } from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import { projects, type Project } from "@/data/projects";

type Props = {
  motion: MotionMode;
};

export default function Projects({ motion }: Props) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="section" id="proyek">
      <div className="container">
        <SectionHeading
          kicker="Proyek"
          title="Proyek pilihan yang saya selesaikan (dan terus saya rapikan)."
          desc="Saya memilih menampilkan sedikit proyek, tapi dengan cerita yang jelas: tujuan, proses, dan hasil nyata. Klik “Detail” untuk melihat struktur case study."
        />

        <div className="grid projects">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} motion={motion} onOpen={setSelected} />
          ))}
        </div>

        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
