import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
    state: () => ({
        token:localStorage.getItem('token') || '',
        userInfo:JSON.parse(
            localStorage.getItem('userInfo') ||'null'
        )
    }),

    getters:{
        //判断是否登录
        isLoggedIn:state => Boolean(state.token)
    },

    actions:{
        //保存登录信息
        saveLogin(data) {
            this.token = data.token

            localStorage.setItem('token',this.token)

            this.setUserInfo(data)
        },

        //设置用户信息
        setUserInfo(data) {

            this.userInfo = {
                userId: data.userId ?? data.id,
                username: data.username,
                nickname: data.nickname,
                avatar: data.avatar

            }

            localStorage.setItem('userInfo',JSON.stringify(this.userInfo))
        },

        //退出登录
        logout(){
            this.token = ''
            this.userInfo = null
            
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
        }
    }




})
