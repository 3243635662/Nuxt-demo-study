<template>
  <div class="px-4 py-8 mx-auto max-w-6xl sm:px-6">
    <!-- Header Section -->
    <header class="flex justify-between items-center mb-8">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 items-center font-medium transition-colors duration-200 text-slate-500 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"
      >
        <Icon name="heroicons:heart" class="w-4 h-4" />
        SEO 优化指南
      </div>
    </header>

    <!-- Hero Section -->
    <section
      class="grid gap-8 items-center py-8 mb-12 lg:grid-cols-2 lg:gap-16 lg:py-16"
    >
      <div class="text-center lg:text-left">
        <span
          class="inline-block px-4 py-2 mb-6 text-sm font-medium text-teal-600 bg-teal-50 rounded-full"
        >
          Nuxt 3 SEO
        </span>
        <h1
          class="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-slate-800"
        >
          搜索引擎优化指南
        </h1>
        <p class="mb-8 text-lg sm:text-xl text-slate-500">
          学习如何在 Nuxt 3 中配置 SEO，提升网站在搜索引擎中的排名和可见性
        </p>
      </div>
      <div class="flex order-first justify-center lg:order-none">
        <div
          class="flex justify-center items-center w-64 h-64 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-3xl shadow-2xl sm:w-80 sm:h-80 shadow-teal-500/25"
        >
          <Icon
            name="heroicons:magnifying-glass"
            class="w-32 h-32 text-white sm:w-40 sm:h-40"
          />
        </div>
      </div>
    </section>

    <!-- Introduction -->
    <div class="mb-12">
      <div class="p-6 bg-white rounded-2xl border border-slate-200 sm:p-8">
        <h2 class="mb-4 text-2xl font-bold text-slate-800">什么是 SEO？</h2>
        <p class="mb-8 text-lg leading-relaxed text-slate-500">
          SEO（Search Engine
          Optimization）搜索引擎优化是一种通过优化网站内容和技术结构，提高网站在搜索引擎中自然排名的技术。Nuxt
          3 作为基于 Vue 3 的服务端渲染框架，天生具备优秀的 SEO 能力。
        </p>
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="p-6 text-center rounded-xl bg-slate-50">
            <div
              class="flex justify-center items-center mx-auto mb-4 w-14 h-14 bg-gradient-to-br from-blue-500 to-violet-500 rounded-xl"
            >
              <Icon name="heroicons:bolt" class="w-7 h-7 text-white" />
            </div>
            <h4 class="mb-2 font-semibold text-slate-800">服务端渲染</h4>
            <p class="text-sm text-slate-500">
              搜索引擎可以直接抓取完整的 HTML 内容
            </p>
          </div>
          <div class="p-6 text-center rounded-xl bg-slate-50">
            <div
              class="flex justify-center items-center mx-auto mb-4 w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl"
            >
              <Icon name="heroicons:check-badge" class="w-7 h-7 text-white" />
            </div>
            <h4 class="mb-2 font-semibold text-slate-800">Meta 标签管理</h4>
            <p class="text-sm text-slate-500">灵活的 API 管理页面元数据</p>
          </div>
          <div class="p-6 text-center rounded-xl bg-slate-50">
            <div
              class="flex justify-center items-center mx-auto mb-4 w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl"
            >
              <Icon name="heroicons:chart-pie" class="w-7 h-7 text-white" />
            </div>
            <h4 class="mb-2 font-semibold text-slate-800">结构化数据</h4>
            <p class="text-sm text-slate-500">
              支持 JSON-LD 和其他结构化数据格式
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- useHead Section -->
    <div class="mb-12">
      <div class="flex gap-4 items-center mb-6">
        <div
          class="flex justify-center items-center w-14 h-14 bg-blue-50 rounded-xl"
        >
          <Icon name="heroicons:code-bracket" class="w-7 h-7 text-blue-500" />
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-800">useHead()</h2>
          <p class="text-slate-500">
            最基础的 SEO 配置方法，用于设置页面的 head 标签
          </p>
        </div>
      </div>

      <div class="grid gap-4 mb-6 sm:grid-cols-2">
        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">基础用法</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200"><span class="text-purple-400">useHead</span>({
  <span class="text-yellow-400">title</span>: <span class="text-green-400">'我的文章标题'</span>,
  <span class="text-yellow-400">meta</span>: [
    { <span class="text-yellow-400">name</span>: <span class="text-green-400">'description'</span>, <span class="text-yellow-400">content</span>: <span class="text-green-400">'这是文章的描述'</span> },
    { <span class="text-yellow-400">name</span>: <span class="text-green-400">'keywords'</span>, <span class="text-yellow-400">content</span>: <span class="text-green-400">'nuxt, vue, seo'</span> }
  ]
})</code></pre>
        </div>

        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">响应式标题</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200"><span class="text-purple-400">const</span> { data } = <span class="text-blue-400">useAsyncData</span>(<span class="text-green-400">'article'</span>, ...)

