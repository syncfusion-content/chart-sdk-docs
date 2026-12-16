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

let stockChart: StockChart | null = null;

function generateData(pointCount: number): StockData[] {
    const data: StockData[] = [];
    const startDate: number = new Date(2024, 0, 1, 10, 0, 0).getTime();

    for (let i = 0; i < pointCount; i++) {
        const trend = i * 0.02;
        const wave = Math.sin(i / 3) * 8;
        const shortWave = Math.cos(i / 2) * 4;
        let spike = 0;

        if (i % 11 === 0) {
            spike = 12;
        } else if (i % 7 === 0) {
            spike = -8;
        }

        data.push({
            x: new Date(startDate + i * 60 * 1000),
            close: Number((100 + trend + wave + shortWave + spike).toFixed(2))
        });
    }

    return data;
}

function getChecked(id: string): boolean {
    const el = document.getElementById(id) as HTMLInputElement | null;
    return el ? el.checked : false;
}

function getValue(id: string): string {
    const el = document.getElementById(id) as HTMLSelectElement | null;
    return el ? el.value : '';
}

function renderStockChart(): void {
    const pointCount = Number(getValue('dataCount')) || 720;
    const enabled = getChecked('dgEnabled');
    const forced = getChecked('dgForced');
    const groupAll = getChecked('dgGroupAll');
    const groupPixelWidth = Number(getValue('dgPixelWidth')) || 80;
    const approximation = getValue('dgApproximation') || 'Average';
    const unitValue = getValue('dgUnits') || 'thirtyMinutes';
    const anchor = getValue('dgAnchor') || 'Start';
    const firstAnchor = getValue('dgFirstAnchor') || null;
    const lastAnchor = getValue('dgLastAnchor') || null;

    const unitMap: { [key: string]: { intervalType: string; intervals: number[] }[] } = {
        fiveMinutes: [{ intervalType: 'Minutes', intervals: [5] }],
        fifteenMinutes: [{ intervalType: 'Minutes', intervals: [15] }],
        thirtyMinutes: [{ intervalType: 'Minutes', intervals: [30] }],
        oneHour: [{ intervalType: 'Hours', intervals: [1] }]
    };

    if (stockChart) {
        stockChart.destroy();
    }

    stockChart = new StockChart({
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
                dataSource: generateData(pointCount),
                xName: 'x',
                yName: 'close',
                type: 'Line',
                name: 'Price',
                width: 2,
                marker: { visible: true, width: 8, height: 8 },
                dataGrouping: {
                    enabled: enabled,
                    forced: forced,
                    groupAll: groupAll,
                    groupPixelWidth: groupPixelWidth,
                    approximation: approximation as any,
                    units: unitMap[unitValue] as any,
                    anchor: anchor as any,
                    firstAnchor: firstAnchor as any,
                    lastAnchor: lastAnchor as any
                }
            }
        ],
        title: 'Data Grouping - ' + pointCount + ' Raw Points',
        tooltip: {
            enable: true,
            shared: false,
            format: '${point.x} : <b>${point.y}</b>'
        },
        crosshair: {
            enable: true,
            lineType: 'Both'
        },
        enableSelector: false,
        enablePeriodSelector: false,
        chartArea: {
            border: { width: 0 }
        }
    });

    stockChart.appendTo('#element');
}

const controlIds = [
    'dataCount',
    'dgEnabled',
    'dgForced',
    'dgGroupAll',
    'dgPixelWidth',
    'dgApproximation',
    'dgUnits',
    'dgAnchor',
    'dgFirstAnchor',
    'dgLastAnchor'
];

controlIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('change', renderStockChart);
    }
});

renderStockChart();
