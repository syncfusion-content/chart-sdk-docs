import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: '',
    invalid: (args: any): void => {
        document.getElementById('error').textContent = args.message;
    }
});
barcode.appendTo('#element');
