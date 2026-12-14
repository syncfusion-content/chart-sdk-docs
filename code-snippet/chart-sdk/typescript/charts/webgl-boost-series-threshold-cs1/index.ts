import { Chart, LineSeries, Boost, SeriesModel } from '@syncfusion/ej2-charts';

Chart.Inject(LineSeries, Boost);

let seriesCollection: SeriesModel[] = [];
for (let s = 0; s < 4; s++) {
    let data: { x: number; y: number }[] = [];
    for (let i = 0; i < 100; i++) {
        data.push({ x: i, y: Math.random() * 100 });
    }
    seriesCollection.push({
        dataSource: data,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    });
}

let startTime: number = performance.now();

let chart: Chart = new Chart({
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
    loaded: (): void => {
        let renderTime: string = (performance.now() - startTime).toFixed(2);
        let timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 400 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
