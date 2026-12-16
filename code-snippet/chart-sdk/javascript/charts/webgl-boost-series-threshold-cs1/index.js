ej.charts.Chart.Inject(ej.charts.LineSeries, ej.charts.Boost);

var seriesCollection = [];
for (var s = 0; s < 4; s++) {
    var data = [];
    for (var i = 0; i < 100; i++) {
        data.push({ x: i, y: Math.random() * 100 });
    }
    seriesCollection.push({
        dataSource: data,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    });
}

var startTime = performance.now();

var chart = new ej.charts.Chart({
    boostSettings: {
        enable: true,
        seriesThreshold: 3
    },
    primaryXAxis: {
        valueType: 'Double'
    },
    primaryYAxis: {
        valueType: 'Double'
    },
    series: seriesCollection,
    loaded: function () {
        var renderTime = (performance.now() - startTime).toFixed(2);
        var timeElement = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 400 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
