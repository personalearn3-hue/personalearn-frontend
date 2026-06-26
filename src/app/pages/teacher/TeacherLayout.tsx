import { BarChart3, Home, Layers, Upload, Users, UserSquare, Wand2 } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";

const NAV: NavItem[] = [
  { to: "/teacher", label: "Overview", Icon: Home, end: true },
  { to: "/teacher/upload", label: "Upload curriculum", Icon: Upload },
  { to: "/teacher/scripts", label: "AI script review", Icon: Wand2 },
  { to: "/teacher/modules", label: "Modules", Icon: Layers },
  { to: "/teacher/avatars", label: "Avatar selection", Icon: UserSquare },
  { to: "/teacher/classes", label: "Classes", Icon: Users },
  { to: "/teacher/analytics", label: "Analytics", Icon: BarChart3 },
];

export function TeacherLayout() {
  return <DashboardLayout role="Teacher" navItems={NAV} userName="Mr Okoye" />;
}
