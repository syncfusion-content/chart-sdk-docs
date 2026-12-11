import { Component } from '@angular/core';
import { DotCodeGeneratorAllModule } from '@syncfusion/ej2-angular-barcode-generator';

@Component({
    imports: [DotCodeGeneratorAllModule],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-dotcodegenerator style="display:block;" width="350px" height="180px" value="LOT001" [displayText]="{ text: 'Product Lot', visibility: true, position: 'Bottom', alignment: 'Center' }" [margin]="{ left: 10, right: 10, top: 10, bottom: 10 }"></ejs-dotcodegenerator>`
})
export class AppComponent {
    public errorMessage: string = '';

    public onInvalid(args: { message: string }): void {
        this.errorMessage = args.message;
    }
}
