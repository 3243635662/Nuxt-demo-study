<template>
  <div class="seo-guide-page">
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
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            clip-rule="evenodd"
          />
        </svg>
        SEO 优化指南
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <span class="badge">Nuxt 3 SEO</span>
        <h1>搜索引擎优化指南</h1>
        <p>学习如何在 Nuxt 3 中配置 SEO，提升网站在搜索引擎中的排名和可见性</p>
      </div>
      <div class="hero-visual">
        <div class="seo-visual">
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

    <!-- Introduction -->
    <section class="intro-section">
      <div class="intro-card">
        <h2>什么是 SEO？</h2>
        <p>
          SEO（Search Engine
          Optimization）搜索引擎优化是一种通过优化网站内容和技术结构，提高网站在搜索引擎中自然排名的技术。Nuxt
          3 作为基于 Vue 3 的服务端渲染框架，天生具备优秀的 SEO 能力。
        </p>
        <div class="benefits-grid">
          <div class="benefit-item">
            <div class="benefit-icon">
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
            <h4>服务端渲染</h4>
            <p>搜索引擎可以直接抓取完整的 HTML 内容</p>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon">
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
            <h4>Meta 标签管理</h4>
            <p>灵活的 API 管理页面元数据</p>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon">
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
                  d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z"
                />
              </svg>
            </div>
            <h4>结构化数据</h4>
            <p>支持 JSON-LD 和其他结构化数据格式</p>
          </div>
        </div>
      </div>
    </section>

    <!-- useHead Section -->
    <section class="method-section">
      <div class="section-header">
        <div class="section-icon blue">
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
              d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
            />
          </svg>
        </div>
        <div>
          <h2>useHead()</h2>
          <p>最基础的 SEO 配置方法，用于设置页面的 head 标签</p>
        </div>
      </div>

      <div class="code-examples">
        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">基础用法</span>
          </div>
          <pre><code><span class="keyword">const</span> { data } = <span class="function">useAsyncData</span>(<span class="string">'article'</span>, () => <span class="function">$fetch</span>(<span class="string">'/api/article'</span>))

<span class="function">useHead</span>({
  <span class="property">title</span>: <span class="string">'我的文章标题'</span>,
  <span class="property">meta</span>: [
    { <span class="property">name</span>: <span class="string">'description'</span>, <span class="property">content</span>: <span class="string">'这是文章的描述'</span> },
    { <span class="property">name</span>: <span class="string">'keywords'</span>, <span class="property">content</span>: <span class="string">'nuxt, vue, seo'</span> }
  ]
})</code></pre>
        </div>

        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">响应式标题</span>
          </div>
          <pre><code><span class="keyword">const</span> { data } = <span class="function">useAsyncData</span>(<span class="string">'article'</span>, () => <span class="function">$fetch</span>(<span class="string">'/api/article'</span>))

<span class="function">useHead</span>({
  <span class="property">title</span>: <span class="function">computed</span>(() => data.value?.title || <span class="string">'默认标题'</span>),
  <span class="property">meta</span>: [
    { 
      <span class="property">name</span>: <span class="string">'description'</span>, 
      <span class="property">content</span>: <span class="function">computed</span>(() => data.value?.description || <span class="string">'默认描述'</span>)
    }
  ]
})</code></pre>
        </div>
      </div>

      <div class="tips-card">
        <h4>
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
          使用提示
        </h4>
        <ul>
          <li>
            <code>useHead()</code> 可以在 setup 函数中多次调用，Nuxt
            会自动合并配置
          </li>
          <li>支持响应式数据，当数据变化时自动更新 head 标签</li>
          <li>可以设置 titleTemplate 来统一管理标题格式</li>
          <li>支持 link、style、script 等其他 head 标签</li>
        </ul>
      </div>
    </section>

    <!-- useSeoMeta Section -->
    <section class="method-section">
      <div class="section-header">
        <div class="section-icon purple">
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
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
            />
          </svg>
        </div>
        <div>
          <h2>useSeoMeta()</h2>
          <p>更简洁的 API，专门用于 SEO 相关的 meta 标签</p>
        </div>
      </div>

      <div class="code-examples">
        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">基础用法</span>
          </div>
          <pre><code><span class="function">useSeoMeta</span>({
  <span class="property">title</span>: <span class="string">'我的页面标题'</span>,
  <span class="property">description</span>: <span class="string">'这是页面的描述信息'</span>,
  <span class="property">ogTitle</span>: <span class="string">'社交媒体分享标题'</span>,
  <span class="property">ogDescription</span>: <span class="string">'社交媒体分享描述'</span>,
  <span class="property">ogImage</span>: <span class="string">'https://example.com/og-image.jpg'</span>,
  <span class="property">twitterCard</span>: <span class="string">'summary_large_image'</span>
})</code></pre>
        </div>

        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">响应式用法</span>
          </div>
          <pre><code><span class="keyword">const</span> { data } = <span class="function">useAsyncData</span>(<span class="string">'article'</span>, () => <span class="function">$fetch</span>(<span class="string">'/api/article'</span>))

