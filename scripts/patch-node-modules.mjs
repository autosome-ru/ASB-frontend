/**
 * Точечные патчи сторонних пакетов, несовместимых с Angular 22+.
 * Запускается автоматически через postinstall (см. package.json).
 *
 * ngx-joyride@2.5.0: StepDrawerService создаёт компоненты через удалённый
 * в Angular 22 ComponentFactoryResolver. Патч переписывает его на публичный
 * API createComponent() — поведение (рендер шага тура в document.body)
 * сохраняется.
 *
 * Патч идемпотентен; если исходный код пакета изменился и патчен нечего —
 * скрипт падает, чтобы мы заметили это при установке зависимостей.
 */
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

const root = process.cwd();
const files = [
    'node_modules/ngx-joyride/fesm2020/ngx-joyride.mjs',
    'node_modules/ngx-joyride/fesm2015/ngx-joyride.mjs',
    'node_modules/ngx-joyride/esm2020/lib/services/step-drawer.service.mjs',
];

const replacements = [
    // конструктор: убираем resolver-зависимость
    [
        /constructor\(componentFactoryResolver, appRef, injector\) \{\s*this\.componentFactoryResolver = componentFactoryResolver;\s*this\.appRef = appRef;/,
        'constructor(appRef, injector) {\n        this.appRef = appRef;',
    ],
    // draw(): CFR -> createComponent (hostElement = body, как и было с appendChild)
    [
        /const ref = this\.componentFactoryResolver\s*\.resolveComponentFactory\(JoyrideStepComponent\)\s*\.create\(this\.injector\);[\s\S]*?document\.body\.appendChild\(domElem\);/,
        'const ref = i0.createComponent(JoyrideStepComponent, {environmentInjector: this.injector, hostElement: document.body});',
    ],
    // remove(): hostView больше неattach-ился через appRef
    [
        /remove\(step\) \{\s*this\.appRef\.detachView\(this\.refMap\[step\.name\]\.hostView\);\s*this\.refMap\[step\.name\]\.destroy\(\);/,
        'remove(step) {\n        this.refMap[step.name].destroy();',
    ],
    // ɵfac metadata
    [
        /deps: \[\{ token: i0\.ComponentFactoryResolver \}, \{ token: i0\.ApplicationRef \}, \{ token: i0\.Injector \}\]/,
        'deps: [{ token: i0.ApplicationRef }, { token: i0.Injector }]',
    ],
    // class metadata ctorParameters
    [
        /ctorParameters: function \(\) \{ return \[\{ type: i0\.ComponentFactoryResolver \}, \{ type: i0\.ApplicationRef \}, \{ type: i0\.Injector \}\]; \}/,
        'ctorParameters: function () { return [{ type: i0.ApplicationRef }, { type: i0.Injector }]; }',
    ],
];

let patchedAny = false;
for (const rel of files) {
    const abs = join(root, rel);
    if (!existsSync(abs)) {
        console.warn(`[patch-node-modules] пропуск (нет файла): ${rel}`);
        continue;
    }
    const src = readFileSync(abs, 'utf8');
    // патчим только код; sourcemap-хвост (base64) исключаем из проверок
    const smIndex = src.indexOf('//# sourceMappingURL');
    let code = smIndex >= 0 ? src.slice(0, smIndex) : src;
    const tail = smIndex >= 0 ? src.slice(smIndex) : '';
    if (!code.includes('resolveComponentFactory')) {
        console.log(`[patch-node-modules] уже пропатчен: ${rel}`);
        continue;
    }
    for (const [pattern, replacement] of replacements) {
        if (!pattern.test(code)) {
            throw new Error(`[patch-node-modules] паттерн не найден в ${rel}: ${pattern}`);
        }
        code = code.replace(pattern, replacement);
    }
    if (code.includes('ComponentFactoryResolver') || code.includes('resolveComponentFactory')) {
        throw new Error(`[patch-node-modules] в ${rel} остались непатченные ссылки на ComponentFactoryResolver`);
    }
    writeFileSync(abs, code + tail);
    patchedAny = true;
    console.log(`[patch-node-modules] пропатчен: ${rel}`);
}
if (patchedAny || files.some(f => existsSync(join(root, f)))) {
    console.log('[patch-node-modules] готово');
}
