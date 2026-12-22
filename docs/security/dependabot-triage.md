# Dependabot security-алерты — триаж и план закрытия

Дата снимка: 2026-12-22 (gh api repos/autosome-ru/ASB-frontend/dependabot/alerts?state=open).
Всего открытых алертов: **131** (6 critical, 67 high, 49 medium, 9 low).
Scope: 53 runtime / 78 development. С фикс-версией: 91, без фикса: 40.
Reachability analysis на репозитории отключена (вердикты «disabled» у всех алертов).

## Раскладка по фазам

| Фаза | Алертов | Содержание |
|---|---|---|
| P1 — чистка + overrides (Angular 13 не трогаем) | 80 | удаление мёртвых зависимостей (protractor, tslint/codelyzer, zone, body-parser, ts-node, tsc-watch), bump webpack-bundle-analyzer, overrides (безопасные и рискованные мажоры) |
| P2 — Angular 13→22 + SSR-миграция | 48 | весь Angular-стек без фикса (38) + GHSA-58c5 (@angular/common→19.2.16) + webpack-dev-server (6) + send/serve-static (2); 2 critical @nguniversal SSRF закрываются удалением @nguniversal |
| auto — закроются ресканом | 3 | webpack ×3 (алерт про 5.76.1, фактически 5.114.2 в lock на обеих ветках) |

Крупнейшие dev-цепочки: axios (19) ← localtunnel ← browser-sync ← @nguniversal/builders; tar (18) ← cacache/pacote/node-gyp.
Все рискованные override — dev/build-инструменты, в прод-бандл не попадают.

## Правила отката

Рискованный override, ломающий `npm ci`/`npm run build`/`build:ssr`/smoke, откатывается, алерт dismissится как dev-only с обоснованием, запись — в итоговую таблицу этой модели.

## Алерты

