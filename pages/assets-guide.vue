<template>
  <div class="assets-guide">
    <div class="container">
      <div class="header">
        <span class="badge">静态资源管理</span>
        <h1>Public vs Assets 文件夹详解</h1>
        <p class="subtitle">
          深入了解 Nuxt 3 中两种静态资源存放方式的区别、使用场景和最佳实践
        </p>
      </div>

      <section class="comparison-section">
        <h2>核心区别对比</h2>
        <div class="comparison-table">
          <div class="table-header">
            <div class="col">特性</div>
            <div class="col">public 文件夹</div>
            <div class="col">assets 文件夹</div>
          </div>
          <div class="table-row">
            <div class="col feature">访问方式</div>
            <div class="col">
              <code class="code-inline">/filename.ext</code>
              <span class="note">直接从根路径访问</span>
            </div>
            <div class="col">
              <code class="code-inline">@/assets/filename.ext</code>
              <span class="note">通过别名导入</span>
            </div>
          </div>
          <div class="table-row">
            <div class="col feature">构建处理</div>
            <div class="col">
              <span class="badge-simple">不处理</span>
              <span class="note">原样复制到输出目录</span>
            </div>
            <div class="col">
              <span class="badge-simple">Vite 处理</span>
              <span class="note">经过优化、压缩、哈希化</span>
            </div>
          </div>
          <div class="table-row">
            <div class="col feature">URL 生成</div>
            <div class="col">
              <span class="badge-simple">静态 URL</span>
              <span class="note">文件名保持不变</span>
            </div>
            <div class="col">
              <span class="badge-simple">动态 URL</span>
              <span class="note">带哈希值，便于缓存</span>
            </div>
          </div>
          <div class="table-row">
            <div class="col feature">适用文件</div>
            <div class="col">
              <span class="tag">图片</span>
              <span class="tag">字体</span>
              <span class="tag">favicon</span>
              <span class="tag">robots.txt</span>
            </div>
            <div class="col">
              <span class="tag">CSS</span>
              <span class="tag">JS</span>
              <span class="tag">SVG</span>
              <span class="tag">组件资源</span>
            </div>
          </div>
          <div class="table-row">
            <div class="col feature">性能优化</div>
            <div class="col">
              <span class="status warning">基础</span>
              <span class="note">无优化处理</span>
            </div>
            <div class="col">
              <span class="status success">高级</span>
              <span class="note">自动压缩、懒加载</span>
            </div>
          </div>
        </div>
      </section>

      <section class="public-section">
        <div class="section-header">
          <div class="icon-box blue">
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
                d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776"
              />
            </svg>
          </div>
          <div>
            <h2>public 文件夹</h2>
            <p class="section-desc">静态资源直接访问，无需构建处理</p>
          </div>
        </div>

        <div class="content-grid">
          <div class="info-card">
            <h3>什么是 public 文件夹？</h3>
            <p>
              public 文件夹中的文件会被原样复制到服务器根目录，可以直接通过 URL
              访问。它就像网站的静态文件服务器，文件不会被 Vite 处理或修改。
            </p>
            <div class="highlight-box">
              <strong>访问示例：</strong>
              <code>public/logo.png</code> →
              <code>http://localhost:3000/logo.png</code>
            </div>
          </div>

          <div class="info-card">
            <h3>使用方式</h3>
            <div class="code-block">
              <div class="code-header">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
                <span class="lang">vue</span>
              </div>
              <pre><code><span class="comment">&lt;!-- 在模板中直接使用 --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="string">"/logo.png"</span> <span class="attr">alt</span>=<span class="string">"Logo"</span> <span class="tag">/&gt;</span>

<span class="comment">&lt;!-- 在 CSS 中引用 --&gt;</span>
<span class="selector">.background</span> {
  <span class="prop">background-image</span>: <span class="value">url('/bg-image.jpg')</span>;
}

