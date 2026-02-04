<template>
  <div class="px-4 py-8 mx-auto max-w-md sm:px-6">
    <!-- Header -->
    <header class="flex justify-between items-center mb-8">
      <NuxtLink
        to="/"
        class="inline-flex gap-2 justify-center items-center font-medium transition-colors duration-200 text-slate-500 hover:text-blue-500"
      >
        <Icon name="heroicons:arrow-left" class="w-5 h-5" />
        返回首页
      </NuxtLink>

      <div
        class="inline-flex gap-2 justify-center items-center px-4 py-2 text-sm font-semibold text-blue-500 bg-blue-50 rounded-full"
      >
        <Icon name="heroicons:lock-closed" class="w-4 h-4" />
        用户认证
      </div>
    </header>

    <!-- Login Card -->
    <div
      class="p-6 bg-white rounded-2xl border shadow-lg border-slate-200 sm:p-8"
    >
      <div class="mb-8 text-center">
        <div
          class="flex justify-center items-center mx-auto mb-4 w-16 h-16 bg-blue-50 rounded-full"
        >
          <Icon name="heroicons:lock-closed" class="w-8 h-8 text-blue-500" />
        </div>
        <h1 class="mb-2 text-2xl font-bold text-slate-800">欢迎回来</h1>
        <p class="text-slate-500">登录以访问更多功能</p>
      </div>

      <form @submit="onFormSubmit" class="mb-8 space-y-6">
        <!-- 用户名 -->
        <GeneralValidateInput
          name="username"
          text="用户名"
          placeholder="请输入用户名"
          icon="heroicons:user"
          type="text"
        />

        <!-- 邮箱 -->
        <GeneralValidateInput
          name="email"
          text="邮箱"
          placeholder="请输入邮箱"
          icon="heroicons:envelope"
          type="email"
        />

        <!-- 密码 -->
        <GeneralValidateInput
          name="password"
          text="密码"
          placeholder="请输入密码"
          icon="heroicons:lock-closed"
          type="password"
        />

        <button
          type="submit"
          :disabled="isSubmitting"
          class="inline-flex gap-2 justify-center items-center px-6 py-3.5 w-full font-semibold text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          <Icon
            v-if="isSubmitting"
            name="heroicons:arrow-path"
            class="w-5 h-5 animate-spin"
          />
          {{ isSubmitting ? "登录中..." : "登录" }}
        </button>
      </form>

      <!-- Demo Info -->
      <div class="p-4 rounded-xl border bg-slate-50 border-slate-200">
        <div class="flex gap-2 items-center mb-3 font-semibold text-blue-500">
          <Icon name="heroicons:information-circle" class="w-5 h-5" />
          <span>演示说明</span>
        </div>
        <p class="mb-4 text-sm text-slate-500">
          这是一个演示页面，输入任意用户名和密码即可登录。
        </p>
        <div class="flex flex-wrap gap-3">
          <div
            class="flex gap-2 items-center px-3 py-2 text-sm bg-white rounded-lg border border-slate-200"
          >
            <span class="text-slate-500">状态管理</span>
            <code
              class="px-2 py-0.5 font-mono text-xs text-blue-500 rounded bg-slate-100"
            >
              useCurrentUser()
            </code>
          </div>
          <div
            class="flex gap-2 items-center px-3 py-2 text-sm bg-white rounded-lg border border-slate-200"
          >
            <span class="text-slate-500">编程导航</span>
            <code
              class="px-2 py-0.5 font-mono text-xs text-blue-500 rounded bg-slate-100"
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
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { loginSchema, type LoginFormType } from "@/validators/user";

const currentUser = useCurrentUser();
const router = useRouter();

// 使用 vee-validate + zod 的 useForm
const { handleSubmit, isSubmitting } = useForm<LoginFormType>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    username: "fanfan",
    password: "xrf123",
    email: "fanfan0521@yeah.net",
  },
});

// 表单提交处理 使用 handleSubmit 进行包裹会自动去除prevent默认事件
const onFormSubmit = handleSubmit(async (values: LoginFormType) => {
  try {
    const res = await $fetch("/api/user/login", {
      method: "POST",
      body: values,
    });

    // 检查服务端返回的错误
    if (res.message && res.message !== "登录成功") {
      alert(res.message);
      return;
    }

    // 登录成功
    currentUser.value.username = values.username;
    currentUser.value.password = values.password;
    currentUser.value.isLogin = true;

    // 设置 cookie
    const cookie = useCookie("isLogin", { maxAge: 60 * 60 * 24 * 7 });
    cookie.value = "true";

    const userNameCookie = useCookie("userName", { maxAge: 60 * 60 * 24 * 7 });
    userNameCookie.value = values.username;

    alert(`登录成功！欢迎 ${values.username}`);
    await router.push("/");
  } catch (error: any) {
    alert(error?.data?.message || error?.message || "登录失败，请重试");
  }
});
</script>
