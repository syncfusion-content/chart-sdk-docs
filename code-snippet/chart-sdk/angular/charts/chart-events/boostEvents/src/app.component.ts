import { ChartModule, LineSeriesService, BoostService, IBoostStateChangedEventArgs, IBoostFallbackEventArgs } from '@syncfusion/ej2-angular-charts';
import { Component } from '@angular/core';

@Component({
    imports: [ChartModule],
    providers: [LineSeriesService, BoostService],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-chart id="chart-container" [primaryXAxis]='primaryXAxis' [primaryYAxis]='primaryYAxis' [boostSettings]='boostSettings' (boostStateChanged)='boostStateChanged($event)' (boostFallback)='boostFallback($event)' (loaded)='loaded()'>
        <e-series-collection>
            <e-series [dataSource]='chartData' type='Line' xName='x' yName='y'></e-series>
        </e-series-collection>
    </ejs-chart>
    <div id="render-time">{{ renderTimeText }}</div>`
})
export class AppComponent {
    public primaryXAxis: Object = { valueType: 'Double' };
    public primaryYAxis: Object = { valueType: 'Double' };
    public boostSettings: Object = {
        enable: true
    };
    public chartData: { x: number; y: number }[] = [];
    public renderTimeText: string = '';
    private startTime: number = 0;

    constructor() {
        for (let i = 0; i < 100000; i++) {
            this.chartData.push({ x: i, y: Math.random() * 100 });
        }
        this.startTime = performance.now();
    }

    public boostStateChanged(args: IBoostStateChangedEventArgs): void {
        console.log('Boost state changed:', args.isBoosted, args.reason);
    }

    public boostFallback(args: IBoostFallbackEventArgs): void {
        console.warn('Boost fallback:', args.reason, args.message);
    }

    public loaded(): void {
        const renderTime: string = (performance.now() - this.startTime).toFixed(2);
        this.renderTimeText = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
    }
}
