import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  js.configs.recommended,

  {
    files: [ "**/*.{js,jsx}" ],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    },

    plugins: {
      "@stylistic": stylistic,
      react,
      "react-hooks": reactHooks
    },

    settings: {
      react: {
        version: "detect"
      }
    },

    rules: {
      // React básico
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",

      // Hooks
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Estilo que quieres
      "space-before-function-paren": [ "error", "always" ],

      "func-call-spacing": [ "error", "always" ],
      "@stylistic/space-in-parens": [ "error", "always" ],

      "@stylistic/object-curly-spacing": [ "error", "always" ],
      "@stylistic/array-bracket-spacing": [ "error", "always" ],
      "comma-spacing": [ "error", { "before": false, "after": true } ],
      "key-spacing": [ "error", { "beforeColon": false, "afterColon": true } ],
      "indent": [ "error", 4 ],

      "space-infix-ops": "error",
      "arrow-spacing": "error",

      "no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^[A-Z_]"
        }
      ]
    }
  }
];