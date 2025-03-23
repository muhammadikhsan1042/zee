import { CollectionBlockProps } from "@pensiel/template";
import { ActionElementCommonProps } from "@shared/static/types";
import { FunctionComponent, PropsWithChildren } from "react";

export type CollectionActionProps = ActionElementCommonProps & CollectionBlockProps["props"];

export type CollectionActionComponent = FunctionComponent<PropsWithChildren<CollectionActionProps>>;
