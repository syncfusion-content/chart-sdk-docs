{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="350px"
      height="180px"
      value="LOT001"
      displayText={{ text: "Product Lot", visibility: true, position: "Bottom", alignment: "Center" }}
      margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
    />
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
