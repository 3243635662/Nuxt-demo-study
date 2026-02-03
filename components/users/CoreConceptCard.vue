<!-- CoreConceptCard.vue  核心概念卡片组件-->
<template>
  <!-- 外盒子 -->
  <div
    class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
  >
    <!-- 图标盒子 -->
    <div
      class="flex justify-center items-center mb-4 w-12 h-12 bg-blue-50 rounded-xl"
    >
      <Icon :name="icon" class="w-6 h-6 text-blue-500" />
    </div>
    <h3 class="mb-2 font-semibold text-slate-800">{{ title }}</h3>
    <p class="mb-2 leading-relaxed text-slate-500">
      <!-- 插槽 里面自己塞代码 -->
      <slot></slot>
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  icon: {
    type: String,
    default: "heroicons:information-circle",
  },
  title: {
    type: String,
    default: "核心概念",
  },
});
</script>

<style scoped lang="scss"></style>
