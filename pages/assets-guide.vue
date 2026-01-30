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
        class="inline-flex gap-2 items-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
      >
        <Icon name="heroicons:folder-open" class="w-4 h-4" />
        静态资源管理
      </div>
    </header>

    <!-- Page Title -->
    <div class="mb-12 text-center">
      <h1 class="mb-3 text-4xl font-bold sm:text-5xl text-slate-800">
        Public vs Assets
      </h1>
      <p class="mx-auto max-w-2xl text-lg text-slate-500">
        深入了解 Nuxt 3 中两种静态资源存放方式的区别、使用场景和最佳实践
      </p>
    </div>

    <!-- Comparison Table -->
    <div class="mb-12">
      <h2 class="mb-6 text-xl font-semibold text-slate-800">核心区别对比</h2>
      <div class="overflow-hidden bg-white rounded-2xl border border-slate-200">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-slate-50">
                <th class="px-6 py-4 font-semibold text-left text-slate-800">特性</th>
                <th class="px-6 py-4 font-semibold text-left text-blue-600">public 文件夹</th>
                <th class="px-6 py-4 font-semibold text-left text-violet-600">assets 文件夹</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-700">访问方式</td>
                <td class="px-6 py-4">
                  <code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/filename.ext</code>
                  <p class="mt-1 text-sm text-slate-400">直接从根路径访问</p>
                </td>
                <td class="px-6 py-4">
                  <code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">@/assets/filename.ext</code>
                  <p class="mt-1 text-sm text-slate-400">通过别名导入</p>
                </td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-700">构建处理</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600">不处理</span>
                  <p class="mt-1 text-sm text-slate-400">原样复制到输出目录</p>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-violet-600 bg-violet-50 rounded-full">Vite 处理</span>
                  <p class="mt-1 text-sm text-slate-400">经过优化、压缩、哈希化</p>
                </td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-700">URL 生成</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600">静态 URL</span>
                  <p class="mt-1 text-sm text-slate-400">文件名保持不变</p>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-violet-600 bg-violet-50 rounded-full">动态 URL</span>
                  <p class="mt-1 text-sm text-slate-400">带哈希值，便于缓存</p>
                </td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-700">适用文件</td>
                <td class="px-6 py-4">
                  <div class="flex flex-wrap gap-1">
                    <span class="px-2 py-1 text-xs rounded bg-slate-100 text-slate-600">图片</span>
                    <span class="px-2 py-1 text-xs rounded bg-slate-100 text-slate-600">字体</span>
                    <span class="px-2 py-1 text-xs rounded bg-slate-100 text-slate-600">favicon</span>
                    <span class="px-2 py-1 text-xs rounded bg-slate-100 text-slate-600">robots.txt</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="flex flex-wrap gap-1">
                    <span class="px-2 py-1 text-xs text-violet-600 bg-violet-50 rounded">CSS</span>
                    <span class="px-2 py-1 text-xs text-violet-600 bg-violet-50 rounded">JS</span>
                    <span class="px-2 py-1 text-xs text-violet-600 bg-violet-50 rounded">SVG</span>
                    <span class="px-2 py-1 text-xs text-violet-600 bg-violet-50 rounded">组件资源</span>
                  </div>
                </td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-700">性能优化</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-amber-600 bg-amber-50 rounded-full">基础</span>
                  <p class="mt-1 text-sm text-slate-400">无优化处理</p>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full">高级</span>
                  <p class="mt-1 text-sm text-slate-400">自动压缩、懒加载</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Public Section -->
    <div class="mb-12">
      <div class="flex gap-4 items-center mb-6">
        <div class="flex justify-center items-center w-14 h-14 bg-blue-50 rounded-xl">
          <Icon name="heroicons:folder" class="w-7 h-7 text-blue-500" />
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-800">public 文件夹</h2>
          <p class="text-slate-500">静态资源直接访问，无需构建处理</p>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <!-- What is public -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-blue-50 rounded-xl">
            <Icon name="heroicons:question-mark-circle" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">什么是 public 文件夹？</h3>
          <p class="mb-4 text-sm leading-relaxed text-slate-500">
            public 文件夹中的文件会被原样复制到服务器根目录，可以直接通过 URL 访问。它就像网站的静态文件服务器，文件不会被 Vite 处理或修改。
          </p>
          <div class="p-3 bg-amber-50 rounded-r-lg border-l-4 border-amber-400">
            <p class="text-sm text-amber-800">
              <strong>访问示例：</strong><br />
              <code class="text-amber-700">public/logo.png</code> → <code class="text-amber-700">/logo.png</code>
            </p>
          </div>
        </div>

        <!-- Usage -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-blue-50 rounded-xl">
            <Icon name="heroicons:code-bracket" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">使用方式</h3>
          <div class="overflow-hidden rounded-lg bg-slate-800">
            <div class="flex gap-2 p-3 bg-slate-700">
              <span class="w-2.5 h-2.5 bg-red-500 rounded-full" />
              <span class="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
              <span class="w-2.5 h-2.5 bg-green-500 rounded-full" />
            </div>
            <pre class="overflow-x-auto p-4"><code class="font-mono text-xs leading-relaxed text-slate-200"><span class="text-slate-500">&lt;!-- 在模板中直接使用 --&gt;</span>
