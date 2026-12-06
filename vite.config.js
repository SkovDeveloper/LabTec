import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                catalog: resolve(__dirname, 'source/catalog/catalog.template.html'),
                location: resolve(__dirname, 'source/location/location.template.html'),
                sampleGuidelines: resolve(__dirname, 'source/sampleGuidelines/sampleGuidelines.template.html'),
                sampleLogistics: resolve(__dirname, 'source/sampleLogistics/sampleLogistics.template.html')
            }
        }
    }
})