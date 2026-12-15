import { AccumulationChart, AccumulationDataLabel, PieSeries } from '@syncfusion/ej2-charts';
AccumulationChart.Inject(PieSeries, AccumulationDataLabel);
const data = [
    { x: 'Telecommunications', y: 26 },
    { x: 'Infrastructure Modernization', y: 22 },
    { x: 'Cybersecurity Operations', y: 18 },
    { x: 'Administration', y: 14 },
    { x: 'Internationalization Projects', y: 12 },
    { x: 'Research', y: 8 }
];
new AccumulationChart({ title: 'IT Department Budget Allocation', enableSmartLabels: true, legendSettings: { visible: false },
    series: [{ dataSource: data, xName: 'x', yName: 'y', radius: '65%', dataLabel: { visible: true, name: 'x', position: 'Outside', maxWidth: 70, textWrap: 'AnyWhere' } }]
}, '#element');
