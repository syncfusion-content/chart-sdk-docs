import { Component, OnInit } from '@angular/core';
import { AccumulationChartModule, PieSeriesService, AccumulationDataLabelService } from '@syncfusion/ej2-angular-charts';
@Component({
    selector: 'app-container', standalone: true, imports: [AccumulationChartModule],
    providers: [PieSeriesService, AccumulationDataLabelService],
    template: `<ejs-accumulationchart id="chart-container" title="IT Department Budget Allocation" [enableSmartLabels]="true" [legendSettings]="legendSettings">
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
            { x: 'Telecommunications', y: 26 },
            { x: 'Infrastructure Modernization', y: 22 },
            { x: 'Cybersecurity Operations', y: 18 },
            { x: 'Administration', y: 14 },
            { x: 'Internationalization Projects', y: 12 },
            { x: 'Research', y: 8 }
        ]; this.datalabel = { visible: true, name: 'x', position: 'Outside', maxWidth: 70, textWrap: 'AnyWhere' };
    }
}
