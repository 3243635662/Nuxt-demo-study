export default defineEventHandler(async (event) => {
  const { key } = await readBody(event)
  
  if (!key) {
    throw createError({
      statusCode: 400,
      message: '请提供键名'
    })
  }
  
  try {
    const value = await useStorage('redis').getItem(key)
    
    return {
      success: true,
      key,
      value,
      exists: value !== null
    }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      message: 'Redis 连接失败，请确保 Redis 服务已启动'
    })
  }
})
