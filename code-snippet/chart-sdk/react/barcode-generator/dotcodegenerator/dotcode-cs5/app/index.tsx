{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="350px"
      height="180px"
      value="(01)09506000134376(17)271231(10)LOT001(21)SN000001"
      enableGS1={true}
    />
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
