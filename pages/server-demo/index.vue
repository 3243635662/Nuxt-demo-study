<template>
  <div class="server-demo-page">
    <!-- Header -->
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

      <div class="page-badge">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-16.5 0v1.5m16.5-1.5v1.5"
            clip-rule="evenodd"
          />
        </svg>
        Server API
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <span class="badge">Nuxt 3 Server</span>
        <h1>服务端 API 开发</h1>
        <p>
          学习如何在 Nuxt 3 中使用 server 目录定义 API
          接口，支持路由、参数和请求处理
        </p>
      </div>
      <div class="hero-visual">
        <div class="server-visual">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z"
            />
          </svg>
        </div>
      </div>
    </section>

    <!-- isLogin switch -->
    <div class="isLogin-switch">
      <label>
        <input
          type="checkbox"
          v-model="currentUser.isLogin"
          @change="handleLoginChange"
        />
        模拟登录状态
      </label>
      <div class="auth-tip">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clip-rule="evenodd"
          />
        </svg>
        <span>取消勾选可演示未登录状态，访问 API 将返回 401 错误</span>
      </div>
    </div>

    <!-- API Examples -->
    <section class="api-section">
      <h2>API 接口示例</h2>
      <p class="section-desc">点击下方按钮测试不同的 API 接口</p>

      <div class="api-grid">
        <!-- GET /api/test -->
        <div class="api-card">
          <div class="api-header">
            <span class="method get">GET</span>
            <span class="endpoint">/api/test</span>
          </div>
          <p>简单的 GET 请求测试接口</p>
          <button @click="fetchTest" class="api-button" :disabled="loading">
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div v-if="responses.test" class="api-response">
            <pre>{{ responses.test }}</pre>
          </div>
        </div>

        <!-- POST /api/test -->
        <div class="api-card">
          <div class="api-header">
            <span class="method post">POST</span>
            <span class="endpoint">/api/test</span>
          </div>
          <p>POST 请求测试接口</p>
          <button @click="fetchPostTest" class="api-button" :disabled="loading">
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div v-if="responses.post" class="api-response">
            <pre>{{ responses.post }}</pre>
          </div>
        </div>

        <!-- GET /api/users/:id -->
        <div class="api-card">
          <div class="api-header">
            <span class="method get">GET</span>
            <span class="endpoint">/api/users/:id</span>
          </div>
          <p>动态路由参数和查询参数</p>
          <div class="api-inputs">
            <input
              v-model="userId"
              type="text"
              placeholder="用户 ID"
              class="api-input"
            />
            <input
              v-model="userQuery"
              type="text"
              placeholder="查询参数 (如: name=张三)"
              class="api-input"
            />
          </div>
          <button @click="fetchUser" class="api-button" :disabled="loading">
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div v-if="responses.user" class="api-response">
            <pre>{{ responses.user }}</pre>
          </div>
        </div>

        <!-- Post /api/test?name=张三 -->
        <div class="api-card">
          <div class="api-header">
            <span class="method post">POST</span>
            <span class="endpoint">/api/test?name=张三</span>
          </div>
          <p>POST接口,使用readBody读取请求体</p>
          <button
            @click="fetchPostTestName"
            class="api-button"
            :disabled="loading"
          >
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div v-if="responses.id" class="api-response">
            <pre>{{ responses.id }}</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Knowledge Points -->
    <section class="knowledge-section">
      <h2>知识点</h2>
      <div class="knowledge-grid">
        <div class="knowledge-card">
          <div class="knowledge-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              />
            </svg>
          </div>
          <h3>defineEventHandler</h3>
          <p>定义服务端事件处理器，处理 HTTP 请求</p>
        </div>

        <div class="knowledge-card">
          <div class="knowledge-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
          </div>
          <h3>getRouterParam</h3>
          <p>获取路由参数，如 /api/users/:id 中的 id</p>
        </div>

        <div class="knowledge-card">
          <div class="knowledge-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>
          <h3>getQuery</h3>
          <p>获取查询参数，如 ?name=张三&age=25</p>
        </div>

        <div class="knowledge-card">
          <div class="knowledge-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3>readBody</h3>
          <p>读取 POST/PUT 请求的 body 数据</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Server API 开发 - Nuxt3_demo1",
  meta: [
    {
      name: "description",
      content: "学习 Nuxt 3 中的 Server API 开发，包括路由、参数和请求处理",
    },
    {
      name: "keywords",
      content:
        "Nuxt3, Server API, defineEventHandler, getRouterParam, getQuery",
    },
  ],
});
const currentUser = useCurrentUser();
const loading = ref(false);

const responses = ref({
  id: null as any,
  test: null as any,
  post: null as any,
  user: null as any,
});

