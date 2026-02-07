import type { User } from "@prisma/client";

// 排除 password 的用户类型
export type UserWithoutPasswordType = Omit<User, "password">;

export interface userProps {
  userId: number;
  username: string;
  email: string;
  isLogin: boolean;
}

export interface registerResponseType {
  username: string;
  email: string;
}

export interface loginResponseType {
  user: UserWithoutPasswordType;
  // token: string;
}
