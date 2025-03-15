import { Preview, useRenderContent } from "@pensiel/template";
import { FunctionComponent, memo, useMemo } from "react";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { contentSelector } from "@shared/redux/Content/Content.selector";
import * as style from "./Editor.module.css";

const EditorLayout: FunctionComponent = memo(() => {
  const content = useSelector(contentSelector);
  const render = useRenderContent(content as any);
  const key = useMemo(() => Math.random(), [render]);

  return (
    <div className={style["zee-editor-layout"]}>
      <div className={style["zee-editor-layout__action-area"]}>
        <Outlet />
      </div>
      <Preview key={key} content={render} />
    </div>
  );
});

export default EditorLayout;
