import { enableProdMode } from "@angular/core";
import "@angular/localize/init";
import { environment } from "./environments/environment";

if (environment.production) {
  enableProdMode();
}

export { AppServerModule } from "./app/adastra/app.server.module";
export { renderModuleFactory } from "@angular/platform-server";
