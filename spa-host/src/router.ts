import { createRouter, createWebHistory } from 'vue-router'
import WelcomePage from './components/WelcomePage.vue'

const routes = [
    {
        path: '/',
        component: WelcomePage
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})
