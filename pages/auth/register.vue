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
        <!-- 动态渲染表单字段 -->
        <UFormGroup
          v-for="field in registerFields"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :error="errors[field.name]"
        >
          <component :is="field.as" :name="field.name" v-bind="field.props" />
        </UFormGroup>

        <GeneralLoadingButton
          :is-loading="isSubmitting"
          text="注册"
          loading-text="注册中..."
          color="blue"
        />
      </form>

      <div class="text-sm text-center text-slate-500">
        已有账号？
        <NuxtLink
          to="/auth/login"
          class="font-medium text-blue-500 transition-colors duration-200 hover:text-blue-600"
        >
          去登录
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FieldConfig } from "~/shared/types/form";
import GeneralValidateInput from "@/components/General/ValidateInput.vue";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { registerSchema, type RegisterFormType } from "@/validators/user";

useHead({
  title: "用户注册",
  meta: [
    {
      name: "description",
      content: "注册新用户账号",
    },
  ],
});

const toast = useToast();

// 使用 vee-validate + zod 的 useForm
const { handleSubmit, isSubmitting, errors } = useForm<RegisterFormType>({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
});

// 表单提交处理
const onSubmit = handleSubmit(async (values: RegisterFormType) => {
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

    // 注册成功后跳转到登录页
    await navigateTo("/auth/login");
  } catch (error: any) {
    const errorMessage = error.data?.message || "注册失败，请稍后重试";
    toast.add({
      icon: "i-heroicons-exclamation-circle",
      title: "错误！",
      description: errorMessage,
      color: "red",
    });
  }
});

// 注册表单字段配置
const registerFields: FieldConfig<RegisterFormType>[] = [
  {
    name: "username",
    label: "用户名",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入用户名",
      icon: "heroicons:user",
      type: "text",
    },
  },
  {
    name: "email",
    label: "邮箱",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入邮箱",
      icon: "heroicons:envelope",
      type: "email",
    },
  },
  {
    name: "password",
    label: "密码",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入密码",
      icon: "heroicons:lock-closed",
      type: "password",
    },
  },
  {
    name: "confirmPassword",
    label: "确认密码",
    as: GeneralValidateInput,
    props: {
      placeholder: "请确认密码",
      icon: "heroicons:lock-closed",
      type: "password",
    },
  },
];
</script>
