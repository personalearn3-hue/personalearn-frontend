import { Outlet } from "react-router";
import { RoleProvider } from "./context/RoleContext";

// App-wide session boundary. Wraps every route so the active/available roles are
// shared across the marketing site and all dashboard route trees. Lives inside the
// router (rendered as a route element) so RoleProvider can use `useNavigate`.
export function SessionRoot() {
  return (
    <RoleProvider>
      <Outlet />
    </RoleProvider>
  );
}
