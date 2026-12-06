import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                Main: resolve(__dirname, 'index.html'),
                catalog: resolve(__dirname, 'Source/catalog/catalog.Template.html'),
                Location: resolve(__dirname, 'Source/Location/Location.Template.html'),
                SampleGuidelines: resolve(__dirname, 'Source/sampleGuidelines/sampleGuidelines.template.html'),
                SampleLogistics: resolve(__dirname, 'Source/sampleLogistics/sampleLogistics.template.html'),
                Tecnology: resolve(__dirname, 'Source/Tecnology/Tecnology.Template.html')
            }
        }
    }
})