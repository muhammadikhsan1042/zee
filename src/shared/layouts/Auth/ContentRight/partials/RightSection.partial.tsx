import { FunctionComponent, PropsWithChildren, memo } from "react";

import * as styles from "./RightSection.module.css";

const RightSection: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => (
    <div className={styles["zee-auth-content-right-layout__right-section"]}>
      <div
        className={
          styles["zee-auth-content-right-layout__right-section__wrap-side"]
        }
      >
        {children}
      </div>
    </div>
  ),
);

export default RightSection;