<span class="comment">&lt;!-- 在链接中使用 --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="string">"/document.pdf"</span><span class="tag">&gt;</span>下载文档<span class="tag">&lt;/a&gt;</span></code></pre>
            </div>
          </div>

          <div class="info-card">
            <h3>适用场景</h3>
            <ul class="scenario-list">
              <li>
                <div class="scenario-icon">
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
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                    />
                  </svg>
                </div>
                <div>
                  <strong>网站 Logo 和品牌图标</strong>
                  <span>需要保持文件名不变，便于 SEO 和缓存</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                      d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
                    />
                  </svg>
                </div>
                <div>
                  <strong>Favicon 和 PWA 图标</strong>
                  <span>浏览器需要固定路径访问</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                    />
                  </svg>
                </div>
                <div>
                  <strong>PDF、Word 等文档</strong>
                  <span>用户直接下载的静态文件</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                      d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 018.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46"
                    />
                  </svg>
                </div>
                <div>
                  <strong>robots.txt 和 sitemap.xml</strong>
                  <span>搜索引擎爬虫需要的固定文件</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="assets-section">
        <div class="section-header">
          <div class="icon-box purple">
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
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
          <div>
            <h2>assets 文件夹</h2>
            <p class="section-desc">应用程序资源，经过 Vite 构建优化</p>
          </div>
        </div>

        <div class="content-grid">
          <div class="info-card">
            <h3>什么是 assets 文件夹？</h3>
            <p>
              assets 文件夹中的文件会被 Vite
              处理和优化。图片会被压缩和哈希化，CSS 会被预处理和压缩，JavaScript
              会被打包和 Tree-shaking。这样可以获得更好的性能和缓存策略。
            </p>
            <div class="highlight-box">
              <strong>访问示例：</strong>
              <code>assets/logo.png</code> → <code>/_nuxt/logo.abc123.png</code>
            </div>
          </div>

          <div class="info-card">
            <h3>使用方式</h3>
            <div class="code-block">
              <div class="code-header">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
                <span class="lang">vue</span>
              </div>
              <pre><code><span class="comment">&lt;!-- 在 script setup 中导入 --&gt;</span>
<span class="keyword">import</span> logo <span class="keyword">from</span> <span class="string">'@/assets/logo.png'</span>

<span class="comment">&lt;!-- 在模板中使用 --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">:src</span>=<span class="string">"logo"</span> <span class="attr">alt</span>=<span class="string">"Logo"</span> <span class="tag">/&gt;</span>

<span class="comment">&lt;!-- 导入 CSS 文件 --&gt;</span>
<span class="keyword">import</span> <span class="string">'@/assets/styles/main.css'</span>

