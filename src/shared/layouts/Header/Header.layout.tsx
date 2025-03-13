import { FunctionComponent, memo } from "react";
import * as styles from "./Header.module.css";
import { UserSectionPartial } from "./partials";

const HeaderLayout : FunctionComponent = memo(
  () => (
    <div className={styles["zee-header-other"]}>
      <div id="OeZWsKMDmInCgWwPoJyu" className={styles["zee-header-other__left-section"]} />
      <div className={styles["zee-header-other__right-section"]}>
        <UserSectionPartial />
      </div>
    </div>
  ),
);

export default HeaderLayout;
