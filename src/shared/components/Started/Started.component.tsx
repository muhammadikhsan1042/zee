import { useLogoutUtility } from "@shared/hooks";
import { currentUserAction, dispatchRedux } from "@shared/redux";
import { LocalStorage, unAuthorizedEvent } from "@shared/utilities";
import { FunctionComponent, memo, PropsWithChildren, useEffect } from "react";
import setupLocatorUI from "@locator/runtime";

const StartedComponent: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => {
    const handleLogout = useLogoutUtility();
    const { listener } = unAuthorizedEvent();

    if (process.env.NODE_ENV === "development") {
      setupLocatorUI();
    }

    useEffect(() => {
      listener(handleLogout);
      const identity = LocalStorage.getIdentifier();
      if (identity) {
        dispatchRedux(currentUserAction());
      }
    }, []);

    return <> {children} </>;
  },
);

export default StartedComponent;
