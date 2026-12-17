{% raw %}
import * as React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, PieSeries, AccumulationDataLabel, AccumulationDataLabelSettingsModel } from '@syncfusion/ej2-react-charts';
const data = [
    { x: 'Telecommunications', y: 26 },
    { x: 'Infrastructure Modernization', y: 22 },
    { x: 'Cybersecurity Operations', y: 18 },
    { x: 'Administration', y: 14 },
    { x: 'Internationalization Projects', y: 12 },
    { x: 'Research', y: 8 }
];
function App() {
    const dataLabel: AccumulationDataLabelSettingsModel = { visible: true, name: 'x', position: 'Outside', maxWidth: 70, textWrap: 'AnyWhere' };
    return <AccumulationChartComponent id='charts' title='IT Department Budget Allocation' enableSmartLabels={true} legendSettings={{ visible: false }}>
        <Inject services={[PieSeries, AccumulationDataLabel]} />
        <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective dataSource={data} xName='x' yName='y' radius='65%' dataLabel={dataLabel} />
        </AccumulationSeriesCollectionDirective>
    </AccumulationChartComponent>;
}
export default App;
{% endraw %}
