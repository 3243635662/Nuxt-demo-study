// 这是Nuxt的插件学习：
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hooks.hook("app:created", (app) => {
    console.log("app:created"); // 客户端和移动端都进行打印
  });

  nuxtApp.hooks.hook("app:mounted", () => {
    console.log("app:mounted"); // 只在客户端进行打印
  });

  const user = {
    name: "fanfan",
  };

  // 相当于在传统vue中使用vue.use()
  // nuxtApp.vueApp.use('',)

  // 注册一个全局组件
  // nuxtApp.vueApp.component('MyButton', MyButton)

  // 注册一个全局指令
  // nuxtApp.vueApp.directive('')

  // 暴露一个全局的provide
  nuxtApp.provide("user", user);
  // 拿取Nuxt客户端的plugins暴露出来的东西需要在原有的名字前加$
  //   const { $user } = useNuxtApp();
  // 这里就可以对第三库做一个初始化
});
