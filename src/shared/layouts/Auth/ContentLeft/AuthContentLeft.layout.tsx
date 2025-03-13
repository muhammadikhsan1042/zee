import { memo } from "react";
import classNames from "classnames";
import * as styles from "./AuthContentLeft.module.css";
import { LeftSection, RightSection } from "./partials";
import { AuthContentLeftLayoutComponent } from "./AuthContentLeft.type";

const AuthContentLeftLayout : AuthContentLeftLayoutComponent = memo(
  ({ children, className }) => (
    <div className={classNames(styles["zee-auth-content-left-layout"], className)}>
      <LeftSection>
        { children }
      </LeftSection>
      <RightSection />
    </div>
  ),
);

export default AuthContentLeftLayout;
