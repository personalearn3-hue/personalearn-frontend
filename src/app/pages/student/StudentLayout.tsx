import { BookOpen, GraduationCap, Home, MessageCircle, Search, Sparkles, Trophy } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";

const NAV: NavItem[] = [
  { to: "/student", label: "Overview", Icon: Home, end: true },
  { to: "/student/catalogue", label: "Catalogue", Icon: Search },
  { to: "/student/courses", label: "My courses", Icon: BookOpen },
  { to: "/student/progress", label: "Progress", Icon: Trophy },
  { to: "/student/chat", label: "Avatar chat", Icon: MessageCircle },
  { to: "/student/quiz/demo", label: "Practice quiz", Icon: Sparkles },
  { to: "/student/avatars", label: "Avatar store", Icon: GraduationCap },
];

export function StudentLayout() {
  return <DashboardLayout role="Student" navItems={NAV} userName="Persona" />;
}
