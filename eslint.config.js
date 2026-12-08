import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
// import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ["dist", "build"] },
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      // ...eslintConfigPrettier.config.recommended,
    ],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": "warn", // 將未使用的變數錯誤改為警告
      "@typescript-eslint/no-explicit-any": "warn", // 將使用 any 類型的錯誤改為警告
      "react-hooks/exhaustive-deps": "off", // 關閉 react-hooks/exhaustive-deps 規則
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  }
);
