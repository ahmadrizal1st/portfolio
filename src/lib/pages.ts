import { experiences, papers, personalInfo, projects } from "./data";

// the bare domain redirects to www
export const SITE = "https://www.ahmadrizal1st.com";

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  image?: string;
}

const name = personalInfo.name;

const short = (text: string) =>
  text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}...`;

export const home: PageMeta = {
  path: "/",
  title: `${name}, Full-Stack Software Engineer | Laravel, React, TypeScript`,
  description: `Portfolio of ${name}, a Full-Stack Software Engineer building web applications with Laravel, React, and PostgreSQL.`,
  image: "/android-chrome-512x512.png",
};

/** Every page with its own address; the build writes one HTML file for each. */
export const pages: PageMeta[] = [
  home,
  {
    path: "/resume",
    title: `Resume | ${name}`,
    description: `Resume of ${name}, a software engineer in Yogyakarta, Indonesia. Read or download it in English or Indonesian.`,
    image: home.image,
  },
  ...projects.map((p) => ({
    path: `/project/${p.slug}`,
    title: `${p.title} | ${name}`,
    description: short(p.description),
    image: p.imageUrl,
  })),
  ...experiences.map((e) => ({
    path: `/experience/${e.slug}`,
    title: `${e.position}, ${e.company} | ${name}`,
    description: short(e.description),
    image: e.imageUrl,
  })),
  ...papers.map((p) => ({
    path: `/paper/${p.slug}`,
    title: `${p.title} | ${name}`,
    description: short(p.abstract ?? `${p.title}. ${p.venue}`),
    image: home.image,
  })),
];
