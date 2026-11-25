import { watch } from "node:fs";
import path from "node:path";
import { build, root } from "./build.mjs";
import { serve } from "./serve.mjs";

await build();
serve();
console.log("Watching src/ and public/. Save edits, then refresh the browser.");
let timer,
  building = false,
  pending = false,
  assets = false;
async function rebuild() {
  if (building) {
    pending = true;
    return;
  }
  building = true;
  do {
    pending = false;
    const copyAssets = assets;
    assets = false;
    try {
      await build({ assets: copyAssets });
    } catch (error) {
      console.error(error);
    }
  } while (pending);
  building = false;
}
for (const directory of ["src", "public"]) {
  watch(path.join(root, directory), { recursive: true }, () => {
    if (directory === "public") assets = true;
    clearTimeout(timer);
    timer = setTimeout(rebuild, 150);
  });
}
