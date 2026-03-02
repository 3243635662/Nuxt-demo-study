import type { AvatarResponseType } from "~/shared/types/user";

export default defineAuthResponseHandler(async (event) => {
  // 使用 readFormData 直接获取标准 FormData 对象
  const formData = await readFormData(event);

  if (!formData) {
    throw createError({
      statusCode: 400,
      statusMessage: "上传失败",
      message: "请上传文件",
    });
  }

  const file = formData.get("file");

  if (!file || !(file instanceof File)) {
    throw createError({
      statusCode: 400,
      statusMessage: "上传失败",
      message: "请上传有效的图片文件",
    });
  }

  // 验证文件类型
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw createError({
      statusCode: 400,
      statusMessage: "上传失败",
      message: "仅支持 JPG、PNG、GIF、WebP 格式的图片",
    });
  }

  // 验证文件大小 (最大 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw createError({
      statusCode: 400,
      statusMessage: "上传失败",
      message: "文件大小不能超过 5MB",
    });
  }

  try {
    console.log("上传文件到 360 图床:", {
      name: file.name,
      type: file.type,
      size: file.size,
    });

    const uploadResponse = await fetch("https://api.xinyew.cn/api/360tc", {
      method: "POST",
      body: formData,
    });

    if (!uploadResponse.ok) {
      throw new Error(`图床上传失败: HTTP ${uploadResponse.status}`);
    }

    const res = (await uploadResponse.json()) as AvatarResponseType;
    console.log("360 图床响应:", res);

    if (res.errno !== 0 || !res.data?.url) {
      throw new Error(res.error || "图床返回数据格式错误");
    }

    return {
      success: true,
      url: res.data.url,
      filename: res.data.imgFile,
    };
  } catch (error: any) {
    console.error("上传失败详细错误:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "上传失败",
      message: error.message || "上传失败，请稍后重试",
    });
  }
});
