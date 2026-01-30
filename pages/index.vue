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
        <!-- Data Fetching Card -->
        <div
          class="p-6 bg-white rounded-3xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-blue-500 bg-blue-50 rounded-2xl"
          >
            <Icon name="tdesign:data-base" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            数据获取
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习 Nuxt 3 中三种主要的数据获取方式：useFetch、$fetch 和
            useAsyncData
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/news/useFetch/bilibili"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              useFetch
              <Icon name="tdesign:arrow-right" class="w-4" />
            </NuxtLink>
            <NuxtLink
              to="/news/$fetch/bilibili"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              $fetch
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
            <NuxtLink
              to="/news/useAsyncData/bilibili"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              useAsyncData
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- User Management for learn routes Card -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-emerald-500 bg-emerald-50 rounded-2xl"
          >
            <Icon name="tdesign:usergroup" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            用户管理
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习路由参数处理、动态路由和页面间的数据传递
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/users"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              用户列表
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
            <NuxtLink
              v-if="user.isLogin"
              to="/users/2"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              用户详情
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- Authentication Card -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-violet-500 bg-violet-50 rounded-2xl"
          >
            <Icon name="heroicons:shield-check" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            认证状态
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习如何使用 useCurrentUser 管理用户认证状态
          </p>
          <div class="flex flex-wrap gap-2 items-center">
            <NuxtLink
              v-if="!user.isLogin"
              to="/login"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              登录页面
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
            <span
              class="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full"
              :class="
                user.isLogin
                  ? 'bg-emerald-50 text-emerald-500'
                  : 'bg-amber-50 text-amber-500'
              "
            >
              {{ user.isLogin ? "已登录" : "未登录" }}
            </span>
          </div>
        </div>

        <!-- 静态资源存放 -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-orange-500 bg-orange-50 rounded-2xl"
          >
            <Icon name="heroicons:folder-open" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            静态资源管理
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习 Nuxt 3 中 public 和 assets 文件夹的区别与使用场景
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/assets-guide"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              查看详情
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- SEO 优化 -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-teal-500 bg-teal-50 rounded-2xl"
          >
            <Icon name="heroicons:heart" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            SEO 优化
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习 Nuxt 3 中的 SEO 配置，包括 useHead、useSeoMeta 和 Meta
            组件的使用
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/seo-guide"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              查看详情
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- Server定义接口 -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-indigo-500 bg-indigo-50 rounded-2xl"
          >
            <Icon name="heroicons:server" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            Server 定义接口
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            学习如何在 Nuxt 3 中使用 server 目录定义 API
            接口，支持路由、参数和请求处理
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/server-demo"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              查看详情
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>

        <!-- Redis 缓存 -->
        <div
          class="p-6 bg-white rounded-2xl border transition-all duration-300 group lg:p-8 border-slate-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="flex justify-center items-center mb-6 w-16 h-16 text-red-500 bg-red-50 rounded-2xl"
          >
            <Icon name="simple-icons:redis" class="w-8 h-8" />
          </div>
          <h3 class="mb-3 text-xl font-semibold lg:text-2xl text-slate-800">
            Redis 缓存
          </h3>
          <p class="mb-6 leading-relaxed text-slate-500">
            unstorage 缓存结合 Redis 缓存，提高应用性能
          </p>
          <div class="flex flex-wrap gap-2">
            <NuxtLink
              to="/server-demo/redis"
              class="inline-flex gap-1 items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-slate-100 text-slate-600 hover:bg-blue-500 hover:text-white"
            >
              查看详情
              <Icon name="tdesign:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>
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
          <span class="text-sm text-slate-500">查看源码和贡献指南</span>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const user = useCurrentUser();

// 拿取Nuxt客户端的plugins暴露出来的东西需要在原有的名字前加$
const { $user } = useNuxtApp();
console.log($user);
</script>
