<template>
  <div class="px-4 py-8 mx-auto max-w-5xl sm:px-6 lg:px-8">
    <!-- Header Section -->
    <header class="flex justify-between items-center mb-8">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 items-center font-medium transition-colors duration-200 text-slate-500 hover:text-emerald-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-emerald-600 bg-emerald-50 rounded-full"
      >
        <Icon name="heroicons:bolt" class="w-4 h-4" />
        useAsyncData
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
          class="px-2 py-1 font-mono text-sm text-emerald-600 rounded bg-slate-100"
          >useAsyncData</code
        >
        高级数据获取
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
        <h3 class="mb-4 text-base font-semibold text-slate-800">缓存机制</h3>
        <div class="overflow-x-auto p-4 max-w-full rounded-lg bg-slate-800">
          <pre
            class="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-slate-200"
          ><code>const { data } = await useAsyncData(
  `news-${type}`,  // 缓存 key
  () => $fetch(url),
  { 
    watch: [() => type],
    getCachedData: (key) => useNuxtData(key)
  }
)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Status -->
    <div
      v-if="data"
      class="p-6 mb-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"
    >
      <div class="flex flex-wrap gap-4 justify-between items-center mb-4">
        <div
          class="inline-flex gap-2 items-center text-sm font-semibold"
          :class="isCached ? 'text-emerald-600' : 'text-sky-600'"
        >
          <Icon
            :name="isCached ? 'heroicons:check-badge' : 'heroicons:bolt'"
            class="w-5 h-5"
          />
          <span>{{ isCached ? "使用缓存" : "新获取数据" }}</span>
        </div>
        <span v-if="lastFetchTime" class="text-sm text-emerald-700">
          最后更新: {{ lastFetchTime }}
        </span>
      </div>
      <div class="pt-4 space-y-3 border-t border-emerald-200/50">
        <div class="flex gap-2 items-center text-sm text-emerald-800">
          <span class="flex-shrink-0 font-semibold">缓存 Key:</span>
          <code class="px-2 py-1 font-mono text-xs rounded bg-white/60">
            news-{{ route.params.type }}
          </code>
        </div>
        <div class="flex gap-2 text-sm text-emerald-800">
          <strong class="flex-shrink-0">适用场景:</strong>
          <span>跨页面切换时保持缓存</span>
        </div>
        <div class="flex gap-2 text-sm text-emerald-800">
          <strong class="flex-shrink-0">缓存特点:</strong>
          <span>页面切换时缓存保留，再次进入直接使用</span>
        </div>
        <div
          class="p-3 mt-4 text-sm font-medium text-emerald-700 rounded-lg bg-white/60"
        >
          💡 提示：适合需要在多个页面间共享数据的场景
        </div>
      </div>
    </div>

    <!-- Data Display -->
    <div
      v-if="pending"
      class="flex flex-col justify-center items-center py-16 text-slate-500"
    >
      <div
        class="mb-4 w-12 h-12 rounded-full border-4 animate-spin border-slate-200 border-t-emerald-500"
      />
      <p>正在加载数据...</p>
    </div>

    <div
      v-else-if="error"
      class="flex flex-col justify-center items-center py-16 text-red-500"
    >
      <Icon name="heroicons:exclamation-circle" class="mb-4 w-12 h-12" />
      <p class="font-medium">获取数据失败</p>
      <span class="mt-2 text-sm text-slate-500">{{ error }}</span>
    </div>

    <div
      v-else-if="data"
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
          <span>{{ data.update_time }}</span>
        </div>
        <div class="flex gap-2 items-center text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>共 {{ data.list.length }} 条</span>
        </div>
        <button
          @click="handleRefresh"
          :disabled="pending"
          class="inline-flex gap-2 justify-center items-center px-4 py-2 w-full font-medium text-white bg-emerald-500 rounded-lg transition-colors duration-200 sm:justify-start sm:w-auto sm:ml-auto hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Icon
            name="heroicons:arrow-path"
            :class="{ 'animate-spin': pending }"
            class="w-4 h-4"
          />
          {{ pending ? "刷新中..." : "刷新数据" }}
        </button>
      </div>

      <!-- News List -->
      <ul class="divide-y divide-slate-100">
        <li
          v-for="(item, index) in data.list"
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
            class="flex flex-1 gap-2 items-center min-w-0 transition-colors duration-200 text-slate-700 hover:text-emerald-600"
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
  "最灵活的数据获取方式",
  "内置缓存机制，避免重复请求",
  "支持 watch 监听数据变化",
  "完美支持服务端渲染（SSR）",
];

const isCached = ref(false);
const lastFetchTime = ref<string>("");

const { data, pending, error, refresh } = await useAsyncData<NewsResponse>(
  `news-${route.params.type}`,
  () => {
    lastFetchTime.value = new Date().toLocaleTimeString();
    isCached.value = false;

    return $fetch(ApiUrl, {
      method: "GET",
      query: { type: route.params.type },
    });
  },
  {
    watch: [() => route.params.type],
    server: true,
    default: () => null,
    getCachedData: (key) => {
      const cached = useNuxtData(key).data.value;
      if (cached) {
        isCached.value = true;
        lastFetchTime.value = new Date().toLocaleTimeString();
      }
      return cached;
    },
  },
);

const handleRefresh = async () => {
  isCached.value = false;
  await refresh();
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
