import axios from 'axios';
import { ElMessage } from 'element-plus';
import router from '@/router';


const http = axios.create({
    //设置baseURL
    baseURL: 'http://localhost:8000',
    timeout: 10000
})

//axios全局拦截器，在Header中携带token
http.interceptors.request.use(config => {
    config.headers.token = window.sessionStorage.getItem('token');
    return config;
})
export default http;