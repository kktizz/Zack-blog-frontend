<script setup>
import { computed } from "vue";


const props = defineProps({
  current:{
    type: Number,
    default: 1
  },
  pages:{
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['change'])

//计算需要的页码，最多显示5页
const pageNumbers = computed(() => {
  const start = Math.max(
      1,
      Math.min(props.current-2 , props.pages-4)
  );

  return Array.from({
        length: Math.min(5, props.pages)},
      (_, index) => start + index
  )
})

//切换页码
function changePage(page) {

  if (page < 1 ||
      page > props.pages ||
      page === props.current ) {
    return
  }
  emit('change', page)
}

</script>

<template>
  <div class="pagination justify-content-center">
    <!-- 上一页 -->
    <li class="page-item"
        :class="{'disabled': current <= 1}">
      <button
        class="page-link"
        :disabled="current <= 1"
        @click="changePage(current - 1)">
        上一页
      </button>

    </li>
    <!-- 页码 -->
    <li
      v-for="page in pageNumbers"
      :key="page"
      class="page-item"
      :class="{'active': page === current}">

      <button
        class="page-link"
        :aria-current="page === current ? 'page' : undefined "
        @click="changePage(page)">
        {{ page }}
      </button>

    </li>


    <!-- 下一页 -->
    <li class="page-item"
        :class="{'disabled': current >= pages}">
      <button
        class="page-link"
        :disabled="current >= pages"
        @click="changePage(current + 1)">
        下一页
      </button>
    </li>

  </div>

</template>

<style scoped>

</style>