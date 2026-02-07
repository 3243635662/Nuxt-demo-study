export default defineNuxtRouteMiddleware((to, from) => {
  // console.log("全局中间件");
});
// 全局中间件的执行顺序是按照字母排列,如果有多个全局中间件,则按照字母顺序执行,所以为了开发方便,可以使用数字前缀
//全局中间件执行后才是页面中间件,页面中间件也就是数组中的
