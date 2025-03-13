import { FunctionComponent, memo } from "react";
import { Outlet } from "react-router-dom";
import * as styles from "./Plain.module.css";

const PlainLayout : FunctionComponent = memo(
  () => (
    <div className={styles["zee-plain-layout"]}>
      <Outlet />
    </div>
  ),
);

export default PlainLayout;