| # | Severity | Пакет | Версия | Scope | Фикс | GHSA | Фаза | Метод закрытия |
|---|---|---|---|---|---|---|---|---|
| 1 | critical | `@nguniversal/common` | 13.0.2 | runtime | — | GHSA-x288-3778-4hhx | P2 | удаление @nguniversal при миграции SSR на @angular/ssr |
| 2 | critical | `@nguniversal/express-engine` | 13.0.2 | runtime | — | GHSA-x288-3778-4hhx | P2 | удаление @nguniversal при миграции SSR на @angular/ssr |
| 3 | critical | `ejs` | 2.7.4 | development | 3.1.7 | GHSA-phwq-j96m-2c2q | P1 | bump webpack-bundle-analyzer 3.9→5.x (ejs 2.x уйдёт) |
| 4 | critical | `form-data` | 2.3.3 | development | 2.5.4 | GHSA-fjxv-7rqg-78g4 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 5 | critical | `piscina` | 3.2.0 | development | 4.9.4 | GHSA-67c8-pqhq-4rmx | P1 | override (рискованный major, с откатом при поломке тулчейна): piscina |
| 6 | critical | `websocket-driver` | 0.7.5 | development | 0.8.0 | GHSA-v36f-rjg3-3v46 | P1 | override (рискованный major, с откатом при поломке тулчейна): websocket-driver |
| 7 | high | `@angular/common` | 13.4.0 | runtime | — | GHSA-39pv-4j6c-2g6v | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 8 | high | `@angular/common` | 13.4.0 | runtime | — | GHSA-48r7-hpm6-gfxm | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 9 | high | `@angular/common` | 13.4.0 | runtime | 19.2.16 | GHSA-58c5-g7wp-6w37 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 10 | high | `@angular/common` | 13.4.0 | runtime | — | GHSA-jhpw-976m-542j | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 11 | high | `@angular/common` | 13.4.0 | runtime | — | GHSA-p3vc-36g9-x9gr | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 12 | high | `@angular/common` | 13.4.0 | runtime | — | GHSA-q6f4-qqrg-jv6x | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 13 | high | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-jj27-h5hq-8x99 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 14 | high | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-jrmj-c5cx-3cw6 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 15 | high | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-v4hv-rgfq-gp49 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 16 | high | `@angular/core` | 13.4.0 | runtime | — | GHSA-jj27-h5hq-8x99 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 17 | high | `@angular/core` | 13.4.0 | runtime | — | GHSA-jrmj-c5cx-3cw6 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 18 | high | `@angular/core` | 13.4.0 | runtime | — | GHSA-prjf-86w9-mfqv | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 19 | high | `@angular/core` | 13.4.0 | runtime | — | GHSA-rgjc-h3x7-9mwg | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 20 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-45q2-gjvg-7973 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 21 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-f67j-2jqw-jpq7 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 22 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-f6mr-pjwc-34m4 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 23 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-gxx4-3xcv-f8qx | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 24 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-hqr9-c56f-3x7f | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 25 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-j3r3-mxqp-r2p4 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 26 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-rfh7-fxqc-q52v | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 27 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-v3p8-whq6-r5jg | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 28 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-vpx6-8pjr-4g3v | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 29 | high | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-xrxm-cp7j-8xf6 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 30 | high | `@angular/router` | 13.4.0 | runtime | — | GHSA-62vg-58rm-qff7 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 31 | high | `@angular/router` | 13.4.0 | runtime | — | GHSA-ff3f-86qr-9cv3 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 32 | high | `@angular/service-worker` | 13.4.0 | runtime | — | GHSA-qxh6-94w6-9r5p | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 33 | high | `adm-zip` | 0.5.18 | development | 0.6.1 | GHSA-7q85-xj36-vmfc | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 34 | high | `adm-zip` | 0.5.18 | development | 0.6.1 | GHSA-j5f4-cc29-5x44 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 35 | high | `adm-zip` | 0.5.18 | development | 0.6.0 | GHSA-xcpc-8h2w-3j85 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 36 | high | `axios` | 0.21.4 | development | 0.31.1 | GHSA-3g43-6gmg-66jw | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 37 | high | `axios` | 0.21.4 | development | 0.30.3 | GHSA-43fc-jf86-j433 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 38 | high | `axios` | 0.21.4 | development | 0.31.1 | GHSA-6chq-wfr3-2hj9 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 39 | high | `axios` | 0.21.4 | development | 0.32.0 | GHSA-j5f8-grm9-p9fc | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 40 | high | `axios` | 0.21.4 | development | 0.30.0 | GHSA-jr5f-v2jv-69x6 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 41 | high | `axios` | 0.21.4 | development | 0.32.0 | GHSA-p92q-9vqr-4j8v | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 42 | high | `axios` | 0.21.4 | development | 0.31.1 | GHSA-pf86-5x62-jrwf | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 43 | high | `axios` | 0.21.4 | development | 0.32.0 | GHSA-pjwm-pj3p-43mv | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 44 | high | `axios` | 0.21.4 | development | 0.31.1 | GHSA-pmwg-cvhr-8vh7 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 45 | high | `decode-uri-component` | 0.2.2 | development | 0.5.1 | GHSA-qr28-fpjm-wq7f | P1 | override (рискованный major, с откатом при поломке тулчейна): decode-uri-component |
| 46 | high | `form-data` | 2.3.3 | development | 2.5.6 | GHSA-hmw2-7cc7-3qxx | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 47 | high | `minimatch` | 3.0.5 | runtime | 3.1.4 | GHSA-23c5-xmqv-rm74 | P1 | override (безопасный minor): minimatch |
| 48 | high | `minimatch` | 3.0.5 | runtime | 3.1.3 | GHSA-3ppc-4f35-3m26 | P1 | override (безопасный minor): minimatch |
| 49 | high | `minimatch` | 3.0.5 | runtime | 3.1.3 | GHSA-7r86-cg39-jmmj | P1 | override (безопасный minor): minimatch |
| 50 | high | `piscina` | 3.2.0 | development | 4.9.3 | GHSA-x9g3-xrwr-cwfg | P1 | override (рискованный major, с откатом при поломке тулчейна): piscina |
| 51 | high | `postcss` | 8.4.5 | runtime | 8.5.12 | GHSA-6g55-p6wh-862q | P1 | override (безопасный minor): postcss |
| 52 | high | `postcss` | 8.4.5 | runtime | 8.5.18 | GHSA-r28c-9q8g-f849 | P1 | override (безопасный minor): postcss |
| 53 | high | `semver` | 7.3.5 | runtime | 7.5.2 | GHSA-c2qf-rxjj-qqgw | P1 | override (безопасный minor): semver |
| 54 | high | `serialize-javascript` | 6.0.2 | development | 7.0.3 | GHSA-5c6j-r48x-rmvq | P1 | override (рискованный major, с откатом при поломке тулчейна): serialize-javascript |
| 55 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-343g-5v7x-x325 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 56 | high | `tar` | 6.2.1 | development | 7.5.7 | GHSA-34x7-hfp2-rc4v | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 57 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-5qxq-cgm8-6j7r | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 58 | high | `tar` | 6.2.1 | development | 8.0.2 | GHSA-7c32-79xj-j3jp | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 59 | high | `tar` | 6.2.1 | development | 7.5.8 | GHSA-83g3-92jg-28cx | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 60 | high | `tar` | 6.2.1 | development | 7.5.3 | GHSA-8qq5-rm4j-mr97 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 61 | high | `tar` | 6.2.1 | development | 7.5.11 | GHSA-9ppj-qmqm-q256 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 62 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-ffhw-4r4q-5cwv | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 63 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-gvrf-jx37-rjv5 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 64 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-hqgx-p3r3-2cfg | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 65 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-mhqm-9wj8-w7r4 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 66 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-mpg7-vg3p-wc3m | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 67 | high | `tar` | 6.2.1 | development | 7.5.10 | GHSA-qffp-2rhf-9h96 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 68 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-qv2w-fc3h-pm27 | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 69 | high | `tar` | 6.2.1 | development | 7.5.4 | GHSA-r6q2-hw4h-h46w | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 70 | high | `tar` | 6.2.1 | development | 8.0.0 | GHSA-wpwg-r92p-fjjh | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 71 | high | `tmp` | 0.0.33 | development | 0.2.6 | GHSA-ph9p-34f9-6g65 | P1 | override (рискованный major, с откатом при поломке тулчейна): tmp |
| 72 | high | `webpack-dev-middleware` | 5.3.0 | development | 7.4.6 | GHSA-g84c-rxfj-3j2c | P1 | override (безопасный minor): webpack-dev-middleware |
| 73 | high | `webpack-dev-middleware` | 5.3.0 | development | 5.3.4 | GHSA-wr3j-pwj9-hqq6 | P1 | override (безопасный minor): webpack-dev-middleware |
| 74 | medium | `@angular/common` | 13.4.0 | runtime | — | GHSA-jfgx-762w-99vr | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 75 | medium | `@angular/common` | 13.4.0 | runtime | — | GHSA-p297-fm68-3q8c | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 76 | medium | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-58w9-8g37-x9v5 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 77 | medium | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-f3m7-gqxr-g87x | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 78 | medium | `@angular/compiler` | 13.4.0 | runtime | — | GHSA-hh8m-fm6v-7cvg | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 79 | medium | `@angular/core` | 13.4.0 | runtime | — | GHSA-692r-grfm-v8x7 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 80 | medium | `@angular/core` | 9.0.0 | development | 10.2.5 | GHSA-c75v-2vq8-878f | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 81 | medium | `@angular/core` | 13.4.0 | runtime | — | GHSA-f3m7-gqxr-g87x | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 82 | medium | `@angular/core` | 13.4.0 | runtime | — | GHSA-hh8m-fm6v-7cvg | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 83 | medium | `@angular/platform-server` | 13.4.0 | runtime | — | GHSA-w739-gvwx-grc3 | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 84 | medium | `@angular/service-worker` | 13.4.0 | runtime | — | GHSA-95qp-cmmw-mgqv | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 85 | medium | `@angular/service-worker` | 13.4.0 | runtime | — | GHSA-gv2q-mqqv-365m | P2 | апгрейд Angular (фиксы в 19.2.16+/20+/22) |
| 86 | medium | `adm-zip` | 0.5.18 | development | 0.6.1 | GHSA-p634-w6r4-rjp2 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 87 | medium | `adm-zip` | 0.5.18 | development | — | GHSA-vwc7-r8mq-g2x9 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 88 | medium | `axios` | 0.21.4 | development | 0.31.0 | GHSA-3p68-rc4w-qgx5 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 89 | medium | `axios` | 0.21.4 | development | 0.33.0 | GHSA-7q8q-rj6j-mhjq | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 90 | medium | `axios` | 0.21.4 | development | 0.32.0 | GHSA-898c-q2cr-xwhg | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 91 | medium | `axios` | 0.21.4 | development | 0.31.0 | GHSA-fvcv-3m26-pcqx | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 92 | medium | `axios` | 0.21.4 | development | 0.31.1 | GHSA-m7pr-hjqh-92cm | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 93 | medium | `axios` | 0.21.4 | development | 0.33.0 | GHSA-mmx7-hfxf-jppx | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 94 | medium | `axios` | 0.21.4 | development | 0.31.1 | GHSA-w9j2-pvgh-6h63 | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 95 | medium | `axios` | 0.21.4 | development | 0.28.0 | GHSA-wf5p-g6vw-rhxx | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 96 | medium | `axios` | 0.21.4 | development | 0.31.1 | GHSA-xx6v-rp6x-q39c | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 97 | medium | `css-what` | 6.2.2 | runtime | 8.1.0 | GHSA-2xp8-p559-r942 | P1 | override (рискованный major, с откатом при поломке тулчейна): css-what |
| 98 | medium | `css-what` | 6.2.2 | runtime | 8.1.0 | GHSA-4x64-245j-54h4 | P1 | override (рискованный major, с откатом при поломке тулчейна): css-what |
| 99 | medium | `css-what` | 6.2.2 | runtime | 8.1.0 | GHSA-9j36-46c5-8qff | P1 | override (рискованный major, с откатом при поломке тулчейна): css-what |
| 100 | medium | `decode-uri-component` | 0.2.2 | development | 0.5.0 | GHSA-vcc3-ghjq-m6fr | P1 | override (рискованный major, с откатом при поломке тулчейна): decode-uri-component |
| 101 | medium | `ejs` | 2.7.4 | development | 3.1.10 | GHSA-ghr5-ch3p-vcr6 | P1 | bump webpack-bundle-analyzer 3.9→5.x (ejs 2.x уйдёт) |
| 102 | medium | `esbuild` | 0.14.22 | development | 0.25.0 | GHSA-67mh-4wv8-2f99 | P1 | override (рискованный major, с откатом при поломке тулчейна): esbuild |
| 103 | medium | `postcss` | 8.4.5 | runtime | 8.4.31 | GHSA-7fh5-64p2-3v2j | P1 | override (безопасный minor): postcss |
| 104 | medium | `postcss` | 8.4.5 | runtime | 8.5.23 | GHSA-fxqj-rqcc-2cmp | P1 | override (безопасный minor): postcss |
| 105 | medium | `postcss` | 8.4.5 | runtime | 8.5.10 | GHSA-qx2v-qp2m-jg93 | P1 | override (безопасный minor): postcss |
| 106 | medium | `qs` | 6.5.6 | development | 6.14.1 | GHSA-6rw7-vpxm-498p | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 107 | medium | `request` | 2.88.2 | development | — | GHSA-p8p7-x288-28g6 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 108 | medium | `semver` | 7.3.5 | runtime | 7.8.6 | GHSA-rfgr-cjwv-66j6 | P1 | override (безопасный minor): semver |
| 109 | medium | `serialize-javascript` | 6.0.2 | development | 7.0.5 | GHSA-qj8w-gfj5-8c6v | P1 | override (рискованный major, с откатом при поломке тулчейна): serialize-javascript |
| 110 | medium | `tar` | 6.2.1 | development | 7.5.16 | GHSA-vmf3-w455-68vh | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 111 | medium | `tar` | 6.2.1 | development | 7.5.18 | GHSA-w8wr-v893-vjvp | P1 | override (рискованный major, с откатом при поломке тулчейна): tar |
| 112 | medium | `terser` | 5.14.2 | development | 5.51.3 | GHSA-6jpm-p5cq-9q44 | P1 | override (безопасный minor): terser |
| 113 | medium | `tough-cookie` | 2.5.0 | development | 4.1.3 | GHSA-72xf-g2v4-qvf3 | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 114 | medium | `uuid` | 3.4.0 | development | 11.1.1 | GHSA-w5hq-g745-h8pq | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 115 | medium | `webpack` | 5.76.1 | development | 5.94.0 | GHSA-4vvj-4cpr-p986 | auto | устарел: в lock-файлах webpack 5.114.2 — закроется ресканом |
| 116 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.1 | GHSA-4v9v-hfq4-rm2v | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 117 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.4 | GHSA-79cf-xcqc-c78w | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 118 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.1 | GHSA-9jgg-88mc-972h | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 119 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.6 | GHSA-f5vj-f2hx-8m93 | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 120 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.6 | GHSA-m28w-2pqf-7qgj | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 121 | medium | `webpack-dev-server` | 4.7.3 | development | 5.2.5 | GHSA-mx8g-39q3-5c79 | P2 | зависимость build-angular 13; фиксы только в 5.2.x — умрёт/обновится с новым тулчейном |
| 122 | medium | `xml2js` | 0.4.23 | development | 0.5.0 | GHSA-776f-qx25-q3cc | P1 | удаление protractor/webdriver-manager или tslint/codelyzer |
| 123 | low | `@babel/core` | 7.17.2 | runtime | 7.29.6 | GHSA-4x5r-pxfx-6jf8 | P1 | override (безопасный minor): @babel/core |
| 124 | low | `@tootallnate/once` | 1.1.2 | development | 2.0.1 | GHSA-vpq2-c234-7xj6 | P1 | override (безопасный minor): @tootallnate/once |
| 125 | low | `axios` | 0.21.4 | development | 0.31.1 | GHSA-xhjh-pmcv-23jw | P1 | override (рискованный major, с откатом при поломке тулчейна): axios |
| 126 | low | `send` | 0.16.2 | development | 0.19.0 | GHSA-m6fv-jmcg-4jfg | P2 | цепочка browser-sync ← @nguniversal/builders — удалится с миграцией SSR |
| 127 | low | `serialize-javascript` | 6.0.2 | development | 7.1.3 | GHSA-m5mm-p8h7-m29v | P1 | override (рискованный major, с откатом при поломке тулчейна): serialize-javascript |
| 128 | low | `serve-static` | 1.13.2 | development | 1.16.0 | GHSA-cm22-4g7w-348p | P2 | цепочка browser-sync ← @nguniversal/builders — удалится с миграцией SSR |
| 129 | low | `tmp` | 0.0.33 | development | 0.2.4 | GHSA-52f5-9888-hmc6 | P1 | override (рискованный major, с откатом при поломке тулчейна): tmp |
| 130 | low | `webpack` | 5.76.1 | development | 5.104.0 | GHSA-38r7-794h-5758 | auto | устарел: в lock-файлах webpack 5.114.2 — закроется ресканом |
| 131 | low | `webpack` | 5.76.1 | development | 5.104.1 | GHSA-8fgc-7cc6-rx7x | auto | устарел: в lock-файлах webpack 5.114.2 — закроется ресканом |

