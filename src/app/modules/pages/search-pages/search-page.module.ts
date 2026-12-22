import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {RouterModule} from "@angular/router";
import {SearchPageComponent} from "src/app/modules/pages/search-pages/search-page.component";
import {AsbTablesModule} from "src/app/modules/shared/table-template/table.module";
import {MatLegacyCardModule as MatCardModule} from "@angular/material/legacy-card";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {MatButtonToggleModule} from "@angular/material/button-toggle";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {MatLegacyPaginatorModule as MatPaginatorModule} from "@angular/material/legacy-paginator";
import {AsbSearchPageRoutingModule} from "./search-page-routing.module";
import {SearchPageTableComponent} from "./search-table/search-table.component";
import {JoyrideModule} from "ngx-joyride";
import {AsbTourModule} from "../../shared/tour-template/tour-module";
import {AsbSnpDataModule} from "../../shared/data-template/data.module";
import {AsbDirectivesModule} from "../../../directives/directives.module";
import {AsbSearchModule} from "../../shared/search-template/search.module";
import {ViewStarModule} from "../../shared/view-star/view-star.module";
import {SciNotationModule} from "../../shared/sci-notation/sci-notation.module";
import {CloseDialogOnRouteService} from "../../../interceptors/popup-interceptor";

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        AsbTablesModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatButtonToggleModule,
        MatTooltipModule,
        MatPaginatorModule,
        AsbSearchPageRoutingModule,
        JoyrideModule.forChild(),
        AsbTourModule,
        AsbSnpDataModule,
        AsbDirectivesModule,
        AsbSearchModule,
        MatCardModule,
        ViewStarModule,
        SciNotationModule,
    ],
    declarations: [
        SearchPageComponent,
        SearchPageTableComponent,
    ],
    providers: [
        CloseDialogOnRouteService
    ]
})
export class AsbSearchPageModule {
}
