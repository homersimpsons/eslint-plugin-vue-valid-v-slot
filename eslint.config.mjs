import { defineConfig } from "eslint/config";

import vue from 'eslint-plugin-vue'

export default defineConfig([{
  files: ["**/*.js", "**/*.vue"],
  plugins: { vue },
  extends: [
    ...vue.configs['flat/recommended'],
  ],
  languageOptions: {
    sourceType: 'module',
  },
}])
