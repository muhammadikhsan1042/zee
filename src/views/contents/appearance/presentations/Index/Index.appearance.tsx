import { FunctionComponent, memo } from "react";

const IndexAppearance: FunctionComponent = memo(
  () => (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, 400px)",
          gap: "5px",
          justifyContent: "space-between",
        }}
      >
        {
          Array(11).fill(1).map(() => (
            <div
              key={String.random(10)}
              style={{
                backgroundColor: "red",
              }}
            >
              hallo
            </div>
          ))
        }
      </div>
    </div>
  ),
);

export default IndexAppearance;
