import { createRequire } from "node:module";
createRequire(import.meta.url);
import { parseCliArgs, run } from "./lib.mjs";
// src/tools/cli.ts
var { agent, tool, command } = parseCliArgs();
await run(agent, tool, command);
export {};

//# sourceMappingURL=cli.mjs.map