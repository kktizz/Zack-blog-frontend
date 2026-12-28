<script setup>
import { useUserStore } from './stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

// 退出登录
function logout() {
  userStore.logout()
  router.push('/')
}
</script>

<template>
  <nav class="navbar navbar-expand bg-white border-bottom">
    <div class="container">

      <RouterLink class="navbar-brand fw-bold" to="/">
        Zack Blog
      </RouterLink>

      <div class="navbar-nav ms-auto align-items-center">

        <RouterLink class="nav-link" to="/">
          首页
        </RouterLink>

        <!-- 已登录 -->
        <template v-if="userStore.isLoggedIn">

          <RouterLink class="nav-link" to="/publish">
            发布博客
          </RouterLink>

          <RouterLink class="nav-link" to="/profile">
            个人中心
          </RouterLink>

          <span class="me-3 ms-3">
            {{ userStore.userInfo?.nickname }}
          </span>

          <button
              class="btn btn-outline-danger btn-sm"
              @click="logout">
            退出登录
          </button>

        </template>

        <!-- 未登录 -->
        <template v-else>

          <RouterLink class="nav-link" to="/login">
            登录
          </RouterLink>

          <RouterLink class="nav-link" to="/register">
            注册
          </RouterLink>
        </template>

      </div>
    </div>
  </nav>

  <RouterView />
</template>