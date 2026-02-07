import type { EventHandler } from "h3";
import { getCookie, createError } from "h3";
import jwt from "jsonwebtoken";
import { email } from "zod";

interface JwtPayload {
  userId: string;
  username: string;
  email: string;
}

/**
 * 定义需要认证的 API 处理器
 * @param handler - 原始的 API 处理器
 * @returns 包装后的处理器，自动处理认证逻辑
 */
export const defineAuthResponseHandler = (handler: EventHandler) => {
  return defineEventHandler(async (event) => {
    // 1. 从 cookie 读取 token
    const token = getCookie(event, "token");

    console.log("Auth Handler - token:", token ? "exists" : "missing");

    // 2. 检查 token 是否存在
    if (!token) {
      throw createError({
        statusCode: 401,
        message: "Unauthorized - 请先登录",
        statusMessage: "未授权访问",
      });
    }

    // 3. 验证 JWT token
    const config = useRuntimeConfig();
    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
    } catch (error) {
      deleteCookie(event, "token");
      throw createError({
        statusCode: 401,
        message: "Unauthorized - Token 无效或已过期",
        statusMessage: "未授权访问",
      });
    }

    // 4. 将用户信息添加到 event.context
    const userInfo = {
      userId: decoded.userId,
      username: decoded.username,
      email: decoded.email,
    };
    event.context.user = userInfo;

    console.log("Auth Handler - user:", decoded.username);

    // 5. 执行原始处理器
    const response = await handler(event);

    // 6. 添加统一的响应处理逻辑
    return {
      ...response,
      _meta: {
        timestamp: new Date().toISOString(),
        user: decoded.username,
        authenticated: true,
      },
    };
  });
};

/**
 * 定义可选认证的 API 处理器
 * 如果已登录，会在响应中包含用户信息
 */
export const defineOptionalAuthHandler = (handler: EventHandler) => {
  return defineEventHandler(async (event) => {
    // 从 cookie 读取 token
    const token = getCookie(event, "token");

    console.log("Optional Auth Handler - token:", token ? "exists" : "missing");

    // 无论是否登录都执行处理器
    const response = await handler(event);

    // 如果 token 存在，验证并添加用户信息
    if (token) {
      const config = useRuntimeConfig();
      try {
        const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
        const userInfo = {
          userId: decoded.userId,
          username: decoded.username,
        };
        event.context.user = userInfo;

        return {
          ...response,
          _meta: {
            timestamp: new Date().toISOString(),
            user: decoded.username,
            authenticated: true,
          },
        };
      } catch (error) {
        deleteCookie(event, "token");
        // Token 验证失败，视为未登录
        console.log("Optional Auth Handler - token verification failed");
      }
    }

    // 未登录，返回原始响应
    return {
      ...response,
      _meta: {
        timestamp: new Date().toISOString(),
        user: undefined,
        authenticated: false,
      },
    };
  });
};
