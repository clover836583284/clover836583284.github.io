import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
export const output = path.join(root, "dist");

async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(location)));
    else files.push(location);
  }
  return files;
}

export async function build({ assets = true } = {}) {
  await mkdir(output, { recursive: true });
  if (assets) await cp(path.join(root, "public"), output, { recursive: true });
  await cp(path.join(root, "src/styles/published"), output, {
    recursive: true,
  });
  await cp(path.join(root, "src/scripts/published"), output, {
    recursive: true,
  });
  await cp(
    path.join(root, "src/styles/custom.css"),
    path.join(output, "custom.css"),
  );
  await cp(
    path.join(root, "src/scripts/custom.js"),
    path.join(output, "custom.js"),
  );

  const components = new Map();
  for (const file of await filesIn(path.join(root, "src/components"))) {
    components.set(path.basename(file, ".html"), await readFile(file, "utf8"));
  }
  const source = path.join(root, "src/pages");
  const pageFiles = (await filesIn(source)).filter((file) =>
    file.endsWith(".html"),
  );
  const routes = new Set(
    pageFiles.map(
      (file) => "/" + path.relative(source, file).split(path.sep).join("/"),
    ),
  );
  // Remove pages deleted from src/pages, without touching unrelated paths or assets.
  for (const file of await filesIn(output)) {
    if (file.endsWith(".html")) {
      const route = "/" + path.relative(output, file).split(path.sep).join("/");
      if (!routes.has(route) && !route.startsWith("/mechlab/") && !route.startsWith("/smart-farm/")) {
        const { unlink } = await import("node:fs/promises");
        await unlink(file);
      }
    }
  }
  for (const file of pageFiles) {
    let html = await readFile(file, "utf8");
    html = html.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) => {
      if (!components.has(name))
        throw new Error(`Unknown component ${name} in ${file}`);
      return components.get(name);
    });
    const target = path.join(output, path.relative(source, file));
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
  }
  console.log(`Built ${pageFiles.length} editable pages into dist/`);
  return pageFiles.length;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  await build();
}
