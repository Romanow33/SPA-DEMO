import { createApp } from 'vue'
import App from './App.vue'
import { injectImportMap } from './spaFactory/importMapFactory'
import { registerMfeApps } from './spaFactory/mfeRegister'
import MICRO_FRONT_ENDS from './spaFactory/mfeDictionary'
import { router } from './router'

// MFE - INITIALIZATION

injectImportMap()
registerMfeApps(MICRO_FRONT_ENDS, { msg: "hola!" })

createApp(App).use(router).mount('#app')
