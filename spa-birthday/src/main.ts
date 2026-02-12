import singleSpaVue from 'single-spa-vue'
import { createApp, h } from 'vue'
import App from './App.vue'

const vueLifeCycles = singleSpaVue({
    createApp,
    appOptions: {
        render: () => h(App),
        el: "#microfrontend-container",
    },
    replaceMode: true,
    handleInstance: (_app, props) => {
        console.log('MFE REGISTERED!')
        console.log(props)
    }
})

export const { bootstrap, mount, unmount } = vueLifeCycles;