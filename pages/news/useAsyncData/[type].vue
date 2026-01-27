<template>
  <div class="news-page">
    <!-- Header Section -->
    <header class="page-header">
      <NuxtLink to="/" class="back-link">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
            clip-rule="evenodd"
          />
        </svg>
        返回首页
      </NuxtLink>

      <div class="method-badge use-async">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
            clip-rule="evenodd"
          />
        </svg>
        useAsyncData
      </div>
    </header>

    <!-- Page Title -->
    <div class="page-title">
      <h1>新闻热榜</h1>
      <p class="subtitle">使用 <code>useAsyncData</code> 高级数据获取</p>
    </div>

    <!-- Method Description -->
    <div class="method-info">
      <div class="info-card">
        <h3>方法特点</h3>
        <ul>
          <li>最灵活的数据获取方式</li>
          <li>内置缓存机制，避免重复请求</li>
          <li>支持 watch 监听数据变化</li>
          <li>完美支持服务端渲染（SSR）</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>缓存机制</h3>
        <div class="code-example">
          <pre><code>const &#123; data &#125; = await useAsyncData(
  `news-${type}`,  // 缓存 key
  () => $fetch(url),
  &#123; 
    watch: [() => type],
    getCachedData: (key) => useNuxtData(key)
  &#125;
)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Status -->
    <div class="cache-status" v-if="data">
      <div class="status-header">
        <div
          class="status-indicator"
          :class="{ cached: isCached, fresh: !isCached }"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              v-if="isCached"
              fill-rule="evenodd"
              d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.491 4.491 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
              clip-rule="evenodd"
            />
            <path
              v-else
              fill-rule="evenodd"
              d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508 3.5 3.5 0 006.972 0 32.903 32.903 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{{ isCached ? "使用缓存" : "新获取数据" }}</span>
        </div>
        <span class="last-time" v-if="lastFetchTime"
          >最后更新: {{ lastFetchTime }}</span
        >
      </div>
      <div class="cache-details">
        <div class="cache-detail-item">
          <span class="detail-label">缓存 Key:</span>
          <code class="detail-value">news-{{ route.params.type }}</code>
        </div>
        <div class="cache-detail-item">
          <span class="detail-label">适用场景:</span>
          <span class="detail-value">跨页面切换时保持缓存</span>
        </div>
        <div class="cache-detail-item">
          <span class="detail-label">缓存特点:</span>
          <span class="detail-value">页面切换时缓存保留，再次进入直接使用</span>
        </div>
        <div class="cache-tip">💡 提示：适合需要在多个页面间共享数据的场景</div>
      </div>
    </div>

    <!-- Data Display -->
    <div v-if="pending" class="loading-state">
      <div class="spinner"></div>
      <p>正在加载数据...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
          clip-rule="evenodd"
        />
      </svg>
      <p>获取数据失败</p>
      <span class="error-detail">{{ error }}</span>
    </div>

    <div v-else-if="data" class="content">
      <!-- Info Bar -->
      <div class="info-bar">
        <div class="info-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508 3.5 3.5 0 006.972 0 32.903 32.903 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{{ getTypeName(route.params.type as string) }}</span>
        </div>
        <div class="info-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{{ data.update_time }}</span>
        </div>
        <div class="info-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508 3.5 3.5 0 006.972 0 32.903 32.903 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6z"
              clip-rule="evenodd"
            />
          </svg>
          <span>共 {{ data.list.length }} 条</span>
        </div>
        <button @click="handleRefresh" class="refresh-btn" :disabled="pending">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            :class="{ spinning: pending }"
          >
            <path
              fill-rule="evenodd"
              d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.672a.75.75 0 01.647.74l-1.903 11.793a7.5 7.5 0 01-12.548 3.364L4.755 10.059z"
              clip-rule="evenodd"
            />
          </svg>
          {{ pending ? "刷新中..." : "刷新数据" }}
        </button>
      </div>

      <!-- News List -->
      <ul class="news-list">
        <li v-for="(item, index) in data.list" :key="index" class="news-item">
          <span class="index" :class="{ top: index < 3 }">{{ index + 1 }}</span>
          <a :href="item.url" target="_blank" class="news-link">
            <span class="news-title">{{ item.title }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
                clip-rule="evenodd"
              />
              <path
                fill-rule="evenodd"
                d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                clip-rule="evenodd"
              />
            </svg>
          </a>
          <span class="hot-value">{{ formatHotValue(item.hot_value) }}</span>
        </li>
      </ul>
    </div>

    <div v-else class="empty-state">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z"
          clip-rule="evenodd"
        />
        <path
          d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z"
        />
      </svg>
      <p>暂无数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NewsResponse } from "@/types/news";

