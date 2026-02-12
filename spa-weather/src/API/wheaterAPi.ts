import axios from 'axios';

const WEATHER_API = axios.create({
    baseURL: import.meta.env.VITE_API_WEATHER_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

export default WEATHER_API