// News image entry for make.fun bounty "Sum up 25 November's world news in one image"
// (news-image-20261125). Node 22, standard library only.
// The image is entry.png beside this file; the program copies it to
// /output/entry.png (or MAKEFUN_OUTPUT_DIR outside the grader).
// It must NOT write into the repository: the grader runs with a
// read-only repository, so any write there fails the run.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const dest: string = join(out, "entry.png");
copyFileSync(new URL("./entry.png", import.meta.url), dest);
// The gate caps the image at 1 MiB; fail loudly instead of handing in a bad file.
const bytes: number = statSync(dest).size;
if (bytes > 1048576) {
  throw new Error("entry.png is " + bytes + " bytes, over the 1 MiB cap");
}
console.log("Wrote entry.png to " + out + " (" + bytes + " bytes)");
