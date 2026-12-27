import { readFileSync } from "node:fs";
import { catalogueCache, getCatalogue, respond } from "../server/site.mjs";
import * as app from "../build/server/entry-server.js";
const template = readFileSync("build/server/template.html", "utf8");
const load = catalogueCache(() => getCatalogue(app));
export default async function handler(req, res) {
  const url = new URL(req.url, "https://www.finsocap.com");
  // The platform supplies the matched path on internal rewrites. Ignore visitor query parameters on original URLs.
  const route = url.pathname === "/api/render" ? req.query?.route ?? url.searchParams.get("route") : null;
  return respond(req, res, app, load, template, route == null ? undefined : "/" + route);
}
