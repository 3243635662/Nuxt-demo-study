const useKeyPress = (key: string, callback: any) => {
  const trigger = (event: KeyboardEvent) => {
    if (event.key === key) {
      callback();
    }
  };
  onMounted(() => {
    document.addEventListener("keydown", trigger);
  });
  onUnmounted(() => {
    document.removeEventListener("keydown", trigger);
  });
};

export default useKeyPress;
