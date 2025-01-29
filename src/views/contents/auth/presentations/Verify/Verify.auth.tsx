import { FunctionComponent, memo } from "react";
import { Navigate } from "react-router-dom";
import { resolvePathRoute } from "@shared/utilities";
import { ROUTES } from "@shared/static/abstracts";
import { useVerifyPage } from "./utilities";

const VerifyAuth : FunctionComponent = memo(
  () => {
    useVerifyPage();
    return (
      <Navigate to={resolvePathRoute(
        ROUTES.AUTH.INDEX,
        ROUTES.AUTH.LOGIN,
      )}
      />
    );
  },
);

export default VerifyAuth;
