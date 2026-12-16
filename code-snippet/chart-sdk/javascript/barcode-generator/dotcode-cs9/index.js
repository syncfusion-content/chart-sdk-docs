var barcode = new ej.barcodegenerator.DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: 'Syncfusion'
});
barcode.appendTo('#element');

document.getElementById('export').addEventListener('click', function () {
    barcode.exportImage('dotcode', 'PNG');

    barcode.exportAsBase64Image('PNG').then(function (imageData) {
        console.log(imageData);
    });
});
