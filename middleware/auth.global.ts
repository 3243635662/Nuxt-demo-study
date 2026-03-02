// 全局认证中间件
export default defineNuxtRouteMiddleware(async (to, from) => {
  // 公开路由白名单 - 访问这些路由不需要登录
  const publicRoutes = ["/auth/login", "/auth/register", "/"];

  const token = useCookie("token");
  const user = useCurrentUser();

  // 如果有 token，每次路由切换时刷新用户信息（头像、姓名等）
  if (token.value && user.value.isLogin) {
    // 使用 refreshNuxtData 或轻量刷新
    const { refresh } = useFetchUser();
    // 不 await，不阻塞导航
    refresh();
  }

  // 如果目标路由是公开路由，直接放行
  if (publicRoutes.includes(to.path)) {
    // 已登录用户不能访问登录/注册页
    if (
      token.value &&
      user.value.isLogin &&
      ["/auth/login", "/auth/register"].includes(to.path)
    ) {
      return navigateTo("/");
    }
    return;
  }

  // 如果没有 token，重定向到登录页
  if (!token.value) {
    return navigateTo("/auth/login");
  }
});
