System.config({
    transpiler: 'typescript',
    typescriptOptions: {
        compilerOptions: {
            target: 'umd',
            module: 'commonjs',
            moduleResolution: 'node',
            emitDecoratorMetadata: true,
            experimentalDecorators: true
        }
    },
    paths: {
        'syncfusion:': 'https://cdn.syncfusion.com/ej2/35.2.12/'
    },
    map: {
        main: 'index.ts',
        typescript: 'https://unpkg.com/typescript@2.2.2/lib/typescript.js',
        '@syncfusion/ej2-base': 'syncfusion:ej2-base/dist/ej2-base.umd.min.js',
        '@syncfusion/ej2-data': 'syncfusion:ej2-data/dist/ej2-data.umd.min.js',
        '@syncfusion/ej2-barcode-generator': 'syncfusion:ej2-barcode-generator/dist/ej2-barcode-generator.umd.min.js'
    }
});

System.import('index.ts').catch(console.error.bind(console));