<span class="function">useSeoMeta</span>({
  <span class="property">title</span>: <span class="function">computed</span>(() => data.value?.title),
  <span class="property">description</span>: <span class="function">computed</span>(() => data.value?.excerpt),
  <span class="property">ogImage</span>: <span class="function">computed</span>(() => data.value?.image),
  <span class="property">articleAuthor</span>: <span class="function">computed</span>(() => data.value?.author),
  <span class="property">articlePublishedTime</span>: <span class="function">computed</span>(() => data.value?.publishedAt)
})</code></pre>
        </div>
      </div>

      <div class="tips-card">
        <h4>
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
          使用提示
        </h4>
        <ul>
          <li>
            <code>useSeoMeta()</code> 自动生成 Open Graph 和 Twitter Card 标签
          </li>
          <li>支持 article 类型，可以设置作者、发布时间等文章信息</li>
          <li>相比 <code>useHead()</code> 更简洁，专注于 SEO 相关配置</li>
          <li>支持所有常见的 SEO meta 标签，包括 robots、canonical 等</li>
        </ul>
      </div>
    </section>

    <!-- Components Section -->
    <section class="method-section">
      <div class="section-header">
        <div class="section-icon green">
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
              d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
            />
          </svg>
        </div>
        <div>
          <h2>Head 组件</h2>
          <p>使用组件方式设置 head 标签，更加直观和灵活</p>
        </div>
      </div>

      <div class="code-examples">
        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">基础用法</span>
          </div>
          <pre><code>&lt;<span class="tag">Head</span>&gt;
  &lt;<span class="tag">Title</span>&gt;我的页面标题&lt;/<span class="tag">Title</span>&gt;
  &lt;<span class="tag">Meta</span> <span class="attr">name</span>=<span class="string">"description"</span> <span class="attr">content</span>=<span class="string">"页面描述"</span> /&gt;
  &lt;<span class="tag">Meta</span> <span class="attr">property</span>=<span class="string">"og:title"</span> <span class="attr">content</span>=<span class="string">"分享标题"</span> /&gt;
  &lt;<span class="tag">Link</span> <span class="attr">rel</span>=<span class="string">"canonical"</span> <span class="attr">href</span>=<span class="string">"https://example.com"</span> /&gt;
&lt;/<span class="tag">Head</span>&gt;</code></pre>
        </div>

        <div class="code-card">
          <div class="code-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="code-title">响应式用法</span>
          </div>
          <pre><code>&lt;<span class="tag">Head</span>&gt;
  &lt;<span class="tag" v-pre>Title</span>&gt; { {pageTitle} }&lt;/<span class="tag">Title</span>&gt;
  &lt;<span class="tag">Meta</span> <span class="attr">name</span>=<span class="string">"description"</span> <span class="attr">:content</span>=<span class="string">"pageDescription"</span> /&gt;
  &lt;<span class="tag">Meta</span> <span class="attr">property</span>=<span class="string">"og:image"</span> <span class="attr">:content</span>=<span class="string">"ogImage"</span> /&gt;
&lt;/<span class="tag">Head</span>&gt;

&lt;<span class="tag">script</span> <span class="attr">setup</span>&gt;
<span class="keyword">const</span> pageTitle = <span class="function">ref</span>(<span class="string">'动态标题'</span>)
<span class="keyword">const</span> pageDescription = <span class="function">ref</span>(<span class="string">'动态描述'</span>)
&lt;/<span class="tag">script</span>&gt;</code></pre>
        </div>
      </div>

      <div class="tips-card">
        <h4>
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
          使用提示
        </h4>
        <ul>
          <li>Head 组件可以在 template 中使用，更加直观</li>
          <li>
            支持 Vue 的响应式语法，可以使用 <code>:content</code> 绑定动态数据
          </li>
          <li>
            可以与 <code>useHead()</code> 和 <code>useSeoMeta()</code> 混合使用
          </li>
          <li>适合简单的 SEO 配置，复杂配置建议使用组合式函数</li>
        </ul>
      </div>
    </section>

    <!-- Best Practices -->
    <section class="practices-section">
      <h2>最佳实践</h2>
      <div class="practices-grid">
        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>设置唯一的标题</h3>
          <p>每个页面都应该有独特且描述性的标题，包含关键词</p>
        </div>

        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>编写描述性 meta</h3>
          <p>description 应该简洁明了，吸引用户点击</p>
        </div>

        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>优化 Open Graph</h3>
          <p>配置 og:title、og:description、og:image 提升社交分享效果</p>
        </div>

        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>使用结构化数据</h3>
          <p>添加 JSON-LD 结构化数据，帮助搜索引擎理解内容</p>
        </div>

        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>设置 Canonical URL</h3>
          <p>避免重复内容问题，指定页面的规范 URL</p>
        </div>

        <div class="practice-card">
          <div class="practice-icon">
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
          <h3>优化图片 alt</h3>
          <p>为所有图片添加描述性的 alt 属性</p>
        </div>
      </div>
    </section>

    <!-- Quick Reference -->
    <section class="reference-section">
      <h2>快速参考</h2>
      <div class="reference-table">
        <table>
          <thead>
            <tr>
              <th>方法</th>
              <th>适用场景</th>
              <th>特点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>useHead()</code></td>
              <td>需要完全控制 head 标签时</td>
              <td>最灵活，支持所有 head 标签</td>
            </tr>
            <tr>
              <td><code>useSeoMeta()</code></td>
              <td>专注于 SEO 配置时</td>
              <td>简洁，自动生成常见标签</td>
            </tr>
            <tr>
              <td><code>&lt;Head&gt;</code></td>
              <td>简单的 SEO 配置</td>
              <td>直观，适合模板中使用</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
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

