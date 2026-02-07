// 客户端插件：应用初始化时恢复登录状态
export default defineNuxtPlugin(async () => {
  const token = useCookie("token");
  const currentUser = useCurrentUser();

  // 如果有 token 但未登录，尝试恢复登录状态
  if (token.value && !currentUser.value.isLogin) {
    try {
      const { data, error } = await useFetch("/api/user/current");
      if (error.value) {
        // 清除无效 token
        token.value = null;
        return;
      }

      // 解构排除 _meta 字段
      const { _meta, ...userData } = data.value as any;

      currentUser.value = {
        ...userData,
        isLogin: true,
      };
    } catch (e) {
      token.value = null;
    }
  }
});
