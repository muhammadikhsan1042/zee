import { BlockContent } from "@pensiel/template";

export const findBlocks = (contents: BlockContent[], tree: string[]): BlockContent | undefined => {
  const treeCopy = [...tree];
  const id = treeCopy.shift();
  const content = contents.find((v) => v.id === id);

  if (treeCopy.length > 0 && content?.children) {
    return findBlocks(content.children, treeCopy);
  }

  return content;
};
