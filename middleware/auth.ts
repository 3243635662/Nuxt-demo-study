import type { userProps } from "~/shared/types/user";
const user = useState<userProps>("currentUser");
// 可以发现无法进行类型推论，导致在使用时需要进行类型导入，所以我们在composables进行一个完整的state定义
export const checkAuth = computed(() => {
  return user.value.isLogin;
});

export default defineNuxtRouteMiddleware((to, from) => {
  // 有权限则放行，无权限则重定向到登录页
  if (checkAuth.value) {
    return; // 放行
  } else {
    return navigateTo("/login");
  }
});
