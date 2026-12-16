import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '350px',
    height: '180px',
    value: '(01)09506000134376(17)271231(10)LOT001(21)SN000001',
    enableGS1: true,
});
barcode.appendTo('#element');
