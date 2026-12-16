{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="300px"
      height="150px"
      value="Syncfusion"
      foreColor="#1f2937"
      backgroundColor="#f3f4f6"
    />
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
