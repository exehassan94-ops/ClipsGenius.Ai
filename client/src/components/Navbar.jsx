
import { NavLink, useLocation } from "react-router-dom";

const navigation = [
  {
    name: "Home",
    path: "/",
    symbol: "⌂",
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    symbol: "▦",
  },
  {
    name: "My Shorts",
    path: "/results",
    symbol: "▶",
  },
];

function Navbar({ children }) {
  const location = useLocation();

  const currentPage =
    navigation.find((item) => item.path === location.pathname)?.name ||
    "Workspace";

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="app-sidebar">

        <div className="brand sidebar-brand">
          <div className="brand-icon">C</div>

          <div className="brand-name">
            Clips<span>GeniusAi</span>
          </div>
        </div>

        <p className="sidebar-label">Workspace</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-symbol">
                {item.symbol}
              </span>

              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>ClipsGeniusAi</p>
          <span>AI Video Studio · MVP</span>
        </div>

      </aside>

      {/* Main Application */}
      <main className="app-main">

        <header className="app-header">

          <div>
            <h2 className="header-title">
              {currentPage}
            </h2>

            <p className="header-subtitle">
              Create something amazing with AI
            </p>
          </div>

          <div className="header-badge">
            ✦ AI Studio
          </div>

        </header>

        <section className="app-content">
          {children}
        </section>

      </main>

    </div>
  );
}

export default Navbar;
