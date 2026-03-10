// eslint.config.mts
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginImport from "eslint-plugin-import";
import pluginA11y from "eslint-plugin-jsx-a11y";
import { defineConfig } from "eslint/config";
import pluginPrettier from "eslint-plugin-prettier";
import configPrettier from "eslint-config-prettier";

export default defineConfig([
  {
    files: ["**/*.{jsx,tsx}"],
    ignores: [
      "**/*.css",
      "**/enums/*",
      "**/prototypes/*",
    ],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    ignores: [
      "**/*.css",
      "**/enums/*",
      "**/prototypes/*",
    ],
    files: ["**/*.{jsx,tsx}"],
  })),
  {
    ...pluginReact.configs.flat.recommended,
    files: ["**/*.{jsx,tsx}"],
    ignores: [
      "**/*.css",
      "**/enums/*",
      "**/prototypes/*",
    ],
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    plugins: {
      import: pluginImport,
      "jsx-a11y": pluginA11y,
    },
    settings: {
      "import/resolver": {
        typescript: true,
        node: true,
      },
      "import/extensions": [".jsx", ".tsx"],
    },
  },
  {
    files: ["**/*.{jsx,tsx}"],
    ignores: [
      "**/*.css",
      "**/enums/*",
      "**/prototypes/*",
    ],
    extends: [configPrettier],
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      "prettier/prettier": "error",
      "jsx-quotes": ["error", "prefer-double"],
    },
  },
  {
    files: ["**/*.{jsx,tsx}"],
    ignores: [
      "**/*.css",
      "**/enums/*",
      "**/prototypes/*",
    ],
    rules: {
      "no-unused-vars": "off",
      "no-shadow": "off",
      "no-use-before-define": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/no-use-before-define": "error",
      "@typescript-eslint/no-explicit-any": "error",
      camelcase: ["error", { properties: "never" }],
      "no-param-reassign": [
        "error",
        { props: true, ignorePropertyModificationsFor: ["state", "e", "event"] },
      ],
      "prefer-const": "error",
      curly: ["error", "all"],
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-bitwise": "off",
      "react/destructuring-assignment": ["error", "always"],
      "react/jsx-pascal-case": ["error", { allowNamespace: true }],
      "react/jsx-fragments": ["error", "syntax"],
      "react/jsx-key": [
        "error",
        {
          checkFragmentShorthand: true,
          checkKeyMustBeforeSpread: true,
          warnOnDuplicates: true,
        },
      ],
      "react/function-component-definition": [
        "error",
        {
          namedComponents: "arrow-function",
        },
      ],
      "import/extensions": "off",
      "import/no-unresolved": "off",
      "import/prefer-default-export": "off",
      "react/jsx-filename-extension": ["warn", { extensions: [".ts", ".tsx"] }],
      "react/react-in-jsx-scope": "off",
      "react/jsx-one-expression-per-line": "off",
      "react/jsx-props-no-spreading": "off",
      "react/prop-types": "off",
      "jsx-a11y/label-has-associated-control": "off",
      "react/button-has-type": "off",
      "react/no-unknown-property": "off",
      quotes: ["error", "double"],
      indent: "off",
      "react/display-name": "off",
      "jsx-a11y/click-events-have-key-events": "error",
      "jsx-a11y/no-static-element-interactions": "error",
      "jsx-a11y/interactive-supports-focus": "error",
    },
  },
]);
