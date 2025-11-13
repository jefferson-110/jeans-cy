import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    host: true, // Esto hace que el servidor escuche en 0.0.0.0 (todas las IPs)
    port: 5173
    /**hmr: {
     // Ngrok domain
      host: 'd7c51ae7d611.ngrok-free.app',
      clientPort: 5173, 
      protocol: 'wss', // Usa 'wss' (WebSocket Secure) para HTTPS
    }*/
  },
  build: {
    // Minificación optimizada (esbuild es más rápido que terser)
    minify: 'esbuild',
    // Si necesitas eliminar console.log, puedes usar un plugin o cambiar a terser
    // minify: 'terser',
    // terserOptions: {
    //   compress: {
    //     drop_console: true,
    //     drop_debugger: true
    //   }
    // },
    // Code splitting optimizado
    rollupOptions: {
      output: {
        // Separar chunks manualmente para mejor caching
        manualChunks: {
          // Vendor chunk con las dependencias principales
          'vendor-vue': ['vue', 'vue-router'],
          'vendor-pinia': ['pinia'],
          // Chunks para componentes si el proyecto crece
        },
        // Nombres de archivos optimizados
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (!assetInfo.name) {
            return `assets/[name]-[hash][extname]`
          }
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`
          }
          if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`
          }
          return `assets/[ext]/[name]-[hash][extname]`
        }
      }
    },
    // Optimizaciones de assets
    assetsInlineLimit: 4096, // Inline assets menores a 4kb
    // Tamaño de advertencia para chunks grandes
    chunkSizeWarningLimit: 1000,
    // Sourcemaps solo en desarrollo (opcional: cambiar a false para producción)
    sourcemap: false,
    // Optimización de CSS
    cssCodeSplit: true,
    // Reporte de tamaño del bundle
    reportCompressedSize: true,
    // Optimización de target
    target: 'es2015',
    // Optimización de módulos
    modulePreload: {
      polyfill: true
    }
  },
  // Optimizaciones de dependencias
  optimizeDeps: {
    include: ['vue', 'vue-router', 'pinia']
  }
})
