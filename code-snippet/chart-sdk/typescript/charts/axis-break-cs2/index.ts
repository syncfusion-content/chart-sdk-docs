import { Chart, ColumnSeries, Category, Legend, Tooltip } from '@syncfusion/ej2-charts';

Chart.Inject(ColumnSeries, Category, Legend, Tooltip);

let chart: Chart = new Chart({
    primaryXAxis: {
        valueType: 'Category',
        title: 'Month'
    },
    primaryYAxis: {
        title: 'Sales',
        minimum: 0,
        maximum: 150,
        interval: 20,
        breaks: [
            {
                enable: true,
                start: 40,
                end: 80,
                gap: 10,
                lineType: 'ZigZag',
                amplitude: 6,
                frequency: 12
            }
        ]
    },
    series: [
        {
            type: 'Column',
            dataSource: [
                { month: 'Jan', sales: 20 },
                { month: 'Feb', sales: 35 },
                { month: 'Mar', sales: 90 },
                { month: 'Apr', sales: 110 },
                { month: 'May', sales: 130 },
                { month: 'Jun', sales: 145 }
            ],
            xName: 'month',
            yName: 'sales',
            name: 'Sales',
            fill: '#4F46E5'
        }
    ],
    title: 'Axis Break Line Types',
    legendSettings: { visible: false },
    tooltip: { enable: true }
});

chart.appendTo('#element');
