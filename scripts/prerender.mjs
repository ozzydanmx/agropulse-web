import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrOutDir = path.join(rootDir, ".ssr-tmp");

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: "warn",
      build: {
        ssr: path.join(rootDir, "src/entry-server.jsx"),
        outDir: ssrOutDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: "entry-server.mjs",
          },
        },
      },
    });

    const entryUrl = pathToFileURL(path.join(ssrOutDir, "entry-server.mjs")).href;
    const { render } = await import(entryUrl);
    const appHtml = render();

    if (!appHtml || !appHtml.includes("<h1")) {
      throw new Error("El prerenderizado SSR no generó contenido válido con <h1>.");
    }

    const indexPath = path.join(distDir, "index.html");
    const template = await fs.readFile(indexPath, "utf8");
    const placeholder = "<!--app-html-->";
    if (!template.includes(placeholder)) {
      throw new Error("No se encontró el marcador <!--app-html--> en dist/index.html.");
    }

    const finalHtml = template.replace(placeholder, appHtml);
    await fs.writeFile(indexPath, finalHtml, "utf8");
    console.log(`[prerender] HTML estático inyectado en dist/index.html (${appHtml.length} chars).`);
  } finally {
    await fs.rm(ssrOutDir, { recursive: true, force: true });
  }
}

prerender();
