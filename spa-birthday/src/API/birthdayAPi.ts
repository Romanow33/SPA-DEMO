import axios from 'axios';

const BIRTDAY_API = axios.create({
    baseURL: import.meta.env.VITE_API_BIRTHDAY_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

export default BIRTDAY_API