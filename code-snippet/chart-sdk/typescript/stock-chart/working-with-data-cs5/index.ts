import {
    StockChart,
    DateTime,
    LineSeries,
    Tooltip,
    Crosshair,
    DataGrouping
} from '@syncfusion/ej2-charts';

StockChart.Inject(
    DateTime,
    LineSeries,
    Tooltip,
    Crosshair,
    DataGrouping
);

interface StockData {
    x: Date;
    close: number;
}

function generateData(pointCount: number): StockData[] {
    const data: StockData[] = [];
    const startDate: number = new Date(2024, 0, 1, 10, 0, 0).getTime();

    for (let i = 0; i < pointCount; i++) {
        const trend = i * 0.05;
        const wave = Math.sin(i / 4) * 8;
        data.push({
            x: new Date(startDate + i * 60 * 1000),
            close: Number((100 + trend + wave).toFixed(2))
        });
    }

    return data;
}

const stockChart: StockChart = new StockChart({
    primaryXAxis: {
        valueType: 'DateTime',
        majorGridLines: { width: 0 }
    },
    primaryYAxis: {
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 }
    },
    series: [
        {
            dataSource: generateData(360),
            xName: 'x',
            yName: 'close',
            type: 'Line',
            name: 'Price',
            width: 2,
            marker: { visible: true, width: 6, height: 6 },
            dataGrouping: {
                enabled: true,
                groupAll: true,
                approximation: 'Average',
                units: [{ intervalType: 'Minutes', intervals: [30] }]
            }
        }
    ],
    title: 'Group All Data Points (360 Raw Points)',
    tooltip: {
        enable: true,
        shared: false,
        format: '${point.x} : <b>${point.y}</b>'
    },
    crosshair: {
        enable: true,
        lineType: 'Both'
    },
    enableSelector: true,
    enablePeriodSelector: true,
    chartArea: {
        border: { width: 0 }
    }
});

stockChart.appendTo('#element');
