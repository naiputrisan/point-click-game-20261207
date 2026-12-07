// Tiny local server for play-testing: `node serve.ts [--port 8090]`
// serves the game/ folder on localhost with the MIME types it needs and
// refuses anything outside game/. Development only.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const gameRoot = resolve(fileURLToPath(new URL("./game", import.meta.url)));
const argv = process.argv.slice(2);
const at = argv.indexOf("--port");
const wanted = at >= 0 ? Number(argv[at + 1]) : 8080;
const port = Number.isInteger(wanted) && wanted > 0 && wanted < 65536 ? wanted : 8080;

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

createServer((req, res) => {
  let path = "/";
  try { path = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname); }
  catch { res.writeHead(400).end("bad request"); return; }
  if (path.endsWith("/")) path += "index.html";
  const file = resolve(join(gameRoot, "." + path));
  if (file !== gameRoot && !file.startsWith(gameRoot + sep)) { res.writeHead(403).end("forbidden"); return; }
  let size = 0;
  try { const st = statSync(file); if (!st.isFile()) throw new Error("dir"); size = st.size; }
  catch { res.writeHead(404).end("not found"); return; }
  res.writeHead(200, { "content-type": types[extname(file).toLowerCase()] ?? "application/octet-stream", "content-length": size, "cache-control": "no-store" });
  createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => console.log("playing at http://localhost:" + port));
