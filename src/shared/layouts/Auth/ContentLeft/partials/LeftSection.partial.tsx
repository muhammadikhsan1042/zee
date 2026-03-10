import { FunctionComponent, PropsWithChildren, memo } from "react";

import * as styles from "./LeftSection.module.css";

const LeftSection: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => (
    <div className={styles["zee-auth-content-left-layout__left-section"]}>
      <div
        className={
          styles["zee-auth-content-left-layout__left-section__wrap-side"]
        }
      >
        {children}
      </div>
    </div>
  ),
);

export default LeftSection;
