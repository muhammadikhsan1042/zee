import { CustomRouteObject } from "@shared/static/types/Router.type";
import * as index from "./presentations/Index";

const AppearanceRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
];

export default AppearanceRoutes;
