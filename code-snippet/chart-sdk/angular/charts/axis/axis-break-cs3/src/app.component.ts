import { ChartModule } from '@syncfusion/ej2-angular-charts'
import { CategoryService, ColumnSeriesService, LegendService, TooltipService } from '@syncfusion/ej2-angular-charts'
import { Component, OnInit } from '@angular/core';

@Component({
imports: [
         ChartModule
    ],

providers: [ CategoryService, ColumnSeriesService, LegendService, TooltipService],
standalone: true,
    selector: 'app-container',
    template: `<ejs-chart id="chart-container" [title]='title' [primaryXAxis]='primaryXAxis' [primaryYAxis]='primaryYAxis' [legendSettings]='legendSettings' [tooltip]='tooltip'>
        <e-series-collection>
            <e-series [dataSource]='chartData' type='Column' xName='month' yName='sales' name='Sales' fill='#4F46E5'></e-series>
        </e-series-collection>
    </ejs-chart>`
})
export class AppComponent implements OnInit {
    public primaryXAxis?: Object;
    public primaryYAxis?: Object;
    public chartData?: Object[];
    public title?: string;
    public legendSettings?: Object;
    public tooltip?: Object;
    ngOnInit(): void {
        this.chartData = [
            { month: 'Jan', sales: 20 },
            { month: 'Feb', sales: 35 },
            { month: 'Mar', sales: 90 },
            { month: 'Apr', sales: 110 },
            { month: 'May', sales: 130 },
            { month: 'Jun', sales: 145 }
        ];
        this.primaryXAxis = {
            valueType: 'Category',
            title: 'Month'
        };
        this.primaryYAxis = {
            title: 'Sales',
            minimum: 0,
            maximum: 150,
            interval: 20,
            breaks: [
                {
                    enable: true,
                    start: 40,
                    end: 80,
                    gap: 12,
                    lineType: 'Wave',
                    fill: '#FCE7F3',
                    opacity: 0.9,
                    border: {
                        color: '#FF4081',
                        width: 2
                    }
                }
            ]
        };
        this.title = 'Axis Break Appearance Customization';
        this.legendSettings = { visible: false };
        this.tooltip = { enable: true };
    }
}
