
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

var stockChart = new ej.charts.StockChart({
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
            dataSource: generateData(12),
            xName: 'x',
            yName: 'close',
            type: 'Line',
            name: 'Price',
            width: 2,
            marker: { visible: true, width: 8, height: 8 },
            dataGrouping: {
                enabled: true,
                forced: true,
                approximation: 'Average',
                units: [{ intervalType: 'Minutes', intervals: [5] }]
            }
        }
    ],
    title: 'Forced Data Grouping - 12 Raw Points',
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
