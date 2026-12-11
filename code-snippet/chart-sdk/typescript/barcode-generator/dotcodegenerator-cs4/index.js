var barcode = new ej.barcodegenerator.DotCodeGenerator({
    width: '300px',
    height: '180px',
    value: 'Inventory-12345',
    columns: 20,
});
barcode.appendTo('#element');
