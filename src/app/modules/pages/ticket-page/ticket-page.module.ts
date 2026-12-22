import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatLegacyTabsModule as MatTabsModule} from "@angular/material/legacy-tabs";
import { TicketPageRoutingModule } from './ticket-page-routing.module';
import { TicketPageComponent } from './ticket-page.component';
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from '@angular/material/legacy-progress-spinner';
import { TicketStatsComponent } from './ticket-stats/ticket-stats.component';
import {NgChartsModule} from 'ng2-charts';
import { TicketTablePreviewComponent } from './ticket-table-preview/ticket-table-preview.component';
import {AsbTablesModule} from '../../shared/table-template/table.module';
import {MatLegacyProgressBarModule as MatProgressBarModule} from '@angular/material/legacy-progress-bar';
import {MatLegacyFormFieldModule as MatFormFieldModule} from '@angular/material/legacy-form-field';
import {MatLegacySelectModule as MatSelectModule} from '@angular/material/legacy-select';
import {ReactiveFormsModule} from '@angular/forms';
import {MatLegacyButtonModule as MatButtonModule} from '@angular/material/legacy-button';
import {AsbPipesModule} from '../../../pipes/pipe.module';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatIconModule} from '@angular/material/icon';
import {MatLegacyDialogModule as MatDialogModule} from '@angular/material/legacy-dialog';
import {MatLegacyMenuModule as MatMenuModule} from '@angular/material/legacy-menu';
import {DownloadService} from '../../../services/download.service';
import {MatLegacyTooltipModule as MatTooltipModule} from '@angular/material/legacy-tooltip';
import {SciNotationModule} from '../../shared/sci-notation/sci-notation.module';
import {MatExpansionModule} from '@angular/material/expansion';
import {AsbMotifsModule} from "../../shared/asb-motifs/asb-motifs.module";
import { TicketBarplotComponent } from './ticket-barplot/ticket-barplot.component';
import {MatLegacyChipsModule as MatChipsModule} from "@angular/material/legacy-chips";
import { TicketTableTmpComponent } from './ticket-table-enrichments/ticket-table-tmp.component';
import {MatLegacySnackBarModule as MatSnackBarModule} from "@angular/material/legacy-snack-bar";
import {MatDividerModule} from "@angular/material/divider";
import {AsbTourModule} from "../../shared/tour-template/tour-module";
import {JoyrideModule} from "ngx-joyride";
import {InnerTableModule} from "../../shared/inner-table/inner-table.module";
import { OddsBarComponent } from './odds-bar/odds-bar.component';
import {MatLegacyListModule as MatListModule} from "@angular/material/legacy-list";
import {MatLegacyCheckboxModule as MatCheckboxModule} from "@angular/material/legacy-checkbox";
import {ArticleCiteModule} from "../../shared/article-cite/article-cite.module";

@NgModule({
    declarations: [
        TicketPageComponent,
        TicketStatsComponent,
        TicketTablePreviewComponent,
        TicketBarplotComponent,
        TicketTableTmpComponent,
        OddsBarComponent
    ],
    imports: [
        CommonModule,
        MatExpansionModule,
        TicketPageRoutingModule,
        MatProgressSpinnerModule,
        NgChartsModule,
        MatSnackBarModule,
        AsbTablesModule,
        MatMenuModule,
        MatProgressBarModule,
        MatButtonToggleModule,
        MatTabsModule,
        MatFormFieldModule,
        MatSelectModule,
        ReactiveFormsModule,
        MatButtonModule,
        AsbPipesModule,
        MatIconModule,
        MatDialogModule,
        MatTooltipModule,
        SciNotationModule,
        AsbMotifsModule,
        MatChipsModule,
        MatDividerModule,
        AsbTourModule,
        JoyrideModule,
        InnerTableModule,
        NgChartsModule,
        MatListModule,
        MatCheckboxModule,
        ArticleCiteModule
    ],
    providers: [DownloadService]
})
export class TicketPageModule { }
