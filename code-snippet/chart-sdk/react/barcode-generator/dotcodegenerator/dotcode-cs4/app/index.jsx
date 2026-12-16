{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="300px"
      height="180px"
      value="Inventory-12345"
      columns={20}
    />
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
