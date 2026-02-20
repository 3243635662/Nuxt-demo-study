<template>
  <div class="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
    <!-- slogan Section  -->
    <section class="grid gap-8 items-center lg:grid-cols-2 lg:gap-16 lg:py-24">
      <!-- 标语 -->
      <div class="text-center lg:text-left">
        <span
          class="inline-block px-4 py-2 mb-6 text-sm font-medium text-white bg-gradient-to-l from-blue-500 to-violet-500 rounded-full"
        >
          Nuxt 3 入门指南
        </span>
        <h1
          class="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-slate-800"
        >
          探索现代 Web 开发
        </h1>
        <p
          class="p-2 mb-8 font-mono text-lg font-bold break-words rounded-md sm:text-xl text-slate-500"
        >
          通过实际案例学习 Nuxt 3
          的核心概念，包括数据获取、状态管理、路由导航等。
        </p>
        <div
          class="flex flex-wrap gap-4 justify-center w-full lg:justify-start"
        >
          <NuxtLink
            to="#features"
            class="inline-flex items-center px-7 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
          >
            开始学习
          </NuxtLink>
          <NuxtLink
            to="https://nuxt.com.cn/docs/3.x/getting-started/introduction"
            target="_blank"
            class="inline-flex items-center px-7 py-3 font-semibold text-blue-500 bg-white rounded-xl border-2 border-blue-500 transition-all duration-200 hover:bg-blue-50"
          >
            官方文档
          </NuxtLink>
        </div>
      </div>
      <div class="flex order-first justify-center w-full lg:order-none">
        <div
          class="overflow-hidden w-full max-w-md rounded-2xl shadow-2xl bg-slate-800"
        >
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
          </div>
          <pre
            class="overflow-x-auto p-6 text-xs sm:text-sm"
          ><code class="font-mono leading-relaxed text-slate-200"><span class="text-purple-400">const</span> { data } = <span class="text-blue-400">await useAsyncData</span>(<span class="text-green-400">'news'</span>, () =>
  <span class="text-blue-400">$fetch</span>(<span class="text-green-400">'/api/news'</span>)
)</code></pre>
        </div>
      </div>
    </section>

    <!-- grid Section -->
    <section id="features" class="py-16 lg:py-24">
      <h2
        class="mb-2 text-3xl font-bold text-center sm:text-4xl text-slate-800"
      >
        学习路径
      </h2>
      <p class="mb-12 text-lg text-center text-slate-500 lg:mb-16">
        选择你想学习的主题，开始你的 Nuxt 3 之旅
      </p>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <HomeModuleCard
          v-for="card in moduleCards"
          :key="card.title"
          :icon="card.icon"
          :title="card.title"
          :description="card.description"
          :icon-color-class="card.iconColorClass"
          :links="card.links"
        />
      </div>
    </section>

    <!-- Quick Links Section -->
    <section class="py-16 border-t border-slate-500">
      <h2 class="mb-8 text-xl font-semibold lg:text-2xl text-slate-800">
        快速链接
      </h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href="https://nuxt.com"
          target="_blank"
          class="flex flex-col p-6 rounded-xl border border-transparent transition-all duration-200 bg-slate-50 hover:bg-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <span class="mb-1 font-semibold text-slate-800">Nuxt 官方文档</span>
          <span class="text-sm text-slate-500">完整的 API 参考和指南</span>
        </a>
        <a
          href="https://vuejs.org"
          target="_blank"
          class="flex flex-col p-6 rounded-xl border border-transparent transition-all duration-200 bg-slate-50 hover:bg-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <span class="mb-1 font-semibold text-slate-800">Vue.js 文档</span>
          <span class="text-sm text-slate-500"
            >了解 Vue 3 的 Composition API</span
          >
        </a>
        <a
          href="https://github.com/nuxt/nuxt"
          target="_blank"
          class="flex flex-col p-6 rounded-xl border border-transparent transition-all duration-200 bg-slate-50 hover:bg-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <span class="mb-1 font-semibold text-slate-800">GitHub 仓库</span>
          <span class="text-sm text-slate-500"
            >诚邀你查看官方指南以及参与贡献</span
          >
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 使用 composable 获取模块卡片数据
const { moduleCards } = useHomeModuleCardData();

// 拿取Nuxt客户端的plugins暴露出来的东西需要在原有的名字前加$
const { $user } = useNuxtApp();
// console.log($user);
</script>