<span class="comment">&lt;!-- 导入 SVG 作为组件 --&gt;</span>
<span class="keyword">import</span> Icon <span class="keyword">from</span> <span class="string">'@/assets/icons/icon.svg?component'</span></code></pre>
            </div>
          </div>

          <div class="info-card">
            <h3>适用场景</h3>
            <ul class="scenario-list">
              <li>
                <div class="scenario-icon">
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
                      d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.077-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
                    />
                  </svg>
                </div>
                <div>
                  <strong>CSS 和 SCSS 样式文件</strong>
                  <span>需要预处理和压缩的样式</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                      d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
                    />
                  </svg>
                </div>
                <div>
                  <strong>JavaScript 和 TypeScript 模块</strong>
                  <span>需要打包和 Tree-shaking 的代码</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                    />
                  </svg>
                </div>
                <div>
                  <strong>组件图片和图标</strong>
                  <span>需要懒加载和优化的图片资源</span>
                </div>
              </li>
              <li>
                <div class="scenario-icon">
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
                  <strong>SVG 图标和插画</strong>
                  <span>可以作为组件导入的 SVG 文件</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="best-practices">
        <h2>最佳实践建议</h2>
        <div class="practices-grid">
          <div class="practice-card">
            <div class="practice-number">01</div>
            <h3>固定路径用 public</h3>
            <p>
              如果文件需要保持固定的 URL（如
              favicon.ico、robots.txt），或者文件名不能改变，使用 public
              文件夹。
            </p>
          </div>
          <div class="practice-card">
            <div class="practice-number">02</div>
            <h3>需要优化用 assets</h3>
            <p>
              如果文件需要压缩、哈希化、懒加载等优化处理，或者需要作为模块导入，使用
              assets 文件夹。
            </p>
          </div>
          <div class="practice-card">
            <div class="practice-number">03</div>
            <h3>大型文件用 public</h3>
            <p>
              对于大型文件（如视频、大型 PDF），使用 public
              文件夹可以避免构建时的处理开销。
            </p>
          </div>
          <div class="practice-card">
            <div class="practice-number">04</div>
            <h3>组件资源用 assets</h3>
            <p>
              组件相关的图片、样式、脚本等资源，应该放在 assets
              文件夹中，便于管理和打包。
            </p>
          </div>
        </div>
      </section>

      <section class="quick-reference">
        <h2>快速参考</h2>
        <div class="reference-table">
          <table>
            <thead>
              <tr>
                <th>文件类型</th>
                <th>推荐位置</th>
                <th>访问方式</th>
                <th>原因</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>favicon.ico</td>
                <td><span class="badge-public">public</span></td>
                <td><code>/favicon.ico</code></td>
                <td>浏览器固定路径访问</td>
              </tr>
              <tr>
                <td>robots.txt</td>
                <td><span class="badge-public">public</span></td>
                <td><code>/robots.txt</code></td>
                <td>搜索引擎需要固定路径</td>
              </tr>
              <tr>
                <td>网站 Logo</td>
                <td><span class="badge-public">public</span></td>
                <td><code>/logo.png</code></td>
                <td>保持文件名不变</td>
              </tr>
              <tr>
                <td>全局 CSS</td>
                <td><span class="badge-assets">assets</span></td>
                <td><code>import '@/assets/main.css'</code></td>
                <td>需要预处理和压缩</td>
              </tr>
              <tr>
                <td>组件图片</td>
                <td><span class="badge-assets">assets</span></td>
                <td><code>import img from '@/assets/img.png'</code></td>
                <td>需要哈希化和缓存</td>
              </tr>
              <tr>
                <td>SVG 图标</td>
                <td><span class="badge-assets">assets</span></td>
                <td>
                  <code>import Icon from '@/assets/icon.svg?component'</code>
                </td>
                <td>可作为组件使用</td>
              </tr>
              <tr>
                <td>PDF 文档</td>
                <td><span class="badge-public">public</span></td>
                <td><code>/document.pdf</code></td>
                <td>用户直接下载</td>
              </tr>
              <tr>
                <td>字体文件</td>
                <td><span class="badge-public">public</span></td>
                <td><code>/fonts/font.woff2</code></td>
                <td>浏览器直接加载</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div class="back-link">
        <NuxtLink to="/" class="btn-back">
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
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          返回首页
        </NuxtLink>
      </div>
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
</script>

<style scoped>
.assets-guide {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem 6rem;
}

.header {
  text-align: center;
  margin-bottom: 4rem;
}

