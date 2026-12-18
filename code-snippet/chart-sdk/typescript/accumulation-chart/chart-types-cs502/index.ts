import { AccumulationChart, AccumulationDataLabel, PieSeries } from '@syncfusion/ej2-charts';
AccumulationChart.Inject(PieSeries, AccumulationDataLabel);
const data = [
    { x: 'Housing, Rent and Home Maintenance', y: 32 },
    { x: 'Food, Groceries and Dining Out', y: 18 },
    { x: 'Transportation and Fuel', y: 14 },
    { x: 'Healthcare and Insurance Premiums', y: 11 },
    { x: 'Education', y: 9 },
    { x: 'Entertainment and Streaming Services', y: 8 },
    { x: 'Savings', y: 8 }
];
new AccumulationChart({ title: 'Monthly Household Expenses', enableSmartLabels: true, legendSettings: { visible: false },
    series: [{ dataSource: data, xName: 'x', yName: 'y', radius: '65%', dataLabel: { visible: true, name: 'x', position: 'Outside', maxWidth: 90, textWrap: 'Normal', textOverflow: 'Clip' } }]
}, '#element');
