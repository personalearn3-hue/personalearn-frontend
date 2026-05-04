import { Outlet } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { RoleProvider } from "../context/RoleContext";

export function Root() {
  return (
    <RoleProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </RoleProvider>
  );
}
