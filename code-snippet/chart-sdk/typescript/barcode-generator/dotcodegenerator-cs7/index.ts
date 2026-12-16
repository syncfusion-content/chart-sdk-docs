import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: 'Syncfusion',
    mode: 'Canvas',
});
barcode.appendTo('#element');
