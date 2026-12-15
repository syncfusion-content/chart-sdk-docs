import { Component, OnInit, ViewChild } from '@angular/core';
import {
    ChartAllModule,
    DataGroupingService,
    DateTimeService,
    LineSeriesService,
    StockChartAllModule,
    StockChartComponent,
    StockChartModule
} from '@syncfusion/ej2-angular-charts';

interface StockData {
    x: Date;
    close: number;
}

interface GroupingOptions {
    pointCount: number;
    enabled: boolean;
    forced: boolean;
    groupAll: boolean;
    pixelWidth: number;
    approximation: string;
    units: string;
    anchor: string;
    firstAnchor: string;
    lastAnchor: string;
}

/**
 * Maps the Units list value to a data grouping interval.
 */
const UNIT_MAP: { [key: string]: { intervalType: string; intervals: number[] }[] } = {
    fiveMinutes: [{ intervalType: 'Minutes', intervals: [5] }],
    fifteenMinutes: [{ intervalType: 'Minutes', intervals: [15] }],
    thirtyMinutes: [{ intervalType: 'Minutes', intervals: [30] }],
    oneHour: [{ intervalType: 'Hours', intervals: [1] }]
};

@Component({
    imports: [StockChartModule, StockChartAllModule, ChartAllModule],
    providers: [DateTimeService, LineSeriesService, DataGroupingService],
    standalone: true,
    selector: 'app-container',
    template: `
    <div id="controls">
      <label>
        Data Count:
        <select [value]="options.pointCount" (change)="setOption('pointCount', $event)">
          <option value="12">12 Points</option>
          <option value="720">720 Points</option>
        </select>
      </label>
      <label><input type="checkbox" [checked]="options.enabled" (change)="setOption('enabled', $event)" /> Enabled</label>
      <label><input type="checkbox" [checked]="options.forced" (change)="setOption('forced', $event)" /> Forced</label>
      <label><input type="checkbox" [checked]="options.groupAll" (change)="setOption('groupAll', $event)" /> Group All</label>
      <label>
        Group Pixel Width:
        <select [value]="options.pixelWidth" (change)="setOption('pixelWidth', $event)">
          <option value="5">5 px</option>
          <option value="20">20 px</option>
          <option value="50">50 px</option>
          <option value="80">80 px</option>
          <option value="120">120 px</option>
        </select>
      </label>
      <label>
        Approximation:
        <select [value]="options.approximation" (change)="setOption('approximation', $event)">
          <option value="Average">Average</option>
          <option value="Open">Open</option>
          <option value="High">High</option>
          <option value="Low">Low</option>
          <option value="Close">Close</option>
          <option value="Sum">Sum</option>
        </select>
      </label>
      <label>
        Units:
        <select [value]="options.units" (change)="setOption('units', $event)">
          <option value="fiveMinutes">5 Minutes</option>
          <option value="fifteenMinutes">15 Minutes</option>
          <option value="thirtyMinutes">30 Minutes</option>
          <option value="oneHour">1 Hour</option>
        </select>
      </label>
      <label>
        Anchor:
        <select [value]="options.anchor" (change)="setOption('anchor', $event)">
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
        </select>
      </label>
      <label>
        First Anchor:
        <select [value]="options.firstAnchor" (change)="setOption('firstAnchor', $event)">
          <option value="">Inherit</option>
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
          <option value="FirstPoint">First Point</option>
        </select>
      </label>
      <label>
        Last Anchor:
        <select [value]="options.lastAnchor" (change)="setOption('lastAnchor', $event)">
          <option value="">Inherit</option>
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
          <option value="LastPoint">Last Point</option>
        </select>
      </label>
    </div>

    <div class="control-section">
      <ejs-stockchart id="chart-container"
        #stockRef
        [title]="title"
        [primaryXAxis]="primaryXAxis"
        [primaryYAxis]="primaryYAxis"
        [tooltip]="tooltip"
        [crosshair]="crosshair"
        [chartArea]="chartArea"
        [enableSelector]="false"
        [enablePeriodSelector]="false">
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
    </div>
  `
})
export class AppComponent implements OnInit {
    @ViewChild('stockRef')
    public stockObj?: StockChartComponent;

    public title: string = '';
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
        width: 8,
        height: 8
    };

    public options: GroupingOptions = {
        pointCount: 720,
        enabled: true,
        forced: true,
        groupAll: false,
        pixelWidth: 80,
        approximation: 'Average',
        units: 'thirtyMinutes',
        anchor: 'Start',
        firstAnchor: '',
        lastAnchor: ''
    };

    public chartData: StockData[] = [];
    public dataGrouping: Object = {};

    public ngOnInit(): void {
        this.updateChart();
    }

    /**
     * Reads the value of a control and updates the chart.
     */
    public setOption(key: keyof GroupingOptions, event: Event): void {
        const target = event.target as HTMLInputElement | HTMLSelectElement;
        const settings = this.options as unknown as Record<string, string | number | boolean>;

        if (target instanceof HTMLInputElement && target.type === 'checkbox') {
            settings[key] = target.checked;
        } else if (key === 'pointCount' || key === 'pixelWidth') {
            settings[key] = Number(target.value);
        } else {
            settings[key] = target.value;
        }

        this.updateChart();
    }

    /**
     * Builds the data and the data grouping settings, then refreshes the chart.
     */
    public updateChart(): void {
        const options: GroupingOptions = this.options;

        this.chartData = this.generateData(options.pointCount);
        this.title = 'Data Grouping - ' + options.pointCount + ' Raw Points';
        this.dataGrouping = {
            enabled: options.enabled,
            forced: options.forced,
            groupAll: options.groupAll,
            groupPixelWidth: options.pixelWidth,
            approximation: options.approximation,
            units: UNIT_MAP[options.units],
            anchor: options.anchor,
            firstAnchor: options.firstAnchor || null,
            lastAnchor: options.lastAnchor || null
        };

        this.stockObj?.refresh();
    }

    /**
     * Creates one-minute points starting at 2024-01-01 10:00.
     */
    private generateData(pointCount: number): StockData[] {
        const data: StockData[] = [];
        const startDate: number = new Date(2024, 0, 1, 10, 0, 0).getTime();

        for (let i = 0; i < pointCount; i++) {
            const trend: number = i * 0.02;
            const wave: number = Math.sin(i / 3) * 8;
            const shortWave: number = Math.cos(i / 2) * 4;
            let spike: number = 0;

            if (i % 11 === 0) {
                spike = 12;
            } else if (i % 7 === 0) {
                spike = -8;
            }

            data.push({
                x: new Date(startDate + i * 60 * 1000),
                close: Number((100 + trend + wave + shortWave + spike).toFixed(2))
            });
        }

        return data;
    }
}
