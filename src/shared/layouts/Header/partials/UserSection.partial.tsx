import { HEADERMENU } from "@shared/static/constants";
import { t } from "@shared/utilities";
import { clickElement, Icon, useOutsideAction } from "@pensiel/supports/v1";
import { FunctionComponent, memo, useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { sessionUserSelector } from "@shared/redux";
import classNames from "classnames";

import DropdownMenuPartial from "./DropdownMenu.partial";
import * as styles from "./UserSection.module.css";

const UserSectionPartial: FunctionComponent = memo(() => {
  const user = useSelector(sessionUserSelector);
  const username = user?.username ?? "";

  const [show, setShow] = useState<boolean>(false);

  const titleName = username.toTitleCase().split(" ");
  const displayName =
    titleName.length >= 2
      ? `${titleName?.[0]} ${titleName?.[1].charAt(0)}.`
      : `${titleName?.[0]}.`;

  const handleOutside = useCallback(() => {
    setShow(false);
  }, []);

  const handleClick = useCallback(() => setShow((prev) => !prev), []);

  const ref = useOutsideAction<HTMLDivElement>(handleOutside);

  return (
    <div ref={ref} className={styles["zee-header-layout__user-section"]}>
      <div
        className={styles["zee-header-layout__user-section__user"]}
        {...clickElement(handleClick)}
      >
        <div
          className={styles["zee-header-layout__user-section__user-identity"]}
        >
          <span className={styles["zee-header-layout__user-section__label"]}>
            {t("HEADER.USER")}
          </span>
          <span
            className={styles["zee-header-layout__user-section__user-name"]}
          >
            {displayName}
          </span>
        </div>
        <div
          className={styles["zee-header-layout__user-section__arrow-dropdown"]}
        >
          <Icon
            id="zee-user-section__header__icon-arrow"
            name="arrow"
            size={16}
            rotate={show ? 180 : 0}
          />
        </div>
      </div>
      <div
        className={classNames(
          styles["zee-header-layout__user-section__drowpdown-menu"],
          {
            [styles["zee-header-layout__user-section__drowpdown-menu--show"]]:
              show,
          },
        )}
        {...clickElement(handleClick)}
        tabIndex={-1}
      >
        {HEADERMENU.map((v) => (
          <DropdownMenuPartial key={v.id} {...v} />
        ))}
      </div>
    </div>
  );
});

export default UserSectionPartial;
