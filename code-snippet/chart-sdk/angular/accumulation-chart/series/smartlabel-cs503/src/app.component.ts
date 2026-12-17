import { Component, OnInit } from '@angular/core';
import { AccumulationChartModule, PieSeriesService, AccumulationDataLabelService } from '@syncfusion/ej2-angular-charts';
@Component({
    selector: 'app-container', standalone: true, imports: [AccumulationChartModule],
    providers: [PieSeriesService, AccumulationDataLabelService],
    template: `<ejs-accumulationchart id="chart-container" title="Online Store Sales by Category" [enableSmartLabels]="true" [legendSettings]="legendSettings">
        <e-accumulation-series-collection>
            <e-accumulation-series [dataSource]="piedata" xName="x" yName="y" innerRadius="40%" [dataLabel]="datalabel"></e-accumulation-series>
        </e-accumulation-series-collection></ejs-accumulationchart>`
})
export class AppComponent implements OnInit {
    public piedata: Object[] = [];
    public datalabel: Object = {};
    public legendSettings: Object = { visible: false };
    ngOnInit(): void {
        this.piedata = [
            { x: 'Consumer Electronics and Accessories', y: 30 },
            { x: 'Fashion, Apparel and Footwear', y: 25 },
            { x: 'Home, Kitchen and Furniture', y: 20 },
            { x: 'Health and Personal Care', y: 15 },
            { x: 'Books and Stationery', y: 10 }
        ]; this.datalabel = { visible: true, name: 'x', position: 'Inside', textWrap: 'Normal', textOverflow: 'Ellipsis' };
    }
}
