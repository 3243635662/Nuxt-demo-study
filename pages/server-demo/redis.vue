<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <header class="flex items-center justify-between mb-12">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-slate-500 hover:text-red-500 font-medium transition-colors duration-200"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm bg-gradient-to-r from-red-500 to-rose-500 text-white"
      >
        <Icon name="simple-icons:redis" class="w-4 h-4" />
        Redis 缓存
      </div>
    </header>

    <!-- Hero Section -->
    <section class="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8 lg:py-16 mb-12">
      <div class="text-center lg:text-left order-2 lg:order-1">
        <span class="inline-block px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium mb-6">
          Unstorage + Redis
        </span>
        <h1 class="text-4xl sm:text-5xl font-bold text-slate-800 leading-tight mb-6">
          Redis 缓存集成
        </h1>
        <p class="text-lg text-slate-500 leading-relaxed">
          使用 unstorage 结合 Redis
          实现高性能的缓存方案，支持分布式缓存、会话管理、数据持久化等场景
        </p>
      </div>
      <div class="flex justify-center order-1 lg:order-2">
        <div class="w-full max-w-md bg-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 rounded-full bg-red-500" />
            <span class="w-3 h-3 rounded-full bg-yellow-500" />
            <span class="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <pre class="p-6 overflow-x-auto"><code class="text-slate-200 font-mono text-sm leading-relaxed"><span class="text-purple-400">await</span> useStorage(<span class="text-green-400">'redis'</span>)
  .<span class="text-blue-400">setItem</span>(<span class="text-green-400">'user:1'</span>, data)</code></pre>
        </div>
      </div>
    </section>

    <!-- Configuration Section -->
    <section class="mb-12">
      <h2 class="text-3xl font-bold text-slate-800 mb-2">配置说明</h2>
      <p class="text-slate-500 text-lg mb-6">在 nuxt.config.ts 中配置 Redis 存储驱动</p>

      <div class="bg-slate-800 rounded-xl overflow-hidden">
        <div class="flex items-center justify-between px-4 py-3 bg-slate-700">
          <span class="text-slate-400 font-mono text-sm">nuxt.config.ts</span>
          <button
            @click="copyConfig"
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-600 hover:bg-slate-500 text-white text-sm rounded-lg transition-colors"
          >
            <Icon name="heroicons:document-duplicate" class="w-4 h-4" />
            复制
          </button>
        </div>
        <pre class="p-6 overflow-x-auto"><code class="text-slate-200 font-mono text-sm leading-relaxed">export default defineNuxtConfig({
  nitro: {
    storage: {
      redis: {
        driver: 'redis',      // 使用 Redis 驱动
        port: 6379,            // Redis 端口
        host: 'localhost',     // Redis 主机地址
        password: '',          // Redis 密码（如果需要）
        db: 0                  // Redis 数据库编号
      }
    }
  }
})</code></pre>
      </div>
    </section>

    <!-- Use Cases Section -->
    <section class="mb-12">
      <h2 class="text-3xl font-bold text-slate-800 mb-2">使用场景</h2>
      <p class="text-slate-500 text-lg mb-6">Redis 缓存在实际项目中的应用场景</p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(item, idx) in useCases"
          :key="idx"
          class="group bg-white rounded-xl p-6 border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
            :class="item.iconBg"
          >
            <Icon :name="item.icon" class="w-6 h-6 text-white" />
          </div>
          <h3 class="text-lg font-semibold text-slate-800 mb-2">{{ item.title }}</h3>
          <p class="text-sm text-slate-500 leading-relaxed">{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Demo Section -->
    <section class="mb-12">
      <h2 class="text-3xl font-bold text-slate-800 mb-2">功能演示</h2>
      <p class="text-slate-500 text-lg mb-6">测试 Redis 缓存的各种操作</p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <!-- Set Value -->
        <div class="bg-white rounded-xl p-6 border border-slate-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-slate-800">设置缓存</h3>
            <span class="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs font-bold">SET</span>
          </div>
          <div class="space-y-3 mb-4">
            <input
              v-model="cacheData.key"
              type="text"
              placeholder="键名（如：user:1）"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            <input
              v-model="cacheData.value"
              type="text"
              placeholder="值（如：张三）"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <button
            @click="setCache"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200"
          >
            {{ loading ? "处理中..." : "设置缓存" }}
          </button>
        </div>

        <!-- Get Value -->
        <div class="bg-white rounded-xl p-6 border border-slate-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-slate-800">获取缓存</h3>
            <span class="px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-bold">GET</span>
          </div>
          <div class="space-y-3 mb-4">
            <input
              v-model="cacheData.key"
              type="text"
              placeholder="键名（如：user:1）"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <button
            @click="getCache"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200"
          >
            {{ loading ? "处理中..." : "获取缓存" }}
          </button>
        </div>

        <!-- Delete Value -->
        <div class="bg-white rounded-xl p-6 border border-slate-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-slate-800">删除缓存</h3>
            <span class="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-bold">DEL</span>
          </div>
          <div class="space-y-3 mb-4">
            <input
              v-model="cacheData.key"
              type="text"
              placeholder="键名（如：user:1）"
              class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <button
            @click="deleteCache"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200"
          >
            {{ loading ? "处理中..." : "删除缓存" }}
          </button>
        </div>

        <!-- Clear All -->
        <div class="bg-white rounded-xl p-6 border border-slate-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-slate-800">清空缓存</h3>
            <span class="px-2 py-1 bg-amber-100 text-amber-600 rounded text-xs font-bold">CLEAR</span>
          </div>
          <p class="text-sm text-red-500 mb-4">⚠️ 此操作将清空所有缓存数据</p>
          <button
            @click="clearCache"
            :disabled="loading"
            class="w-full py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200"
          >
            {{ loading ? "处理中..." : "清空所有缓存" }}
          </button>
        </div>
      </div>

      <!-- Response Display -->
      <div class="bg-slate-50 rounded-xl p-6">
        <h3 class="font-semibold text-slate-800 mb-4">响应结果</h3>
        <div class="bg-slate-800 rounded-lg p-4 min-h-[150px]">
          <pre
            v-if="response"
            class="text-slate-200 font-mono text-sm"
          ><code>{{ JSON.stringify(response, null, 2) }}</code></pre>
          <p v-else class="text-slate-400 text-center py-8">点击上方按钮查看响应结果</p>
        </div>
      </div>
    </section>

    <!-- Code Examples Section -->
    <section class="mb-12">
      <h2 class="text-3xl font-bold text-slate-800 mb-2">代码示例</h2>
      <p class="text-slate-500 text-lg mb-6">在服务端 API 中使用 Redis 缓存</p>

      <div class="grid sm:grid-cols-2 gap-6">
        <div
          v-for="(example, idx) in codeExamples"
          :key="idx"
          class="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <h3 class="px-6 py-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-800">
            {{ example.title }}
          </h3>
          <div class="bg-slate-800 p-4 overflow-x-auto">
            <pre class="text-slate-200 font-mono text-sm leading-relaxed"><code>{{ example.code }}</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Tips Section -->
    <section>
      <h2 class="text-3xl font-bold text-slate-800 mb-6">使用提示</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(tip, idx) in tips"
          :key="idx"
          class="bg-white rounded-xl p-6 border border-slate-200"
        >
          <div class="w-10 h-10 bg-gradient-to-br from-red-500 to-rose-500 rounded-lg flex items-center justify-center mb-4">
            <Icon name="heroicons:information-circle" class="w-5 h-5 text-white" />
          </div>
          <h3 class="font-semibold text-slate-800 mb-2">{{ tip.title }}</h3>
          <p class="text-sm text-slate-500 leading-relaxed" v-html="tip.desc" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const loading = ref(false);
const response = ref<any>(null);
const cacheData = reactive({
  key: "",
  value: "",
});

const useCases = [
  {
    icon: "heroicons:book-open",
    title: "会话管理",
    desc: "存储用户登录状态、会话数据，支持多实例共享会话，实现分布式登录",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    icon: "heroicons:bolt",
    title: "API 缓存",
    desc: "缓存 API 响应数据，减少数据库查询，提高接口响应速度，降低服务器负载",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    icon: "heroicons:user",
    title: "用户数据缓存",
    desc: "缓存用户配置、偏好设置等数据，减少数据库访问，提升用户体验",
    iconBg: "bg-gradient-to-br from-green-500 to-green-600",
  },
  {
    icon: "heroicons:clock",
    title: "限流控制",
    desc: "实现请求限流、防刷机制，保护 API 接口，防止恶意请求",
    iconBg: "bg-gradient-to-br from-amber-500 to-amber-600",
  },
];

const codeExamples = [
  {
    title: "设置缓存",
    code: `export default defineEventHandler(async (event) => {
  const { key, value } = await readBody(event)
  
  // 使用 unstorage 设置缓存到 Redis
  await useStorage('redis').setItem(key, value)
  
  return {
    success: true,
    message: '缓存设置成功',
    key,
    value
  }
})`,
  },
  {
    title: "获取缓存",
    code: `export default defineEventHandler(async (event) => {
  const { key } = await readBody(event)
  
  // 从 Redis 获取缓存
  const value = await useStorage('redis').getItem(key)
  
  return {
    success: true,
    key,
    value,
    exists: value !== null
  }
})`,
  },
  {
    title: "删除缓存",
    code: `export default defineEventHandler(async (event) => {
  const { key } = await readBody(event)
  
  // 从 Redis 删除缓存
  await useStorage('redis').removeItem(key)
  
  return {
    success: true,
    message: '缓存删除成功',
    key
  }
})`,
  },
  {
    title: "清空所有缓存",
    code: `export default defineEventHandler(async () => {
  // 清空 Redis 中所有缓存
  await useStorage('redis').clear()
  
  return {
    success: true,
    message: '所有缓存已清空'
  }
})`,
  },
];

const tips = [
  {
    title: "确保 Redis 服务运行",
    desc: "使用前请确保 Redis 服务已启动，可以使用 <code>redis-server</code> 命令启动",
  },
  {
    title: "安装 Redis 驱动",
    desc: "需要安装 <code>@unstorage/redis</code> 包：npm install @unstorage/redis",
  },
  {
    title: "生产环境配置",
    desc: "生产环境建议使用环境变量配置 Redis 连接信息，避免硬编码",
  },
  {
    title: "数据持久化",
    desc: "Redis 默认会将数据持久化到磁盘，重启后数据不会丢失",
  },
];

const setCache = async () => {
  if (!cacheData.key || !cacheData.value) {
    alert("请填写键名和值");
    return;
  }

  loading.value = true;
  try {
    const data = await $fetch("/api/cache/set", {
      method: "POST",
      body: cacheData,
    });
    response.value = data;
    if (data.success) {
      alert(`✅ 缓存设置成功！\n\n键：${cacheData.key}\n值：${cacheData.value}`);
    }
  } catch (error: any) {
    response.value = {
      error: error.message || "设置缓存失败",
    };
  }
  loading.value = false;
};

const getCache = async () => {
  if (!cacheData.key) {
    alert("请填写键名");
    return;
  }

  loading.value = true;
  try {
    const data = await $fetch("/api/cache/get", {
      method: "POST",
      body: { key: cacheData.key },
    });
    response.value = data;
  } catch (error: any) {
    response.value = {
      error: error.message || "获取缓存失败",
    };
  }
  loading.value = false;
};

const deleteCache = async () => {
  if (!cacheData.key) {
    alert("请填写键名");
    return;
  }

  loading.value = true;
  try {
    const data = await $fetch("/api/cache/delete", {
      method: "POST",
      body: { key: cacheData.key },
    });
    response.value = data;
  } catch (error: any) {
    response.value = {
      error: error.message || "删除缓存失败",
    };
  }
  loading.value = false;
};

const clearCache = async () => {
  if (!confirm("确定要清空所有缓存吗？此操作不可恢复！")) {
    return;
  }

  loading.value = true;
  try {
    const data = await $fetch("/api/cache/clear", {
      method: "POST",
    });
    response.value = data;
  } catch (error: any) {
    response.value = {
      error: error.message || "清空缓存失败",
    };
  }
  loading.value = false;
};

const copyConfig = () => {
  const config = `export default defineNuxtConfig({
  nitro: {
    storage: {
      redis: {
        driver: 'redis',
        port: 6379,
        host: 'localhost',
        password: '',
        db: 0
      }
    }
  }
})`;
  navigator.clipboard.writeText(config);
  alert("配置已复制到剪贴板");
};

useHead({
  title: "Redis 缓存 - Nuxt3 Demo",
});
</script>
