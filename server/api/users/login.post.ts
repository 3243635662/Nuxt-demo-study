const usersList = [
    {
        username: 'admin',
        password: '123456'
    },
    {
        username: 'fanfan',
        password: '123456'
    }
]


export default defineOptionalAuthHandler(async (event) => {
    // 登录逻辑...
    const body = await readBody<{ username: string, password: string }>(event)

    // 验证用户名和密码
    const user = usersList.find(u => u.username === body.username && u.password === body.password)
    if (!user) {
        return {
            message: '用户名或密码错误'
        }
    }
    // 使用Nitro内置的unstorage(key-value)存储用户信息
    const currentUser = { username: body.username }
    await useStorage().setItem('currentUser', currentUser)
    return {
        message: '登录成功',
        currentUser
    }

})