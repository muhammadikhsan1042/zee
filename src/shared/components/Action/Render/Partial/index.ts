import { lazy } from "react";

export const ContainerDragHandle = lazy(async () => {
  const module = await import("./DragHandler.partial");
  return { default: module.ContainerDragHandle };
});

export const ItemDragHandle = lazy(async () => {
  const module = await import("./DragHandler.partial");
  return { default: module.ItemDragHandle };
});
