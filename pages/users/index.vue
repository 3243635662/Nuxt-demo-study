<template>
  <div class="px-4 py-8 mx-auto max-w-5xl sm:px-6">
    <!-- Header Section -->
    <header class="flex justify-between items-center mb-8">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 items-center font-medium transition-colors duration-200 text-slate-500 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-blue-500 bg-blue-50 rounded-full"
      >
        <Icon name="heroicons:users" class="w-4 h-4" />
        用户管理
      </div>
    </header>

    <!-- Page Title -->
    <div class="mb-12 text-center">
      <h1 class="mb-3 text-4xl font-bold sm:text-5xl text-slate-800">
        用户列表
      </h1>
      <p class="text-lg text-slate-500">学习动态路由和路由参数处理</p>
    </div>

    <!-- Core concept -->
    <div class="mb-12">
      <h2 class="mb-6 text-xl font-semibold text-slate-800">核心概念</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <UsersCoreConceptCard icon="heroicons:bars-3" title="动态路由">
          使用
          <GeneralCodeHighlight
            content="[id].vue"
            highlightClass="bg-blue-50 text-blue-600 px-1.5 py-0.5"
          />
          创建动态路由，通过
          <GeneralCodeHighlight
            content="route.params.id"
            highlightClass="bg-blue-50 text-blue-600 px-1.5 py-0.5"
          />
          获取参数
        </UsersCoreConceptCard>

        <UsersCoreConceptCard icon="heroicons:clock" title="路由导航">
          使用
          <GeneralCodeHighlight
            content="NuxtLink"
            highlightClass="bg-blue-50 text-blue-600 px-1.5 py-0.5"
          />
          组件实现客户端导航，或
          <GeneralCodeHighlight
            content="navigateTo()"
            highlightClass="bg-blue-50 text-blue-600 px-1.5 py-0.5"
          />
          函数编程式导航
        </UsersCoreConceptCard>

        <UsersCoreConceptCard icon="heroicons:users" title="useRoute">
          使用
          <GeneralCodeHighlight
            content="useRoute()"
            highlightClass="bg-blue-50 text-blue-600 px-1.5 py-0.5"
          />
          Hook 获取当前路由信息，包括路径、参数和查询字符串
        </UsersCoreConceptCard>
      </div>
    </div>

    <!-- Users List -->
    <div class="mb-12">
      <h2 class="mb-6 text-xl font-semibold text-slate-800">用户列表</h2>
      <div class="space-y-4">
        <NuxtLink
          v-for="user in users"
          :key="user.id"
          :to="`/users/${user.id}`"
          class="flex gap-4 items-center p-4 bg-white rounded-xl border transition-all duration-200 group sm:p-6 border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15 hover:translate-x-1"
        >
          <div
            class="flex flex-shrink-0 justify-center items-center w-14 h-14 bg-blue-50 rounded-full"
          >
            <Icon name="heroicons:user" class="w-7 h-7 text-blue-500" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="mb-0.5 text-lg font-semibold text-slate-800">
              {{ user.name }}
            </h3>
            <p class="text-sm truncate text-slate-500">{{ user.email }}</p>
          </div>
          <Icon
            name="heroicons:arrow-right"
            class="flex-shrink-0 w-5 h-5 transition-colors duration-200 text-slate-400 group-hover:text-blue-500"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Code Example -->
    <div>
      <h2 class="mb-6 text-xl font-semibold text-slate-800">代码示例</h2>
      <div class="overflow-hidden rounded-xl bg-slate-800">
        <div class="flex gap-2 p-4 bg-slate-700">
          <span class="w-3 h-3 bg-red-500 rounded-full" />
          <span class="w-3 h-3 bg-yellow-500 rounded-full" />
          <span class="w-3 h-3 bg-green-500 rounded-full" />
        </div>
        <pre
          class="overflow-x-auto p-6"
        ><code class="font-mono text-sm leading-relaxed text-slate-200"><span class="text-slate-500">// 获取路由参数</span>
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
