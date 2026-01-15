<template>
  <div>
    <h1>用户详情</h1>
    <p>当前用户 ID: {{ $route.params.id }}</p>
  </div>
</template>

<script setup lang="ts">
import { checkAuth } from "~/middleware/auth";
// 定义中间件
// 1：使用middleware文件夹中定义好的,名称放入数组中
// 2：也可以直接在数组中定义中间件函数(还有一个abortNavigation()方法可以中断导航,在Nuxt中不能直接输入xxx/users/2来访问,因为这是服务端渲染,会出现404错误)
// 3 全局中间件,使用.global.ts来定义
definePageMeta({
  middleware: [
    // "auth",
    (to, from) => {
      if (to.params.id === "2") {
        return navigateTo("/users");
      }
    },
  ],
});
</script>
