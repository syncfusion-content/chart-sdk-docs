{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

const barcodeRef = React.createRef();
ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="300px"
      height="150px"
      value="Syncfusion"
      ref={barcodeRef}
    />
    <button type="button" onClick={() => barcodeRef.current.exportImage("dotcode", "PNG")}>Download DotCode</button>
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
