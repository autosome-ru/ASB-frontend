import { NgModule } from "@angular/core";
import { ServerModule } from "@angular/platform-server";
import { AppModule } from "./app.module";
import { AppComponent } from "./app.component";
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {UniversalInterceptor} from "../interceptors/universal-interceptor";
import {ASB_SVG_ICON_LOADER, AsbSvgIconLoader} from "../helpers/svg-icons-sanitizer";
import * as fs from "fs";
import * as path from "path";

// Same layout as server.ts: the browser build (with copied assets) lives next
// to the server bundle. Reading icons from disk lets SSR inline them instead
// of fetching every icon over HTTP on each page render.
const iconsDir = path.join(process.cwd(), "dist/adastra/browser/assets/icons");

const svgIconLoader: AsbSvgIconLoader = (iconName: string): string | null => {
  try {
    return fs.readFileSync(path.join(iconsDir, `${iconName}.svg`), "utf8");
  } catch {
    return null; // file missing — fall back to URL registration
  }
};

@NgModule({
  imports: [
    AppModule,
    ServerModule,
  ],
    providers: [{
        provide: HTTP_INTERCEPTORS,
        useClass: UniversalInterceptor,
        multi: true
    }, {
        provide: ASB_SVG_ICON_LOADER,
        useValue: svgIconLoader
    }],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
