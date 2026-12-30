import fs from "fs";
import path from "path";
import type { Plugin } from "vite";
import { experiences, papers, personalInfo, projects } from "./src/lib/data";
import { home, pages, SITE, type PageMeta } from "./src/lib/pages";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const person = {
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: SITE,
  sameAs: [personalInfo.github, personalInfo.linkedin],
};

/** Text and structured data for crawlers that do not run JavaScript, by path. */
const details = new Map<string, { text: string; schema: object }>([
  [
    home.path,
    {
      text: `${personalInfo.name} is a software engineer in ${personalInfo.location}, and an Informatics student at Universitas AKPRIND Indonesia.`,
      schema: person,
    },
  ],
  ...projects.map((p) => [
    `/project/${p.slug}`,
    {
      text: `${p.longDescription}\n\nTechnologies: ${p.technologies.join(", ")}. Year: ${p.year}.`,
      schema: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        keywords: p.technologies,
        dateCreated: p.year,
        author: person,
      },
    },
  ] as const),
  ...experiences.map((e) => [
    `/experience/${e.slug}`,
    {
      text: `${e.duration}, ${e.location}\n\n${e.description}\n\n${e.achievements.join("\n")}\n\nSkills: ${e.skills.join(", ")}`,
      schema: { "@type": "ProfilePage", mainEntity: person },
    },
  ] as const),
  ...papers.map((p) => [
    `/paper/${p.slug}`,
    {
      text: `${p.authors.join(", ")}. ${p.venue}, ${p.date}.\n\n${p.abstract ?? ""}`,
      schema: {
        "@type": "ScholarlyArticle",
        headline: p.title,
        author: p.authors.map((name) => ({ "@type": "Person", name })),
        abstract: p.abstract,
        isPartOf: p.venue,
        sameAs: p.doi && `https://doi.org/${p.doi}`,
      },
    },
  ] as const),
]);

function noscript(page: PageMeta) {
  const text = (details.get(page.path)?.text ?? "").replace(/\*\*|^!\[.*$/gm, "");
  const links = pages
    .filter((p) => (page === home ? p !== home : p === home))
    .map((p) => `<li><a href="${p.path}">${escape(p.title)}</a></li>`);
  return [
    `<h1>${escape(page.title)}</h1>`,
    `<p>${escape(page.description)}</p>`,
    ...text.split(/\n{2,}/).filter((p) => p.trim()).map((p) => `<p>${escape(p.trim())}</p>`),
    `<ul>${links.join("")}</ul>`,
  ].join("\n");
}

const llms = () =>
  [
    `# ${personalInfo.name}`,
    `> ${home.description}`,
    details.get(home.path)?.text,
    ...["project", "experience", "paper"].map((route) =>
      [
        `## ${route[0].toUpperCase()}${route.slice(1)}s`,
        "",
        ...pages
          .filter((p) => p.path.startsWith(`/${route}/`))
          .map((p) => `- [${p.title.replace(` | ${personalInfo.name}`, "")}](${SITE}${p.path}): ${p.description}`),
      ].join("\n"),
    ),
    `## Contact\n\n- [Resume](${SITE}/resume)\n- [LinkedIn](${personalInfo.linkedin})\n- [GitHub](${personalInfo.github})`,
  ].join("\n\n") + "\n";

function withMeta(html: string, page: PageMeta) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = SITE + page.path;
  const schema = details.get(page.path)?.schema;
  const image = SITE + (page.image ?? home.image);
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${personalInfo.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="${page.image === home.image ? "summary" : "summary_large_image"}" />`,
    ...(schema
      ? [
          // "<" escaped, so no text can close the script tag
          `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", url, ...schema }).replace(/</g, "\\u003c")}</script>`,
        ]
      : []),
  ];
  // functions, so "$" in the text is not read as a replacement pattern
  return html
    .replace(/<title>.*<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta name="description" content=").*?"/, (_, start) => `${start}${description}"`)
    .replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', (root) => `${root}\n    <noscript>\n${noscript(page)}\n    </noscript>`);
}

/** Link previews and crawlers that skip JavaScript still get the right title per page. */
export function staticPages(): Plugin {
  let outDir = "";
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const page of pages) {
        const dir = path.join(outDir, page.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), withMeta(html, page));
      }
      fs.writeFileSync(path.join(outDir, "llms.txt"), llms());
      // Vercel serves this with a real 404 status
      fs.writeFileSync(
        path.join(outDir, "404.html"),
        html.replace("</head>", '  <meta name="robots" content="noindex" />\n  </head>'),
      );
    },
  };
}
