// STORM LANTERN — Archipelago Rescue
// Entry point (Node 22): serves the static game in game/ for local play-testing.
// The game itself is dependency-free static HTML/JS with no network requests.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "game");
const port = Number(process.env.PORT ?? 8787);

const server = createServer(async (req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  const file = path === "/" ? "index.html" : path.replace(/^\//, "");
  try {
    const body = await readFile(join(root, file));
    res.writeHead(200, { "content-type": file.endsWith(".html") ? "text/html" : "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

server.listen(port, () => {
  console.log(`STORM LANTERN — Archipelago Rescue at http://localhost:${port}/`);
  console.log("Fly: A/D bank, W/S climb/dive, Shift throttle, Space lantern flare, R restart.");
});
