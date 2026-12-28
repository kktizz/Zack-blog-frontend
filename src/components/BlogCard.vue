<script setup>
import { computed } from 'vue'

const props = defineProps({
    blog: {
        type: Object,
       required: true
    }
})

//筛选图片
const images = computed(() =>(
  props.blog.mediaList || [])
  .filter(item => item.mediaType === 'image')
)
  //筛选视频
const videos = computed(() =>(
  props.blog.mediaList || [])
  .filter(item => item.mediaType === 'video')
)
//格式化发布时间
function formatTime(time) {
  if (!time) {
    return ''
  }
  return new Date(time).toLocaleString('zh-CN')
}
</script>

<template>
  <article class="card border-0 shadow-sm mb-3">

    <div class="card-body p-4">

      <div class="d-flex align-items-center mb-3">

        <img
          v-if="blog.avatar"
          :src="blog.avatar"
          class="blog-avatar"
          alt="用户头像">

        <div v-else class="default-avatar">
          <i class="bi bi-person-fill"></i>
        </div>

        <div class="ms-3">
          <div class="fw-bold">
            {{blog.nickname}}
          </div>

          <small class="text-secondary">
            {{formatTime(blog.createdAt)}}
          </small>
        </div>

      </div>
<!-- 博客正文 -->
      <p class="blog-content">
        {{blog.content}}
      </p>

      <!-- 博客图片 -->
      <div
        v-if="images.length"
        class="media-grid mb-3"
        :class="{
          'single-image': images.length === 1,
          'double-image': images.length === 2
        }">
        <a
          v-for="image in images"
          :key="image.id"
          :href="image.mediaUrl"
          target="_blank"
          rel="noopener noreferrer">


          <img
            :src="image.mediaUrl"
            class="blog-image"
            alt="博客配图"
            loading="lazy">

        </a>

      </div>

      <!-- 博客视频 -->
      <video
        v-for="video in videos"
        :key="video.id"
        :src="video.mediaUrl"
        class="blog-video"
        controls
        playsinline
        preload="metadata">

      </video>

      <div v-if="$slots.actions" class="border-top mt-3 pt-3">
        <slot name="actions" />
      </div>


    </div>
  </article>

</template>

<style scoped>
.blog-avatar,
.default-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  flex-shrink: 0;
}

.blog-avatar{
  object-fit: cover;
}

.default-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e9ecef;
  color: #6c757d;
  font-size: 24px;
}
.blog-content{
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
.media-grid{
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 8px;
}

.double-image{
  grid-template-columns: repeat(2,minmax(0,1fr));
}
.blog-image{
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 8px;
}
.single-image .blog-image{
  aspect-ratio: 4/3;
  max-height: 360px;
}

.blog-video {
  width: 100%;
  max-height: 480px;
  border-radius: 8px;
  background-color: #000;
}
.single-image {
  grid-template-columns: 1fr;
}



</style>