<script setup>
import { ref, onMounted } from "vue";
import { getMyBlogs,deleteBlog } from "../api/blog";
import BlogCard from "../components/BlogCard.vue";
import Pagination from "../components/Pagination.vue";

const blogs = ref([])
const current = ref(1)
const pages = ref(0)
const total =ref(0)

const loading = ref(false)
const deletingId = ref(null)
const errorMessage = ref('')

// 获取我的博客列表
async function loadBlogs(page=1) {

  if (loading.value) return

  loading.value = true
  errorMessage.value = ''

  try {
    const result = await getMyBlogs(page, 10)

    blogs.value = result.records
    current.value = result.current
    pages.value = result.pages
    total.value = result.total
  } catch (error) {

    errorMessage.value =
        error.response?.data?.msg || '获取博客列表失败'

  } finally {

    loading.value = false
  }
}

// 删除博客
async function handleDelete(id) {
  if (deletingId.value === id) {
    deletingId.value = null
    return
  }

  if (!confirm('确认删除博客吗？')) {
    return
  }
  deletingId.value = id
  errorMessage.value = ''

  try {

    await deleteBlog(id)

    //当前只剩一条博客，需要切换到上一页
    const page =blogs.value.length === 1 && current.value > 1
        ? current.value - 1
        : current.value

    await loadBlogs(page)

  } catch (error) {

    errorMessage.value =
        error.response?.data?.msg || '删除博客失败'

  } finally {

    deletingId.value = null
  }
}

onMounted(() => {
  loadBlogs()
})

</script>

<template>
  <main class="container py-4">
    <div class="my-blogs mx-auto">
      <header class="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 class="fw-bold mb-1">我的博客</h2>
          <span class="text-secondary">
            {{ total }} 条博客
          </span>

        </div>

        <RouterLink to="/publish" class="btn btn-primary">
          <i class="bi bi-plus-lg me-1"></i>
          发布博客
        </RouterLink>


      </header>

      <div v-if="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>

      <div v-else-if="blogs.length === 0 && !errorMessage"
           class="text-center text-secondary py-5">
        暂无发布博客
      </div>

      <template v-else>

        <BlogCard
            v-for="blog in blogs"
            :key="blog.id"
            :blog="blog" >

        <template #actions>
          <div class="d-flex justify-content-end gap-2">

            <RouterLink
                :to="{
                  name: 'editBlog',
                  params: { blogId: blog.id }
                }"
                class="btn btn-outline-primary btn-sm">

              <i class="bi bi-pencil me-1"></i>
              编辑

            </RouterLink>

            <button
                type="button"
                class="btn btn-outline-danger btn-sm"
                :disabled="deletingId !== null"
                @click="handleDelete(blog.id)">

              <i class="bi bi-trash me-1"></i>
              {{ deletingId === blog.id ? '删除中...' : '删除' }}

            </button>

          </div>

      </template>

        </BlogCard>


        <Pagination
            v-if="deletingId === null"
            :current="current"
            :pages="pages"
            @change="loadBlogs"
            />

      </template>


    </div>

  </main>

</template>

<style scoped>
.my-blogs{
  max-width: 800px;
}

</style>