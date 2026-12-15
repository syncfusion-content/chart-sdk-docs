import { AccumulationChart, AccumulationDataLabel, PieSeries } from '@syncfusion/ej2-charts';
AccumulationChart.Inject(PieSeries, AccumulationDataLabel);
const data = [
    { x: 'Consumer Electronics and Accessories', y: 30 },
    { x: 'Fashion, Apparel and Footwear', y: 25 },
    { x: 'Home, Kitchen and Furniture', y: 20 },
    { x: 'Health and Personal Care', y: 15 },
    { x: 'Books and Stationery', y: 10 }
];
new AccumulationChart({ title: 'Online Store Sales by Category', enableSmartLabels: true, legendSettings: { visible: false },
    series: [{ dataSource: data, xName: 'x', yName: 'y', innerRadius: '40%', dataLabel: { visible: true, name: 'x', position: 'Inside', textWrap: 'Normal', textOverflow: 'Ellipsis' } }]
}, '#element');
