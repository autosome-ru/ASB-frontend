import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {HomePageComponent} from "./home-page.component";
import {AsbHomePageRoutingModule} from "./home-page-routing.module";
import {AsbTourModule} from "../../shared/tour-template/tour-module";
import {AsbSearchModule} from "../../shared/search-template/search.module";
import {MatLegacyProgressSpinnerModule as MatProgressSpinnerModule} from "@angular/material/legacy-progress-spinner";
import {ArticleCiteModule} from "../../shared/article-cite/article-cite.module";
import {MatLegacyTooltipModule as MatTooltipModule} from "@angular/material/legacy-tooltip";
import {NewsSectionModuleModule} from "../../shared/news-section/news-section.module";

@NgModule({
    imports: [
        CommonModule,
        AsbHomePageRoutingModule,
        AsbTourModule,
        AsbSearchModule,
        MatProgressSpinnerModule,
        ArticleCiteModule,
        MatTooltipModule,
        NewsSectionModuleModule,
    ],
    declarations: [HomePageComponent],
})
export class AsbHomePageModule {
}