<style scoped>
.seo-guide-page {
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
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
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
  background: #eff6ff;
  color: #3b82f6;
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

.seo-visual {
  width: 280px;
  height: 280px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  border-radius: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 25px 50px -12px rgba(59, 130, 246, 0.25);
}

.seo-visual svg {
  width: 140px;
  height: 140px;
  color: white;
}

/* Intro Section */
.intro-section {
  margin-bottom: 4rem;
}

.intro-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2.5rem;
}

.intro-card h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
}

.intro-card > p {
  color: #64748b;
  line-height: 1.7;
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.benefit-item {
  text-align: center;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 0.75rem;
}

.benefit-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.benefit-icon svg {
  width: 28px;
  height: 28px;
  color: white;
}

.benefit-item h4 {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.benefit-item p {
  color: #64748b;
  font-size: 0.875rem;
}

/* Method Section */
.method-section {
  margin-bottom: 4rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.section-icon {
  width: 64px;
  height: 64px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-icon svg {
  width: 32px;
  height: 32px;
}

.section-icon.blue {
  background: #eff6ff;
  color: #3b82f6;
}

.section-icon.purple {
  background: #f5f3ff;
  color: #8b5cf6;
}

.section-icon.green {
  background: #ecfdf5;
  color: #10b981;
}

.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.section-header p {
  color: #64748b;
}

.code-examples {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.code-card {
  background: #1e293b;
  border-radius: 0.75rem;
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #334155;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red {
  background: #ef4444;
}

.dot.yellow {
  background: #f59e0b;
}

.dot.green {
  background: #10b981;
}

.code-title {
  margin-left: auto;
  color: #94a3b8;
  font-size: 0.75rem;
  font-weight: 500;
}

.code-card pre {
  padding: 1.5rem;
  margin: 0;
  overflow-x: auto;
}

.code-card code {
  color: #e2e8f0;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  line-height: 1.7;
}

.keyword {
  color: #c084fc;
}

.function {
  color: #60a5fa;
}

.string {
  color: #34d399;
}

.property {
  color: #fbbf24;
}

.tag {
  color: #f472b6;
}

.attr {
  color: #94a3b8;
}

.tips-card {
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  border-radius: 0.75rem;
  padding: 1.5rem;
}

.tips-card h4 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #0f766e;
  margin-bottom: 1rem;
}

.tips-card h4 svg {
  width: 20px;
  height: 20px;
}

.tips-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-card li {
  color: #0f766e;
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
}

.tips-card li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #14b8a6;
  font-weight: bold;
}

.tips-card code {
  background: #ccfbf1;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #0f766e;
}

/* Practices Section */
.practices-section {
  margin-bottom: 4rem;
}

.practices-section h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
  margin-bottom: 2rem;
}

.practices-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.practice-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 0.3s ease;
}

.practice-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.practice-icon {
  width: 48px;
  height: 48px;
  background: #ecfdf5;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.practice-icon svg {
  width: 24px;
  height: 24px;
  color: #10b981;
}

.practice-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.practice-card p {
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.6;
}

/* Reference Section */
.reference-section {
  margin-bottom: 4rem;
}

.reference-section h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
  margin-bottom: 2rem;
}

.reference-table {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  overflow: hidden;
}

.reference-table table {
  width: 100%;
  border-collapse: collapse;
}

.reference-table th {
  background: #f8fafc;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #1e293b;
  border-bottom: 1px solid #e2e8f0;
}

.reference-table td {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  color: #64748b;
}

.reference-table tr:last-child td {
  border-bottom: none;
}

.reference-table code {
  background: #f1f5f9;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #3b82f6;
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

  .benefits-grid {
    grid-template-columns: 1fr;
  }

  .code-examples {
    grid-template-columns: 1fr;
  }

  .practices-grid {
    grid-template-columns: 1fr;
  }

  .reference-table {
    overflow-x: auto;
  }
}
</style>
