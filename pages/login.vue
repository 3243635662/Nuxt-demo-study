<template>
  <div class="max-w-md mx-auto px-4 sm:px-6 py-8">
    <!-- Header -->
    <header class="flex items-center justify-between mb-8">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-slate-500 font-medium transition-colors duration-200 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-500 rounded-full font-semibold text-sm"
      >
        <Icon name="heroicons:lock-closed" class="w-4 h-4" />
        用户认证
      </div>
    </header>

    <!-- Login Card -->
    <div
      class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-lg"
    >
      <div class="text-center mb-8">
        <div
          class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <Icon name="heroicons:lock-closed" class="w-8 h-8 text-blue-500" />
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">欢迎回来</h1>
        <p class="text-slate-500">登录以访问更多功能</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6 mb-8">
        <div>
          <label for="username" class="block font-medium text-slate-700 mb-2">
            用户名
          </label>
          <div class="relative">
            <Icon
              name="heroicons:user"
              class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
            />
            <input
              id="username"
              v-model="form.username"
              type="text"
              placeholder="请输入用户名"
              required
              class="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg text-base transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label for="password" class="block font-medium text-slate-700 mb-2">
            密码
          </label>
          <div class="relative">
            <Icon
              name="heroicons:lock-closed"
              class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
            />
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              required
              class="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg text-base transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 placeholder:text-slate-400"
            />
          </div>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          <Icon
            v-if="loading"
            name="heroicons:arrow-path"
            class="w-5 h-5 animate-spin"
          />
          {{ loading ? "登录中..." : "登录" }}
        </button>
      </form>

      <!-- Demo Info -->
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <div class="flex items-center gap-2 mb-3 text-blue-500 font-semibold">
          <Icon name="heroicons:information-circle" class="w-5 h-5" />
          <span>演示说明</span>
        </div>
        <p class="text-slate-500 text-sm mb-4">
          这是一个演示页面，输入任意用户名和密码即可登录。
        </p>
        <div class="flex flex-wrap gap-3">
          <div
            class="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
          >
            <span class="text-slate-500">状态管理</span>
            <code
              class="bg-slate-100 px-2 py-0.5 rounded font-mono text-xs text-blue-500"
            >
              useCurrentUser()
            </code>
          </div>
          <div
            class="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
          >
            <span class="text-slate-500">编程导航</span>
            <code
              class="bg-slate-100 px-2 py-0.5 rounded font-mono text-xs text-blue-500"
            >
              navigateTo()
            </code>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const currentUser = useCurrentUser();
const router = useRouter();
const form = ref({
  username: "admin",
  password: "123456",
});

const loading = ref(false);

// 使用cookie的简单登录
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
  const cookie = useCookie("isLogin", { maxAge: 60 * 60 * 24 * 7 });
  cookie.value = "true";

  const userNameCookie = useCookie("userName", { maxAge: 60 * 60 * 24 * 7 });
  userNameCookie.value = form.value.username;

  alert(`登录成功！欢迎 ${form.value.username}`);
  router.push("/");

  loading.value = false;
};
</script>