<script setup>
import { reactive, ref, onMounted } from 'vue'
import { getUserInfo, updateUserInfo } from '../api/user'
import { uploadFile } from '../api/file'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()

const form = reactive({
  username: '',
  nickname: '',
  avatar: null,
  email: '',
  bio: ''
})

const loading = ref(true)
const saving = ref(false)
const uploading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// 查询个人资料
async function loadUserInfo() {

  const result = await getUserInfo()

  Object.assign(form, {
    username: result.username,
    nickname: result.nickname,
    avatar: result.avatar,
    email: result.email,
    bio: result.bio || ''
  })

  userStore.setUserInfo(result)
}

// 上传头像
async function handleAvatar(event) {

  const file = event.target.files?.[0]

  event.target.value = ''

  if (!file || uploading.value) return

  errorMessage.value = ''
  successMessage.value = ''

  if (!/\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)) {
    errorMessage.value = '请选择图片文件'
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    errorMessage.value = '头像不能超过10MB'
    return
  }

  uploading.value = true

  try {

    const result = await uploadFile(file)

    form.avatar = result.url

  } catch (error) {

    errorMessage.value =
        error.response?.data?.msg || '头像上传失败'

  } finally {
    uploading.value = false
  }
}

// 保存个人资料
async function handleSave() {

  if (saving.value || uploading.value) return

  errorMessage.value = ''
  successMessage.value = ''
  saving.value = true

  try {

    await updateUserInfo({
      nickname: form.nickname,
      avatar: form.avatar,
      email: form.email,
      bio: form.bio
    })

    successMessage.value = '个人资料修改成功'

    // 重新获取最新资料
    await loadUserInfo()

  } catch (error) {

    errorMessage.value = error.response?.data?.msg ||
        (successMessage.value
            ? '资料已保存，但刷新失败'
            : '个人资料修改失败')

  } finally {
    saving.value = false
  }
}

onMounted(async () => {

  try {
    await loadUserInfo()
  } catch (error) {
    errorMessage.value =
        error.response?.data?.msg || '个人资料加载失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container py-4">

    <div class="card border-0 shadow-sm mx-auto"
         style="max-width: 680px">

      <div class="card-body p-4">

        <h3 class="fw-bold mb-4">个人中心</h3>

        <RouterLink
            to="/my-blogs"
            class="btn btn-outline-primary mb-4">
          <i class="bi bi-journal-text me-1"></i>
          我的博客
        </RouterLink>

        <div v-if="errorMessage" class="alert alert-danger">
          {{ errorMessage }}
        </div>

        <div v-if="successMessage" class="alert alert-success">
          {{ successMessage }}
        </div>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary"></div>
        </div>

        <form v-else-if="form.username"
              @submit.prevent="handleSave">

          <fieldset :disabled="saving || uploading">

            <!-- 头像 -->
            <div class="text-center mb-4">

              <img
                  v-if="form.avatar"
                  :src="form.avatar"
                  class="avatar-preview"
                  alt="个人头像">

              <div v-else class="default-avatar mx-auto">
                <i class="bi bi-person-fill"></i>
              </div>

              <input
                  id="avatar"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.gif"
                  class="d-none"
                  @change="handleAvatar">

              <div class="mt-3">

                <label for="avatar"
                       class="btn btn-outline-primary btn-sm">
                  {{ uploading ? '上传中...' : '更换头像' }}
                </label>

                <button
                    v-if="form.avatar"
                    type="button"
                    class="btn btn-outline-secondary btn-sm ms-2"
                    @click="form.avatar = null">
                  移除头像
                </button>

              </div>

            </div>

            <!-- 用户名 -->
            <div class="mb-3">
              <label class="form-label">用户名</label>
              <input
                  v-model="form.username"
                  class="form-control"
                  readonly>
            </div>

            <!-- 昵称 -->
            <div class="mb-3">
              <label class="form-label">昵称</label>
              <input
                  v-model.trim="form.nickname"
                  class="form-control"
                  maxlength="50"
                  required>
            </div>

            <!-- 邮箱 -->
            <div class="mb-3">
              <label class="form-label">邮箱</label>
              <input
                  v-model.trim="form.email"
                  type="email"
                  class="form-control"
                  maxlength="100"
                  required>
            </div>

            <!-- 个人简介 -->
            <div class="mb-4">
              <label class="form-label">个人简介</label>
              <textarea
                  v-model="form.bio"
                  class="form-control"
                  rows="3"
                  maxlength="200">
              </textarea>
            </div>

          </fieldset>

          <button
              type="submit"
              class="btn btn-primary w-100"
              :disabled="saving || uploading">

            {{ saving ? '保存中...' : '保存修改' }}

          </button>

        </form>

      </div>
    </div>
  </div>
</template>

<style scoped>
.avatar-preview,
.default-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}

.avatar-preview {
  object-fit: cover;
}

.default-avatar {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e9ecef;
  color: #6c757d;
  font-size: 48px;
}
</style>