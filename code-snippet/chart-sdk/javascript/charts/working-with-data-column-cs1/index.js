ej.charts.Chart.Inject(ej.charts.LineSeries, ej.charts.Boost);

var count = 100000;
var x = new Float64Array(count);
var y = new Float64Array(count);

for (var i = 0; i < count; i++) {
    x[i] = i;
    y[i] = Math.random() * 100;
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
        dataSource: { x: x, y: y },
        xName: 'x',
        yName: 'y',
        type: 'Line'
    }],
    loaded: function () {
        var renderTime = (performance.now() - startTime).toFixed(2);
        var timeElement = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
