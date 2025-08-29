import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  
  // Resolve .jsx and .js extensions
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  
  // Optimize dependencies
  optimizeDeps: {
    exclude: [
      'lucide-react',
      '@supabase/realtime-js' // Exclude Supabase sub-dependency from pre-bundling
    ],
  },
  
  // Build configuration
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          vendor: ['lucide-react', 'framer-motion', 'react-hot-toast'],
        },
      },
    },
  },
  
  // Server configuration
  server: {
    port: 3000,
    open: true,
    cors: true,
  },
  
  // Environment variables
  define: {
    'process.env': {}
  },
  
  // CSS configuration
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
});
