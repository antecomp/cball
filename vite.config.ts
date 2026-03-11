import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
    base: './',
    // build: {
    //     minify: false
    // },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src')
        }
    },
    build: {
        sourcemap: false
    }
})