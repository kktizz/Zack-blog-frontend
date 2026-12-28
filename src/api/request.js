import axios from "axios";
import { useUserStore } from "../stores/user.js";


const request = axios.create({
    baseURL: '/api',
    timeout: 10000,
})

//判断是否为公开博客查询接口
function isPublicBlogRequest(config) {
    return config.method?.toLowerCase() === 'get' &&
        (config.url === '/blog' ||
            config.url?.startsWith('/blog/detail/'))
}

//请求拦截器
request.interceptors.request.use(
    // 在发送请求之前做些什么
    config => {
        const token = localStorage.getItem('token');

        if (token &&
        config.url !== '/user/login' &&
        config.url !== '/user/register') {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config

    })

// 响应拦截器
request.interceptors.response.use(
    response => response.data,

    async error => {

        const config = error.config
        const authorization = config?.headers?.get('Authorization')

        // 处理Token失效
        if (error.response?.status === 401 &&
            authorization?.startsWith('Bearer ')) {

            const token = localStorage.getItem('token')

            if (authorization === `Bearer ${token}`) {
                useUserStore().logout()
            }

            // 公开博客接口重新以游客身份请求
            if (isPublicBlogRequest(config)) {

                config.headers.delete('Authorization')

                return request(config)
            }

            // 受保护页面跳转登录
            if (!localStorage.getItem('token')) {

                const { default: router } =
                    await import('../router/index.js')

                const route = router.currentRoute.value

                if (route.meta.requiresAuth) {
                    await router.replace({
                        name: 'login',
                        query: { redirect: route.fullPath }
                    })
                }
            }
        }

        return Promise.reject(error)
    }
)

export default request;
