{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="400px"
      height="200px"
      value="Product Serialization"
    />
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
