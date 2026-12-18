import { Component, OnInit } from '@angular/core';
import { AccumulationChartModule, PieSeriesService, AccumulationDataLabelService } from '@syncfusion/ej2-angular-charts';
@Component({
    selector: 'app-container', standalone: true, imports: [AccumulationChartModule],
    providers: [PieSeriesService, AccumulationDataLabelService],
    template: `<ejs-accumulationchart id="chart-container" title="Website Traffic by Marketing Channel" [enableSmartLabels]="true" [legendSettings]="legendSettings">
        <e-accumulation-series-collection>
            <e-accumulation-series [dataSource]="piedata" xName="x" yName="y" radius="70%" [dataLabel]="datalabel"></e-accumulation-series>
        </e-accumulation-series-collection></ejs-accumulationchart>`
})
export class AppComponent implements OnInit {
    public piedata: Object[] = [];
    public datalabel: Object = {};
    public legendSettings: Object = { visible: false };
    ngOnInit(): void {
        this.piedata = [
            { x: 'Search Engine Ads', y: 30 },
            { x: 'Social Media', y: 24 },
            { x: 'Email Campaigns', y: 16 },
            { x: 'Affiliate Partners', y: 12 },
            { x: 'Events', y: 8 },
            { x: 'Print Media', y: 6 },
            { x: 'Podcasts', y: 4 }
        ]; this.datalabel = { visible: true, name: 'x', position: 'Outside', connectorStyle: { type: 'Line', color: '#5c5c5c', width: 1.5, length: '30px', dashArray: '4,2' } };
    }
}
