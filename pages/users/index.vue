<template>
  <div class="users-page">
    <!-- Header Section -->
    <header class="page-header">
      <NuxtLink to="/" class="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clip-rule="evenodd" />
        </svg>
        返回首页
      </NuxtLink>
      
      <div class="page-badge">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 0 3.75 3.75 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.783a.75.75 0 01-.437-.695z" clip-rule="evenodd" />
        </svg>
        用户管理
      </div>
    </header>

    <!-- Page Title -->
    <div class="page-title">
      <h1>用户列表</h1>
      <p class="subtitle">学习动态路由和路由参数处理</p>
    </div>

    <!-- Concept Explanation -->
    <div class="concept-section">
      <h2>核心概念</h2>
      <div class="concept-grid">
        <div class="concept-card">
          <div class="concept-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M3 9a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 9zm0 6.75a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3>动态路由</h3>
          <p>使用 <code>[id].vue</code> 创建动态路由，通过 <code>route.params.id</code> 获取参数</p>
        </div>
        <div class="concept-card">
          <div class="concept-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3>路由导航</h3>
          <p>使用 <code>NuxtLink</code> 组件实现客户端导航，或 <code>navigateTo()</code> 函数编程式导航</p>
        </div>
        <div class="concept-card">
          <div class="concept-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 0 3.75 3.75 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3>useRoute</h3>
          <p>使用 <code>useRoute()</code> Hook 获取当前路由信息，包括路径、参数和查询字符串</p>
        </div>
      </div>
    </div>

    <!-- Users List -->
    <div class="users-section">
      <h2>用户列表</h2>
      <div class="users-grid">
        <NuxtLink 
          v-for="user in users" 
          :key="user.id" 
          :to="`/users/${user.id}`"
          class="user-card"
        >
          <div class="user-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="user-info">
            <h3>{{ user.name }}</h3>
            <p>{{ user.email }}</p>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="arrow-icon">
            <path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd" />
          </svg>
        </NuxtLink>
      </div>
    </div>

    <!-- Code Example -->
    <div class="code-section">
      <h2>代码示例</h2>
      <div class="code-block">
        <div class="code-header">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <pre><code><span class="comment">// 获取路由参数</span>
<span class="keyword">const</span> route = <span class="function">useRoute</span>()

<span class="comment">// 访问动态路由参数</span>
<span class="keyword">const</span> userId = route.params.id

<span class="comment">// 编程式导航</span>
<span class="keyword">const</span> router = <span class="function">useRouter</span>()
router.<span class="function">push</span>(<span class="string">`/users/${userId}`</span>)</code></pre>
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

<style scoped>
.users-page {
  max-width: 1000px;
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
  color: #64748B;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.back-link:hover {
  color: #3B82F6;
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
  background: #EFF6FF;
  color: #3B82F6;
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
  margin-bottom: 3rem;
}

.page-title h1 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1E293B;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #64748B;
  font-size: 1.125rem;
}

/* Concept Section */
.concept-section {
  margin-bottom: 3rem;
}

.concept-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 1.5rem;
}

.concept-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.concept-card {
  background: white;
  border: 1px solid #E2E8F0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 0.2s;
}

.concept-card:hover {
  border-color: #3B82F6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

.concept-icon {
  width: 48px;
  height: 48px;
  background: #EFF6FF;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.concept-icon svg {
  width: 24px;
  height: 24px;
  color: #3B82F6;
}

.concept-card h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 0.5rem;
}

.concept-card p {
  color: #64748B;
  font-size: 0.875rem;
  line-height: 1.6;
}

.concept-card code {
  background: #F1F5F9;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.8rem;
  color: #3B82F6;
}

/* Users Section */
.users-section {
  margin-bottom: 3rem;
}

.users-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 1.5rem;
}

.users-grid {
  display: grid;
  gap: 1rem;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border: 1px solid #E2E8F0;
  border-radius: 0.75rem;
  text-decoration: none;
  transition: all 0.2s;
}

.user-card:hover {
  border-color: #3B82F6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  transform: translateX(4px);
}

.user-avatar {
  width: 56px;
  height: 56px;
  background: #EFF6FF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-avatar svg {
  width: 32px;
  height: 32px;
  color: #3B82F6;
}

.user-info {
  flex: 1;
}

.user-info h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 0.25rem;
}

.user-info p {
  color: #64748B;
  font-size: 0.875rem;
}

.arrow-icon {
  width: 20px;
  height: 20px;
  color: #94A3B8;
  flex-shrink: 0;
}

/* Code Section */
.code-section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 1.5rem;
}

.code-block {
  background: #1E293B;
  border-radius: 0.75rem;
  overflow: hidden;
}

.code-header {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  background: #334155;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red { background: #EF4444; }
.dot.yellow { background: #F59E0B; }
.dot.green { background: #10B981; }

.code-block pre {
  padding: 1.5rem;
  margin: 0;
  overflow-x: auto;
}

.code-block code {
  color: #E2E8F0;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
  line-height: 1.7;
}

.comment { color: #64748B; }
.keyword { color: #C084FC; }
.function { color: #60A5FA; }
.string { color: #34D399; }

/* Responsive */
@media (max-width: 768px) {
  .concept-grid {
    grid-template-columns: 1fr;
  }

  .user-card {
    flex-wrap: wrap;
  }

  .arrow-icon {
    display: none;
  }
}
</style>
