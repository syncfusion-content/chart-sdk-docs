{% raw %}

import * as React from "react";
import * as ReactDOM from "react-dom";
import { AxisModel, Category, ChartComponent, ColumnSeries, Tooltip, EmptyPointSettingsModel,
Inject, SeriesCollectionDirective, SeriesDirective } from '@syncfusion/ej2-react-charts';
import { data } from './datasource';

function App() {

  const primaryxAxis: AxisModel = { valueType: 'Category' };
  const emptyPointSettings: EmptyPointSettingsModel = { xValueMode: 'Show', xValueText: 'Unknown' };

  return <ChartComponent id='charts' primaryXAxis={primaryxAxis} title='Monthly Sales' tooltip={{ enable: true }}>
      <Inject services={[ColumnSeries, Category, Tooltip]} />
      <SeriesCollectionDirective>
        <SeriesDirective dataSource={data} xName='month' type='Column' yName='sales' name='Sales' emptyPointSettings={emptyPointSettings} />
      </SeriesCollectionDirective>
    </ChartComponent>

};
export default App;
ReactDOM.render(<App />, document.getElementById("charts"));

{% endraw %}
