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
import { DragEndEvent, DragOverEvent, ExpertDragAndDrop } from "@pensiel/supports/v1";
import { MainAction } from "../Main";
import * as styles from "./Render.module.css";
import { LinkAction } from "../Link";
import { CollectionAction } from "../Collection";
import { ContainerDragHandle, ItemDragHandle } from "./Partial";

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

    const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;
    };

    const handleDragOver = (e: DragOverEvent) => {
    //   console.log("over : ", e);
    };

    const renderContent = useCallback((content: BlockContent, index: number, ids: string[]): ReactNode => {
      const Element = action[content.block];

      if (hide.has(content.block)) {
        return (<Fragment key={content.id} />);
      }

      if (content.block === "content-main") {
        return (
          <Element key={content.id} {...content.props} ids={ids}>
            <ExpertDragAndDrop.Context
              items={content?.children ?? []}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
            >
              {(items) => items.map((item, i) => renderContent(item as BlockContent, i, [...ids, `${item.id}`]))}
            </ExpertDragAndDrop.Context>
          </Element>
        );
      }

      if (content?.children) {
        const cnt = {
          ...content,
          children: content?.children ?? [],
        };

        return (
          <ExpertDragAndDrop.Container
            key={content.id}
            content={cnt}
            index={index}
            Element={ContainerDragHandle}
          >
            {(items) => (
              <Element {...cnt.props} ids={ids}>
                {items.map((item, i) => renderContent(item as BlockContent, i, [...ids, `${item.id}`]))}
              </Element>
            )}
          </ExpertDragAndDrop.Container>
        );
      }

      return (
        <ExpertDragAndDrop.Item
          key={content.id}
          content={content}
          index={index}
        >
          {(item, _, listener) => (
            <ItemDragHandle id={`${item.id}`} listener={listener}>
              <Element key={item.id} {...item?.props} ids={ids} />
            </ItemDragHandle>
          )}
        </ExpertDragAndDrop.Item>
      );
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
