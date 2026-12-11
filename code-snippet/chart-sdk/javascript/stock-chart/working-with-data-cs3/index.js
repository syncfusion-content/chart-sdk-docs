ej.charts.StockChart.Inject(
    ej.charts.DateTime,
    ej.charts.LineSeries,
    ej.charts.Tooltip,
    ej.charts.Crosshair,
    ej.charts.DataGrouping
);

var stockChart = null;

function generateData(pointCount) {
    var data = [];
    var startDate = new Date(2024, 0, 1, 10, 0, 0).getTime();

    for (var i = 0; i < pointCount; i++) {
        var trend = i * 0.02;
        var wave = Math.sin(i / 3) * 8;
        var shortWave = Math.cos(i / 2) * 4;
        var spike = 0;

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

function getChecked(id) {
    var el = document.getElementById(id);
    return el ? el.checked : false;
}

function getValue(id) {
    var el = document.getElementById(id);
    return el ? el.value : '';
}

function renderStockChart() {
    var pointCount = Number(getValue('dataCount')) || 720;
    var enabled = getChecked('dgEnabled');
    var forced = getChecked('dgForced');
    var groupAll = getChecked('dgGroupAll');
    var groupPixelWidth = Number(getValue('dgPixelWidth')) || 80;
    var approximation = getValue('dgApproximation') || 'Average';
    var unitValue = getValue('dgUnits') || 'thirtyMinutes';
    var anchor = getValue('dgAnchor') || 'Start';
    var firstAnchor = getValue('dgFirstAnchor') || null;
    var lastAnchor = getValue('dgLastAnchor') || null;

    var unitMap = {
        fiveMinutes: [{ intervalType: 'Minutes', intervals: [5] }],
        fifteenMinutes: [{ intervalType: 'Minutes', intervals: [15] }],
        thirtyMinutes: [{ intervalType: 'Minutes', intervals: [30] }],
        oneHour: [{ intervalType: 'Hours', intervals: [1] }]
    };

    if (stockChart) {
        stockChart.destroy();
    }

    stockChart = new ej.charts.StockChart({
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
                    approximation: approximation,
                    units: unitMap[unitValue],
                    anchor: anchor,
                    firstAnchor: firstAnchor,
                    lastAnchor: lastAnchor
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

var controlIds = [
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

controlIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
        el.addEventListener('change', renderStockChart);
    }
});

renderStockChart();
