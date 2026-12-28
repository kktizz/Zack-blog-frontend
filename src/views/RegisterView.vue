<script setup>
import { reactive,ref } from "vue";
import { useRouter } from "vue-router";
import { register } from "../api/user";
const router = useRouter();
const form = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  email: ''
})
const loading = ref(false);
const errorMessage = ref('');

// 注册
async function handleRegister() {
  errorMessage.value = '';
  // 校验表单
  if (form.password !== form.confirmPassword) {
    errorMessage.value = '两次输入密码不一致';
    return;
  }

  loading.value = true;

  try {
    await register({
      username: form.username,
      password: form.password,
      nickname: form.nickname,
      email: form.email
    });
    // 注册成功后跳转到登录页
    router.push('/login');
  }
  catch (error) {
    errorMessage.value =
        error.response?.data?.msg || '注册失败,请稍后重试';
  }
  finally {
    loading.value = false;
  }
}

</script>

<template>
  <div class="container py-5">
    <div class="card border-0 shadow-sm mx-auto"
         style="max-width: 480px;">
      <div class="card-body p-4 p-md-5">
        <h2 class="text-center fw-bold mb-4">
          用户注册
        </h2>
        <div v-if="errorMessage"
             class="alert alert-danger"
             role="alert">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleRegister">
          <div class="mb-3">
            <label class="form-label" for="username">用户名</label>
            <input
              id="username"
              v-model.trim="form.username"
              class="form-control"
              minlength="3"
              maxlength="20"
              autocomplete="username"
              required>

            <div class="mb-3">
              <label class="form-label" for="nickname">昵称</label>
              <input
                id="nickname"
                v-model.trim="form.nickname"
                class="form-control"
                maxlength="50"
                required>
            </div>
            <div class="mb-3">
              <label class="form-label" for="email">邮箱</label>
              <input
                id="email"
                v-model.trim="form.email"
                class="form-control"
                required>
            </div>

          </div>
          <div class="mb-3">
            <label class="form-label" for="password">密码</label>
            <input
              id="password"
              v-model.trim="form.password"
              type="password"
              class="form-control"
              minlength="6"
              maxlength="20"
              autocomplete="new-password"
              required>
          </div>
          <div class="mb-4">
            <label class="form-label" for="confirmPassword">确认密码</label>
            <input
              id="confirmPassword"
              v-model.trim="form.confirmPassword"
              type="password"
              class="form-control"
              autocomplete="new-password"
              required>
          </div>

          <button
            type="submit"
            class="btn btn-primary w-100"
            :disabled="loading">
            {{ loading ? '注册中...' : '注册' }}
            </button>
          </form>

        <div class="text-center mb-3">
          已有账号？
          <router-link to="/login">立即登录</router-link>
        </div>

      </div>
    </div>
  </div>

</template>

<style scoped>

</style>