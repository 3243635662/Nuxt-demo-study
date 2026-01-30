import type { EventHandler } from 'h3'
import { getCookie, createError } from 'h3'

/**
 * 定义需要认证的 API 处理器
 * @param handler - 原始的 API 处理器
 * @returns 包装后的处理器，自动处理认证逻辑
 */
export const defineAuthResponseHandler = (handler: EventHandler) => {
  // ? 使用unstorage(key-value)获取用户信息

  // return defineEventHandler(async (event) => {

  //   // 从unstorage(key-value)获取用户信息
  //   const currentUser = await useStorage().getItem('currentUser')
  //   if (!currentUser) {
  //     // 未登录，返回 401 错误
  //     throw createError({
  //       statusCode: 401,
  //       message: 'Unauthorized - 请先登录',
  //       statusMessage: '未授权访问'
  //     })
  //   } else {
  //     // 已登录，将用户信息添加到 event.context
  //     event.context.user = currentUser
  //     // 执行原始处理器
  //     const response = await handler(event)
  //     return {
  //       ...response,
  //       _meta: {
  //         timestamp: new Date().toISOString(),
  //         user: currentUser
  //       }
  //     }
  //   }
  // })

  // ? 使用cookie简单模拟

  return defineEventHandler(async (event) => {
    // 1. 从 cookie 读取登录状态
    const isLogin = getCookie(event, 'isLogin') === 'true'
    const userName = getCookie(event, 'userName') || ''

    console.log('Auth Handler - isLogin:', isLogin, 'userName:', userName)

    // 2. 检查是否登录
    if (!isLogin) {
      // 未登录，返回 401 错误
      throw createError({
        statusCode: 401,
        message: 'Unauthorized - 请先登录',
        statusMessage: '未授权访问'
      })
    }

    // 3. 已登录，将用户信息添加到 event.context
    event.context.user = {
      isLogin,
      userName
    }

    // 4. 执行原始处理器
    const response = await handler(event)

    // 5. 可以在这里添加统一的响应处理逻辑
    // 例如：添加时间戳、格式化响应等
    return {
      ...response,
      _meta: {
        timestamp: new Date().toISOString(),
        user: userName
      }
    }
  })


}

/**
 * 定义可选认证的 API 处理器
 * 如果已登录，会在响应中包含用户信息
 */
export const defineOptionalAuthHandler = (handler: EventHandler) => {
  // ?从 cookie 读取登录状态
  return defineEventHandler(async (event) => {
    const isLogin = getCookie(event, 'isLogin') === 'true'
    const userName = getCookie(event, 'userName') || ''

    console.log('Optional Auth Handler - isLogin:', isLogin, 'userName:', userName)

    // 无论是否登录都执行处理器
    const response = await handler(event)

    // 如果已登录，添加用户信息
    if (isLogin) {
      event.context.user = {
        isLogin,
        userName
      }

      return {
        ...response,
        _meta: {
          timestamp: new Date().toISOString(),
          user: userName,
          authenticated: true
        }
      }
    }

    // 未登录，返回原始响应
    return {
      ...response,
      _meta: {
        timestamp: new Date().toISOString(),
        user: undefined,
        authenticated: false
      }
    }
  })

  //  使用unstorage(key-value)获取用户信息
  // return defineEventHandler(async (event) => {
  //   // 从unstorage(key-value)获取用户信息
  //   const currentUser = await useStorage().getItem('currentUser')
  //   if (currentUser) {
  //     // 已登录，将用户信息添加到 event.context
  //     event.context.user = currentUser
  //   }
  //   // 执行原始处理器
  //   const response = await handler(event)
  //   return {
  //     ...response,
  //     _meta: {
  //       timestamp: new Date().toISOString(),
  //       user: currentUser || undefined
  //     }
  //   }
  // })
}