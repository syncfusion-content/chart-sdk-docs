import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '300px',
    height: '180px',
    value: 'Inventory-12345',
    columns: 20,
});
barcode.appendTo('#element');
