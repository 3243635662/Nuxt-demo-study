// shared/types/error.ts
// 错误响应类型（服务端抛出的错误）
export interface apiErrorType<T = unknown> {
  statusCode: number; // HTTP状态码（如409）
  statusMessage: string; // 状态描述（如"注册失败"）
  message: string; // 具体错误信息（如"用户名已存在"）
  data?: T; // 可选：额外错误数据（如字段校验信息）
}

// 成功响应类型（服务端返回的成功结果）
export interface apiResponseType<T> {
  statusCode: number; // HTTP状态码（如201）
  statusMessage: string; // 状态描述（如"注册成功"）
  message: string; // 成功提示信息
  data: T; // 业务数据（如用户信息）
}
