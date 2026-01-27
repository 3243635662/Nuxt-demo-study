<template>
  <!-- <Head>
    <Title>登录 - Nuxt3_demo1</Title>
    <Meta name="description" content="这是一个Nuxt3_demo1登录页面" />
  </Head> -->
  <div class="login-page">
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
            d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
            clip-rule="evenodd"
          />
        </svg>
        用户认证
      </div>
    </header>

    <!-- Login Card -->
    <div class="login-card">
      <div class="login-header">
        <div class="lock-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        <h1>欢迎回来</h1>
        <p>登录以访问更多功能</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="username">用户名</label>
          <div class="input-wrapper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clip-rule="evenodd"
              />
            </svg>
            <input
              id="username"
              v-model="form.username"
              type="text"
              placeholder="请输入用户名"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label for="password">密码</label>
          <div class="input-wrapper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                clip-rule="evenodd"
              />
            </svg>
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              required
            />
          </div>
        </div>

        <button type="submit" class="login-button" :disabled="loading">
          <svg
            v-if="loading"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="spinner"
          >
            <path
              fill-rule="evenodd"
              d="M4.5 9.75a6 6 0 0111.573-2.226 3.75 3.75 0 014.133 4.303A6 6 0 0118 20.25H6a6 6 0 01-1.5-11.775 3.75 3.75 0 01-.962-1.275 6.056 6.056 0 01-.575 1.348 3.75 3.75 0 01-.575-1.348 6.056 6.056 0 01-.962-1.275A6 6 0 014.5 9.75z"
              clip-rule="evenodd"
            />
          </svg>
          {{ loading ? "登录中..." : "登录" }}
        </button>
      </form>

      <!-- Demo Info -->
      <div class="demo-info">
        <div class="info-header">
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
          <span>演示说明</span>
        </div>
        <p>这是一个演示页面，输入任意用户名和密码即可登录。</p>
        <div class="concept-list">
          <div class="concept-item">
            <span class="concept-label">状态管理</span>
            <code>useCurrentUser()</code>
          </div>
          <div class="concept-item">
            <span class="concept-label">编程导航</span>
            <code>navigateTo()</code>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 设置head
// useHead({
//   title: "登录 - Nuxt3_demo1",
//   meta: [{ name: "description", content: "这是一个Nuxt3_demo1登录页面" }],
// });
// 或者也可以使用useSeoMeta
const isLogin = ref(false);

// useSeoMeta({
//   description: "这是一个Nuxt3_demo1登录页面",
//   title: () => (isLogin.value ? "已登录 - Nuxt3_demo1" : "登录 - Nuxt3_demo1"),
// });
// 上方使用这些组合式函数比在nuxt.config.ts中设置head要灵活得多，因为可以在不同的页面中设置不同的head,以及可以使用响应式变量
// 为了使用方便，都可以使用Head  Title  Meta Style 等内置的组件
// 例如：第二行代码

const currentUser = useCurrentUser();
const router = useRouter();
const form = ref({
  username: "",
  password: "",
});

const loading = ref(false);

const handleLogin = async () => {
  if (!form.value.username || !form.value.password) {
    alert("请填写用户名和密码");
    return;
  }

  loading.value = true;

  // Simulate login delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  currentUser.value.username = form.value.username;
  currentUser.value.password = form.value.password;
  currentUser.value.isLogin = true;

  // 设置 cookie，供 server middleware 使用
  const cookie = useCookie('isLogin', { maxAge: 60 * 60 * 24 * 7 })
  cookie.value = 'true'

  const userNameCookie = useCookie('userName', { maxAge: 60 * 60 * 24 * 7 })
  userNameCookie.value = form.value.username

  alert(`登录成功！欢迎 ${form.value.username}`);
  router.push("/");

  loading.value = false;
};
</script>

<style scoped>
.login-page {
  max-width: 440px;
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

/* Login Card */
.login-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2.5rem;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.lock-icon {
  width: 64px;
  height: 64px;
  background: #eff6ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}

.lock-icon svg {
  width: 32px;
  height: 32px;
  color: #3b82f6;
}

.login-header h1 {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.login-header p {
  color: #64748b;
}

/* Form */
.login-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
}

.input-wrapper {
  position: relative;
}

.input-wrapper svg {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #94a3b8;
}

.input-wrapper input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s;
  box-sizing: border-box;
}

.input-wrapper input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input-wrapper input::placeholder {
  color: #9ca3af;
}

.login-button {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.spinner {
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Demo Info */
.demo-info {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  color: #3b82f6;
  font-weight: 600;
}

.info-header svg {
  width: 20px;
  height: 20px;
}

.demo-info p {
  color: #64748b;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.concept-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.concept-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 0.875rem;
}

.concept-label {
  color: #64748b;
}

.concept-item code {
  background: #f1f5f9;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.75rem;
  color: #3b82f6;
}

/* Responsive */
@media (max-width: 480px) {
  .login-card {
    padding: 1.5rem;
  }

  .concept-list {
    flex-direction: column;
  }
}
</style>
