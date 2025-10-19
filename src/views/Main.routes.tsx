import { FunctionComponent, memo } from "react";
import {
  Navigate,
  Outlet,
  RouteObject,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { ROUTES } from "@shared/static/abstracts";
import { resolvePathRoute } from "@shared/utilities";
import { DashboardLayout } from "@shared/layouts";
import { CustomRouteObject } from "@shared/static/types/Router.type";
import { Breadcrumb, Proponent, Error } from "@shared/components";
import { useSelector } from "react-redux";
import { sessionSelector } from "@shared/redux";
import { AppearanceRoutes } from "./contents/appearance";
import { AuthRoutes } from "./contents/auth";
import { EditorRoutes } from "./contents/editor";
import ProductRoutes from "./contents/product/Product.routes";

const LoginNavigate: FunctionComponent = () => {
  const { href } = window.location;
  return (
    <Navigate
      to={
        resolvePathRoute(
          ROUTES.AUTH.INDEX,
          ROUTES.AUTH.LOGIN,
        )
      }
      state={{ back: href }}
    />
  );
};

const GuestRoutes: CustomRouteObject[] = [
  {
    path: ROUTES.INDEX,
    Component: Outlet,
    errorElement: (<LoginNavigate />),
    children: [
      {
        index: true,
        Component: LoginNavigate,
      },
      {
        path: ROUTES.AUTH.INDEX,
        children: AuthRoutes,
      },
    ],
  },
];

const AccessRoute: CustomRouteObject[] = [
  {
    path: ROUTES.INDEX,
    Component: DashboardLayout,
    errorElement: <Error.Route />,
    children: [
      {
        index: true,
        element: <h1>index</h1>,
      },
      {
        path: ROUTES.APPEARANCE.INDEX,
        Component: Outlet,
        children: AppearanceRoutes,
      },
      {
        path: ROUTES.EDITOR.INDEX,
        Component: Outlet,
        children: EditorRoutes.merge(
          {
            path: ROUTES.PRODUCT.INDEX,
            Component: Outlet,
            children: ProductRoutes,
          },
        ),
      },
      {
        path: ROUTES.OTHER,
        element: <Navigate to={resolvePathRoute(ROUTES.INDEX)} replace />,
      },
    ],
  },
  {
    path: ROUTES.ERROR.INDEX,
    Component: Outlet,
    children: [
      {
        index: true,
        element: <Error.Route />,
      },
      {
        path: ROUTES.ERROR.NOACCESS,
        element: <Error.Route />,
      },
    ],
  },
];

const recreate = (routes: CustomRouteObject[]): RouteObject[] => {
  const recreates = routes.map((r) => {
    const cp: RouteObject = { ...r, children: undefined };

    if (r?.render) {
      const { render } = r;
      cp.element = (
        <>
          {
            render?.breadcrumb && (<Breadcrumb {...render.breadcrumb} />)
          }
          {
            render?.Proponent && (
              <Proponent.Container>
                <render.Proponent />
              </Proponent.Container>
            )
          }
          <render.Content />
        </>
      );
    }

    if (r.children) cp.children = recreate(r.children);
    return cp;
  });

  return recreates;
};

const routes = (isLogin: boolean) : RouteObject[] => {
  const routers = isLogin ? AccessRoute : GuestRoutes;
  return recreate(routers);
};

const MainRoutes: FunctionComponent = memo(() => {
  // eslint-disable-next-line no-unused-vars
  const session = useSelector(sessionSelector);
  const router = createBrowserRouter(routes(true));

  return <RouterProvider router={router} />;
});

export default MainRoutes;
