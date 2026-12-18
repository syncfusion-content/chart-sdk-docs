{% raw %}
import * as React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, PieSeries, AccumulationDataLabel, AccumulationDataLabelSettingsModel } from '@syncfusion/ej2-react-charts';
const data = [
    { x: 'Consumer Electronics and Accessories', y: 30 },
    { x: 'Fashion, Apparel and Footwear', y: 25 },
    { x: 'Home, Kitchen and Furniture', y: 20 },
    { x: 'Health and Personal Care', y: 15 },
    { x: 'Books and Stationery', y: 10 }
];
function App() {
    const dataLabel: AccumulationDataLabelSettingsModel = { visible: true, name: 'x', position: 'Inside', textWrap: 'Normal', textOverflow: 'Ellipsis' };
    return <AccumulationChartComponent id='charts' title='Online Store Sales by Category' enableSmartLabels={true} legendSettings={{ visible: false }}>
        <Inject services={[PieSeries, AccumulationDataLabel]} />
        <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective dataSource={data} xName='x' yName='y' innerRadius='40%' dataLabel={dataLabel} />
        </AccumulationSeriesCollectionDirective>
    </AccumulationChartComponent>;
}
export default App;
{% endraw %}
