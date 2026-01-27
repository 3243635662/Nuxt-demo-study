import { defineAuthResponseHandler } from '~/server/utils/authHandler'

// 需要认证的用户 API
export default defineAuthResponseHandler(async (event) => {
    const user = event.context.user

    // 获取路由参数
    const id = getRouterParam(event, 'id')

    // 获取查询参数
    const query = getQuery(event)

    console.log('User API - id:', id, 'query:', query, 'user:', user)

    return Promise.resolve({
        message: `你的id是${id},你的query是${JSON.stringify(query)}`,
        id: id,
        query: query,
        currentUser: user?.userName || '匿名用户'
    })
})

