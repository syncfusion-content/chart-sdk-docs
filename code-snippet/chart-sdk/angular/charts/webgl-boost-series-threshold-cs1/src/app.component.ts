import { ChartModule, LineSeriesService, BoostService } from '@syncfusion/ej2-angular-charts';
import { Component } from '@angular/core';

@Component({
    imports: [ChartModule],
    providers: [LineSeriesService, BoostService],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-chart id="chart-container" [primaryXAxis]='primaryXAxis' [primaryYAxis]='primaryYAxis' [boostSettings]='boostSettings' (loaded)='loaded()'>
        <e-series-collection>
            <e-series [dataSource]='series1Data' type='Line' xName='x' yName='y'></e-series>
            <e-series [dataSource]='series2Data' type='Line' xName='x' yName='y'></e-series>
            <e-series [dataSource]='series3Data' type='Line' xName='x' yName='y'></e-series>
            <e-series [dataSource]='series4Data' type='Line' xName='x' yName='y'></e-series>
        </e-series-collection>
    </ejs-chart>
    <div id="render-time">{{ renderTimeText }}</div>`
})
export class AppComponent {
    public primaryXAxis: Object = { valueType: 'Double' };
    public primaryYAxis: Object = { valueType: 'Double' };
    public boostSettings: Object = {
        enable: true,
        seriesThreshold: 3
    };
    public series1Data: { x: number; y: number }[] = [];
    public series2Data: { x: number; y: number }[] = [];
    public series3Data: { x: number; y: number }[] = [];
    public series4Data: { x: number; y: number }[] = [];
    public renderTimeText: string = '';
    private startTime: number = 0;

    constructor() {
        this.series1Data = this.generateData();
        this.series2Data = this.generateData();
        this.series3Data = this.generateData();
        this.series4Data = this.generateData();
        this.startTime = performance.now();
    }

    private generateData(): { x: number; y: number }[] {
        const data: { x: number; y: number }[] = [];
        for (let i = 0; i < 100; i++) {
            data.push({ x: i, y: Math.random() * 100 });
        }
        return data;
    }

    public loaded(): void {
        const renderTime: string = (performance.now() - this.startTime).toFixed(2);
        this.renderTimeText = 'Rendering time of 400 points using WebGL is: ' + renderTime + ' ms';
    }
}
