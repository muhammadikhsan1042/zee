import { CustomRouteObject } from "@shared/static/types";
import { ROUTES } from "@shared/static/abstracts";
import * as index from "./presentations/Index";

const EditorRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
  {
    path: ROUTES.EDITOR.PRODUCT,
    render: index,
  },
];

export default EditorRoutes;
