import { ChangeEvent, Children, memo, useMemo } from "react";
import { Icon } from "@pensiel/supports/v1";
import { handleBlur, handleFocus, t } from "@shared/utilities";
import { dispatchRedux, updatePropsBlockAction } from "@shared/redux";

import { CollectionActionComponent } from "./Collection.type";
import * as styles from "./Collection.module.css";

const CollectionAction: CollectionActionComponent = memo(
  ({ children, title, ids }) => {
    const childreLength = useMemo(() => Children.count(children), [children]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { target } = e;

      dispatchRedux(
        updatePropsBlockAction({
          ids,
          props: { [target.name]: target.value ?? "" },
        }),
      );
    };

    return (
      <div>
        <div className={styles["zee-collection-action__header"]}>
          <div className={styles["zee-collection-action__title"]}>
            <h4>
              <input
                className={styles["zee-collection-action__input-title"]}
                type="text"
                name="title"
                autoComplete="off"
                autoCorrect="off"
                placeholder={t("EDITOR.COLLECTION.TITLE")}
                defaultValue={title}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </h4>
          </div>
          <div className={styles["zee-collection-action__more-action"]}>
            <div>
              <span>
                {childreLength} {t("GLOBAL.ITEMS")}
              </span>
            </div>
            <div
              className={
                styles["zee-collection-action__more-action__right-side"]
              }
            >
              <div title="Layout">
                <Icon
                  id="zee-collection-action__icon-layout"
                  name="layout"
                  size={18}
                />
              </div>
              <div title="Copy">
                <Icon
                  id="zee-collection-action__icon-copy"
                  name="copy"
                  size={18}
                />
              </div>
              <div title="Delete">
                <Icon
                  id="zee-collection-action__icon-delete"
                  name="trash"
                  size={18}
                />
              </div>
              <div title="Visibility">
                <Icon
                  id="zee-collection-action__icon-visibility"
                  name="open-eye"
                  size={18}
                />
              </div>
            </div>
          </div>
        </div>
        {children}
      </div>
    );
  },
);

export default CollectionAction;
