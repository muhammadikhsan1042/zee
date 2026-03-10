import { lazy } from "react";

export * from "./Link.type";
export const Link = lazy(() => import("./Link.component"));
