import classNames from "classnames";
import { forwardRef, memo, PropsWithChildren } from "react";
import { Link as RouterLink } from "react-router-dom";

import { LinkProps } from "./Link.type";
import * as styles from "./Link.module.css";

/**
 * A memoized Link component that accepts various props to customize its appearance and behavior.
 *
 * @typedef {Object} LinkProps
 * @property {string} [id] - The ID of the link.
 * @property {ReactNode} children - The content of the link.
 * @property {string} [className] - Additional CSS classes to apply to the link.
 * @property {string} [color="gray"] - The color of the link. Can be one of "gray", etc.
 * @property {string} [variant="fill"] - The variant of the link. Can be one of "fill", etc.
 * @property {string} [size="sm"] - The size of the link. Can be one of "sm", etc.
 * @property {boolean} [loading=false] - Whether the link is in a loading state.
 * @property {boolean} [disabled=false] - Whether the link is disabled.
 *
 * @param {LinkProps} props - The props for the Link component.
 * @param {React.Ref<HTMLLinkElement>} ref - The ref for the Link component.
 * @returns {React.ReactElement} The Link component.
 */
const Link = memo(
  forwardRef<HTMLAnchorElement, PropsWithChildren<LinkProps>>(
    (
      {
        id,
        children,
        className,
        color = "gray",
        variant = "fill",
        size = "sm",
        ...props
      },
      ref,
    ) => (
      <RouterLink
        ref={ref}
        id={id}
        data-testid={id}
        className={classNames(
          className,
          styles["zee-link-atomic"],
          { [styles[`zee-link-atomic--c-${color}`]]: color },
          styles[`zee-link-atomic--v-${variant}`],
          styles[`zee-link-atomic--s-${size}`],
        )}
        {...props}
      >
        {children}
      </RouterLink>
    ),
  ),
);

export default Link;
