import { defineAuthResponseHandler } from '~/server/utils/authHandler'

// 需要认证的 POST API
export default defineAuthResponseHandler(async (event) => {
    // 使用 readBody 读取请求体
    const body = await readBody(event)
    const user = event.context.user

    return Promise.resolve({
        message: 'this is post request',
        body: body,
        user: user?.userName || '匿名用户'
    })
})