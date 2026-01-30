

// 需要认证的 API
export default defineAuthResponseHandler(async (event) => {
    const user = event.context.user

    return Promise.resolve({
        message: 'Hello world',
        user: user?.userName || '匿名用户',
        apiKey: useRuntimeConfig().apiKey || '无'
    })
})

// // 不使用封装的认证的 API
// export default defineEventHandler(async (event) => {

//     return Promise.resolve({
//         message: 'Hello world',
//     })
// })