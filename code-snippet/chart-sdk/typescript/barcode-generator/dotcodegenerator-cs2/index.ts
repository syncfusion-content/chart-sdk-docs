import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: 'Syncfusion',
    foreColor: '#1f2937',
    backgroundColor: '#f3f4f6',
});
barcode.appendTo('#element');
