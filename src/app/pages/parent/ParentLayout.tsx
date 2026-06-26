import { Bell, BookOpen, Home, Settings, Users } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";

const NAV: NavItem[] = [
  { to: "/parent", label: "Overview", Icon: Home, end: true },
  { to: "/parent/child/sample", label: "Child progress", Icon: Users },
  { to: "/parent/courses", label: "Course visibility", Icon: BookOpen },
  { to: "/parent/notifications", label: "Notifications", Icon: Bell },
  { to: "/parent/settings", label: "Settings", Icon: Settings },
];

export function ParentLayout() {
  return <DashboardLayout role="Parent" navItems={NAV} userName="Mrs Eze" />;
}
