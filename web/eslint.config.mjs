import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript", "prettier"),
  {
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='className'] Literal[value=/(?:^|\\s)(ml|mr|pl|pr|left|right)-(?:[0-9]+|px|full|auto|1\\/2|1\\/3|2\\/3|1\\/4|2\\/4|3\\/4)\\b|\\btext-(?:left|right)\\b/]",
          message: "Use logical properties instead of directional ones (e.g., ms- instead of ml-, me- instead of mr-).",
        },
        {
          selector: "JSXAttribute[name.name='className'] TemplateElement[value.raw=/(?:^|\\s)(ml|mr|pl|pr|left|right)-(?:[0-9]+|px|full|auto|1\\/2|1\\/3|2\\/3|1\\/4|2\\/4|3\\/4)\\b|\\btext-(?:left|right)\\b/]",
          message: "Use logical properties instead of directional ones (e.g., ms- instead of ml-, me- instead of mr-).",
        },
      ],
    },
  },
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "*.log",
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      "blob-report/**",
    ],
  },
];

export default eslintConfig;
