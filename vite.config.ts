import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
    base: './',
    // build: {
    //     minify: false
    // },
    build: {
        rollupOptions: {
            output: {
                banner: `/*
                Created by omni.vi March 2026 for the "Tales of Agora Road Demo Disc" Game Jam.
                https://forum.agoraroad.com/index.php?threads/game-jam-tales-of-agora-road-demo-disc.8697/

                Bundled with vite. Original Source Code @ 
                */`
            }
        }
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src')
        }
    }
})