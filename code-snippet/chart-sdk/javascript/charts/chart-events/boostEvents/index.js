ej.charts.Chart.Inject(ej.charts.LineSeries, ej.charts.Boost);

var data = [];
for (var i = 0; i < 100000; i++) {
    data.push({ x: i, y: Math.random() * 100 });
}

var startTime = performance.now();

var chart = new ej.charts.Chart({
    boostSettings: {
        enable: true
    },
    primaryXAxis: {
        valueType: 'Double'
    },
    primaryYAxis: {
        valueType: 'Double'
    },
    series: [{
        dataSource: data,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    }],
    boostStateChanged: function (args) {
        console.log('Boost state changed:', args.isBoosted, args.reason);
    },
    boostFallback: function (args) {
        console.warn('Boost fallback:', args.reason, args.message);
    },
    loaded: function () {
        var renderTime = (performance.now() - startTime).toFixed(2);
        var timeElement = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
