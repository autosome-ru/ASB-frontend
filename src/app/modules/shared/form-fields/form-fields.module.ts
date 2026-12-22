import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import {AsbChrPosInputComponent} from "./form-fields.component";
import {ReactiveFormsModule} from "@angular/forms";
import {MatLegacyInputModule as MatInputModule} from "@angular/material/legacy-input";


@NgModule({
    declarations: [AsbChrPosInputComponent],
    exports: [AsbChrPosInputComponent],
    imports: [
        CommonModule,
        MatInputModule,
        ReactiveFormsModule
    ]
})
export class FormFieldsModule { }
