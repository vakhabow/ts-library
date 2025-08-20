import { defineConfig } from "vite";
import path from 'path';

export default defineConfig({
    test: {
    },
    build: {
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'tinyFp',
            formats: ['es', 'cjs'],
            fileName: (format) => `tiny-fp.${format}.js`
        },
        rollupOptions: {
            external: []
        }
    }
})