export interface MICROFRONTEND {
    id: string;
    name: string;
    basePath: string;
    url: string;
}

const MICRO_FRONT_ENDS: MICROFRONTEND[] = [
    {
        id: "@SPA-DEMO-WEATHER",
        name: "SPA-DEMO-WEATHER",
        basePath: '/weather',
        url: import.meta.env.VITE_API_WEATHER_URL,
    },
    {
        id: "@SPA-DEMO-BIRTHDAY",
        name: "SPA-DEMO-BIRTHDAY",
        basePath: '/birthday',
        url: import.meta.env.VITE_API_BIRTHDAY_URL,
    }
]

export default MICRO_FRONT_ENDS