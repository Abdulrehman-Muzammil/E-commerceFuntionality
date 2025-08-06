import { useEffect, useState, useContext, createContext } from "react";

const StoreContext = createContext();

export const Provider = ({ children, store }) => {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });

    return () => unsubscribe(); // cleanup on unmount
  }, [store]);

  return (
    <StoreContext.Provider value={{ state, dispatch: store.dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useDispatch = () => {
  return useContext(StoreContext).dispatch;
};

export const useSelector = (selector) => {
  return selector(useContext(StoreContext).state);
};
