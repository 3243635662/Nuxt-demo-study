import { z } from "zod";

// 登录验证

export const loginSchema = z.object({
  username: z
    .string({ message: "用户名不能为空" })
    .min(1, { message: "用户名不能为空" })
    .max(12, { message: "用户名最多12个字符" }),
  password: z
    .string({ message: "密码至少6个字符" })
    .min(6, { message: "密码至少6个字符" })
    .max(20, { message: "密码最多20个字符" })
    .regex(/[a-zA-Z]/, { message: "密码必须包含字母" }),
  email: z.email({ message: "请输入正确的邮箱格式" }),
});
export type LoginFormType = z.infer<typeof loginSchema>;

// 注册验证

export const registerSchema = z
  .object({
    username: z
      .string({ message: "用户名不能为空" })
      .min(1, { message: "用户名不能为空" })
      .max(12, { message: "用户名最多12个字符" }),
    password: z
      .string({ message: "密码至少6个字符" })
      .min(6, { message: "密码至少6个字符" })
      .max(20, { message: "密码最多20个字符" })
      .regex(/[a-zA-Z]/, { message: "密码必须包含字母" }),
    confirmPassword: z
      .string({ message: "确认密码至少6个字符" })
      .min(6, { message: "确认密码至少6个字符" })
      .max(20, { message: "确认密码最多20个字符" })
      .regex(/[a-zA-Z]/, { message: "确认密码必须包含字母" }),
    email: z.email({ message: "请输入正确的邮箱格式" }),
    role: z.string().optional(),
    avatar: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次输入的密码不一致",
    path: ["confirmPassword"],
  });
export type RegisterFormType = z.infer<typeof registerSchema>;

// 管理后台创建用户 Schema（role 必填）
export const adminCreateUserSchema = z
  .object({
    username: z
      .string({ message: "用户名不能为空" })
      .min(1, { message: "用户名不能为空" })
      .max(12, { message: "用户名最多12个字符" }),
    password: z
      .string({ message: "密码至少6个字符" })
      .min(6, { message: "密码至少6个字符" })
      .max(20, { message: "密码最多20个字符" })
      .regex(/[a-zA-Z]/, { message: "密码必须包含字母" }),
    confirmPassword: z
      .string({ message: "确认密码至少6个字符" })
      .min(6, { message: "确认密码至少6个字符" })
      .max(20, { message: "确认密码最多20个字符" })
      .regex(/[a-zA-Z]/, { message: "确认密码必须包含字母" }),
    email: z.email({ message: "请输入正确的邮箱格式" }),
    role: z.string({ message: "请选择角色" }).min(1, { message: "请选择角色" }),
    avatar: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次输入的密码不一致",
    path: ["confirmPassword"],
  });
export type AdminCreateUserFormType = z.infer<typeof adminCreateUserSchema>;
