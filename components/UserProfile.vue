<template>
  <div class="flex items-center gap-3">
    <UAvatar
      :src="user.avatar || defaultAvatar"
      :alt="user.username"
      size="md"
    />
    <div class="flex flex-col">
      <span class="font-medium text-sm">{{ user.username || '未登录' }}</span>
      <span class="text-xs text-gray-500">{{ user.email }}</span>
    </div>
    <UButton
      v-if="user.isLogin"
      size="xs"
      color="gray"
      variant="ghost"
      icon="i-heroicons-arrow-path"
      :loading="isLoading"
      @click="refresh"
    >
      刷新
    </UButton>
  </div>
</template>

<script setup lang="ts">
const defaultAvatar = "https://img1.baidu.com/it/u=105216936,2956740654&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500";

// 使用自动刷新（可选）
// useAutoRefreshUser(5 * 60 * 1000); // 每 5 分钟刷新

const { user, refresh, isLoading } = useFetchUser();
</script>
