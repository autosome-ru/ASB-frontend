import { NgModule } from "@angular/core";
import {Routes, RouterModule, ExtraOptions} from "@angular/router";
import {RecentComponent} from "../modules/releases-wrapper/recent.component";
import {RedirectReleaseComponent} from "../modules/releases-wrapper/redirect-release.component";
import {DeprecatedComponent} from "../modules/releases-wrapper/deprecated.component";
import {RemovedComponent} from "../modules/releases-wrapper/removed.component";
import {recentRelease, releasesList} from "../helpers/constants/releases";

const routerOptions: ExtraOptions = {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
    scrollOffset: [0, 20],
    initialNavigation: 'enabledBlocking',
    relativeLinkResolution: 'legacy'
}
const componentMap = {
    'recent': RecentComponent,
    'deprecated': RemovedComponent,
    'legacy': DeprecatedComponent
}
const releaseMap = new Map(
    releasesList.map(object => {
        return [object.url, componentMap[object.releaseType]];
    }),
);
const routes: Routes = [
    {
        path: "IceKing",
        component: releaseMap.get('IceKing'),
        loadChildren: () => import("src/app/modules/releases/bill-cipher/bill-cipher.module").then(mod => mod.BillCipherModule)
    },
    {
        path: "",
        pathMatch: "full",
        redirectTo: `/${recentRelease.url}`,
    },
    {
        path: "**",
        component: RedirectReleaseComponent,
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, routerOptions)],
    exports: [RouterModule]
})
export class AsbRoutingModule { }
