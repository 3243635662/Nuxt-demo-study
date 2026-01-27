<template>
  <div class="user-detail-page">
    <!-- Header Section -->
    <header class="page-header">
      <NuxtLink to="/users" class="back-link">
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
        返回用户列表
      </NuxtLink>

      <div class="page-badge">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
            clip-rule="evenodd"
          />
        </svg>
        用户详情
      </div>
    </header>

    <!-- Page Title -->
    <div class="page-title">
      <h1>用户详情</h1>
      <p class="subtitle">
        ID: <code>{{ userId }}</code>
      </p>
    </div>

    <!-- User Info Card -->
    <div class="user-card">
      <div class="user-avatar">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
      <div class="user-info">
        <h2>{{ user.name }}</h2>
        <p class="email">{{ user.email }}</p>
        <div class="user-meta">
          <span class="meta-item">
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
            用户 ID: {{ user.id }}
          </span>
          <span class="meta-item">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z"
                clip-rule="evenodd"
              />
            </svg>
            注册时间: {{ user.joinDate }}
          </span>
        </div>
      </div>
    </div>

    <!-- Concept Explanation -->
    <div class="concept-section">
      <h2>路由参数</h2>
      <div class="info-grid">
        <div class="info-card">
          <h3>获取参数</h3>
          <div class="code-example">
            <pre><code><span class="keyword">const</span> route = <span class="function">useRoute</span>()
<span class="keyword">const</span> userId = route.params.id</code></pre>
          </div>
        </div>
        <div class="info-card">
          <h3>当前参数值</h3>
          <p>
            用户 ID: <code>{{ userId }}</code>
          </p>
          <p>
            完整路径: <code>{{ route.path }}</code>
          </p>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions-section">
      <h2>操作</h2>
      <div class="action-buttons">
        <NuxtLink to="/users" class="action-btn primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clip-rule="evenodd"
            />
          </svg>
          返回列表
        </NuxtLink>
        <NuxtLink to="/" class="action-btn secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M8.5 3.528v4.644c0 .729-.29 1.428-.805 1.944l-1.217 1.216a8.75 8.75 0 01-3.782-3.782.75.75 0 01.798-.03l3.628-2.318A2.25 2.25 0 0110.5 4.75a2.25 2.25 0 012.25 2.25v1.053c0 .543-.196 1.071-.54 1.456l-3.47 3.47a1.25 1.25 0 01-1.76-1.76l4.964-4.964a.75.75 0 00-.227-.427A6.027 6.027 0 018.5 6.75v-.75H7a.75.75 0 00-.53 1.28z"
              clip-rule="evenodd"
            />
          </svg>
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
  return users[id] || { id, name: "用户", email: "-", joinDate: "-" };
});
</script>

<style scoped>
.user-detail-page {
  max-width: 800px;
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

.page-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.page-badge svg {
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

/* User Card */
.user-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2rem;
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  margin-bottom: 2rem;
}

.user-avatar {
  width: 100px;
  height: 100px;
  background: #eff6ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-avatar svg {
  width: 56px;
  height: 56px;
  color: #3b82f6;
}

.user-info {
  flex: 1;
}

.user-info h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.email {
  color: #64748b;
  margin-bottom: 1rem;
}

.user-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 0.875rem;
}

.meta-item svg {
  width: 18px;
  height: 18px;
}

/* Concept Section */
.concept-section {
  margin-bottom: 2rem;
}

.concept-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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

.info-card p {
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.info-card code {
  background: #f1f5f9;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.8rem;
  color: #3b82f6;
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

.keyword {
  color: #c084fc;
}
.function {
  color: #60a5fa;
}

/* Actions Section */
.actions-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.action-buttons {
  display: flex;
  gap: 1rem;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.action-btn svg {
  width: 20px;
  height: 20px;
}

.action-btn.primary {
  background: #3b82f6;
  color: white;
}

.action-btn.primary:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.action-btn.secondary {
  background: white;
  color: #3b82f6;
  border: 2px solid #3b82f6;
}

.action-btn.secondary:hover {
  background: #eff6ff;
}

/* Responsive */
@media (max-width: 768px) {
  .user-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .user-meta {
    justify-content: center;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-btn {
    justify-content: center;
  }
}
</style>
