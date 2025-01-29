import { BreadcrumbProps } from "@shared/components";
import { ComponentType } from "react";
import { RouteObject } from "react-router-dom";

export type CustomRouteComponent = {
    Content: ComponentType<{}>;
    Proponent?: ComponentType<{}>;
    breadcrumb?: BreadcrumbProps;
}

type OmitRouteObject = Omit<RouteObject, "children">;

export type CustomRouteObject = OmitRouteObject & {
    render?: CustomRouteComponent;
    children?: Array<CustomRouteObject>;
};
