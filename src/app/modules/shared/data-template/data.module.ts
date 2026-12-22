import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {AsbSnpCardComponent} from "./snp-card/snp-card.component";
import {SnpButtonsComponent} from "./snp-card/snp-buttons/snp-buttons.component";
import {AsbSnpHeaderComponent} from "./snp-card/snp-header/snp-header.component";
import {JoyrideModule} from "ngx-joyride";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {RouterModule} from "@angular/router";
import {AsbTourModule} from "../tour-template/tour-module";
import {ReactiveFormsModule} from "@angular/forms";
import {MatLegacyFormFieldModule as MatFormFieldModule} from "@angular/material/legacy-form-field";
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";


@NgModule({
    imports: [
        CommonModule,
        JoyrideModule.forChild(),
        MatTooltipModule,
        MatButtonModule,
        RouterModule,
        AsbTourModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatSelectModule,
    ],
    declarations: [
        AsbSnpCardComponent,
        SnpButtonsComponent,
        AsbSnpHeaderComponent,
    ],
    exports: [
        AsbSnpCardComponent,
        AsbSnpHeaderComponent,
    ],
    providers: [],
})
export class AsbSnpDataModule {
}
