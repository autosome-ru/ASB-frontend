import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {RouterModule} from "@angular/router";
import {MatExpansionModule} from "@angular/material/expansion";
import {SnpPageComponent} from "./snp-page.component";
import {MatLegacyTabsModule as MatTabsModule} from "@angular/material/legacy-tabs";
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";
import {ReactiveFormsModule} from "@angular/forms";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {MatLegacyInputModule as MatInputModule} from "@angular/material/legacy-input";
import {AsbStatisticsComponent} from "./statistics/statistics.component";
import { PhenotypesComponent } from "./phenotypes/phenotypes.component";
import { ColorScalesComponent } from "./color-scales/color-scales.component";
import {AsbSnpPageRoutingModule} from "./snp-page-routing.module";
import {MatDividerModule} from "@angular/material/divider";
import {JoyrideModule} from "ngx-joyride";
import {AsbTourModule} from "../../shared/tour-template/tour-module";
import {AsbTablesModule} from "../../shared/table-template/table.module";
import {AsbSnpDataModule} from "../../shared/data-template/data.module";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {SciNotationModule} from "../../shared/sci-notation/sci-notation.module";
import {AsbMotifsModule} from "../../shared/asb-motifs/asb-motifs.module";
import {InnerTableModule} from "../../shared/inner-table/inner-table.module";

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        MatExpansionModule,
        MatTabsModule,
        MatSelectModule,
        ReactiveFormsModule,
        MatIconModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        MatInputModule,
        AsbSnpPageRoutingModule,
        MatDividerModule,
        JoyrideModule.forChild(),
        AsbTourModule,
        AsbTablesModule,
        AsbSnpDataModule,
        MatTooltipModule,
        SciNotationModule,
        AsbMotifsModule,
        InnerTableModule,
    ],
    declarations: [
        SnpPageComponent,
        AsbStatisticsComponent,
        PhenotypesComponent,
        ColorScalesComponent,
    ]
})
export class AsbSnpPageModule {
}
