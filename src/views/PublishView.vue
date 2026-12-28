<script setup>
import { reactive,ref } from 'vue'
import { useRouter } from 'vue-router'
import { createBlog } from "../api/blog.js";
import MediaUploader from "../components/MediaUploader.vue";

const router = useRouter();
const form = reactive({
  content: '',
  mediaUrls:[]
})

const uploading = ref(false)
const submitting = ref(false)
const errorMessage = ref('')

//发布博客
async function handlePublish() {

  if (uploading.value || submitting.value) return

  errorMessage.value = ''

  const content = form.content.trim()
  if (!content) {
    errorMessage.value = '请输入博客内容'
    return
  }
  if (content.length > 150) {
    errorMessage.value = '博客内容最多150个字符'
    return
  }

  submitting.value = true

  try {

    await createBlog({
      content: content,
      mediaUrls:[...form.mediaUrls]
    })

    await router.replace('/')

  } catch (error) {
    errorMessage.value =
        error.response?.data?.msg || '发布博客失败'
  } finally {
    submitting.value = false
  }


}
</script>

<template>
  <div class="container py-4">
    <div class="card shadow-sm border-0 mx-auto"
         style="max-width: 800px">
      <div class="card-body p-4">
        <h3 class="fw-bold mb-4">发布博客</h3>
        <div
            v-if="errorMessage"
            class="alert alert-danger mb-4"
            role="alert">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handlePublish">

          <fieldset :disabled="submitting">
            <!-- 博客内容 -->
            <div class="mb-4">
              <label class="form-label" for="content">博客内容</label>
              <textarea
                  id="content"
                  v-model.trim="form.content"
                  class="form-control"
                  rows="4"
                  maxlength="150"
                  placeholder="记录此刻的想法..."
                  required>

                </textarea>
              <div class="text-end text-secondary mt-2">
                {{ form.content.length }}/150
              </div>

            </div>
            <!-- 媒体上传 -->
            <MediaUploader
                v-model="form.mediaUrls"
                @uploading="uploading =$event"
            />

          </fieldset>
          <div class="d-flex justify-content-end gap-2 mt-4">
            <RouterLink to="/" class="btn btn-secondary">
              取消
            </RouterLink>
            <button
                type="submit"
                class="btn btn-primary px-4"
                :disabled="uploading||submitting">
              {{ submitting ? '发布中...' : '发布' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>