import { MainBlockProps } from "@pensiel/template";
import { ActionElementCommonProps } from "@shared/static/types";
import { FunctionComponent, PropsWithChildren } from "react";

export type MainActionProps = ActionElementCommonProps & MainBlockProps["props"];

export type MainActionComponent = FunctionComponent<PropsWithChildren<MainActionProps>>;
