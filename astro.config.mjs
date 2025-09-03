/*
    -------------------------------------------------------------------------
    ----------  dev-talles.antonydev.tech/  ---------------------------------
    ----------  /astro-framework-sitios-web-orientados-contenido/  ----------
    ----------  /01-foundation/  --------------------------------------------
    ----------  /astro.config.mjs  ------------------------------------------
    -------------------------------------------------------------------------
*/


// @ts-check
import { defineConfig } from 'astro/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({

    //base: '/astro-framework-sitios-web-orientados-contenido/01-foundation/'
    base: '',

    vite: {
        resolve: {
            alias: {
                '@assets': path.resolve(__dirname, 'src/assets'),
                '@src': path.resolve(__dirname, 'src'),
                '@components': path.resolve(__dirname, 'src/components'),
                '@layouts': path.resolve(__dirname, 'src/layouts'),
                '@styles': path.resolve(__dirname, 'src/styles'),
            },
        },
    },

});
