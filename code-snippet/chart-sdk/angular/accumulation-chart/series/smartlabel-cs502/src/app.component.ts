import { Component, OnInit } from '@angular/core';
import { AccumulationChartModule, PieSeriesService, AccumulationDataLabelService } from '@syncfusion/ej2-angular-charts';
@Component({
    selector: 'app-container', standalone: true, imports: [AccumulationChartModule],
    providers: [PieSeriesService, AccumulationDataLabelService],
    template: `<ejs-accumulationchart id="chart-container" title="Monthly Household Expenses" [enableSmartLabels]="true" [legendSettings]="legendSettings">
        <e-accumulation-series-collection>
            <e-accumulation-series [dataSource]="piedata" xName="x" yName="y" radius="65%" [dataLabel]="datalabel"></e-accumulation-series>
        </e-accumulation-series-collection></ejs-accumulationchart>`
})
export class AppComponent implements OnInit {
    public piedata: Object[] = [];
    public datalabel: Object = {};
    public legendSettings: Object = { visible: false };
    ngOnInit(): void {
        this.piedata = [
            { x: 'Housing, Rent and Home Maintenance', y: 32 },
            { x: 'Food, Groceries and Dining Out', y: 18 },
            { x: 'Transportation and Fuel', y: 14 },
            { x: 'Healthcare and Insurance Premiums', y: 11 },
            { x: 'Education', y: 9 },
            { x: 'Entertainment and Streaming Services', y: 8 },
            { x: 'Savings', y: 8 }
        ]; this.datalabel = { visible: true, name: 'x', position: 'Outside', maxWidth: 90, textWrap: 'Normal', textOverflow: 'Clip' };
    }
}
