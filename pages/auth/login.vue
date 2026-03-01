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
        <!-- 动态渲染表单字段 -->
        <UFormGroup
          v-for="field in loginFields"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :error="errors[field.name]"
        >
          <component :is="field.as" :name="field.name" v-bind="field.props" />
        </UFormGroup>

        <UFormGroup>
          <GeneralLoadingButton
            :is-loading="isSubmitting"
            text="登录"
            loading-text="登录中..."
            color="blue"
          />
        </UFormGroup>
      </form>
      <div class="pb-2 text-sm text-center text-slate-500">
        还没有账号？
        <NuxtLink
          to="/auth/register"
          class="font-medium text-blue-500 transition-colors duration-200 hover:text-blue-600"
        >
          去注册
        </NuxtLink>
      </div>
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
import type { FieldConfig } from "~/shared/types/form";
// 显式导入组件，供动态组件使用
import GeneralValidateInput from "@/components/General/ValidateInput.vue";
// 对登录表单进行一个动态表单的重构，使用 vee-validate + zod 进行表单验证
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { loginSchema, type LoginFormType } from "@/validators/user";
useHead({
  title: "用户登录",
  meta: [
    {
      name: "description",
      content: "一个简单的Nuxt示例的登录演示",
    },
  ],
});
const currentUser = useCurrentUser();
const router = useRouter();
const toast = useToast();
// 使用 vee-validate + zod 的 useForm
const { handleSubmit, isSubmitting, errors } = useForm<LoginFormType>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    username: "fanfan",
    password: "123456x",
    email: "h3212278838@gmail.com",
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
    if (res.statusCode !== 200) {
      toast.add({
        icon: "i-heroicons-exclamation-circle",
        title: "错误！",
        description: res.message,
        color: "red",
      });
      return;
    }

    // 登录成功
    currentUser.value.username = values.username;
    currentUser.value.isLogin = true;
    currentUser.value.email = values.email;

    await router.push("/");
    toast.add({
      icon: "i-heroicons-check-badge",
      title: "成功！",
      description: `欢迎 ${values.username}`,
      color: "primary",
    });
  } catch (error: any) {
    toast.add({
      icon: "i-heroicons-exclamation-circle",
      title: "错误！",
      description: error?.data?.message || error?.message || "登录失败，请重试",
      color: "red",
    });
  }
});
const loginFields: FieldConfig<LoginFormType>[] = [
  {
    name: "username",
    label: "用户名",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入用户名",
      icon: "i-heroicons-user",
      type: "text",
    },
  },
  {
    name: "email",
    label: "邮箱",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入邮箱",
      icon: "i-heroicons-envelope",
      type: "email",
    },
  },
  {
    name: "password",
    label: "密码",
    as: GeneralValidateInput,
    props: {
      placeholder: "请输入密码",
      icon: "i-heroicons-lock-closed",
      type: "password",
    },
  },
];
</script>