<span class="text-purple-400">useHead</span>({
  <span class="text-yellow-400">title</span>: <span class="text-blue-400">computed</span>(() => data.value?.title),
  <span class="text-yellow-400">meta</span>: [
    { 
      <span class="text-yellow-400">name</span>: <span class="text-green-400">'description'</span>, 
      <span class="text-yellow-400">content</span>: <span class="text-blue-400">computed</span>(() => data.value?.description)
    }
  ]
})</code></pre>
        </div>
      </div>

      <div class="p-6 bg-teal-50 rounded-xl border border-teal-200">
        <h4 class="flex gap-2 items-center mb-4 font-semibold text-teal-800">
          <Icon name="heroicons:information-circle" class="w-5 h-5" />
          使用提示
        </h4>
        <ul class="space-y-2 text-sm text-teal-700">
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-teal-500">•</span>
            <span
              ><code class="px-1.5 py-0.5 text-teal-800 bg-teal-100 rounded"
                >useHead()</code
              >
              可以在 setup 函数中多次调用，Nuxt 会自动合并配置</span
            >
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-teal-500">•</span>
            <span>支持响应式数据，当数据变化时自动更新 head 标签</span>
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-teal-500">•</span>
            <span>可以设置 titleTemplate 来统一管理标题格式</span>
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-teal-500">•</span>
            <span>支持 link、style、script 等其他 head 标签</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- useSeoMeta Section -->
    <div class="mb-12">
      <div class="flex gap-4 items-center mb-6">
        <div
          class="flex justify-center items-center w-14 h-14 bg-violet-50 rounded-xl"
        >
          <Icon name="heroicons:sparkles" class="w-7 h-7 text-violet-500" />
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-800">useSeoMeta()</h2>
          <p class="text-slate-500">
            更简洁的 API，专门用于 SEO 相关的 meta 标签
          </p>
        </div>
      </div>

      <div class="grid gap-4 mb-6 sm:grid-cols-2">
        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">基础用法</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200"><span class="text-purple-400">useSeoMeta</span>({
  <span class="text-yellow-400">title</span>: <span class="text-green-400">'我的页面标题'</span>,
  <span class="text-yellow-400">description</span>: <span class="text-green-400">'这是页面的描述信息'</span>,
  <span class="text-yellow-400">ogTitle</span>: <span class="text-green-400">'社交媒体分享标题'</span>,
  <span class="text-yellow-400">ogDescription</span>: <span class="text-green-400">'社交媒体分享描述'</span>,
  <span class="text-yellow-400">ogImage</span>: <span class="text-green-400">'https://example.com/og-image.jpg'</span>,
  <span class="text-yellow-400">twitterCard</span>: <span class="text-green-400">'summary_large_image'</span>
})</code></pre>
        </div>

        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">响应式用法</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200"><span class="text-purple-400">const</span> { data } = <span class="text-blue-400">useAsyncData</span>(<span class="text-green-400">'article'</span>, ...)

