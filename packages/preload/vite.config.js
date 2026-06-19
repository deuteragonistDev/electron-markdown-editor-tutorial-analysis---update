const { join } = require('path');
const { builtinModules } = require('module');
const { readFileSync } = require('fs');

const PACKAGE_ROOT = __dirname;

// Lê o arquivo JSON de forma segura sem quebrar o Vite antigo
const configPath = join(__dirname, '../../electron-vendors.config.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));

/**
 * @see https://vitejs.dev
 */
module.exports = {
  root: PACKAGE_ROOT,
  resolve: {
    alias: {
      '/@/': join(PACKAGE_ROOT, 'src') + '/',
    },
  },
  build: {
    sourcemap: 'inline',
    target: `chrome${config.chrome}`, // Puxa a versão correta do Chrome para a Preload
    outDir: 'dist',
    assetsDir: '.',
    minify: process.env.MODE === 'development' ? false : 'terser',
    terserOptions: {
      ecma: 2020,
      compress: {
        passes: 2,
      },
      safari10: false,
    },
    lib: {
      entry: 'src/index.ts',
      formats: ['cjs'],
    },
    rollupOptions: {
      external: [
        'electron',
        ...builtinModules,
      ],
      output: {
        entryFileNames: '[name].cjs',
      },
    },
    emptyOutDir: true,
  },
};
