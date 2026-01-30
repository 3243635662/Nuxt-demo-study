export default defineEventHandler(async (event) => {
  const URL = getRequestURL(event);
  // console.log('This is a server middleware that prints logs for all request responses', URL.origin + URL.pathname);
});