const userId = ref("2");
const userQuery = ref("name=张三&age=25");
const handleLoginChange = () => {
  const status = currentUser.value.isLogin ? "已登录" : "未登录";

  if (currentUser.value.isLogin) {
    // 切换到已登录状态，设置 cookie
    const cookie = useCookie("isLogin", { maxAge: 60 * 60 * 24 * 7 });
    cookie.value = "true";

    const userNameCookie = useCookie("userName", { maxAge: 60 * 60 * 24 * 7 });
    userNameCookie.value = "测试用户";
  } else {
    // 切换到未登录状态，清除 cookie
    const cookie = useCookie("isLogin");
    if (cookie) {
      cookie.value = null;
    }

    const userNameCookie = useCookie("userName");
    if (userNameCookie) {
      userNameCookie.value = null;
    }
  }

  // 使用浏览器原生提示
  alert(`登录状态切换成功！当前状态：${status}`);
};

const fetchTest = async () => {
  loading.value = true;
  try {
    const data = await $fetch("/api/test");
    responses.value.test = data;
  } catch (error: any) {
    if (error?.statusCode === 401) {
      responses.value.test = { error: "未授权 - 请先登录" };
    } else {
      responses.value.test = { error: "请求失败" };
    }
  }
  loading.value = false;
};

const fetchPostTest = async () => {
  loading.value = true;
  try {
    const data = await $fetch("/api/test", { method: "POST" });
    responses.value.post = data;
  } catch (error: any) {
    if (error?.statusCode === 401) {
      responses.value.post = { error: "未授权 - 请先登录" };
    } else {
      responses.value.post = { error: "请求失败" };
    }
  }
  loading.value = false;
};

const fetchUser = async () => {
  loading.value = true;
  try {
    const queryStr = userQuery.value ? `?${userQuery.value}` : "";
    const data = await $fetch(`/api/users/${userId.value}${queryStr}`);
    responses.value.user = data;
  } catch (error: any) {
    if (error?.statusCode === 401) {
      responses.value.user = { error: "未授权 - 请先登录" };
    } else {
      responses.value.user = { error: "请求失败" };
    }
  }
  loading.value = false;
};

const fetchPostTestName = async () => {
  loading.value = true;
  try {
    const data = await $fetch("/api/test", {
      method: "POST",
      body: { name: "张三" },
    });
    responses.value.id = data;
  } catch (error: any) {
    if (error?.statusCode === 401) {
      responses.value.id = { error: "未授权 - 请先登录" };
    } else {
      responses.value.id = { error: "请求失败" };
    }
  }
  loading.value = false;
};
</script>

<style scoped>
.server-demo-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3rem;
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
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.page-badge svg {
  width: 18px;
  height: 18px;
}

/* Hero Section */
.hero-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 4rem 0;
  margin-bottom: 4rem;
}

.hero-content .badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #eef2ff;
  color: #6366f1;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

.hero-content h1 {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.1;
  color: #1e293b;
  margin-bottom: 1.5rem;
}

.hero-content p {
  font-size: 1.25rem;
  color: #64748b;
  line-height: 1.6;
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.server-visual {
  width: 280px;
  height: 280px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 25px 50px -12px rgba(99, 102, 241, 0.25);
}

.server-visual svg {
  width: 140px;
  height: 140px;
  color: white;
}

/* isLogin Switch */
.isLogin-switch {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  margin-bottom: 3rem;
}

.isLogin-switch label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-weight: 500;
  color: #1e293b;
}

.isLogin-switch input[type="checkbox"] {
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
  accent-color: #6366f1;
}

.auth-tip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #fef3c7;
  border: 1px solid #fcd34d;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #92400e;
}

.auth-tip svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

/* API Section */
.api-section {
  margin-bottom: 4rem;
}

.api-section h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
  margin-bottom: 0.5rem;
}

.section-desc {
  text-align: center;
  color: #64748b;
  font-size: 1.125rem;
  margin-bottom: 3rem;
}

.api-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.api-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.5rem;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  min-height: 280px;
}

.api-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.api-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.method {
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.method.get {
  background: #ecfdf5;
  color: #10b981;
}

.method.post {
  background: #fef3c7;
  color: #f59e0b;
}

.endpoint {
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #64748b;
}

.api-card > p {
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.api-inputs {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.api-input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.api-input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.api-button {
  width: 100%;
  padding: 0.625rem 1rem;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.api-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}

.api-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.api-response {
  margin-top: auto;
  padding: 1rem;
  background: #1e293b;
  border-radius: 0.5rem;
  overflow-x: auto;
  overflow-y: auto;
  max-height: 150px;
  min-height: 80px;
}

.api-response pre {
  margin: 0;
  color: #e2e8f0;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;
  word-break: break-all;
}

/* Knowledge Section */
.knowledge-section {
  margin-bottom: 4rem;
}

.knowledge-section h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
  margin-bottom: 2rem;
}

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.knowledge-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
}

.knowledge-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.knowledge-icon {
  width: 56px;
  height: 56px;
  background: #eef2ff;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.knowledge-icon svg {
  width: 28px;
  height: 28px;
  color: #6366f1;
}

.knowledge-card h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.knowledge-card p {
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-section {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 3rem 0;
  }

  .hero-visual {
    order: -1;
  }

  .hero-content h1 {
    font-size: 2.5rem;
  }

  .api-grid {
    grid-template-columns: 1fr;
  }

  .knowledge-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
