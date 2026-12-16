import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '350px',
    height: '180px',
    value: 'LOT001',
    displayText: {
        text: 'Product Lot',
        visibility: true,
        position: 'Bottom',
        alignment: 'Center'
    },
    margin: {
        left: 10,
        right: 10,
        top: 10,
        bottom: 10
    }
});
barcode.appendTo('#element');
