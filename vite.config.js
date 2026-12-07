import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3003,
    watch: {
      // Poll instead of inotify. The system-wide inotify instance limit
      // (fs.inotify.max_user_instances) is easily exhausted by other apps,
      // which makes Vite crash with EMFILE. Polling avoids inotify entirely.
      usePolling: true,
      interval: 300,
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
