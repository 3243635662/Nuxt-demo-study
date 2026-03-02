import type { userProps } from "@/shared/types/user";

export const useCurrentUser = () => {
  return useState<userProps>("currentUser", () => ({
    userId: 0,
    username: "",
    email: "",
    avatar: "",
    isLogin: false,
  }));
};

// 获取并更新用户信息
export const useFetchUser = () => {
  const user = useCurrentUser();
  const token = useCookie("token");

  const { data, refresh, error } = useFetch("/api/user/current", {
    // 只在有 token 时请求
    server: false,
    immediate: !!token.value,
    // 错误处理
    onResponseError: () => {
      // token 无效，清除登录状态
      token.value = null;
      user.value = {
        userId: 0,
        username: "",
        email: "",
        avatar: "",
        isLogin: false,
      };
    },
  });

  // 数据更新时同步到全局状态
  watch(
    data,
    (newData) => {
      if (newData) {
        // API 返回的是 id，映射到 userId
        const { id, username, email, avatar, role } = newData as any;
        user.value = {
          userId: id || 0,
          username: username || "",
          email: email || "",
          avatar: avatar || "",
          isLogin: true,
        };
      }
    },
    { immediate: true },
  );

  return {
    user,
    refresh,
    error,
    isLoading: computed(() => !data.value && !error.value),
  };
};

// 自动刷新用户信息（每 5 分钟或页面可见时）
export const useAutoRefreshUser = (interval = 5 * 60 * 1000) => {
  const { refresh } = useFetchUser();

  // 定时刷新
  let timer: NodeJS.Timeout;

  // 页面可见性变化时刷新
  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      refresh();
    }
  };

  onMounted(() => {
    timer = setInterval(refresh, interval);
    document.addEventListener("visibilitychange", handleVisibilityChange);
  });

  onUnmounted(() => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  });

  return { refresh };
};
