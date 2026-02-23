<template>
  <div class="flex flex-col min-h-screen bg-gray-100">
    <!-- 顶部导航栏 - 使用组件 -->
    <BackgroundHeader />

    <div class="flex overflow-hidden flex-1">
      <!-- 左侧菜单栏 - 固定不变 -->
      <aside class="flex-shrink-0 w-56 bg-white border-r border-gray-200">
        <UVerticalNavigation :links="links" />
      </aside>

      <!-- 右侧内容区 - 相当于 <router-view>，用 <slot /> 实现 -->
      <main class="overflow-auto flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const links = [
  [
    {
      label: "fanfan",
      avatar: {
        src: "https://ps.ssl.qhimg.com/t02d8464d5cc30b2bca.jpg?t=1769060129169",
      },
      badge: 100,
    },
    {
      label: "主页",
      icon: "i-heroicons-home",
      to: "/NuxtUIBack",
    },
    {
      label: "数据管理",
      icon: "i-heroicons-chart-bar",
      to: "/NuxtUIBack/data",
    },
    {
      label: "业务管理",
      icon: "i-heroicons-command-line",
      to: "/NuxtUIBack/user",
    },
  ],
  [
    {
      label: "提示",
      icon: "i-heroicons-light-bulb",
    },
    {
      label: "帮助",
      icon: "i-heroicons-question-mark-circle",
    },
  ],
];
</script>
