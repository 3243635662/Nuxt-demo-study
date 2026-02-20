import { loginSchema } from "~/validators/user";
// import { prisma } from "@/server/utils/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { apiResponseType } from "~/shared/types/error";
import { loginResponseType } from "~/shared/types/user";
export default defineOptionalAuthHandler(
  async (event): Promise<apiResponseType<loginResponseType>> => {
    const res = await runValidate(
      loginSchema,
      event,
      400,
      "登录失败",
      readBody(event),
    );

    const { username, password } = res.data;

    // 查找用户（包含密码用于验证）
    const userWithPassword = await prisma.user.findUnique({
      where: { username },
      // 因为在schema.prisma中设置了全局隐藏password，所以这里需要显式请求password
      omit: { password: false },
    });
    if (!userWithPassword) {
      throw createError({
        statusCode: 401,
        statusMessage: "登录失败",
        message: "用户名或密码错误",
      });
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(
      password,
      userWithPassword.password,
    );
    if (!isPasswordValid) {
      throw createError({
        statusCode: 401,
        statusMessage: "登录失败",
        message: "用户名或密码错误",
      });
    }

    // 构造返回的用户对象（排除 password）
    const { password: _, ...user } = userWithPassword;

    // 生成 JWT Token
    const config = useRuntimeConfig();
    const token = jwt.sign(
      {
        userId: userWithPassword.id,
        username: userWithPassword.username,
        email: userWithPassword.email,
      },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn },
    );

    setCookie(event, "token", token, {
      maxAge: config.jwt.expiresIn,
    });
    return {
      statusCode: 200,
      statusMessage: "登录成功",
      message: "用户登录成功",
      data: {
        user,
      },
    };
  },
);
