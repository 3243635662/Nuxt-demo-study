<template>
  <div class="home-page">
    <h1>欢迎来到 Nuxt3 演示项目</h1>
    <p>这是一个简单的首页示例</p>
    <nav>
      <NuxtLink v-if="!user.isLogin" to="/login" class="nav-link"
        >前往登录页面</NuxtLink
      >
    </nav>

    <nav>
      <NuxtLink to="/users" class="nav-link"
        >前往用户列表页面(不包含Id)</NuxtLink
      >
    </nav>

    <nav>
      <NuxtLink v-if="user.isLogin" to="/users/2" class="nav-link"
        >前往用户详情页面</NuxtLink
      >
    </nav>
    <nav>
      <NuxtLink
        to="https://fanblog.top"
        class="nav-link"
        target="_blank"
        external
        >外部链接</NuxtLink
      >
    </nav>
  </div>
</template>
<script setup lang="ts">
const user = useCurrentUser();
</script>
<style scoped>
.home-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.nav-link {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: #0056b3;
}
</style>
