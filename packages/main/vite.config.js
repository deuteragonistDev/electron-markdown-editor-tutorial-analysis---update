const { join } = require('path');
const { builtinModules } = require('module');
const { readFileSync } = require('fs');

// No CommonJS o __dirname existe nativamente
const PACKAGE_ROOT = __dirname;

// Lê o arquivo JSON usando caminhos tradicionais do Node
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
    target: `node${config.node}`,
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
        'electron-devtools-installer',
        ...builtinModules,
      ],
      output: {
        entryFileNames: '[name].cjs',
      },
    },
    emptyOutDir: true,
  },
};
