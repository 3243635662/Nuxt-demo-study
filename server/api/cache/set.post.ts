export default defineEventHandler(async (event) => {
  const { key, value } = await readBody(event)
  
  if (!key || !value) {
    throw createError({
      statusCode: 400,
      message: '请提供键名和值'
    })
  }
  
  try {
    await useStorage('redis').setItem(key, value)
    
    return {
      success: true,
      message: '缓存设置成功',
      key,
      value
    }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      message: 'Redis 连接失败，请确保 Redis 服务已启动'
    })
  }
})
