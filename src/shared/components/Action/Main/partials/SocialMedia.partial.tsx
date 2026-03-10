import { ChangeEvent, memo, MouseEvent } from "react";
import { t } from "@shared/utilities";
import {
  arrayMove,
  DragAndDrop,
  DragEndEvent,
  Icon,
} from "@pensiel/supports/v1";
import {
  dispatchRedux,
  sortSocialMediaContentAction,
  updatePropsSocialMediaContentAction,
  updateSocialMediaPositionContentAction,
} from "@shared/redux";
import {
  SocialMedia,
  SocialMediaPosition,
  socialMediaPrefix,
  SocialMediaProps,
} from "@pensiel/template";
import classNames from "classnames";

import * as styles from "./SocialMedia.module.css";
import { MainSocialMediaComponent } from "./SocialMedia.type";

const MainSocialMediaPartial: MainSocialMediaComponent = memo(
  ({ ids, socialMedia, socialMediaPosition }) => {
    const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;

      if (active.id !== over?.id) {
        const oldIndex = socialMedia.findIndex((item) => item.id === active.id);
        const newIndex = socialMedia.findIndex((item) => item.id === over?.id);

        dispatchRedux(
          sortSocialMediaContentAction({
            ids,
            props: { socialMedia: arrayMove(socialMedia, oldIndex, newIndex) },
          }),
        );
      }
    };

    const handlePositionChange = (position: SocialMediaPosition) => {
      dispatchRedux(
        updateSocialMediaPositionContentAction({
          ids,
          props: { position },
        }),
      );
    };

    return (
      <div className={styles["zee-main-social-media-section"]}>
        <span className={styles["zee-main-social-media-section__headline"]}>
          {t("GLOBAL.SOCIALMEDIA")}
        </span>
        <div className={styles["zee-main-social-media-section__position"]}>
          <span>{t("GLOBAL.POSITION")}</span>
          <div
            className={
              styles["zee-main-social-media-section__position-item-container"]
            }
          >
            <button
              type="button"
              className={classNames(
                styles["zee-main-social-media-section__position-item"],
                {
                  [styles[
                    "zee-main-social-media-section__position-item--active"
                  ]]: socialMediaPosition === "top",
                },
              )}
              onClick={() => handlePositionChange("top")}
            >
              {t("GLOBAL.TOP")}
            </button>
            <button
              type="button"
              className={classNames(
                styles["zee-main-social-media-section__position-item"],
                {
                  [styles[
                    "zee-main-social-media-section__position-item--active"
                  ]]: socialMediaPosition === "bottom",
                },
              )}
              onClick={() => handlePositionChange("bottom")}
            >
              {t("GLOBAL.BOTTOM")}
            </button>
          </div>
        </div>
        <div className={styles["zee-main-social-media-section__dnd-area"]}>
          <DragAndDrop items={socialMedia} onDragEnd={handleDragEnd}>
            {(props, _, listener) => {
              const target: string = props?.value ?? "";

              const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
                const { value } = e.currentTarget;
                const p = props as SocialMediaProps;

                dispatchRedux(
                  updatePropsSocialMediaContentAction({
                    ids,
                    props: { ...p, value },
                  }),
                );
              };

              const handleHide = (
                e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
              ) => {
                e.stopPropagation();
                const p = props as SocialMediaProps;

                dispatchRedux(
                  updatePropsSocialMediaContentAction({
                    ids,
                    props: { ...p, hide: !p?.hide },
                  }),
                );
              };

              return (
                <label
                  className={styles["zee-main-social-media-section__items"]}
                >
                  <div {...listener}>
                    <Icon
                      id={`zee-main-social-medial-section__dragable-icon--${props.name}`}
                      name="dragable"
                      size={12}
                      color="#000"
                    />
                  </div>
                  <div>
                    <Icon
                      id={`zee-main-social-medial-section__brand-icon--${props.name}`}
                      name={props?.name}
                      size={24}
                      color="#000"
                    />
                  </div>
                  <div
                    className={styles["zee-main-social-media-section__prefix"]}
                  >
                    {socialMediaPrefix[props.name as SocialMedia]}
                  </div>
                  <div
                    className={styles["zee-main-social-media-section__value"]}
                  >
                    <input
                      type="text"
                      name={props?.name}
                      autoComplete="off"
                      autoCorrect="off"
                      defaultValue={target}
                      className={
                        styles["zee-main-social-media-section__value-input"]
                      }
                      onChange={handleChange}
                    />
                  </div>
                  <button type="button" onMouseDown={handleHide}>
                    <Icon
                      id={`zee-main-social-medial-section__action-icon--${props.name}`}
                      name={props.hide ? "secret-eye" : "open-eye"}
                      size={16}
                    />
                  </button>
                </label>
              );
            }}
          </DragAndDrop>
        </div>
      </div>
    );
  },
);

export default MainSocialMediaPartial;
