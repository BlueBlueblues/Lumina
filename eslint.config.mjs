// ESLint 9 Flat Configuration for Lumina (Frontend ES Modules, Vue 3 Recall Workspace & Fastify TS Backend)
export default [
  {
    ignores: [
      "**/node_modules/**",
      "backend/dist/**",
      "frontend/assets/**",
      "frontend/recall-assets/**",
      "frontend/vendor/**",
      "frontend/models/**",
      "frontend/src/ba-click-fx.js",
    ],
  },
  {
    files: ["frontend/src/**/*.js", "frontend/tools/**/*.mjs", "recall-workspace/**/*.{ts,js,mjs}", "backend/src/**/*.ts"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
    },
    rules: {
      "no-debugger": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "no-unsafe-finally": "error",
      "eqeqeq": ["warn", "smart"],
      "prefer-const": "warn",
    },
  },
];
