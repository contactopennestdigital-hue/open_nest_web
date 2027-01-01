import { useEffect } from "react";
import { createPortal } from "react-dom";
import { CirclePlay, X } from "lucide-react";
import { useState } from "react";

export default function VideoModal({ project, onClose }) {
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const videoType = project?.video?.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={`video-modal${project.demoUrl ? " live-demo-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="video-title">
        <div className={`modal-player${project.demoUrl ? " live-demo-player" : ` ${project.color}`}`}>
          {project.demoUrl ? (
            <iframe className="live-demo-frame" src={project.demoUrl} title={`${project.title} interactive live demo`} allow="fullscreen" loading="eager" />
          ) : !project.videoAvailable || videoUnavailable ? (
            <div className="video-unavailable">
              <CirclePlay size={35} />
              <strong>Walkthrough coming soon</strong>
              <span>Add an MP4 or WebM to <code>public{project.video}</code> to publish this project video.</span>
            </div>
          ) : (
            <video controls autoPlay playsInline preload="none" aria-label={`${project.title} video`} onError={() => setVideoUnavailable(true)}>
              <source src={project.video} type={videoType} />
              Your browser does not support HTML video.
            </video>
          )}
          <button className="modal-close" onClick={onClose} aria-label={project.demoUrl ? "Close live demo" : "Close video"}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-copy">
          <span className="eyebrow">{project.demoUrl ? "Live project demo" : "Portfolio concept"} · {project.type}</span>
          <h3 id="video-title">{project.title}</h3>
          <p>{project.description}</p>
          {!project.demoUrl && <div className="project-case-details">
            <div><span>INDUSTRY</span><strong>{project.industry}</strong></div>
            <div><span>TECHNOLOGY</span><strong>{project.tags.join(" · ")}</strong></div>
            <div><span>BUSINESS CHALLENGE</span><p>{project.challenge}</p></div>
            <div><span>SOLUTION CONCEPT</span><p>{project.solution}</p></div>
            <div><span>INTENDED IMPACT</span><p>{project.impact}</p></div>
          </div>}
          <span className="video-hint">{project.demoUrl ? "Interactive demo · Uses illustrative sample content" : "Illustrative product concept · Not a client case study"}</span>
        </div>
      </section>
    </div>,
    document.body,
  );
}
