import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
// 번들링에 필요한 세부 사항들을 여기서 조정할 수 있다.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
