import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {SearchComponent} from "./search.component";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {AsbTourModule} from "../tour-template/tour-module";
import {JoyrideModule} from "ngx-joyride";
import {MatIconModule} from "@angular/material/icon";
import {ReactiveFormsModule} from "@angular/forms";
import {MatLegacyCheckboxModule as MatCheckboxModule} from "@angular/material/legacy-checkbox";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {MatLegacyAutocompleteModule as MatAutocompleteModule} from "@angular/material/legacy-autocomplete";
import {MatLegacyInputModule as MatInputModule} from "@angular/material/legacy-input";
import {MatLegacyChipsModule as MatChipsModule} from "@angular/material/legacy-chips";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";
import {RouterModule} from "@angular/router";
import {FormFieldsModule} from "../form-fields/form-fields.module";
import {AsbDirectivesModule} from "../../../directives/directives.module";



@NgModule({
    imports: [
        CommonModule,
        MatButtonModule,
        AsbTourModule,
        JoyrideModule.forChild(),
        MatIconModule,
        ReactiveFormsModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
        MatAutocompleteModule,
        MatInputModule,
        MatChipsModule,
        MatTooltipModule,
        MatSelectModule,
        RouterModule,
        FormFieldsModule,
        AsbDirectivesModule,
    ],
    declarations: [
        SearchComponent,
    ],
    exports: [
        SearchComponent
    ],
    providers: [],
})
export class AsbSearchModule {}
