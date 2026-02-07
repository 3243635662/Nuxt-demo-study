<!-- 首页的模块卡片 -->
<template>
  <div
    class="p-6 bg-white rounded-3xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
  >
    <!-- 展示图标 -->
    <div
      class="flex justify-center items-center mb-6 w-16 h-16 rounded-2xl"
      :class="iconColorClass"
    >
      <Icon :name="icon" class="w-8 h-8" />
    </div>
    <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
      {{ title }}
    </h3>
    <p class="mb-6 leading-relaxed text-slate-500">
      {{ description }}
    </p>
    <div class="flex flex-wrap gap-2">
      <template v-for="link in links" :key="link.to">
        <NuxtLink
          v-if="link.show"
          :to="link.to"
          class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
        >
          {{ link.text }}
          <Icon name="tdesign:arrow-right" class="w-4 h-4" />
        </NuxtLink>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LinkItemType } from "~/shared/types/home";

interface ModuleCardProps {
  icon: string;
  title: string;
  description: string;
  iconColorClass: string;
  links: LinkItemType[];
}

withDefaults(defineProps<ModuleCardProps>(), {
  icon: "tdesign:data-base",
  title: " 模块",
  description: " 学习如何使用 Nuxt 3 构建应用程序",
  iconColorClass: "text-violet-500 bg-violet-50",
});
</script>
