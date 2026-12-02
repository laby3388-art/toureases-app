import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-ignore: Ignore missing type declarations for plugin-react
export default defineConfig({ plugins: [react()] });
