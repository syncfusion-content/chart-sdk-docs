import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcode: DotCodeGenerator = new DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: 'Syncfusion'
});
barcode.appendTo('#element');

document.getElementById('export').addEventListener('click', function () {
    barcode.exportImage('dotcode', 'PNG');

    barcode.exportAsBase64Image('PNG').then(function (imageData: string) {
        console.log(imageData);
    });
});
