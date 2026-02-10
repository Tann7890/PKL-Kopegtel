export const getActiveItem = (pathname) => {
  if (!pathname || pathname === "/") return "dashboard";
  return pathname.split("/").filter(Boolean).pop().toLowerCase();
};
