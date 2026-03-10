import { configureStore, unwrapResult } from "@reduxjs/toolkit";
import { FunctionComponent, memo, PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { systemReducer } from "./System/System.reducer";
import { contentReducer } from "./Content/Content.reducer";

export const store = configureStore({
  devTools: process.env.APPLICATION_MODE === "DEBUG",
  reducer: {
    system: systemReducer,
    content: contentReducer,
  },
  enhancers: (getDefaultEnhancers) => {
    const enhancers = getDefaultEnhancers();
    return enhancers;
  },
  middleware: (getDefaultMiddleware) => {
    const middleware = getDefaultMiddleware();
    return middleware;
  },
});

export const dispatchRedux = store.dispatch;
// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint, @typescript-eslint/no-explicit-any
export const unwrapDispatchRedux = async <T extends any>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  action: any,
): Promise<T> => unwrapResult(await store.dispatch(action));

const ReduxProvider: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => <Provider store={store}>{children}</Provider>,
);

export default ReduxProvider;
