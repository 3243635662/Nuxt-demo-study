import { apiResponseType } from "~/shared/types/error";
import { userListQueryType, userListResponseType } from "~/shared/types/user";

export default defineAuthResponseHandler(
  async (event): Promise<apiResponseType<userListResponseType>> => {
    const { currentPage, pageSize, username, orderBy, order } = getQuery(
      event,
    ) as userListQueryType;

    const page = Number(currentPage) || 1;
    const size = Number(pageSize) || 10;
    const skip = (page - 1) * size;

    // 构建查询条件
    const where = username
      ? {
          username: {
            contains: username,
          },
        }
      : {};

    const [userList, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: size,
        orderBy: {
          [orderBy || "createdAt"]: order || "desc",
        },
        omit: {
          password: true,
        },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      statusCode: 200,
      statusMessage: "获取成功",
      message: "用户列表获取成功",
      data: {
        userList,
        total,
        currentPage: page,
        pageSize: size,
        totalPages: Math.ceil(total / size),
      },
    };
  },
);
