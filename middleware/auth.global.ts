// 全局认证中间件
export default defineNuxtRouteMiddleware(async (to, from) => {
  // 公开路由白名单 - 访问这些路由不需要登录
  const publicRoutes = ["/auth/login", "/auth/register", "/"];

  // 如果目标路由是公开路由，直接放行，不执行后续逻辑
  if (publicRoutes.includes(to.path)) {
    return;
  }

  const token = useCookie("token");

  // 如果没有 token，重定向到登录页（使用绝对路径 /auth/login）
  if (!token.value) {
    return navigateTo("/auth/login");
  }
});

// TODO 如果已经是登录的情况下（token 和 isLogin） 不能访问登录页和注册页
