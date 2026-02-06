<template>
  <div class="px-4 py-8 mx-auto max-w-5xl sm:px-6 lg:px-8">
    <!-- Header Section -->
    <header class="flex justify-between items-center mb-8">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 items-center font-medium transition-colors duration-200 text-slate-500 hover:text-violet-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-violet-600 bg-violet-50 rounded-full"
      >
        <Icon name="heroicons:clock" class="w-4 h-4" />
        $fetch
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
          class="px-2 py-1 font-mono text-sm text-violet-600 rounded bg-slate-100"
          >$fetch</code
        >
        原生请求获取数据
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
        <h3 class="mb-4 text-base font-semibold text-slate-800">使用场景</h3>
        <div class="overflow-x-auto p-4 max-w-full rounded-lg bg-slate-800">
          <pre
            class="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-slate-200"
          ><code>// 事件处理函数中
const loadData = async () => {
  const data = await $fetch(url, options)
}

// 或使用 .client() 仅客户端执行
const data = await $fetch.client(url)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Info -->
    <div class="p-6 mb-8 bg-sky-50 rounded-xl border border-blue-200">
      <div class="flex gap-2 items-center mb-4 font-semibold text-violet-800">
        <Icon name="heroicons:information-circle" class="w-5 h-5" />
        <span>缓存机制</span>
      </div>
      <div class="space-y-3">
        <div class="flex gap-2 text-sm text-violet-600">
          <strong class="flex-shrink-0">无自动缓存：</strong>
          <span>$fetch 本身不提供缓存，每次调用都会发起 HTTP 请求</span>
        </div>
        <div class="flex gap-2 text-sm text-violet-600">
          <strong class="flex-shrink-0">setup 中可能共享：</strong>
          <span
            >在 setup 中使用 $fetch 时，如果之前 useFetch 用过相同
            URL，可能共享缓存</span
          >
        </div>
        <div class="flex gap-2 text-sm text-violet-600">
          <strong class="flex-shrink-0">事件处理中独立：</strong>
          <span>在事件处理函数中调用 $fetch，每次都是新的请求，不共享缓存</span>
        </div>
        <div
          class="p-3 mt-4 text-sm font-medium text-violet-700 rounded-lg bg-white/60"
        >
          💡 提示：如果需要缓存功能，建议使用 useFetch 或
          useAsyncData；如果需要每次都获取最新数据，使用 $fetch
        </div>
      </div>
    </div>

    <!-- Data Display -->
    <div
      v-if="pending"
      class="flex flex-col justify-center items-center py-16 text-slate-500"
    >
      <div
        class="mb-4 w-12 h-12 rounded-full border-4 animate-spin border-slate-200 border-t-violet-500"
      />
      <p>正在加载数据...</p>
    </div>

    <div
      v-else-if="error"
      class="flex flex-col justify-center items-center py-16 text-red-500"
    >
      <Icon name="heroicons:exclamation-circle" class="mb-4 w-12 h-12" />
      <p class="font-medium">获取数据失败</p>
      <span class="mt-2 text-sm text-slate-500">{{ errorMessage }}</span>
    </div>

    <div
      v-else-if="res"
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
          <span>{{ res.update_time }}</span>
        </div>
        <div class="flex gap-2 items-center text-sm text-slate-500">
          <Icon name="heroicons:bell" class="w-4 h-4" />
          <span>共 {{ res.list.length }} 条</span>
        </div>
        <button
          @click="loadData"
          :disabled="pending"
          class="inline-flex gap-2 justify-center items-center px-4 py-2 w-full font-medium text-white bg-violet-500 rounded-lg transition-colors duration-200 sm:justify-start sm:w-auto sm:ml-auto hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Icon
            name="heroicons:arrow-path"
            :class="{ 'animate-spin': pending }"
            class="w-4 h-4"
          />
          {{ pending ? "加载中..." : "重新加载" }}
        </button>
      </div>

      <!-- News List -->
      <ul class="divide-y divide-slate-100">
        <li
          v-for="(item, index) in res.list"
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
            class="flex flex-1 gap-2 items-center min-w-0 transition-colors duration-200 text-slate-700 hover:text-violet-600"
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
  "Nuxt 封装的 HTTP 客户端",
  "类似 axios，简单直接",
  "需要手动处理 loading 和错误",
  "适合事件处理函数中调用",
];

const pending = ref(false);
const error = ref<Error | null>(null);
const errorMessage = ref("");
const res = ref<NewsResponse | null>(null);

const loadData = async () => {
  pending.value = true;
  error.value = null;
  errorMessage.value = "";

  try {
    res.value = await $fetch<NewsResponse>(ApiUrl, {
      method: "GET",
      query: {
        type: route.params.type,
      },
    });
  } catch (e) {
    error.value = e as Error;
    errorMessage.value = (e as Error).message;
  } finally {
    pending.value = false;
  }
};

// Initial load
await loadData();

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
