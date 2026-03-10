import { DragHandleElementProps, Icon } from "@pensiel/supports/v1";
import { ComponentPropsWithId } from "@shared/static/types";
import { forwardRef } from "react";

import * as styles from "./DragHandle.module.css";

export const ContainerDragHandle = forwardRef<
  HTMLDivElement,
  ComponentPropsWithId<DragHandleElementProps>
>(({ listener, children, id }, ref) => (
  <div
    className={styles["zee-rander-action__container-drag-handler"]}
    ref={ref}
  >
    <div
      className={
        styles["zee-rander-action__container-drag-handler__dragable-icon"]
      }
      {...listener}
    >
      <Icon
        id={`zee-render-action__dragable-icon--${id}`}
        name="dragable"
        size={12}
        color="#000"
      />
    </div>
    <div
      className={styles["zee-rander-action__container-drag-handler__content"]}
    >
      {children}
    </div>
  </div>
));

export const ItemDragHandle = forwardRef<
  HTMLDivElement,
  ComponentPropsWithId<DragHandleElementProps>
>(({ listener, children, id }, ref) => (
  <div className={styles["zee-rander-action__item-drag-handler"]} ref={ref}>
    <div
      className={styles["zee-rander-action__item-drag-handler__dragable-icon"]}
      {...listener}
    >
      <Icon
        id={`zee-render-action__dragable-icon--${id}`}
        name="dragable"
        size={12}
        color="#000"
      />
    </div>
    <div className={styles["zee-rander-action__item-drag-handler__content"]}>
      {children}
    </div>
  </div>
));
