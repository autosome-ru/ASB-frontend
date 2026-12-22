import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {RouterModule} from "@angular/router";
import {LayoutComponent} from "./layout.component";
import {AsbFooterComponent} from "./footer/footer.component";
import {AsbHeaderComponent} from "./header/header.component";
import {MatLegacyMenuModule as MatMenuModule} from "@angular/material/legacy-menu";
import {MatLegacyListModule as MatListModule} from "@angular/material/legacy-list";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {JoyrideModule} from "ngx-joyride";
import {AsbTourModule} from "../tour-template/tour-module";


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        MatMenuModule,
        MatListModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        JoyrideModule,
        AsbTourModule,

    ],
    declarations: [
        AsbFooterComponent,
        AsbHeaderComponent,
        LayoutComponent,
    ],
    exports: [
        LayoutComponent,
    ],
    providers: [],
})
export class AsbLayoutsModule {
}
