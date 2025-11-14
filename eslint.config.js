import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import prettierPlugin from 'eslint-plugin-prettier'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfig([
  // 忽略檔案
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  // JS + Vue baseline
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  // Prettier（Flat Config 版本）
  skipFormatting,

  {
    files: ['**/*.{js,mjs,jsx,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ElMessage: 'readonly',
        ElMessageBox: 'readonly',
        ElLoading: 'readonly'
      }
    },
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      'prettier/prettier': ['error', { endOfLine: 'auto' }]
    }
  }
])