.badge {
  display: inline-block;
  padding: 0.5rem 1.25rem;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  color: white;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.header h1 {
  font-size: 3rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.subtitle {
  font-size: 1.25rem;
  color: #64748b;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

section {
  margin-bottom: 5rem;
}

section h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 2rem;
  text-align: center;
}

.comparison-section {
  background: white;
  border-radius: 1.5rem;
  padding: 3rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.comparison-table {
  display: grid;
  grid-template-columns: 1fr 1.5fr 1.5fr;
  gap: 1rem;
}

.table-header {
  display: contents;
}

.table-header .col {
  font-weight: 700;
  color: #0f172a;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 0.5rem;
}

.table-row {
  display: contents;
}

.table-row .col {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.table-row:last-child .col {
  border-bottom: none;
}

.col.feature {
  font-weight: 600;
  color: #475569;
}

.code-inline {
  display: block;
  background: #f1f5f9;
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #334155;
  margin-bottom: 0.5rem;
}

.note {
  display: block;
  font-size: 0.875rem;
  color: #94a3b8;
}

.badge-simple {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #f1f5f9;
  color: #475569;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.status {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.status.success {
  background: #ecfdf5;
  color: #10b981;
}

.status.warning {
  background: #fffbeb;
  color: #f59e0b;
}

.tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #f8fafc;
  color: #64748b;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  margin: 0.25rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.icon-box {
  width: 80px;
  height: 80px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-box svg {
  width: 40px;
  height: 40px;
}

.icon-box.blue {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
  color: #2563eb;
}

.icon-box.purple {
  background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
  color: #9333ea;
}

.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.5rem;
  text-align: left;
}

.section-desc {
  color: #64748b;
  font-size: 1.125rem;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.info-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.info-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
}

.info-card p {
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.highlight-box {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  border-left: 4px solid #f59e0b;
  padding: 1rem 1.25rem;
  border-radius: 0.5rem;
}

.highlight-box strong {
  display: block;
  color: #92400e;
  margin-bottom: 0.5rem;
}

.highlight-box code {
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #78350f;
}

.code-block {
  background: #1e293b;
  border-radius: 0.75rem;
  overflow: hidden;
  margin-top: 1rem;
}

.code-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #334155;
}

.dot {
  width: 10px;
  height: 10px;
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

.lang {
  margin-left: auto;
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 500;
}

.code-block pre {
  padding: 1.25rem;
  margin: 0;
  overflow-x: auto;
}

.code-block code {
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #e2e8f0;
}

.comment {
  color: #64748b;
}

.keyword {
  color: #c084fc;
}

.string {
  color: #34d399;
}

.tag {
  color: #60a5fa;
}

.attr {
  color: #fbbf24;
}

.prop {
  color: #fb923c;
}

.value {
  color: #34d399;
}

.selector {
  color: #f472b6;
}

.scenario-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.scenario-list li {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.scenario-list li:last-child {
  border-bottom: none;
}

.scenario-icon {
  width: 48px;
  height: 48px;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.scenario-icon svg {
  width: 24px;
  height: 24px;
}

.scenario-list div strong {
  display: block;
  color: #0f172a;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.scenario-list div span {
  display: block;
  color: #64748b;
  font-size: 0.875rem;
}

.best-practices {
  background: white;
  border-radius: 1.5rem;
  padding: 3rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.practices-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.practice-card {
  position: relative;
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 1rem;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.practice-card:hover {
  border-color: #3b82f6;
  box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.15);
}

.practice-number {
  position: absolute;
  top: -1rem;
  right: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
}

.practice-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.practice-card p {
  color: #64748b;
  line-height: 1.7;
}

.quick-reference {
  background: white;
  border-radius: 1.5rem;
  padding: 3rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.reference-table {
  overflow-x: auto;
}

.reference-table table {
  width: 100%;
  border-collapse: collapse;
}

.reference-table th {
  background: #f8fafc;
  padding: 1rem;
  text-align: left;
  font-weight: 700;
  color: #0f172a;
  border-bottom: 2px solid #e2e8f0;
}

.reference-table td {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  color: #475569;
}

.reference-table tr:hover td {
  background: #f8fafc;
}

.reference-table code {
  background: #f1f5f9;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.875rem;
  color: #334155;
}

.badge-public {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #dbeafe;
  color: #2563eb;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge-assets {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #f3e8ff;
  color: #9333ea;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.back-link {
  text-align: center;
  margin-top: 4rem;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  background: white;
  color: #475569;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
}

.btn-back:hover {
  background: #f8fafc;
  border-color: #3b82f6;
  color: #3b82f6;
  transform: translateY(-2px);
}

.btn-back svg {
  width: 20px;
  height: 20px;
}

@media (max-width: 1024px) {
  .header h1 {
    font-size: 2.25rem;
  }

  .comparison-table {
    grid-template-columns: 1fr;
  }

  .table-header {
    display: none;
  }

  .table-row {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem;
    background: #f8fafc;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
  }

  .table-row .col {
    padding: 0;
    border-bottom: none;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }

  .practices-grid {
    grid-template-columns: 1fr;
  }

  .section-header {
    flex-direction: column;
    text-align: center;
  }

  .section-header h2 {
    text-align: center;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 2rem 1rem 4rem;
  }

  .header h1 {
    font-size: 1.75rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .comparison-section,
  .best-practices,
  .quick-reference {
    padding: 1.5rem;
  }
}
</style>
