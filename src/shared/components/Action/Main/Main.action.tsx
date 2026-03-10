import { memo } from "react";
import { dispatchRedux, updatePropsBlockAction } from "@shared/redux";
import { ImageEditor } from "@shared/components";

import * as styles from "./Main.module.css";
import { MainActionComponent } from "./Main.type";
import MainInputPartial from "./partials/Input.partial";
import MainSocialMediaPartial from "./partials/SocialMedia.partial";

const MainAction: MainActionComponent = memo((props) => {
  const { ids, children, ...content } = props;

  const handleImageChange = (result: string | null) => {
    if (!result) {
      return;
    }

    dispatchRedux(
      updatePropsBlockAction({
        ids,
        props: { image: result },
      }),
    );
  };

  const handleImageDelete = () => {
    dispatchRedux(
      updatePropsBlockAction({
        ids,
        props: { image: undefined },
      }),
    );
  };

  return (
    <div className={styles["zee-main-action"]}>
      <div className={styles["zee-main-action__headline-section"]}>
        <ImageEditor
          src={content?.image}
          placeholder={content?.headline?.charAt(0) ?? ""}
          onChange={handleImageChange}
          onDelete={handleImageDelete}
        />
        <div className={styles["zee-main-action_headline-container"]}>
          <MainInputPartial
            ids={ids}
            dispatchKey="headline"
            className={styles["zee-main-action_headline-title"]}
            value={content?.headline}
            validation={{ maxLength: 32 }}
          />
          <MainInputPartial
            ids={ids}
            dispatchKey="subHeadline"
            className={styles["zee-main-action_headline-bio"]}
            value={content?.subHeadline}
            validation={{ maxLength: 100 }}
          />
        </div>
      </div>
      <MainSocialMediaPartial
        ids={ids}
        socialMedia={content?.socialMedia ?? []}
        socialMediaPosition={content?.socialMediaPosition ?? "top"}
      />
      {children}
    </div>
  );
});

export default MainAction;
