import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {BrowsePageComponent} from "./browse-page.component";
import {AsbBrowsePageRoutingModule} from "./browse-page-routing.module";
import {AsbTablesModule} from "../../shared/table-template/table.module";
import {MatLegacyFormFieldModule as MatFormFieldModule} from "@angular/material/legacy-form-field";
import {ReactiveFormsModule} from "@angular/forms";
import {MatButtonToggleModule} from "@angular/material/button-toggle";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {MatLegacyInputModule as MatInputModule} from "@angular/material/legacy-input";
import {MatIconModule} from "@angular/material/icon";
import {AsbDirectivesModule} from "../../../directives/directives.module";

@NgModule({
    imports: [
        CommonModule,
        AsbTablesModule,
        AsbBrowsePageRoutingModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatButtonToggleModule,
        MatProgressSpinnerModule,
        MatInputModule,
        MatIconModule,
        AsbDirectivesModule
    ],
    declarations: [BrowsePageComponent],
})
export class AsbBrowsePageModule {
}