const route = useRoute();
const ApiUrl = "https://uapis.cn/api/v1/misc/hotboard";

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
  }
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

<style scoped>
.news-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.back-link:hover {
  color: #10b981;
}

.back-link svg {
  width: 20px;
  height: 20px;
}

.method-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.method-badge.use-async {
  background: #ecfdf5;
  color: #10b981;
}

.method-badge svg {
  width: 18px;
  height: 18px;
}

/* Page Title */
.page-title {
  text-align: center;
  margin-bottom: 2rem;
}

.page-title h1 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #64748b;
  font-size: 1.125rem;
}

.subtitle code {
  background: #f1f5f9;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  color: #10b981;
}

/* Method Info */
.method-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.info-card h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.info-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-card li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.5rem;
  color: #64748b;
  font-size: 0.875rem;
}

.info-card li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #10b981;
  font-weight: bold;
}

.code-example {
  background: #1e293b;
  border-radius: 0.5rem;
  padding: 1rem;
  overflow-x: auto;
}

.code-example code {
  color: #e2e8f0;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.75rem;
}

/* Cache Status */
.cache-status {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
  border: 1px solid #a7f3d0;
  border-radius: 0.75rem;
  margin-bottom: 2rem;
}

.status-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
}

.status-indicator svg {
  width: 20px;
  height: 20px;
}

.status-indicator.cached {
  color: #059669;
}

.status-indicator.fresh {
  color: #0284c7;
}

.last-time {
  color: #065f46;
  font-size: 0.875rem;
}

.cache-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.cache-detail-item {
  display: flex;
  gap: 0.5rem;
  color: #065f46;
  font-size: 0.875rem;
  align-items: center;
}

.detail-label {
  font-weight: 600;
  flex-shrink: 0;
}

.detail-value {
  background: rgba(255, 255, 255, 0.6);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.8rem;
  color: #065f46;
}

.cache-tip {
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 0.5rem;
  color: #065f46;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #64748b;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #10b981;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Error State */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #ef4444;
}

.error-state svg {
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
}

.error-detail {
  font-size: 0.875rem;
  color: #64748b;
  margin-top: 0.5rem;
}

/* Content */
.content {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  overflow: hidden;
}

/* Info Bar */
.info-bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 0.875rem;
}

.info-item svg {
  width: 18px;
  height: 18px;
}

.refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  padding: 0.5rem 1rem;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.refresh-btn:hover:not(:disabled) {
  background: #059669;
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.refresh-btn svg {
  width: 18px;
  height: 18px;
}

.refresh-btn svg.spinning {
  animation: spin 1s linear infinite;
}

/* News List */
.news-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.news-item {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  transition: background-color 0.2s;
}

.news-item:last-child {
  border-bottom: none;
}

.news-item:hover {
  background: #f8fafc;
}

.index {
  width: 40px;
  text-align: center;
  font-weight: 600;
  color: #94a3b8;
  font-size: 1rem;
}

.index.top {
  color: #ef4444;
}

.news-link {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #1e293b;
  text-decoration: none;
  transition: color 0.2s;
}

.news-link:hover {
  color: #10b981;
}

.news-title {
  flex: 1;
}

.news-link svg {
  width: 16px;
  height: 16px;
  color: #94a3b8;
  flex-shrink: 0;
}

.hot-value {
  font-weight: 600;
  color: #ef4444;
  font-size: 0.875rem;
  white-space: nowrap;
  padding-left: 1rem;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #94a3b8;
}

.empty-state svg {
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .method-info {
    grid-template-columns: 1fr;
  }

  .info-bar {
    flex-wrap: wrap;
    gap: 1rem;
  }

  .refresh-btn {
    margin-left: 0;
    width: 100%;
    justify-content: center;
  }

  .cache-status {
    flex-direction: column;
  }
}
</style>
