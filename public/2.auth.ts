// import { getCookie } from 'h3'

// export default defineEventHandler(async (event) => {
//     // 在 server middleware 中，不能使用 useState
//     // 需要使用 cookie 或其他服务端认证方式
//     const isLogin = getCookie(event, 'isLogin') === 'true'
//     const userName = getCookie(event, 'userName') || ''

//     const pathname = getRequestURL(event).pathname
//     console.log('Auth middleware - pathname:', pathname, 'isLogin:', isLogin, 'userName:', userName)

//     // 检查是否是需要认证的 API 路径
//     // 排除登录接口 /api/users/login
//     if ((pathname.startsWith('/api/test') || pathname.startsWith('/api/users')) && pathname !== '/api/users/login') {
//         if (!isLogin) {
//             // 使用内置的 createError 方便快捷返回 http 错误
//             throw createError({
//                 statusCode: 401,
//                 message: 'Unauthorized - 请先登录'
//             })
//         }

//         // 将用户信息添加到 event.context，供后续使用
//         event.context.user = {
//             isLogin,
//             userName
//         }
//     }
// })
