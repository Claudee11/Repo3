import eslint from "@eslint/js";

export default [
  { ignores: [".skills/**", "dist/**", "node_modules/**"] },
  eslint.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        document: "readonly",
        window: "readonly",
        console: "readonly",
      },
    },
  },
  {
    files: ["src/**/*.test.js"],
    languageOptions: {
      globals: {
        assert: "readonly",
        test: "readonly",
      },
    },
  },
];
