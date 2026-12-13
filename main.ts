// 湖畔渔光 Lakeside Fishing — 静态服务器入口（Node 22+，零依赖）
// 运行：node --experimental-strip-types main.ts   （Node 23+ 可直接 node main.ts）
// 然后打开 http://localhost:5173/  ，演示模式：http://localhost:5173/?demo=1
// 也可以不跑服务器，直接用浏览器打开 game/index.html（单文件离线可玩）。
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const port: number = Number(process.env.PORT ?? 5173);

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/" || url.pathname === "/index.html") {
    try {
      const html: Buffer = await readFile(join(root, "game", "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
    } catch {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("game/index.html not found");
    }
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(port, () => {
  console.log(`🎣 湖畔渔光 running at http://localhost:${port}/  (demo: /?demo=1)`);
});
