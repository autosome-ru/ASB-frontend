import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SnpAnnotationMainRoutingModule } from './snp-annotation-main-routing.module';
import {SnpAnnotationMainComponent} from './snp-annotation-main.component';
import {UploadFileComponent} from './upload-file/upload-file.component';
import {MatLegacyButtonModule as MatButtonModule} from '@angular/material/legacy-button';
import {MatLegacyFormFieldModule as MatFormFieldModule} from '@angular/material/legacy-form-field';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatLegacyInputModule as MatInputModule} from '@angular/material/legacy-input';
import {MatLegacyProgressBarModule as MatProgressBarModule} from '@angular/material/legacy-progress-bar';
import {MatIconModule} from '@angular/material/icon';
import {AsbTourModule} from "../../shared/tour-template/tour-module";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {JoyrideModule} from "ngx-joyride";
import {MatLegacySelectModule as MatSelectModule} from "@angular/material/legacy-select";
import {ArticleCiteModule} from "../../shared/article-cite/article-cite.module";
import {NewsSectionModuleModule} from "../../shared/news-section/news-section.module";
import {AsbDirectivesModule} from "../../../directives/directives.module";


@NgModule({
    declarations: [SnpAnnotationMainComponent, UploadFileComponent],
    imports: [
        CommonModule,
        MatButtonModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatInputModule,
        MatProgressBarModule,
        MatIconModule,
        AsbTourModule,
        FormsModule,
        MatTooltipModule,
        JoyrideModule,
        MatSelectModule,
        ArticleCiteModule,
        NewsSectionModuleModule,
        AsbDirectivesModule,
        SnpAnnotationMainRoutingModule,
    ]
})
export class SnpAnnotationMainModule { }
