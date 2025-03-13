import { Snackbar } from "@pensiel/supports/v1";
import classNames from "classnames";
import {
  FunctionComponent,
  PropsWithChildren,
  memo,
} from "react";

import * as styles from "./Notification.module.css";
import { useNotification } from "./Notification.utility";

const Notification: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => {
    const { isShow, color, content } = useNotification();

    return (
      <>
        <div
          className={classNames(
            styles["zee-notification-local-component"],
            { [styles["zee-notification-local-component--show"]]: isShow },
          )}
        >
          <Snackbar
            color={color}
            content={content}
          />
        </div>
        { children }
      </>
    );
  },
);

export default Notification;
