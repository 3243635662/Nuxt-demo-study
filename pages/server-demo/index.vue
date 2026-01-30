<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <header class="flex items-center justify-between mb-12">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-500 font-medium transition-colors duration-200"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm bg-gradient-to-r from-indigo-500 to-violet-500 text-white"
      >
        <Icon name="heroicons:server" class="w-4 h-4" />
        Server API
      </div>
    </header>

    <!-- Hero Section -->
    <section class="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8 lg:py-16 mb-12">
      <div class="text-center lg:text-left order-2 lg:order-1">
        <span class="inline-block px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium mb-6">
          Nuxt 3 Server
        </span>
        <h1 class="text-4xl sm:text-5xl font-bold text-slate-800 leading-tight mb-6">
          服务端 API 开发
        </h1>
        <p class="text-lg text-slate-500 leading-relaxed">
          学习如何在 Nuxt 3 中使用 server 目录定义 API
          接口，支持路由、参数和请求处理
        </p>
      </div>
      <div class="flex justify-center order-1 lg:order-2">
        <div class="w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/25">
          <Icon name="heroicons:cube" class="w-24 h-24 sm:w-32 sm:h-32 text-white" />
        </div>
      </div>
    </section>

    <!-- isLogin switch -->
    <div class="flex flex-wrap items-center justify-center gap-4 p-6 bg-slate-50 border border-slate-200 rounded-xl mb-12">
      <label class="inline-flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          v-model="currentUser.isLogin"
          @change="handleLoginChange"
          class="w-5 h-5 rounded border-slate-300 text-indigo-500 focus:ring-indigo-500"
        />
        <span class="font-medium text-slate-700">模拟登录状态</span>
      </label>
      <div class="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-700">
        <Icon name="heroicons:information-circle" class="w-4 h-4 flex-shrink-0" />
        <span>取消勾选可演示未登录状态，访问 API 将返回 401 错误</span>
      </div>
    </div>

    <!-- API Examples -->
    <section class="mb-16">
      <h2 class="text-3xl font-bold text-slate-800 text-center mb-2">
        API 接口示例
      </h2>
      <p class="text-center text-slate-500 text-lg mb-10">
        点击下方按钮测试不同的 API 接口
      </p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- GET /api/test -->
        <div class="group bg-white rounded-xl p-6 border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-md text-xs font-bold uppercase">
              GET
            </span>
            <code class="text-sm text-slate-500 font-mono">/api/test</code>
          </div>
          <p class="text-slate-500 text-sm mb-6 flex-1">简单的 GET 请求测试接口</p>
          <button
            @click="fetchTest"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div
            v-if="responses.test"
            class="mt-4 p-4 bg-slate-800 rounded-lg overflow-auto max-h-40"
          >
            <pre class="text-xs text-slate-200 font-mono whitespace-pre-wrap">{{ responses.test }}</pre>
          </div>
        </div>

        <!-- POST /api/test -->
        <div class="group bg-white rounded-xl p-6 border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="px-3 py-1 bg-amber-100 text-amber-600 rounded-md text-xs font-bold uppercase">
              POST
            </span>
            <code class="text-sm text-slate-500 font-mono">/api/test</code>
          </div>
          <p class="text-slate-500 text-sm mb-6 flex-1">POST 请求测试接口</p>
          <button
            @click="fetchPostTest"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div
            v-if="responses.post"
            class="mt-4 p-4 bg-slate-800 rounded-lg overflow-auto max-h-40"
          >
            <pre class="text-xs text-slate-200 font-mono whitespace-pre-wrap">{{ responses.post }}</pre>
          </div>
        </div>

        <!-- GET /api/users/:id -->
        <div class="group bg-white rounded-xl p-6 border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <span class="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-md text-xs font-bold uppercase">
              GET
            </span>
            <code class="text-sm text-slate-500 font-mono">/api/users/:id</code>
          </div>
          <p class="text-slate-500 text-sm mb-4">动态路由参数和查询参数</p>
          <div class="space-y-2 mb-4">
            <input
              v-model="userId"
              type="text"
              placeholder="用户 ID"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              v-model="userQuery"
              type="text"
              placeholder="查询参数 (如: name=张三)"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <button
            @click="fetchUser"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div
            v-if="responses.user"
            class="mt-4 p-4 bg-slate-800 rounded-lg overflow-auto max-h-40"
          >
            <pre class="text-xs text-slate-200 font-mono whitespace-pre-wrap">{{ responses.user }}</pre>
          </div>
        </div>

        <!-- Post /api/test?name=张三 -->
        <div class="group bg-white rounded-xl p-6 border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col sm:col-span-2 lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <span class="px-3 py-1 bg-amber-100 text-amber-600 rounded-md text-xs font-bold uppercase">
              POST
            </span>
            <code class="text-sm text-slate-500 font-mono">/api/test?name=张三</code>
          </div>
          <p class="text-slate-500 text-sm mb-6 flex-1">POST接口，使用readBody读取请求体</p>
          <button
            @click="fetchPostTestName"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {{ loading ? "请求中..." : "发送请求" }}
          </button>
          <div
            v-if="responses.id"
            class="mt-4 p-4 bg-slate-800 rounded-lg overflow-auto max-h-40"
          >
            <pre class="text-xs text-slate-200 font-mono whitespace-pre-wrap">{{ responses.id }}</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Knowledge Points -->
    <section>
      <h2 class="text-3xl font-bold text-slate-800 text-center mb-10">
        知识点
      </h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(item, idx) in knowledgePoints"
          :key="idx"
          class="group bg-white rounded-xl p-6 border border-slate-200 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-100 transition-colors">
            <Icon :name="item.icon" class="w-7 h-7 text-indigo-500" />
          </div>
          <h3 class="text-base font-semibold text-slate-800 mb-2">
            {{ item.title }}
          </h3>
          <p class="text-sm text-slate-500 leading-relaxed">
            {{ item.desc }}
          </p>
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

