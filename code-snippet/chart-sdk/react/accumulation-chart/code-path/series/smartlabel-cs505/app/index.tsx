{% raw %}
import * as React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, PieSeries, AccumulationDataLabel, AccumulationDataLabelSettingsModel } from '@syncfusion/ej2-react-charts';
const data = [
    { x: 'Search Engine Ads', y: 30 },
    { x: 'Social Media', y: 24 },
    { x: 'Email Campaigns', y: 16 },
    { x: 'Affiliate Partners', y: 12 },
    { x: 'Events', y: 8 },
    { x: 'Print Media', y: 6 },
    { x: 'Podcasts', y: 4 }
];
function App() {
    const dataLabel: AccumulationDataLabelSettingsModel = { visible: true, name: 'x', position: 'Outside', connectorStyle: { type: 'Line', color: '#5c5c5c', width: 1.5, length: '30px', dashArray: '4,2' } };
    return <AccumulationChartComponent id='charts' title='Website Traffic by Marketing Channel' enableSmartLabels={true} legendSettings={{ visible: false }}>
        <Inject services={[PieSeries, AccumulationDataLabel]} />
        <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective dataSource={data} xName='x' yName='y' radius='70%' dataLabel={dataLabel} />
        </AccumulationSeriesCollectionDirective>
    </AccumulationChartComponent>;
}
export default App;
{% endraw %}
