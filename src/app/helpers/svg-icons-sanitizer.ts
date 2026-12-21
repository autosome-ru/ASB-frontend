import {InjectionToken, Inject, NgModule, Optional} from "@angular/core";
import {DomSanitizer} from "@angular/platform-browser";
import {HttpClientModule} from "@angular/common/http";
import {MatIconRegistry} from "@angular/material/icon";

const ICONS = [
    "add",
    "card",
    'bin',
    "chevron-down",
    "clear",
    "copy",
    "new_open",
    "done",
    "dots-vert",
    "download",
    "download_cl",
    "edit",
    "filter",
    "help",
    "history",
    "list",
    "menu",
    "move",
    "refresh",
    "search",
    "settings",
    "star",
    "stats",
    "image",
    "trash",
];

/**
 * Loads the raw SVG content of an icon by name (or null if not available).
 * Only provided in the server bundle (AppServerModule) so that SSR renders
 * icons inline from disk instead of fetching every icon over HTTP on each
 * page render (a fresh MatIconRegistry is created per render).
 */
export type AsbSvgIconLoader = (iconName: string) => string | null;

export const ASB_SVG_ICON_LOADER =
    new InjectionToken<AsbSvgIconLoader>("ASB_SVG_ICON_LOADER");

// Process-wide cache: each icon file is read from disk at most once per process.
const svgLiteralCache = new Map<string, string | null>();

function inlineLiteral(loader: AsbSvgIconLoader, icon: string): string | null {
    if (!svgLiteralCache.has(icon)) {
        let content: string | null = null;
        try {
            content = loader(icon) || null;
        } catch (e) {
            content = null;
        }
        svgLiteralCache.set(icon, content);
    }
    return svgLiteralCache.get(icon) || null;
}

@NgModule({
    providers: [
        MatIconRegistry,
        HttpClientModule,
    ],
    exports: [
        HttpClientModule,
    ]
})
export class AsbAppIconsModule {

    constructor(iconRegistry: MatIconRegistry, sanitizer: DomSanitizer,
                @Optional() @Inject(ASB_SVG_ICON_LOADER) iconLoader: AsbSvgIconLoader | null) {
        for (const icon of ICONS) {
            const literal = iconLoader ? inlineLiteral(iconLoader, icon) : null;
            if (literal) {
                // Inline registration: no HTTP request is made while rendering.
                iconRegistry.addSvgIconLiteral(icon, sanitizer.bypassSecurityTrustHtml(literal));
            } else {
                iconRegistry.addSvgIcon(
                    icon,
                    sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${icon}.svg`)
                );
            }
        }
    }
}
