export default defineEventHandler(async (event) => {
  const URL = getRequestURL(event);
  console.log("路径:" + URL.origin + URL.pathname);
});
