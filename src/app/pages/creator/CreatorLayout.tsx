import { Home } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";

// Creator dashboard is paused — minimal nav until the full experience is built.
const NAV: NavItem[] = [{ to: "/creator", label: "Overview", Icon: Home, end: true }];

export function CreatorLayout() {
  return <DashboardLayout role="Creator" navItems={NAV} userName="Creator" />;
}
