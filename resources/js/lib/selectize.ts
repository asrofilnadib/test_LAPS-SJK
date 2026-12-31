/**
 * Beberapa lib (termasuk tooling dev) mengiterasi `document.styleSheets` dan
 * memanggil `cssRules` — sheet dari font CDN (cross-origin) memicu SecurityError.
 */
function guardCrossOriginStyleSheetRules(): void {
    if (typeof CSSStyleSheet === 'undefined') {
        return;
    }

    const cssRulesDescriptor = Object.getOwnPropertyDescriptor(
        CSSStyleSheet.prototype,
        'cssRules',
    );

    if (!cssRulesDescriptor?.get) {
        return;
    }

    const originalCssRulesGet = cssRulesDescriptor.get;

    Object.defineProperty(CSSStyleSheet.prototype, 'cssRules', {
        ...cssRulesDescriptor,
        get(this: CSSStyleSheet) {
            try {
                return originalCssRulesGet.call(this);
            } catch {
                return [] as unknown as CSSRuleList;
            }
        },
    });

    const rulesDescriptor = Object.getOwnPropertyDescriptor(
        CSSStyleSheet.prototype,
        'rules',
    );

    if (rulesDescriptor?.get) {
        const originalRulesGet = rulesDescriptor.get;

        Object.defineProperty(CSSStyleSheet.prototype, 'rules', {
            ...rulesDescriptor,
            get(this: CSSStyleSheet) {
                try {
                    return originalRulesGet.call(this);
                } catch {
                    return [] as unknown as CSSRuleList;
                }
            },
        });
    }
}

guardCrossOriginStyleSheetRules();

import '@selectize/selectize/dist/js/selectize.js';
import $ from 'jquery';

export { $ };