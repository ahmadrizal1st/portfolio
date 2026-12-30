import { defineConfig, loadEnv, type Plugin } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { staticPages } from "./static-pages";

// `vite dev` does not run Vercel functions, so serve api/contact.ts here
function contactApi(): Plugin {
  return {
    name: "contact-api",
    configureServer(server) {
      server.middlewares.use("/api/contact", async (req, res, next) => {
        if (req.method !== "POST") return next();
        try {
          // loadEnv prefers process.env, so a changed .env would be ignored
          delete process.env.GMAIL_APP_PASSWORD;
          Object.assign(
            process.env,
            loadEnv("development", __dirname, "GMAIL_"),
          );

          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk);
          const { POST } = await server.ssrLoadModule("/api/contact.ts");
          const response: Response = await POST(
            new Request("http://localhost/api/contact", {
              method: "POST",
              body: Buffer.concat(chunks),
            }),
          );
          res.statusCode = response.status;
          res.setHeader("Content-Type", "application/json");
          res.end(await response.text());
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    contactApi(),
    staticPages(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
