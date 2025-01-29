import { useLogoutUtility } from "@shared/hooks";
import { dispatchRedux } from "@shared/redux/Provider.redux";
import { currentUserAction } from "@shared/redux/System/System.action";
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