<span class="text-purple-400">&lt;img</span> <span class="text-blue-400">src</span>=<span class="text-green-400">"/logo.png"</span> <span class="text-blue-400">alt</span>=<span class="text-green-400">"Logo"</span> <span class="text-purple-400">/&gt;</span>

<span class="text-slate-500">&lt;!-- 在 CSS 中引用 --&gt;</span>
<span class="text-yellow-400">.background</span> {
  <span class="text-blue-400">background-image</span>: <span class="text-green-400">url('/bg.jpg')</span>;
}</code></pre>
          </div>
        </div>

        <!-- Scenarios -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-blue-50 rounded-xl">
            <Icon name="heroicons:light-bulb" class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="mb-4 font-semibold text-slate-800">适用场景</h3>
          <ul class="space-y-3">
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:photo" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">网站 Logo 和品牌图标</strong>
                <p class="text-xs text-slate-400">需要保持文件名不变，便于 SEO 和缓存</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:globe-alt" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">Favicon 和 PWA 图标</strong>
                <p class="text-xs text-slate-400">浏览器需要固定路径访问</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:document-text" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">PDF、Word 等文档</strong>
                <p class="text-xs text-slate-400">用户直接下载的静态文件</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:magnifying-glass" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">robots.txt 和 sitemap.xml</strong>
                <p class="text-xs text-slate-400">搜索引擎爬虫需要的固定文件</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Assets Section -->
    <div class="mb-12">
      <div class="flex gap-4 items-center mb-6">
        <div class="flex justify-center items-center w-14 h-14 bg-violet-50 rounded-xl">
          <Icon name="heroicons:cube" class="w-7 h-7 text-violet-500" />
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-800">assets 文件夹</h2>
          <p class="text-slate-500">应用程序资源，经过 Vite 构建优化</p>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <!-- What is assets -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-violet-50 rounded-xl">
            <Icon name="heroicons:question-mark-circle" class="w-6 h-6 text-violet-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">什么是 assets 文件夹？</h3>
          <p class="mb-4 text-sm leading-relaxed text-slate-500">
            assets 文件夹中的文件会被 Vite 处理和优化。图片会被压缩和哈希化，CSS 会被预处理和压缩，JavaScript 会被打包和 Tree-shaking。
          </p>
          <div class="p-3 bg-violet-50 rounded-r-lg border-l-4 border-violet-400">
            <p class="text-sm text-violet-800">
              <strong>访问示例：</strong><br />
              <code class="text-violet-700">assets/logo.png</code> → <code class="text-violet-700">/_nuxt/logo.abc123.png</code>
            </p>
          </div>
        </div>

        <!-- Usage -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-violet-50 rounded-xl">
            <Icon name="heroicons:code-bracket" class="w-6 h-6 text-violet-500" />
          </div>
          <h3 class="mb-2 font-semibold text-slate-800">使用方式</h3>
          <div class="overflow-hidden rounded-lg bg-slate-800">
            <div class="flex gap-2 p-3 bg-slate-700">
              <span class="w-2.5 h-2.5 bg-red-500 rounded-full" />
              <span class="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
              <span class="w-2.5 h-2.5 bg-green-500 rounded-full" />
            </div>
            <pre class="overflow-x-auto p-4"><code class="font-mono text-xs leading-relaxed text-slate-200"><span class="text-slate-500">// 在 script setup 中导入</span>
<span class="text-purple-400">import</span> logo <span class="text-purple-400">from</span> <span class="text-green-400">'@/assets/logo.png'</span>

<span class="text-slate-500">// 在模板中使用</span>
<span class="text-purple-400">&lt;img</span> <span class="text-blue-400">:src</span>=<span class="text-green-400">"logo"</span> <span class="text-blue-400">alt</span>=<span class="text-green-400">"Logo"</span> <span class="text-purple-400">/&gt;</span>

