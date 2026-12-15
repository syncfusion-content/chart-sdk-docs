import { Component } from '@angular/core';
import {
    ChartAllModule,
    CrosshairService,
    DataGroupingService,
    DateTimeService,
    LineSeriesService,
    StockChartAllModule,
    StockChartModule,
    TooltipService
} from '@syncfusion/ej2-angular-charts';

interface StockData {
    x: Date;
    close: number;
}

@Component({
    imports: [StockChartModule, StockChartAllModule, ChartAllModule],
    providers: [DateTimeService, LineSeriesService, TooltipService, CrosshairService, DataGroupingService],
    standalone: true,
    selector: 'app-container',
    template: `
    <ejs-stockchart id="chart-container"
      [title]="title"
      [primaryXAxis]="primaryXAxis"
      [primaryYAxis]="primaryYAxis"
      [tooltip]="tooltip"
      [crosshair]="crosshair"
      [chartArea]="chartArea"
      [enableSelector]="true"
      [enablePeriodSelector]="true">
      <e-stockchart-series-collection>
        <e-stockchart-series
          [dataSource]="chartData"
          xName="x"
          yName="close"
          type="Line"
          name="Price"
          [width]="2"
          [marker]="marker"
          [dataGrouping]="dataGrouping">
        </e-stockchart-series>
      </e-stockchart-series-collection>
    </ejs-stockchart>
  `
})
export class AppComponent {
    public title: string = 'Group All Data Points (360 Raw Points)';
    public primaryXAxis: Object = {
        valueType: 'DateTime',
        majorGridLines: { width: 0 }
    };
    public primaryYAxis: Object = {
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 }
    };
    public tooltip: Object = {
        enable: true,
        shared: false,
        format: '${point.x} : <b>${point.y}</b>'
    };
    public crosshair: Object = {
        enable: true,
        lineType: 'Both'
    };
    public chartArea: Object = {
        border: { width: 0 }
    };
    public marker: Object = {
        visible: true,
        width: 6,
        height: 6
    };
    public chartData: StockData[] = this.generateData(360);
    public dataGrouping: Object = {
        enabled: true,
        groupAll: true,
        approximation: 'Average',
        units: [{ intervalType: 'Minutes', intervals: [30] }]
    };

    private generateData(pointCount: number): StockData[] {
        const data: StockData[] = [];
        const startDate: number = new Date(2024, 0, 1, 10, 0, 0).getTime();

        for (let i = 0; i < pointCount; i++) {
            const trend: number = i * 0.05;
            const wave: number = Math.sin(i / 4) * 8;
            data.push({
                x: new Date(startDate + i * 60 * 1000),
                close: Number((100 + trend + wave).toFixed(2))
            });
        }

        return data;
    }
}
