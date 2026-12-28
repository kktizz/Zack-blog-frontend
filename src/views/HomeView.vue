<script setup>
import { ref ,onMounted} from "vue";
import { getBlogList } from "../api/blog";
import BlogCard from "../components/BlogCard.vue";
import Pagination from "../components/Pagination.vue";

const blogs = ref([]);

const current = ref(1)
const pages = ref(0)
const total = ref(0)

const size = 10

const loading = ref(false)
const errorMessage = ref('')

//加载博客数据
async function loadBlogs(page =1){
  if(loading.value) return

  loading.value = true
  errorMessage.value = ''

  try {
    const result = await getBlogList(page,size)
    blogs.value = result.records
    current.value = result.current
    pages.value = result.pages
    total.value = result.total

    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
  errorMessage.value =
      error.response?.data?.msg ||'博客加载失败'
  } finally {
    loading.value = false
  }
}
//页面挂载后加载数据
onMounted(() => {
  loadBlogs()
})



</script>
<template>

<main class="container py-4">

<div class="blog-feed mx-auto">

  <!-- 首页标题 -->
  <header class="d-flex justify-content-between
                     align-items-center mb-4">

    <div>
      <h2 class="fw-bold mb-1">Z动态</h2>
      <span class="text-secondary">
            共 {{ total }} 条博客
          </span>
    </div>

    <RouterLink to="/publish" class="btn btn-primary">
      <i class="bi bi-plus-lg me-1"></i>
      发布博客
    </RouterLink>

  </header>

  <!-- 加载状态 -->
  <div v-if="loading" class="text-center py-5">
    <div class="spinner-border text-primary"
         role="status">
      <span class="visually-hidden">加载中</span>
    </div>
  </div>

  <!-- 错误状态 -->
  <div v-else-if="errorMessage"
       class="alert alert-danger">

    {{ errorMessage }}

    <button
        class="btn btn-sm btn-outline-danger ms-2"
        @click="loadBlogs(current)">
      重试
    </button>

  </div>

  <!-- 空数据状态 -->
  <div v-else-if="blogs.length === 0"
       class="text-center text-secondary py-5">
    暂无博客
  </div>

  <!-- 博客列表 -->
  <template v-else>

    <BlogCard
        v-for="blog in blogs"
        :key="blog.id"
        :blog="blog"
    />

    <Pagination
        :current="current"
        :pages="pages"
        @change="loadBlogs"
    />

  </template>

</div>
</main>
</template>

<style scoped>
.blog-feed{
  max-width: 800px;
}
</style>