/** Public props for the dashboard sidebar. */
export interface SidebarProps {
  /** Desktop icon-rail state — narrows the rail and hides labels at `lg`+. */
  collapsed: boolean;
  /** Mobile drawer open state — slides the rail in over a scrim below `lg`. */
  mobileOpen: boolean;
  /** Close the mobile drawer (scrim click, or after following a nav link). */
  onClose: () => void;
}
