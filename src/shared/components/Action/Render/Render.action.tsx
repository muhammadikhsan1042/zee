import { BlockContent, BlocksList } from "@pensiel/template";
import { contentSelector } from "@shared/redux";
import {
  ComponentType,
  Fragment,
  FunctionComponent,
  memo,
  ReactNode,
  useCallback,
  useMemo,
} from "react";
import { useSelector } from "react-redux";
import { MainAction } from "../Main";
import * as styles from "./Render.module.css";
import { LinkAction } from "../Link";
import { CollectionAction } from "../Collection";

const action: Record<BlocksList, ComponentType<any>> = {
  "content-main": MainAction,
  "content-collection": CollectionAction,
  "content-link": LinkAction,
  "content-image": Fragment,
  "content-video": Fragment,
  "content-instagram": Fragment,
  "content-tiktok": Fragment,
};

const container = new Set([
  "content-collection",
]);

const hide = new Set([
  "content-image",
  "content-video",
  "content-instagram",
  "content-tiktok",
]);

const Render: FunctionComponent = memo(
  () => {
    const contents = useSelector(contentSelector);

    const renderContent = useCallback((content: BlockContent, index: number, ids: string[]): ReactNode => {
      const Element = action[content.block];

      if (hide.has(content.block)) {
        return (<Fragment key={content.id} />);
      }

      if (content.block === "content-main") {
        return (
          <Element key={content.id} {...content.props} ids={ids} />
        );
      }

      return (<></>);
    }, []);

    const renderAction = useMemo(() => contents.contents.map((c, i) => renderContent(c, i, [c.id])), [contents]);

    return (
      <div className={styles["zee-render-action"]}>
        {renderAction}
      </div>
    );
  },
);

export default Render;
