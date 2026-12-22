// Empties the current package's dist/, so a renamed or deleted source file
// doesn't ship. Each package's `build` runs it.
import { rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
