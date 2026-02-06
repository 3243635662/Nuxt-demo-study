import type { userProps } from "~/shared/types/user";

// 就像pinia那样写了
export const useCurrentUser = () => {
  return useState<userProps>("currentUser", () => ({
    id: 0,
    username: "",
    password: "",
    email: "",
    isLogin: false,
  }));
};
