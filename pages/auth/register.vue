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
        <Icon name="heroicons:user-plus" class="w-4 h-4" />
        注册
      </div>
    </header>

    <!-- Register Card -->
    <div
      class="p-6 bg-white rounded-2xl border shadow-lg border-slate-200 sm:p-8"
    >
      <div class="mb-8 text-center">
        <div
          class="flex justify-center items-center mx-auto mb-4 w-16 h-16 bg-blue-50 rounded-full"
        >
          <Icon name="heroicons:user-plus" class="w-8 h-8 text-blue-500" />
        </div>
        <h1 class="mb-2 text-2xl font-bold text-slate-800">注册账号</h1>
        <p class="text-slate-500">请填写以下信息注册账号</p>
      </div>

      <form @submit="onSubmit" class="mb-8 space-y-6">
        <!-- 用户名 -->
        <GeneralValidateInput
          name="username"
          text="用户名"
          placeholder="请输入用户名"
          icon="heroicons:user"
          type="text"
        />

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
        <!-- 确认密码 -->
        <GeneralValidateInput
          name="confirmPassword"
          text="确认密码"
          placeholder="请确认密码"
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
          {{ isSubmitting ? "注册中..." : "注册" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { registerSchema, type RegisterFormType } from "@/validators/user";

const toast = useToast();

const { handleSubmit, isSubmitting } = useForm<RegisterFormType>({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
});

const onSubmit = handleSubmit(async (values) => {
  try {
    const res = await $fetch("/api/user/register", {
      method: "POST",
      body: values,
    });
    toast.add({
      icon: "i-heroicons-check-badge",
      title: "成功！",
      description: res.message,
      color: "primary",
    });
  } catch (error: any) {
    // 1. 提取错误信息（Nuxt的$fetch会将服务端错误包装在error.data中）
    const errorMessage = error.data?.message || "注册失败，请稍后重试";

    toast.add({
      icon: "i-heroicons-exclamation-circle",
      title: "错误！",
      description: errorMessage,
      color: "red",
    });
  }
});
</script>
