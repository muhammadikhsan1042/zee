import { memo, Suspense as ReactSuspense } from "react";
import { SuspenseComponent } from "./Suspense.type";

const Suspense: SuspenseComponent = memo(
  ({ children }) => (
    <ReactSuspense fallback={<div />}> { children } </ReactSuspense>
  ),
);

export default Suspense;
