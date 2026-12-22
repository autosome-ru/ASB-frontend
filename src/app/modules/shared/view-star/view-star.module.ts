import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewStarComponent } from './view-star.component';
import {MatIconModule} from "@angular/material/icon";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";



@NgModule({
    declarations: [ViewStarComponent],
    exports: [
        ViewStarComponent
    ],
    imports: [
        CommonModule,
        MatIconModule,
        MatTooltipModule
    ]
})
export class ViewStarModule { }
