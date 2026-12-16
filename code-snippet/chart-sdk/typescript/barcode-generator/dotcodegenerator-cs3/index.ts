import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '400px',
    height: '200px',
    value: 'Product Serialization',
});
barcode.appendTo('#element');
