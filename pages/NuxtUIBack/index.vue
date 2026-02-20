<template>
  <div class="p-6 bg-white rounded-lg shadow-sm">
    <!-- 搜索栏 -->
    <div class="flex gap-4 items-center mb-6">
      <UInput
        v-model="searchQuery"
        placeholder="输入用户名查询"
        icon="i-heroicons-magnifying-glass"
        class="w-64"
        :ui="{ icon: { trailing: { pointer: '' } } }"
      >
        <template #trailing>
          <UButton
            v-show="searchQuery !== ''"
            color="gray"
            variant="link"
            icon="i-heroicons-x-mark-20-solid"
            :padded="false"
            @click="searchQuery = ''"
          />
        </template>
      </UInput>
      <UButton color="blue" @click="handleSearch">查询</UButton>
      <UButton icon="solar:refresh-bold" @click="handleRefresh" />
      <div class="flex-1"></div>
      <UButton
        color="blue"
        variant="solid"
        icon="i-heroicons-plus"
        @click="isModalOpen = true"
        >创建新用户</UButton
      >
    </div>

    <div class="text-center text-gray-500" v-if="pending">加载中...</div>
    <!-- 数据表格 -->
    <UTable
      v-else
      :rows="userList"
      :columns="columns"
      class="rounded-lg border"
    >
      <template #actions-data="{ row }">
        <div class="flex gap-2 items-center">
          <UButton
            color="blue"
            variant="ghost"
            size="xs"
            icon="i-heroicons-pencil-square"
          />
          <UButton
            color="red"
            variant="ghost"
            size="xs"
            icon="i-heroicons-trash"
          />
        </div>
      </template>
    </UTable>

    <!-- 分页 -->
    <div class="flex justify-between items-center mt-6">
      <span class="text-sm text-gray-600">共 {{ total }} 条</span>
      <UPagination
        v-model="currentPage"
        :page-count="pageSize"
        :total="total"
        :ui="{
          wrapper: 'flex items-center gap-1',
          base: 'min-w-[32px] h-[32px] flex items-center justify-center text-sm rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-600',
          rounded: 'rounded-lg',
        }"
      />
    </div>
  </div>
  <div>
    <UModal v-model="isModalOpen">
      <UCard
        :ui="{
          ring: '',
          divide: 'divide-y divide-gray-100 dark:divide-gray-800',
        }"
      >
        <template #header>
          <h3 class="text-lg font-bold text-center">创建新用户</h3>
        </template>

        <form @submit="onSubmit" class="mb-8 space-y-6">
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

          <!-- 确认密码 -->
          <GeneralValidateInput
            name="confirmPassword"
            text="确认密码"
            placeholder="请确认密码"
            icon="heroicons:lock-closed"
            type="password"
          />

          <!-- 角色 -->
          <USelect
            v-model="role"
            :options="roleItems"
            placeholder="请选择角色"
            option-attribute="name"
            select-class="appearance-none"
            icon="heroicons:user-group"
          />

          <button
            type="submit"
            :disabled="isSubmitting"
            class="inline-flex gap-2 justify-center items-center px-6 py-3.5 w-full font-semibold text-white bg-gradient-to-r from-blue-500 to-green-500 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Icon
              v-if="isSubmitting"
              name="heroicons:arrow-path"
              class="w-5 h-5 animate-spin"
            />
            {{ isSubmitting ? "注册中..." : "注册" }}
          </button>
        </form>

        <template #footer>
          <Placeholder class="h-8" />
        </template>
      </UCard>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import type { apiResponseType } from "~/shared/types/error";
import type { userListResponseType } from "~/shared/types/user";
import dayjs from "dayjs";
import {
  type AdminCreateUserFormType,
  adminCreateUserSchema,
} from "~/validators/user";
// 指定使用 admin 布局
definePageMeta({
  layout: "admin",
});
useHead({
  title: "后台管理",
  meta: [
    {
      name: "description",
      content: "管理系统用户列表，支持创建、编辑、删除用户操作",
    },
  ],
});
const role = ref("user");
const roleItems = [
  { name: "普通用户", value: "user" },
  { name: "超级用户", value: "super" },
  { name: "管理员", value: "admin" },
];
const isModalOpen = ref(false);

// 使用 vee-validate + zod 的 useForm
const { handleSubmit, isSubmitting } = useForm<AdminCreateUserFormType>({
  validationSchema: toTypedSchema(adminCreateUserSchema),
  initialValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: role.value,
  },
});

// 搜索和分页状态
const searchQuery = ref("");
const currentPage = ref(1);
const pageSize = ref(10);

// 获取用户列表
const {
  data,
  pending,
  refresh: refreshUserList,
} = await useFetch<apiResponseType<userListResponseType>>("/api/user/list", {
  method: "GET",
  query: computed(() => ({
    currentPage: currentPage.value,
    pageSize: pageSize.value,
    username: searchQuery.value || undefined,
  })),
  watch: [currentPage, pageSize, searchQuery],
});
const onSubmit = handleSubmit(async (values) => {
  try {
    const res = await $fetch("/api/user/register", {
      method: "POST",
      body: {
        ...values,
      },
    });
    alert(res.message);
    isModalOpen.value = false;
    await refreshUserList();
  } catch (error: any) {
    const errorMessage = error.data?.message || "注册失败，请稍后重试";
    alert(errorMessage);
    console.error("注册错误详情:", {
      statusCode: error.status,
      message: error.data?.message,
      field: error.data?.field,
    });
  }
});
const userList = computed(
  () =>
    data.value?.data?.userList?.map((item) => ({
      ...item,
      createdAt: dayjs(item.createdAt).format("YYYY-MM-DD HH:mm:ss"),
      updatedAt: dayjs(item.updatedAt).format("YYYY-MM-DD HH:mm:ss"),
    })) ?? [],
);

const total = computed(() => data.value?.data?.total ?? 0);
const totalPages = computed(() => data.value?.data?.totalPages ?? 1);

const columns = [
  { key: "id", label: "用户ID" },
  { key: "username", label: "用户名" },
  { key: "email", label: "邮箱" },
  { key: "role", label: "角色" },
  { key: "createdAt", label: "创建时间" },
  { key: "updatedAt", label: "更新时间" },
];

// 搜索功能
const handleSearch = () => {
  currentPage.value = 1;
};

// 刷新功能
const handleRefresh = async () => {
  await refreshUserList();
};
</script>
