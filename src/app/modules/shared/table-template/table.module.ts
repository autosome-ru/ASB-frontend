import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import { AsbTableComponent } from "./mat-table/table.component";
import {AsbServerTableComponent} from "./server-side/table-server.component";
import {MatLegacyTableModule as MatTableModule} from "@angular/material/legacy-table";
import {MatSortModule} from "@angular/material/sort";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyPaginatorModule as MatPaginatorModule} from "@angular/material/legacy-paginator";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {AsbPipesModule} from "../../../pipes/pipe.module";
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";
import {ReactiveFormsModule} from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        MatTableModule,
        MatSortModule,
        MatTooltipModule,
        MatButtonModule,
        MatIconModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        AsbPipesModule,
        MatSelectModule,
        ReactiveFormsModule,
    ],
    declarations: [
        AsbTableComponent,
        AsbServerTableComponent,
    ],
    exports: [
        AsbTableComponent,
        AsbServerTableComponent,
    ]
})
export class AsbTablesModule {
}
