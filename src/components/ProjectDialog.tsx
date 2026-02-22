import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { IconClose } from "./Icons";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  // open/close side effects
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (project) {
      document.body.classList.add("modal-open");
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch {
          // fallback: attribute open
          dlg.setAttribute("open", "");
        }
      }
    } else {
      document.body.classList.remove("modal-open");
      if (dlg.open) dlg.close();
    }
  }, [project]);

  // sync: jika user menutup dialog via ESC, state React harus ikut update
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const handleClose = () => onClose();

    dlg.addEventListener("close", handleClose);
    dlg.addEventListener("cancel", handleClose);
    return () => {
      dlg.removeEventListener("close", handleClose);
      dlg.removeEventListener("cancel", handleClose);
    };
  }, [onClose]);

  // Render dialog selalu ada (supaya ref stabil)
  const demoDisabled = !project?.demo || project.demo === "#";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dialogTitle"
      onClick={(e) => {
        // klik backdrop untuk menutup
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project ? (
        <div className="dialog-card">
          <div className="dialog-head">
            <div>
              <h3 id="dialogTitle">{project.title}</h3>
              <p className="muted">{project.meta}</p>
            </div>

            <button className="icon-btn" type="button" onClick={onClose} aria-label="Tutup dialog">
              <IconClose />
            </button>
          </div>

          <div className="dialog-body">
            <div className="stack">
              <div>
                <h4>Ringkasan</h4>
                <p>{project.summary}</p>
              </div>

              <div>
                <h4>Masalah / Tujuan</h4>
                <p>{project.problem}</p>
              </div>

              <div>
                <h4>Proses singkat (3 langkah)</h4>
                <ol>
                  {project.process.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h4>Hasil</h4>
                <p>{project.result}</p>
              </div>
            </div>

            <aside className="aside">
              <div className="kv">
                <span>Peran</span>
                <strong>{project.role}</strong>
              </div>
              <div className="kv">
                <span>Status</span>
                <strong>{project.status}</strong>
              </div>

              <div>
                <div className="muted" style={{ fontWeight: 700, marginBottom: 6 }}>
                  Teknologi
                </div>
                <div className="dialog-tags">
                  {project.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dialog-actions">
                <a className="btn btn--ghost" href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a
                  className={"btn btn--primary" + (demoDisabled ? " is-disabled" : "")}
                  href={demoDisabled ? "#" : project.demo}
                  target={demoDisabled ? undefined : "_blank"}
                  rel={demoDisabled ? undefined : "noreferrer"}
                  aria-disabled={demoDisabled}
                >
                  Demo
                </a>
              </div>

              <p className="muted2" style={{ margin: 0 }}>
                Kamu bisa edit isi case study ini di <code>src/data/projects.ts</code>.
              </p>
            </aside>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
