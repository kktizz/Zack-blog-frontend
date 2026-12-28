<script setup>
import {reactive,ref} from "vue";
import {useRouter, useRoute} from "vue-router";
import {useUserStore} from "../stores/user";
import {login} from "../api/user";

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const form = reactive({
  username: '',
  password: ''
  })
const loading = ref(false);
const errorMessage = ref('');

//处理登录
async function handleLogin() {
  loading.value = true;
  errorMessage.value = '';

  try {
    //调用后端登录接口，获取登录凭证
    const result = await login(form);
    //保存登录状态
    userStore.saveLogin(result);
    //登录后跳转
    const redirect = route.query.redirect

    if (typeof redirect === "string"&&
    redirect.startsWith("/")&&
    !redirect.includes("//")) {
      await router.replace(redirect);
    } else {
      await router.replace('/');
    }

  } catch (error) {
    errorMessage.value =
        error.response?.data?.msg ||
        '登录失败,请稍后重试';
  }
  finally {
    loading.value = false;
  }


}
</script>

<template>
<div class="container py-5">
  <div class="card border-0 shadow-sm mx-auto"
  style="max-width: 440px">

    <div class="card-body p-4 p-md-5">

      <h2 class="text-center fw-bold mb-4">
        用户登录
      </h2>

      <div v-if="errorMessage"
           class="alert alert-danger"
           role="alert">
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="username" class="form-label">
            用户名
          </label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            class="form-control"
            placeholder="请输入用户名"
            autocomplete="username"
            required>
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">
            密码
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            class="form-control"
            placeholder="请输入密码"
            autocomplete="current-password"
            required>
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100"
          :disabled="loading">

          {{ loading ? '登录中...' : '登录' }}

        </button>


      </form>
      <div class="text-center mb-3">
        还没有账号？
        <router-link to="/register">
          立即注册
        </router-link>
      </div>


    </div>
  </div>
</div>
</template>

<style scoped>

</style>