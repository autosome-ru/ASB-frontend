import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {AsbMotifsComponent} from "./asb-motifs.component";
import {MatExpansionModule} from "@angular/material/expansion";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {RouterModule} from "@angular/router";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {JoyrideModule} from "ngx-joyride";
import {AsbTourModule} from "../tour-template/tour-module";

@NgModule({
    imports: [
        CommonModule,
        MatExpansionModule,
        MatTooltipModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        JoyrideModule,
        AsbTourModule,

    ],
    declarations: [
        AsbMotifsComponent
    ],
    exports: [
        AsbMotifsComponent
    ],
    providers: [],
})
export class AsbMotifsModule {}
