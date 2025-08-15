import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { appStore } from '../stores/AppStore'

interface RequestConfig extends InternalAxiosRequestConfig {
    requiresAuth?: boolean
}

const api: AxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || '',
})

api.interceptors.request.use(
    (config: RequestConfig) => {
        if (config.requiresAuth !== false && appStore.token) {
            config.headers.Authorization = `Bearer ${appStore.token}`
        }
        return config
    },
    (error) => Promise.reject(error),
)

export default api
