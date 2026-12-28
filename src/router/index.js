import { createRouter, createWebHistory } from 'vue-router'

import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LoginView.vue";
import PublishView from "../views/PublishView.vue";
import ProfileView from "../views/ProfileView.vue";
import RegisterView from "../views/RegisterView.vue";
import MyBlogsView from "../views/MyBlogsView.vue";
import EditBlogView from "../views/EditBlogView.vue";


import { useUserStore } from "../stores/user";



const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/login',
        name: 'login',
        component: LoginView
    },

    {
        path: '/profile',
        name: 'profile',
        component: ProfileView,
        meta:{
            requiresAuth: true
        }
    },
    {
        path: '/publish',
        name: 'publish',
        component: PublishView,
        meta:{
            requiresAuth: true
        }
    },
    
    {
        path: '/register',
        name: 'register',
        component: RegisterView
    },
    {
        path: '/my-blogs',
        name: 'myBlogs',
        component: MyBlogsView,
        meta:{
            requiresAuth: true
        }
    },
    {
        path: '/edit-blog/:blogId',
        name: 'editBlog',
        component: EditBlogView,
        meta:{
            requiresAuth: true
        }
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 路由守卫

router.beforeEach((to) => {
    // 检查路由是否需要登录
    const userStore = useUserStore()

    if (to.meta.requiresAuth && !userStore.isLoggedIn) {
        return {
            name: 'login',
            query: { redirect: to.fullPath }
        }
    }

    return true;
})


export default router;
