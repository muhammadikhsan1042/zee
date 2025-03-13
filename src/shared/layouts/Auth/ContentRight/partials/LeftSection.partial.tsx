import { FunctionComponent, memo } from "react";
import * as styles from "./LeftSection.module.css";

const LeftSection: FunctionComponent = memo(
  () => (
    <div className={styles["zee-auth-content-right-layout__left-section"]}>
      <div className={styles["zee-auth-content-right-layout__left-section--images"]} />
    </div>
  ),
);

export default LeftSection;
