import { ChangeEvent, memo } from "react";
import { handleBlur, handleFocus, t } from "@shared/utilities";
import { dispatchRedux, updatePropsBlockAction } from "@shared/redux";
import { LinkActionComponent } from "./Link.type";
import * as styles from "./Link.module.css";

const LinkAction: LinkActionComponent = memo(
  ({
    ids, link, thumbnail, title, subTitle,
  }) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { target } = e;

      dispatchRedux(updatePropsBlockAction({
        ids,
        props: {
          [target.name]: target.value ?? "",
        },
      }));
    };

    return (
      <div className={styles["zee-link-action"]}>
        <h4 className={styles["zee-link-action__link-title"]}>
          <input
            className={styles["zee-link-action__link-input-title"]}
            type="text"
            name="title"
            autoComplete="off"
            autoCorrect="off"
            placeholder={t("EDITOR.LINK.TITLE")}
            defaultValue={title}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </h4>
        <h4 className={styles["zee-link-action__link-sub-title"]}>
          <input
            className={styles["zee-link-action__link-input-sub-title"]}
            type="text"
            name="subTitle"
            autoComplete="off"
            autoCorrect="off"
            placeholder={t("EDITOR.LINK.SUBTITLE")}
            defaultValue={subTitle}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </h4>
        <h4 className={styles["zee-link-action__link-url"]}>
          <input
            className={styles["zee-link-action__link-input-url"]}
            type="text"
            name="link"
            autoComplete="off"
            autoCorrect="off"
            placeholder={t("EDITOR.LINK.URL")}
            defaultValue={link}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </h4>
      </div>
    );
  },
);

export default LinkAction;
