import { Chart, LineSeries, Boost } from '@syncfusion/ej2-charts';

Chart.Inject(LineSeries, Boost);

let data: { x: number; y: number }[] = [];
for (let i = 0; i < 100000; i++) {
    data.push({ x: i, y: Math.sin(i * 0.01) * 50 + 50 });
}

let startTime: number = performance.now();

let chart: Chart = new Chart({
    boostSettings: {
        enable: true,
        seriesThreshold: 50,
        useGPUTranslation: true,
        chunkSize: 3000,
        pixelRatio: 1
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
        type: 'Line',
        boostThreshold: 5000
    }],
    loaded: (): void => {
        let renderTime: string = (performance.now() - startTime).toFixed(2);
        let timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
