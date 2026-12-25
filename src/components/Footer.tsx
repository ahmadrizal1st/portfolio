import { Github, Linkedin, Mail, ExternalLink } from "./icons";
import { Link } from "react-router-dom";
import { personalInfo } from "../lib/data";
import { sections } from "../lib/sections";
import { GrainFrame } from "./GrainFrame";
import { SpacetimeGrid } from "./SpacetimeGrid";
import { useLang } from "../lib/i18n";

export function Footer() {
  const { t } = useLang();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* About Section */}
          <div>
            <h3 className="font-normal text-base mb-4 text-foreground">
              {personalInfo.name}
            </h3>
            <p className="text-muted-foreground mb-4">
              {personalInfo.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {personalInfo.location}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-normal text-base mb-4 text-foreground">
              {t("Quick Links", "Tautan")}
            </h3>
            <nav className="space-y-2">
              {sections.map((section) => (
                <Link
                  key={section.id}
                  to={`/#${section.id}`}
                  className="block hover:underline text-muted-foreground"
                >
                  {t(section.label, section.labelId)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-normal text-base mb-4">{t("Connect", "Terhubung")}</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 hover:underline text-muted-foreground"
              >
                <Mail size={18} />
                {personalInfo.email}
              </a>

              <div className="flex items-center gap-4 mt-4">
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                )}
                {personalInfo.website && (
                  <a
                    href={personalInfo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="Website"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {currentYear} {personalInfo.name}. {t("All rights reserved.", "Hak cipta dilindungi.")}
          </p>
        </div>
      </div>

      <GrainFrame shape="wave" className="h-[45svh]">
        <SpacetimeGrid />
      </GrainFrame>
    </footer>
  );
}
