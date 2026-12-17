{% raw %}
import * as React from 'react';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, PieSeries, AccumulationDataLabel, AccumulationDataLabelSettingsModel } from '@syncfusion/ej2-react-charts';
const data = [
    { x: 'Housing, Rent and Home Maintenance', y: 32 },
    { x: 'Food, Groceries and Dining Out', y: 18 },
    { x: 'Transportation and Fuel', y: 14 },
    { x: 'Healthcare and Insurance Premiums', y: 11 },
    { x: 'Education', y: 9 },
    { x: 'Entertainment and Streaming Services', y: 8 },
    { x: 'Savings', y: 8 }
];
function App() {
    const dataLabel: AccumulationDataLabelSettingsModel = { visible: true, name: 'x', position: 'Outside', maxWidth: 90, textWrap: 'Normal', textOverflow: 'Clip' };
    return <AccumulationChartComponent id='charts' title='Monthly Household Expenses' enableSmartLabels={true} legendSettings={{ visible: false }}>
        <Inject services={[PieSeries, AccumulationDataLabel]} />
        <AccumulationSeriesCollectionDirective>
            <AccumulationSeriesDirective dataSource={data} xName='x' yName='y' radius='65%' dataLabel={dataLabel} />
        </AccumulationSeriesCollectionDirective>
    </AccumulationChartComponent>;
}
export default App;
{% endraw %}
