import { SitemapStream, streamToPromise } from "sitemap";
import fs from "fs";

const detailPages = (route, dataFile) =>
  [
    ...fs
      .readFileSync(`./src/lib/data/${dataFile}.ts`, "utf8")
      .matchAll(/^ {4}slug: "(.+)"/gm),
  ].map(([, slug]) => ({
    url: `/${route}/${slug}`,
    changefreq: "monthly",
    priority: 0.8,
  }));

const links = [
  { url: "/", changefreq: "daily", priority: 1.0 },
  { url: "/resume", changefreq: "monthly", priority: 0.8 },
  ...detailPages("experience", "experiences"),
  ...detailPages("project", "projects"),
  ...detailPages("paper", "papers"),
];

(async () => {
  const sitemap = new SitemapStream({
    hostname: "https://www.ahmadrizal1st.com",
  });

  links.forEach((link) => sitemap.write(link));
  sitemap.end();

  const data = await streamToPromise(sitemap);
  fs.writeFileSync("./public/sitemap.xml", data.toString());
})();
