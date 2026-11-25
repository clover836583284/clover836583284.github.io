import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { output } from "./build.mjs";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".glb": "model/gltf-binary",
  ".wasm": "application/wasm",
};

export function serve({ port = Number(process.env.PORT || 18762) } = {}) {
  const server = http.createServer(async (req, res) => {
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    try {
      const url = new URL(req.url, "http://localhost");
      const pathname = decodeURIComponent(url.pathname);
      let file = path.resolve(output, "." + pathname);
      if (!file.startsWith(output + path.sep) && file !== output) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      let info = await stat(file);
      if (info.isDirectory()) {
        if (!pathname.endsWith("/")) {
          res
            .writeHead(302, { Location: url.pathname + "/" + url.search })
            .end();
          return;
        }
        file = path.join(file, "index.html");
        info = await stat(file);
      }
      let start = 0,
        end = info.size - 1;
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
      if (range) {
        if (range[1]) {
          start = Number(range[1]);
          if (range[2]) end = Math.min(end, Number(range[2]));
        } else if (range[2]) start = Math.max(0, info.size - Number(range[2]));
        if (start > end || start >= info.size) {
          res.writeHead(416, { "Content-Range": `bytes */${info.size}` }).end();
          return;
        }
      }
      const headers = {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
        "Content-Length": Math.max(0, end - start + 1),
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
      };
      if (range)
        headers["Content-Range"] = `bytes ${start}-${end}/${info.size}`;
      res.writeHead(range ? 206 : 200, headers);
      if (req.method === "HEAD" || !info.size) {
        res.end();
        return;
      }
      const stream = createReadStream(file, { start, end });
      stream.on("error", () => res.destroy());
      res.on("close", () => stream.destroy());
      stream.pipe(res);
    } catch (error) {
      res
        .writeHead(error.code === "ENOENT" ? 404 : 400)
        .end("Page or resource not found");
    }
  });
  server.on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
  server.listen({ host: "127.0.0.1", port, exclusive: true }, () => {
    console.log(`Preview: http://127.0.0.1:${server.address().port}/`);
  });
  return server;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  serve();
