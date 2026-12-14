import navigationVisibility from "@/data/navigation-visibility.json";

type NavigationVisibilityConfig = {
  routes: Record<string, boolean>;
  mainMenu: Record<string, boolean>;
  subMenus: Record<string, Record<string, boolean>>;
};

const config: NavigationVisibilityConfig = navigationVisibility;

export function isNavigationRouteVisible(path: string) {
  return config.routes[path] ?? true;
}

export function isMainMenuItemVisible(id: string) {
  return config.mainMenu[id] ?? true;
}

export function isSubMenuItemVisible(parentId: string, id: string) {
  return config.subMenus[parentId]?.[id] ?? true;
}
