
import { z } from "zod";
export const loginSchema = z.object({
    username: z
        .string()
        .min(1, { message: "用户名不能为空" })
        .max(12, { message: "用户名最多12个字符" }),
    password: z
        .string()
        .min(6, { message: "密码至少6个字符" })
        .max(20, { message: "密码最多20个字符" })
        .regex(/[a-zA-Z]/, { message: "密码必须包含字母" }),
    email: z.email({ message: "请输入正确的邮箱格式" }),
});
export type LoginFormType = z.infer<typeof loginSchema>;

