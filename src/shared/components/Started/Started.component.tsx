import { useLogoutUtility } from "@shared/hooks";
import { currentUserAction, dispatchRedux } from "@shared/redux";
import { LocalStorage, unAuthorizedEvent } from "@shared/utilities";
import {
  FunctionComponent, memo, PropsWithChildren, useEffect,
} from "react";

const StartedComponent: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => {
    const handleLogout = useLogoutUtility();
    const { listener } = unAuthorizedEvent();

    useEffect(() => {
      listener(handleLogout);
      const identity = LocalStorage.getIdentifier();
      if (identity) dispatchRedux(currentUserAction());
    }, []);

    return (<> {children} </>);
  },
);

export default StartedComponent;
