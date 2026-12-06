import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// When the FastAPI backend is ready, uncomment the proxy so /api calls reach it in dev.
export default defineConfig({
  plugins: [react()],
  // server: { proxy: { '/api': 'http://localhost:8000', '/files': 'http://localhost:8000' } },
});
