import { registerSchema } from "~/validators/user";

import bcrypt from "bcrypt";
import { apiResponseType } from "~/shared/types/error";
import { registerResponseType } from "~/shared/types/user";
export default defineOptionalAuthHandler(
  async (event): Promise<apiResponseType<registerResponseType>> => {
    const body = await readBody(event);
    const res = await runValidate(registerSchema, event, 400, "注册失败", body);
    const { username, password, email, role, avatar } = res.data;
    console.log(role);

    if (await prisma.user.findUnique({ where: { username } })) {
      throw createError({
        statusCode: 409,
        statusMessage: "注册失败",
        message: "用户名已存在",
      });
    } else if (await prisma.user.findUnique({ where: { email } })) {
      throw createError({
        statusCode: 409,
        statusMessage: "注册失败",
        message: "邮箱已存在",
      });
    } else {
      let encryptionPassword = await bcrypt.hash(
        password,
        useRuntimeConfig().bcrypt.saltRounds,
      );
      await prisma.user.create({
        data: {
          username,
          password: encryptionPassword,
          email,
          role,
          avatar,
        },
      });
      return {
        statusCode: 201,
        statusMessage: "注册成功",
        message: "用户注册成功",
        data: {
          username,
          email,
          role: role || "user",
        },
      };
    }
  },
);
