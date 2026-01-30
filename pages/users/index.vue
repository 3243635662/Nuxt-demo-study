<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8">
    <!-- Header Section -->
    <header class="flex items-center justify-between mb-8">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-slate-500 font-medium transition-colors duration-200 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-500 rounded-full font-semibold text-sm"
      >
        <Icon name="heroicons:users" class="w-4 h-4" />
        用户管理
      </div>
    </header>

    <!-- Page Title -->
    <div class="text-center mb-12">
      <h1 class="text-4xl sm:text-5xl font-bold text-slate-800 mb-3">
        用户列表
      </h1>
      <p class="text-slate-500 text-lg">学习动态路由和路由参数处理</p>
    </div>

    <!-- Concept Explanation -->
    <div class="mb-12">
      <h2 class="text-xl font-semibold text-slate-800 mb-6">核心概念</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          class="group bg-white border border-slate-200 rounded-xl p-6 transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <div
            class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4"
          >
            <Icon name="heroicons:bars-3" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="font-semibold text-slate-800 mb-2">动态路由</h3>
          <p class="text-slate-500 text-sm leading-relaxed">
            使用 <code class="text-blue-500 font-mono text-xs">[id].vue</code>
            创建动态路由，通过
            <code class="text-blue-500 font-mono text-xs"
              >route.params.id</code
            >
            获取参数
          </p>
        </div>
        <div
          class="group bg-white border border-slate-200 rounded-xl p-6 transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <div
            class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4"
          >
            <Icon name="heroicons:clock" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="font-semibold text-slate-800 mb-2">路由导航</h3>
          <p class="text-slate-500 text-sm leading-relaxed">
            使用 <code class="text-blue-500 font-mono text-xs">NuxtLink</code>
            组件实现客户端导航，或
            <code class="text-blue-500 font-mono text-xs">navigateTo()</code>
            函数编程式导航
          </p>
        </div>
        <div
          class="group bg-white border border-slate-200 rounded-xl p-6 transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
        >
          <div
            class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4"
          >
            <Icon name="heroicons:users" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="font-semibold text-slate-800 mb-2">useRoute</h3>
          <p class="text-slate-500 text-sm leading-relaxed">
            使用
            <code class="text-blue-500 font-mono text-xs">useRoute()</code>
            Hook 获取当前路由信息，包括路径、参数和查询字符串
          </p>
        </div>
      </div>
    </div>

    <!-- Users List -->
    <div class="mb-12">
      <h2 class="text-xl font-semibold text-slate-800 mb-6">用户列表</h2>
      <div class="space-y-4">
        <NuxtLink
          v-for="user in users"
          :key="user.id"
          :to="`/users/${user.id}`"
          class="group flex items-center gap-4 p-4 sm:p-6 bg-white border border-slate-200 rounded-xl transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15 hover:translate-x-1"
        >
          <div
            class="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0"
          >
            <Icon name="heroicons:user" class="w-7 h-7 text-blue-500" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-slate-800 text-lg mb-0.5">
              {{ user.name }}
            </h3>
            <p class="text-slate-500 text-sm truncate">{{ user.email }}</p>
          </div>
          <Icon
            name="heroicons:arrow-right"
            class="w-5 h-5 text-slate-400 flex-shrink-0 transition-colors duration-200 group-hover:text-blue-500"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Code Example -->
    <div>
      <h2 class="text-xl font-semibold text-slate-800 mb-6">代码示例</h2>
      <div class="bg-slate-800 rounded-xl overflow-hidden">
        <div class="flex gap-2 p-4 bg-slate-700">
          <span class="w-3 h-3 rounded-full bg-red-500" />
          <span class="w-3 h-3 rounded-full bg-yellow-500" />
          <span class="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <pre
          class="p-6 overflow-x-auto"
        ><code class="text-slate-200 font-mono text-sm leading-relaxed"><span class="text-slate-500">// 获取路由参数</span>
<span class="text-purple-400">const</span> route = <span class="text-blue-400">useRoute</span>()

<span class="text-slate-500">// 访问动态路由参数</span>
<span class="text-purple-400">const</span> userId = route.params.id

<span class="text-slate-500">// 编程式导航</span>
<span class="text-purple-400">const</span> router = <span class="text-blue-400">useRouter</span>()
router.<span class="text-blue-400">push</span>(<span class="text-green-400">`/users/${userId}`</span>)</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "张三", email: "zhangsan@example.com" },
  { id: 2, name: "李四", email: "lisi@example.com" },
  { id: 3, name: "王五", email: "wangwu@example.com" },
  { id: 4, name: "赵六", email: "zhaoliu@example.com" },
];
</script>
