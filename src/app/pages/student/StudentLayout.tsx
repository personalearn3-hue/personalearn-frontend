import { BookOpen, GraduationCap, Home, Search, Sparkles, Trophy } from "lucide-react";
import { DashboardLayout, type NavItem } from "../../components/dashboard/DashboardLayout";
import { AssistantProvider } from "../../context/AssistantContext";
import { AssistantWidget } from "../../components/student/assistant/AssistantWidget";

const NAV: NavItem[] = [
  { to: "/student", label: "Overview", Icon: Home, end: true },
  { to: "/student/catalogue", label: "Catalogue", Icon: Search },
  { to: "/student/courses", label: "My courses", Icon: BookOpen },
  { to: "/student/progress", label: "Progress", Icon: Trophy },
  { to: "/student/quiz/demo", label: "Practice quiz", Icon: Sparkles },
  { to: "/student/avatars", label: "Avatar store", Icon: GraduationCap },
];

export function StudentLayout() {
  return (
    <AssistantProvider>
      <DashboardLayout role="Student" navItems={NAV} userName="Persona" />
      <AssistantWidget />
    </AssistantProvider>
  );
}
