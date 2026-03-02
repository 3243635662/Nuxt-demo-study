<template>
  <header
    class="flex justify-between items-center px-6 h-16 bg-white border-b border-gray-200 shadow-sm"
  >
    <NuxtLink
      to="/"
      class="flex gap-2 items-center text-xl font-semibold text-blue-600"
    >
      <UIcon name="i-heroicons-home" class="w-6 h-6 text-blue-600" />
      Home
    </NuxtLink>

    <div class="flex gap-4 items-center">
      <UDropdown :items="userMenuItems" :popper="{ placement: 'bottom-end' }">
        <UButton color="gray" variant="ghost" class="flex gap-2 items-center">
          <UAvatar :src="currentUser.avatar" size="md" />
          <span class="text-sm text-gray-700">{{ currentUser.email }}</span>
          <UIcon
            name="i-heroicons-chevron-down"
            class="w-4 h-4 text-gray-500"
          />
        </UButton>
      </UDropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
const userMenuItems = [
  [{ label: "viking@test.com", slot: "account", disabled: true }],
  [
    {
      label: "编辑个人资料",
      icon: "i-heroicons-user-circle",
      click: () => navigateTo("/NuxtUIBack/profile"),
    },
  ],
  [
    {
      label: "退出登陆",
      icon: "i-heroicons-arrow-right-on-rectangle",
      click: () => logout(),
    },
  ],
];
const currentUser = useCurrentUser();
const logout = () => {
  const token = useCookie("token");
  token.value = null;
  navigateTo("/auth/login");
};
</script>
