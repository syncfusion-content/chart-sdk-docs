import { Component } from '@angular/core';
import { DotCodeGeneratorAllModule } from '@syncfusion/ej2-angular-barcode-generator';

@Component({
    imports: [DotCodeGeneratorAllModule],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-dotcodegenerator style="display:block;" width="300px" height="150px" value="" (invalid)="onInvalid($event)"></ejs-dotcodegenerator><p role="alert">{{ errorMessage }}</p>`
})
export class AppComponent {
    public errorMessage: string = '';

    public onInvalid(args: { message: string }): void {
        this.errorMessage = args.message;
    }
}
