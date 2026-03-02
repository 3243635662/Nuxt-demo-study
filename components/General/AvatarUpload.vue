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
import type { AvatarSize } from "#ui/types";

interface Props {
  modelValue?: string; // 当前头像 URL
  defaultValue?: string; // 默认头像 URL
  alt?: string;
  size?: AvatarSize;
  uploadFn?: (file: File) => Promise<string>; // 上传函数，返回图片 URL
}

const props = withDefaults(defineProps<Props>(), {
  alt: "Avatar",
  size: "xl",
});

defineOptions({
  inheritAttrs: false,
});

const toast = useToast();
const isUploading = ref(false);
const tempUrl = ref("");
const fileInput = useTemplateRef<HTMLInputElement>("fileInput");

// 计算当前显示的头像 URL
const currentUrl = computed(() => {
  return tempUrl.value || props.modelValue || props.defaultValue || "";
});

const handleClick = () => {
  if (isUploading.value) return;
  fileInput.value?.click();
};

const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (!file) {
    toast.add({
      icon: "tdesign:image-error",
      title: "错误！",
      description: "请选择图片文件",
      color: "red",
    });
    return;
  }

  // 释放之前的临时 URL
  if (tempUrl.value) {
    URL.revokeObjectURL(tempUrl.value);
  }

  // 显示本地预览
  tempUrl.value = URL.createObjectURL(file);
  isUploading.value = true;

  // 执行上传
  if (props.uploadFn) {
    try {
      await props.uploadFn(file);
    } catch (error: any) {
      // 上传失败，恢复默认头像
      tempUrl.value = "";
      toast.add({
        icon: "heroicons:exclamation-circle-20-solid",
        title: "上传失败",
        description: error.message || "头像上传失败，请重试",
        color: "red",
      });
    } finally {
      isUploading.value = false;
      // 清空 input，允许重复选择同一文件
      target.value = "";
    }
  } else {
    isUploading.value = false;
  }
};

onUnmounted(() => {
  if (tempUrl.value) {
    URL.revokeObjectURL(tempUrl.value);
  }
});
</script>
