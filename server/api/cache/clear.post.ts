export default defineEventHandler(async () => {
  try {
    await useStorage('redis').clear()
    
    return {
      success: true,
      message: '所有缓存已清空'
    }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      message: 'Redis 连接失败，请确保 Redis 服务已启动'
    })
  }
})
