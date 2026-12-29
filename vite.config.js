import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Le SDK Firebase (auth + Firestore) pèse ~560 ko à lui seul, isolé dans son propre fichier.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Firebase et React dans des fichiers à part : meilleur cache navigateur entre deux déploiements.
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) return 'firebase';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: false,
  },
});
