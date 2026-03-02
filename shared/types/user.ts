import type { User } from "@prisma/client";

// 排除 password 的用户类型
export type UserWithoutPasswordType = Omit<User, "password">;

export interface userProps {
  userId: number;
  username: string;
  email: string;
  avatar: string;
  isLogin: boolean;
}

export interface registerResponseType {
  username: string;
  email: string;
  role: string;
}

export interface loginResponseType {
  user: UserWithoutPasswordType;
  // token: string;
}

export interface userListResponseType {
  userList: UserWithoutPasswordType[];
  total: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

export interface userListQueryType {
  currentPage: number;
  pageSize: number;
  username?: string;
  orderBy?: string;
  order: "asc" | "desc";
}

// 360图床上传响应类型
export interface AvatarResponseType {
  errno: number;
  error: string;
  data: {
    url: string;
    imgFile: string;
  } | null;
}
