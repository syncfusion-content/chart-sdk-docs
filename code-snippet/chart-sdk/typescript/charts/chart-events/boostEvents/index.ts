import { Chart, LineSeries, Boost, IBoostStateChangedEventArgs, IBoostFallbackEventArgs } from '@syncfusion/ej2-charts';

Chart.Inject(LineSeries, Boost);

let data: { x: number; y: number }[] = [];
for (let i = 0; i < 100000; i++) {
    data.push({ x: i, y: Math.sin(i * 0.01) * 50 + 50 });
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
        dataSource: data,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    }],
    boostStateChanged: (args: IBoostStateChangedEventArgs): void => {
        console.log('Boost state changed:', args.isBoosted, args.reason);
    },
    boostFallback: (args: IBoostFallbackEventArgs): void => {
        console.warn('Boost fallback:', args.reason, args.message);
    },
    loaded: (): void => {
        let renderTime: string = (performance.now() - startTime).toFixed(2);
        let timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    }
}, '#element');
