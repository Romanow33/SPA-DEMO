import { registerApplication, start } from "single-spa";
import type { MICROFRONTEND } from "./mfeDictionary";

export function registerMfeApps(mfes: MICROFRONTEND[], customProps: any) {
    mfes.forEach(mfe => {
        registerApplication({
            name: mfe.id,
            app: async () => {
                try {
                    const mod = await System.import(mfe.id)
                    return mod
                } catch (error) {
                    console.log(error)
                    console.log("[FAIL REGISTER MFE]:", mfe.id)
                }
            },
            activeWhen: [
                `/${mfe.basePath}`,
                location => location.pathname.startsWith(mfe.basePath)
            ],
            customProps: {
                ...customProps
            }
        })
    })
    start()
}