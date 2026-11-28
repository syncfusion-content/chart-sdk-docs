import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { PDF417GeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
    <PDF417GeneratorComponent id="barcode" width="300px" height="120px" value="Syncfusion" errorCorrectionLevel="Level2" />,
    document.getElementById("barcode")
);
