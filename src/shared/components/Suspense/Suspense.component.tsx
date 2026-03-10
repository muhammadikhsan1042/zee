import { memo, Suspense as ReactSuspense } from "react";

import { SuspenseComponent } from "./Suspense.type";

const Suspense: SuspenseComponent = memo(({ children }) => {
  return <ReactSuspense fallback={null}>{children}</ReactSuspense>;
});

export default Suspense;
