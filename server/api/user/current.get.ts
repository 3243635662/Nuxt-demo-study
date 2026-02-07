export default defineAuthResponseHandler(async (event) => {
  const user = event.context.user;

  return {
    ...user,
  };
});
