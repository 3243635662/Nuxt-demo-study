export default defineAuthResponseHandler(async (event) => {
  const user = event.context.user;

  // 从数据库获取完整的用户信息（包括头像）
  const fullUser = await prisma.user.findUnique({
    where: { id: Number(user.userId) },
    select: {
      id: true,
      username: true,
      email: true,
      avatar: true,
      role: true,
      disabled: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!fullUser) {
    throw createError({
      statusCode: 404,
      message: "用户不存在",
    });
  }

  return fullUser;
});
