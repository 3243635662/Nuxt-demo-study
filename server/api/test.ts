import { defineAuthResponseHandler } from '~/server/utils/authHandler'

// 需要认证的 API
export default defineAuthResponseHandler(async (event) => {
    const user = event.context.user

    return Promise.resolve({
        message: 'Hello world',
        user: user?.userName || '匿名用户'
    })
})