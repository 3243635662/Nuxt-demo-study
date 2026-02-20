// 首页模块卡片数据
import type { ModuleCardDataType } from "~/shared/types/home";

// 获取所有模块卡片数据
export const useHomeModuleCardData = () => {
  const currentUser = useCurrentUser();

  const moduleCards = computed<ModuleCardDataType[]>(() => [
    {
      icon: "tdesign:data-base",
      title: "数据获取",
      description:
        "学习 Nuxt 3 中三种主要的数据获取方式：useFetch、$fetch 和 useAsyncData",
      iconColorClass: "text-blue-500 bg-blue-50",
      links: [
        { to: "/news/useFetch/bilibili", text: "useFetch", show: true },
        { to: "/news/$fetch/bilibili", text: "$fetch", show: true },
        { to: "/news/useAsyncData/bilibili", text: "useAsyncData", show: true },
      ],
    },
    {
      icon: "tdesign:usergroup",
      title: "用户管理",
      description: "学习路由参数处理、动态路由和页面间的数据传递",
      iconColorClass: "text-emerald-500 bg-emerald-50",
      links: [
        { to: "/users", text: "用户列表", show: true },
        { to: "/users/2", text: "用户详情", show: currentUser.value.isLogin },
      ],
    },
    {
      icon: "heroicons:shield-check",
      title: "认证状态",
      description: "学习如何使用 useCurrentUser 管理用户认证状态",
      iconColorClass: "text-violet-500 bg-violet-50",
      links: [
        {
          to: "/auth/login",
          text: "登录页面",
          show: !currentUser.value.isLogin,
        },
        {
          to: "/auth/register",
          text: "注册页面",
          show: !currentUser.value.isLogin,
        },
        {
          to: "",
          text: "已登录",
          show: currentUser.value.isLogin,
        },
      ],
    },
    {
      icon: "heroicons:folder-open",
      title: "静态资源管理",
      description: "学习 Nuxt 3 中 public 和 assets 文件夹的区别与使用场景",
      iconColorClass: "text-orange-500 bg-orange-50",
      links: [{ to: "/assets-guide", text: "查看详情", show: true }],
    },
    {
      icon: "heroicons:heart",
      title: "SEO 优化",
      description:
        "学习 Nuxt 3 中的 SEO 配置，useHead、useSeoMeta 和 Meta 组件的使用",
      iconColorClass: "text-teal-500 bg-teal-50",
      links: [{ to: "/seo-guide", text: "查看详情", show: true }],
    },
    {
      icon: "heroicons:server",
      title: "Server 定义接口",
      description:
        "学习如何在 Nuxt 3 中使用 server 目录定义 API 接口，支持路由、参数和请求处理",
      iconColorClass: "text-indigo-500 bg-indigo-50",
      links: [{ to: "/server-demo", text: "查看详情", show: true }],
    },
    {
      icon: "simple-icons:redis",
      title: "Redis 缓存",
      description: "unstorage 缓存结合 Redis 缓存，提高应用性能",
      iconColorClass: "text-red-500 bg-red-50",
      links: [{ to: "/server-demo/redis", text: "查看详情", show: true }],
    },
    {
      icon: "eos-icons:background-tasks",
      title: "后台",
      description:
        "NuxtUI组件库搭建的一个简单的后台管理系统,主要是作为一个练习",
      iconColorClass: "text-yellow-500 bg-yellow-50",
      links: [{ to: "/NuxtUIBack", text: "查看详情", show: true }],
    },
  ]);

  return {
    moduleCards,
  };
};
