import { memo, useMemo } from "react";

import { BlockContext } from "./Block.context";
import { BlockContextProviderComponent } from "./Block.type";

const BlockContextProvider: BlockContextProviderComponent = memo(
  ({ children, ids }) => {
    const value = useMemo(() => ({ ids }), []);

    return (
      <BlockContext.Provider value={value}>{children}</BlockContext.Provider>
    );
  },
);

export default BlockContextProvider;
