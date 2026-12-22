function loadData(url) {
  const state = {
    data: [],
    isLoading: true,
    error: null,
  };

  const ready = (async () => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      state.data = await response.json();
    } catch (error) {
      state.error = error;
    } finally {
      state.isLoading = false;
    }

    return state;
  })();

  Object.defineProperty(state, "ready", {
    value: ready,
    enumerable: false,
  });

  return state;
}

module.exports = { loadData };
