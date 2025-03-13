import { FunctionComponent, PropsWithChildren } from "react";
import * as styles from "./FormButtonGroup.module.css";

const FormButtonGroup : FunctionComponent<PropsWithChildren> = ({
  children,
}) => (
  <div
    className={styles["zee-form-button-group"]}
  >
    { children }
  </div>
);

export default FormButtonGroup;
