export default [
  { ignores: [".skills/"] },
  {
    files: ["**/*.js"],
    languageOptions: {
      globals: { document: "readonly" },
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-fallthrough": "error",
      "no-eval": "error",
      eqeqeq: "error",
    },
  },
];
