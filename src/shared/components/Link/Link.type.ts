import { LinkProps as RouterLinkProps } from "react-router-dom";

type LinkElementAttribute = Pick<
  RouterLinkProps,
  "className" | "children" | "onClick" | "style" | "target" | "to"
>

type LinkElementRequireAttribute = Required<
  Pick<
    RouterLinkProps,
    "id"
  >
>;

export type LinkVariant = "fill" | "outline";

export type LinkColor = "gray" | "blue" | "green" | "orange";

export type LinkSize = "sm" | "md" | "lg";

export type LinkProps = LinkElementAttribute & LinkElementRequireAttribute & {
  variant?: LinkVariant;
  color?: LinkColor;
  size?: LinkSize;
};
