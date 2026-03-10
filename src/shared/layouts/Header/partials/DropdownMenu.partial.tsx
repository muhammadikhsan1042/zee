import { Icon } from "@pensiel/supports/v1";
import { memo } from "react";
import { Link } from "react-router-dom";

import * as styles from "./DropdownMenu.module.css";
import { DropdownMenuComponent } from "./DropdownMenu.type";

const DropdownMenuPartial: DropdownMenuComponent = memo(
  ({ id, url, icon, label }) => (
    <Link
      id={id}
      to={url}
      className={styles["zee-header-layout__user-section__drowpdown-item"]}
    >
      <span>
        <Icon
          id={`zee-header-layout__user-section-${id}-icon`}
          name={icon}
          size={24}
        />
      </span>
      <span> {label} </span>
    </Link>
  ),
);

export default DropdownMenuPartial;
