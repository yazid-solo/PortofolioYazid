import { useRef } from "react";
import type { Project } from "@/data/projects";
import type { MotionMode } from "./Header";
import { clamp } from "@/utils/clamp";
import { IconChart, IconChevronRight, IconLayout, IconList, IconLock } from "./Icons";

type Props = {
  project: Project;
  motion: MotionMode;
  onOpen: (project: Project) => void;
};

function ProjectThumbIcon({ icon }: { icon: Project["icon"] }) {
  switch (icon) {
    case "list":
      return <IconList />;
    case "chart":
      return <IconChart />;
    case "lock":
      return <IconLock />;
    case "layout":
      return <IconLayout />;
    default:
      return <IconLayout />;
  }
}

export default function ProjectCard({ project, motion, onOpen }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  const onPointerMove = (e: React.PointerEvent) => {
    if (motion === "off") return;
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;

    // tilt kecil (premium)
    const tiltY = (x - 0.5) * 10; // -5..5deg
    const tiltX = (0.5 - y) * 8;  // -4..4deg

    el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--glow-x", `${clamp(x, 0, 1) * 100}%`);
    el.style.setProperty("--glow-y", `${clamp(y, 0, 1) * 100}%`);
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--glow-x", "50%");
    el.style.setProperty("--glow-y", "30%");
  };

  return (
    <article
      ref={ref}
      className="card project-card reveal"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label={`Proyek: ${project.title}`}
    >
      <div className="thumb" aria-hidden="true">
        <ProjectThumbIcon icon={project.icon} />
      </div>

      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        <div className="project-tags" aria-label="Teknologi">
          {project.tags.slice(0, 4).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <button className="btn btn--ghost" type="button" onClick={() => onOpen(project)}>
            Detail <IconChevronRight />
          </button>

          <a className="btn btn--ghost" href={project.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
