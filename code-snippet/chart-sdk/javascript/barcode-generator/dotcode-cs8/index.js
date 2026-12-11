var barcode = new ej.barcodegenerator.DotCodeGenerator({
    width: '300px',
    height: '150px',
    value: '',
    invalid: function (args) {
        document.getElementById('error').textContent = args.message;
    }
});
barcode.appendTo('#element');
