<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8">
    <!-- Header Section -->
    <header class="flex items-center justify-between mb-8">
      <NuxtLink
        to="/users"
        class="inline-flex items-center gap-2 text-slate-500 font-medium transition-colors duration-200 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回用户列表
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-500 rounded-full font-semibold text-sm"
      >
        <Icon name="heroicons:user" class="w-4 h-4" />
        用户详情
      </div>
    </header>

    <!-- Page Title -->
    <div class="text-center mb-12">
      <h1 class="text-4xl sm:text-5xl font-bold text-slate-800 mb-3">
        用户详情
      </h1>
      <p class="text-slate-500 text-lg">
        ID:
        <code class="bg-slate-100 px-2 py-1 rounded-lg font-mono text-blue-500 text-sm">{{ userId }}</code>
      </p>
    </div>

    <!-- User Info Card -->
    <div class="mb-12">
      <div
        class="group bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15"
      >
        <div class="flex flex-col sm:flex-row items-center gap-6">
          <!-- Avatar -->
          <div
            class="w-24 h-24 sm:w-28 sm:h-28 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-blue-100"
          >
            <Icon name="heroicons:user" class="w-12 h-12 sm:w-14 sm:h-14 text-blue-500" />
          </div>

          <!-- User Info -->
          <div class="flex-1 text-center sm:text-left">
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              {{ user.name }}
            </h2>
            <p class="text-slate-500 text-lg mb-4">{{ user.email }}</p>

            <!-- User Meta -->
            <div class="flex flex-wrap gap-4 justify-center sm:justify-start">
              <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm">
                <Icon name="heroicons:identification" class="w-4 h-4" />
                ID: {{ user.id }}
              </span>
              <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm">
                <Icon name="heroicons:calendar" class="w-4 h-4" />
                注册: {{ user.joinDate }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Route Params Section -->
    <div class="mb-12">
      <h2 class="text-xl font-semibold text-slate-800 mb-6">路由参数</h2>
      <div class="grid sm:grid-cols-2 gap-4">
        <!-- Code Example -->
        <div class="bg-slate-800 rounded-xl overflow-hidden">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 rounded-full bg-red-500" />
            <span class="w-3 h-3 rounded-full bg-yellow-500" />
            <span class="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <pre class="p-6 overflow-x-auto"><code class="text-slate-200 font-mono text-sm leading-relaxed"><span class="text-slate-500">// 获取路由参数</span>
<span class="text-purple-400">const</span> route = <span class="text-blue-400">useRoute</span>()
<span class="text-purple-400">const</span> userId = route.params.id

<span class="text-slate-500">// 或者使用 computed</span>
<span class="text-purple-400">const</span> userId = <span class="text-blue-400">computed</span>(() =>
  route.params.id
)</code></pre>
        </div>

        <!-- Current Values -->
        <div class="bg-white border border-slate-200 rounded-xl p-6">
          <h3 class="font-semibold text-slate-800 mb-4">当前参数值</h3>
          <div class="space-y-3">
            <div class="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-500 text-sm">用户 ID</span>
              <code class="bg-white px-2 py-1 rounded font-mono text-blue-500 text-sm border border-slate-200">{{ userId }}</code>
            </div>
            <div class="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-500 text-sm">完整路径</span>
              <code class="bg-white px-2 py-1 rounded font-mono text-blue-500 text-sm border border-slate-200 truncate max-w-[200px]">{{ route.path }}</code>
            </div>
            <div class="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-500 text-sm">路由名称</span>
              <code class="bg-white px-2 py-1 rounded font-mono text-blue-500 text-sm border border-slate-200">{{ route.name || '-' }}</code>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div>
      <h2 class="text-xl font-semibold text-slate-800 mb-6">操作</h2>
      <div class="flex flex-wrap gap-4">
        <NuxtLink
          to="/users"
          class="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
        >
          <Icon name="heroicons:users" class="w-5 h-5" />
          返回列表
        </NuxtLink>
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-500 font-semibold rounded-xl border-2 border-blue-500 transition-all duration-200 hover:bg-blue-50"
        >
          <Icon name="heroicons:home" class="w-5 h-5" />
          返回首页
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface User {
  id: number;
  name: string;
  email: string;
  joinDate: string;
}

const route = useRoute();
const userId = computed(() => route.params.id as string);

const users: Record<number, User> = {
  1: {
    id: 1,
    name: "张三",
    email: "zhangsan@example.com",
    joinDate: "2024-01-15",
  },
  2: {
    id: 2,
    name: "李四",
    email: "lisi@example.com",
    joinDate: "2024-02-20",
  },
  3: {
    id: 3,
    name: "王五",
    email: "wangwu@example.com",
    joinDate: "2024-03-10",
  },
  4: {
    id: 4,
    name: "赵六",
    email: "zhaoliu@example.com",
    joinDate: "2024-04-05",
  },
};

const user = computed(() => {
  const id = parseInt(userId.value);
  return users[id] || { id, name: "未知用户", email: "-", joinDate: "-" };
});
</script>
