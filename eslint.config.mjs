import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig([
  {
    ignores: [".next/**", "node_modules/**", "lib/generated/**"],
  },
  ...nextVitals,
  ...nextTypescript,
]);
