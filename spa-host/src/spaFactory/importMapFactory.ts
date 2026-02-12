import MICRO_FRONT_ENDS, { type MICROFRONTEND } from "./mfeDictionary";

function generateImportMap() {
    const imports: Record<string, string> = {};

    MICRO_FRONT_ENDS.forEach((mfe: MICROFRONTEND) => {
        imports[mfe.id] = mfe.url
    })

    return {
        imports
    }
}

export function injectImportMap() {
    const importMap = generateImportMap()
    const injectable = document.createElement('script')

    injectable.type = 'systemjs-importmap'
    injectable.textContent = JSON.stringify(importMap, null, 2)
    document.head.appendChild(injectable)
}