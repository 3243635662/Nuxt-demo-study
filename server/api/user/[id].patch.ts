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
    const { disabled, avatar } = body;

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

    // 构建更新数据
    const updateData: { disabled?: boolean; avatar?: string } = {};

    // 处理 disabled 参数
    if (typeof disabled === "boolean") {
      updateData.disabled = disabled;
    }

    // 处理 avatar 参数
    if (avatar !== undefined) {
      if (typeof avatar !== "string") {
        throw createError({
          statusCode: 400,
          statusMessage: "参数错误",
          message: "avatar 必须是字符串",
        });
      }
      updateData.avatar = avatar;
    }

    // 如果没有要更新的字段
    if (Object.keys(updateData).length === 0) {
      throw createError({
        statusCode: 400,
        statusMessage: "参数错误",
        message: "请提供要更新的字段 (disabled 或 avatar)",
      });
    }

    // 更新用户信息
    await prisma.user.update({
      where: { id },
      data: updateData,
    });

    // 构建返回消息
    let message = `用户 ${existingUser.username}`;
    if (typeof disabled === "boolean") {
      message += ` 已${disabled ? "禁用" : "启用"}`;
    }
    if (avatar !== undefined) {
      message += typeof disabled === "boolean" ? "，头像已更新" : " 头像已更新";
    }

    return {
      statusCode: 200,
      statusMessage: "更新成功",
      message,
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
      message: error.message || "更新用户信息失败",
    });
  }
});
