import { Component } from '@angular/core';
import { DotCodeGeneratorAllModule } from '@syncfusion/ej2-angular-barcode-generator';

@Component({
    imports: [DotCodeGeneratorAllModule],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-dotcodegenerator style="display:block;" width="350px" height="180px" value="(01)09506000134376(17)271231(10)LOT001(21)SN000001" [enableGS1]="true"></ejs-dotcodegenerator>`
})
export class AppComponent {
    public errorMessage: string = '';

    public onInvalid(args: { message: string }): void {
        this.errorMessage = args.message;
    }
}
