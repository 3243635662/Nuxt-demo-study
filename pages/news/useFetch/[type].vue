<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header Section -->
    <header class="flex items-center justify-between mb-8">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-slate-500 hover:text-blue-500 font-medium transition-colors duration-200"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm bg-blue-50 text-blue-600"
      >
        <Icon name="heroicons:arrow-up-tray" class="w-4 h-4" />
        useFetch
      </div>
    </header>

    <!-- Page Title -->
    <div class="text-center mb-8">
      <h1 class="text-3xl sm:text-4xl font-bold text-slate-800 mb-3">
        新闻热榜
      </h1>
      <p class="text-lg text-slate-500">
        使用 <code class="bg-slate-100 px-2 py-1 rounded text-blue-600 font-mono text-sm">useFetch</code> 获取实时热榜数据
      </p>
    </div>

    <!-- Method Description -->
    <div class="grid sm:grid-cols-2 gap-4 mb-6">
      <div class="bg-white rounded-xl p-6 border border-slate-200">
        <h3 class="text-base font-semibold text-slate-800 mb-4">方法特点</h3>
        <ul class="space-y-2">
          <li
            v-for="(feature, idx) in features"
            :key="idx"
            class="flex items-start gap-2 text-sm text-slate-500"
          >
            <Icon
              name="heroicons:check-circle"
              class="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5"
            />
            {{ feature }}
          </li>
        </ul>
      </div>
      <div class="bg-white rounded-xl p-6 border border-slate-200">
        <h3 class="text-base font-semibold text-slate-800 mb-4">返回值</h3>
        <div class="bg-slate-800 rounded-lg p-4 overflow-x-auto">
          <pre class="text-xs text-slate-200 font-mono leading-relaxed"><code>const { data, pending, error, refresh } = await useFetch(url, options)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Info -->
    <div
      class="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-xl p-6 mb-8"
    >
      <div class="flex items-center gap-2 font-semibold text-blue-700 mb-4">
        <Icon name="heroicons:information-circle" class="w-5 h-5" />
        <span>缓存机制</span>
      </div>
      <div class="space-y-3">
        <div class="flex gap-2 text-sm text-blue-800">
          <strong class="flex-shrink-0">适用场景：</strong>
          <span>单个页面内需要重复使用相同数据</span>
        </div>
        <div class="flex gap-2 text-sm text-blue-800">
          <strong class="flex-shrink-0">缓存特点：</strong>
          <span>页面切换时缓存会被清除，再次进入会重新请求</span>
        </div>
        <div class="flex gap-2 text-sm text-blue-800">
          <strong class="flex-shrink-0">刷新数据：</strong>
          <span>调用 refresh() 会重新请求并更新缓存</span>
        </div>
        <div
          class="mt-4 p-3 bg-white/60 rounded-lg text-sm text-blue-700 font-medium"
        >
          💡 提示：如果需要在跨页面切换时保持缓存，请使用 useAsyncData
        </div>
      </div>
    </div>

    <!-- Data Display -->
    <div
      v-if="pending"
      class="flex flex-col items-center justify-center py-16 text-slate-500"
    >
      <div
        class="w-12 h-12 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-4"
      />
      <p>正在加载数据...</p>
    </div>

    <div
      v-else-if="error"
      class="flex flex-col items-center justify-center py-16 text-red-500"
    >
      <Icon name="heroicons:exclamation-circle" class="w-12 h-12 mb-4" />
      <p class="font-medium">获取数据失败</p>
      <span class="text-sm text-slate-500 mt-2">{{ error.message }}</span>
    </div>

    <div v-else-if="newsData" class="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <!-- Info Bar -->
      <div
        class="flex flex-wrap items-center gap-4 sm:gap-6 px-6 py-4 bg-slate-50 border-b border-slate-200"
      >
        <div class="flex items-center gap-2 text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>{{ getTypeName(route.params.type as string) }}</span>
        </div>
        <div class="flex items-center gap-2 text-sm text-slate-500">
          <Icon name="heroicons:clock" class="w-4 h-4" />
          <span>{{ newsData.update_time }}</span>
        </div>
        <div class="flex items-center gap-2 text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>共 {{ newsData.list.length }} 条</span>
        </div>
        <button
          @click="handleRefresh"
          :disabled="refreshing"
          class="sm:ml-auto inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200"
        >
          <Icon
            name="heroicons:arrow-path"
            :class="{ 'animate-spin': refreshing }"
            class="w-4 h-4"
          />
          {{ refreshing ? "刷新中..." : "刷新数据" }}
        </button>
      </div>

      <!-- News List -->
      <ul class="divide-y divide-slate-100">
        <li
          v-for="(item, index) in newsData.list"
          :key="index"
          class="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors duration-200"
        >
          <span
            class="w-8 text-center font-semibold"
            :class="index < 3 ? 'text-red-500' : 'text-slate-400'"
          >
            {{ index + 1 }}
          </span>
          <a
            :href="item.url"
            target="_blank"
            class="flex-1 flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors duration-200"
          >
            <span class="flex-1 truncate">{{ item.title }}</span>
            <Icon
              name="heroicons:arrow-top-right-on-square"
              class="w-4 h-4 text-slate-400 flex-shrink-0"
            />
          </a>
          <span class="text-sm font-semibold text-red-500 whitespace-nowrap">
            {{ formatHotValue(item.hot_value) }}
          </span>
        </li>
      </ul>
    </div>

    <div
      v-else
      class="flex flex-col items-center justify-center py-16 text-slate-400"
    >
      <Icon name="heroicons:document" class="w-12 h-12 mb-4" />
      <p>暂无数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NewsResponse } from "@/types/news";

const route = useRoute();
const ApiUrl = "https://uapis.cn/api/v1/misc/hotboard";

const features = [
  "自动处理请求状态（pending、error）",
  "服务端渲染友好（SSR）",
  "内置 loading 和错误处理",
  "支持响应式数据更新",
];

const {
  data: newsData,
  pending,
  error,
  refresh,
} = await useFetch<NewsResponse>(ApiUrl, {
  method: "GET",
  query: {
    type: route.params.type,
  },
  server: true,
  lazy: true,
  transform: (data) => {
    const cacheKey = `news-${route.params.type}`;
    const nuxtData = useNuxtData(cacheKey);
    nuxtData.data.value = data;
    return data;
  },
});

const refreshing = ref(false);

const handleRefresh = async () => {
  refreshing.value = true;
  await refresh();
  refreshing.value = false;
};

const formatHotValue = (value: string) => {
  if (!value) return "";
  const num = parseInt(value);
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + "万";
  }
  return value;
};

const getTypeName = (type: string) => {
  const typeMap: Record<string, string> = {
    bilibili: "哔哩哔哩",
    toutiao: "今日头条",
    ithome: "IT之家",
  };
  return typeMap[type] || type;
};
</script>
