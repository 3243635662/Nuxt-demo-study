export default defineNitroPlugin((app) => {
  // 这里有许多这个钩子函数，具体去看nitro的文档
  app.hooks.hook("request", (event) => {
    // console.log('request', event.path);
  });
});
