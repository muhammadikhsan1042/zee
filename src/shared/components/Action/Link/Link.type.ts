import { LinkBlockProps } from "@pensiel/template";
import { ActionElementCommonProps } from "@shared/static/types";
import { FunctionComponent } from "react";

export type LinkActionProps = ActionElementCommonProps & LinkBlockProps["props"];

export type LinkActionComponent = FunctionComponent<LinkActionProps>;
