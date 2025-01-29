export const resolvePathRoute = (...paths: string[]) => {
  const finalPath = paths.filter((v) => v.length > 0);
  return `/${finalPath.join("/")}`;
};
