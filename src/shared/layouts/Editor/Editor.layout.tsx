import { Preview, useRenderContent } from "@pensiel/template";
import { FunctionComponent, memo, PropsWithChildren } from "react";
import { useSelector } from "react-redux";
import { contentSelector } from "@shared/redux";
import { Portal } from "@pensiel/supports/v1";

import * as style from "./Editor.module.css";

const EditorLayout: FunctionComponent<PropsWithChildren> = memo(
  ({ children }) => {
    const content = useSelector(contentSelector);
    const render = useRenderContent(content);

    return (
      <div className={style["zee-editor-layout"]}>
        <div className={style["zee-editor-layout__action-area"]}>
          {children}
        </div>
        <Portal query="body">
          <div
            id="zee-editor-layout__preview-area"
            className={style["zee-editor-layout__preview-area"]}
          >
            <Preview content={render} />
          </div>
        </Portal>
      </div>
    );
  },
);

export default EditorLayout;