<span class="text-purple-400">useSeoMeta</span>({
  <span class="text-yellow-400">title</span>: <span class="text-blue-400">computed</span>(() => data.value?.title),
  <span class="text-yellow-400">description</span>: <span class="text-blue-400">computed</span>(() => data.value?.excerpt),
  <span class="text-yellow-400">ogImage</span>: <span class="text-blue-400">computed</span>(() => data.value?.image),
  <span class="text-yellow-400">articleAuthor</span>: <span class="text-blue-400">computed</span>(() => data.value?.author)
})</code></pre>
        </div>
      </div>

      <div class="p-6 bg-violet-50 rounded-xl border border-violet-200">
        <h4 class="flex gap-2 items-center mb-4 font-semibold text-violet-800">
          <Icon name="heroicons:information-circle" class="w-5 h-5" />
          使用提示
        </h4>
        <ul class="space-y-2 text-sm text-violet-700">
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-violet-500">•</span>
            <span
              ><code class="px-1.5 py-0.5 text-violet-800 bg-violet-100 rounded"
                >useSeoMeta()</code
              >
              自动生成 Open Graph 和 Twitter Card 标签</span
            >
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-violet-500">•</span>
            <span>支持 article 类型，可以设置作者、发布时间等文章信息</span>
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-violet-500">•</span>
            <span
              >相比
              <code class="px-1.5 py-0.5 text-violet-800 bg-violet-100 rounded"
                >useHead()</code
              >
              更简洁，专注于 SEO 相关配置</span
            >
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-violet-500">•</span>
            <span>支持所有常见的 SEO meta 标签，包括 robots、canonical 等</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Head Component Section -->
    <div class="mb-12">
      <div class="flex gap-4 items-center mb-6">
        <div
          class="flex justify-center items-center w-14 h-14 bg-emerald-50 rounded-xl"
        >
          <Icon
            name="heroicons:rectangle-stack"
            class="w-7 h-7 text-emerald-500"
          />
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-800">Head 组件</h2>
          <p class="text-slate-500">
            使用组件方式设置 head 标签，更加直观和灵活
          </p>
        </div>
      </div>

      <div class="grid gap-4 mb-6 sm:grid-cols-2">
        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">基础用法</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200">&lt;<span class="text-pink-400">Head</span>&gt;
  &lt;<span class="text-pink-400">Title</span>&gt;我的页面标题&lt;/<span class="text-pink-400">Title</span>&gt;
  &lt;<span class="text-pink-400">Meta</span> <span class="text-blue-400">name</span>=<span class="text-green-400">"description"</span> <span class="text-blue-400">content</span>=<span class="text-green-400">"页面描述"</span> /&gt;
  &lt;<span class="text-pink-400">Meta</span> <span class="text-blue-400">property</span>=<span class="text-green-400">"og:title"</span> <span class="text-blue-400">content</span>=<span class="text-green-400">"分享标题"</span> /&gt;
  &lt;<span class="text-pink-400">Link</span> <span class="text-blue-400">rel</span>=<span class="text-green-400">"canonical"</span> <span class="text-blue-400">href</span>=<span class="text-green-400">"https://example.com"</span> /&gt;
&lt;/<span class="text-pink-400">Head</span>&gt;</code></pre>
        </div>

        <div class="overflow-hidden rounded-xl bg-slate-800">
          <div class="flex gap-2 p-4 bg-slate-700">
            <span class="w-3 h-3 bg-red-500 rounded-full" />
            <span class="w-3 h-3 bg-yellow-500 rounded-full" />
            <span class="w-3 h-3 bg-green-500 rounded-full" />
            <span class="ml-auto text-sm text-slate-400">响应式用法</span>
          </div>
          <pre
            class="overflow-x-auto p-6"
          ><code class="font-mono text-sm leading-relaxed text-slate-200">&lt;<span class="text-pink-400">Head</span>&gt;
  &lt;<span class="text-pink-400">Title</span>&gt;{ {pageTitle} }&lt;/<span class="text-pink-400">Title</span>&gt;
  &lt;<span class="text-pink-400">Meta</span> <span class="text-blue-400">name</span>=<span class="text-green-400">"description"</span> <span class="text-blue-400">:content</span>=<span class="text-green-400">"pageDescription"</span> /&gt;
  &lt;<span class="text-pink-400">Meta</span> <span class="text-blue-400">property</span>=<span class="text-green-400">"og:image"</span> <span class="text-blue-400">:content</span>=<span class="text-green-400">"ogImage"</span> /&gt;
&lt;/<span class="text-pink-400">Head</span>&gt;

