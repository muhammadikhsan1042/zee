import { CustomRouteObject } from "@shared/static/types";
import * as index from "./presentations/Index";

const ProductRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
];

export default ProductRoutes;
