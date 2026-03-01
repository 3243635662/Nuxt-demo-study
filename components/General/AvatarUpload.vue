<template>
  <div
    class="inline-flex overflow-hidden relative rounded-full"
    :class="[$attrs.class, isUploading ? 'cursor-wait' : 'cursor-pointer']"
    @click="handleClick"
  >
    <UAvatar :src="currentUrl" :alt="alt" :size="size" />

    <div
      v-if="!isUploading"
      class="flex absolute inset-0 flex-col justify-center items-center text-white opacity-0 transition-opacity duration-200 hover:opacity-100 bg-black/45"
    >
      <UIcon name="mdi:camera" class="w-5 h-5" />
      <span class="mt-1 text-xs">更换头像</span>
    </div>

    <div
      v-else
      class="flex absolute inset-0 flex-col gap-1 justify-center items-center text-white bg-black/70"
    >
      <UIcon name="mdi:loading" class="w-6 h-6 animate-spin" />
      <span class="text-xs">上传中...</span>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden"
      @change="handleFileChange"
    />
  </div>
</template>

<script setup lang="ts">
const toast = useToast();
import type { AvatarSize } from "#ui/types";
interface Props {
  modelValue?: string;
  defaultValue?: string; // 默认头像 URL
  alt?: string;
  size?: AvatarSize;
  uploadFn?: (file: File) => Promise<string>; // 上传函数
}

const props = withDefaults(defineProps<Props>(), {
  alt: "Avatar",
  size: "xl",
});

defineOptions({
  inheritAttrs: false,
});

const emit = defineEmits<{
  "update:modelValue": [url: string]; // url更新时触发
  change: [file: File]; // 文件选择时触发
  success: [url: string]; // 上传成功触发
  error: [message: string]; // 上传失败触发
}>();
const uploadedUrl = ref("");
const isUploading = ref(false);
const tempUrl = ref("");
const fileInput = useTemplateRef<HTMLInputElement>("fileInput");
const currentUrl = computed(() => {
  return tempUrl.value || props.modelValue || props.defaultValue || "";
});
const handleClick = () => {
  if (isUploading.value) return;
  fileInput.value?.click();
};

const handleFileChange = async (event: Event) => {
  isUploading.value = true;
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) {
    toast.add({
      icon: "tdesign:image-error",
      title: "错误！",
      description: "请重新选择",
      color: "red",
    });
    isUploading.value = false;
    return;
  }
  tempUrl.value = URL.createObjectURL(file);
  emit("change", file);
  // 执行上传
  if (props.uploadFn) {
    try {
      const url = await props.uploadFn(file);
      uploadedUrl.value = url;
      emit("update:modelValue", url);
    } catch (error: any) {
      emit("error", error.message);
    } finally {
      isUploading.value = false;
    }
  } else {
    emit("success", tempUrl.value);
    isUploading.value = false;
  }
};
onMounted(() => {
  URL.revokeObjectURL(tempUrl.value);
});
</script>
