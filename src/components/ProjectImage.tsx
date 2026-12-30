import { useViewTransitionState } from "react-router-dom";
import type { Project } from "../lib/types";

interface ProjectImageProps {
  project: Project;
  alt: string;
  className: string;
}

/** Card image that grows into the detail page image (and back). */
export function ProjectImage({ project, alt, className }: ProjectImageProps) {
  const transitioning = useViewTransitionState(`/project/${project.slug}`);

  return (
    <img
      src={project.imageUrl}
      alt={alt}
      loading="lazy"
      className={className}
      style={{ viewTransitionName: transitioning ? "project-image" : undefined }}
    />
  );
}
