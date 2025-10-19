import { RenderAction } from "@shared/components";
import { EditorLayout } from "@shared/layouts/Editor";
import { FunctionComponent, memo } from "react";

const IndexEditor: FunctionComponent = memo(
  () => (
    <EditorLayout>
      <RenderAction />
    </EditorLayout>
  ),
);

export default IndexEditor;
