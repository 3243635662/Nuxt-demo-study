<template>
  <div class="login-page">
    <h1>登录页面</h1>
    <form @submit.prevent="handleLogin" class="login-form">
      <div class="form-group">
        <label for="username">用户名：</label>
        <input
          id="username"
          v-model="currentUser.username"
          type="text"
          placeholder="请输入用户名"
          required
        />
      </div>
      <div class="form-group">
        <label for="password">密码：</label>
        <input
          id="password"
          v-model="currentUser.password"
          type="password"
          placeholder="请输入密码"
          required
        />
      </div>
      <button type="submit" class="login-button">登录</button>
    </form>
    <div class="navigation">
      <NuxtLink to="/" class="nav-link">返回首页</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const currentUser = useCurrentUser();

const handleLogin = () => {
  if (currentUser.value.username && currentUser.value.password) {
    alert(`登录成功！欢迎 ${currentUser.value.username}`);
    // 这里可以添加实际的登录逻辑
    currentUser.value.isLogin = true;
    // 登录成功后，跳转到用户列表页面
    navigateTo("/");
  } else {
    alert("请填写用户名和密码");
  }
};
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.login-form {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin: 1rem 0;
}

.form-group {
  margin-bottom: 1rem;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.login-button {
  background-color: #28a745;
  color: white;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-button:hover {
  background-color: #218838;
}

.navigation {
  margin-top: 1rem;
}

.nav-link {
  color: #007bff;
  text-decoration: none;
}

.nav-link:hover {
  text-decoration: underline;
}
</style>