&lt;<span class="text-pink-400">script</span> <span class="text-blue-400">setup</span>&gt;
<span class="text-purple-400">const</span> pageTitle = <span class="text-blue-400">ref</span>(<span class="text-green-400">'动态标题'</span>)
<span class="text-purple-400">const</span> pageDescription = <span class="text-blue-400">ref</span>(<span class="text-green-400">'动态描述'</span>)
&lt;/<span class="text-pink-400">script</span>&gt;</code></pre>
        </div>
      </div>

      <div class="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
        <h4 class="flex gap-2 items-center mb-4 font-semibold text-emerald-800">
          <Icon name="heroicons:information-circle" class="w-5 h-5" />
          使用提示
        </h4>
        <ul class="space-y-2 text-sm text-emerald-700">
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-emerald-500">•</span>
            <span>Head 组件可以在 template 中使用，更加直观</span>
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-emerald-500">•</span>
            <span
              >支持 Vue 的响应式语法，可以使用
              <code
                class="px-1.5 py-0.5 text-emerald-800 bg-emerald-100 rounded"
                >:content</code
              >
              绑定动态数据</span
            >
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-emerald-500">•</span>
            <span
              >可以与
              <code
                class="px-1.5 py-0.5 text-emerald-800 bg-emerald-100 rounded"
                >useHead()</code
              >
              和
              <code
                class="px-1.5 py-0.5 text-emerald-800 bg-emerald-100 rounded"
                >useSeoMeta()</code
              >
              混合使用</span
            >
          </li>
          <li class="flex gap-2 items-start">
            <span class="mt-1 text-emerald-500">•</span>
            <span>适合简单的 SEO 配置，复杂配置建议使用组合式函数</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="mb-12">
      <h2 class="mb-8 text-2xl font-bold text-center text-slate-800">
        最佳实践
      </h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">设置唯一的标题</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            每个页面都应该有独特且描述性的标题，包含关键词
          </p>
        </div>

        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">编写描述性 meta</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            description 应该简洁明了，吸引用户点击
          </p>
        </div>

        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">优化 Open Graph</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            配置 og:title、og:description、og:image 提升社交分享效果
          </p>
        </div>

        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">使用结构化数据</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            添加 JSON-LD 结构化数据，帮助搜索引擎理解内容
          </p>
        </div>

        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">设置 Canonical URL</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            避免重复内容问题，指定页面的规范 URL
          </p>
        </div>

        <div
          class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/15"
        >
          <div
            class="flex justify-center items-center mb-4 w-12 h-12 bg-teal-50 rounded-xl"
          >
            <Icon name="heroicons:check" class="w-6 h-6 text-teal-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">优化图片 alt</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            为所有图片添加描述性的 alt 属性
          </p>
        </div>
      </div>
    </div>

    <!-- Quick Reference -->
    <div class="mb-12">
      <h2 class="mb-8 text-2xl font-bold text-center text-slate-800">
        快速参考
      </h2>
      <div class="overflow-hidden bg-white rounded-2xl border border-slate-200">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-slate-50">
                <th class="px-6 py-4 font-semibold text-left text-slate-800">
                  方法
                </th>
                <th class="px-6 py-4 font-semibold text-left text-slate-800">
                  适用场景
                </th>
                <th class="px-6 py-4 font-semibold text-left text-slate-800">
                  特点
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4">
                  <code
                    class="px-2 py-1 text-sm text-blue-600 rounded bg-slate-100"
                    >useHead()</code
                  >
                </td>
                <td class="px-6 py-4 text-slate-700">
                  需要完全控制 head 标签时
                </td>
                <td class="px-6 py-4 text-slate-500">
                  最灵活，支持所有 head 标签
                </td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4">
                  <code
                    class="px-2 py-1 text-sm text-violet-600 rounded bg-slate-100"
                    >useSeoMeta()</code
                  >
                </td>
                <td class="px-6 py-4 text-slate-700">专注于 SEO 配置时</td>
                <td class="px-6 py-4 text-slate-500">简洁，自动生成常见标签</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4">
                  <code
                    class="px-2 py-1 text-sm text-emerald-600 rounded bg-slate-100"
                    >&lt;Head&gt;</code
                  >
                </td>
                <td class="px-6 py-4 text-slate-700">简单的 SEO 配置</td>
                <td class="px-6 py-4 text-slate-500">直观，适合模板中使用</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "SEO 优化指南 - Nuxt3_demo1",
  meta: [
    {
      name: "description",
      content:
        "学习 Nuxt 3 中的 SEO 配置，包括 useHead、useSeoMeta 和 Head 组件的使用方法",
    },
    {
      name: "keywords",
      content: "Nuxt3, SEO, useHead, useSeoMeta, 搜索引擎优化",
    },
  ],
});

useSeoMeta({
  ogTitle: "Nuxt 3 SEO 优化指南",
  ogDescription: "全面学习 Nuxt 3 中的 SEO 配置方法，提升网站搜索引擎排名",
  ogType: "article",
});
</script>
