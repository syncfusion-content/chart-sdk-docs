import { Component, OnInit } from '@angular/core';

import {
    ChartModule,
    ColumnSeriesService,
    CategoryService,
    LegendService
} from '@syncfusion/ej2-angular-charts';

import {
    ILegendRenderEventArgs
} from '@syncfusion/ej2-charts';

interface IChartData {
    x: number;
    y: number;
    low: number;
    high: number;
    open: number;
    close: number;
}

@Component({
    imports: [ChartModule],
    providers: [
        ColumnSeriesService,
        CategoryService,
        LegendService
    ],
    standalone: true,
    selector: 'app-container',
    template: `
        <ejs-chart
            id="chart-container"
            [primaryXAxis]="primaryXAxis"
            [primaryYAxis]="primaryYAxis"
            [legendSettings]="legendSettings"
            [title]="title"
            (legendRender)="legendRender($event)">

            <e-series-collection>
                <e-series
                    [dataSource]="chartData"
                    type="Column"
                    xName="x"
                    yName="y"
                    [name]="seriesName"
                    [marker]="marker">
                </e-series>
            </e-series-collection>
        </ejs-chart>
    `
})
export class AppComponent implements OnInit {
    public primaryXAxis: Object = {};
    public primaryYAxis: Object = {};
    public chartData: IChartData[] = [];
    public title: string = '';
    public marker: Object = {};
    public legendSettings: Object = {};

    public seriesName: string = 'Annual Sales';

    public ngOnInit(): void {
        this.chartData = [
            { x: 2020, y: 133, low: 20, high: 35, open: 25, close: 30 },
            { x: 2021, y: 100, low: 35, high: 55, open: 35, close: 45 },
            { x: 2022, y: 125, low: 25, high: 75, open: 45, close: 55 },
            { x: 2023, y: 90, low: 15, high: 45, open: 20, close: 25 },
            { x: 2024, y: 116, low: 26, high: 76, open: 30, close: 45 },
            { x: 2025, y: 120, low: 30, high: 80, open: 45, close: 65 },
            { x: 2026, y: 101, low: 11, high: 61, open: 15, close: 35 }
        ];

        this.primaryXAxis = {
            title: 'Year',
            valueType: 'Double',
            interval: 1,
            labelFormat: '{value}'
        };

        this.primaryYAxis = {
            title: 'Sales (in USD)',
            minimum: 0,
            interval: 20
        };

        this.marker = {
            visible: true
        };

        this.title = 'Sales Performance by Year';

        this.legendSettings = {
            visible: true,
            position: 'Bottom',
            mode: 'Point'
        };
    }

    public legendRender(args: ILegendRenderEventArgs): void {
        // In Point mode, args.text contains the point's x value.
        const point: IChartData | undefined = this.chartData.find(
            (item: IChartData) =>
                String(item.x) === String(args.text)
        );

        if (point) {
            args.text =
                `${this.seriesName} (${point.x}, ${point.y})`;
        }
    }
}