<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getBlogById, updateBlog } from '../api/blog'
import { useUserStore } from '../stores/user'
import MediaUploader from '../components/MediaUploader.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const blogId = route.params.blogId

const form = reactive({
  content: '',
  mediaUrls: []
})

const loading = ref(true)
const uploading = ref(false)
const saving = ref(false)
const canEdit = ref(false)
const errorMessage = ref('')

// 获取原有博客数据
async function loadBlog() {

  try {

    const result = await getBlogById(blogId)

    // 判断博客归属
    if (result.userId !== userStore.userInfo?.userId) {
      errorMessage.value = '无权编辑这篇博客'
      return
    }

    form.content = result.content

    form.mediaUrls = (result.mediaList || [])
        .map(item => item.mediaUrl)

    canEdit.value = true

  } catch (error) {

    errorMessage.value =
        error.response?.data?.msg || '博客加载失败'

  } finally {
    loading.value = false
  }
}

// 保存修改
async function handleSave() {

  if (!canEdit.value || uploading.value || saving.value) return

  errorMessage.value = ''

  const content = form.content.trim()

  if (!content || content.length > 150) {
    errorMessage.value = '博客内容必须为1至150个字符'
    return
  }

  saving.value = true

  try {

    await updateBlog(blogId, {
      content: content,
      mediaUrls: [...form.mediaUrls]
    })

    await router.replace('/my-blogs')

  } catch (error) {

    errorMessage.value =
        error.response?.data?.msg || '博客修改失败'

  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadBlog()
})
</script>

<template>
  <div class="container py-4">

    <div class="card border-0 shadow-sm mx-auto"
         style="max-width: 800px">

      <div class="card-body p-4">

        <h3 class="fw-bold mb-4">编辑博客</h3>

        <div v-if="errorMessage" class="alert alert-danger">
          {{ errorMessage }}
        </div>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary"></div>
        </div>

        <form v-else-if="canEdit"
              @submit.prevent="handleSave">

          <fieldset :disabled="saving">

            <!-- 博客正文 -->
            <div class="mb-4">

              <label for="content" class="form-label">
                博客正文
              </label>

              <textarea
                  id="content"
                  v-model="form.content"
                  class="form-control"
                  rows="5"
                  maxlength="150"
                  required>
              </textarea>

              <div class="text-end text-secondary mt-2">
                {{ form.content.length }}/150
              </div>

            </div>

            <!-- 复用媒体上传组件 -->
            <MediaUploader
                v-model="form.mediaUrls"
                @uploading="uploading = $event"
            />

          </fieldset>

          <div class="d-flex justify-content-end gap-2 mt-4">

            <RouterLink
                to="/my-blogs"
                class="btn btn-outline-secondary">
              取消
            </RouterLink>

            <button
                type="submit"
                class="btn btn-primary"
                :disabled="saving || uploading">

              {{ saving ? '保存中...' : '保存修改' }}

            </button>

          </div>

        </form>
      </div>
    </div>
  </div>
</template>