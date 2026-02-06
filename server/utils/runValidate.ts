import { ZodType } from "zod";
import type { H3Event } from "h3";

export const runValidate = async <T>(
  schema: ZodType<T>,
  event: H3Event,
  statusCode: number,
  statusMessage: string,
  data: any,
) => {
  const result = await readValidatedBody(event, (body) =>
    schema.safeParse(body),
  );
  if (!result.success) {
    throw createError({
      statusCode: statusCode,
      statusMessage: statusMessage,
      data: data,
      message: result.error.issues?.[0]?.message ?? "验证失败",
    });
  }
  return result;
};
