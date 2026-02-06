<template>
  <div class="px-4 py-8 mx-auto max-w-5xl sm:px-6 lg:px-8">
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
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 rounded-full"
      >
        <Icon name="heroicons:arrow-up-tray" class="w-4 h-4" />
        useFetch
      </div>
    </header>

    <!-- Page Title -->
    <div class="mb-8 text-center">
      <h1 class="mb-3 text-3xl font-bold sm:text-4xl text-slate-800">
        新闻热榜
      </h1>
      <p class="text-lg text-slate-500">
        使用
        <code
          class="px-2 py-1 font-mono text-sm text-blue-600 rounded bg-slate-100"
          >useFetch</code
        >
        获取实时热榜数据
      </p>
    </div>

    <!-- Method Description -->
    <div class="grid gap-4 mb-6 sm:grid-cols-2">
      <div class="p-6 bg-white rounded-xl border border-slate-200">
        <h3 class="mb-4 text-base font-semibold text-slate-800">方法特点</h3>
        <ul class="space-y-2">
          <li
            v-for="(feature, idx) in features"
            :key="idx"
            class="flex gap-2 items-start text-sm text-slate-500"
          >
            <Icon
              name="heroicons:check-circle"
              class="flex-shrink-0 mt-0.5 w-4 h-4 text-emerald-500"
            />
            {{ feature }}
          </li>
        </ul>
      </div>
      <div class="p-6 bg-white rounded-xl border border-slate-200">
        <h3 class="mb-4 text-base font-semibold text-slate-800">返回值</h3>
        <div class="overflow-x-auto p-4 max-w-full rounded-lg bg-slate-800">
          <pre
            class="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-slate-200"
          ><code>const { data, pending, error, refresh } = await useFetch(url, options)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Info -->
    <div class="p-6 mb-8 bg-sky-50 rounded-xl border border-blue-300 bg">
      <div class="flex gap-2 items-center mb-4 font-semibold text-blue-700">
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
          class="p-3 mt-4 text-sm font-medium text-blue-700 rounded-lg bg-white/60"
        >
          💡 提示：如果需要在跨页面切换时保持缓存，请使用 useAsyncData
        </div>
      </div>
    </div>

    <!-- Data Display -->
    <div
      v-if="pending"
      class="flex flex-col justify-center items-center py-16 text-slate-500"
    >
      <div
        class="mb-4 w-12 h-12 rounded-full border-4 animate-spin border-slate-200 border-t-blue-500"
      />
      <p>正在加载数据...</p>
    </div>

    <div
      v-else-if="error"
      class="flex flex-col justify-center items-center py-16 text-red-500"
    >
      <Icon name="heroicons:exclamation-circle" class="mb-4 w-12 h-12" />
      <p class="font-medium">获取数据失败</p>
      <span class="mt-2 text-sm text-slate-500">{{ error.message }}</span>
    </div>

    <div
      v-else-if="newsData"
      class="overflow-hidden bg-white rounded-xl border border-slate-200"
    >
      <!-- Info Bar -->
      <div
        class="flex flex-col gap-3 items-start px-4 py-4 border-b sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 sm:px-6 bg-slate-50 border-slate-200"
      >
        <div class="flex gap-2 items-center text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>{{ getTypeName(route.params.type as string) }}</span>
        </div>
        <div class="flex gap-2 items-center text-sm text-slate-500">
          <Icon name="heroicons:clock" class="w-4 h-4" />
          <span>{{ newsData.update_time }}</span>
        </div>
        <div class="flex gap-2 items-center text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>共 {{ newsData.list.length }} 条</span>
        </div>
        <button
          @click="handleRefresh"
          :disabled="refreshing"
          class="inline-flex gap-2 justify-center items-center px-4 py-2 w-full font-medium text-white bg-blue-500 rounded-lg transition-colors duration-200 sm:justify-start sm:w-auto sm:ml-auto hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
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
          class="flex gap-3 items-start px-4 py-4 transition-colors duration-200 sm:gap-4 sm:items-center sm:px-6 hover:bg-slate-50"
        >
          <span
            class="flex-shrink-0 w-6 font-semibold text-center sm:w-8"
            :class="index < 3 ? 'text-red-500' : 'text-slate-400'"
          >
            {{ index + 1 }}
          </span>
          <a
            :href="item.url"
            target="_blank"
            class="flex flex-1 gap-2 items-center min-w-0 transition-colors duration-200 text-slate-700 hover:text-blue-600"
          >
            <span class="flex-1 truncate">{{ item.title }}</span>
            <Icon
              name="heroicons:arrow-top-right-on-square"
              class="flex-shrink-0 w-4 h-4 text-slate-400"
            />
          </a>
          <span
            class="flex-shrink-0 text-sm font-semibold text-red-500 whitespace-nowrap"
          >
            {{ formatHotValue(item.hot_value) }}
          </span>
        </li>
      </ul>
    </div>

    <div
      v-else
      class="flex flex-col justify-center items-center py-16 text-slate-400"
    >
      <Icon name="heroicons:document" class="mb-4 w-12 h-12" />
      <p>暂无数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NewsResponse } from "~/shared/types/news";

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
