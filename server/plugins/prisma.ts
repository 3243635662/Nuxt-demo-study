// server/plugins/prisma.ts
import { prisma } from "../utils/prisma";

export default defineNitroPlugin(async () => {
  try {
    // 测试连接
    await prisma.$queryRaw`SELECT 1`;
    console.log("✅ Database connected successfully");
  } catch (error: any) {
    console.error("❌ Database connection failed:", error.message);
  }

  // 优雅关闭
  process.on("SIGINT", async () => {
    await prisma.$disconnect();
    console.log("Database disconnected");
    process.exit(0);
  });
});
