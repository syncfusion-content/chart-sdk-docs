import { Chart, ColumnSeries, Category, Tooltip } from '@syncfusion/ej2-charts';
Chart.Inject(ColumnSeries, Category, Tooltip);
let chartData: Object[] = [
      { month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 },
      { month: 'Mar', sales: 38 }, { month: 'Apr', sales: 32 },
      { month: 'May', sales: 40 }, { month: 'Jun', sales: 32 },
      { month: 'Jul', sales: 35 }, { month: 'Aug', sales: 36 },
      { month: undefined, sales: 38 }, { month: 'Oct', sales: 30 },
      { month: 'Nov', sales: 25 }, { month: 'Dec', sales: 32 }
];
let chart: Chart = new Chart({
    title: 'Monthly Sales',
    tooltip: { enable: true },
    primaryXAxis: {
        valueType: 'Category'
    },
    series: [{
        dataSource: chartData,
        xName: 'month',
        yName: 'sales',
        name: 'Sales',
        type: 'Column',
        emptyPointSettings: {
            xValueMode: 'Show',
            xValueText: 'Unknown'
        }
    }]
}, '#element');
