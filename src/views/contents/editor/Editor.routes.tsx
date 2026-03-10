import { CustomRouteObject } from "@shared/static/types";

import * as index from "./presentations/Index";

const EditorRoutes: CustomRouteObject[] = [
  {
    index: true,
    render: index,
  },
];

export default EditorRoutes;
