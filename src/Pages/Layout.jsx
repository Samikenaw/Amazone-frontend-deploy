import Header from "../Components/Header/Header";
import { Outlet, useLocation } from "react-router-dom";

function Layout() {
  const location = useLocation();

  const hideHeader = location.pathname === "/signin";

  return (
    <>
      {!hideHeader && <Header />}

      <main
        className="pageContent"
        style={{ paddingTop: hideHeader ? "0px" : "var(--header-height)" }}
      >
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
