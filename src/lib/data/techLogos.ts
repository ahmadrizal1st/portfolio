export interface TechLogo {
  name: string;
  /** path in the devicon repo */
  icon: string;
  /** black logo, inverted in dark mode */
  isBlack?: boolean;
}

/** Keyed by the names in `technologies`. Names without a logo are left out. */
export const techLogos: Record<string, TechLogo> = {
  alpinejs: { name: "Alpine.js", icon: "alpinejs/alpinejs-original" },
  arduino: { name: "Arduino", icon: "arduino/arduino-original" },
  astro: { name: "Astro", icon: "astro/astro-original", isBlack: true },
  "c++": { name: "C++", icon: "cplusplus/cplusplus-original" },
  "cloudflare r2": { name: "Cloudflare R2", icon: "cloudflare/cloudflare-original" },
  dart: { name: "Dart", icon: "dart/dart-original" },
  docker: { name: "Docker", icon: "docker/docker-original" },
  fastapi: { name: "FastAPI", icon: "fastapi/fastapi-original" },
  figma: { name: "Figma", icon: "figma/figma-original" },
  filament: { name: "Filament", icon: "filamentphp/filamentphp-original", isBlack: true },
  firebase: { name: "Firebase", icon: "firebase/firebase-original" },
  firestore: { name: "Firestore", icon: "firebase/firebase-original" },
  flutter: { name: "Flutter", icon: "flutter/flutter-original" },
  go: { name: "Go", icon: "go/go-original" },
  golang: { name: "Go", icon: "go/go-original" },
  javafx: { name: "JavaFX", icon: "java/java-original" },
  javascript: { name: "JavaScript", icon: "javascript/javascript-original" },
  jquery: { name: "jQuery", icon: "jquery/jquery-original" },
  kotlin: { name: "Kotlin", icon: "kotlin/kotlin-original" },
  laravel: { name: "Laravel", icon: "laravel/laravel-original" },
  mongodb: { name: "MongoDB", icon: "mongodb/mongodb-original" },
  mysql: { name: "MySQL", icon: "mysql/mysql-original" },
  n8n: { name: "n8n", icon: "n8n/n8n-original" },
  nextjs: { name: "Next.js", icon: "nextjs/nextjs-original" },
  "node.js": { name: "Node.js", icon: "nodejs/nodejs-original" },
  openapi: { name: "OpenAPI", icon: "openapi/openapi-original" },
  php: { name: "PHP", icon: "php/php-original" },
  playwright: { name: "Playwright", icon: "playwright/playwright-original" },
  postgres: { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
  postgresql: { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
  prisma: { name: "Prisma", icon: "prisma/prisma-original", isBlack: true },
  react: { name: "React", icon: "react/react-original" },
  redis: { name: "Redis", icon: "redis/redis-original" },
  sqlite: { name: "SQLite", icon: "sqlite/sqlite-original" },
  supabase: { name: "Supabase", icon: "supabase/supabase-original" },
  swing: { name: "Java Swing", icon: "java/java-original" },
  tailwindcss: { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
  "three.js": { name: "Three.js", icon: "threejs/threejs-original", isBlack: true },
  typescript: { name: "TypeScript", icon: "typescript/typescript-original" },
  vite: { name: "Vite", icon: "vite/vite-original" },
  wordpress: { name: "WordPress", icon: "wordpress/wordpress-plain", isBlack: true },
};
