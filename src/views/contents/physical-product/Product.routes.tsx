import { CustomRouteObject } from "@shared/static/types";
import { ROUTES } from "@shared/static/abstracts";

import * as index from "./presentations/Index";
import * as create from "./presentations/Create";

const ProductRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
  {
    path: ROUTES.PRODUCT.PHYSICAL.CREATE,
    render: create,
    form: true,
  },
];

export default ProductRoutes;
