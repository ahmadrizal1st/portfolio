import { techLogos } from "../lib/data/techLogos";

export function TechLogos({
  technologies,
  className = "",
}: {
  technologies: string[];
  className?: string;
}) {
  // JavaFX and Swing share the Java logo, show it once
  const logos = technologies
    .flatMap((tech) => techLogos[tech] ?? [])
    .filter((logo, i, all) => all.findIndex((l) => l.icon === logo.icon) === i);
  if (logos.length === 0) return null;

  // the names are already listed as text on the card, so the logos are decorative
  return (
    <span aria-hidden="true" className={`flex flex-wrap items-center gap-3 ${className}`}>
      {logos.map(({ name, icon, isBlack }) => (
        <img
          key={name}
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}.svg`}
          alt=""
          title={name}
          loading="lazy"
          className={`h-6 w-6 object-contain ${isBlack ? "dark:hue-rotate-180 dark:invert" : ""}`}
        />
      ))}
    </span>
  );
}
