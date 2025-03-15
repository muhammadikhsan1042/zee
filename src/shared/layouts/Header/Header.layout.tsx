import { FunctionComponent, memo } from "react";
import * as styles from "./Header.module.css";
import { UserSectionPartial } from "./partials";

const HeaderLayout : FunctionComponent = memo(
  () => (
    <div className={styles["zee-header-layout"]}>
      <div id="OeZWsKMDmInCgWwPoJyu" className={styles["zee-header-layout__left-section"]} />
      <div className={styles["zee-header-layout__right-section"]}>
        <UserSectionPartial />
      </div>
    </div>
  ),
);

export default HeaderLayout;
