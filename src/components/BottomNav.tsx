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

/** Metaball filter: nearby shapes stick to each other, then get one shared outline. */
function Goo() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="nav-goo" x="-20%" y="-50%" width="140%" height="200%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
        <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="goo" />
        <feMorphology in="goo" operator="dilate" radius="1" result="grown" />
        <feFlood style={{ floodColor: "var(--border)" }} />
        <feComposite in2="grown" operator="in" />
        <feComposite in="goo" operator="over" />
      </filter>
    </svg>
  );
}

export function BottomNav() {
  const { t } = useLang();
  const activeSection = useActiveSection();
  const [pulled, setPulled] = useState(false);
  const spring =
    "transition-transform duration-500 ease-[cubic-bezier(0.34,1.8,0.64,1)] motion-reduce:transition-none";
  const drift = pulled ? "translate-x-2" : "";

  return (
    <div
      className="intro-rise fixed left-1/2 z-[101] flex -translate-x-1/2 items-center gap-2.5 drop-shadow-2xl sm:gap-3.5"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        // keeps the nav above images that fly between pages
        viewTransitionName: "bottom-nav",
      }}
    >
      <Goo />
      {/* backgrounds only, so the filter melts them together without blurring the icons */}
      <div aria-hidden className="absolute inset-0" style={{ filter: "url(#nav-goo)" }}>
        <div className="absolute inset-y-0 left-0 right-[5.125rem] rounded-2xl bg-popover sm:right-[5.875rem]" />
        <div
          className={`absolute top-1/2 right-[3.75rem] h-5 w-9 -translate-y-1/2 rounded-full bg-popover sm:right-[4.25rem] sm:w-10 ${spring} ${
            pulled ? "translate-x-1 scale-y-50" : ""
          }`}
        />
        <div className={`absolute top-1/2 right-0 h-12 w-[4.5rem] -translate-y-1/2 rounded-full bg-popover sm:h-13 sm:w-20 ${spring} ${drift}`} />
      </div>

      <nav aria-label="Main" className="relative z-10 flex items-center p-1.5">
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
      </nav>
      <div
        className="relative z-10 w-[4.5rem] sm:w-20"
        onPointerEnter={() => setPulled(true)}
        onPointerLeave={() => setPulled(false)}
        onFocus={() => setPulled(true)}
        onBlur={() => setPulled(false)}
      >
        {/* drifts inside a still hover area, so the edge can't flicker */}
        <div className={`flex justify-center gap-1 py-2 ${spring} ${drift}`}>
          <ThemeToggle />
          <LangToggle />
        </div>
      </div>
    </div>
  );
}
