import { loginSchema } from '~/validators/user'
const usersList = [
    {
        username: 'admin',
        password: '123456'
    },
    {
        username: 'fanfan',
        password: 'xrf123'
    }
]


export default defineOptionalAuthHandler(async (event) => {
    // 这里使用H3的readValidatedBody方法，与zod结合使用
    // 这里关键是记得使用safeParse方法，而不是parse方法  如果使用parse方法，会抛出异常 而使用safeParse方法，会返回一个对象，包含success和data属性  根据success属性判断是否验证成功  而不需要try-catch捕获异常 更加简洁
    const result = await runValidate(loginSchema, event, 403, '验证失败', null)
    const body = result.data

    // 登录逻辑...
    // const body = await readBody<{ username: string, password: string }>(event)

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