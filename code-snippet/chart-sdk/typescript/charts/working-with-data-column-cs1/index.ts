import { Chart, LineSeries, Boost } from '@syncfusion/ej2-charts';

Chart.Inject(LineSeries, Boost);

let count: number = 100000;
let x: Float64Array = new Float64Array(count);
let y: Float64Array = new Float64Array(count);

for (let i = 0; i < count; i++) {
    x[i] = i;
    y[i] = Math.sin(i * 0.01) * 50 + 50;
}

let startTime: number = performance.now();

let chart: Chart = new Chart({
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
    loaded: (): void => {
        let renderTime: string = (performance.now() - startTime).toFixed(2);
        let timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