console.log("apiKey:", useRuntimeConfig().apiKey);
console.log("apiBase", useRuntimeConfig().public.apiBase);
console.log("theme", useAppConfig().theme);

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

const knowledgePoints = [
  {
    icon: "heroicons:bolt",
    title: "defineEventHandler",
    desc: "定义服务端事件处理器，处理 HTTP 请求",
  },
  {
    icon: "heroicons:arrows-right-left",
    title: "getRouterParam",
    desc: "获取路由参数，如 /api/users/:id 中的 id",
  },
  {
    icon: "heroicons:magnifying-glass",
    title: "getQuery",
    desc: "获取查询参数，如 ?name=张三&age=25",
  },
  {
    icon: "heroicons:check-circle",
    title: "readBody",
    desc: "读取 POST/PUT 请求的 body 数据",
  },
];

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
    const data: any = await $fetch("/api/test", { ignoreResponseError: true });
    // 检查响应状态码，使用 server 层返回的错误信息
    if (data.statusCode >= 400) {
      responses.value.test = {
        error: data.message || "请求失败",
        statusCode: data.statusCode,
      };
    } else {
      responses.value.test = data;
    }
  } catch (error: any) {
    responses.value.test = {
      error: error?.message || "请求失败",
      statusCode: error?.statusCode,
    };
  }
  loading.value = false;
};

const fetchPostTest = async () => {
  loading.value = true;
  try {
    const data: any = await $fetch("/api/test", {
      method: "POST",
      ignoreResponseError: true,
    });
    // 检查响应状态码，使用 server 层返回的错误信息
    if (data.statusCode >= 400) {
      responses.value.post = {
        error: data.message || "请求失败",
        statusCode: data.statusCode,
      };
    } else {
      responses.value.post = data;
    }
  } catch (error: any) {
    responses.value.post = {
      error: error?.message || "请求失败",
      statusCode: error?.statusCode,
    };
  }
  loading.value = false;
};

const fetchUser = async () => {
  loading.value = true;
  try {
    const queryStr = userQuery.value ? `?${userQuery.value}` : "";
    const data: any = await $fetch(`/api/users/${userId.value}${queryStr}`, {
      ignoreResponseError: true,
    });
    // 检查响应状态码，使用 server 层返回的错误信息
    if (data.statusCode >= 400) {
      responses.value.user = {
        error: data.message || "请求失败",
        statusCode: data.statusCode,
      };
    } else {
      responses.value.user = data;
    }
  } catch (error: any) {
    responses.value.user = {
      error: error?.message || "请求失败",
      statusCode: error?.statusCode,
    };
  }
  loading.value = false;
};

const fetchPostTestName = async () => {
  loading.value = true;
  try {
    const data: any = await $fetch("/api/test", {
      method: "POST",
      body: { name: "张三" },
      ignoreResponseError: true,
    });
    // 检查响应状态码，使用 server 层返回的错误信息
    if (data.statusCode >= 400) {
      responses.value.id = {
        error: data.message || "请求失败",
        statusCode: data.statusCode,
      };
    } else {
      responses.value.id = data;
    }
  } catch (error: any) {
    responses.value.id = {
      error: error?.message || "请求失败",
      statusCode: error?.statusCode,
    };
  }
  loading.value = false;
};
</script>
