import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { loadEnv, createServer as createViteServer } from "vite";
import { catalogueCache, getCatalogue, respond } from "./site.mjs";
const dev = process.argv.includes("--dev");
Object.assign(process.env, loadEnv(dev ? "development" : "production", process.cwd(), "VITE_"));
const vite = dev ? await createViteServer({ server: { middlewareMode: true }, appType: "custom" }) : null;
const moduleForRequest = () =>
  vite ? vite.ssrLoadModule("/src/entry-server.tsx") : import("../build/server/entry-server.js");
const load = catalogueCache(async () => {
  const app = await moduleForRequest();
  return process.env.CATALOGUE_FIXTURE
    ? app.normalize(JSON.parse(await readFile(process.env.CATALOGUE_FIXTURE, "utf8")))
    : getCatalogue(app);
});
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".txt": "text/plain",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".avif": "image/avif",
};
async function handle(req, res) {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path === "/api/contact") {
      const handler = vite
        ? await vite.ssrLoadModule("/api/contact.ts")
        : await import("../build/server/contact.js");
      const buffers = [];
      for await (const data of req) buffers.push(data);
      try {
        req.body = JSON.parse(Buffer.concat(buffers).toString() || "{}");
      } catch {
        res.writeHead(400);
        res.end();
        return;
      }
      res.status = (n) => {
        res.statusCode = n;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      return await handler.default(req, res);
    }
    if (
      /^\/(assets\/|images\/|site\.webmanifest$|icon-(192|512)\.png$|robots\.txt$|favicon\.ico$|apple-touch-icon\.png$)/.test(
        path,
      ) &&
      types[extname(path)]
    ) {
      const buf = await readFile(resolve("build/client", "." + path)).catch(() => null);
      if (buf) {
        res.setHeader("Content-Type", types[extname(path)]);
        res.end(buf);
        return;
      }
    }
    const template = vite
      ? await vite.transformIndexHtml(path, await readFile("index.html", "utf8"))
      : await readFile("build/server/template.html", "utf8");
    await respond(req, res, await moduleForRequest(), load, template);
  } catch (e) {
    console.error(e);
    res.writeHead(500);
    res.end("Rendering failed");
  }
}
export const server = createServer((req, res) => {
  if (vite && /^\/images\/showcase\/screen-[6789]\.jpeg/.test(req.url)) {
    res.writeHead(410);
    res.end();
    return;
  }
  if (vite) vite.middlewares(req, res, () => handle(req, res));
  else handle(req, res);
});
server.listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
  console.log("Finsocap http://127.0.0.1:" + server.address().port),
);
