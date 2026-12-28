<script setup>
import { ref,computed } from "vue";
import { uploadFile } from "../api/file.js";

const props = defineProps({
  modelValue: {
    type: Array,
    default:() => [],
  }
})

const emit = defineEmits(['update:modelValue','Uploading'])

const uploading = ref(false);
const errorMessage = ref('');

//判断是否是视频
function  isVideo(url) {
  return /\.(mp4|webm)$/i.test(url);
}
//统计图片和视频数量
const imageCount = computed(() =>
    props.modelValue.filter(url => !isVideo(url)).length
)
const videoCount = computed(() =>
    props.modelValue.filter(url => isVideo(url)).length
)
//选择上传文件
async function handleUpload(event) {
  const files = Array.from(event.target.files || []);

  event.target.value = '';
  errorMessage.value = '';

  if (files.length === 0 || uploading.value) return
  let images = imageCount.value;
  let videos = videoCount.value;

  //上传前校验
  for(const file of files) {
    const extension = file.name.split('.').pop().toLowerCase();
    if (['jpg','jpeg','png','gif','webp'].includes(extension)) {
      images++

      if (file.size>1024*1024*10) {
        errorMessage.value = '图片大小不能超过10MB';
        return;
      }

    } else if (['mp4','webm'].includes(extension)) {
      videos++

      if (file.size>1024*1024*100) {
        errorMessage.value = '视频大小不能超过100MB';
        return;
      }
    }else {
      errorMessage.value = '不支持的文件类型';
      return;
    }
  }

  if (images>9||videos>1) {
    errorMessage.value = '最多上传9张图片和1个视频';
    return;
  }

  uploading.value = true;
  emit('Uploading',true);

  const urls = [...props.modelValue];

  try {
    for (const file of files) {
      const result = await uploadFile(file);
      urls.push(result.url);
      emit('update:modelValue',[...urls]);
  }

}catch (error) {

  errorMessage.value =
      error.response?.data?.msg || '文件上传失败';

}finally {

    uploading.value = false;
    emit('Uploading',false);


  }


}
//移除附件
function removeMedia(index) {
  const urls = props.modelValue.filter(
      (_,i) => i !== index)

  emit('update:modelValue',urls);
}


</script>

<template>
  <div>

    <div class="d-flex justify-content-between mb-2">
      <label for="media-files" class="form-label">
        媒体附件
      </label>

      <small class="text-secondary">
        图片 {{ imageCount }}/9，视频 {{ videoCount }}/1
      </small>
    </div>

    <!-- 文件选择 -->
    <input
        id="media-files"
        type="file"
        class="form-control"
        accept=".jpg,.jpeg,.png,.webp,.gif,.mp4,.webm"
        multiple
        :disabled="uploading"
        @change="handleUpload"
    >

    <div v-if="uploading" class="text-primary mt-2">
      <span class="spinner-border spinner-border-sm"></span>
      正在上传文件...
    </div>

    <div v-if="errorMessage" class="text-danger mt-2"
         role="alert">
      {{ errorMessage }}
    </div>

    <!-- 媒体预览 -->
    <div class="preview-grid mt-3">

      <div
          v-for="(url, index) in modelValue"
          :key="url"
          class="position-relative">

        <video
            v-if="isVideo(url)"
            :src="url"
            class="media-preview"
            controls
            preload="metadata">
        </video>

        <img
            v-else
            :src="url"
            class="media-preview"
            alt="图片预览">

        <button
            type="button"
            class="btn btn-dark btn-sm remove-button"
            :disabled="uploading"
            aria-label="移除附件"
            @click="removeMedia(index)">
          <i class="bi bi-x-lg"></i>
        </button>

      </div>
    </div>
  </div>
</template>

<style scoped>
.preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 10px;
}
.media-preview{
  width: 100%;
  aspect-ratio: 1/2;
  object-fit: cover;
  border-radius: 8px;
  background-color: #4b24ae;
}
.remove-button{
  position: absolute;
  top: 5px;
  right: 5px;
}


</style>