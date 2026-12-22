import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnanastraHeaderComponent } from './ananastra-header.component';
import {ReactiveFormsModule} from "@angular/forms";
import {RouterModule} from "@angular/router";
import {MatLegacyListModule as MatListModule} from "@angular/material/legacy-list";
import {MatLegacyMenuModule as MatMenuModule} from "@angular/material/legacy-menu";
import {MatLegacyButtonModule as MatButtonModule} from "@angular/material/legacy-button";
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {MatRippleModule} from "@angular/material/core";
import {JoyrideModule} from "ngx-joyride";
import {AsbTourModule} from "../tour-template/tour-module";



@NgModule({
    declarations: [AnanastraHeaderComponent],
    exports: [
        AnanastraHeaderComponent
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatListModule,
        MatMenuModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatRippleModule,
        JoyrideModule,
        AsbTourModule
    ]
})
export class AnanastraHeaderModule { }
