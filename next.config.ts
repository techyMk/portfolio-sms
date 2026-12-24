import { existsSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

const hasAsset = (file: string) =>
  existsSync(join(process.cwd(), "public", "assets", file)) ? "1" : "";

const nextConfig: NextConfig = {
  // Checked at build time, so adding the file is all it takes to switch these
  // on (restart `npm run dev` after adding one locally).
  env: {
    HAS_RESUME: hasAsset("resume.pdf"),
    HAS_PORTRAIT: hasAsset("images/portrait.png"),
  },
};

export default nextConfig;
