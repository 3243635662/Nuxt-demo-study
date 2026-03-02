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
      <!-- <UButton color="blue" @click="handleSearch">查询</UButton> -->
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

    <!-- 数据表格 -->
    <UTable
      :rows="userList"
      :columns="columns"
      v-model:sort="tableSort"
      :loading="pending"
      sort-mode="manual"
      class="rounded-lg border"
    >
      <template #avatar-data="{ row }">
        <UAvatar
          :chip-color="row.disabled ? 'red' : 'primary'"
          chip-text=""
          chip-position="bottom-right"
          size="sm"
          :src="row.avatar"
          class="w-8 h-8 rounded-full"
          :alt="row.username"
        />
      </template>
      <template #disabled-data="{ row }">
        <UToggle
          on-icon="i-heroicons-check-20-solid"
          off-icon="i-heroicons-x-mark-20-solid"
          :model-value="!row.disabled"
          @update:model-value="toggleDisabled(row.disabled, row.id)"
        />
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
          base: 'min-w-[32px] h-[32px] flex items-center justify-center text-sm rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100',
          rounded: 'rounded-lg',
        }"
      />
    </div>
  </div>

  <!-- 新建模态框 -->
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

      <form @submit="onSubmit" class="mb-2 space-y-4">
        <!-- 动态渲染表单字段 -->
        <UFormGroup
          v-for="field in addUserFields"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :error="errors[field.name]"
        >
          <div :class="field.wrapperClass">
            <component :is="field.as" :name="field.name" v-bind="field.props" />
          </div>
        </UFormGroup>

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
    </UCard>
  </UModal>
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
import type { tableSortType } from "~/shared/types/background";
import type { FieldConfig } from "~/shared/types/form";
import GeneralValidateInput from "@/components/General/ValidateInput.vue";
import { USelect } from "#components";
import AvatarUpload from "@/components/General/AvatarUpload.vue";
import { useDebounceFn, watchDebounced } from "@vueuse/core";
const toast = useToast();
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
const roleItems = [
  { name: "普通用户", value: "user" },
  { name: "超级用户", value: "super" },
  { name: "管理员", value: "admin" },
];
const isModalOpen = ref(false);

// 使用 vee-validate + zod 的 useForm
const { handleSubmit, isSubmitting, errors, setFieldValue, values } =
  useForm<AdminCreateUserFormType>({
    validationSchema: toTypedSchema(adminCreateUserSchema),
    initialValues: {
      avatar: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user",
    },
  });

// 搜索和分页状态
const searchQuery = ref("");
const currentPage = ref(1);
const pageSize = ref(5);
const tableSort = ref<tableSortType>({
  column: "createdAt",
  direction: "desc",
});

// 上传头像函数
const uploadAvatar = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await $fetch<{
      success: boolean;
      url: string;
      filename: string;
    }>("/api/user/avatar", {
      method: "POST",
      body: formData,
    });

    if (!res.success || !res.url) {
      throw new Error("上传失败，未返回有效的图片地址");
    }

    // 将头像 URL 设置到表单中
    setFieldValue("avatar", res.url);

    toast.add({
      icon: "heroicons:check-circle-20-solid",
      title: "成功！",
      description: "头像上传成功",
      color: "primary",
    });

    return res.url;
  } catch (error: any) {
    const errorMessage =
      error.data?.message || error.message || "上传失败，请稍后重试";
    toast.add({
      icon: "heroicons:exclamation-circle-20-solid",
      title: "错误！",
      description: errorMessage,
      color: "red",
    });
    throw error;
  }
};
// 新增用户表单字段配置
const addUserFields: FieldConfig<AdminCreateUserFormType>[] = [
  {
    name: "avatar",
    label: "头像",
    as: AvatarUpload,
    wrapperClass: "flex justify-center items-center",
    props: {
      modelValue: values.avatar,
      defaultValue:
        "https://img1.baidu.com/it/u=105216936,2956740654&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500",
      uploadFn: uploadAvatar,
    },
  },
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
  {
    name: "role",
    label: "角色",
    as: USelect,
    props: {
      placeholder: "请选择角色",
      icon: "heroicons:user-group",
      optionAttribute: "name",
      selectClass: "appearance-none text-gray-700",
      options: roleItems,
    },
  },
];

// 防抖后的搜索关键词
const debouncedSearchQuery = ref("");

// 使用 watchDebounced 监听 searchQuery，延迟更新 debouncedSearchQuery
watchDebounced(
  searchQuery,
  (newVal) => {
    debouncedSearchQuery.value = newVal;
    currentPage.value = 1;
  },
  { debounce: 1000, maxWait: 2000 },
);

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
    username: debouncedSearchQuery.value || undefined,
    orderBy: tableSort.value.column || undefined,
    order: tableSort.value.direction || undefined,
  })),
  watch: [currentPage, pageSize, debouncedSearchQuery],
});

const onSubmit = handleSubmit(async (formValues) => {
  try {
    const res = await $fetch("/api/user/register", {
      method: "POST",
      body: formValues,
    });
    toast.add({
      icon: "i-heroicons-check-badge",
      title: "成功！",
      description: res.message,
      color: "primary",
    });
    isModalOpen.value = false;
    await refreshUserList();
  } catch (error: any) {
    const errorMessage = error.data?.message || "注册失败，请稍后重试";
    toast.add({
      icon: "heroicons:exclamation-circle-20-solid",
      title: "错误！",
      description: errorMessage,
      color: "red",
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

const columns = [
  { key: "id", label: "用户ID", sortable: true },
  { key: "username", label: "用户名" },
  { key: "avatar", label: "头像" },
  { key: "email", label: "邮箱" },
  { key: "role", label: "角色" },
  { key: "createdAt", label: "创建时间", sortable: true },
  { key: "updatedAt", label: "更新时间", sortable: true },
  { key: "disabled", label: "状态" },
];

// 刷新功能
const handleRefresh = async () => {
  await refreshUserList();
};

// 切换用户状态
const toggleDisabled = async (disabled: boolean, id: number) => {
  try {
    const res = await $fetch(`/api/user/${id}`, {
      method: "PATCH",
      body: {
        disabled: !disabled,
      },
    });

    toast.add({
      icon: "i-heroicons-check-badge",
      title: "成功！",
      description: res.message,
      color: "primary",
    });

    await refreshUserList();
  } catch (error: any) {
    const errorMessage = error.data?.message || "状态更新失败，请稍后重试";
    toast.add({
      icon: "heroicons:exclamation-circle-20-solid",
      title: "错误！",
      description: errorMessage,
      color: "red",
    });
  }
};
</script>
