import { memo } from "react";
import classNames from "classnames";
import * as styles from "./AuthContentRight.module.css";
import { LeftSection, RightSection } from "./partials";
import { AuthContentRightLayoutComponent } from "./AuthContentRight.type";

const AuthContentRightLayout : AuthContentRightLayoutComponent = memo(
  ({ children, className }) => (
    <div className={classNames(styles["zee-auth-content-right-layout"], className)}>
      <LeftSection />
      <RightSection>
        { children }
      </RightSection>
    </div>
  ),
);

export default AuthContentRightLayout;
