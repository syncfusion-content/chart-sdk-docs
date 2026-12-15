import { AccumulationChart, AccumulationDataLabel, PieSeries } from '@syncfusion/ej2-charts';
AccumulationChart.Inject(PieSeries, AccumulationDataLabel);
const data = [
    { x: 'Search Engine Ads', y: 30 },
    { x: 'Social Media', y: 24 },
    { x: 'Email Campaigns', y: 16 },
    { x: 'Affiliate Partners', y: 12 },
    { x: 'Events', y: 8 },
    { x: 'Print Media', y: 6 },
    { x: 'Podcasts', y: 4 }
];
new AccumulationChart({ title: 'Website Traffic by Marketing Channel', enableSmartLabels: true, legendSettings: { visible: false },
    series: [{ dataSource: data, xName: 'x', yName: 'y', radius: '70%', dataLabel: { visible: true, name: 'x', position: 'Outside', connectorStyle: { type: 'Line', color: '#5c5c5c', width: 1.5, length: '30px', dashArray: '4,2' } } }]
}, '#element');
