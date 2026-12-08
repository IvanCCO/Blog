import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  // Existing patterns flagged by the new React Compiler diagnostics. Keep them
  // visible without making unrelated component refactors part of this upgrade.
  {
    files: ["app/Home.tsx", "components/Header/index.tsx"],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  {
    files: ["app/Home.tsx", "app/article/[[]slug]/Post.tsx", "app/about/me/Contact.tsx", "app/about/me/Suggestions.tsx"],
    rules: { "react-hooks/static-components": "warn" },
  },
  {
    files: ["app/about/me/Experience.tsx"],
    rules: { "react-hooks/immutability": "warn" },
  },
  globalIgnores([".next/**", ".contentlayer/**", "out/**", "build/**", "next-env.d.ts"]),
]);
