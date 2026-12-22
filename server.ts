
import 'zone.js/node';

import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr/node';
// TS6 (module es2020/bundler): namespace-импорт export=-модуля больше не
// вызываемый (TS2349) — используем default-импорт (эквивалент на рантайме).
import express from 'express';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AppServerModule } from './src/main.server';
import { REQUEST, RESPONSE } from './src/express.tokens';

// ssr DOM mocks (перенесено со старой реализации на @nguniversal):
// domino НЕ бандлим webpack-ом: минификация переименовывает функции, и таблица
// диспетча domino по c.name ломается (impl.HTMLTemplateElement === undefined).
// Загружаем из node_modules в рантайме.
const domino = eval('require')('domino');
const fs = require('node:fs');
const path = require('node:path');
const distFolderForMock = join(process.cwd(), 'dist/adastra/browser');
const template = fs.readFileSync(path.join(distFolderForMock, 'index.html')).toString();
const win = domino.createWindow(template);
global['window'] = win;
Object.defineProperty(global, 'navigator', { value: win.navigator, configurable: true });
// не реализованные свойства и функции
Object.defineProperty(win.document.body.style, 'transform', {
  value: () => ({ enumerable: true, configurable: true }),
});
global['document'] = win.document;
global['CSS'] = null;
global['Prism'] = null;

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();
  const distFolder = join(process.cwd(), 'dist/adastra/browser');
  const indexHtml = existsSync(join(distFolder, 'index.original.html'))
    ? join(distFolder, 'index.original.html')
    : join(distFolder, 'index.html');

  // Angular 19: CommonEngine проверяет hostname запроса против allowlist
  // (защита от SSRF/DNS-rebinding). Без настройки весь трафик молча
  // деградирует в клиентский рендеринг.
  const commonEngine = new CommonEngine({
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'autosome.org',
      '*.autosome.org',
    ],
  });

  server.set('view engine', 'html');
  server.set('views', distFolder);

  // Example Express Rest API endpoints
  // server.get('/api/**', (req, res) => { });
  // Serve static files from /browser
  server.get('*.*', express.static(distFolder, {
    maxAge: '1y'
  }));

  // All regular routes use the Angular engine
  server.get('*', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap: AppServerModule,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: distFolder,
        providers: [
          { provide: APP_BASE_HREF, useValue: baseUrl },
          { provide: RESPONSE, useValue: res },
          { provide: REQUEST, useValue: req }
],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // PORT may be a Unix domain socket path (production binds nginx to
  // /run/nodejs/<app>.sock). A Unix socket leaves a file on disk: if a previous
  // process was killed without a clean shutdown, that stale file makes listen()
  // fail with EADDRINUSE on the next start. Remove it before binding so restarts
  // are self-healing. TCP ports (numeric) are left untouched.
  if (typeof port === 'string' && !/^\d+$/.test(port)) {
    try {
      fs.unlinkSync(port);
    } catch {
      // ENOENT: nothing to clean up. Any other error is surfaced by listen().
    }
  }

  // Start up the Node server
  // Capture the http.Server so teardown can close (and unlink) the listening handle.
  const server = app().listen(port, () => {
    console.log(`Node Express server listening on ${port}`);
  });

  // Graceful teardown (restored from the pre-@angular/ssr server): closing the
  // listening handle unlinks a Unix domain socket, so a clean shutdown leaves no
  // stale file behind. The short fallback avoids hanging on idle reverse-proxy
  // keep-alive connections; the unlink above is the ultimate safety net.
  const teardown = () => {
    server.close(() => process.exit(0));
    const forceExit = setTimeout(() => process.exit(0), 2000);
    forceExit.unref();
  };
  process.on('SIGTERM', teardown);
  process.on('SIGINT', teardown);
  process.on('SIGQUIT', teardown);
}

// Webpack will replace 'require' with '__webpack_require__'
// '__non_webpack_require__' is a proxy to Node 'require'
// The below code is to ensure that the server is run only when not requiring the bundle.
declare const __non_webpack_require__: NodeRequire;
const mainModule = __non_webpack_require__.main;
const moduleFilename = mainModule && mainModule.filename || '';
if (moduleFilename === __filename || moduleFilename.includes('iisnode')) {
  run();
}