## Ход работ

| Дата | Фаза | Статус |
|---|---|---|
| 2026-12-22 | P0 — smoke-тесты (`npm run smoke`, zero-dep) + триаж-док | baseline зелёный на master: build:ssr ✅, build:ananas ✅, smoke 10/10 (SSR отвечает, mat-icon инлайнится, ngsw.json отдаётся) |
| 2026-12-22 | P1a — удаление мёртвых зависимостей + безопасные overrides | удалены zone@0.3.4, protractor, tslint, codelyzer, body-parser, @angular/language-service, @types/jasminewd2, jasmine-spec-reporter, ts-node, tsc-watch (+ каталог e2e/, targets lint/e2e); webpack-bundle-analyzer → 5.4.3; overrides: postcss 8.5.23, minimatch 3.1.4, semver 7.8.6, @babel/core 7.29.6, terser 5.51.3, webpack-dev-middleware 5.3.4, @tootallnate/once 2.0.1; −208 пакетов; audit 85 → 44 уязвимых пакетов; валидация: build ✅ / ananas ✅ / ssr ✅ / smoke 10/10 ✅ / npm ci ✅ |
| 2026-12-22 | P1b — рискованные overrides + точечные фиксы | overrides: axios 0.33.0, tar 8.0.2, piscina 4.9.4, serialize-javascript 7.1.3, css-what 8.1.0, esbuild 0.25.0, websocket-driver 0.8.0, decode-uri-component 0.5.1, tmp 0.2.7, @babel/runtime 7.29.20; esbuild добавлен в allowScripts (бинарник проверен); scoped-override для webpack в build-angular отменён (сломал сборку: build-angular 13 pin webpack 5.76.1, внутренние пути изменены в 5.114.x) — остаётся остатком до P2; audit: 44 (3c/15h/23m/3l), −41 пакет от baseline; валидация: build ✅ / ananas ✅ / adastra prod + server bundle ✅ / smoke 10/10 ✅ |
| 2026-12-22 | P1 - udacha branch | udacha-specific layer on top of the shared series: AggType widened with "tf"/"cl" (ananastra code already passed these values at runtime - 26 TS errors broke the ananas build on udacha); @types/lodash 4.17.5 pin came from the shared series (master base); udacha history rebuilt: now contains the shared master technical series + branch layer (previously a squash-port of 0d0272e); udacha audit: 44 (3c/15h/23m/3l); validation: build OK / ananas OK / ssr OK / smoke 10/10 OK (ngsw skipped - udacha has no serviceWorker) |
| — | Остаток P2 (ждут обновления тулчейна Angular 14→22 и миграции SSR) | 3 critical: @nguniversal/common + @nguniversal/express-engine (SSRF, runtime), websocket-driver (dev-serve); Angular 13 stack (@angular/*, @angular-devkit/*, @nguniversal/*, angular-bootstrap-md, @ngrx, @ng-bootstrap) — фиксов нет, только обновление; dev-цепочки browser-sync/sockjs/send/serve-static/webpack-dev-server/uuid/ajv умрут вместе с @nguniversal и protractor-наследием; axios 0.33.0 — новое advisory (prototype pollution 0.27.2–0.33.0), dev-only через localtunnel←browser-sync←@nguniversal |
| 2026-12-22 | 2a — angular-bootstrap-md → ng2-charts@3.1.2 + chart.js@3 | разблокирует апгрейд Angular 14+ (angular-bootstrap-md мёртв, алерты только через обновление); barplot/odds-bar/doughnut перенесены на chart.js 3 API; валидация: build ✅ / ananas ✅ / ssr ✅ / smoke 10/10 ✅ |
| 2026-12-22 | 2b-1…3 — Angular 13 → 16 (rxjs 7.5, TS 4.8→5.1, ngrx 14→16, ng-bootstrap 13→15, ng2-charts 4, @nguniversal 14→16) | точечные миграции: defaultProject убран (явные `ng build ad-astra`), initialNavigation enabledBlocking, domino вынесен в прямую зависимость и грузится runtime-require (минифицированный серверный бандл ломал диспетч domino), sass `~`-импорты убраны; на каждой ступени build+ananas+ssr+smoke 10/10 ✅ |
| 2026-12-22 | 2b-4 — Angular 16 → 17 + миграция SSR на @angular/ssr, **@nguniversal удалён** | закрывает 2 critical SSRF-алерта (@nguniversal/common, @nguniversal/express-engine): server.ts переведён на CommonEngine (@angular/ssr/node), domino сохранён через runtime require; Material legacy-* entrypoints → стандартные модули, mat-chip-list → mat-chip-set, sass-темы на @use mat API; @-экранирование в шаблонах (NG5002); build+ananas+ssr+smoke 10/10 ✅ |
| 2026-12-22 | 2b-5…7 — Angular 17 → 20 (TS 5.4→5.9, ngrx 18→20, ng-bootstrap 17→19) | M2 sass API под m2-префиксом; восстановлен HttpClientModule после codemod; skipLibCheck против конфликта @types/node; явные standalone-флазы (compiler по умолчанию standalone с V19); CommonEngine allowedHosts (иначе тихий CSR-фолбэк); ssr/node entrypoint; на каждой ступени build+ananas+ssr+smoke 10/10 ✅ |
| 2026-12-22 | 2b-8 — Angular 20 → 21 | точечные пины 21.2.x, moduleResolution bundler; убран `private` у 16 host-binding-свойств (NG8/pi), удалён мёртвый @HostBinding('snp-header'), tour-template — инлайн-литерал вместо импорта из неэкспортируемого пути ngx-joyride; build+ananas+ssr+smoke 10/10 ✅ |
| 2026-12-22 | 2b-9 — Angular 21 → 22 (+ TypeScript 6) | точечные пины 22.3.x, TS ~6.0.3: TS6 включает strict по умолчанию → `strict: false` в tsconfig.base.json (сохраняет прежнее поведение legacy-кода), `ignoreDeprecations: "6.0"`, убран downlevelIteration; ngx-toastr 15→20.0.5 (CFR-комментарий чист, peer ^21 через overrides на $@angular/* и $rxjs), rxjs → ~7.8.2; **ngx-joyride 2.5.0 патчится postinstall-скриптом** (scripts/patch-node-modules.mjs): ComponentFactoryResolver → публичный createComponent(), идемпотентен, падает при рассинхроне; server.ts — default-импорт express (TS6: namespace-импорт export=-модуля не вызываемый, TS2349); heap build-скриптов 800→4096 МБ (esbuild-бандлер A22 не влазит в 800); NgTemplateOutlet-дженики в mat-table/statistics, $any() для matChipInputFor (Material 22 сузил тип); build+ananas+ssr+smoke 10/10 ✅ |
| 2026-12-22 | 2b — порт на ветку **udacha** (Angular 13 → 22 одним шагом) | per-file 3-way merge (база 2a-master): 72 файла чисто, 6 конфликтов разрешены вручную с сохранением udacha-специфики (роутинг IceKing без future-релиза, палитры $green-udacha/$violet-udacha на M2 API, формулировки ASV/AggType, service worker не возвращается); ng2-charts 3.1.2 → 4.1.1 (chart.js 3 API сохранён); свежая установка + joyride-патч через postinstall; build+ananas+ssr+smoke 10/10 ✅ (ngsw.json корректно пропускается) |
| — | Статус алертов на GitHub | исправления закоммичены локально (master +15, udacha +4), **не запушены** — GitHub ресканит lockfile только после push в default-branch; после push + ресканта Dependabot ожидалось закрытие большинства из 131 открытых алертов; остатки dismiss-аются с обоснованием (dev-only/нет patched-версии/устарели) |
