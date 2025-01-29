import { ROUTES } from "@shared/static/abstracts";
import { Navigate } from "react-router-dom";
import { resolvePathRoute } from "@shared/utilities";
import { CustomRouteObject } from "@shared/static/types/Router.type";
import network from "views/networks";
import {
  LoginAuth, RegisterAuth, ConfirmAuth, ForgotPasswordAuth,
  VerifyAuth,
} from "./presentations";

const AuthRoutes: CustomRouteObject[] = [
  {
    index: true,
    element: <Navigate
      to={
        resolvePathRoute(
          ROUTES.AUTH.INDEX,
          ROUTES.AUTH.LOGIN,
        )
      }
      replace
    />,
  },
  {
    path: ROUTES.AUTH.LOGIN,
    element: <LoginAuth />,
  },
  {
    path: ROUTES.AUTH.REGISTER,
    element: <RegisterAuth />,
  },
  {
    path: ROUTES.AUTH.CONFIRMATION,
    element: <ConfirmAuth />,
  },
  {
    path: ROUTES.AUTH.FORGOT,
    element: <ForgotPasswordAuth />,
  },
  {
    path: ROUTES.AUTH.VERIFY.format("user"),
    element: <VerifyAuth />,
    loader: async ({ params }) => {
      const { user } = params;
      if (!user) return false;

      try {
        const resp = await network.auth.ConfirmationEmail(user);
        return resp.data.message;
      } catch (error) {
        return false;
      }
    },
  },
];

export default AuthRoutes;
