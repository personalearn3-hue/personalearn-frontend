import { Bell, Building2, Home, Settings } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";

const NAV: NavItem[] = [
  { to: "/admin", label: "Overview", Icon: Home, end: true },
  { to: "/admin/school", label: "School onboarding", Icon: Building2 },
  { to: "/admin/notifications", label: "Notifications", Icon: Bell },
  { to: "/admin/settings", label: "Settings", Icon: Settings },
];

export function AdminLayout() {
  return <DashboardLayout role="Admin" navItems={NAV} userName="Mrs Bello" />;
}
