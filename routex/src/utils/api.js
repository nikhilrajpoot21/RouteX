import axios from 'axios';

const apiURL = process.env.BaseURL || 'http://localhost:5000' ;

const api = axios.create({
    baseURL : apiURL,
    withCredentials : true
});

export default api;