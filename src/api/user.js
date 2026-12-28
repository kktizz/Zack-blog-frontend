import request from './request'

// 登录
export function login(data) {
    return request.post('/user/login', data)
}
// 注册
export function register(data) {
    return request.post('/user/register', data)
}
// 获取用户信息
export function getUserInfo() {
    return request.get('/user/me')
}
// 更新用户信息
export function updateUserInfo(data) {
    return request.put('/user/me', data)
}
//