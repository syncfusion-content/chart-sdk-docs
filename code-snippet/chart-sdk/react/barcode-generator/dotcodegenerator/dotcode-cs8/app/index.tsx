{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { DotCodeGeneratorComponent } from '@syncfusion/ej2-react-barcode-generator';

ReactDOM.render(
  <div>
    <DotCodeGeneratorComponent
      width="300px"
      height="150px"
      value=""
      invalid={(args: any) => { const error = document.getElementById("error"); if (error) error.textContent = args.message; }}
    />
    <p id="error" role="alert"></p>
  </div>,
  document.getElementById("barcode")
);
{% endraw %}
