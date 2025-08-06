export const apiMiddleware =
  ({ dispatch }) =>
  (next) =>
  (action) => {
    if (action.type !== "apiFetch") return next(action);
    const BASE_URL = "https://fakestoreapi.com";
    const { url, onStart, onSuccess, onFail } = action.payload;
    if (onStart) dispatch({ type: onStart });
    fetch(`${BASE_URL}/${url}`)
      .then((res) => res.json())
      .then((data) => {
        dispatch({
          type: onSuccess,
          payload: data.products ? data.products : data, // match reducer shape
        });
      })
      .catch((err) => {
        dispatch({
          type: onFail,
          payload: err.message || "Unknown error",
        });
      });
  };