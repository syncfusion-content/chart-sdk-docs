import * as React from "react";
import * as ReactDOM from "react-dom";
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, Category, Legend, Tooltip } from '@syncfusion/ej2-react-charts';
function App() {
    const data = [
        { month: 'Jan', sales: 20 },
        { month: 'Feb', sales: 35 },
        { month: 'Mar', sales: 90 },
        { month: 'Apr', sales: 110 },
        { month: 'May', sales: 130 },
        { month: 'Jun', sales: 145 }
    ];
    const primaryxAxis = { valueType: 'Category', title: 'Month' };
    const primaryyAxis = {
        title: 'Sales',
        minimum: 0,
        maximum: 150,
        interval: 20,
        breaks: [
            {
                enable: true,
                start: 40,
                end: 80,
                gap: 12,
                lineType: 'Wave',
                fill: '#FCE7F3',
                opacity: 0.9,
                border: {
                    color: '#FF4081',
                    width: 2
                }
            }
        ]
    };
    return <ChartComponent id='charts' primaryXAxis={primaryxAxis} primaryYAxis={primaryyAxis} title='Axis Break Appearance Customization' legendSettings={{ visible: false }} tooltip={{ enable: true }}>
      <Inject services={[ColumnSeries, Category, Legend, Tooltip]}/>
      <SeriesCollectionDirective>
        <SeriesDirective dataSource={data} xName='month' yName='sales' name='Sales' type='Column' fill='#4F46E5'>
        </SeriesDirective>
      </SeriesCollectionDirective>
    </ChartComponent>;
}
;
export default App;
ReactDOM.render(<App />, document.getElementById("charts"));
