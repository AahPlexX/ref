import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build, type Plugin, type ResolvedConfig } from "vite";

type ServerEntry = typeof import("../src/entry-server");

export interface PrerenderOptions {
  /** Server entry module, relative to the project root. */
  readonly serverEntry: string;
  /** Import aliases shared with the client build. */
  readonly alias: Readonly<Record<string, string>>;
}

const HEAD_MARKER = "<!--app-head-->";
const HTML_MARKER = "<!--app-html-->";
const SSR_DIR = ".ssr";
const SSR_FILE = "entry-server.mjs";

async function writeOutput(outDir: string, file: string, contents: string): Promise<void> {
  const target = path.join(outDir, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents, "utf8");
}

/**
 * After the client bundle is written, builds the server entry, renders every
 * route it lists into the built HTML template, and emits the discovery files
 * (sitemap.xml, robots.txt, llms.txt). All route and file knowledge comes from
 * the server entry, which derives it from the validated data layer.
 */
export function prerender(options: PrerenderOptions): Plugin {
  let config: ResolvedConfig | undefined;

  return {
    name: "ref:prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      if (config === undefined || config.build.ssr !== false) return;
      const { root, mode, logger } = config;
      const outDir = path.resolve(root, config.build.outDir);
      const ssrDir = path.resolve(root, SSR_DIR);

      try {
        await build({
          root,
          mode,
          configFile: false,
          logLevel: "warn",
          plugins: [react()],
          resolve: { alias: options.alias },
          ssr: { noExternal: ["lucide-react"] },
          build: {
            ssr: path.resolve(root, options.serverEntry),
            outDir: ssrDir,
            emptyOutDir: true,
            copyPublicDir: false,
            target: "node20",
            rollupOptions: { output: { format: "es", entryFileNames: SSR_FILE } },
          },
        });

        const server = (await import(pathToFileURL(path.join(ssrDir, SSR_FILE)).href)) as ServerEntry;
        const template = await readFile(path.join(outDir, "index.html"), "utf8");
        if (!template.includes(HEAD_MARKER) || !template.includes(HTML_MARKER)) {
          throw new Error(`index.html must contain ${HEAD_MARKER} and ${HTML_MARKER}`);
        }

        const pages = server.listPages();
        for (const page of pages) {
          const rendered = server.renderPage(page.path);
          const html = template
            .replace(HEAD_MARKER, () => rendered.head)
            .replace(HTML_MARKER, () => rendered.html);
          await writeOutput(outDir, page.file, html);
        }

        const files = server.buildDiscoveryFiles();
        for (const file of files) {
          await writeOutput(outDir, file.file, file.contents);
        }

        for (const warning of server.buildWarnings()) logger.warn(`[prerender] ${warning}`);
        logger.info(`[prerender] ${pages.length} pages, ${files.length} discovery files`);
      } finally {
        await rm(ssrDir, { recursive: true, force: true });
      }
    },
  };
}
