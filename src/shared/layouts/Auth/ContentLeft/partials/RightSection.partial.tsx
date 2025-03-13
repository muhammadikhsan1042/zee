import { FunctionComponent, memo } from "react";
import * as styles from "./RightSection.module.css";

const RightSection: FunctionComponent = memo(
  () => (
    <div className={styles["zee-auth-content-left-layout__right-section"]}>
      <div className={styles["zee-auth-content-left-layout__right-section--images"]} />
    </div>
  ),
);

export default RightSection;
