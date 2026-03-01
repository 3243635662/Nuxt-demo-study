export default defineAuthResponseHandler(async (event) => {
  try {
    // 从 URL 参数获取用户 ID
    const id = Number(getRouterParam(event, "id"));

    if (!id || isNaN(id)) {
      throw createError({
        statusCode: 400,
        statusMessage: "参数错误",
        message: "用户 ID 无效",
      });
    }

    // 读取请求体
    const body = await readBody(event);
    const { disabled } = body;

    // 校验 disabled 参数
    if (typeof disabled !== "boolean") {
      throw createError({
        statusCode: 400,
        statusMessage: "参数错误",
        message: "disabled 必须是布尔值",
      });
    }

    // 检查用户是否存在
    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw createError({
        statusCode: 404,
        statusMessage: "未找到",
        message: "用户不存在",
      });
    }

    // 更新用户状态
    await prisma.user.update({
      where: { id },
      data: { disabled },
    });

    return {
      statusCode: 200,
      statusMessage: "更新成功",
      message: `用户 ${existingUser.username} 已${disabled ? "禁用" : "启用"}`,
    };
  } catch (error: any) {
    // 如果已经是 HTTP 错误，直接抛出
    if (error.statusCode) {
      throw error;
    }

    // 其他错误
    throw createError({
      statusCode: 500,
      statusMessage: "服务器错误",
      message: error.message || "更新用户状态失败",
    });
  }
});
