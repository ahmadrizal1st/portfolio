import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sections } from "../lib/sections";
import { Award, BookOpen, Briefcase, Code, Home, Mail, User } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useLang } from "../lib/i18n";

const icons = {
  about: User,
  experience: Briefcase,
  project: Code,
  paper: BookOpen,
  certification: Award,
  contact: Mail,
};

const navItems = [
  { id: "", label: "Home", labelId: "Beranda", path: "/", Icon: Home },
  ...sections.map(({ id, label, labelId }) => ({
    id,
    label,
    labelId,
    path: `/#${id}`,
    Icon: icons[id],
  })),
];

function useActiveSection() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    // the last section that has passed a line 30% down the viewport
    const update = () => {
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight * 0.3;
      });
      setVisible(passed.at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return pathname === "/" ? visible : pathname.split("/")[1];
}

export function BottomNav() {
  const { t } = useLang();
  const activeSection = useActiveSection();

  return (
    <nav
      aria-label="Main"
      className="intro-rise fixed left-1/2 z-[101] flex -translate-x-1/2 items-center rounded-2xl border border-border bg-popover/85 p-1.5 shadow-2xl backdrop-blur-md"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        // keeps the nav above images that fly between pages
        viewTransitionName: "bottom-nav",
      }}
    >
      {navItems.map(({ id, label: en, labelId, path, Icon }) => {
        const label = t(en, labelId);
        const active = activeSection === id;
        return (
          <Link
            key={id}
            to={path}
            aria-label={label}
            aria-current={active ? "true" : undefined}
            className={`relative flex h-11 w-9 flex-col items-center justify-center gap-0.5 rounded-xl transition-colors sm:h-12 sm:w-18 ${
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="activeNav"
                className="absolute inset-0 -z-10 rounded-xl bg-accent"
              />
            )}
            <Icon size={20} variant={active ? "Bulk" : "TwoTone"} />
            <span className="hidden text-[10px] sm:block">{label}</span>
          </Link>
        );
      })}
      <ThemeToggle />
      <LangToggle />
    </nav>
  );
}
