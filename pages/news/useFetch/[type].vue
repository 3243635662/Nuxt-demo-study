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

      <div class="method-badge use-fetch">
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
        useFetch
      </div>
    </header>

    <!-- Page Title -->
    <div class="page-title">
      <h1>新闻热榜</h1>
      <p class="subtitle">使用 <code>useFetch</code> 获取实时热榜数据</p>
    </div>

    <!-- Method Description -->
    <div class="method-info">
      <div class="info-card">
        <h3>方法特点</h3>
        <ul>
          <li>自动处理请求状态（pending、error）</li>
          <li>服务端渲染友好（SSR）</li>
          <li>内置 loading 和错误处理</li>
          <li>支持响应式数据更新</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>返回值</h3>
        <div class="code-example">
          <pre><code>const &#123; data, pending, error, refresh &#125; = await useFetch(url, options)</code></pre>
        </div>
      </div>
    </div>

    <!-- Cache Info -->
    <div class="cache-info">
      <div class="info-header">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
            clip-rule="evenodd"
          />
        </svg>
        <span>缓存机制</span>
      </div>
      <div class="cache-content">
        <div class="cache-item">
          <strong>适用场景：</strong>
          <span>单个页面内需要重复使用相同数据</span>
        </div>
        <div class="cache-item">
          <strong>缓存特点：</strong>
          <span>页面切换时缓存会被清除，再次进入会重新请求</span>
        </div>
        <div class="cache-item">
          <strong>刷新数据：</strong>
          <span>调用 refresh() 会重新请求并更新缓存</span>
        </div>
        <div class="cache-tip">
          💡 提示：如果需要在跨页面切换时保持缓存，请使用 useAsyncData
        </div>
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
      <span class="error-detail">{{ error.message }}</span>
    </div>

    <div v-else-if="newsData" class="content">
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
              d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508 3.5 3.5 0 006.972 0 32.903 32.903 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6zM8.05 14.943a33.54 33.54 0 003.9 0 2 2 0 01-3.9 0z"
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
          <span>{{ newsData.update_time }}</span>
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
          <span>共 {{ newsData.list.length }} 条</span>
        </div>
        <button
          @click="handleRefresh"
          class="refresh-btn"
          :disabled="refreshing"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            :class="{ spinning: refreshing }"
          >
            <path
              fill-rule="evenodd"
              d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.672a.75.75 0 01.647.74l-1.903 11.793a7.5 7.5 0 01-12.548 3.364L4.755 10.059zm9.908-1.603A7.5 7.5 0 0116 8a7.5 7.5 0 01-11.303 3.364L3.345 9.561a.75.75 0 01.647-.74h3.183a.75.75 0 000-1.5H2.5L3.345 2.74A7.5 7.5 0 018 1.5a7.5 7.5 0 017.5 7.5 7.5 7.5 0 01-1.145 3.957z"
              clip-rule="evenodd"
            />
          </svg>
          {{ refreshing ? "刷新中..." : "刷新数据" }}
        </button>
      </div>

      <!-- News List -->
      <ul class="news-list">
        <li
          v-for="(item, index) in newsData.list"
          :key="index"
          class="news-item"
        >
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
  color: #3b82f6;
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

.method-badge.use-fetch {
  background: #eff6ff;
  color: #3b82f6;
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
  color: #3b82f6;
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
  font-size: 0.8rem;
}

/* Cache Info */
.cache-info {
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border: 1px solid #bfdbfe;
  border-radius: 0.75rem;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  color: #1e40af;
  margin-bottom: 1rem;
}

.info-header svg {
  width: 20px;
  height: 20px;
}

.cache-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.cache-item {
  display: flex;
  gap: 0.5rem;
  color: #1e3a8a;
  font-size: 0.875rem;
  line-height: 1.5;
}

.cache-item strong {
  flex-shrink: 0;
  color: #1e40af;
}

.cache-tip {
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 0.5rem;
  color: #1e40af;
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
  border-top-color: #3b82f6;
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
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.refresh-btn:hover:not(:disabled) {
  background: #2563eb;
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
  color: #3b82f6;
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
}
</style>
