module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: ["eslint:recommended", "airbnb-base", "prettier"],
  overrides: [],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    "no-console": "warn",
    "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "no-undef": "error",
    eqeqeq: ["error", "always"],
    "no-implicit-coercion": "error",
    curly: ["error", "all"],
    semi: ["error", "always"],
    "import/no-cycle": "off",
    "no-underscore-dangle": "off",
    "import/prefer-default-export": "off",
  },
};