<span class="text-slate-500">// 导入 CSS 文件</span>
<span class="text-purple-400">import</span> <span class="text-green-400">'@/assets/styles/main.css'</span></code></pre>
          </div>
        </div>

        <!-- Scenarios -->
        <div class="p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/15">
          <div class="flex justify-center items-center mb-4 w-12 h-12 bg-violet-50 rounded-xl">
            <Icon name="heroicons:light-bulb" class="w-6 h-6 text-violet-500" />
          </div>
          <h3 class="mb-4 font-semibold text-slate-800">适用场景</h3>
          <ul class="space-y-3">
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:paint-brush" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">CSS 和 SCSS 样式文件</strong>
                <p class="text-xs text-slate-400">需要预处理和压缩的样式</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:code-bracket-square" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">JavaScript 和 TypeScript 模块</strong>
                <p class="text-xs text-slate-400">需要打包和 Tree-shaking 的代码</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:photo" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">组件图片和图标</strong>
                <p class="text-xs text-slate-400">需要懒加载和优化的图片资源</p>
              </div>
            </li>
            <li class="flex gap-3 items-start">
              <Icon name="heroicons:sparkles" class="flex-shrink-0 mt-0.5 w-5 h-5 text-slate-400" />
              <div>
                <strong class="text-sm text-slate-700">SVG 图标和插画</strong>
                <p class="text-xs text-slate-400">可以作为组件导入的 SVG 文件</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="mb-12">
      <h2 class="mb-6 text-xl font-semibold text-slate-800">最佳实践建议</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="relative p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex absolute -top-3 right-4 justify-center items-center w-8 h-8 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-full">01</div>
          <h3 class="mb-2 font-semibold text-slate-800">固定路径用 public</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            如果文件需要保持固定的 URL（如 favicon.ico、robots.txt），或者文件名不能改变，使用 public 文件夹。
          </p>
        </div>
        <div class="relative p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex absolute -top-3 right-4 justify-center items-center w-8 h-8 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-full">02</div>
          <h3 class="mb-2 font-semibold text-slate-800">需要优化用 assets</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            如果文件需要压缩、哈希化、懒加载等优化处理，或者需要作为模块导入，使用 assets 文件夹。
          </p>
        </div>
        <div class="relative p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex absolute -top-3 right-4 justify-center items-center w-8 h-8 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-full">03</div>
          <h3 class="mb-2 font-semibold text-slate-800">大型文件用 public</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            对于大型文件（如视频、大型 PDF），使用 public 文件夹可以避免构建时的处理开销。
          </p>
        </div>
        <div class="relative p-6 bg-white rounded-xl border transition-all duration-200 group border-slate-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/15">
          <div class="flex absolute -top-3 right-4 justify-center items-center w-8 h-8 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-full">04</div>
          <h3 class="mb-2 font-semibold text-slate-800">组件资源用 assets</h3>
          <p class="text-sm leading-relaxed text-slate-500">
            组件相关的图片、样式、脚本等资源，应该放在 assets 文件夹中，便于管理和打包。
          </p>
        </div>
      </div>
    </div>

    <!-- Quick Reference -->
    <div class="mb-12">
      <h2 class="mb-6 text-xl font-semibold text-slate-800">快速参考</h2>
      <div class="overflow-hidden bg-white rounded-2xl border border-slate-200">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-slate-50">
                <th class="px-6 py-4 font-semibold text-left text-slate-800">文件类型</th>
                <th class="px-6 py-4 font-semibold text-left text-slate-800">推荐位置</th>
                <th class="px-6 py-4 font-semibold text-left text-slate-800">访问方式</th>
                <th class="px-6 py-4 font-semibold text-left text-slate-800">原因</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">favicon.ico</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">public</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/favicon.ico</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">浏览器固定路径访问</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">robots.txt</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">public</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/robots.txt</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">搜索引擎需要固定路径</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">网站 Logo</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">public</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/logo.png</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">保持文件名不变</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">全局 CSS</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-violet-600 bg-violet-50 rounded-full">assets</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">import '@/assets/main.css'</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">需要预处理和压缩</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">组件图片</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-violet-600 bg-violet-50 rounded-full">assets</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">import img from '@/assets/img.png'</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">需要哈希化和缓存</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">SVG 图标</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-violet-600 bg-violet-50 rounded-full">assets</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">import Icon from '@/assets/icon.svg?component'</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">可作为组件使用</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">PDF 文档</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">public</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/document.pdf</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">用户直接下载</td>
              </tr>
              <tr class="transition-colors hover:bg-slate-50">
                <td class="px-6 py-4 text-slate-700">字体文件</td>
                <td class="px-6 py-4"><span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">public</span></td>
                <td class="px-6 py-4"><code class="px-2 py-1 text-sm rounded bg-slate-100 text-slate-700">/fonts/font.woff2</code></td>
                <td class="px-6 py-4 text-sm text-slate-500">浏览器直接加载</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Back Link -->
    <div class="text-center">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 items-center px-6 py-3 font-semibold bg-white rounded-xl border-2 transition-all duration-200 text-slate-600 border-slate-200 hover:border-blue-500 hover:text-blue-500"
      >
        <Icon name="heroicons:home" class="w-5 h-5" />
        返回首页
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "静态资源管理指南 - Nuxt 3",
  meta: [
    {
      name: "description",
      content:
        "深入了解 Nuxt 3 中 public 和 assets 文件夹的区别、使用场景和最佳实践",
    },
  ],
});
</script>badge-publicbadge-publicbadge-publicbadge-assetsbadge-assetsbadge-assetsbadge-publicbadge-publicback-linkbtn-back