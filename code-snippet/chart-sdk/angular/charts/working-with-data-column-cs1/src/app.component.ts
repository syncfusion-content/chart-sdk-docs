import { ChartModule, LineSeriesService, BoostService } from '@syncfusion/ej2-angular-charts';
import { Component } from '@angular/core';

@Component({
    imports: [ChartModule],
    providers: [LineSeriesService, BoostService],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-chart id="chart-container" [primaryXAxis]='primaryXAxis' [primaryYAxis]='primaryYAxis' [boostSettings]='boostSettings' (loaded)='loaded()'>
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
    public chartData: { x: Float64Array; y: Float64Array };
    public renderTimeText: string = '';
    private startTime: number = 0;

    constructor() {
        const count: number = 100000;
        const x: Float64Array = new Float64Array(count);
        const y: Float64Array = new Float64Array(count);
        for (let i = 0; i < count; i++) {
            x[i] = i;
            y[i] = Math.random() * 100;
        }
        this.chartData = { x: x, y: y };
        this.startTime = performance.now();
    }

    public loaded(): void {
        const renderTime: string = (performance.now() - this.startTime).toFixed(2);
        this.renderTimeText = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
    }
}
