import { memo } from "react";
import * as styles from "./FormGroup.module.css";
import { FormGroupComponent } from "./FormGroup.type";

const FormGroup : FormGroupComponent = memo(
  ({ title, children, hint }) => (
    <section
      className={styles["zee-form-group-component"]}
    >
      <div
        className={styles["zee-form-group-component__text"]}
      >
        <h5
          className={styles["zee-form-group-component__title"]}
        >
          {title}
        </h5>
        {
          (hint) && (
            <div
              className={styles["zee-form-group-component__hint"]}
            >
              { hint }
            </div>
          )
        }
      </div>
      <hgroup
        className={styles["zee-form-group-component__section"]}
      >
        <div
          className={styles["zee-form-group-component__form"]}
        >
          { children }
        </div>
      </hgroup>
    </section>
  ),
);

export default FormGroup;
