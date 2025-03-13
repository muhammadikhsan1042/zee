import { CustomRouteObject } from "@shared/static/types/Router.type";
import * as index from "./presentations/Index";

const EditorRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
];

export default EditorRoutes;
