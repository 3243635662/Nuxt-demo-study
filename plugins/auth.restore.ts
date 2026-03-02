// 客户端插件：应用初始化时恢复登录状态
export default defineNuxtPlugin(async () => {
  const token = useCookie("token");

  // 如果有 token，获取用户信息
  if (token.value) {
    const { refresh } = useFetchUser();
    await refresh();
  }
});
