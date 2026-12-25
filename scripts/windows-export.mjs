import { constants, copyFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Next 16.2 exports __next.work/__PAGE__.txt on Windows, but the router
// requests __next.work.__PAGE__.txt. Keep native output when it exists.
if (process.platform === "win32") {
  for (const route of readdirSync("out", { withFileTypes: true })) {
    if (!route.isDirectory()) continue;
    const prefix = join("out", route.name, `__next.${route.name}`);
    const source = join(prefix, "__PAGE__.txt");
    const target = `${prefix}.__PAGE__.txt`;
    if (existsSync(source) && !existsSync(target)) {
      copyFileSync(source, target, constants.COPYFILE_EXCL);
    }
  }
}
