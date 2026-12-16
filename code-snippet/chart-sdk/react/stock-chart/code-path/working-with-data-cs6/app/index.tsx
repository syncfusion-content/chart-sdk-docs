{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { useMemo } from "react";
import { StockChartComponent, Inject, DateTime, Tooltip, Crosshair, LineSeries, DataGrouping } from '@syncfusion/ej2-react-charts';
import { generateData, StockData } from './datasource';

const POINT_COUNT = 12;

function App() {
    const data: StockData[] = useMemo(() => generateData(POINT_COUNT), []);

    const series: any[] = [
        {
            dataSource: data,
            xName: 'x',
            yName: 'close',
            type: 'Line',
            name: 'Price',
            width: 2,
            marker: { visible: true, width: 8, height: 8 },
            dataGrouping: {
                enabled: true,
                forced: true,
                groupAll: false,
                approximation: 'Average',
                units: [{ intervalType: 'Minutes', intervals: [5] }]
            }
        }
    ];

    return (
        <StockChartComponent id='stockchart'
            series={series}
            primaryXAxis={{
                valueType: 'DateTime',
                majorGridLines: { width: 0 }
            }}
            primaryYAxis={{
                lineStyle: { width: 0 },
                majorTickLines: { width: 0 }
            }}
            title={'Forced Data Grouping - 12 Raw Points'}
            tooltip={{ enable: true, shared: false, format: '${point.x} : <b>${point.y}</b>' }}
            crosshair={{ enable: true, lineType: 'Both' }}
            enableSelector={false}
            enablePeriodSelector={false}
            chartArea={{ border: { width: 0 } }}
            height='400px'>
            <Inject services={[DateTime, Tooltip, Crosshair, LineSeries, DataGrouping]} />
        </StockChartComponent>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById("charts"));
{% endraw %}
