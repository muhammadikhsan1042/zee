import classNames from "classnames";
import { memo } from "react";
import { NavLink } from "react-router-dom";
import { Icon } from "@pensiel/supports/v1";
import { resolvePathRoute } from "@shared/utilities";
import * as styles from "./MenuItem.module.css";
import { MenuItemComponent } from "./MenuItem.type";

const MenuItemPartial: MenuItemComponent = memo(
  ({
    id, icon, item, path: parentPath,
  }) => (
    <div id={id} className={styles["zee-sidebar-layout__menu-item"]}>
      <NavLink
        to={resolvePathRoute(parentPath, item[0].path ?? "")}
        className={({ isActive }) => classNames(
          styles["zee-sidebar-layout__menu-item-icon"],
          { [styles["zee-sidebar-layout__menu-item-icon--active"]]: isActive },
        )}
      >
        <Icon id={`zee-menu-item__icon-${icon}`} name={icon} size={24} />
      </NavLink>
      <div className={styles["zee-sidebar-layout__menu-item-label"]}>
        {
          item.map(({ path, label }) => (
            <NavLink
              key={`${path}-${label}`}
              to={resolvePathRoute(parentPath, path ?? "")}
              className={styles["zee-sidebar-layout__menu-item-label__sub-item"]}
            >
              {label}
            </NavLink>
          ))
        }
      </div>
    </div>
  ),
);

export default MenuItemPartial;
